/** Loads the message files of `src/i18n/messages/` in plain Node, and serializes one language for the browser. */

import { register } from "node:module";

let hookRegistered = false;

function registerHook() {
  if (hookRegistered) return;
  register("./ts-js-specifier-hook.mjs", import.meta.url);
  hookRegistered = true;
}

/** Messages of one language, keyed by message key. */
export async function loadMessages(locale) {
  registerHook();
  const messages = (await import(new URL(`../src/i18n/messages/${locale}/index.ts`, import.meta.url).href))[locale];
  if (!messages) throw new Error(`src/i18n/messages/${locale}/index.ts does not export \`${locale}\``);
  return messages;
}

/** Divide a language's messages the way the English ones are: text any page may show, and the lens viewer's. */
export async function splitMessages(messages) {
  registerHook();
  const { viewerAreas } = await import(new URL("../src/i18n/messages/en/viewerAreas.ts", import.meta.url).href);
  const part = (viewer) =>
    Object.fromEntries(Object.entries(messages).filter(([key]) => key in viewerAreas === viewer));
  return { site: part(false), viewer: part(true) };
}

/** The script that sets a global which `src/i18n/msg.ts` or `viewerMsg.ts` reads as it loads. */
export function messagesScript(name, messages) {
  return `globalThis.${name}=${JSON.stringify(messages)};\n`;
}
