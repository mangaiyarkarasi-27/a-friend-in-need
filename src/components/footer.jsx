
function Footer() {
  return (
    <footer className="main-footer">

      {/* Decorative background */}
      <div className="footer-glow"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">

        {/* Main footer */}
        <div className="footer-main-grid">

          {/* Brand */}
          <div className="footer-brand">

            <div className="flex items-center gap-3">

              <div className="footer-logo">
                FN
              </div>

              <div>
                <h3>A Friend in Need</h3>
                <p>Share More. Waste Less.</p>
              </div>

            </div>

            <p className="footer-brand-description">
              What you no longer need could be exactly what
              someone nearby is looking for. Let's build a
              kinder community, one shared item at a time.
            </p>

            <div className="footer-socials">

              <a href="#home" aria-label="Home">⌂</a>
              <a href="#about" aria-label="About us">♡</a>
              <a href="#browse" aria-label="Browse items">↗</a>

            </div>

          </div>

          {/* Navigation */}
          <div className="footer-links">

            <h4>Explore</h4>

            <a href="#home">Home</a>
            <a href="#browse">Browse Items</a>
            <a href="#about">About Us</a>
            <a href="#how-it-works">How It Works</a>

          </div>

          {/* Community */}
          <div className="footer-links">

            <h4>Community</h4>

            <a href="#post-item">Share an Item</a>
            <a href="#browse">Find Useful Items</a>
            <a href="#about">Our Mission</a>

          </div>

          {/* Message */}
          <div className="footer-message">

            <span className="footer-message-icon">
              💚
            </span>

            <h4>
              Your extra
              <br />
              can be someone's
              <br />
              everything.
            </h4>

            <a href="#post-item" className="footer-share-btn">
              Share Something Today
              <span>→</span>
            </a>

          </div>

        </div>

        {/* Bottom footer */}
        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} A Friend in Need.
            Made with 💚 for the community.
          </p>

          <a href="#home">
            Back to top ↑
          </a>

        </div>

      </div>

    </footer>
  )
}

export default Footer
