import LazyVideo from '@/components/LazyVideo'
import { assetPath } from '@/utils/assetPath'

const labs = [
  'Fluid Mechanics Lab',
  'Concrete Lab',
  'Building Material Lab',
  'Hydraulics Lab',
  'Structural Detailing Lab',
  'Material Testing Lab',
  'CAD Lab',
  'Transportation Lab',
]

export default function LabsSection() {
  return (
    <section className="lb" id="curriculum">
      <div className="w">
        <span className="ey">Labs</span>
        <h2>
          Learn by doing in <span className="h2b hy">specialised labs</span>
        </h2>
        <p className="sub">
          Hands-on practicals in well-equipped labs, plus the EV Centre of Excellence set up with
          L&amp;T EduTech.
        </p>

        <div className="lb2">
          <div className="lb2-l">
            <ul className="lb2-list">
              {labs.map((lab, idx) => (
                <li key={lab}>
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  {lab}
                </li>
              ))}
            </ul>
          </div>

          <div className="lb2-v">
            <figure className="lb2-c">
              <LazyVideo
                poster={assetPath('/images/eng/lab-hitech-poster.webp')}
                src={assetPath('/videos/eng/lab-hitech.mp4')}
                ariaLabel="Engineering students working on lathes, drafting and CNC machines in SRMU labs"
                width={432}
                height={768}
              />
              <figcaption>
                <b>Hi-Tech Labs</b>
                <span>Workshops, drafting &amp; CNC</span>
              </figcaption>
            </figure>

            <figure className="lb2-c">
              <LazyVideo
                poster={assetPath('/images/eng/lab-ev-coe-poster.webp')}
                src={assetPath('/videos/eng/lab-ev-coe.mp4')}
                ariaLabel="Tour of the EV Centre of Excellence at SRMU set up with L&T EduTech"
                width={432}
                height={768}
              />
              <figcaption>
                <b>EV Centre of Excellence</b>
                <span>In collaboration with L&amp;T EduTech</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="ic-cta">
          <a className="b" href="#form">
            Apply Now
          </a>
        </div>
      </div>
    </section>
  )
}
