import React from 'react';
import { FLAG_GUIDE_ITEMS } from '../data/siteData';

function FlagColorGuide() {
  return (
    <section className="legend-section" aria-label="Beach flag color guide">
      <h2 className="legend-title">Flag Color Guide</h2>
      <div className="legend-grid">
        {FLAG_GUIDE_ITEMS.map((item) => (
          <div key={item.tone} className="legend-item">
            <span
              className={`legend-dot legend-dot--${item.tone}`}
              aria-hidden="true"
            />
            <div>
              <div className="legend-label">{item.name}</div>
              <div className="legend-desc">{item.description}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FlagColorGuide;
