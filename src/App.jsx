import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DestinationPage from './pages/DestinationPage';
import WebcamsPage from './pages/WebcamsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import './App.css';

const PAGE_TITLES = {
  '#/': "Florida's Emerald Coast — Live Beach Flags, Guides & Webcams",
  '#/destin': "Destin Beach Flags & Guide — Florida's Emerald Coast",
  '#/30a': "30A & South Walton Beach Flags & Guide — Florida's Emerald Coast",
  '#/panama-city-beach': "Panama City Beach Flags & Guide — Florida's Emerald Coast",
  '#/webcams': "Webcams & Resources — Florida's Emerald Coast",
  '#/about': "About — Florida's Emerald Coast",
  '#/contact': "Contact — Florida's Emerald Coast",
  '#/privacy': "Privacy Policy — Florida's Emerald Coast",
};

function normalizeHash(hash) {
  if (!hash || hash === '#' || hash === '#/') return '#/';
  return PAGE_TITLES[hash] ? hash : '#/';
}

function useHashRoute() {
  const [route, setRoute] = useState(() =>
    typeof window !== 'undefined' ? normalizeHash(window.location.hash) : '#/'
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(normalizeHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[route] || PAGE_TITLES['#/'];
  }, [route]);

  return [route, setRoute];
}

function App() {
  const [route, setRoute] = useHashRoute();

  const renderPage = () => {
    switch (route) {
      case '#/destin':
        return <DestinationPage destinationId="destin" />;
      case '#/30a':
        return <DestinationPage destinationId="30a" />;
      case '#/panama-city-beach':
        return <DestinationPage destinationId="panama-city-beach" />;
      case '#/webcams':
        return <WebcamsPage />;
      case '#/about':
        return <AboutPage />;
      case '#/contact':
        return <ContactPage />;
      case '#/privacy':
        return <PrivacyPage />;
      case '#/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app-shell">
      <Navbar currentRoute={route} onNavigate={setRoute} />
      {renderPage()}
      <Footer />
    </div>
  );
}

export default App;
