import { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import AdmissionsForm from '../components/AdmissionsForm'
import type { AdmissionFormValues } from '../components/AdmissionsForm'
import SiteHeader from '../components/SiteHeader'
import SpecializationSection from '../components/SpecializationSection'
import type { AppDispatch, RootState } from '../store'
import { getAllCareer } from '../store/api/get-allCareer-slice'
import {
  getAllCityByStateId,
  resetCityDataByStateId,
} from '../store/api/get-allCity-byStateId-slice'
import {
  getAllProgramByCareerId,
  resetProgramDataByCareerId,
} from '../store/api/get-allprogram-byCareerId-slice'
import { getAllState } from '../store/api/get-allState-slice'
import { submissionForAdmission } from '../store/submission/admission-submission-slice'
import { selectProgram } from '../store/uiSlice'
import { getStoredGclid } from '../utils/gclid'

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

const alumni = [
  {
    name: 'Agam Srivastava',
    image: 'agam-srivastava',
    course: 'B.Tech-CS · Batch 2022',
    role: 'Senior Software Engineer at Sopra Steria',
    placement: '14 LPA',
  },
  {
    name: 'Vyom Mishra',
    image: 'vyom-mishra',
    course: 'B.Tech-EC · Batch 2016',
    role: 'Specialist Engineer at HL Klemove R&D Center India',
    placement: '40 LPA',
  },
  {
    name: 'Shubham Nigam',
    image: 'shubham-nigam',
    course: 'MCA · Batch 2016',
    role: 'HubSpot Architect at EXP Realty',
    placement: '46 LPA',
  },
  {
    name: 'Mahendra Mohan Srivastava',
    image: 'mahendra-mohan-srivastava',
    course: 'M.Tech-CE · Batch 2022',
    role: 'Regional Technical Service Manager at Adani Cement',
    placement: '60 LPA',
  },
  {
    name: 'Yashi Srivastava',
    image: 'yashi-srivastava',
    course: 'B.Tech-BT · Batch 2021',
    role: 'Lead Business Analyst at SVAM International',
    placement: '13 LPA',
  },
  {
    name: 'Rajnish Singh',
    image: 'rajnish-singh',
    course: 'M.Tech BT · Batch 2023',
    role: 'Business Development Executive at Samray',
    placement: '10 LPA',
  },
  {
    name: 'Neha Singh',
    image: 'neha-singh',
    course: 'MBA-HR · Batch 2025',
    role: 'Management Trainee at Jaro Education',
    placement: '12 LPA',
  },
  {
    name: 'Abhay Pratap Singh',
    image: 'abhay-pratap-singh',
    course: 'BBA · Batch 2022',
    role: 'State Head at BFIL (Subsidiary of IndusInd Bank)',
    placement: '11 LPA',
  },
  {
    name: 'Anil Kumar Tiwari',
    image: 'anil-kumar-tiwari',
    course: 'MPH · Batch 2023',
    role: 'Project Officer at Child Fund India',
    placement: '12 LPA',
  },
  {
    name: 'Sunil Kumar Chaudhary',
    image: 'sunil-kumar-chaudhary',
    course: 'MPH · Batch 2023',
    role: 'Divisional Health Coordinator at UNICEF',
    placement: '10 LPA',
  },
  {
    name: 'Siddhant Solanki',
    image: 'siddhant-solanki',
    course: 'LL.M. · Batch 2022-23',
    role: 'Achieved success in UPPCS (J)',
    placement: 'UPPCS (J)',
  },
  {
    name: 'Aarush',
    image: 'aarush',
    course: 'LL.M. · Batch 2021-22',
    role: 'Achieved success in UPPCS (J)',
    placement: 'UPPCS (J)',
  },
]

const steps = [
  ['Fill Basic Details', 'Enter your basic details to get started.'],
  ['Fill Personal Details', 'Enter your personal details.'],
  ['Pay Application Fee', 'Pay the application (form) fee.'],
  ['Pay Registration Fee', 'Seat reserved with provisional admission.'],
]

const campusVideos = [
  ['AI Learning', 'ai-learning.mp4', 'Students learning in an AI computer lab at SRMU', 'poster-ai-learning.webp'],
  ['Annual Fest', 'annual-fest.mp4', 'Student performer at the SRMU annual fest', 'poster-annual-fest.webp'],
  ['Clubs', 'clubs.mp4', 'Student singing on stage at an SRMU club event', 'poster-clubs.webp'],
  [
    'Explore & Learn',
    'explore-learn.mp4',
    'SRMU students on an exploration and learning visit',
    'poster-explore-learn.webp',
  ],
  ['Sports', 'sports.mp4', 'Students playing volleyball at SRMU', 'poster-sports.webp'],
  ['SRMU Vibes', 'srmu-vibes.mp4', 'Students relaxing on the SRMU campus lawn', 'poster-srmu-vibes.webp'],
]

const researchHighlights = [
  ['195', 'Research publications'],
  ['47', 'Patents'],
  ['68', 'Books & chapters'],
  ['465+', 'Researchers'],
  ['249', 'Ph.D.s awarded'],
  ['46', 'Ph.D. theses (2025-26)'],
]

const researchIcons = [
  <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6" />,
  <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />,
  <path d="M3 5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v16a2 2 0 0 0-2-2H3zM21 5a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2v16a2 2 0 0 1 2-2h7z" />,
  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />,
  <path d="M2 9l10-5 10 5-10 5zM6 11v5c2 2 10 2 12 0v-5" />,
  <path d="M8.5 14.5 7 22l5-3 5 3-1.5-7.5" />,
]

const industryHighlights = [
  'Curriculum developed by L&T experts and university researchers',
  'Multiple levels of L&T certification',
  'Opportunity to work on live projects',
  'Project-based experiential learning',
  'Modules as per NEP for industry-ready skills',
  'Continuous evaluation to improve your grades',
]

function HomePage() {
  const dispatch = useDispatch<AppDispatch>()
  const heroVideoRef = useRef<HTMLVideoElement>(null)
  const selectedProgram = useSelector((state: RootState) => state.ui.selectedProgram)
  const states = useSelector((state: RootState) => state.getAllStateData)
  const careers = useSelector((state: RootState) => state.getAllCareerData)
  const cities = useSelector((state: RootState) => state.getAllCityByStateId)
  const academicPrograms = useSelector((state: RootState) => state.getAllProgramByCareerIdData)
  const submission = useSelector((state: RootState) => state.createEnquiryForAddmission)
  const program = programs[selectedProgram]

  useEffect(() => {
    void dispatch(getAllState())
    void dispatch(getAllCareer())
  }, [dispatch])

  useEffect(() => {
    const video = heroVideoRef.current
    if (!video) return

    const mobileViewport = window.matchMedia('(max-width: 860px)')
    const updateHeroMedia = () => {
      const isMobile = mobileViewport.matches
      const source = isMobile ? '/videos/hero-campus-m.mp4' : '/videos/hero-campus-d.mp4'
      const poster = isMobile ? '/images/hero-poster-m.webp' : '/images/hero-poster-d.webp'

      if (video.dataset.activeSource !== source) {
        video.dataset.activeSource = source
        video.poster = poster
        video.src = source
        video.load()
      }
    }

    updateHeroMedia()
    mobileViewport.addEventListener('change', updateHeroMedia)
    return () => mobileViewport.removeEventListener('change', updateHeroMedia)
  }, [])

  function handleCareerChange(careerId: string) {
    dispatch(resetProgramDataByCareerId())
    if (careerId) void dispatch(getAllProgramByCareerId(careerId))
  }

  function handleStateChange(stateId: string) {
    dispatch(resetCityDataByStateId())
    if (stateId) void dispatch(getAllCityByStateId(stateId))
  }

  async function handleAdmissionSubmit(values: AdmissionFormValues) {
    const result = await dispatch(
      submissionForAdmission({
        ...values,
        leadSourceId: new URLSearchParams(window.location.search).get('utm_campaign') ?? 94,
        gclid_field: getStoredGclid(),
      }),
    )

    if (submissionForAdmission.fulfilled.match(result)) {
      const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '')
      window.location.assign(`${basePath}/thank-you?submitted=1`)
    }
  }

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero hx" id="top">
          <video
            aria-hidden="true"
            autoPlay
            className="hero-media"
            loop
            muted
            preload="metadata"
            playsInline
            poster="/images/hero-poster-d.webp"
            ref={heroVideoRef}
            tabIndex={-1}
          />
          <div className="hero-shade" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-pill">
                <span aria-hidden="true" />
                2027-28 Admissions Open
              </p>
              <h1>
                <span className="hero-title hx-b">B.Tech</span>
                <span className="hero-subtitle hx-s">
                  Computer Science &amp; Engineering at <strong>SRMU, Lucknow</strong> - Deva Road,
                  U.P.
                </span>
              </h1>
              <p className="hero-description hx-p">
                Four specialisations, labs with 600+ networked systems, and industry-collaborated
                learning with L&amp;T EduTech. <span>Scholarships up to 100%*.</span>
              </p>
              <p className="hero-specializations-label hx-lab">Specialisations</p>
              <div className="hero-specializations hx-ch">
                {['Core CSE', 'Data Science & AI', 'Cyber Security', 'AI & ML'].map((item) => (
                  <a href="#programs" key={item}>
                    {item}
                  </a>
                ))}
              </div>
              <div className="hero-stats hx-st">
                <div>
                  <strong>250+</strong>
                  <span>Recruiters</span>
                </div>
                <div>
                  <strong>600+</strong>
                  <span>Lab systems</span>
                </div>
                <div>
                  <strong>12,000+</strong>
                  <span>Alumni</span>
                </div>
              </div>
            </div>
            <AdmissionsForm
              careers={careers.allCareerData.map((career) => ({
                value: String(career.academicCareerId),
                label: career.description,
              }))}
              programs={academicPrograms.getProgramDataByCareerId.map((item) => ({
                value: String(item.academicProgramId),
                label: item.name,
              }))}
              states={states.allStateData.map((state) => ({
                value: String(state.coreStateId),
                label: state.name,
              }))}
              cities={cities.getCityDataByStateId.map((city) => ({
                value: String(city.coreCityId),
                label: city.name,
              }))}
              isSubmitting={submission.isLoading}
              submitError={submission.isError}
              careerLoading={careers.isLoading}
              careerError={careers.isError}
              programLoading={academicPrograms.isLoading}
              programError={academicPrograms.isError}
              stateLoading={states.isLoading}
              stateError={states.isError}
              cityLoading={cities.isLoading}
              cityError={cities.isError}
              onCareerChange={handleCareerChange}
              onStateChange={handleStateChange}
              onRetryCareers={() => void dispatch(getAllCareer())}
              onRetryPrograms={(careerId) => void dispatch(getAllProgramByCareerId(careerId))}
              onRetryStates={() => void dispatch(getAllState())}
              onRetryCities={(stateId) => void dispatch(getAllCityByStateId(stateId))}
              onSubmit={handleAdmissionSubmit}
            />
            <div             className="recognition hx-ap" aria-label="University recognition">
              <strong>Recognised &amp; approved</strong>
              <span>
                <img src="/logo/ap-ugc.webp" alt="UGC logo" />
                UGC
              </span>
              <span>
                <img src="/logo/ap-bci.webp" alt="Bar Council of India (BCI) logo" />
                BCI
              </span>
              <span>
                <img src="/logo/ap-pci.webp" alt="Pharmacy Council of India (PCI) logo" />
                PCI
              </span>
              <span>
                <img src="/logo/ap-ncte.webp" alt="NCTE logo" />
                NCTE
              </span>
            </div>
          </div>
        </section>

        <SpecializationSection />

        <section className="section scholarship-section sx2" id="scholarship">
          <div className="section-inner sx2-g">
            <figure className="sx2-ph">
              <img
                alt="Smiling SRMU students on the campus lawn with books and laptops"
                loading="lazy"
                src="/images/scholarship-students.webp"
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
                {[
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
                ].map((item) => (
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
              <div className="sx2-a">
                <a className="button" href="#form">
                  Check My Eligibility <span aria-hidden="true">→</span>
                </a>
                <a className="sx2-call" href="tel:18001026004">
                  Call 1800-102-6004
                </a>
              </div>
              <p className="sx2-fn">*Subject to the eligibility and scholarship scheme.</p>
            </div>
          </div>
        </section>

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

        <section className="section lt-section lt" id="lt">
          <div className="section-inner">
            <span className="ey eyebrow">Industry Honors Programs</span>
            <h2>
              Built with{' '}
              <img alt="L&T EduTech" className="lt-heading-logo" src="/logo/lt-logo.webp" />.{' '}
              <span className="h2b hy">Ready for the Industry.</span>
            </h2>
            <p className="sub">
              B.Tech CSE with Cyber Security and with Data Science &amp; AI, in collaboration with
              L&amp;T EduTech.
            </p>
            <div className="lg2v">
              <div className="pcs">
                <figure className="pcd">
                  <video
                    aria-label="Industry-Led AI Curriculum: students learning in an SRMU AI lab with L&T experts"
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="/images/poster-ai-learning.webp"
                    preload="none"
                  >
                    <source src="/videos/ai-learning.mp4" type="video/mp4" />
                  </video>
                  <figcaption>
                    <b>Industry-Led AI Curriculum</b>
                    <span>Built with L&amp;T experts</span>
                  </figcaption>
                </figure>
                <figure className="pcd">
                  <video
                    aria-label="Real-World Projects: an interactive AI and Data Science workshop with L&T EduTech"
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="/images/poster-real-world.webp"
                    preload="none"
                  >
                    <source src="/videos/real-world.mp4" type="video/mp4" />
                  </video>
                  <figcaption>
                    <b>Real-World Projects</b>
                    <span>Hands-on with industry mentors</span>
                  </figcaption>
                </figure>
              </div>
              <div className="bs bs6">
                {industryHighlights.map((item, index) => (
                  <div key={item}>
                    <b>{String(index + 1).padStart(2, '0')}</b>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="hnr">
              <a className="button" href="#form">
                Ask About These Programs
              </a>
            </div>
          </div>
        </section>

        <section className="section research-section dept" id="department">
          <div className="section-inner">
            <span className="ey eyebrow">Research at SRMU</span>
            <h2>
              Research <span className="h2b hy">across the University</span>
            </h2>
            <p className="sub">
              University-wide research output at Shri Ramswaroop Memorial University, the foundation
              behind every program.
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
                      <img alt={name} loading="lazy" src={`/images/companies/${image}.webp`} />
                    </span>
                  )),
                )}
              </div>
            </div>
          ))}
          <div className="section-inner">
            <p className="src">
              Recruiter names as listed by the SRMU Training &amp; Placement Department and student
              testimonials.
            </p>
          </div>
        </section>

        <section className="section alumni-section al" id="alumni">
          <div className="section-inner alg">
            <div className="alt">
              <span className="ey eyebrow">Notable Alumni</span>
              <h2>
                Success stories <span className="h2b">from SRMU</span>
              </h2>
              <p className="sub">
                Alumni of the Shri Ramswaroop Memorial University work at organisations such as
                Sopra Steria, HL Klemove R&amp;D Center India, EXP Realty and Adani Cement.
              </p>
              <a className="button" href="#form">
                Apply Now
              </a>
            </div>
            <div className="pg">
              {alumni.map((item) => (
                <figure className="pt" key={item.image} tabIndex={0}>
                  <img
                    alt={`Portrait of ${item.name}`}
                    loading="lazy"
                    src={`/images/alumni/${item.image}.webp`}
                  />
                  <figcaption>
                    <b>{item.name}</b>
                    <span>{item.course}</span>
                    <span>{item.role}</span>
                    <em>{item.placement}</em>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section steps-section" id="apply">
          <div className="section-inner">
            <div className="steps-heading">
              <span className="ey eyebrow">How to apply</span>
              <h2>
                Your admission, <span className="h2b y hy">in 4 simple steps</span>
              </h2>
              <p className="sub">Follow these steps to secure your seat.</p>
            </div>
            <ol className="stp">
              {steps.map(([title, description], index) => (
                <li key={title}>
                  <span>{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="steps-cta">
              <a className="button" href="#form">
                Start Your Application
              </a>
            </div>
          </div>
        </section>

        <section className="section campus-section cbz" id="campus">
          <div className="section-inner">
            <h2 className="cb-h">
              <b>CAMPUS</b>
              <span>LIFE</span>
            </h2>
            <p className="campus-copy sub">
              A dynamic campus where learning goes beyond the classroom, through innovation,
              technical events, industry exposure, sports and student-led activities.
            </p>
            <div className="campus-grid cb-g">
              {campusVideos.map(([title, file, description, poster], index) => (
                <figure className={`campus-tile cb-t t${index + 1}`} key={file}>
                  <video
                    aria-label={description}
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={`/images/${poster}`}
                    preload="none"
                  >
                    <source src={`/videos/${file}`} type="video/mp4" />
                  </video>
                  <figcaption>{title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section closing-section">
          <div className="section-inner">
            <div className="closing-copy fin">
              <h2>
                Take the first step <span className="h2b">towards your career</span>
              </h2>
              <p>Admissions are open for 2027-28.</p>
              <a className="button" href="#form">
                Book a Counselling Session
              </a>
              <a aria-label="Call admissions on 1800-102-6004" className="button g ph" href="tel:18001026004">
                <svg
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                </svg>
                1800-102-6004
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <address>
          © 2026 Shri Ramswaroop Memorial University (SRMU) · Admission toll-free{' '}
          <a href="tel:18001026004">1800-102-6004</a> · admissions@srmu.ac.in
        </address>
      </footer>
    </>
  )
}

export default HomePage
