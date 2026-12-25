// One over as the app draws it: a dot, a four, a single, a wide, a six, a wicket and two.
const balls = [
  { text: "•", kind: "dot" },
  { text: "4", kind: "four" },
  { text: "1", kind: "run" },
  { text: "wd", kind: "extra" },
  { text: "6", kind: "six" },
  { text: "W", kind: "wicket" },
  { text: "2", kind: "run" },
];

/** The app's "This over" row, bowled ball by ball when the page opens. Decoration only. */
export function Over() {
  return (
    <div className="dc-over" aria-hidden="true">
      {balls.map((b, i) => (
        <span key={i} className={`dc-ball dc-${b.kind}`} style={{ animationDelay: `${0.3 + i * 0.22}s` }}>
          {b.text}
        </span>
      ))}
    </div>
  );
}
