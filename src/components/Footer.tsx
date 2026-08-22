import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer style={{ marginTop: 'auto', background: 'var(--footer-field)', color: 'var(--footer-ink)', padding: 'clamp(32px, 5vw, 44px) var(--page-pad-x) 28px' }}>
      <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800 }}>
        Contact
      </div>
      <a
        href="mailto:msultanabbas.se@gmail.com"
        style={{
          display: 'block',
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(24px, 5vw, 48px)',
          fontWeight: 800,
          letterSpacing: '-.03em',
          lineHeight: 1.05,
          margin: '14px 0 0',
          color: 'var(--footer-ink)',
          textDecoration: 'none',
          wordBreak: 'break-word',
          overflowWrap: 'anywhere'
        }}
      >
        msultanabbas.se@gmail.com
      </a>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '20px',
          flexWrap: 'wrap',
          marginTop: '30px',
          paddingTop: '18px',
          borderTop: '2px solid color-mix(in srgb, var(--footer-ink) 55%, transparent)'
        }}
      >
        <div style={{ fontSize: '13px', lineHeight: 1.5 }}>
          +92 308 7700052
          <br />
          Islamabad, Pakistan
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <a
            href="https://github.com/Sultan-Abbas"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-icon"
            style={{ border: '1.5px solid var(--footer-ink)', color: 'var(--footer-ink)' }}
            aria-label="GitHub"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3-.3 6-1.5 6-6.6a5.2 5.2 0 0 0-1.4-3.6 4.9 4.9 0 0 0-.1-3.7s-1.4-.4-4.5 1.7a12.3 12.3 0 0 0-6.6 0C5.3 1.2 3.9 1.6 3.9 1.6a4.9 4.9 0 0 0-.1 3.7A5.2 5.2 0 0 0 2.4 9c0 5 3 6.2 6 6.6a3.4 3.4 0 0 0-1 2.6V22" />
            </svg>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-icon"
            style={{ border: '1.5px solid var(--footer-ink)', color: 'var(--footer-ink)' }}
            aria-label="LinkedIn"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/sultan.3dart/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-icon"
            style={{ border: '1.5px solid var(--footer-ink)', color: 'var(--footer-ink)' }}
            aria-label="Instagram"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" />
            </svg>
          </a>
        </div>
        <span style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800 }}>
          © 2026 Muhammad Sultan Abbas
        </span>
      </div>
    </footer>
  );
};
