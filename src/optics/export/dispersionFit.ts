/**
 * Dispersion fit — the Schott formula through this site's own index curve of a glass.
 *
 * n² = a0 + a1·λ² + a2·λ⁻² + a3·λ⁻⁴ + a4·λ⁻⁶ + a5·λ⁻⁸, λ in micrometres. The engine's curve is a catalog formula moved to
 * the source's index, or a curve through printed line indices, so no published coefficients describe it.
 */

/** Exponents of λ, in the order the formula lists its coefficients. */
const EXPONENTS: readonly number[] = [0, 2, -2, -4, -6, -8];
/** The engine's index curve is made for the span from the g to the C line. */
const SHORTEST_NM = 435.8343;
const LONGEST_NM = 656.2725;
const SAMPLES = 23;
/** Powers of λ/0.55 µm stay near 1; powers of λ itself would cost the fit most of its digits. */
const SCALE_UM = 0.55;

export type SchottCoefficients = readonly [number, number, number, number, number, number];

/**
 * Index the formula gives.
 *
 * @param coefficients - a0 to a5
 * @param wavelengthNm - wavelength in nm
 * @returns refractive index
 */
export function schottIndex(coefficients: SchottCoefficients, wavelengthNm: number): number {
  const um = wavelengthNm / 1000;
  return Math.sqrt(EXPONENTS.reduce((sum, exponent, i) => sum + coefficients[i] * um ** exponent, 0));
}

/**
 * Fit the formula to an index curve, exactly at one wavelength.
 *
 * Least squares over the visible span by QR (Gram-Schmidt, applied twice): the normal equations are too badly
 * conditioned. The constant is then moved so that the reference wavelength, where the source states its index, keeps
 * every digit; an error there would shift the focus of the whole lens.
 *
 * @param indexAt - index at a wavelength in nm
 * @param referenceNm - wavelength to hold exactly
 * @returns a0 to a5 for λ in micrometres
 */
export function fitSchott(indexAt: (nm: number) => number, referenceNm: number): SchottCoefficients {
  const samples = Array.from(
    { length: SAMPLES },
    (_, i) => SHORTEST_NM + (i * (LONGEST_NM - SHORTEST_NM)) / (SAMPLES - 1),
  );
  const target = samples.map((nm) => indexAt(nm) ** 2);
  const reference = indexAt(referenceNm) ** 2;
  if (target.every((value) => value === reference)) return [reference, 0, 0, 0, 0, 0];

  const basis: number[][] = [];
  const upper = EXPONENTS.map(() => EXPONENTS.map(() => 0));
  EXPONENTS.forEach((exponent, column) => {
    let vector = samples.map((nm) => (nm / 1000 / SCALE_UM) ** exponent);
    for (let pass = 0; pass < 2; pass++)
      basis.forEach((unit, row) => {
        const along = dot(unit, vector);
        upper[row][column] += along;
        vector = vector.map((value, i) => value - along * unit[i]);
      });
    const length = Math.sqrt(dot(vector, vector));
    upper[column][column] = length;
    basis.push(vector.map((value) => value / length));
  });
  const scaled = EXPONENTS.map(() => 0);
  for (let row = EXPONENTS.length - 1; row >= 0; row--) {
    const known = scaled.reduce((sum, value, column) => sum + (column > row ? upper[row][column] * value : 0), 0);
    scaled[row] = (dot(basis[row], target) - known) / upper[row][row];
  }
  const [, a1, a2, a3, a4, a5] = scaled.map((value, i) => value / SCALE_UM ** EXPONENTS[i]);
  const withoutConstant = schottIndex([1, a1, a2, a3, a4, a5], referenceNm) ** 2 - 1;
  return [reference - withoutConstant, a1, a2, a3, a4, a5];
}

function dot(a: readonly number[], b: readonly number[]): number {
  return a.reduce((sum, value, i) => sum + value * b[i], 0);
}
