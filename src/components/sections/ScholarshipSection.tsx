const opportunities = [
  {
    label: 'SRMUSET Based Scholarship',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 9l10-5 10 5-10 5z" />
        <path d="M6 11v5c2 2 10 2 12 0v-5" />
      </svg>
    ),
  },
  {
    label: 'Merit Based Scholarship',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="9" r="6" />
        <path d="M8.5 14.5L7 22l5-3 5 3-1.5-7.5" />
      </svg>
    ),
  },
  {
    label: 'Defence, Paramilitary & Police',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" />
      </svg>
    ),
  },
  {
    label: 'Sibling / Ward of SRM Group Staff, Student & Alumni',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
      </svg>
    ),
  },
  {
    label: 'Divyang',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="4.5" r="1.8" />
        <path d="M5 8.5h14M12 8.5V14l-3.5 6.5M12 14l3.5 6.5" />
      </svg>
    ),
  },
  {
    label: 'National / State Level',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
  },
  {
    label: 'Sports Person',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z" />
        <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
      </svg>
    ),
  },
  {
    label: 'Career Progression',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />
      </svg>
    ),
  },
  {
    label: 'Student of Another State and Country',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    ),
  },
  {
    label: 'Ward of a Single Parent',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    ),
  },
]

export default function ScholarshipSection() {
  return (
    <section className="sx" id="scholarship">
      <div className="w">
        <span className="ey">Scholarships 2027-28</span>
        <h2>
          Scholarships that <span className="h2b hy">reward your potential</span>
        </h2>
        <p className="sub">
          Support for academic merit, sporting talent, defence families and more, so the right
          program stays within reach.
        </p>

        <div className="sx-g">
          <div className="sx-hero">
            <span className="sx-k">Up to</span>
            <b>
              100%<sup>*</sup>
            </b>
            <p>
              Scholarship support for 2027-28 admissions to all core engineering programs, B.Tech.
              to M.Tech.
            </p>
            <div className="sx-set">
              <strong>SRMUSET</strong>
              The SRMU Scholarship Entrance Test is one of the main routes to a scholarship. Ask
              our counsellors for the next test date.
            </div>
            <div className="sx-a">
              <a className="b" href="#form">
                Check Eligibility →
              </a>
            </div>
          </div>

          <div className="sx-list">
            <h3>Scholarship opportunities</h3>
            <ul>
              {opportunities.map((item) => (
                <li key={item.label}>
                  <i>{item.icon}</i>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="fn">*Subject to the eligibility and scholarship scheme.</p>
      </div>
    </section>
  )
}
