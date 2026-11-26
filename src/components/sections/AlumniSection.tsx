'use client'

import { useState } from 'react'
import { assetPath } from '@/utils/assetPath'

interface AlumniItem {
  name: string
  batch: string
  role: string
  badge: string
  image: string
}

const alumniList: AlumniItem[] = [
  {
    name: 'Vyom Mishra',
    batch: 'B.Tech-EC · Batch 2016',
    role: 'Specialist Engineer at HL Klemove R&D Center India',
    badge: '40 LPA',
    image: '/images/alumni/vyom-mishra.webp',
  },
  {
    name: 'Mahendra Mohan Srivastava',
    batch: 'M.Tech-CE · Batch 2022',
    role: 'Regional Technical Service Manager at Adani Cement',
    badge: '60 LPA',
    image: '/images/alumni/mahendra-mohan-srivastava.webp',
  },
  {
    name: 'Yashi Srivastava',
    batch: 'B.Tech-BT · Batch 2021',
    role: 'Lead Business Analyst at SVAM International',
    badge: '13 LPA',
    image: '/images/alumni/yashi-srivastava.webp',
  },
  {
    name: 'Rajnish Singh',
    batch: 'M.Tech BT · Batch 2023',
    role: 'Business Development Executive at Samray',
    badge: '10 LPA',
    image: '/images/alumni/rajnish-singh.webp',
  },
  {
    name: 'Anil Kumar Tiwari',
    batch: 'MPH · Batch 2023',
    role: 'Project Officer at Child Fund India',
    badge: '12 LPA',
    image: '/images/alumni/anil-kumar-tiwari.webp',
  },
  {
    name: 'Sunil Kumar Chaudhary',
    batch: 'MPH · Batch 2023',
    role: 'Divisional Health Coordinator at UNICEF',
    badge: '10 LPA',
    image: '/images/alumni/sunil-kumar-chaudhary.webp',
  },
  {
    name: 'Agam Srivastava',
    batch: 'B.Tech-CS · Batch 2022',
    role: 'Senior Software Engineer at Sopra Steria',
    badge: '14 LPA',
    image: '/images/alumni/agam-srivastava.webp',
  },
  {
    name: 'Shubham Nigam',
    batch: 'MCA · Batch 2016',
    role: 'HubSpot Architect at EXP Realty',
    badge: '46 LPA',
    image: '/images/alumni/shubham-nigam.webp',
  },
  {
    name: 'Neha Singh',
    batch: 'MBA-HR · Batch 2025',
    role: 'Management Trainee at Jaro Education',
    badge: '12 LPA',
    image: '/images/alumni/neha-singh.webp',
  },
  {
    name: 'Abhay Pratap Singh',
    batch: 'BBA · Batch 2022',
    role: 'State Head at BFIL (Subsidiary of IndusInd Bank)',
    badge: '11 LPA',
    image: '/images/alumni/abhay-pratap-singh.webp',
  },
  {
    name: 'Siddhant Solanki',
    batch: 'LL.M. · Batch 2022-23',
    role: 'Achieved success in UPPCS (J)',
    badge: 'UPPCS (J)',
    image: '/images/alumni/siddhant-solanki.webp',
  },
  {
    name: 'Aarush',
    batch: 'LL.M. · Batch 2021-22',
    role: 'Achieved success in UPPCS (J)',
    badge: 'UPPCS (J)',
    image: '/images/alumni/aarush.webp',
  },
]

export default function AlumniSection() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

  return (
    <section className="al" id="alumni">
      <div className="w alg">
        <div className="alt">
          <span className="ey">Notable Alumni</span>
          <h2>
            Success stories <span className="h2b">from SRMU</span>
          </h2>
          <p className="sub">
            SRMU engineering alumni include Vyom Mishra (B.Tech. ECE), Specialist Engineer at HL
            Klemove R&amp;D Center India, and Mahendra Mohan Srivastava (M.Tech. Civil), Regional
            Technical Service Manager at Adani Cement.
          </p>
          <a className="b" href="#form">
            Apply Now
          </a>
        </div>

        <div className="pg">
          {alumniList.map((person, idx) => (
            <figure
              key={person.name}
              className={activeIdx === idx ? 'pt on' : 'pt'}
              tabIndex={0}
              onClick={() => setActiveIdx((prev) => (prev === idx ? null : idx))}
            >
              <img
                src={assetPath(person.image)}
                alt={`Portrait of ${person.name}`}
                width={256}
                height={256}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <b>{person.name}</b>
                <span>{person.batch}</span>
                <span>{person.role}</span>
                <em>{person.badge}</em>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
