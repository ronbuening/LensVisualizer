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
