import React from 'react';
import { WEBCAM_GROUPS } from '../data/siteData';

function WebcamsPage() {
  return (
    <main className="page-shell">
      <section className="page-hero">
        <a href="#/" className="back-link">← All Beaches</a>
        <p className="hero__eyebrow">Live Views &amp; Official Links</p>
        <h1 className="hero__title">Webcams &amp; Resources</h1>
        <p className="hero__subtitle">
          Verified live beach cameras and official county safety pages across
          Panama City Beach, 30A / South Walton, and Destin.
        </p>
      </section>

      {WEBCAM_GROUPS.map((group) => (
        <section key={group.area} className="resource-section">
          <div className="section-header-row">
            <h2 className="section-heading">{group.area}</h2>
            <span className="section-region">{group.region}</span>
          </div>
          <div className="resource-grid">
            {group.items.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-card"
              >
                <span className="resource-card__tag">{item.tag}</span>
                <h3 className="resource-card__title">{item.title}</h3>
                <p className="resource-card__desc">{item.description}</p>
                <span className="resource-card__cta">Open link ↗</span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}

export default WebcamsPage;
