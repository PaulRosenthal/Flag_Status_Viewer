import React from 'react';
import { REPO_URL } from '../data/siteData';

function ContactPage() {
  return (
    <main className="page-shell page-shell--narrow">
      <section className="page-hero">
        <a href="#/" className="back-link">← Home</a>
        <p className="hero__eyebrow">Get in Touch</p>
        <h1 className="hero__title">Contact</h1>
        <p className="hero__subtitle">
          Spot a broken webcam link, outdated local resource, or a flag status
          issue? Let us know.
        </p>
      </section>

      <article className="prose-card">
        <h2>Feedback &amp; Issue Reports</h2>
        <p>
          The fastest way to report a bug, suggest a webcam link, or share a
          correction for Destin, 30A, or Panama City Beach is through GitHub
          Issues:
        </p>
        <p>
          <a
            href={`${REPO_URL}/issues`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Open an issue on GitHub ↗
          </a>
        </p>

        <h2>Emergencies &amp; Official Beach Safety</h2>
        <p>
          For water emergencies, always call <strong>911</strong>. This site
          does not dispatch lifeguards or monitor emergency reports.
        </p>
      </article>
    </main>
  );
}

export default ContactPage;
