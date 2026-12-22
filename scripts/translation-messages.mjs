/** Loads the message files of `src/i18n/messages/` in plain Node, and serializes one language for the browser. */

import { register } from "node:module";

let hookRegistered = false;

/** Messages of one language, keyed by message key. */
export async function loadMessages(locale) {
  if (!hookRegistered) {
    register("./ts-js-specifier-hook.mjs", import.meta.url);
    hookRegistered = true;
  }
  const messages = (await import(new URL(`../src/i18n/messages/${locale}/index.ts`, import.meta.url).href))[locale];
  if (!messages) throw new Error(`src/i18n/messages/${locale}/index.ts does not export \`${locale}\``);
  return messages;
}

/** The script that hands a language's messages to `src/i18n/msg.ts`; it runs before the app's modules. */
export function messagesScript(messages) {
  return `globalThis.__SITE_MESSAGES__=${JSON.stringify(messages)};\n`;
}
