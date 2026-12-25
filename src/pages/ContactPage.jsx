import React from 'react';
import { REPO_URL } from '../data/siteData';

const JOTFORM_ID = '211070821161138';

function ContactPage() {
  const jotformUrl = `https://form.jotform.com/${JOTFORM_ID}`;

  return (
    <main className="page-shell page-shell--narrow">
      <section className="page-hero">
        <a href="#/" className="back-link">← Home</a>
        <p className="hero__eyebrow">Get in Touch</p>
        <h1 className="hero__title">Contact Me</h1>
        <p className="hero__subtitle">
          Florida’s Emerald Coast Contact Form
        </p>
      </section>

      <article className="prose-card">
        <p>
          Thank you for visiting my website. I hope that you find it helpful.
          Please use the contact form below to contact me with any questions,
          feedback, or suggestions that you might have. I can also be reached
          via email at{' '}
          <a href="mailto:Paul.H.Rosenthal@iCloud.com" className="text-link">
            Paul.H.Rosenthal@iCloud.com
          </a>
          .
        </p>

        <div className="contact-form-wrap">
          <iframe
            title="Contact Form"
            src={jotformUrl}
            className="contact-form-frame"
            loading="lazy"
          />
          <p className="contact-form-fallback">
            Form not loading?{' '}
            <a
              href={jotformUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Open the contact form in a new tab ↗
            </a>
          </p>
        </div>

        <h2>Technical Issues &amp; Suggestions</h2>
        <p>
          You can also report a broken webcam link, flag status issue, or site
          bug on{' '}
          <a
            href={`${REPO_URL}/issues`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            GitHub Issues ↗
          </a>
          .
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
