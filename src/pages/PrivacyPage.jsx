import React from 'react';

function PrivacyPage() {
  return (
    <main className="page-shell page-shell--narrow">
      <section className="page-hero">
        <a href="#/" className="back-link">← Home</a>
        <p className="hero__eyebrow">Legal</p>
        <h1 className="hero__title">Privacy Policy</h1>
        <p className="hero__subtitle">Last updated: December 25, 2026</p>
      </section>

      <article className="prose-card">
        <h2>Overview</h2>
        <p>
          Florida’s Emerald Coast is a static informational website hosted on
          GitHub Pages. We do not require user accounts, collect names, or ask
          you to submit personal information to view beach flag statuses or
          guides.
        </p>

        <h2>Hosting &amp; Server Logs</h2>
        <p>
          Because this site is hosted on GitHub Pages, GitHub may collect
          standard technical server logs (such as IP address and browser user
          agent) for security and reliability. See GitHub’s privacy statement
          for details on how GitHub handles visitor data.
        </p>

        <h2>Third-Party Content &amp; Links</h2>
        <p>
          Flag status text is fetched directly in your browser from public
          GitHub files. This site also links to external county beach safety
          pages, webcams, and the Apple App Store. External websites operate
          under their own privacy policies and terms.
        </p>

        <h2>Advertising &amp; Cookies</h2>
        <p>
          This site does not currently serve third-party behavioral ads or set
          tracking cookies. If display advertising (such as Google AdSense) is
          introduced in the future, this Privacy Policy will be updated before
          those scripts are enabled to explain cookie usage and opt-out
          choices.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          We may update this policy as new features or resources are added to
          the site. Any changes will be posted on this page with an updated
          revision date.
        </p>
      </article>
    </main>
  );
}

export default PrivacyPage;
