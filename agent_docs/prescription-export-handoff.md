# Prescription Export Handoff

How to run `PRESCRIPTION_EXPORT_PLAN.md` in cloud sessions. Each session needs only this repository, once these files are
on `main`. Delete this file with the plan.

## Before The First Session

1. Merge these documents. A cloud session starts from `main`.
2. Answer the two questions at the end of the plan, or accept its assumptions.
3. Give the cloud environment network access to `github.com` and `pypi.org`. Without it the round-trip audit cannot
   install optiland, and a stage that changes a file cannot pass its gate.

## Materials

| Path under `agent_docs/prescription-export/` | Use |
| --- | --- |
| `samples/` | Output for a prime, for a zoom at close focus and for a lens with odd-order aspheres |

### Running the check

```bash
npm ci
python3.11 -m venv /tmp/optiland
/tmp/optiland/bin/pip install "git+https://github.com/optiland/optiland@a9e544a2"
npm run audit:prescription-export -- --python=/tmp/optiland/bin/python
```

It writes and reads every published position of every lens, about a minute on four cores. Lens keys narrow it and
`--out=<dir>` keeps the files; the header of `scripts/audit-prescription-export.mjs` lists the options. Exit code 1 is a
failure and 2 means optiland is missing, so the audit did not run.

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

Start each with one of these. They can run at the same time.

### E3: exact glass for Zemax

```text
Implement stage E3 of PRESCRIPTION_EXPORT_PLAN.md.

Fit each exported glass to AGF formula 1 (Schott: n² = a0 + a1·λ² + a2·λ⁻² + a3·λ⁻⁴ + a4·λ⁻⁶ + a5·λ⁻⁸, λ in micrometres)
over 435.8 to 656.3 nm. Fit in a scaled variable by QR: the raw normal equations are badly conditioned. Write the .agf,
name it in GCAT, and offer a zip (src/utils/storedZip.ts) with the .zmx, the .agf and a short text file. optiland reads .agf folders through the
agf_dirs argument of load_zemax_file.

Done when: the standard checks pass, and the audit reads each pair with every written index within 1e-6 and rays at F
and C within 1e-4 mm.
```

### E4: one file for every position

```text
Implement stage E4 of PRESCRIPTION_EXPORT_PLAN.md for <Zemax, CODE V or OSLO>.

First show the evidence: a genuine file saved by that program with two configurations. Quote its configuration rows, say
what each value means, and add them to agent_docs/architecture/prescription-export.md. If there is no such file, stop and report
that. Then add a single-file choice beside "All N published positions" for this format: the same positions, from
exportPositions(lens), as configurations.

Done when: the standard checks pass, and the audit reads every configuration back with the gaps, stop and object distance of
the separate file for that position.
```

### E5: systems the first release refuses

```text
Implement the row "<system>" of stage E5 in PRESCRIPTION_EXPORT_PLAN.md.

First show the evidence the row asks for: quote the manual page or genuine file that fixes the syntax, sign and units, and
add it to agent_docs/architecture/prescription-export.md. If you cannot find it, stop and report that. Then extend the writers,
the refusal codes and the audit for this system only.

Done when: the standard checks pass, the audit traces every lens of this system within 1e-6 mm, and no other lens's file
changes.
```

## Check By Hand In The Real Programs

For whoever has a license. Use `nikkor-z50f12` (a prime), `nikkor-z-24-70-f28` at 67.9 mm (a zoom) and
`fujifilm-fujinon-gf-30mm-f35-r-wr` (odd-order aspheres; Zemax and OSLO only). For each program:

1. The file opens with no warning. Note any warning word for word.
2. The focal length matches the value on our page.
3. A layout drawing matches our diagram, including the stop.
4. In OpticStudio, read the index of the first glass at d, F and C and compare it with the `.seq` file's `PRV` rows.
5. Save the file from the program under a new name and send it back. A genuine saved file settles most open syntax,
   including the ray-aiming line. One saved with two configurations unblocks single-file zooms in E4.
