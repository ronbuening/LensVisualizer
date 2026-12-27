import { specTerm } from "../../i18n/lensTerms.js";
import { textRun } from "../../utils/text.js";

interface SpecLineProps {
  specs: readonly string[];
  separator?: string;
  /** Text set in front of the first spec. */
  lead?: string;
}

/** Spec lines of a lens set in one line, in the page's language; those without a translation are marked as English. */
export default function SpecLine({ specs, separator = ", ", lead = "" }: SpecLineProps) {
  const terms = specs.map(specTerm);
  if (terms.every(({ lang }) => lang === undefined)) {
    return textRun(lead, terms.map(({ text }) => text).join(separator));
  }
  return terms.map(({ text, lang }, index) => (
    <span key={index} lang={lang}>
      {textRun(index === 0 ? lead : separator, text)}
    </span>
  ));
}
