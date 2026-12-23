interface TermSentenceProps {
  /** The sentence around the term, from `splitMsg()`. */
  parts: [before: string, after: string];
  term: string;
}

/** Text that sets one term in bold; each language decides where in the sentence the term stands. */
export default function TermSentence({ parts: [before, after], term }: TermSentenceProps) {
  return (
    <>
      {before && <span>{before}</span>}
      <strong>{term}</strong>
      <span>{after}</span>
    </>
  );
}
