"""Reads exported prescriptions back with optiland and compares them with what Surface & Stop wrote and traced.

Run by scripts/audit-prescription-export.mjs, which writes the files; by hand:

    python audit-prescription-export.py <folder> [--shard=i/n] [--formats=zmx,seq,len,csv] [lens-key ...]

Checked against optiland a9e544a2. Two readers are extended here, and only here, because optiland lacks them:
CODE V private catalogues (PRV ... END) and Zemax extended aspheres (XASPHERE, XOSPHERE). For those two the check rests
on this repository's reading of the vendors' manuals.
Prints one JSON object: per format the files read, failures, and the largest differences.
"""

import csv
import json
import math
import re
import sys
import warnings
from pathlib import Path

import numpy as np

warnings.filterwarnings("ignore")

from optiland.fileio import load_codev_file, load_oslo_file, load_zemax_file  # noqa: E402
from optiland.fileio.codev.reader.parser import CodeVDataParser  # noqa: E402
from optiland.fileio.zemax.reader import converter as zmx_converter  # noqa: E402
from optiland.fileio.zemax.reader.parser import ZemaxDataParser  # noqa: E402
from optiland.materials import IdealMaterial  # noqa: E402
from optiland.rays import RealRays  # noqa: E402

D_LINE_NM = 587.5618
MAX_FIELD_DEG = 89
# Lengths in mm; the pupil and the focal length as a share of their own size.
LIMITS = {
    "image_mm": 1e-6,
    "index": 1e-7,
    "position_mm": 1e-9,
    "aperture_mm": 1e-9,
    "object_mm": 1e-9,
    "pupil_share": 1e-6,
    "focal_share": 1e-6,
    "field_share": 1e-6,
}
CSV_LIMITS = {"value": 0.0, "index": 1e-8}


def load_seq(path):
    """CODE V: the geometry through optiland's reader, the private glasses through a table read here."""
    text = Path(path).read_text(encoding="ascii")
    block = re.search(r"^PRV\s*$(.*?)^END\s*$", text, re.M | re.S).group(1)
    waves = [float(v) for v in re.search(r"PWL(.*)", block).group(1).split()]
    primary = int(re.search(r"^REF (\d+)", text, re.M).group(1)) - 1
    table = {
        name: [float(v) for v in row.split("!")[0].split()] for name, row in re.findall(r"^\s*'(\w+)'(.*)$", block, re.M)
    }
    original = CodeVDataParser._parse_glass
    CodeVDataParser._parse_glass = lambda self, token: IdealMaterial(n=table[token.strip("'")][primary])
    try:
        optic = load_codev_file(str(path))
    finally:
        CodeVDataParser._parse_glass = original
    lines = [s for s in text.splitlines() if re.match(r"S \S", s)]
    glasses = [m.group(1) if (m := re.search(r"'(\w+)'", s)) else None for s in lines]
    return optic, [None if g is None else dict(zip(waves, table[g], strict=True)) for g in glasses]


def load_zmx(path):
    """Zemax: optiland's reader, with XDAT rows turned into the odd or even asphere they describe."""

    def read_xdat(self, data):
        self._current_surf_data.setdefault("xdat", {})[int(data[1])] = float(data[2])

    original_store, original_init = ZemaxDataParser._store_current_surface, ZemaxDataParser.__init__

    def init(self, *args, **kwargs):
        original_init(self, *args, **kwargs)
        self._operand_table["XDAT"] = lambda data: read_xdat(self, data)

    def store(self):
        surf = self._current_surf_data
        if surf.get("type") in ("xasphere", "xosphere"):
            count, radius = int(surf["xdat"][1]), surf["xdat"][2]
            odd = surf["type"] == "xosphere"
            surf["type"] = "odd_asphere" if odd else "even_asphere"
            surf["terms"] = [surf["xdat"][i + 3] / radius ** ((i + 1) * (1 if odd else 2)) for i in range(count)]
        original_store(self)

    original_coeffs = zmx_converter.ZemaxToOpticConverter._configure_surface_coefficients
    zmx_converter.ZemaxToOpticConverter._configure_surface_coefficients = lambda self, data: (
        data["terms"] if "terms" in data else original_coeffs(self, data)
    )
    ZemaxDataParser.__init__, ZemaxDataParser._store_current_surface = init, store
    try:
        return load_zemax_file(str(path)), None
    finally:
        ZemaxDataParser.__init__, ZemaxDataParser._store_current_surface = original_init, original_store
        zmx_converter.ZemaxToOpticConverter._configure_surface_coefficients = original_coeffs


def load_len(path):
    return load_oslo_file(str(path)), None


READERS = {"zmx": load_zmx, "seq": load_seq, "len": load_len}


def scalar(value):
    return float(np.asarray(value).ravel()[0])


def share(got, want):
    return abs(got - want) / abs(want)


def compare(optic, tables, ref, kind):
    """The largest difference of each quantity between what was read back and what was exported."""
    worst = dict.fromkeys(LIMITS, 0.0)
    want = ref["surfaces"]
    got = list(optic.surfaces)[1:-1]
    if len(got) != len(want):
        raise ValueError(f"{len(got)} surfaces read, {len(want)} written")
    # A Zemax model glass is each program's own fit away from d, so a .zmx is held to d; OSLO and CODE V state every line.
    primary_nm = ref["linesNm"][0]
    rays_nm = D_LINE_NM if kind == "zmx" else primary_nm
    lines = range(3) if kind == "len" else range(1)
    z = 0.0
    for i, (surface, row) in enumerate(zip(got, want, strict=True)):
        if hasattr(surface.geometry, "tol"):  # optiland's default, 1e-6 mm, is coarser than this comparison
            surface.geometry.tol, surface.geometry.max_iter = 1e-12, 100
        worst["position_mm"] = max(worst["position_mm"], abs(float(surface.geometry.cs.z) - z))
        z += row["thickness"]
        if bool(surface.is_stop) != row["isStop"]:
            raise ValueError(f"stop flag differs at {row['label']}")
        if row["clips"] and surface.aperture is not None:
            worst["aperture_mm"] = max(worst["aperture_mm"], abs(float(surface.aperture.r_max) - row["semiDiameter"]))
        medium = row["medium"]
        for line in lines:
            stated = medium and (medium["modelIndices"][0] if kind == "zmx" else medium["indices"][line])
            nm = rays_nm if kind == "zmx" else ref["linesNm"][line]
            read = scalar(surface.material_post.n(nm / 1000))
            worst["index"] = max(worst["index"], abs(read - (stated or 1.0)))
        if tables is not None and medium:
            for line, nm in enumerate(ref["linesNm"]):
                worst["index"] = max(worst["index"], abs(tables[i][nm] - medium["indices"][line]))
    worst["position_mm"] = max(worst["position_mm"], abs(float(optic.surfaces[-1].geometry.cs.z) - z))
    # The object, and the first-order numbers optiland derives from the file: a floating stop, EPD or EBR gives a pupil.
    distance = ref["objectDistanceMm"]
    if bool(optic.object_surface.is_infinite) != (distance is None):
        raise ValueError("one object is at infinity and the other is not")
    if distance is not None:
        worst["object_mm"] = abs(float(optic.object_surface.geometry.cs.z) + distance)
    if kind != "zmx" or primary_nm == D_LINE_NM:
        # optiland gives an inverted pupil, which some macro lenses have at close focus, a negative diameter.
        worst["pupil_share"] = share(abs(scalar(optic.paraxial.EPD())), ref["entrancePupilDiameterMm"])
        worst["focal_share"] = share(scalar(optic.paraxial.f2()), ref["focalLengthMm"])
    # Zemax and CODE V state the outer field as an angle; OSLO states a finite object's height.
    field = min(ref["halfFieldDeg"], MAX_FIELD_DEG)
    if kind == "len" and distance is not None:
        field = distance * math.tan(math.radians(field))
    worst["field_share"] = share(float(np.max(np.abs(np.asarray(optic.fields.y_fields)))), field)
    rays = ref["raysD" if kind == "zmx" else "rays"]
    if rays:
        columns = np.array([r["origin"] + r["direction"] for r in rays]).T
        traced = RealRays(*columns, np.ones(len(rays)), np.full(len(rays), rays_nm / 1000))
        optic.surfaces.trace(traced)
        landed = np.column_stack([np.asarray(traced.x), np.asarray(traced.y)])
        miss = np.abs(landed - np.array([r["image"] for r in rays]))
        worst["image_mm"] = float(np.max(miss)) if np.all(np.isfinite(miss)) else math.inf
    return worst


def compare_csv(path, ref):
    """Reads the table as a spreadsheet would and compares every cell with the exported surface."""
    raw = path.read_bytes()
    if not raw.startswith(b"\xef\xbb\xbf"):
        raise ValueError("no byte-order mark")
    rows = list(csv.reader(raw.decode("utf-8-sig").splitlines()))
    first = next(i for i, row in enumerate(rows) if not row[0].startswith("#"))
    heading, table = rows[first], rows[first + 1 :]
    want = ref["surfaces"]
    if len(table) != len(want):
        raise ValueError(f"{len(table)} surfaces read, {len(want)} written")
    worst = dict.fromkeys(CSV_LIMITS, 0.0)
    for cells, row in zip(table, want, strict=True):
        got = dict(zip(heading, cells, strict=True))
        terms = {f"A{term['power']}": term["coefficient"] for term in row["terms"]}
        if set(terms) - set(heading):
            raise ValueError(f"no column for {sorted(set(terms) - set(heading))}")
        numbers = {
            "radius_mm": math.inf if row["radius"] is None else row["radius"],
            "thickness_mm": row["thickness"],
            **({"clear_semi_diameter_mm": row["semiDiameter"]} if row["clips"] else {}),
            **({"K": row["conic"]} if row["conic"] else {}),
            **terms,
        }
        for column, value in numbers.items():
            if float(got[column]) != value:
                worst["value"] = max(worst["value"], abs(float(got[column]) - value))
        empty = {"K", *(h for h in heading if re.fullmatch(r"A\d+", h))} - set(numbers)
        if any(got.get(column) for column in empty) or (got["clear_semi_diameter_mm"] and not row["clips"]):
            raise ValueError(f"a value the surface does not have at {row['label']}")
        if got["surface"] != row["label"] or (got["stop"] == "yes") != row["isStop"]:
            raise ValueError(f"label or stop differs at {row['label']}")
        worst["index"] = max(worst["index"], abs(float(got["n_primary"]) - row["statedIndex"]))
    return worst


def main():
    folder = Path(sys.argv[1])
    options = dict(a[2:].split("=") for a in sys.argv[2:] if a.startswith("--"))
    keys = [a for a in sys.argv[2:] if not a.startswith("--")]
    shard, shards = (int(v) for v in options.get("shard", "0/1").split("/"))
    refs = sorted(p for p in folder.glob("*.ref.json") if not keys or p.name.removesuffix(".ref.json") in keys)
    report = {}
    for kind in options.get("formats", "zmx,seq,len,csv").split(","):
        limits = CSV_LIMITS if kind == "csv" else LIMITS
        entry = report[kind] = {"files": 0, "withoutRays": 0, "worst": dict.fromkeys(limits, 0.0), "failed": {}}
        for path in refs[shard::shards]:
            ref = json.loads(path.read_text())
            source = folder / f"{ref['key']}.{kind}"
            if not source.exists():
                continue
            entry["files"] += 1
            entry["withoutRays"] += kind != "csv" and not ref["rays"]
            try:
                worst = compare_csv(source, ref) if kind == "csv" else compare(*READERS[kind](source), ref, kind)
            except Exception as error:  # noqa: BLE001 - every failure is a row of the report
                entry["failed"][ref["key"]] = f"{type(error).__name__}: {error}"[:200]
                continue
            over = {k: v for k, v in worst.items() if not v <= limits[k]}
            if over:
                entry["failed"][ref["key"]] = over
            else:
                entry["worst"] = {k: max(v, entry["worst"][k]) for k, v in worst.items()}
    print(json.dumps(report))


main()
