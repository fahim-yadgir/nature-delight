// Drawn placeholder pack shown until you add a real product photo.
// `kind` comes from the category in data/content.js. Colours follow --accent.
const art = {
  bottle: (
    <>
      <rect x="49" y="6" width="22" height="11" rx="3" className="a-dark" />
      <path className="a-main" d="M50 17h20v13c0 6 14 9 14 24v50a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8V54c0-15 14-18 14-24z" />
      <rect x="42" y="62" width="36" height="32" rx="5" className="a-label" />
      <path d="M48 73h24M48 82h15" className="a-line" />
    </>
  ),
  pouch: (
    <>
      <path className="a-main" d="M26 22h68l-3 9 4 72a7 7 0 0 1-7 7H32a7 7 0 0 1-7-7l4-72z" />
      <rect x="26" y="13" width="68" height="9" rx="2" className="a-dark" />
      <rect x="37" y="50" width="46" height="36" rx="6" className="a-label" />
      <path d="M45 63h30M45 73h18" className="a-line" />
    </>
  ),
  sack: (
    <>
      <path className="a-main" d="M33 22h54l9 20v57a7 7 0 0 1-7 7H31a7 7 0 0 1-7-7V42z" />
      <path className="a-dark" d="M33 22h54l-3 8H36z" />
      <rect x="36" y="52" width="48" height="36" rx="6" className="a-label" />
      <path d="M44 65h32M44 75h20" className="a-line" />
    </>
  ),
  jar: (
    <>
      <rect x="32" y="12" width="56" height="16" rx="5" className="a-dark" />
      <path className="a-main" d="M36 28h48l4 8v62a9 9 0 0 1-9 9H41a9 9 0 0 1-9-9V36z" />
      <rect x="40" y="52" width="40" height="34" rx="6" className="a-label" />
      <path d="M48 65h24M48 75h14" className="a-line" />
    </>
  ),
  tub: (
    <>
      <rect x="22" y="38" width="76" height="12" rx="5" className="a-dark" />
      <path className="a-main" d="M26 50h68l-6 52a7 7 0 0 1-7 6H39a7 7 0 0 1-7-6z" />
      <rect x="38" y="62" width="44" height="30" rx="6" className="a-label" />
      <path d="M46 73h28M46 82h16" className="a-line" />
    </>
  ),
};

export default function PackArt({ kind = "pouch" }) {
  return (
    <svg className="packart" viewBox="0 0 120 120" aria-hidden="true">
      {art[kind] || art.pouch}
    </svg>
  );
}
