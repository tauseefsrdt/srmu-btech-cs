import { assetPath } from '@/utils/assetPath'

export default function ScholarshipSection() {
  const scholarshipItems = [
    'SRMUSET Based Scholarship',
    'Merit Based Scholarship',
    'Defence, Paramilitary & Police',
    'Sibling / Ward of SRM Group Staff, Student & Alumni',
    'Divyang',
    'National / State Level',
    'Sports Person',
    'Career Progression',
    'Student of Another State and Country',
    'Ward of a Single Parent',
  ]

  return (
    <section className="section scholarship-section sx2" id="scholarship">
      <div className="section-inner sx2-g">
        <figure className="sx2-ph">
          <img
            alt="Smiling SRMU students on the campus lawn with books and laptops"
            loading="lazy"
            src={assetPath('/images/scholarship-students.webp')}
          />
          <div className="sx2-badge">
            <small>Up to</small>
            <b>
              100%<sup>*</sup>
            </b>
            <span>Scholarship support</span>
          </div>
          <div className="sx2-chip">
            Your talent. <b>Our investment.</b>
          </div>
        </figure>
        <div className="sx2-c">
          <span className="ey eyebrow">Scholarships 2027-28</span>
          <h2 className="sec-h">
            Scholarship <span className="or">Scheme</span>
          </h2>
          <p className="sub">Scholarships that reward your potential, for every kind of achiever.</p>
          <ul className="sx2-l">
            {scholarshipItems.map((item) => (
              <li key={item}>
                <i aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12.5 10 17l9-10" />
                  </svg>
                </i>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="sx2-set">
            <b>SRMUSET</b> The SRMU Scholarship Entrance Test is one of the main routes to a
            scholarship. Ask our counsellors for the next test date.
          </div>
        </div>
      </div>
    </section>
  )
}
