import { assetPath } from '@/utils/assetPath'

export default function RecruitersSection() {
  const recruiters = [
    ['TCS', 'tcs'],
    ['Accenture', 'accenture'],
    ['Capgemini', 'capgemini'],
    ['Cognizant', 'cognizant'],
    ['Wipro', 'wipro'],
    ['Infosys', 'infosys'],
    ['HCLTech', 'hcl'],
    ['Tech Mahindra', 'tech_mahindra'],
    ['Deloitte', 'deloitte'],
    ['IBM', 'ibm'],
    ['SAP', 'sap'],
    ['Coforge', 'coforge'],
    ['Webkul', 'webkul'],
    ['PlanetSpark', 'planetspark'],
    ['vivo', 'vivo'],
    ['SBI', 'sbi'],
    ['Torrent Power', 'torrent-power'],
    ['JBM Group', 'jbm'],
  ]

  const recruiterRows = [recruiters.slice(0, 10), recruiters.slice(10)]

  return (
    <section className="section recruiters-section" id="recruiters">
      <div className="section-inner">
        <span className="ey eyebrow">Our Recruiters</span>
        <h2>
          Companies that hire <span className="h2b y hy">from SRMU</span>
        </h2>
        <p className="sub">
          250+ companies recruit from campus, including leading IT and technology firms.
        </p>
      </div>
      {recruiterRows.map((row, rowIndex) => (
        <div
          aria-label={rowIndex === 0 ? 'Recruiter logos' : 'More recruiter logos'}
          className={`mq${rowIndex === 1 ? ' rev' : ''}`}
          key={row[0][0]}
        >
          <div className="mt">
            {[0, 1].map((copyIndex) =>
              row.map(([name, image]) => (
                <span aria-hidden={copyIndex === 1} key={`${copyIndex}-${name}`}>
                  <img alt={name} loading="lazy" src={assetPath(`/images/companies/${image}.webp`)} />
                </span>
              )),
            )}
          </div>
        </div>
      ))}
      <div className="section-inner">
        <p className="src">
          Recruiter names as listed by the SRMU Training &amp; Placement Department and student testimonials.
        </p>
      </div>
    </section>
  )
}
