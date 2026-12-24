# Prescription Export Handoff

How to run `PRESCRIPTION_EXPORT_PLAN.md` in cloud sessions. Each session needs only this repository, once these files are
on `main`. Delete this file with the plan.

## Before The First Session

1. Merge these documents. A cloud session starts from `main`.
2. Answer the three questions at the end of the plan, or accept its assumptions.
3. Give the cloud environment network access to `github.com` and `pypi.org`. Without it the round-trip audit cannot
   install optiland, and a stage that changes a file cannot pass its gate.

## Materials

| Path under `agent_docs/prescription-export/` | Use |
| --- | --- |
| `samples/` | Output for a plain lens and for one with odd-order aspheres |
| `mockups/` | Desktop dialog and phone sheet |

### Running the check

```bash
npm ci
python3.11 -m venv /tmp/optiland
/tmp/optiland/bin/pip install "git+https://github.com/optiland/optiland@a9e544a2"
npm run audit:prescription-export -- --python=/tmp/optiland/bin/python
```

It writes and reads the whole catalog in every position, about a minute on four cores. `--state=wide,tele,close,ring`,
`--out=<dir>` and lens keys narrow it; the header of `scripts/audit-prescription-export.mjs` lists the options. Exit code
1 is a failure and 2 means optiland is missing, so the audit did not run.

## Rules For Every Session

- Read the plan, the format doc and `CLAUDE.md` first. The format doc owns the syntax; if code and doc disagree, find out
  which is wrong and fix both in the same pull request.
- One stage, one branch, one pull request. Commit each finished step.
- Base on the latest `origin/main`. Never commit `agent_docs/generated/` or the README lens count.
- No per-lens tests. Use the smallest synthetic lens that shows the rule.
- **Do not guess syntax.** If a line is not in the format doc, find a genuine file or a manual page and cite it, or
  leave the feature out and say so.
- **Do not loosen a limit to pass the audit.** A lens that fails is a finding: report its key, the format and the size of
  the difference.
- If optiland cannot be installed, stop and say so. Do not open the pull request as verified.
- Say in the pull request what was not checked, including that no commercial program has opened the files.
- Delete the finished stage from the plan in the same pull request.

## Prompts

Start each with one of these. E3, E4 and E5 can run at the same time once E2 has merged, except that E3 and E4 both add
the zip writer: whichever starts second waits for the first to merge.

### E2: link, dialog and phone sheet

```text
Implement stage E2 of PRESCRIPTION_EXPORT_PLAN.md. The writers are in src/optics/export/.

Read first: the plan's "Where It Goes In The Interface" and E2 sections, both files in
agent_docs/prescription-export/mockups/, agent_docs/architecture/viewer-and-diagram.md,
agent_docs/architecture/ui-components.md, agent_docs/architecture/localization.md and agent_docs/changelog.md.

Add the export link to DiagramHeader's title row and the dialog, as a bottom sheet below 900 px. Follow the mockups for
layout and the app's own theme tokens for color. Leave out "Every published position"; that is E4. Add strings in
English, German, Japanese and Korean and record them.

Done when: the standard checks and npm run build pass, and you have checked in a browser at 1440, 820, 390 and 360 px and
in all four themes every point under E2's Verification. Attach screenshots of the desktop dialog, the phone sheet and a
mirror lens's refused formats to the pull request.
```

### E3: exact glass for Zemax

```text
Implement stage E3 of PRESCRIPTION_EXPORT_PLAN.md. E2 has merged.

Fit each exported glass to AGF formula 1 (Schott: n² = a0 + a1·λ² + a2·λ⁻² + a3·λ⁻⁴ + a4·λ⁻⁶ + a5·λ⁻⁸, λ in micrometres)
over 435.8 to 656.3 nm. Fit in a scaled variable by QR: the raw normal equations are badly conditioned. Write the .agf,
name it in GCAT, and offer a zip with the .zmx, the .agf and a short text file. optiland reads .agf folders through the
agf_dirs argument of load_zemax_file.

Done when: the standard checks pass, and the audit reads each pair with every written index within 1e-6 and rays at F
and C within 1e-4 mm.
```

### E4: every published position

```text
Implement stage E4 of PRESCRIPTION_EXPORT_PLAN.md. E2 has merged.

Add "Every published position" to the export dialog: one file per published station, from
src/optics/publishedStations.ts, named by focal length and focus distance, in one zip. Do not write multi-configuration
rows unless the format doc has a genuine sample to cite.

Done when: the standard checks pass; a zoom's file count equals its published station count; and each file is
byte-identical to the one exported at that station by hand.
```

### E5: systems the first release refuses

```text
Implement the row "<system>" of stage E5 in PRESCRIPTION_EXPORT_PLAN.md. E2 has merged.

First show the evidence the row asks for: quote the manual page or genuine file that fixes the syntax, sign and units, and
add it to agent_docs/prescription-export-formats.md. If you cannot find it, stop and report that. Then extend the writers,
the refusal codes and the audit for this system only.

Done when: the standard checks pass, the audit traces every lens of this system within 1e-6 mm, and no other lens's file
changes.
```

## Check By Hand In The Real Programs

For whoever has a license. Use `nikkor-z50f12` (a prime), `nikkor-z-24-70-f28` at tele (a zoom) and
`fujifilm-fujinon-gf-30mm-f35-r-wr` (odd-order aspheres; Zemax and OSLO only). For each program:

1. The file opens with no warning. Note any warning word for word.
2. The focal length matches the value on our page.
3. A layout drawing matches our diagram, including the stop.
4. In OpticStudio, read the index of the first glass at d, F and C and compare it with the `.seq` file's `PRV` rows.
5. Save the file from the program under a new name and send it back. A genuine saved file settles most open syntax,
   including the ray-aiming line. One saved with two configurations unblocks single-file zooms in E4.
