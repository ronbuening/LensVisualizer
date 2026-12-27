# KMZ MC ZENITAR 50mm f/2 — Audit Log

## Source

[RU 2290675 C1](https://patents.google.com/patent/RU2290675C1/ru), Gauss Type Objective, application 2005120045/28, filed 29 June 2005 and published 27 December 2006. Example 1 uses Table 1 on p. 5 and Fig. 1 on pp. 1–2. Table 3 on p. 7 gives the aberrations at 0.589 µm. All lengths are in millimeters at full size.

The production reference is the [KMZ Zenitar 2/50 data sheet](https://eugigufo.net/files/photovideo/lens/zenitar5020.pdf), pp. 1–2.

## Transcription Check

All ten radii, nine axial spacings, ten clear diameters and six glass entries agree with Table 1. The stop divides the printed 9.35 mm gap after surface 5 into 4.30 and 5.05 mm. The image gap is the printed 38.15 mm. The two cemented interfaces are surfaces 4 and 7.

Page 4 identifies the sodium D line for both index and Abbe number. The fitted curves give nD = 1.656798 and νD = 51.123 for TK21 (LZOS) and nD = 1.659397 and νD = 57.359 for STK3 (LZOS). These match four elements at the printed index precision. The corresponding match counts at the helium d, sodium D and mercury e lines are 0, 4 and 0. The model estimates dispersion from the printed Abbe numbers for L3, BF24, and L4, F19. Their labels are Unmatched (nd 1.6344 / νd 36.76) and Unmatched (nd 1.613369 / νd 34.28). Both pairs refer to sodium D.

The [LZOS catalog](https://lzos.ru/upload/iblock/818/818322c0e82195aba7b3c9b1441649b9.pdf#page=31) lists БФ-24 at helium d (1.634551, 36.77). [GOST R 72015-2025, Tables 2 and 3](https://rags.ru/documents/dop_documents/10/gost_44688/0/gost.html) gives the corresponding sodium D pair (1.6344, 36.76), exactly as printed in Table 1. Neither BF24 nor F19 has a curve in the model’s glass catalog. Table 3 of the patent gives aberrations at 589 nm only.

## First-Order Check

| Quantity | Patent, Example 1 | Calculation |
| --- | ---: | ---: |
| Focal length | 52.2 mm | 52.26427 mm |
| Back focus | 38.15 mm | 38.14796 mm |
| First to last vertex | 36.30 mm from Table 1 | 36.30 mm |
| First vertex to film | 74.45 mm from Table 1 | 74.45 mm |
| Nominal aperture | f/2 | f/2.000 |
| Full field | 46° | 45.85° to the 24 × 36 mm corner |

Example 1 lists no glass after surface 10. In air the printed film plane lies 0.00204 mm behind paraxial focus. At f/2 one depth of focus at 587.6 nm is 0.00470 mm. The offset is 0.43 depth, within the ten-depth limit, so the printed spacing stands.

The 26.0 mm front opening trims the nominal 26.132 mm axial pupil. The nominal marginal ray exceeds the clear radii of surfaces 1–8. Surface 5 limits the incident beam radius to 12.9487 mm. With the iris alone it would be 13.1734 mm, giving an effective f-number of 2 × 13.1734 / 12.9487 ≈ 2.03, 1.7% above nominal. The clear radii remain as printed. The full 21.63 mm frame half-diagonal is reachable. At infinity, rays reach the film from 95.9% of the sampled iris area on axis and 24.7% at the model’s 21.65 mm corner. These estimates use a 64 × 64 grid across the iris.

The four ratios below Table 1 are 0.5526, 1.0376, 0.2372 and 0.1675. The printed dimensions and 52.2 mm focal length give 0.552641, 1.037574, 0.236978 and 0.167341. Using the calculated focal length of 52.26427 mm gives 0.237269 and 0.167548 for the last two ratios. The KMZ sheet’s 52.24 mm gives 0.237159 and 0.167470, which round to the printed ratios. The first and last radii have equal magnitudes.

### Comparison with Table 3

The axial fan uses the surviving rays at f/2. The off-axis fans use a 23° half-field and the printed openings. The meridional displacement is measured from the chief ray. The sagittal fan crosses the stop through its center. The two focus shifts come from neighboring rays about the chief ray. Negative shifts lie toward the lens.

| Quantity | Table 3 | Calculated |
| --- | ---: | ---: |
| Axial transverse spherical aberration | ≤ 0.020 mm | 0.01971 mm |
| Meridional transverse aberration | ≤ 0.019 mm | 0.02057 mm |
| Sagittal transverse aberration | ≤ 0.100 mm | 0.11957 mm |
| Meridional focus shift | −0.345 mm | −0.35928 mm |
| Sagittal focus shift | −0.097 mm | −0.08712 mm |
| Distortion | −2.1% | −2.1466% |

The focal length and the Table 3 differences remain unresolved. The calculated focal length rounds to 52.3 mm at the precision of the summary. The two off-axis fan maxima exceed the printed limits by 0.00157 and 0.01957 mm. Using the ray halfway between the two surviving meridional limits at the iris gives focus shifts of −0.3064 and −0.0924 mm. The patent leaves the precise fan sampling and reference ray unspecified. No single digit change accounts for the first-order and aberration figures together.

## Values Not Printed in the Patent

The clear radii are half the printed diameters. Fig. 1 shows square edges on the outer singlets. The model infers flat lands from the difference between each singlet’s two printed clear radii. Surface 2 extends from 12.85 to 13.00 mm and surface 9 from 11.80 to 12.10 mm. Neither land changes the clear opening. Fig. 1 and the KMZ section also show both doublets with a square outer edge that runs past the cemented face. Surface 4 is therefore drawn to 12.10 mm and surface 7 to 10.35 mm, with their printed clear radii of 11.25 and 9.80 mm unchanged. The drawings also show a bevel on the two iris-facing faces, which the model approximates with a sloping edge. The drawing exaggerates the curvature of the cemented faces and the gap between the rear doublet and the last singlet. The section follows Table 1 for both.

The iris radius of 9.07197 mm follows from the paraxial ray height at the stop for a 13.06607 mm entrance pupil radius at f/2. The six blades and later f/16 limit come from the KMZ sheet.

The patent gives only infinity. Eight calculated settings move the entire lens and iris as one unit. Each setting preserves the infinity offset at the subject-to-film distance given by 0.35 m divided by the focus setting. At 0.35 m the rear gap is 49.562912 mm, an extension of 11.412912 mm. The calculated magnification is −0.2184×.

The offset rounds to 0.00204 mm at all nine settings. Between settings the largest interpolation error is 0.01775 mm, giving a maximum absolute offset of 0.01978 mm. The corner chief ray clears all ten surfaces at every setting. Its smallest clearance is 3.54 mm at infinity.

## Product Identification

The family link is strong and the identification of Example 1 is probable. KMZ credits Byshkin and gives six elements in four groups, f/2, a 26.0 mm first clear diameter, 52.24 mm focal length, 38.12 mm back focus and a 36.3 mm vertex span. Example 1 reproduces that span exactly. Example 2 spans 37.72 mm. The patent was filed in 2005, ten years after production began in 1995.

With one axial scale and origin for each example, the ten vertices in the KMZ section differ from Example 1 by about 0.7 mm RMS and 1.2 mm at most. The corresponding differences for Example 2 are about 1.2 and 2.5 mm. The small printed section limits each reading to about 0.2 mm. The production drawing shows straight cemented joins, as in Example 2. In Example 1 the two joins depart from a plane by only 0.29 and 0.15 mm at their clear edges. The dimensions and overall vertex positions favor Example 1.

## Corrections, 2026-12-26

The first version listed the Abbe numbers only in the glass labels and used the calculated 52.26427 mm as the design focal length. Table 1 gives Abbe numbers of 51.11, 51.11, 36.76, 34.28, 57.33 and 51.11 in element order. The patent states a design focal length of 52.2 mm.

Rim, glass and data review:

- Kept all ten printed openings and both singlet lands. Extended the drawn cemented faces to the outer edges of the doublets.
- Labeled L3 and L4 by their optical values and distinguished the published BF24 data from the estimate used here.
- Recorded the air space behind the lens, the f/2 design aperture, the 46° field and the 190 g weight for K2 and M2.

## Remaining Questions

The exact production curvatures and glass batches remain uncertain. The patent describes anomalous dispersion in F19 without giving its numerical partial dispersion. The production sheet gives the closest focus but leaves the internal motion unspecified. The cause of the Table 3 differences remains open.
