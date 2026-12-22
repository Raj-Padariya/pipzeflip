import { Fragment } from "react";

/** Words that light up in reading order while the parent `.lit` element scrolls through. */
export default function LitWords({ text }: { text: string }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="lit-word" style={{ "--p": (i / words.length).toFixed(3) }}>
        {word}
      </span>
    </Fragment>
  ));
}
