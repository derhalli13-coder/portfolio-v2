export default function Marquee() {
  const items = [
    "Brand voice",
    "Lifecycle email",
    "LinkedIn from zero",
    "Sponsorships that work",
    "Story-led launches",
  ];

  const doubled = [...items, ...items];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {doubled.map((item, i) => (
          <span key={i}>
            {item}
            <span className="x"> ✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
