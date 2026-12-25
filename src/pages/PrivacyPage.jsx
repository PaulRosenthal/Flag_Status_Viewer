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
          GitHub Pages. We do not require user accounts to view beach flag
          statuses, destination guides, or webcam links.
        </p>

        <h2>Hosting &amp; Server Logs</h2>
        <p>
          Because this site is hosted on GitHub Pages, GitHub may collect
          standard technical server logs (such as IP address and browser user
          agent) for security and reliability. See GitHub’s privacy statement
          for details on how GitHub handles visitor data.
        </p>

        <h2>Monitoring, Analytics &amp; Cookies</h2>
        <p>
          This site uses <strong>New Relic Browser Monitoring</strong> to
          measure page load performance, track JavaScript errors, and maintain
          site reliability. New Relic sets cookies to associate performance
          metrics with a browser session.
        </p>
        <p>
          <strong>Session Replay</strong> is enabled in New Relic to help
          diagnose rendering and usability issues (sampling 10% of normal
          sessions and 100% of sessions that encounter an error). Visible page
          text and all form inputs are masked before capture so personal text
          and submitted values are not recorded in replays.
        </p>

        <h2>Contact Form</h2>
        <p>
          If you submit a message through the embedded form on the{' '}
          <a href="#/contact" className="text-link">Contact</a> page, your
          submission is processed by <strong>Jotform</strong> under Jotform’s
          privacy policy and delivered to the site maintainer so we can respond.
        </p>

        <h2>Third-Party Content &amp; Links</h2>
        <p>
          Flag status text is fetched directly in your browser from public
          GitHub files. This site also links to external county beach safety
          pages, webcams, and the Apple App Store. External websites operate
          under their own privacy policies and terms.
        </p>

        <h2>Advertising</h2>
        <p>
          This site does not currently serve third-party behavioral ads. If
          display advertising (such as Google AdSense) is introduced in the
          future, this Privacy Policy will be updated before those scripts are
          enabled to explain advertising cookies and opt-out choices.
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
