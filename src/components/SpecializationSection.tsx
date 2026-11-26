'use client'

import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../store'
import { selectSpecialization } from '../store/uiSlice'

const specializations = [
  {
    title: 'B.Tech CSE',
    description:
      'You like programming, systems and building software, and want the broadest computer science foundation.',
    careers: ['Software Developer', 'Systems Analyst', 'DevOps Engineer'],
    subjects: ['Data Structures', 'Algorithms', 'Operating Systems', 'DBMS'],
  },
  {
    title: 'B.Tech CSE in Data Science & AI',
    description: 'You enjoy numbers and patterns, and love turning data into decisions.',
    careers: ['Data Scientist', 'Data Engineer', 'ML Engineer'],
    subjects: ['NLP', 'AutoML', 'NoSQL & MongoDB', 'OLAP Models'],
  },
  {
    title: 'B.Tech CSE in Cyber Security',
    description: 'You like solving puzzles and want to defend systems from attackers.',
    careers: ['Cyber Security Analyst', 'Ethical Hacker', 'Penetration Tester'],
    subjects: ['Ethical Hacking', 'Cryptography', 'Network Security', 'Cloud & IoT Security'],
  },
  {
    title: 'B.Tech CSE in AI & ML',
    description: 'You are curious how machines learn, see and talk.',
    careers: ['ML Engineer', 'Computer Vision Engineer', 'NLP Engineer'],
    subjects: ['Deep Learning', 'Computer Vision', 'NLP', 'Reinforcement Learning'],
  },
]

const interests = [
  'Building apps & software',
  'Working with data',
  'Defending against hackers',
  'Teaching machines to learn',
]

function SpecializationSection() {
  const dispatch = useDispatch<AppDispatch>()
  const selectedSpecialization = useSelector(
    (state: RootState) => state.ui.selectedSpecialization,
  )

  return (
    <section className="section specialization-section wp" id="match">
      <div className="section-inner">
        <div className="section-heading">
          <p className="ey eyebrow">Choose your path</p>
          <h2 className="h2b hy">Which B.Tech CSE is right for you?</h2>
          <p className="sub">
            Pick what excites you most and we will point you to the right specialisation.
          </p>
        </div>
        <div aria-label="Choose your area of interest" className="interest-options wp-ch">
          {interests.map((interest, index) => (
            <button
              aria-pressed={selectedSpecialization === index}
              className={selectedSpecialization === index ? 'on' : ''}
              key={interest}
              onClick={() => dispatch(selectSpecialization(index))}
              type="button"
            >
              {interest}
            </button>
          ))}
        </div>
        <div className="specialization-grid wp-g">
          {specializations.map((program, index) => (
            <article
              className={`specialization-card wp-c${selectedSpecialization === index ? ' m' : ''}`}
              key={program.title}
            >
              <span className="wp-bd">Your match</span>
              <span aria-hidden="true" className="wp-ic">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  {index === 0 && (
                    <>
                      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
                    </>
                  )}
                  {index === 1 && (
                    <>
                      <path d="M3 3v18h18M7 14l4-4 4 4 6-7" />
                    </>
                  )}
                  {index === 2 && (
                    <>
                      <path d="M12 3 20 6v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" />
                      <path d="m9 12 2 2 4-4" />
                    </>
                  )}
                  {index === 3 && (
                    <>
                      <rect height="12" rx="2.5" width="12" x="6" y="6" />
                      <path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" />
                    </>
                  )}
                </svg>
              </span>
              {(index === 1 || index === 2) && (
                <span className="wp-lt">with L&amp;T EduTech</span>
              )}
              <h3>{program.title}</h3>
              <p className="for">{program.description}</p>
              <h4>Careers</h4>
              <ul>
                {program.careers.map((career) => (
                  <li key={career}>{career}</li>
                ))}
              </ul>
              <h4>You will learn</h4>
              <ul>
                {program.subjects.map((subject) => (
                  <li key={subject}>{subject}</li>
                ))}
              </ul>
              <a className="go" href="#programs">
                See fees &amp; eligibility →
              </a>
            </article>
          ))}
        </div>
        <p className="specialization-note wp-n">
          Not sure yet? Our counsellors will help you choose &mdash; call{' '}
          <a href="tel:18001026004">1800-102-6004</a>
        </p>
      </div>
    </section>
  )
}

export default SpecializationSection
