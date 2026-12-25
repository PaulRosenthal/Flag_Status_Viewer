import React, { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Flags', route: '#/' },
  { label: 'Destin', route: '#/destin' },
  { label: '30A', route: '#/30a' },
  { label: 'PCB', route: '#/panama-city-beach' },
  { label: 'Webcams', route: '#/webcams' },
  { label: 'About', route: '#/about' },
  { label: 'Contact', route: '#/contact' },
];

function Navbar({ currentRoute, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (route) => {
    setMenuOpen(false);
    if (onNavigate) onNavigate(route);
  };

  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <a
          className="site-nav__brand"
          href="#/"
          onClick={() => handleLinkClick('#/')}
        >
          <img
            src={`${import.meta.env.BASE_URL}logo192.png`}
            alt=""
            className="site-nav__logo"
          />
          <span className="site-nav__brand-text">
            Florida’s Emerald Coast
          </span>
        </a>

        <button
          type="button"
          className="site-nav__toggle"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="site-nav__toggle-bar" />
          <span className="site-nav__toggle-bar" />
          <span className="site-nav__toggle-bar" />
        </button>

        <nav
          className={`site-nav__links${menuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                className={`site-nav__link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleLinkClick(item.route)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
