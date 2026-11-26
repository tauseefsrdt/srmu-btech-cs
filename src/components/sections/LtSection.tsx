import { assetPath } from '@/utils/assetPath'
import AutoPlayVideo from '@/components/AutoPlayVideo'

export default function LtSection() {
  const industryHighlights = [
    'Curriculum developed by L&T experts and university researchers',
    'Multiple levels of L&T certification',
    'Opportunity to work on live projects',
    'Project-based experiential learning',
    'Modules as per NEP for industry-ready skills',
    'Continuous evaluation to improve your grades',
  ]

  return (
    <section className="section lt-section lt" id="lt">
      <div className="section-inner">
        <span className="ey eyebrow">Industry Honors Programs</span>
        <h2>
          Built with{' '}
          <img alt="L&T EduTech" className="lt-heading-logo" src={assetPath('/logo/lt-logo.webp')} />.{' '}
          <span className="h2b hy">Ready for the Industry.</span>
        </h2>
        <p className="sub">
          B.Tech CSE with Cyber Security and with Data Science &amp; AI, in collaboration with L&amp;T EduTech.
        </p>
        <div className="lg2v">
          <div className="pcs">
            <figure className="pcd">
              <AutoPlayVideo
                ariaLabel="Industry-Led AI Curriculum: students learning in an SRMU AI lab with L&T experts"
                poster={assetPath('/images/poster-ai-learning.webp')}
                src={assetPath('/videos/ai-learning.mp4')}
              />
              <figcaption>
                <b>Industry-Led AI Curriculum</b>
                <span>Built with L&amp;T experts</span>
              </figcaption>
            </figure>
            <figure className="pcd">
              <AutoPlayVideo
                ariaLabel="Real-World Projects: an interactive AI and Data Science workshop with L&T EduTech"
                poster={assetPath('/images/poster-real-world.webp')}
                src={assetPath('/videos/real-world.mp4')}
              />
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
  )
}
