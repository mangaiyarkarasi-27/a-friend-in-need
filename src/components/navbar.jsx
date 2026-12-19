
import { useState, useEffect, useRef } from 'react';

function Navbar({ theme = 'light', toggleTheme = () => {} }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const lastScrollY = useRef(0);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Browse Items', href: '#browse' },
    { name: 'About Us', href: '#about' },
    { name: 'How It Works', href: '#how-it-works' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 20);

      if (currentScrollY < 80) {
        setVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (currentScrollY > lastScrollY.current + 5) {
        setVisible(true);
        setMenuOpen(false);
      } else if (currentScrollY < lastScrollY.current - 5) {
        setVisible(false);
        setMenuOpen(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const ThemeButton = ({ mobile = false }) => (
    <button
      type="button"
      className={`navbar-theme-toggle ${
        mobile ? 'navbar-theme-mobile' : ''
      }`}
      onClick={() => {
        toggleTheme();
        closeMenu();
      }}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <span>{theme === 'light' ? '🌙' : '☀️'}</span>
      {mobile && (
        <span>
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </span>
      )}
    </button>
  );

  return (
    <nav
      className={`premium-navbar ${
        visible ? 'navbar-visible' : 'navbar-hidden'
      } ${scrolled ? 'navbar-scrolled' : 'navbar-top'}`}
    >
      <div className="navbar-container">

        {/* BRAND */}
        <a href="#home" className="navbar-brand" onClick={closeMenu}>
          <div className="navbar-logo">FN</div>

          <div className="navbar-brand-text">
            <h1>A Friend in Need</h1>
            <p>Share More. Waste Less.</p>
          </div>
        </a>

        {/* DESKTOP LINKS */}
        <div className="navbar-desktop-links">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="navbar-link"
            >
              {link.name}
              <span className="navbar-link-line"></span>
            </a>
          ))}
        </div>

        {/* DESKTOP ACTIONS */}
        <div className="navbar-actions">
          <ThemeButton />

          <a href="#post-item" className="navbar-share-btn">
            <span>+</span>
            Share an Item
            <span className="navbar-btn-arrow">↗</span>
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          className={`navbar-menu-button ${
            menuOpen ? 'menu-active' : ''
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* MOBILE MENU */}
        <div
          id="mobile-navigation"
          className={`mobile-navbar ${
            menuOpen ? 'mobile-navbar-open' : ''
          }`}
          aria-hidden={!menuOpen}
          inert={!menuOpen}
        >
          <div className="mobile-navbar-inner">

            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                style={{ '--menu-index': index }}
                className="mobile-navbar-link"
              >
                <span>{link.name}</span>
                <span>↗</span>
              </a>
            ))}

            <ThemeButton mobile />

            <a
              href="#post-item"
              onClick={closeMenu}
              className="mobile-share-btn"
            >
              + Share an Item
            </a>

            <p className="mobile-navbar-caption">
              SMALL ACTS. BIGGER COMMUNITIES. 💚
            </p>

          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
