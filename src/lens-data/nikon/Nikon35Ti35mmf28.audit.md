# Audit Log — Nikon NIKKOR 35mm f/2.8 (35Ti)

Patent: US 5,243,468, Fifth Embodiment

## 2026-05-20 — Glass relabel follow-up

### Patent evidence

- Reviewed local patent file `patents/US5243468.pdf`.
- Fifth Embodiment row confirmed L1 / surface 1 nd = 1.69680, vd = 55.6.

### Glass corrections

| Element / surface | Before | After | Disposition |
|---|---|---|---|
| L1 / S1 | `Hoya BACD5...` | `S-LAL14 (OHARA)` | Public OHARA catalog row matches the patent nd/vd pair closely enough for Sellmeier coverage. |

### Analysis sync

- Updated the L1 glass paragraph and summary table.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.4 → 0.446 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 11.4 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: derived unit-focus travel; 0.4 m is the old (production) value.
- `catalog.closeFocusM.marketing` 0.4 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-12-24 — L31 glass label

- Printed pair: 1.64831 / 33.8. Label is now SUMITA SF12 (1.64831 / 33.77; Δnd 0.00000, Δνd −0.03). The previous row, OHARA S-TIM22, missed by Δnd −0.00062 and Δνd −0.01.
- The Abbe numbers agree either way; the partial dispersion differs (P_g,F 0.5887 for SF12, 0.5939 for S-TIM22).
- Axial colour at the paraxial focus, g from d: −0.045 → −0.049 mm; C and F move by 0.001 mm.
- The patent has lens sections only and no aberration plots, so there is no figure to check the curve against. The label is a catalog equivalent; the production supplier stays unspecified.

## 2026-12-31 — Aperture and production evidence

US 5243468 Embodiment 5 Fig. 2 infinity. Nikon 35Ti instructions p.44 show f/22 at the far end of the aperture display in A mode. The Baltimore Camera Club description independently gives the same diaphragm limit. This establishes a production control, not either cemented pair or front air gap.

Change the smallest selectable aperture from f/16 to f/22. Wide-open tracing and the stop radius are unchanged.

[Nikon 35Ti instructions, PDF p. 44](https://www.cameramanuals.org/nikon_pdf/nikon_35_ti.pdf#page=44) · [photos.imageevent.com, PDF p. 4](https://photos.imageevent.com/baltimorecc/focalpoint2016/BCC_Focal_Point_March_2016-final.pdf#page=4)

## 2027-01-01 — Production section and aperture review

US 5243468 Embodiment 5 Fig. 2 infinity. The Nikon 35Ti cutaway reproduced by MIR reads from right to left. The front positive shell, stepped inner compound, separate shutter and iris, thicker rear compound and detached taller exit meniscus agree with the patent. Rockwell separately identifies seven diaphragm blades and two shutter leaves. The front blank appears lower than the exit in both drawings. Neither the mounting seat nor the cutaway specifies the optical opening or precise focus.

Record 7 diaphragm blades.

Reduce the S1 semi-diameter from 10.5 to 7.7 mm. The Fig. 2 front radius spans about 81 units over a 223-unit S1–10 vertex span, or 7.7 mm using the modeled 21.22 mm track. The exit rim stays at 8.5 mm. The cutaway confirms the relative heights without calibrating a clear diameter. Retain the clearance-limited 5.8 and 6.5 mm at S2 and S9 and the inferred stop split.

The infinity trace stays at f/2.880. Full-radius outer-field pupil transmission remains 49.7% and sagittal/tangential photopic diffraction MTF at 30 lp/mm remains 0.339/0.184. The half-radius values remain 94.6% and 0.548/0.104. Both versions render without hidden trim throughout the sampled focus range.

[mir.com.my](https://mir.com.my/rb/photography/companies/nikon/htmls/models/compact-images/Nikon35Ti28Ti/Html/index.htm) · [kenrockwell.com](https://kenrockwell.com/nikon/35ti.htm)
