export default function HowToApplySection() {
  const steps = [
    ['Fill Basic Details', 'Enter your basic details to get started.'],
    ['Fill Personal Details', 'Enter your personal details.'],
    ['Pay Application Fee', 'Pay the application (form) fee.'],
    ['Pay Registration Fee', 'Seat reserved with provisional admission.'],
  ]

  return (
    <section className="section steps-section" id="apply">
      <div className="section-inner">
        <div className="steps-heading">
          <span className="ey eyebrow">How to apply</span>
          <h2>
            Your admission, <span className="h2b y hy">in 4 simple steps</span>
          </h2>
          <p className="sub">Follow these steps to secure your seat.</p>
        </div>
        <ol className="stp">
          {steps.map(([title, description], index) => (
            <li key={title}>
              <span>{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="steps-cta">
          <a className="button" href="#form">
            Start Your Application
          </a>
        </div>
      </div>
    </section>
  )
}
