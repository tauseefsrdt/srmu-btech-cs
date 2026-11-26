const steps = [
  {
    num: 1,
    title: 'Fill Basic Details',
    desc: 'Enter your basic details to get started.',
  },
  {
    num: 2,
    title: 'Fill Personal Details',
    desc: 'Enter your personal details.',
  },
  {
    num: 3,
    title: 'Pay Application Fee',
    desc: 'Pay the application (form) fee.',
  },
  {
    num: 4,
    title: 'Pay Registration Fee',
    desc: 'Seat reserved with provisional admission.',
  },
]

export default function HowToApplySection() {
  return (
    <section id="apply">
      <div className="w">
        <div>
          <span className="ey">How to apply</span>
          <h2>
            Your admission, <span className="h2b y hy">in 4 simple steps</span>
          </h2>
          <p className="sub" style={{ marginBottom: '34px' }}>
            Follow these steps to secure your seat.
          </p>
        </div>

        <ol className="stp">
          {steps.map((step) => (
            <li key={step.num}>
              <span>{step.num}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <div style={{ marginTop: '30px' }}>
          <a className="b" href="#form">
            Start Your Application
          </a>
        </div>
      </div>
    </section>
  )
}
