import type { Message } from "../src/i18n/types.js";

type Messages = Readonly<Record<string, Message>>;

export interface TranslationStatus {
  total: number;
  missing: string[];
  unrecorded: string[];
  outdated: string[];
}

export function translationStatus(source: Messages, translation: Messages, record: Messages): TranslationStatus;
export function updatedRecord(
  source: Messages,
  translation: Messages,
  record: Messages,
  named?: readonly string[],
): Record<string, Message>;
type ProseFiles = Readonly<Record<string, string>>;

export function proseFingerprint(english: string): string;
export function proseStatus(source: ProseFiles, translation: ProseFiles): TranslationStatus;
export function recordProse(file: string, english: string): string;
