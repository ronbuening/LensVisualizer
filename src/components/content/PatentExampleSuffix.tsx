import { exampleSuffix } from "../../i18n/lensTerms.js";
import type { PatentExample } from "../../types/optics.js";

/** The example that follows a patent number, in the page's language: ", Example 2". */
export default function PatentExampleSuffix({ example }: { example: PatentExample | undefined }) {
  const { text, lang } = exampleSuffix(example);
  return <span lang={lang}>{text}</span>;
}
