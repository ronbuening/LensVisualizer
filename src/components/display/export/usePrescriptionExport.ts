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
  /** Whether Zemax files come with a glass catalog, which the reader has to install. Kept while another format is chosen. */
  glassCatalog: boolean;
  setGlassCatalog: (wanted: boolean) => void;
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

/**
 * Pack written files for download: one as it is, several as a zip.
 *
 * @param files - files in archive order
 * @param archiveName - name of the zip without its extension; unused for a single file
 */
export function packDownload(files: readonly ExportedFile[], archiveName: string): ExportDownload {
  const [first] = files;
  if (files.length > 1) {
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
      fileName: `${archiveName}.zip`,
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
  const [glassCatalog, setGlassCatalog] = useState(false);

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

  const written = useMemo<{ files: readonly ExportedFile[]; archiveName: string } | null>(() => {
    if (!writers || !offer) return { files: [], archiveName: "" };
    try {
      if (choice === "csv") return { files: [writers.exportPrescriptionTable(L)], archiveName: "" };
      const wanted = allPositions ? offer.positions : offer.positions.slice(positionIndex, positionIndex + 1);
      const withCatalog = choice === "zemax" && glassCatalog;
      const lensFiles = wanted.flatMap((position) => {
        const result = writers.exportPrescription(L, position, choice, { glassCatalog: withCatalog });
        return result.ok ? [result] : [];
      });
      if (!lensFiles.length || lensFiles.length < wanted.length) return null;
      const extension = downloadExtension(lensFiles.slice(0, 1));
      const name = lensFiles[0].fileName.slice(0, -extension.length);
      const stem = allPositions ? name.slice(0, -`-${wanted[0].name}`.length) : name;
      return {
        files: withCatalog ? [...lensFiles, ...writers.exportGlassCatalog(L)] : lensFiles,
        archiveName: `${stem}-${extension.slice(1)}${withCatalog ? "-with-glass" : ""}`,
      };
    } catch {
      return null;
    }
  }, [writers, offer, L, choice, glassCatalog, allPositions, positionIndex]);
  const files = written?.files ?? [];

  return {
    status: loadFailed || written === null ? "failed" : offer ? "ready" : "loading",
    positions: offer?.positions ?? [],
    positionIndex,
    setPositionIndex,
    allPositions,
    setAllPositions,
    choice,
    setChoice,
    glassCatalog,
    setGlassCatalog,
    problems: offer?.problems ?? NO_PROBLEMS,
    files,
    download: () => (written?.files.length ? packDownload(written.files, written.archiveName) : null),
  };
}
