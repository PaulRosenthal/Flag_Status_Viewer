import React, { useState } from 'react';
import CurrentPanamaCityBeachFlagStatus from '../panama_city_beach_flag_status';
import CurrentDestinFlagStatus from '../destin_flag_status';
import CurrentSouthWaltonFlagStatus from '../south_walton_flag_status';
import FlagColorGuide from '../components/FlagColorGuide';
import AppPromoCard from '../components/AppPromoCard';
import { DESTINATIONS } from '../data/siteData';

function HomePage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <main className="page-shell">
      <section className="hero">
        <p className="hero__eyebrow">Florida’s Emerald Coast</p>
        <h1 className="hero__title">Live Beach Flags &amp; Coastal Guide</h1>
        <p className="hero__subtitle">
          Current Gulf warning flag conditions for Destin, 30A (South Walton),
          and Panama City Beach—plus local guides, safety tips, and webcams.
        </p>
        <button
          type="button"
          className="refresh-button"
          onClick={handleRefresh}
        >
          <span aria-hidden="true">↻</span>
          Refresh Status
        </button>
      </section>

      <section
        className="cards-grid cards-grid--three"
        aria-label="Live beach flag conditions"
      >
        <CurrentDestinFlagStatus refreshKey={refreshKey} />
        <CurrentSouthWaltonFlagStatus refreshKey={refreshKey} />
        <CurrentPanamaCityBeachFlagStatus refreshKey={refreshKey} />
      </section>

      <section className="explore-section" aria-label="Explore destinations">
        <h2 className="section-heading">Explore the Coast</h2>
        <div className="explore-grid">
          {Object.values(DESTINATIONS).map((dest) => (
            <a key={dest.id} href={dest.route} className="explore-card">
              <span className="explore-card__region">{dest.region}</span>
              <h3 className="explore-card__title">{dest.name}</h3>
              <p className="explore-card__desc">{dest.tagline}</p>
              <span className="explore-card__cta">Explore guide →</span>
            </a>
          ))}
          <a href="#/webcams" className="explore-card explore-card--accent">
            <span className="explore-card__region">Live Views &amp; Links</span>
            <h3 className="explore-card__title">Webcams &amp; Resources</h3>
            <p className="explore-card__desc">
              Jump straight to live pier cams, surf cams, and official county
              beach safety guides.
            </p>
            <span className="explore-card__cta">View webcams →</span>
          </a>
        </div>
      </section>

      <FlagColorGuide />
      <AppPromoCard />
    </main>
  );
}

export default HomePage;
