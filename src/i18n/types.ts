/** Message and translation types, derived from the English source messages. */

import type { en } from "./messages/en/index.js";

/** One text per plural category of the language, chosen by the message's `count`. */
export type PluralMessage = Readonly<Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }>;

export type Message = string | PluralMessage;

export type MessageKey = keyof typeof en;

type Placeholders<Text extends string> = Text extends `${string}{${infer Name}}${infer Rest}`
  ? Name | Placeholders<Rest>
  : never;

type ValueNames<Source> = Source extends string
  ? Placeholders<Source>
  : Source extends { readonly other: infer Other extends string }
    ? Placeholders<Other> | "count"
    : never;

/** The values a message needs: none, or one object holding every `{placeholder}` in its English text. */
export type MessageArgs<Key extends MessageKey> = [ValueNames<(typeof en)[Key]>] extends [never]
  ? []
  : [values: { readonly [Name in ValueNames<(typeof en)[Key]>]: Name extends "count" ? number : string | number }];

/** A translation of one area's messages. Entries may be missing (English is shown), never misspelled or added. */
export type TranslationOf<Source> = {
  readonly [Key in keyof Source]?: Source[Key] extends string ? string : PluralMessage;
};

export type Translation = TranslationOf<typeof en>;
