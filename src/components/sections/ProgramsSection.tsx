'use client'

import { useEffect, useState } from 'react'

type LevelKey = 'bt' | 'le' | 'mt'

interface ProgramItem {
  id: number
  level: LevelKey
  tabLabel: string
  tabSub?: string
  fullName: string
  duration: string
  feesPerYear: string
  eligibility: string
  yearsCount: 2 | 3 | 4
  courseFee: string
  totalYr1: string
  totalYrNext: string
}

const levels: { key: LevelKey; label: string; firstTab: number }[] = [
  { key: 'bt', label: 'B.Tech. (4 Years)', firstTab: 0 },
  { key: 'le', label: 'Lateral Entry (3 Years)', firstTab: 5 },
  { key: 'mt', label: 'M.Tech. (2 Years)', firstTab: 9 },
]

const programs: ProgramItem[] = [
  {
    id: 0,
    level: 'bt',
    tabLabel: 'Civil Engineering',
    tabSub: 'Advanced Practices in Construction',
    fullName: 'B.Tech. in Civil Engineering with L&T',
    duration: '4 years',
    feesPerYear: '1,52,000/Yr',
    eligibility: '10+2 with Physics & Maths',
    yearsCount: 4,
    courseFee: '1,52,000',
    totalYr1: '1,57,100',
    totalYrNext: '1,52,100',
  },
  {
    id: 1,
    level: 'bt',
    tabLabel: 'Mechanical Engineering',
    tabSub: 'EV Engineering',
    fullName: 'B.Tech. in Mechanical Engineering with L&T',
    duration: '4 years',
    feesPerYear: '1,52,000/Yr',
    eligibility: '10+2 with Physics & Maths',
    yearsCount: 4,
    courseFee: '1,52,000',
    totalYr1: '1,57,100',
    totalYrNext: '1,52,100',
  },
  {
    id: 2,
    level: 'bt',
    tabLabel: 'Electrical Engineering',
    tabSub: 'EV Engineering',
    fullName: 'B.Tech. in Electrical Engineering with L&T',
    duration: '4 years',
    feesPerYear: '1,52,000/Yr',
    eligibility: '10+2 with Physics & Maths',
    yearsCount: 4,
    courseFee: '1,52,000',
    totalYr1: '1,57,100',
    totalYrNext: '1,52,100',
  },
  {
    id: 3,
    level: 'bt',
    tabLabel: 'Electronics & Communication',
    tabSub: 'EV Engineering',
    fullName: 'B.Tech. in Electronics & Communication Engineering with L&T',
    duration: '4 years',
    feesPerYear: '1,52,000/Yr',
    eligibility: '10+2 with Physics & Maths',
    yearsCount: 4,
    courseFee: '1,52,000',
    totalYr1: '1,57,100',
    totalYrNext: '1,52,100',
  },
  {
    id: 4,
    level: 'bt',
    tabLabel: 'ECE (Semiconductor Design)',
    tabSub: 'Semiconductor Design',
    fullName: 'B.Tech. in ECE (Semiconductor Design) with L&T',
    duration: '4 years',
    feesPerYear: '1,52,000/Yr',
    eligibility: '10+2 with Physics & Maths',
    yearsCount: 4,
    courseFee: '1,52,000',
    totalYr1: '1,57,100',
    totalYrNext: '1,52,100',
  },
  {
    id: 5,
    level: 'le',
    tabLabel: 'Civil Engineering',
    fullName: 'B.Tech. in Civil Engineering (Lateral Entry) with L&T',
    duration: '3 years',
    feesPerYear: '1,52,000/Yr',
    eligibility: 'Diploma / B.Sc. with 45%',
    yearsCount: 3,
    courseFee: '1,52,000',
    totalYr1: '1,57,100',
    totalYrNext: '1,52,100',
  },
  {
    id: 6,
    level: 'le',
    tabLabel: 'Mechanical Engineering',
    fullName: 'B.Tech. in Mechanical Engineering (Lateral Entry) with L&T',
    duration: '3 years',
    feesPerYear: '1,52,000/Yr',
    eligibility: 'Diploma / B.Sc. with 45%',
    yearsCount: 3,
    courseFee: '1,52,000',
    totalYr1: '1,57,100',
    totalYrNext: '1,52,100',
  },
  {
    id: 7,
    level: 'le',
    tabLabel: 'Electrical Engineering',
    fullName: 'B.Tech. in Electrical Engineering (Lateral Entry) with L&T',
    duration: '3 years',
    feesPerYear: '1,52,000/Yr',
    eligibility: 'Diploma / B.Sc. with 45%',
    yearsCount: 3,
    courseFee: '1,52,000',
    totalYr1: '1,57,100',
    totalYrNext: '1,52,100',
  },
  {
    id: 8,
    level: 'le',
    tabLabel: 'Electronics & Communication',
    fullName: 'B.Tech. in Electronics & Communication Engineering (Lateral Entry) with L&T',
    duration: '3 years',
    feesPerYear: '1,52,000/Yr',
    eligibility: 'Diploma / B.Sc. with 45%',
    yearsCount: 3,
    courseFee: '1,52,000',
    totalYr1: '1,57,100',
    totalYrNext: '1,52,100',
  },
  {
    id: 9,
    level: 'mt',
    tabLabel: 'Structural Engineering',
    fullName: 'M.Tech. in Structural Engineering',
    duration: '2 years',
    feesPerYear: '1,07,000/Yr',
    eligibility: 'B.Tech. Civil with 50%',
    yearsCount: 2,
    courseFee: '1,07,000',
    totalYr1: '1,12,100',
    totalYrNext: '1,07,100',
  },
  {
    id: 10,
    level: 'mt',
    tabLabel: 'Environmental Engineering',
    fullName: 'M.Tech. in Environmental Engineering',
    duration: '2 years',
    feesPerYear: '1,07,000/Yr',
    eligibility: 'B.Tech. with 50% / M.Sc.',
    yearsCount: 2,
    courseFee: '1,07,000',
    totalYr1: '1,12,100',
    totalYrNext: '1,07,100',
  },
]

export default function ProgramsSection() {
  const [activeLevel, setActiveLevel] = useState<LevelKey>('bt')
  const [activeTab, setActiveTab] = useState<number>(0)

  useEffect(() => {
    const onSelectProgram = (e: Event) => {
      const detail = (e as CustomEvent<{ level?: LevelKey; tab?: number }>).detail
      if (detail?.level) setActiveLevel(detail.level)
      if (typeof detail?.tab === 'number') setActiveTab(detail.tab)
    }
    window.addEventListener('srmu:select-program', onSelectProgram)
    return () => window.removeEventListener('srmu:select-program', onSelectProgram)
  }, [])

  const handleLevelClick = (lv: LevelKey, firstTab: number) => {
    setActiveLevel(lv)
    setActiveTab(firstTab)
  }

  const activeProgram = programs.find((p) => p.id === activeTab) ?? programs[0]
  const yearIndices = Array.from({ length: activeProgram.yearsCount }, (_, i) => i)
  const isFourYear = activeProgram.yearsCount === 4

  return (
    <section id="programs">
      <div className="w">
        <span className="ey">Core Engineering</span>
        <h2>
          Programs <span className="h2b hy">Offered</span>
        </h2>
        <p className="sub">
          Every B.Tech. is offered with L&amp;T. Choose a program to see its duration, fees,
          eligibility and fee structure.
        </p>

        <div className="po">
          <div className="po-lv">
            {levels.map((lv) => {
              const isOn = activeLevel === lv.key
              return (
                <button
                  key={lv.key}
                  type="button"
                  className={isOn ? 'on' : undefined}
                  data-lv={lv.key}
                  aria-pressed={isOn}
                  onClick={() => handleLevelClick(lv.key, lv.firstTab)}
                >
                  {lv.label}
                </button>
              )
            })}
          </div>

          {levels.map((lv) => (
            <div key={lv.key} className="po-tabs" data-g={lv.key} hidden={activeLevel !== lv.key}>
              {programs
                .filter((p) => p.level === lv.key)
                .map((p) => {
                  const isOn = activeTab === p.id
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className={isOn ? 'on' : ''}
                      data-t={p.id}
                      aria-pressed={isOn}
                      onClick={() => setActiveTab(p.id)}
                    >
                      {p.tabLabel}
                      {p.tabSub && <small>{p.tabSub}</small>}
                    </button>
                  )
                })}
            </div>
          ))}

          <div className="po-pn" data-t={activeProgram.id}>
            <h3 className="po-nm">{activeProgram.fullName}</h3>
            <div className="po-g">
              <div className="po-t">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="13.5" r="7.5" />
                  <path d="M12 9.5v4l2.5 2M9.5 2.5h5M12 2.5v3" />
                </svg>
                <span>
                  Duration <b>{activeProgram.duration}</b>
                </span>
              </div>
              <div className="po-t">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6.5 4.5h11M6.5 9h11M6.5 4.5c4.5 0 6.5 1.7 6.5 4.5s-2 4.5-6.5 4.5H6.5l8 6.5" />
                </svg>
                <span>
                  Fees <b>{activeProgram.feesPerYear}</b>
                </span>
              </div>
              <div className="po-t">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4" y="4" width="16" height="16" rx="3" />
                  <path d="M8.5 12.5l2.5 2.5 4.5-5" />
                </svg>
                <span>
                  Eligibility <b>{activeProgram.eligibility}</b>
                </span>
              </div>
            </div>

            <details className="po-d">
              <summary>Fee Structure</summary>
              <div className={isFourYear ? 'ft-w y5w' : 'ft-w'}>
                <table className={isFourYear ? 'ft y5' : 'ft'}>
                  <thead>
                    <tr>
                      <th>Amount in ₹</th>
                      {yearIndices.map((y) => (
                        <th key={y}>Year {y + 1}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Course fee</th>
                      {yearIndices.map((y) => (
                        <td key={y}>{activeProgram.courseFee}</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Student Welfare Fund</th>
                      {yearIndices.map((y) => (
                        <td key={y}>100</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Caution Money</th>
                      {yearIndices.map((y) => (
                        <td key={y}>{y === 0 ? '5,000' : '–'}</td>
                      ))}
                    </tr>
                    <tr className="tot">
                      <th scope="row">Total Fee</th>
                      {yearIndices.map((y) => (
                        <td key={y}>{y === 0 ? activeProgram.totalYr1 : activeProgram.totalYrNext}</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Hostel Fees + Caution Money (1st Yr. Only)</th>
                      {yearIndices.map((y) => (
                        <td key={y}>{y === 0 ? '85,000' : '80,000'}</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Transportation Fees</th>
                      {yearIndices.map((y) => (
                        <td key={y}>35,000</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="ft-n">
                Alumni fee ₹500 and degree fee ₹1,000 are payable in the final year of the program.
              </p>
            </details>

            <div className="po-c">
              <a className="b" href="#form">
                Apply Now
              </a>
            </div>
          </div>
        </div>

        <p className="ft-n" style={{ marginTop: '12px' }}>
          Fees as published on srmu.ac.in. Please confirm the latest fee with the admissions team.
        </p>
      </div>
    </section>
  )
}
