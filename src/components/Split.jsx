// Splits a sentence into words so each word can slide up one by one.
// Usage:  <h2 className="reveal-words"><Split>Naturally</Split> <em><Split>good,</Split></em></h2>
// (the animation itself is in lib/reveal.js)
export default function Split({ children }) {
  const words = String(children).split(" ");
  return words.map((word, i) => (
    <span key={i}>
      <span className="w">
        <span className="wi">{word}</span>
      </span>
      {i < words.length - 1 ? " " : null}
    </span>
  ));
}
