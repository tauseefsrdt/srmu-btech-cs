import { assetPath } from '@/utils/assetPath'

const links = [
  ['Programs', '#programs'],
  ['L&T Programs', '#lt'],
  ['Scholarships', '#scholarship'],
  ['Recruiters', '#recruiters'],
  ['Alumni', '#alumni'],
  ['How to Apply', '#apply'],
]

function SiteHeader() {
  return (
    <header className="site-header">
      <a
        className="brand"
        href="#top"
        aria-label="Shri Ramswaroop Memorial University (SRMU)"
      >
        <img src={assetPath('/logo/logo.webp')} alt="Shri Ramswaroop Memorial University" />
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <a className="header-phone" href="tel:18001026004">
          1800-102-6004
        </a>
      </div>
    </header>
  )
}

export default SiteHeader
