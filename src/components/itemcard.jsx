
import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'

function ItemCard({ item, onRequest }) {
  const [showDetails, setShowDetails] = useState(false)
  const [showContact, setShowContact] = useState(false)

  const handleInterest = () => {
    setShowDetails(true)
    setShowContact(false)
  }

  // Lock background scrolling while modal is open
  useEffect(() => {
    if (!showDetails) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setShowDetails(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleEscape)
    }
  }, [showDetails])

  return (
    <>
      <article className="item-card group">

        <div className={`item-card-visual item-${item.color || 'green'}`}>
          <span className="item-visual-decoration"></span>

          <span className="item-category-label">
            {item.category}
          </span>

          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              className="item-photo"
            />
          ) : (
            <span className="item-large-emoji">
              {item.emoji || '📦'}
            </span>
          )}

          <span className="item-available-badge">
            <span className="available-dot"></span>
            {item.status || 'Available'}
          </span>
        </div>

        <div className="p-6">

          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-800 transition-colors">
                {item.name}
              </h3>

              <p className="text-xs text-gray-500 mt-2">
                {item.condition}
              </p>
            </div>

            <span className="text-2xl text-green-700">↗</span>
          </div>

          <p className="text-sm leading-6 text-gray-500 mt-4 min-h-[48px]">
            {item.description}
          </p>

          <div className="flex items-center justify-between mt-5 pt-5 border-t border-gray-100">
            <div>
              <p className="text-xs text-gray-400">Shared by</p>

              <p className="font-semibold text-sm text-gray-800 mt-1">
                {item.owner || 'Community member'}
              </p>
            </div>

            <div className="text-right">
              <p className="text-xs text-gray-400">Location</p>

              <p className="font-semibold text-xs text-gray-700 mt-1">
                {item.distance || item.location || 'Not specified'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleInterest}
            className="item-request-btn w-full mt-6"
          >
            I'm Interested
            <span>→</span>
          </button>

        </div>
      </article>

      {/* MODAL RENDERED OUTSIDE ITEM CARD USING PORTAL */}
      {showDetails && createPortal(

        <div
          className="item-modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowDetails(false)
            }
          }}
        >

          <div
            className="item-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="item-modal-title"
          >

            <button
              type="button"
              className="item-modal-close"
              onClick={() => setShowDetails(false)}
              aria-label="Close item details"
            >
              ✕
            </button>

            {/* ITEM IMAGE */}
            <div className="item-modal-image">

              {item.image ? (
                <img src={item.image} alt={item.name} />
              ) : (
                <span>{item.emoji || '📦'}</span>
              )}

              <span className="item-modal-status">
                <span className="available-dot"></span>
                {item.status || 'Available'}
              </span>

            </div>

            {/* ITEM INFORMATION */}
            <div className="item-modal-content">

              <div className="flex flex-wrap gap-2 mb-4">

                <span className="item-modal-tag">
                  {item.category}
                </span>

                <span className="item-modal-tag">
                  {item.condition}
                </span>

              </div>

              <h2
                id="item-modal-title"
                className="text-3xl font-bold text-gray-950"
              >
                {item.name}
              </h2>

              <p className="text-gray-500 leading-7 mt-4">
                {item.description}
              </p>

              {/* ITEM DETAILS */}
              <div className="item-modal-details">

                <div className="item-modal-detail">
                  <span>👤</span>

                  <div>
                    <p>Shared by</p>
                    <strong>
                      {item.owner || 'Community member'}
                    </strong>
                  </div>
                </div>

                <div className="item-modal-detail">
                  <span>📍</span>

                  <div>
                    <p>Neighbourhood</p>
                    <strong>
                      {item.location || item.distance || 'Not specified'}
                    </strong>
                  </div>
                </div>

                <div className="item-modal-detail">
                  <span>✨</span>

                  <div>
                    <p>Condition</p>
                    <strong>
                      {item.condition || 'Not specified'}
                    </strong>
                  </div>
                </div>

              </div>

              {/* CONTACT OWNER */}
              {!showContact ? (

                <button
                  type="button"
                  className="item-modal-contact-btn"
                  onClick={() => setShowContact(true)}
                >
                  Contact Owner
                  <span>→</span>
                </button>

              ) : (

                <div className="item-contact-reveal">

                  <p className="text-xs font-bold uppercase tracking-widest text-green-800">
                    Owner's contact information
                  </p>

                  <p className="text-lg font-bold text-gray-900 mt-3">
                    {item.owner || 'Community member'}
                  </p>

                  {item.phone ? (
                    <>
                      <p className="text-gray-600 mt-2">
                        {item.phone}
                      </p>

                      <a
                        href={`tel:${item.phone.replace(/[^\d+]/g, '')}`}
                        className="item-modal-call-btn"
                      >
                        <span>☎</span>
                        Call Owner
                      </a>
                    </>
                  ) : (
                    <p className="text-sm text-gray-500 mt-2">
                      No contact number is available for this listing.
                    </p>
                  )}

                </div>

              )}

              <p className="text-xs text-gray-400 text-center mt-5">
                A little kindness can go a long way. 💚
              </p>

            </div>

          </div>

        </div>,

        document.body
      )}

    </>
  )
}

export default ItemCard
