
const steps = [
 {
  number: '01',
  title: 'Share what you have',
  description:
    'Have something useful sitting unused at home? Add its details, condition and a picture to let your neighbours know it is available.',
  icon: (
    <svg
      xmlns="http://w3.org"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  ),
  tag: 'BE A GIVER',
  color: 'share',
},

  {
    number: '02',
    title: 'Discover what you need',
    description:
      'Browse available items, explore categories and search for useful things shared by people in your neighbourhood.',
    icon: (
  <svg
    xmlns="http://w3.org"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
),

    tag: 'FIND YOUR NEED',
    color: 'discover',
  },
  {
    number: '03',
    title: 'Connect and make a difference',
    description:
      'Express your interest in an item and connect with its owner to arrange a convenient way to collect or share it.',
    icon: (
  <svg
    xmlns="http://w3.org"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m11 17 2 2a1 1 0 1 0 3-3" />
    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
    <path d="m21 3 1 11h-2" />
    <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
    <path d="M3 4h8" />
  </svg>
),

    tag: 'SPREAD KINDNESS',
    color: 'connect',
  },
]

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="how-section relative overflow-hidden py-28"
    >

      {/* Background decoration */}
      <div className="how-glow how-glow-one"></div>
      <div className="how-glow how-glow-two"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">

          <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-5 py-2 text-xs font-bold tracking-widest uppercase text-green-800">
            ✦ Simple. Meaningful. Human.
          </span>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-950 mt-7 leading-tight">
            Kindness is just
            <br />
            <span className="font-serif italic text-green-800">
              three steps away.
            </span>
          </h2>

          <p className="text-gray-500 text-lg leading-8 mt-6">
            You don't need something extraordinary to make
            someone's day. Sometimes, sharing what you already
            have is enough.
          </p>

        </div>

        {/* Steps */}
        <div className="relative grid md:grid-cols-3 gap-8">

          {/* Connecting line */}
          <div className="how-connecting-line hidden md:block"></div>

          {steps.map((step, index) => (

            <div
              key={step.number}
              className={`how-step how-${step.color} group relative`}
              style={{ animationDelay: `${index * 180}ms` }}
            >

              {/* Step visual */}
              <div className="how-step-visual">

                <span className="how-step-number">
                  {step.number}
                </span>

                <div className="how-icon-box">
                  <span>{step.icon}</span>
                </div>

                <div className="how-orbit"></div>

                <div className="how-small-spark spark-one">
                  ✦
                </div>

                <div className="how-small-spark spark-two">
                  ✧
                </div>

              </div>

              {/* Content */}
              <div className="pt-8 text-center">

                <span className="text-xs font-extrabold tracking-[0.2em] text-green-700">
                  {step.tag}
                </span>

                <h3 className="text-2xl font-bold text-gray-950 mt-4 group-hover:text-green-800 transition-colors">
                  {step.title}
                </h3>

                <p className="text-gray-500 leading-7 text-sm mt-4 max-w-sm mx-auto">
                  {step.description}
                </p>

              </div>

            </div>

          ))}

        </div>

        {/* Bottom message */}
        <div className="how-bottom-banner mt-24 relative overflow-hidden rounded-[30px] bg-green-950 p-9 md:p-14 text-white">

          <div className="absolute -right-20 -top-40 w-96 h-96 rounded-full border border-white/10"></div>

          <div className="absolute -right-10 -top-32 w-72 h-72 rounded-full border border-white/10"></div>

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">

            <div className="text-center md:text-left">
              <p className="text-green-300 text-xs font-bold tracking-[0.2em] uppercase">
                It starts with you
              </p>

              <h3 className="text-3xl md:text-4xl font-bold mt-4 leading-tight">
                A small act of sharing.
                <br />
                A lifetime of impact.
              </h3>

              <p className="text-green-100/70 mt-4">
                Be the reason someone's day gets better.
              </p>
            </div>

            <a
              href="#post-item"
              className="how-cta-button"
            >
              Start Sharing
              <span>→</span>
            </a>

          </div>

        </div>

      </div>
    </section>
  )
}

export default HowItWorks
