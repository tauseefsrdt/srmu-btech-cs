import { assetPath } from '@/utils/assetPath'

interface LogoItem {
  src: string
  alt: string
  width: number
  height: number
}

const row1: LogoItem[] = [
  { src: '/images/rec/tcs.webp', alt: 'TCS', width: 251, height: 66 },
  { src: '/images/rec/accenture.webp', alt: 'Accenture', width: 251, height: 66 },
  { src: '/images/rec/capgemini.webp', alt: 'Capgemini', width: 230, height: 65 },
  { src: '/images/rec/cognizant.webp', alt: 'Cognizant', width: 251, height: 66 },
  { src: '/images/rec/wipro.webp', alt: 'Wipro', width: 230, height: 65 },
  { src: '/images/rec/infosys.webp', alt: 'Infosys', width: 230, height: 65 },
  { src: '/images/rec/hcl.webp', alt: 'HCLTech', width: 251, height: 66 },
  { src: '/images/rec/tech_mahindra.webp', alt: 'Tech Mahindra', width: 230, height: 65 },
  { src: '/images/rec/deloitte.webp', alt: 'Deloitte', width: 251, height: 66 },
  { src: '/images/rec/ibm.webp', alt: 'IBM', width: 251, height: 66 },
]

const row2: LogoItem[] = [
  { src: '/images/rec/sap.webp', alt: 'SAP', width: 230, height: 65 },
  { src: '/images/rec/coforge.webp', alt: 'Coforge', width: 230, height: 65 },
  { src: '/images/rec/webkul.webp', alt: 'Webkul', width: 230, height: 65 },
  { src: '/images/rec/planetspark.webp', alt: 'PlanetSpark', width: 230, height: 65 },
  { src: '/images/rec/vivo.webp', alt: 'vivo', width: 230, height: 65 },
  { src: '/images/rec/sbi.webp', alt: 'SBI', width: 230, height: 65 },
  { src: '/images/rec/torrent-power.webp', alt: 'Torrent Power', width: 230, height: 65 },
  { src: '/images/rec/jbm.webp', alt: 'JBM Group', width: 230, height: 65 },
]

function MarqueeRow({ items, reverse }: { items: LogoItem[]; reverse?: boolean }) {
  return (
    <div className={reverse ? 'mq rev' : 'mq'}>
      <div className="mt">
        {[0, 1].map((dup) =>
          items.map((logo) => (
            <span key={`${dup}-${logo.alt}`}>
              <img
                src={assetPath(logo.src)}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                decoding="async"
              />
            </span>
          ))
        )}
      </div>
    </div>
  )
}

export default function RecruitersSection() {
  return (
    <section id="recruiters">
      <div className="w">
        <span className="ey">Our Recruiters</span>
        <h2>
          Companies that hire <span className="h2b y hy">from SRMU</span>
        </h2>
        <p className="sub">
          250+ companies recruit from SRMU, and engineering graduates also join Indian Railways,
          ISRO, DRDO, NTPC, BHEL and LMRC.
        </p>
      </div>

      <MarqueeRow items={row1} />
      <MarqueeRow items={row2} reverse />

      <div className="w">
        <p className="src sr">
          Recruiter names as listed by the SRMU Training &amp; Placement Department and student
          testimonials.
        </p>
      </div>
    </section>
  )
}
