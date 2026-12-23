/** A message whose sentence holds a link or another element, split around it. */

import type { siteAreas } from "./messages/en/siteAreas.js";
import { msg } from "./msg.js";
import type { MessageArgs, MessageKey } from "./types.js";

/* No message or value can contain it, so the slot is found again after the other values are filled in. */
const SLOT = "\u0000";

type SlotOf<Key extends MessageKey> = MessageArgs<Key> extends [infer Values] ? keyof Values & string : never;
type OtherValues<Key extends MessageKey, Slot extends string> =
  MessageArgs<Key> extends [infer Values] ? Omit<Values, Slot> : never;

/** The lookup of `msg.ts` or `viewerMsg.ts`. */
type Lookup<Keys extends MessageKey> = <Key extends Keys>(key: Key, ...args: MessageArgs<Key>) => string;

/** Bind `splitMsg` to a lookup function. */
export function createSplitMsg<Keys extends MessageKey>(lookup: Lookup<Keys>) {
  /**
   * Look up a message and return the text on either side of one placeholder.
   *
   * Each language decides where in the sentence the element stands, so the caller renders `before`, the element, then
   * `after`, and leaves out an empty side.
   *
   * @param key - a message with a placeholder for the element
   * @param slot - the name of that placeholder
   * @param values - the message's other values
   */
  return function splitMsg<Key extends Keys, Slot extends SlotOf<Key>>(
    key: Key,
    slot: Slot,
    values: OtherValues<Key, Slot>,
  ): [before: string, after: string] {
    const text = lookup(key, ...([{ ...values, [slot]: SLOT }] as unknown as MessageArgs<Key>));
    const at = text.indexOf(SLOT);
    return [text.slice(0, at), text.slice(at + SLOT.length)];
  };
}

export const splitMsg = createSplitMsg<keyof typeof siteAreas>(msg);
