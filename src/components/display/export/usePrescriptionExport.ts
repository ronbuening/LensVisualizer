/**
 * usePrescriptionExport — the choices of the export dialog and the files they stand for.
 *
 * The writers load when the dialog opens. Only positions the source publishes are offered; the one nearest the screen is
 * chosen first, and it can differ from what the sliders show.
 */

import { useEffect, useMemo, useState } from "react";
import { resolvePatentStation } from "../../controls/patentStations.js";
import type { ExportedFile, ExportPosition, ExportProblem } from "../../../optics/prescriptionExport.js";
import type { RuntimeLens } from "../../../types/optics.js";
import { loadChunkWithReload } from "../../../utils/chunkLoadRetry.js";
import { storedZip } from "../../../utils/storedZip.js";
import { EXPORT_CHOICES, type ExportChoice } from "./exportText.js";

type Writers = typeof import("../../../optics/prescriptionExport.js");

/** One file as it leaves the page. */
export interface ExportDownload {
  blob: Blob;
  fileName: string;
}

export interface PrescriptionExport {
  /** `failed` when the writers cannot load or cannot write this lens. */
  status: "loading" | "ready" | "failed";
  positions: readonly ExportPosition[];
  /** Index into `positions`; ignored while `allPositions` is set. */
  positionIndex: number;
  setPositionIndex: (index: number) => void;
  allPositions: boolean;
  setAllPositions: (all: boolean) => void;
  choice: ExportChoice;
  setChoice: (choice: ExportChoice) => void;
  /** Why each format is refused; empty where it is not. */
  problems: Readonly<Record<ExportChoice, readonly ExportProblem[]>>;
  /** The files of the current choice; more than one leaves as a zip. */
  files: readonly ExportedFile[];
  download: () => ExportDownload | null;
}

const NO_PROBLEMS: PrescriptionExport["problems"] = { zemax: [], codev: [], oslo: [], csv: [] };

/** Extension of the file the reader gets for a set of written files. */
export function downloadExtension(files: readonly ExportedFile[]): string {
  return files.length > 1 ? ".zip" : (/\.[a-z]+$/.exec(files[0]?.fileName ?? "")?.[0] ?? "");
}

/** Pack written files for download: one as it is, several as a zip named after what they share. */
export function packDownload(files: readonly ExportedFile[], positions: readonly ExportPosition[]): ExportDownload {
  const [first] = files;
  if (files.length > 1) {
    const extension = downloadExtension([first]);
    const lens = first.fileName.slice(0, -`-${positions[0].name}${extension}`.length);
    return {
      blob: new Blob(
        [
          storedZip(
            files.map(({ fileName, text }) => ({ name: fileName, text })),
            new Date(),
          ),
        ],
        {
          type: "application/zip",
        },
      ),
      fileName: `${lens}-${extension.slice(1)}.zip`,
    };
  }
  /* A text type would let some phones rename a .zmx to .txt. */
  const type = first.fileName.endsWith(".csv") ? "text/csv;charset=utf-8" : "application/octet-stream";
  return { blob: new Blob([first.text], { type }), fileName: first.fileName };
}

/**
 * @param L - runtime lens, with a mounted teleconverter as part of it
 * @param zoomT - zoom position on screen when the dialog opened
 * @param focusT - focus position on screen when the dialog opened
 */
export default function usePrescriptionExport(L: RuntimeLens, zoomT: number, focusT: number): PrescriptionExport {
  const [writers, setWriters] = useState<Writers | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [pickedIndex, setPositionIndex] = useState<number | null>(null);
  const [allPositions, setAllPositions] = useState(false);
  const [pickedChoice, setChoice] = useState<ExportChoice | null>(null);

  useEffect(() => {
    let open = true;
    loadChunkWithReload(() => import("../../../optics/prescriptionExport.js")).then(
      (loaded) => open && setWriters(loaded),
      () => open && setLoadFailed(true),
    );
    return () => {
      open = false;
    };
  }, []);

  const offer = useMemo(() => {
    if (!writers) return null;
    const positions = writers.exportPositions(L);
    const nearest = resolvePatentStation(L, zoomT, focusT);
    const problems = {
      zemax: writers.exportProblems(L, "zemax"),
      codev: writers.exportProblems(L, "codev"),
      oslo: writers.exportProblems(L, "oslo"),
      csv: [],
    };
    return {
      positions,
      problems,
      nearestIndex: Math.max(
        0,
        positions.findIndex(
          ({ zoomIndex, focusIndex }) => zoomIndex === nearest?.zoomIndex && focusIndex === nearest.focusIndex,
        ),
      ),
      firstChoice: EXPORT_CHOICES.find((choice) => problems[choice].length === 0) ?? "csv",
    };
  }, [writers, L, zoomT, focusT]);

  const positionIndex = pickedIndex ?? offer?.nearestIndex ?? 0;
  const choice = pickedChoice ?? offer?.firstChoice ?? "zemax";

  const files = useMemo<readonly ExportedFile[] | null>(() => {
    if (!writers || !offer) return [];
    try {
      if (choice === "csv") return [writers.exportPrescriptionTable(L)];
      const wanted = allPositions ? offer.positions : offer.positions.slice(positionIndex, positionIndex + 1);
      const results = wanted.map((position) => writers.exportPrescription(L, position, choice));
      return results.every((result) => result.ok) && results.length ? results : null;
    } catch {
      return null;
    }
  }, [writers, offer, L, choice, allPositions, positionIndex]);

  return {
    status: loadFailed || files === null ? "failed" : offer ? "ready" : "loading",
    positions: offer?.positions ?? [],
    positionIndex,
    setPositionIndex,
    allPositions,
    setAllPositions,
    choice,
    setChoice,
    problems: offer?.problems ?? NO_PROBLEMS,
    files: files ?? [],
    download: () => (files?.length && offer ? packDownload(files, offer.positions) : null),
  };
}
