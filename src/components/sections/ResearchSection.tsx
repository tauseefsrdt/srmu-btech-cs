export default function ResearchSection() {
  const researchHighlights = [
    ['195', 'Research publications'],
    ['47', 'Patents'],
    ['68', 'Books & chapters'],
    ['465+', 'Researchers'],
    ['249', 'Ph.D.s awarded'],
    ['46', 'Ph.D. theses (2025-26)'],
  ]

  const researchIcons = [
    <path key="1" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6" />,
    <path key="2" d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />,
    <path key="3" d="M3 5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v16a2 2 0 0 0-2-2H3zM21 5a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2v16a2 2 0 0 1 2-2h7z" />,
    <path key="4" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />,
    <path key="5" d="M2 9l10-5 10 5-10 5zM6 11v5c2 2 10 2 12 0v-5" />,
    <path key="6" d="M8.5 14.5 7 22l5-3 5 3-1.5-7.5" />,
  ]

  return (
    <section className="section research-section dept" id="department">
      <div className="section-inner">
        <span className="ey eyebrow">Research at SRMU</span>
        <h2>
          Research <span className="h2b hy">across the University</span>
        </h2>
        <p className="sub">
          University-wide research output at Shri Ramswaroop Memorial University, the foundation behind
          every program.
        </p>
        <div className="rx-g">
          {researchHighlights.map(([value, label], index) => (
            <div className="rx-c" key={label}>
              <i aria-hidden="true">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  {researchIcons[index]}
                </svg>
              </i>
              <div>
                <b>{value}</b>
                <span>{label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
