
const categories = [
  {
    id: 1,
    name: 'Books & Education',
    description: 'Pass on knowledge and learning materials.',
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
  >
    <path d="m16 6 4 14" />
    <path d="M12 6v14" />
    <path d="M8 8v12" />
    <path d="M4 4v16" />
  </svg>
),

    count: 'Learning never ends',
    color: 'from-emerald-100 to-green-50',
    accent: 'bg-emerald-500',
  },
  {
    id: 2,
    name: 'Furniture',
    description: 'Give your unused furniture a new home.',
    icon: (
  <svg
    xmlns="http://w3.org"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#22c55e"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
    <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" />
    <path d="M5 18v2M19 18v2" />
  </svg>
),

    count: 'Make room for kindness',
    color: 'from-orange-100 to-amber-50',
    accent: 'bg-orange-500',
  },
  {
    id: 3,
    name: 'Electronics',
    description: 'Share gadgets that still have life in them.',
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
  >
    <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" />
  </svg>
),

    count: 'Technology for everyone',
    color: 'from-blue-100 to-cyan-50',
    accent: 'bg-blue-500',
  },
  {
    id: 4,
    name: 'Clothing',
    description: 'Let wearable clothes find someone who needs them.',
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
  >
    <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
  </svg>
),

    count: 'Wear kindness',
    color: 'from-purple-100 to-violet-50',
    accent: 'bg-purple-500',
  },
  {
    id: 5,
    name: 'Sports & Fitness',
    description: 'Help someone discover the joy of movement.',
    icon: (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><polygon points="12 7.5 16.3 10.6 14.6 15.6 9.4 15.6 7.7 10.6" /><path d="M12 7.5V2M16.3 10.6l5.2-1.7M14.6 15.6l3.3 4.5M9.4 15.6l-3.3 4.5M7.7 10.6L2.5 8.9" />
  </svg>
),

    count: 'Pass on the energy',
    color: 'from-lime-100 to-green-50',
    accent: 'bg-lime-600',
  },
  {
    id: 6,
    name: 'Household Items',
    description: 'Everyday essentials deserve another chance.',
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
  >
    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
    <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
),

    count: 'Little things matter',
    color: 'from-rose-100 to-pink-50',
    accent: 'bg-rose-500',
  },
]

function CategorySection() {
  return (
    <section id="categories" className="relative py-28 bg-[#fafbf7] overflow-hidden">

      {/* Decorative background */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-green-100/50 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 -left-32 w-80 h-80 bg-emerald-100/40 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        {/* Section heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-800 text-xs font-bold uppercase tracking-widest mb-6">
              <span>✦</span>
              Explore the possibilities
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-950 leading-tight">
              Something for
              <br />
              <span className="text-green-800 font-serif italic">
                everyone.
              </span>
            </h2>

            <p className="mt-5 text-gray-500 text-lg leading-8 max-w-xl">
              From everyday essentials to things that make life
              easier, discover what your neighbourhood has to share.
            </p>

          </div>

          <a
            href="#browse"
            className="inline-flex items-center gap-3 text-green-800 font-bold border-b-2 border-green-700 pb-2 hover:gap-5 transition-all"
          >
            Explore all items
            <span>↗</span>
          </a>

        </div>

        {/* Category grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {categories.map((category, index) => (

            <a
              href="#browse"
              key={category.id}
              className={`category-card group relative overflow-hidden rounded-[28px] bg-gradient-to-br ${category.color} border border-white p-7 min-h-[290px] flex flex-col justify-between`}
              style={{ animationDelay: `${index * 100}ms` }}
            >

              {/* Decorative circle */}
              <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-white/40 transition-transform duration-700 group-hover:scale-150"></div>

              <div className="relative z-10 flex items-start justify-between">

                <div className="category-icon w-20 h-20 rounded-3xl bg-white/80 backdrop-blur-sm flex items-center justify-center text-4xl shadow-sm">
                  {category.icon}
                </div>

                <div className="w-11 h-11 rounded-full bg-white/70 flex items-center justify-center text-xl text-gray-700 group-hover:bg-green-800 group-hover:text-white transition-all duration-300 group-hover:rotate-45">
                  ↗
                </div>

              </div>

              <div className="relative z-10 mt-10">

                <div className={`w-8 h-1 ${category.accent} rounded-full mb-4`}></div>

                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-green-900 transition-colors">
                  {category.name}
                </h3>

                <p className="text-gray-600 text-sm leading-6 mt-3 max-w-xs">
                  {category.description}
                </p>

                <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mt-5">
                  {category.count}
                </p>

              </div>

            </a>

          ))}

        </div>

        {/* Bottom message */}
        <div className="mt-16 rounded-[30px] bg-green-950 p-8 md:p-12 text-white relative overflow-hidden">

          <div className="absolute -right-20 -top-32 w-80 h-80 rounded-full border border-white/10"></div>
          <div className="absolute -right-10 -top-20 w-60 h-60 rounded-full border border-white/10"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">

            <div>
              <p className="text-green-300 uppercase text-xs tracking-[0.2em] font-bold">
                Have something to share?
              </p>

              <h3 className="text-3xl md:text-4xl font-bold mt-4">
                Your unused item
                <br />
                could mean the world.
              </h3>
            </div>

            <a
              href="#post-item"
              className="shrink-0 bg-white text-green-950 px-8 py-4 rounded-full font-bold hover:bg-green-100 hover:-translate-y-1 transition-all"
            >
              Give it a new home →
            </a>

          </div>

        </div>

      </div>
    </section>
  )
}

export default CategorySection
