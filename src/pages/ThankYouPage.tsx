import { useEffect, useState } from 'react'

function ThankYouPage() {
  const [showSuccessToast, setShowSuccessToast] = useState(
    () => new URLSearchParams(window.location.search).get('submitted') === '1',
  )

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Thank You | SRMU Admissions 2027-28'

    return () => {
      document.title = previousTitle
    }
  }, [])

  useEffect(() => {
    if (!showSuccessToast) return

    window.history.replaceState(window.history.state, '', window.location.pathname)
    const timeout = window.setTimeout(() => setShowSuccessToast(false), 5000)
    return () => window.clearTimeout(timeout)
  }, [showSuccessToast])

  return (
    <main className="ty-page">
      {showSuccessToast && (
        <div className="success-toast" role="status" aria-live="polite">
          <span className="success-toast-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m6 12 4 4 8-9" />
            </svg>
          </span>
          Enquiry has been Successfully Sent!
        </div>
      )}
      <article className="ty-card">
        <header className="ty-top">
          <img
            src="/logo/logo.webp"
            alt="Shri Ramswaroop Memorial University (SRMU)"
            width="220"
            height="38"
          />
        </header>
        <div className="ty-body">
          <div className="ty-tick" aria-hidden="true">
            <svg viewBox="0 0 40 40">
              <path d="M10 21l7 7 14-15" />
            </svg>
          </div>
          <h1>
            Thank you for your interest in <em>SRMU</em>.
          </h1>
          <p className="ty-note">
            Our admission counsellor will contact you within the next 24 hours to assist you further.
          </p>
          <p className="ty-lead">
            Apply now to avail scholarship benefits and secure your seat.
          </p>
          <a className="ty-btn" href="https://studentportal.srmu.ac.in/login">
            Online Application Form <span aria-hidden="true">→</span>
          </a>
          <div className="ty-call">
            Want to know more right away? Call us at
            <br />
            <a href="tel:18001026004">1800-102-6004</a>
            <small>(10:00 AM – 6:00 PM)</small>
          </div>
          <p className="ty-bye">We look forward to welcoming you to SRMU!</p>
        </div>
      </article>
    </main>
  )
}

export default ThankYouPage
