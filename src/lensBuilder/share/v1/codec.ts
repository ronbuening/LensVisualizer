/**
 * The compressor of share-link version 1. FROZEN: links in the wild depend on every constant here and on
 * `dictionary.txt`. Any change to either breaks them, so an improvement goes in a new version folder instead
 * (`agent_docs/adding_a_share_link_version.md`).
 *
 * The text's UTF-8 bytes are predicted one bit at a time by a small context-mixing model and the surprises are written
 * by an arithmetic coder. Ten contexts each guess the next bit, four mixers weigh those guesses by what worked before in
 * the same field or position, and a last step weighs the mixers. Both sides first run the model over the dictionary,
 * a sample of lens JSON, so a short draft starts from a model that knows the field names, glasses and number shapes.
 *
 * Every browser must reproduce the encoder's predictions exactly. The arithmetic is therefore integers held in doubles
 * below 2^53, with floor division, `Math.imul` and 32-bit operations only; functions whose last digit is
 * implementation-defined (`Math.exp`, `Math.log`, `Math.pow`) must not appear.
 */

/** Longest text a link carries, in UTF-8 bytes: three times the longest catalog lens; bounds a hostile link's work. */
export const MAX_TEXT_BYTES = 200_000;

/** 4096 / (1 + e^(-x / 256)) at x = -2048, -1920 … 2048. */
const LOGISTIC = [
  1, 2, 3, 6, 10, 16, 27, 45, 73, 120, 194, 310, 488, 747, 1101, 1546, 2047, 2549, 2994, 3348, 3607, 3785, 3901, 3975,
  4022, 4050, 4068, 4079, 4085, 4089, 4092, 4093, 4094,
];
function squash(x: number): number {
  if (x > 2047) return 4095;
  if (x < -2047) return 1;
  const low = x & 127;
  const index = (x >> 7) + 16;
  return (LOGISTIC[index] * (128 - low) + LOGISTIC[index + 1] * low + 64) >> 7;
}
/** Inverse of `squash`, indexed by a 12-bit probability. */
const STRETCH = new Int16Array(4096).fill(2047);
for (let x = -2047, next = 0; x <= 2047; x++) for (const end = squash(x); next <= end; next++) STRETCH[next] = x;

const TABLE_BITS = 19;
const CONTEXTS = 10;
const MIXERS = 4;
/** Weight sets per mixer. */
const MIXER_SETS = 256;
const INPUTS = CONTEXTS + 1;
/** Adaptation rate after n visits, in 1/65536: about 1 / (n + 1.6), held at the last entry. */
const RATES = Array.from({ length: 31 }, (_, n) => Math.floor(655_360 / (10 * n + 16)));
const MATCH_MIN = 5;
const QUOTE = 34;
const COMMA = 44;
const COLON = 58;
const OPEN_BRACKET = 91;

const mix = (hash: number, value: number): number => {
  const h = Math.imul(hash ^ value, 0x5bd1e995);
  return h ^ (h >>> 15);
};

class Model {
  private readonly probabilities = Array.from({ length: CONTEXTS }, () => new Uint16Array(1 << TABLE_BITS).fill(32768));
  private readonly visits = Array.from({ length: CONTEXTS }, () => new Uint8Array(1 << TABLE_BITS));
  private readonly weights = Array.from({ length: MIXERS }, () => new Int32Array(MIXER_SETS * INPUTS).fill(14000));
  private readonly hashes = new Int32Array(CONTEXTS);
  private readonly slots = new Int32Array(CONTEXTS);
  private readonly inputs = new Int32Array(INPUTS);
  private readonly mixers = new Int32Array(MIXERS);
  private readonly stretched = new Int32Array(MIXERS);
  private readonly outputs = new Int32Array(MIXERS).fill(2048);
  /** How far each mixer is trusted, in 1/65536, for each state of `partial`. */
  private readonly shares = new Int32Array(256 * MIXERS).fill(65536 / MIXERS);
  private combined = 2048;
  private readonly history: number[] = [];
  private readonly lastSeen = new Map<number, number>();
  /** Bits of the current byte so far, after a leading 1. */
  private partial = 1;
  private matchAt = 0;
  private matchLength = 0;
  private token = 0;
  private inString = false;
  private key = 0;
  private value = 0;
  private valueLength = 0;
  private previousValue = 0;
  /** Chance that the next bit is 1, from 1 to 4094 in 1/4096. */
  probability = 2048;

  constructor(dictionary: Uint8Array) {
    this.predict();
    for (const byte of dictionary) for (let bit = 7; bit >= 0; bit--) this.update((byte >> bit) & 1);
  }

  private predict(): void {
    const { partial, inputs } = this;
    for (let i = 0; i < CONTEXTS; i++) {
      const slot = mix(this.hashes[i], Math.imul(partial, 0x9e3779b1)) >>> (32 - TABLE_BITS);
      this.slots[i] = slot;
      inputs[i] = STRETCH[this.probabilities[i][slot] >> 4];
    }
    inputs[CONTEXTS] = 0;
    if (this.matchLength > 0) {
      const expected = this.history[this.matchAt] | 256;
      const depth = 31 - Math.clz32(partial);
      if (expected >> (8 - depth) === partial)
        inputs[CONTEXTS] = Math.min(this.matchLength, 32) * ((expected >> (7 - depth)) & 1 ? 48 : -48);
      else this.matchLength = 0;
    }
    this.mixers[0] = Math.min(this.matchLength, 31) * INPUTS;
    this.mixers[1] = (this.inString ? 0 : 1 + Math.min(this.valueLength, 14)) * INPUTS;
    this.mixers[2] = ((this.key & 127) * 2 + (this.inString ? 1 : 0)) * INPUTS;
    this.mixers[3] = (this.history.at(-1) ?? 0) * INPUTS;
    let total = 0;
    for (let m = 0; m < MIXERS; m++) {
      let sum = 0;
      for (let i = 0; i < INPUTS; i++) sum += inputs[i] * this.weights[m][this.mixers[m] + i];
      this.stretched[m] = Math.max(-2047, Math.min(2047, Math.floor(sum / 65536)));
      this.outputs[m] = squash(this.stretched[m]);
      total += this.stretched[m] * this.shares[partial * MIXERS + m];
    }
    this.combined = squash(Math.max(-2047, Math.min(2047, Math.floor(total / 65536))));
    this.probability = Math.max(1, Math.min(4094, this.combined));
  }

  update(bit: number): void {
    const combinedError = ((bit << 12) - this.combined) * 6;
    for (let m = 0; m < MIXERS; m++)
      this.shares[this.partial * MIXERS + m] += (this.stretched[m] * combinedError + 0x2000) >> 14;
    for (let m = 0; m < MIXERS; m++) {
      const error = ((bit << 12) - this.outputs[m]) * 14;
      const weights = this.weights[m];
      for (let i = 0; i < INPUTS; i++) weights[this.mixers[m] + i] += (this.inputs[i] * error + 0x2000) >> 14;
    }
    for (let i = 0; i < CONTEXTS; i++) {
      const slot = this.slots[i];
      const seen = this.visits[i][slot];
      const probability = this.probabilities[i][slot];
      this.probabilities[i][slot] = probability + Math.floor((((bit ? 65535 : 0) - probability) * RATES[seen]) / 65536);
      if (seen < RATES.length - 1) this.visits[i][slot] = seen + 1;
    }
    this.partial = (this.partial << 1) | bit;
    if (this.partial > 255) this.endByte(this.partial & 255);
    this.predict();
  }

  private endByte(byte: number): void {
    const { history, hashes } = this;
    this.partial = 1;
    if (this.matchLength > 0 && history[this.matchAt] === byte) {
      this.matchLength++;
      this.matchAt++;
    } else this.matchLength = 0;
    history.push(byte);
    const end = history.length;
    if (end >= MATCH_MIN) {
      let recent = 0;
      for (let i = 1; i <= MATCH_MIN; i++) recent = mix(recent, history[end - i] + 1);
      const seenAt = this.matchLength === 0 ? this.lastSeen.get(recent) : undefined;
      if (seenAt !== undefined) {
        this.matchAt = seenAt;
        while (this.matchLength < 32 && history[seenAt - 1 - this.matchLength] === history[end - 1 - this.matchLength])
          this.matchLength++;
      }
      this.lastSeen.set(recent, end);
    }
    this.readJson(byte);
    let order = 0;
    for (let i = 1; i <= 6; i++) {
      order = mix(order, (history[end - i] ?? 0) + 1);
      if (i !== 5) hashes[i === 6 ? 4 : i - 1] = order;
    }
    hashes[5] = mix(this.key, byte + 1);
    hashes[6] = mix(this.key, this.value);
    hashes[7] = mix(mix(this.previousValue, this.key), this.value);
    hashes[8] = mix(mix(this.key, this.valueLength + 1), byte + 1);
    /* A radius's later digits are close to random; this keeps the other contexts from guessing at them. */
    hashes[9] = mix(this.key, Math.min(this.valueLength, 12) + 7919);
    for (let i = 0; i < CONTEXTS; i++) hashes[i] = mix(hashes[i], i + 1);
  }

  /** Follow the JSON structure: the key being written, its value so far and the value before it. */
  private readJson(byte: number): void {
    if (byte === QUOTE) {
      this.inString = !this.inString;
      if (this.inString) this.token = 0;
    } else if (this.inString) this.token = mix(this.token, byte);
    if (!this.inString && byte === COLON) {
      this.key = this.token;
      this.value = this.valueLength = 0;
    } else if (!this.inString && (byte === COMMA || byte === OPEN_BRACKET)) {
      if (byte === COMMA) this.previousValue = this.value;
      this.value = this.valueLength = 0;
    } else {
      this.value = mix(this.value, byte);
      this.valueLength++;
    }
  }
}

/** Split point of the coder's range for the chance that the next bit is 1. */
const split = (low: number, high: number, probability: number): number =>
  low + Math.floor(((high - low) * probability) / 4096);

/** The text's length in 7-bit groups, lowest first, each but the last with its top bit set. */
function lengthBytes(length: number): number[] {
  const bytes: number[] = [];
  for (; length > 127; length >>= 7) bytes.push((length & 127) | 128);
  return [...bytes, length];
}

/**
 * @param text - at most `MAX_TEXT_BYTES` of UTF-8
 * @param dictionary - the version's priming text
 * @returns the text's length, then the coded bits
 */
export function compress(text: Uint8Array, dictionary: Uint8Array): Uint8Array {
  if (text.length > MAX_TEXT_BYTES) throw new RangeError("Text is too long for a share link");
  const model = new Model(dictionary);
  const out = lengthBytes(text.length);
  let low = 0;
  let high = 0xffffffff;
  for (const byte of text)
    for (let shift = 7; shift >= 0; shift--) {
      const bit = (byte >> shift) & 1;
      const middle = split(low, high, model.probability);
      if (bit) high = middle;
      else low = middle + 1;
      model.update(bit);
      while ((low ^ high) >>> 24 === 0) {
        out.push(high >>> 24);
        low = (low << 8) >>> 0;
        high = ((high << 8) | 255) >>> 0;
      }
    }
  /* One more byte lands inside the final range; the decoder reads zeros past the end. */
  out.push((low >>> 24) + 1);
  return Uint8Array.from(out);
}

/**
 * @param data - bytes from `compress`; anything else yields wrong text or an error, so the caller checks a checksum
 * @param dictionary - the version's priming text
 * @returns the original UTF-8 bytes
 */
export function decompress(data: Uint8Array, dictionary: Uint8Array): Uint8Array {
  let at = 0;
  let length = 0;
  for (let shift = 0, more = true; more && shift <= 14; shift += 7) {
    const byte = data[at++] ?? 0;
    length |= (byte & 127) << shift;
    more = byte > 127;
  }
  if (length > MAX_TEXT_BYTES) throw new RangeError("Compressed text is too long");
  const model = new Model(dictionary);
  let low = 0;
  let high = 0xffffffff;
  let code = 0;
  const shiftIn = () => {
    /* A whole payload is read at most three bytes past its end; a cut-off one runs on and stops here. */
    if (at > data.length + 2) throw new RangeError("Compressed text is cut off");
    code = ((code << 8) | (data[at++] ?? 0)) >>> 0;
  };
  for (let i = 0; i < 4; i++) shiftIn();
  const readByte = (): number => {
    let byte = 0;
    for (let i = 0; i < 8; i++) {
      const middle = split(low, high, model.probability);
      const bit = code <= middle ? 1 : 0;
      if (bit) high = middle;
      else low = middle + 1;
      model.update(bit);
      byte = (byte << 1) | bit;
      while ((low ^ high) >>> 24 === 0) {
        low = (low << 8) >>> 0;
        high = ((high << 8) | 255) >>> 0;
        shiftIn();
      }
    }
    return byte;
  };
  const text = new Uint8Array(length);
  for (let i = 0; i < length; i++) text[i] = readByte();
  return text;
}
