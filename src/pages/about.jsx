
function About() {
  const values = [
    {
      icon: '💚',
      title: 'Kindness First',
      description:
        'Every small act of sharing can make a meaningful difference in someone’s life.',
    },
    {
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
    <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
    <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
    <path d="m14 16-3 3 3 3" />
    <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
    <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" />
    <path d="m13.378 9.633 4.096 1.098 1.097-4.096" />
  </svg>
),

      title: 'Waste Less',
      description:
        'Give useful belongings another chance instead of letting them gather dust.',
    },
    {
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

      title: 'Stronger Together',
      description:
        'Build a neighbourhood where people support and care for one another.',
    },
  ]

  const stats = [
    { number: '01', label: 'Simple idea', icon: '💡' },
    { number: '100%', label: 'Community spirit', icon: '💚' },
    { number: '∞', label: 'Possibilities to help', icon: '✨' },
  ]

  return (
    <section
      id="about"
      className="about-section relative overflow-hidden"
    >

      {/* Background decoration */}
      <div className="about-glow about-glow-one"></div>
      <div className="about-glow about-glow-two"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        {/* SECTION HEADING */}
        <div className="about-heading">

          <span className="about-eyebrow">
            ✦ THE HEART BEHIND THE IDEA
          </span>

          <h2>
            We believe good things
            <br />
            deserve <span>another chance.</span>
          </h2>

          <p>
            Sometimes, making a difference doesn't require something new.
            It simply requires sharing what we already have.
          </p>

        </div>

        {/* MAIN ABOUT CONTENT */}
        <div className="about-main-grid">

          {/* LEFT VISUAL */}
          <div className="about-visual">

            <div className="about-visual-orbit orbit-one"></div>
            <div className="about-visual-orbit orbit-two"></div>

            <div className="about-visual-center">
              <span>💚</span>
              <h3>
                A little
                <br />
                kindness
                <br />
                goes a long way.
              </h3>
              <p>SHARE · CARE · REPEAT</p>
            </div>

            {/* Floating cards */}
            <div className="about-float-card about-float-top">
              <span>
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
    <path d="m16 6 4 14" />
    <path d="M12 6v14" />
    <path d="M8 8v12" />
    <path d="M4 4v16" />
  </svg>
</span>

              <div>
                <strong>Knowledge shared</strong>
                <p>Books find new readers</p>
              </div>
            </div>

            <div className="about-float-card about-float-bottom">
              <span>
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
    <circle cx="18.5" cy="17.5" r="3.5" />
    <circle cx="5.5" cy="17.5" r="3.5" />
    <circle cx="15" cy="5" r="1" />
    <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
  </svg>
</span>

              <div>
                <strong>Good things reused</strong>
                <p>Every item gets a chance</p>
              </div>
            </div>

            <div className="about-sparkle sparkle-one">✦</div>
            <div className="about-sparkle sparkle-two">✧</div>
            <div className="about-sparkle sparkle-three">✦</div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="about-story">

            <span className="about-small-label">
              OUR STORY
            </span>

            <h3>
              What if your
              <span> extra</span>
              <br />
              could become
              <br />
              someone's
              <span> essential?</span>
            </h3>

            <p>
              A Friend in Need started with a simple thought:
              every neighbourhood has people with things they no
              longer use, and people who could genuinely benefit
              from those same things.
            </p>

            <p>
              An unused bicycle, a stack of textbooks, a spare chair
              or a working electronic device could make someone's
              everyday life a little easier.
            </p>

            <p>
              We want to bring these two sides together through
              a simple community-sharing platform.
            </p>

            <a href="#browse" className="about-explore-btn">
              Explore shared items
              <span>↗</span>
            </a>

          </div>

        </div>

        {/* MISSION BANNER */}
        <div className="about-mission">

          <div className="about-mission-content">

            <span className="about-mission-label">
              OUR MISSION
            </span>

            <h3>
              Turn unused things into
              <span> meaningful opportunities.</span>
            </h3>

            <p>
              We aim to encourage responsible sharing, reduce
              unnecessary waste and create stronger neighbourhood
              connections — one helpful act at a time.
            </p>

          </div>

          <div className="about-mission-symbol">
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
</div>


          <div className="about-mission-decoration"></div>

        </div>

        {/* VALUES */}
        <div className="about-values-heading">

          <span className="about-eyebrow">
            ✦ WHAT WE STAND FOR
          </span>

          <h3>
            More than sharing.
            <span> It's caring.</span>
          </h3>

          <p>
            Three simple values that guide everything we do.
          </p>

        </div>

        <div className="about-values-grid">

          {values.map((value, index) => (
            <article
              className="about-value-card"
              key={value.title}
              style={{ '--card-index': index }}
            >

              <div className="about-value-icon">
                {value.icon}
              </div>

              <span className="about-value-number">
                0{index + 1}
              </span>

              <h4>{value.title}</h4>

              <p>{value.description}</p>

              <div className="about-value-line"></div>

            </article>
          ))}

        </div>

        {/* CLOSING MESSAGE */}
        <div className="about-closing">

          <p>
            You don't have to change the whole world.
          </p>

          <h3>
            Just make a difference
            <span> in someone's world.</span>
          </h3>

          <a href="#post-item" className="about-closing-btn">
            Be someone's helping hand
            <span>→</span>
          </a>

        </div>

      </div>
    </section>
  )
}

export default About
