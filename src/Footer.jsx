import React from 'react';

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>&copy; {year} Wren byTech. All rights reserved.</p>
      <p>Follow us on social media for the latest updates.</p>
      <div className="social-buttons">
        <a className="social-btn ig" href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
          <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
            <defs>
              <linearGradient id="igGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F58529"/><stop offset="25%" stopColor="#DD2A7B"/>
                <stop offset="50%" stopColor="#8134AF"/><stop offset="75%" stopColor="#515BD4"/>
              </linearGradient>
            </defs>
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="none" stroke="url(#igGrad)" strokeWidth="2"/>
            <circle cx="12" cy="12" r="4.25" fill="none" stroke="#fff" strokeWidth="2"/>
            <circle cx="17.2" cy="6.8" r="1.3" fill="#fff"/>
          </svg>
        </a>
        <a className="social-btn fb" href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
          <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
            <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-3h2.4V9.5c0-2.4 1.4-3.7 3.6-3.7 1 0 2 .2 2 .2v2.2h-1.1c-1.1 0-1.5.7-1.5 1.4v1.7h2.6l-.4 3h-2.2v7A10 10 0 0 0 22 12z" fill="#fff"/>
          </svg>
        </a>
      </div>
    </footer>
  );
}

export default Footer;
