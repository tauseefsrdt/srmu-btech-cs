'use client'

import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '@/store'
import { selectProgram } from '@/store/uiSlice'

const programs = [
  {
    title: 'B.Tech. Computer Science & Engineering',
    duration: '4 years',
    years: 4,
    annualFee: 152000,
    eligibility: '10+2 with Physics & Maths',
  },
  {
    title: 'B.Tech. CSE (Data Science & Artificial Intelligence) with L&T',
    duration: '4 years',
    years: 4,
    annualFee: 170000,
    eligibility: '10+2 with Physics & Maths',
  },
  {
    title: 'B.Tech. CSE (Cyber Security) with L&T',
    duration: '4 years',
    years: 4,
    annualFee: 170000,
    eligibility: '10+2 with Physics & Maths',
  },
  {
    title: 'B.Tech. CSE (Artificial Intelligence & Machine Learning)',
    duration: '4 years',
    years: 4,
    annualFee: 170000,
    eligibility: '10+2 with Physics & Maths',
  },
  {
    title: 'B.Tech. CSE (Lateral Entry)',
    duration: '3 years',
    years: 3,
    annualFee: 152000,
    eligibility: 'Diploma / B.Sc.',
  },
]

export default function ProgramsSection() {
  const dispatch = useDispatch<AppDispatch>()
  const selectedProgram = useSelector((state: RootState) => state.ui.selectedProgram)
  const program = programs[selectedProgram]

  return (
    <section className="section programs-section" id="programs">
      <div className="section-inner">
        <div className="section-heading">
          <p className="ey eyebrow">B.Tech Computer Science &amp; Engineering</p>
          <h2>
            Programs <span className="h2b hy">Offered</span>
          </h2>
          <p>Choose a program to see its duration, fees, eligibility and fee structure.</p>
        </div>
        <div className="po">
          <div aria-label="B.Tech programs" className="po-tabs" role="tablist">
            {programs.map((item, index) => (
              <button
                aria-selected={selectedProgram === index}
                aria-controls="program-panel"
                className={selectedProgram === index ? 'on' : ''}
                id={`program-tab-${index}`}
                key={item.title}
                onClick={() => dispatch(selectProgram(index))}
                role="tab"
                type="button"
              >
                {item.title}
              </button>
            ))}
          </div>
          <div
            aria-labelledby={`program-tab-${selectedProgram}`}
            className="po-pn"
            id="program-panel"
            role="tabpanel"
          >
            <div className="po-g">
              <div className="po-t">
                <svg
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="13.5" r="7.5" />
                  <path d="M12 9.5v4l2.5 2M9.5 2.5h5M12 2.5v3" />
                </svg>
                <span>
                  Duration <b>{program.duration}</b>
                </span>
              </div>
              <div className="po-t">
                <svg
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M6.5 4.5h11M6.5 9h11M6.5 4.5c4.5 0 6.5 1.7 6.5 4.5s-2 4.5-6.5 4.5H6.5l8 6.5" />
                </svg>
                <span>
                  Fees <b>{program.annualFee.toLocaleString('en-IN')}/Yr</b>
                </span>
              </div>
              <div className="po-t">
                <svg
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <rect x="4" y="4" width="16" height="16" rx="3" />
                  <path d="m8.5 12.5 2.5 2.5 4.5-5" />
                </svg>
                <span>
                  Eligibility <b>{program.eligibility}</b>
                </span>
              </div>
            </div>
            <details className="po-d">
              <summary>Fee Structure</summary>
              <div className="fee-table-wrap ft-w">
                <table className="fee-table ft">
                  <thead>
                    <tr>
                      <th>Amount in ₹</th>
                      {Array.from({ length: program.years }, (_, index) => (
                        <th key={index}>Year {index + 1}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Course fee</th>
                      {Array.from({ length: program.years }, (_, index) => (
                        <td key={index}>{program.annualFee.toLocaleString('en-IN')}</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Student Welfare Fund</th>
                      {Array.from({ length: program.years }, (_, index) => (
                        <td key={index}>100</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Caution Money</th>
                      {Array.from({ length: program.years }, (_, index) => (
                        <td key={index}>{index === 0 ? '5,000' : '–'}</td>
                      ))}
                    </tr>
                    <tr className="tot">
                      <th scope="row">Total Fee</th>
                      {Array.from({ length: program.years }, (_, index) => (
                        <td key={index}>
                          {(program.annualFee + 100 + (index === 0 ? 5000 : 0)).toLocaleString(
                            'en-IN',
                          )}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Hostel Fees + Caution Money (1st Yr. Only)</th>
                      {Array.from({ length: program.years }, (_, index) => (
                        <td key={index}>{index === 0 ? '85,000' : '80,000'}</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Transportation Fees</th>
                      {Array.from({ length: program.years }, (_, index) => (
                        <td key={index}>35,000</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="program-note ft-n">
                Alumni fee ₹500 and degree fee ₹1,000 are payable in the final year of the program.
              </p>
            </details>
            <div className="po-c">
              <a className="button" href="#form">
                Apply Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
