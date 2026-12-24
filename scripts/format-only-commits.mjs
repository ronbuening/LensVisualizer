/**
 * Commits that change only how lens data is written, listed by id where their subject cannot say so: a conversion
 * batch merged under another title, a revert, a rollback with `--to-version 1`, a fix-up, or an annotation of many
 * files that leaves every prescription as it was. A page's modified date skips them (`isFormatOnlyCommit` in
 * build-metadata-lib.mjs), as it skips a commit whose subject begins with a conversion step's ID.
 *
 * Each entry is a full 40-character commit id, with a comment naming what the commit was.
 */
export const FORMAT_ONLY_COMMITS = new Set([
  // #1104: rear-plate identities and sensor-stack notes in 342 lens and teleconverter files; no optics changed.
  "42ca89b30e9e4fafbca7775f7457ee00cdeb15f4",
  // #1114, merged with its commits kept: published zoom-station marks and audit notes in 235 lens files; no optics
  // changed.
  "4c02e4cb1c45439da0b04d65feed59edc4dbd367",
  "04f281a43fd364f61f6df7c590cfb7c1a3516e08",
  "aa97782a0ed24ee054651a108b79928b9a088e8a",
  "ddee4b19504f4ffe9e6b07788eda3a122edb9126",
  "bdfbaf7a6a7a56ff88a5297e9fa5d372227fc9e5",
  "47fcc75d043cb3e570af5e4b62685a855f01ea58",
  "675837db6d1ab633c714208b7ebbceab48f3b56f",
  "40fed5f7092728283971958689344d99cdda94e2",
  "a13b0f222832657d0768d90f30a6387dbffb3a46",
  "d7eefec7705b28293e349958db76643dd9d0dae5",
  "8f24884098d0aeab4097d5ac71324f8dda1e4575",
  "bb20c0576013efa8c4d99d16eae0f8abfad90fb0",
  "36888301c1676f45515996164914b0d7f60a8c1f",
  "4ff11302f23f7b111da1e99694a5deb5002d8270",
  "6d3405325ab5c6a262538a8088cb467f349b951c",
  "50edf2fab4dbabf4af2c87d1cda6d61432d41b4c",
  "0ec991ae8fdcea4870c0a52156504304161d4a2b",
  "3c56d5e8cf99da93d43b04da324fc52dc9365abe",
  "6cdc45afb5ed3d29b89ffbc2c3a8f7ff6b0c4dca",
  "880a66b65a6fe92549035a5e29c4043a4fa16de8",
  "5804309e620844861ab00dc511a1411aacd7a949",
  "5c161e964ccae05fa93eca272b2fc1ec7e3ed12d",
  "295c1d5f282e351a1e4cf9f30db7910e7cec588d",
  "746206fc0d1428fa5cfe2982bcd609c05fea98d3",
  "fd24c8b084ca7379e59f1aa8d3344c5be4d10de8",
  "11cc9170e95f053d79a820b0a0cd5e8c4fc27f6b",
  "e5650f89f1c6f3f832bf452baaac3676ca179822",
  "09cd9733c07141e5372939918dc1cc3994959a62",
]);
