import React from 'react';
import { APP_STORE_BADGE_URL, APP_STORE_URL } from '../data/siteData';

function AppPromoCard() {
  return (
    <aside className="promo-card" aria-label="Support this project">
      <h2 className="promo-card__title">Get Flags on Your iPhone</h2>
      <p className="promo-card__text">
        Download <strong>NW Florida Beach Flags</strong> for iOS to check Destin,
        30A (South Walton), and Panama City Beach flags—complete with Home
        Screen widgets.
      </p>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="app-store-link"
      >
        <img
          src={APP_STORE_BADGE_URL}
          alt="Download on the App Store"
          className="app-store-badge"
        />
      </a>
    </aside>
  );
}

export default AppPromoCard;
