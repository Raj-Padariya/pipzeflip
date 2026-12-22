import { Fragment } from "react";

/** Heading text whose words flip up one by one as it scrolls in. Styles live in globals.css. */
export default function FlipWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="flip-words">
        {words.map((word, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="flip-word" style={{ "--i": i }}>
              {word}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}
