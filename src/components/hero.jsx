
function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="hero-grid"></div>
      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[720px] py-24">

          {/* LEFT CONTENT */}
          <div className="hero-content">

            <div className="inline-flex items-center gap-3 rounded-full border border-green-800/15 bg-white/80 px-4 py-2 shadow-sm mb-9">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-60 animate-ping"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600"></span>
              </span>

              <span className="text-xs font-bold tracking-[0.18em] uppercase text-green-900">
                A Community That Cares
              </span>
            </div>

            <h1 className="hero-title text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gray-950 leading-[1.08]">
              Someone's
              <br />
              <span className="text-green-800 italic font-serif">
                Extra.
              </span>
              <br />
              Someone's
              <br />
              <span className="hero-gradient-text">
                Everything.
              </span>
            </h1>

            <p className="mt-8 max-w-lg text-lg leading-8 text-gray-600">
              That unused bicycle, those extra books, or a
              chair sitting in your corner could make
              someone's day.

              <span className="text-green-900 font-semibold">
                {" "}Share what you have. Help someone nearby.
              </span>
            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-wrap gap-4 mt-10">

              <a
                href="#post-item"
                className="hero-primary-btn group"
              >
                Share an Item
                <span className="inline-block ml-3 transition-transform group-hover:translate-x-2">
                  →
                </span>
              </a>

              <a
                href="#browse"
                className="hero-secondary-btn"
              >
                Explore Nearby Items
                <span className="ml-3">↗</span>
              </a>

            </div>

            {/* COMMUNITY STATS */}
            <div className="flex flex-wrap gap-10 mt-16 pt-8 border-t border-green-900/10">

              <div>
                <h3 className="text-3xl font-bold text-green-950">
                  100%
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Community spirit
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-green-950">
                  Zero
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Unnecessary waste
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-green-950">
                  One
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Caring neighbourhood
                </p>
              </div>

            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="hero-visual relative mx-auto w-full max-w-[540px]">

            <div className="hero-orbit orbit-one"></div>
            <div className="hero-orbit orbit-two"></div>

            {/* Main glass card */}
            <div className="hero-main-card relative z-10">

              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-green-700 font-bold">
                    The sharing circle
                  </p>
                  <h2 className="text-2xl font-bold text-gray-900 mt-2">
                    Good things,
                    <br />
                    finding good homes.
                  </h2>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-2xl">
                  ♡
                </div>
              </div>

              {/* Item cards */}
              <div className="grid grid-cols-2 gap-4">

                <div className="sharing-item item-one">
                  <div className="item-emoji">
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
  >
    <circle cx="18.5" cy="17.5" r="3.5" />
    <circle cx="5.5" cy="17.5" r="3.5" />
    <circle cx="15" cy="5" r="1" />
    <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
  </svg>
</div>

                  <p className="font-bold text-gray-900 mt-4">
                    A Bicycle
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Ready for a new ride
                  </p>
                  <span className="item-status">
                    Available
                  </span>
                </div>

                <div className="sharing-item item-two mt-10">
                  <div className="item-emoji">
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
  >
    <path d="m16 6 4 14" />
    <path d="M12 6v14" />
    <path d="M8 8v12" />
    <path d="M4 4v16" />
  </svg>
</div>

                  <p className="font-bold text-gray-900 mt-4">
                    Books
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Knowledge to share
                  </p>
                  <span className="item-status">
                    Available
                  </span>
                </div>

                <div className="sharing-item item-three">
                  <div className="item-emoji">
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /><path d="M5 18v2M19 18v2" />
  </svg>
</div>

                  <p className="font-bold text-gray-900 mt-4">
                    A Chair
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    A seat for someone
                  </p>
                  <span className="item-status">
                    Available
                  </span>
                </div>

                <div className="sharing-item item-four mt-10">
                  <div className="item-emoji">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
    <path d="M8 10h8" />
    <path d="M8 18h8" />
    <path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6" />
    <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
  </svg>
</div>

                  <p className="font-bold text-gray-900 mt-4">
                    School Bag
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    A fresh beginning
                  </p>
                  <span className="item-status">
                    Available
                  </span>
                </div>

              </div>

              <div className="mt-8 p-4 rounded-2xl bg-green-950 text-white flex items-center justify-between">
                <div>
                  <p className="text-xs text-green-200">
                    A little kindness goes a long way.
                  </p>
                  <p className="font-semibold mt-1">
                    Share. Care. Repeat.
                  </p>
                </div>
                <span className="text-3xl">✦</span>
              </div>

            </div>

            {/* Floating notification */}
            <div className="floating-note note-one">
              <span className="text-2xl">💚</span>
              <div>
                <p className="font-bold text-sm text-gray-900">
                  Kindness shared!
                </p>
                <p className="text-xs text-gray-500">
                  One more item gets a new home.
                </p>
              </div>
            </div>

            <div className="floating-note note-two">
              <span className="text-2xl">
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
</span>

              <div>
                <p className="font-bold text-sm text-gray-900">
                  Neighbours helping
                </p>
                <p className="text-xs text-gray-500">
                  Small acts. Big impact.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
