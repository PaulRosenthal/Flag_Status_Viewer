import React from 'react';
import AppPromoCard from '../components/AppPromoCard';

function AboutPage() {
  return (
    <main className="page-shell page-shell--narrow">
      <section className="page-hero">
        <a href="#/" className="back-link">← Home</a>
        <p className="hero__eyebrow">About This Site</p>
        <h1 className="hero__title">About Florida’s Emerald Coast</h1>
      </section>

      <article className="prose-card">
        <p>
          <strong>Florida’s Emerald Coast</strong> brings together live beach
          warning flag statuses, safety reminders, local guides, and webcam
          links for <strong>Destin</strong>, <strong>30A (South Walton)</strong>,
          and <strong>Panama City Beach</strong> in one fast, mobile-friendly
          place.
        </p>

        <h2>How Flag Status Updates Work</h2>
        <p>
          Each destination card fetches its current text feed directly from
          the automated <strong>NW Florida Beach Flags</strong> data repository,
          parses the active flag color(s)—including dual-flag advisories when
          purple marine-life flags are flying—and displays matching warning
          badges and imagery.
        </p>

        <h2>Safety Disclaimer</h2>
        <p>
          Beach and surf conditions on the Gulf Coast can change rapidly. While
          this site aims to keep statuses current, it is an informational
          convenience and is not an official government alert service. Always
          obey the physical warning flags posted at your beach access and
          follow instructions from local lifeguards and law enforcement.
        </p>
      </article>

      <AppPromoCard />
    </main>
  );
}

export default AboutPage;
