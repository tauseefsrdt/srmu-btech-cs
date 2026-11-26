import { assetPath } from '@/utils/assetPath'
import AutoPlayVideo from '@/components/AutoPlayVideo'

export default function CampusLifeSection() {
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

  return (
    <section className="section campus-section cbz" id="campus">
      <div className="section-inner">
        <h2 className="cb-h">
          <b>CAMPUS</b>
          <span>LIFE</span>
        </h2>
        <p className="campus-copy sub">
          A dynamic campus where learning goes beyond the classroom, through innovation, technical
          events, industry exposure, sports and student-led activities.
        </p>
        <div className="campus-grid cb-g">
          {campusVideos.map(([title, file, description, poster], index) => (
            <figure className={`campus-tile cb-t t${index + 1}`} key={file}>
              <AutoPlayVideo
                ariaLabel={description}
                poster={assetPath(`/images/${poster}`)}
                src={assetPath(`/videos/${file}`)}
              />
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
