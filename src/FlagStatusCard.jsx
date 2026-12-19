import React, { useState, useEffect, useCallback } from 'react';

const BASE_URL = import.meta.env.BASE_URL;

const FLAG_META = {
  double: {
    image: `${BASE_URL}img/flag_status_images/double_red_flags.png`,
    label: 'Double Red — Closed',
    tone: 'double',
    color: '#991b1b',
    alt: 'Double red beach warning flags',
  },
  red: {
    image: `${BASE_URL}img/flag_status_images/red_flag.png`,
    label: 'Red — High Hazard',
    tone: 'red',
    color: '#dc2626',
    alt: 'Red beach warning flag',
  },
  yellow: {
    image: `${BASE_URL}img/flag_status_images/yellow_flag.png`,
    label: 'Yellow — Medium Hazard',
    tone: 'yellow',
    color: '#eab308',
    alt: 'Yellow beach warning flag',
  },
  green: {
    image: `${BASE_URL}img/flag_status_images/green_flag.png`,
    label: 'Green — Low Hazard',
    tone: 'green',
    color: '#16a34a',
    alt: 'Green beach warning flag',
  },
  purple: {
    image: `${BASE_URL}img/flag_status_images/purple_flag.png`,
    label: 'Purple — Marine Life',
    tone: 'purple',
    color: '#9333ea',
    alt: 'Purple beach warning flag',
  },
};

function parseFlags(text) {
  if (!text || typeof text !== 'string') return [];
  const normalized = text.toLowerCase();
  const flags = [];
  const primaryMatch = normalized.match(/\b(double|red|yellow|green)\b/);
  if (primaryMatch && FLAG_META[primaryMatch[1]]) {
    flags.push(FLAG_META[primaryMatch[1]]);
  }
  if (/\bpurple\b/.test(normalized)) {
    flags.push(FLAG_META.purple);
  }
  return flags;
}

function FlagStatusCard({ title, region, statusUrl, refreshKey = 0 }) {
  const [statusText, setStatusText] = useState('');
  const [flags, setFlags] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadStatus = useCallback(
    async (signal) => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(statusUrl, { signal, cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const text = (await response.text()).trim();
        setStatusText(text);
        setFlags(parseFlags(text));
      } catch (err) {
        if (err.name === 'AbortError') return;
        console.error(`Failed to load flag status for ${title}:`, err);
        setError('Unable to load the latest flag status right now.');
        setFlags([]);
        setStatusText('');
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [statusUrl, title]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadStatus(controller.signal);
    return () => controller.abort();
  }, [loadStatus, refreshKey]);

  const primaryFlag = flags[0] || null;
  const secondaryFlag = flags[1] || primaryFlag;
  const cardTone = error ? 'error' : primaryFlag?.tone || 'default';
  const cardStyle =
    !isLoading && !error && primaryFlag
      ? {
          '--card-accent': primaryFlag.color,
          '--card-accent-secondary': secondaryFlag.color,
        }
      : undefined;

  return (
    <article
      className={`flag-card flag-card--${cardTone}`}
      style={cardStyle}
      aria-live="polite"
    >
      <div className="flag-card__header">
        <h2 className="flag-card__title">{title}</h2>
        {region && <span className="flag-card__region">{region}</span>}
        {!isLoading && flags.length > 0 && (
          <div className="status-badges">
            {flags.map((flag) => (
              <span
                key={flag.tone}
                className={`status-badge status-badge--${flag.tone}`}
              >
                {flag.label}
              </span>
            ))}
          </div>
        )}
        {!isLoading && error && (
          <span className="status-badge">Unavailable</span>
        )}
      </div>

      <div className="flag-card__media">
        {isLoading ? (
          <div className="loading-wrap" role="status">
            <span className="spinner" aria-hidden="true" />
            <span>Fetching latest status…</span>
          </div>
        ) : flags.length > 0 ? (
          flags.map((flag) => (
            <img
              key={flag.tone}
              className="flag-card__image"
              src={flag.image}
              alt={flag.alt}
            />
          ))
        ) : (
          <img
            className="flag-card__image"
            src={`${BASE_URL}img/loading.gif`}
            alt="Beach flag status placeholder"
            style={{ opacity: error ? 0.35 : 0.7 }}
          />
        )}
      </div>

      {!isLoading && !error && statusText && (
        <p className="flag-card__status-text">{statusText}</p>
      )}
      {!isLoading && error && (
        <p className="flag-card__error">{error}</p>
      )}
    </article>
  );
}

export default FlagStatusCard;
