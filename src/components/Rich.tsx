import { Fragment } from "react";

/*
 * Renders a plain content string with the site's two markup
 * conventions, so all copy can live as JSON-serializable strings
 * in data/content.ts (and later come straight from an API):
 *   "\n"     → line break  → <br/>
 *   "*text*" → emphasis     → <em> (script-font accent via CSS)
 */
export function Rich({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line.split("*").map((part, pi) =>
            pi % 2 === 1 ? <em key={pi}>{part}</em> : <Fragment key={pi}>{part}</Fragment>,
          )}
        </Fragment>
      ))}
    </>
  );
}
