
import { useEffect, useState } from 'react'
import items from '../data/items'
import ItemCard from '../components/itemcard'

function getSavedItems() {
  try {
    return JSON.parse(
      localStorage.getItem('friendInNeedListings') || '[]'
    )
  } catch {
    return []
  }
}

function BrowseItems() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [userItems, setUserItems] = useState(getSavedItems)

  useEffect(() => {
    const updateListings = () => {
      setUserItems(getSavedItems())
    }

    window.addEventListener('listingsUpdated', updateListings)
    window.addEventListener('storage', updateListings)

    return () => {
      window.removeEventListener('listingsUpdated', updateListings)
      window.removeEventListener('storage', updateListings)
    }
  }, [])

  const allItems = [...userItems, ...items]

  const categories = [
    'All',
    'Vehicles',
    'Books & Education',
    'Furniture',
    'Electronics',
    'Clothing',
    'Sports & Fitness',
    'Household Items',
  ]

  const filteredItems = allItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      (item.location || '').toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      activeCategory === 'All' ||
      item.category === activeCategory

    return matchesSearch && matchesCategory
  })

  const handleRequest = (item) => {
    alert(
      `You are interested in ${item.name}! We will build the request feature next.`
    )
  }

  return (
    <section
      id="browse"
      className="relative py-28 bg-white overflow-hidden"
    >

      <div className="absolute top-20 -left-40 w-96 h-96 bg-green-100/50 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-emerald-100/40 blur-3xl rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        <div className="text-center max-w-2xl mx-auto mb-14">

          <span className="inline-flex items-center gap-2 bg-green-100 text-green-800 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest">
            ✦ Discover & Share
          </span>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-950 mt-7 leading-tight">
            Good things are
            <br />
            <span className="font-serif italic text-green-800">
              closer than you think.
            </span>
          </h2>

          <p className="text-gray-500 text-lg mt-6 leading-8">
            Explore useful things shared by people around your
            neighbourhood. What you need might already be nearby.
          </p>

        </div>

        <div className="browse-search-wrapper max-w-3xl mx-auto mb-10">

          <span className="text-2xl text-green-800">⌕</span>

          <input
            type="text"
            placeholder="Search bicycles, books, furniture..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="browse-search-input"
          />

          <span className="hidden sm:block text-xs text-gray-400">
            Search items
          </span>

        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`filter-chip ${
                activeCategory === category
                  ? 'filter-chip-active'
                  : ''
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        <div className="flex items-center justify-between mb-7">

          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              Available near you
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              {filteredItems.length} items available
            </p>
          </div>

          <span className="hidden sm:inline-flex text-sm text-green-800 font-semibold">
            Community shared ✦
          </span>

        </div>

        {filteredItems.length > 0 ? (

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {filteredItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onRequest={handleRequest}
              />
            ))}

          </div>

        ) : (

          <div className="empty-results">
            <span className="text-6xl">🔍</span>

            <h3 className="text-2xl font-bold text-gray-900 mt-5">
              No items found
            </h3>

            <p className="text-gray-500 mt-3">
              Try another search or select a different category.
            </p>

            <button
              onClick={() => {
                setSearch('')
                setActiveCategory('All')
              }}
              className="hero-primary-btn mt-7"
            >
              Clear filters
            </button>
          </div>

        )}

      </div>
    </section>
  )
}

export default BrowseItems
