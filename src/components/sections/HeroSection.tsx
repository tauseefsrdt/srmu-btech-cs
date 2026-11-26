import AdmissionsForm from '@/components/AdmissionsForm'
import { assetPath } from '@/utils/assetPath'

const approvals = [
  { src: '/images/ap-ugc.webp', alt: 'UGC logo', label: 'UGC' },
  { src: '/images/ap-bci.webp', alt: 'Bar Council of India (BCI) logo', label: 'BCI' },
  { src: '/images/ap-pci.webp', alt: 'Pharmacy Council of India (PCI) logo', label: 'PCI' },
  { src: '/images/ap-ncte.webp', alt: 'NCTE logo', label: 'NCTE' },
]

export default function HeroSection() {
  return (
    <div className="hero bt2" id="hero">
      <div className="b2-bg" aria-hidden="false">
        <picture>
          <source media="(max-width:860px)" srcSet={assetPath('/images/eng/hero-m.webp')} width={800} height={680} />
          <img
            className="b2-v"
            src={assetPath('/images/eng/hero-d.webp')}
            alt="SRMU civil engineering students surveying with a total station"
            width={1600}
            height={854}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="b2-sh" />
      </div>

      <div className="w b2g">
        <div className="b2-l">
          <span className="b2-e">2027-28 Admissions Open</span>
          <h1>
            Build Your Career in <span>Core Engineering</span>
          </h1>
          <div className="hx-ap">
            <b>Recognised &amp; approved</b>
            {approvals.map((item) => (
              <span key={item.label}>
                <img src={assetPath(item.src)} alt={item.alt} width={150} height={163} />
                <em>{item.label}</em>
              </span>
            ))}
          </div>
        </div>

        <AdmissionsForm />
      </div>
    </div>
  )
}
