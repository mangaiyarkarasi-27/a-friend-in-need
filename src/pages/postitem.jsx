
import { useState } from 'react'

const initialForm = {
  name: '',
  category: '',
  description: '',
  condition: '',
  location: '',
  owner: '',
  phone: '',
}

function PostItem() {
  const [form, setForm] = useState(initialForm)
  const [image, setImage] = useState('')
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleImage = (e) => {
    const file = e.target.files[0]

    if (!file) return

    if (file.size > 1024 * 1024) {
      setError('Please choose an image smaller than 1 MB.')
      e.target.value = ''
      return
    }

    if (!file.type.startsWith('image/')) {
      setError('Please choose a valid image file.')
      return
    }

    const reader = new FileReader()

    reader.onloadend = () => {
      setImage(reader.result)
      setError('')
    }

    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (form.phone.trim().length < 10) {
      setError('Please enter a valid contact number.')
      return
    }

    const newItem = {
      ...form,
      id: Date.now(),
      image,
      status: 'Available',
      createdAt: new Date().toISOString(),
    }

    try {
      const existingItems = JSON.parse(
        localStorage.getItem('friendInNeedListings') || '[]'
      )

      localStorage.setItem(
        'friendInNeedListings',
        JSON.stringify([...existingItems, newItem])
      )
      window.dispatchEvent(new Event('listingsUpdated'))
      setSuccess(true)
      setForm(initialForm)
      setImage('')
    } catch {
      setError('Unable to save this listing. Please try a smaller image.')
    }
  }

  return (
    <section
      id="post-item"
      className="post-section relative overflow-hidden py-28"
    >

      <div className="post-glow post-glow-one"></div>
      <div className="post-glow post-glow-two"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-5 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
            ✦ Give something a second life
          </span>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-950 mt-7 leading-tight">
            Your little extra
            <br />
            could mean
            <span className="font-serif italic text-green-800">
              {" "}everything.
            </span>
          </h2>

          <p className="text-gray-500 text-lg leading-8 mt-6">
            Have something useful you no longer need?
            Share it with someone in your neighbourhood.
          </p>

        </div>

        {/* Form layout */}
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">

          {/* Left information panel */}
          <div className="post-info-panel">

            <div className="relative z-10">

              <span className="text-5xl">💚</span>

              <h3 className="text-3xl font-bold mt-7 leading-snug">
                One item.
                <br />
                One new beginning.
              </h3>

              <p className="text-green-100/75 leading-7 mt-5">
                What is gathering dust in your home might
                be exactly what someone nearby is looking for.
              </p>

              <div className="mt-12 space-y-7">

                <div className="flex gap-4 items-center">
                  <span className="post-info-icon">01</span>
                  <div>
                    <p className="font-bold">List your item</p>
                    <p className="text-sm text-green-100/70 mt-1">
                      Tell us what you're sharing.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <span className="post-info-icon">02</span>
                  <div>
                    <p className="font-bold">Add the details</p>
                    <p className="text-sm text-green-100/70 mt-1">
                      Describe its condition and location.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <span className="post-info-icon">03</span>
                  <div>
                    <p className="font-bold">Spread kindness</p>
                    <p className="text-sm text-green-100/70 mt-1">
                      Help your neighbour find what they need.
                    </p>
                  </div>
                </div>

              </div>

            </div>

            <div className="post-decoration-circle"></div>

          </div>

          {/* Right form */}
          <div className="post-form-card">

            {success ? (

              <div className="post-success">

                <div className="post-success-icon">
                  ✓
                </div>

                <h3 className="text-3xl font-bold text-gray-900 mt-7">
                  You're amazing!
                </h3>

                <p className="text-gray-500 mt-4 leading-7">
                  Your item has been saved in this browser's
                  local demo listings. Thank you for sharing!
                </p>

                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="hero-primary-btn mt-8"
                >
                  Share another item →
                </button>

              </div>

            ) : (

              <form onSubmit={handleSubmit}>

                <div className="mb-9">
                  <p className="text-xs uppercase tracking-[0.2em] font-bold text-green-700">
                    Listing details
                  </p>

                  <h3 className="text-2xl font-bold text-gray-900 mt-3">
                    Tell us about your item
                  </h3>

                  <p className="text-sm text-gray-500 mt-2">
                    Fill in the details below to create your listing.
                  </p>
                </div>

                {/* Image upload */}
                <label className="block mb-8">

                  <span className="form-label">
                    Item photograph
                  </span>

                  <div className="post-upload-area">

                    {image ? (
                      <img
                        src={image}
                        alt="Selected item preview"
                        className="post-image-preview"
                      />
                    ) : (
                      <>
                        <span className="text-4xl">
  <svg
    xmlns="http://w3.org"
    width="36"
    height="36"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
    <circle cx="12" cy="13" r="3" />
  </svg>
</span>

                        <p className="font-bold text-gray-700 mt-3">
                          Upload an item photograph
                        </p>
                        <p className="text-xs text-gray-400 mt-2">
                          JPG, PNG or WebP · Maximum 1 MB
                        </p>
                      </>
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImage}
                      className="sr-only"
                    />

                  </div>
                </label>

                {/* Item name */}
                <div className="mb-6">
                  <label className="form-label" htmlFor="item-name">
                    Item name *
                  </label>

                  <input
                    id="item-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Mountain Bicycle"
                    className="form-input"
                    required
                  />
                </div>

                {/* Category and condition */}
                <div className="grid sm:grid-cols-2 gap-5 mb-6">

                  <div>
                    <label className="form-label" htmlFor="item-category">
                      Category *
                    </label>

                    <select
                      id="item-category"
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="form-input"
                      required
                    >
                      <option value="">Choose category</option>
                      <option>Vehicles</option>
                      <option>Books & Education</option>
                      <option>Furniture</option>
                      <option>Electronics</option>
                      <option>Clothing</option>
                      <option>Sports & Fitness</option>
                      <option>Household Items</option>
                    </select>
                  </div>

                  <div>
                    <label className="form-label" htmlFor="item-condition">
                      Condition *
                    </label>

                    <select
                      id="item-condition"
                      name="condition"
                      value={form.condition}
                      onChange={handleChange}
                      className="form-input"
                      required
                    >
                      <option value="">Select condition</option>
                      <option>Brand new</option>
                      <option>Like new</option>
                      <option>Good condition</option>
                      <option>Gently used</option>
                    </select>
                  </div>

                </div>

                {/* Description */}
                <div className="mb-6">
                  <label className="form-label" htmlFor="item-description">
                    Description *
                  </label>

                  <textarea
                    id="item-description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe your item, its features and anything the next person should know..."
                    className="form-input form-textarea"
                    rows="4"
                    required
                  />
                </div>

                {/* Location */}
                <div className="mb-6">
                  <label className="form-label" htmlFor="item-location">
                    Neighbourhood *
                  </label>

                  <input
                    id="item-location"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="e.g. Green Park"
                    className="form-input"
                    required
                  />
                </div>

                <div className="post-form-divider"></div>

                <div className="mb-6">
                  <p className="text-xs uppercase tracking-[0.2em] font-bold text-green-700 mb-6">
                    Your information
                  </p>

                  <label className="form-label" htmlFor="owner-name">
                    Your name *
                  </label>

                  <input
                    id="owner-name"
                    name="owner"
                    value={form.owner}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="form-input"
                    required
                  />
                </div>

                <div className="mb-7">
                  <label className="form-label" htmlFor="owner-phone">
                    Contact number *
                  </label>

                  <input
                    id="owner-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter your contact number"
                    className="form-input"
                    required
                  />

                  <p className="text-xs text-gray-400 mt-2">
                    Demo only: your contact details stay in this browser.
                    Don't use real personal information in a public demo.
                  </p>
                </div>

                {error && (
                  <p role="alert" className="post-error">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="post-submit-btn"
                >
                  Publish My Item
                  <span>→</span>
                </button>

                <p className="text-center text-xs text-gray-400 mt-5">
                  A little kindness can go a long way. 💚
                </p>

              </form>

            )}

          </div>

        </div>
      </div>
    </section>
  )
}

export default PostItem
