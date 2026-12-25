import React from 'react';
import { REPO_URL } from '../data/siteData';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="site-footer__col">
          <h3 className="site-footer__brand">Florida’s Emerald Coast</h3>
          <p className="site-footer__tagline">
            Live beach warning flags, coastal safety tips, webcams, and visitor
            resources for Destin, 30A, and Panama City Beach.
          </p>
        </div>

        <div className="site-footer__col">
          <h4 className="site-footer__heading">Beaches</h4>
          <ul className="site-footer__list">
            <li><a href="#/destin">Destin</a></li>
            <li><a href="#/30a">30A &amp; South Walton</a></li>
            <li><a href="#/panama-city-beach">Panama City Beach</a></li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h4 className="site-footer__heading">Resources</h4>
          <ul className="site-footer__list">
            <li><a href="#/">Live Flag Status</a></li>
            <li><a href="#/webcams">Webcams &amp; Links</a></li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h4 className="site-footer__heading">Site</h4>
          <ul className="site-footer__list">
            <li><a href="#/about">About</a></li>
            <li><a href="#/contact">Contact</a></li>
            <li><a href="#/privacy">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      <p className="site-footer__maintainer">
        The source code for the Florida’s Emerald Coast website is available on{' '}
        <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>{' '}
        and is maintained by Paul Rosenthal. Please{' '}
        <a href="#/contact">contact me here</a>.
      </p>

      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Florida’s Emerald Coast</span>
        <span>Always follow posted flags and local lifeguards on the beach.</span>
      </div>
    </footer>
  );
}

export default Footer;
