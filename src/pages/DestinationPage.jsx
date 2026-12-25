import React, { useState } from 'react';
import CurrentPanamaCityBeachFlagStatus from '../panama_city_beach_flag_status';
import CurrentDestinFlagStatus from '../destin_flag_status';
import CurrentSouthWaltonFlagStatus from '../south_walton_flag_status';
import FlagColorGuide from '../components/FlagColorGuide';
import AppPromoCard from '../components/AppPromoCard';
import { DESTINATIONS } from '../data/siteData';

const STATUS_COMPONENT_MAP = {
  destin: CurrentDestinFlagStatus,
  '30a': CurrentSouthWaltonFlagStatus,
  'panama-city-beach': CurrentPanamaCityBeachFlagStatus,
};

function DestinationPage({ destinationId }) {
  const [refreshKey, setRefreshKey] = useState(0);
  const destination = DESTINATIONS[destinationId];
  const StatusCard = STATUS_COMPONENT_MAP[destinationId];

  if (!destination) {
    return null;
  }

  return (
    <main className="page-shell">
      <section className="page-hero">
        <a href="#/" className="back-link">← All Beaches</a>
        <p className="hero__eyebrow">{destination.region}</p>
        <h1 className="hero__title">{destination.name}</h1>
        <p className="hero__subtitle">{destination.summary}</p>
        <button
          type="button"
          className="refresh-button"
          onClick={() => setRefreshKey((prev) => prev + 1)}
        >
          <span aria-hidden="true">↻</span>
          Refresh Flag Status
        </button>
      </section>

      {StatusCard && (
        <section
          className="single-card-wrap"
          aria-label={`Current flag status for ${destination.name}`}
        >
          <StatusCard refreshKey={refreshKey} />
        </section>
      )}

      <section className="info-grid">
        <article className="info-panel">
          <h2 className="info-panel__title">Area Highlights</h2>
          <ul className="info-list">
            {destination.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="info-panel">
          <h2 className="info-panel__title">Beach Safety &amp; Local Rules</h2>
          <ul className="info-list">
            {destination.safetyTips.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="resource-section">
        <h2 className="section-heading">Webcams &amp; Official Resources</h2>
        <div className="resource-grid">
          {destination.resources.map((res) => (
            <a
              key={res.url}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="resource-card"
            >
              <span className="resource-card__tag">{res.type}</span>
              <h3 className="resource-card__title">{res.title}</h3>
              <p className="resource-card__desc">{res.description}</p>
              <span className="resource-card__cta">Visit site ↗</span>
            </a>
          ))}
        </div>
      </section>

      <FlagColorGuide />
      <AppPromoCard />
    </main>
  );
}

export default DestinationPage;
