/**
 * Hand a file made in the page to the reader through a temporary link. No network is used.
 *
 * The object URL outlives the click handler, because browsers may start reading it afterwards.
 *
 * @param blob - file contents
 * @param fileName - suggested name, with its extension
 */
export function downloadBlob(blob: Blob, fileName: string): void {
  const objectUrls = URL;
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  try {
    anchor.href = url;
    anchor.download = fileName;
    document.body.append(anchor);
    anchor.click();
  } finally {
    anchor.remove();
    setTimeout(() => objectUrls.revokeObjectURL(url), 1000);
  }
}
