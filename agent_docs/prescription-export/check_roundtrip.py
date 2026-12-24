"""Reads exported prescriptions back with optiland and compares them with the rays Surface & Stop traced.

    python check_roundtrip.py <out-dir> [--shard=i/n] [--formats=zmx,seq,len] [lens-key ...]

Needs optiland (checked at a9e544a2, 0.7.0). Two readers are extended here, and only here, because optiland lacks them:
CODE V private catalogues (PRV ... END) and Zemax extended aspheres (XASPHERE, XOSPHERE).
Prints one JSON object: per format the files read, failures, and the largest differences.
"""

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

LIMITS = {"image_mm": 1e-6, "index": 1e-7, "position_mm": 1e-9, "aperture_mm": 1e-9}


def load_seq(path):
    """CODE V: the geometry through optiland's reader, the private glasses through a table read here."""
    text = Path(path).read_text(encoding="ascii")
    block = re.search(r"^PRV\s*$(.*?)^END\s*$", text, re.M | re.S).group(1)
    waves = [float(v) for v in re.search(r"PWL(.*)", block).group(1).split()]
    d_line = int(re.search(r"^REF (\d+)", text, re.M).group(1)) - 1
    table = {
        name: [float(v) for v in row.split("!")[0].split()] for name, row in re.findall(r"^\s*'(\w+)'(.*)$", block, re.M)
    }
    original = CodeVDataParser._parse_glass
    CodeVDataParser._parse_glass = lambda self, token: IdealMaterial(n=table[token.strip("'")][d_line])
    try:
        optic = load_codev_file(str(path))
    finally:
        CodeVDataParser._parse_glass = original
    lines = [s for s in text.splitlines() if re.match(r"S \S", s)]
    glasses = [m.group(1) if (m := re.search(r"'(\w+)'", s)) else None for s in lines]
    return optic, [None if g is None else dict(zip(waves, table[g], strict=True)) for g in glasses]


def load_zmx(path):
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


def compare(optic, tables, ref, kind):
    """The largest difference of each quantity between what was read back and what was exported."""
    worst = dict.fromkeys(LIMITS, 0.0)
    want = ref["surfaces"]
    got = list(optic.surfaces)[1:-1]
    if len(got) != len(want):
        raise ValueError(f"{len(got)} surfaces read, {len(want)} written")
    # A Zemax model glass is each program's own fit away from d, so a .zmx is held to d; OSLO and CODE V state every line.
    rays_nm = 587.5618 if kind == "zmx" else ref["linesNm"][0]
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
        for line in lines:
            stated = row["indexD"] if kind == "zmx" else row["indices"] and row["indices"][line]
            n, nm = stated or 1.0, rays_nm if kind == "zmx" else ref["linesNm"][line]
            read = float(np.asarray(surface.material_post.n(nm / 1000)).ravel()[0])
            worst["index"] = max(worst["index"], abs(read - n))
        if tables is not None and row["indices"]:
            for line, nm in enumerate(ref["linesNm"]):
                worst["index"] = max(worst["index"], abs(tables[i][nm] - row["indices"][line]))
    rays = ref["raysD" if kind == "zmx" else "rays"]
    if rays:
        columns = np.array([r["origin"] + r["direction"] for r in rays]).T
        traced = RealRays(*columns, np.ones(len(rays)), np.full(len(rays), rays_nm / 1000))
        optic.surfaces.trace(traced)
        landed = np.column_stack([np.asarray(traced.x), np.asarray(traced.y)])
        miss = np.abs(landed - np.array([r["image"] for r in rays]))
        worst["image_mm"] = float(np.max(miss)) if np.all(np.isfinite(miss)) else math.inf
    return worst


def main():
    folder = Path(sys.argv[1])
    options = dict(a[2:].split("=") for a in sys.argv[2:] if a.startswith("--"))
    keys = [a for a in sys.argv[2:] if not a.startswith("--")]
    shard, shards = (int(v) for v in options.get("shard", "0/1").split("/"))
    refs = [folder / f"{k}.ref.json" for k in keys] or sorted(folder.glob("*.ref.json"))[shard::shards]
    report = {}
    for kind in options.get("formats", "zmx,seq,len").split(","):
        entry = report[kind] = {"files": 0, "withoutRays": 0, "worst": dict.fromkeys(LIMITS, 0.0), "failed": {}}
        for path in refs:
            ref = json.loads(path.read_text())
            source = folder / f"{ref['key']}.{kind}"
            if not source.exists():
                continue
            entry["files"] += 1
            entry["withoutRays"] += not ref["rays"]
            try:
                worst = compare(*READERS[kind](source), ref, kind)
            except Exception as error:  # noqa: BLE001 - every failure is a row of the report
                entry["failed"][ref["key"]] = f"{type(error).__name__}: {error}"[:200]
                continue
            over = {k: v for k, v in worst.items() if not v <= LIMITS[k]}
            if over:
                entry["failed"][ref["key"]] = over
            else:
                entry["worst"] = {k: max(v, entry["worst"][k]) for k, v in worst.items()}
    print(json.dumps(report, indent=1))


main()
