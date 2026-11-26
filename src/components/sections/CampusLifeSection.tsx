import LazyVideo from '@/components/LazyVideo'
import { assetPath } from '@/utils/assetPath'

const tiles = [
  {
    cls: 'cb-t t1',
    poster: '/images/poster-ai-learning.webp',
    src: '/videos/ai-learning.mp4',
    alt: 'Students learning in an AI computer lab at SRMU',
    caption: 'AI Learning',
  },
  {
    cls: 'cb-t t2',
    poster: '/images/poster-annual-fest.webp',
    src: '/videos/annual-fest.mp4',
    alt: 'Student performer at the SRMU annual fest',
    caption: 'Annual Fest',
  },
  {
    cls: 'cb-t t3',
    poster: '/images/poster-clubs.webp',
    src: '/videos/clubs.mp4',
    alt: 'Student singing on stage at an SRMU club event',
    caption: 'Clubs',
  },
  {
    cls: 'cb-t t4',
    poster: '/images/poster-explore-learn.webp',
    src: '/videos/explore-learn.mp4',
    alt: 'SRMU students on an exploration and learning visit',
    caption: 'Explore & Learn',
  },
  {
    cls: 'cb-t t5',
    poster: '/images/poster-sports.webp',
    src: '/videos/sports.mp4',
    alt: 'Students playing volleyball at SRMU',
    caption: 'Sports',
  },
  {
    cls: 'cb-t t6',
    poster: '/images/poster-srmu-vibes.webp',
    src: '/videos/srmu-vibes.mp4',
    alt: 'Students relaxing on the SRMU campus lawn',
    caption: 'SRMU Vibes',
  },
]

export default function CampusLifeSection() {
  return (
    <section className="cbz" id="campus">
      <div className="w">
        <h2 className="cb-h">
          <b>CAMPUS</b>
          <span>LIFE</span>
        </h2>
        <p className="sub">
          A dynamic campus where learning goes beyond the classroom, through innovation, technical
          events, industry exposure, sports and student-led activities.
        </p>

        <div className="cb-g">
          {tiles.map((tile) => (
            <figure key={tile.caption} className={tile.cls}>
              <LazyVideo
                poster={assetPath(tile.poster)}
                src={assetPath(tile.src)}
                ariaLabel={tile.alt}
                width={464}
                height={826}
              />
              <figcaption>{tile.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
