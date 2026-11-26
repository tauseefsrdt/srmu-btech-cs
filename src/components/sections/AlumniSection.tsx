import { assetPath } from '@/utils/assetPath'

export default function AlumniSection() {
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
      course: 'B.Tech-CS · Batch 2018',
      role: 'Lead Application Developer at EXP Realty',
      placement: '34 LPA',
    },
    {
      name: 'Apoorva Singh',
      image: 'apoorva-singh',
      course: 'B.Tech-CS · Batch 2020',
      role: 'Assistant Manager (Automation) at Adani Cement',
      placement: '10 LPA',
    },
  ]

  return (
    <section className="section alumni-section al" id="alumni">
      <div className="section-inner alg">
        <div className="alt">
          <span className="ey eyebrow">Notable Alumni</span>
          <h2>
            Success stories <span className="h2b">from SRMU</span>
          </h2>
          <p className="sub">
            Alumni of the Shri Ramswaroop Memorial University work at organisations such as Sopra
            Steria, HL Klemove R&amp;D Center India, EXP Realty and Adani Cement.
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
                src={assetPath(`/images/alumni/${item.image}.webp`)}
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
  )
}
