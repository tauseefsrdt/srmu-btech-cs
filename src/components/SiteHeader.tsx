import { assetPath } from '@/utils/assetPath'

const navLinks = [
  ['Programs', '#programs'],
  ['Scholarships', '#scholarship'],
  ['Labs', '#curriculum'],
  ['Recruiters', '#recruiters'],
  ['Alumni', '#alumni'],
  ['How to Apply', '#apply'],
] as const

export default function SiteHeader() {
  return (
    <header className="hd">
      <div className="w">
        <a href="#top" aria-label="Shri Ramswaroop Memorial University (SRMU)">
          <img
            src={assetPath('/images/logo.webp')}
            alt="Shri Ramswaroop Memorial University (SRMU) logo"
            width={420}
            height={72}
          />
        </a>
        <nav aria-label="Primary">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="cl" href="tel:18001026004">
          1800-102-6004
        </a>
      </div>
    </header>
  )
}
