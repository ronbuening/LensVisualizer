# Adding a Share-Link Version

"Copy link" in the lens builder puts the draft in the URL: `/lens-builder/#lens=<version>.<payload>`. There is no
server copy, so a link someone sent is the only copy of that lens and must open forever. Each version therefore lives in
its own folder under `src/lensBuilder/share/` and is frozen once it ships. What the builder does with an opened link:
[Lens Builder](architecture/ui-components.md#lens-builder).

## What is frozen

Everything in `src/lensBuilder/share/v1/`. Version 1 works in two steps, and both must stay exactly as they are:

- `pack.ts` shortens the JSON. A glass picked from the catalog becomes its line number in `glasses.txt`, and zoom tables
  become whole-number differences. `glasses.txt` is a copy of the catalog made for this version. Do not refresh it when
  the glass catalog changes: a glass it lacks, or whose values have changed since, is simply written out.
- `codec.ts` compresses the result with a model primed on `dictionary.txt`. Any changed byte there changes the model's
  predictions, and old payloads then fail their checksum.

The sample links in `__tests__/src/lensBuilder/releasedShareLinks.json` fail first; restore the code, never the samples.

Comments, types and names may change. So may `notes.ts`, which decides what a new link carries, and `shareLink.ts`, as
long as the `lens` parameter, the version before the dot and every `CODECS` entry keep working.

## When to add a version

Each version stays on the site for good, with its decoder and about 15 KB of dictionary and glass list. Add one for a clear gain (links
at least a fifth shorter on held-out catalog lenses, say) or for content version 1 cannot carry. A new glass, field or
catalog lens needs no version: the codec takes any JSON text and only spends more characters on what it has not seen.

## Steps

1. Create `src/lensBuilder/share/v<n>/` with its own codec and dictionary. Copy what it needs from the previous version
   instead of importing it; `crc32` and other published standards may be shared.
2. Export a `ShareCodec`: `encode(text)` and `decode(payload)` over `A-Z a-z 0-9 - _`, with a checksum that turns a
   cut-off or altered payload into an error.
3. Keep the arithmetic exact: integers below 2^53, floor division, `Math.imul` and 32-bit operations. `Math.exp`,
   `Math.log` and `Math.pow` may differ in the last digit between browsers, which garbles the text.
4. Bound the work of a hostile link before doing it, as `MAX_TEXT_BYTES` does.
5. Add the version to `CODECS` in `src/lensBuilder/share/shareLink.ts` and make it `CURRENT_VERSION`. Keep every earlier
   entry.
6. Append sample links to `releasedShareLinks.json` and the codec to the test's `CODECS`. Before release, round-trip every
   catalog lens once in a scratch script; do not commit that sweep.

Choose the dictionary from public catalog lenses, some of them rewritten as the builder would save them, and score it on
lenses it does not contain. Commit it as a file: a
dictionary built from the catalog would change with every lens correction.

## Changes to the draft format

The version covers the packing only. The text inside is a draft with its own `schema`, and `parseUntrustedDraft` refuses
unknown fields, so renaming or removing a `LensDataV2Input` field would make old links decode and then fail. Such a change
needs an upgrade step for old drafts in `openSharedLens`, between `decode` and `parseUntrustedDraft`, with a sample link
that uses the old field. Autosaved drafts and exported JSON files need the same step.
