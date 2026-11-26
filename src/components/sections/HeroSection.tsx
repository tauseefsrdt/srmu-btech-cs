'use client'

import { useEffect, useRef } from 'react'
import AdmissionsForm from '@/components/AdmissionsForm'
import { assetPath } from '@/utils/assetPath'

export default function HeroSection() {
  const heroVideoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = heroVideoRef.current
    if (!video) return

    const mobileViewport = window.matchMedia('(max-width: 860px)')
    const updateHeroMedia = () => {
      const isMobile = mobileViewport.matches
      const source = assetPath(isMobile ? '/videos/hero-campus-m.mp4' : '/videos/hero-campus-d.mp4')
      const poster = assetPath(isMobile ? '/images/hero-poster-m.webp' : '/images/hero-poster-d.webp')

      if (video.dataset.activeSource !== source) {
        video.dataset.activeSource = source
        video.poster = poster
        video.src = source
        video.load()
        video.play().catch(() => {})
      }
    }

    video.muted = true
    video.defaultMuted = true
    updateHeroMedia()
    video.play().catch(() => {
      const trigger = () => {
        video.play().catch(() => {})
        window.removeEventListener('scroll', trigger)
        window.removeEventListener('click', trigger)
        window.removeEventListener('touchstart', trigger)
      }
      window.addEventListener('scroll', trigger, { passive: true })
      window.addEventListener('click', trigger, { passive: true })
      window.addEventListener('touchstart', trigger, { passive: true })
    })
    mobileViewport.addEventListener('change', updateHeroMedia)
    return () => mobileViewport.removeEventListener('change', updateHeroMedia)
  }, [])

  return (
    <section className="hero hx" id="top">
      <video
        aria-hidden="true"
        autoPlay
        className="hero-media"
        loop
        muted
        preload="metadata"
        playsInline
        poster={assetPath('/images/hero-poster-d.webp')}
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
              Computer Science &amp; Engineering at <strong>SRMU, Lucknow</strong> - Deva Road, U.P.
            </span>
          </h1>
          <p className="hero-description hx-p">
            Four specialisations, labs with 600+ networked systems, and industry-collaborated learning with
            L&amp;T EduTech. <span>Scholarships up to 100%*.</span>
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

        <AdmissionsForm />

        <div className="recognition hx-ap" aria-label="University recognition">
          <strong>Recognised &amp; approved</strong>
          <span>
            <img src={assetPath('/logo/ap-ugc.webp')} alt="UGC logo" />
            UGC
          </span>
          <span>
            <img src={assetPath('/logo/ap-bci.webp')} alt="Bar Council of India (BCI) logo" />
            BCI
          </span>
          <span>
            <img src={assetPath('/logo/ap-pci.webp')} alt="Pharmacy Council of India (PCI) logo" />
            PCI
          </span>
          <span>
            <img src={assetPath('/logo/ap-ncte.webp')} alt="NCTE logo" />
            NCTE
          </span>
        </div>
      </div>
    </section>
  )
}
