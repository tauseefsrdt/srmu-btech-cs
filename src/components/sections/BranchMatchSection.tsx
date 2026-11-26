'use client'

import { useEffect, useRef, useState } from 'react'

interface BranchCard {
  id: number
  title: string
  subtitle: string
  careers: string[]
  learn: string[]
  filterLabel: string
  icon: React.ReactNode
}

const branches: BranchCard[] = [
  {
    id: 0,
    title: 'Civil Engineering',
    subtitle: 'B.Tech. with L&T · Advanced Practices in Construction',
    careers: ['Structural Engineer', 'Site Engineer', 'BIM Engineer'],
    learn: ['Structural Analysis', 'Concrete Technology', 'Surveying', 'Construction Mgmt.'],
    filterLabel: 'Buildings & bridges',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 11h1M14 11h1" />
      </svg>
    ),
  },
  {
    id: 1,
    title: 'Mechanical Engineering',
    subtitle: 'B.Tech. with L&T · EV Engineering',
    careers: ['EV Design Engineer', 'Thermal Engineer', 'Electric Drive Engineer'],
    learn: ['Battery Technology', 'Powertrains', 'CAD / CNC', 'Vehicle Dynamics'],
    filterLabel: 'Machines & EVs',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Electrical Engineering',
    subtitle: 'B.Tech. with L&T · EV Engineering',
    careers: ['Power System Engineer', 'Electrical Design Engineer', 'Power Plant Engineer'],
    learn: ['Power Systems', 'Electric Drives', 'PLC / SCADA', 'Smart Grids'],
    filterLabel: 'Power & energy',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Electronics & Communication',
    subtitle: 'B.Tech. with L&T · EV Engineering',
    careers: ['Electronics Engineer', 'Telecom Engineer', 'Network Engineer'],
    learn: ['Embedded Systems', 'Communication Systems', 'IoT', 'Microprocessors'],
    filterLabel: 'Electronics & telecom',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12a7 7 0 0 1 14 0M8.5 12a3.5 3.5 0 0 1 7 0" />
        <circle cx="12" cy="12" r="1" />
        <path d="M12 13v8M8 21h8" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'ECE (Semiconductor Design)',
    subtitle: 'B.Tech. with L&T · Semiconductor Design',
    careers: ['Semiconductor Design Engineer', 'VLSI Engineer', 'Chip Design Engineer'],
    learn: ['VLSI Design', 'Semiconductor Devices', 'Fabrication', 'Embedded Systems'],
    filterLabel: 'Chips & VLSI',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="1.5" />
        <rect x="9.5" y="9.5" width="5" height="5" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
      </svg>
    ),
  },
]

export default function BranchMatchSection() {
  const [selectedBranch, setSelectedBranch] = useState<number | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const clampMobileLists = () => {
      const grid = gridRef.current
      if (!grid) return
      const isMobile = window.matchMedia('(max-width:860px)').matches
      grid.querySelectorAll<HTMLUListElement>('.wp-c ul').forEach((ul) => {
        const items = Array.from(ul.children) as HTMLElement[]
        const rows: number[] = []
        items.forEach((li) => {
          li.style.display = ''
        })
        if (!isMobile) return
        items.forEach((li) => {
          const top = li.offsetTop
          if (!rows.includes(top)) rows.push(top)
          if (rows.length > 2) li.style.display = 'none'
        })
      })
    }

    clampMobileLists()
    document.fonts?.ready?.then(clampMobileLists)

    let timer: number | undefined
    const onResize = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(clampMobileLists, 150)
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.clearTimeout(timer)
    }
  }, [])

  const handleFilterClick = (id: number) => {
    const next = selectedBranch === id ? null : id
    setSelectedBranch(next)

    if (next !== null && window.matchMedia('(max-width:860px)').matches) {
      window.setTimeout(() => {
        const card = gridRef.current?.querySelector<HTMLElement>(`.wp-c[data-i="${next}"]`)
        card?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 40)
    }
  }

  const handleSeeFees = (id: number) => {
    window.dispatchEvent(
      new CustomEvent('srmu:select-program', { detail: { level: 'bt', tab: id } })
    )
  }

  return (
    <section className="wp" id="match">
      <div className="w">
        <span className="ey">Choose your path</span>
        <h2>
          Which engineering branch is <span className="h2b hy">right for you?</span>
        </h2>
        <p className="sub">Pick what excites you most and we will point you to the right program.</p>

        <div className="wp-ch" role="group" aria-label="What interests you most">
          {branches.map((b) => {
            const isActive = selectedBranch === b.id
            return (
              <button
                key={b.id}
                type="button"
                className={isActive ? 'on' : undefined}
                data-p={b.id}
                aria-pressed={isActive}
                onClick={() => handleFilterClick(b.id)}
              >
                {b.filterLabel}
              </button>
            )
          })}
        </div>

        <div className="wp-g" ref={gridRef}>
          {branches.map((b) => {
            const stateClass =
              selectedBranch === null ? '' : selectedBranch === b.id ? ' m' : ' d'
            return (
              <article key={b.id} className={`wp-c${stateClass}`} data-i={b.id}>
                <span className="wp-bd">Your match</span>
                <span className="wp-ic">{b.icon}</span>
                <h3>{b.title}</h3>
                <p className="for">{b.subtitle}</p>
                <h4>Careers</h4>
                <ul>
                  {b.careers.map((career) => (
                    <li key={career}>{career}</li>
                  ))}
                </ul>
                <h4>You will learn</h4>
                <ul>
                  {b.learn.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
                <a
                  className="go"
                  href="#programs"
                  data-go={b.id}
                  data-lv="bt"
                  onClick={() => handleSeeFees(b.id)}
                >
                  See fees &amp; eligibility →
                </a>
              </article>
            )
          })}
        </div>

        <p className="wp-n">
          Not sure yet? Our counsellors will help you choose — call{' '}
          <a href="tel:18001026004">1800-102-6004</a>
        </p>
      </div>
    </section>
  )
}
