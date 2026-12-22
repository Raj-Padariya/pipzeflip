import { Fragment } from "react";

type Props = { text: string; offset?: number };

/**
 * Text split into single letters inside masked word boxes. The parent picks the motion
 * (.chars-up, .chars-down or .chars-grow in globals.css) and provides the accessible text.
 */
export default function SplitChars({ text, offset = 0 }: Props) {
  const words = text.split(" ");
  const starts: number[] = [];
  let next = offset;
  for (const word of words) {
    starts.push(next);
    next += word.length + 1;
  }

  return words.map((word, w) => (
    <Fragment key={w}>
      {w > 0 && " "}
      <span className="char-word">
        {Array.from(word, (ch, i) => (
          <span key={i} className="char" style={{ "--c": starts[w] + i }}>
            {ch}
          </span>
        ))}
      </span>
    </Fragment>
  ));
}
