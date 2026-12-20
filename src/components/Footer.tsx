import React from 'react';
import { ENV } from '@/config/env';
import { PERSON } from '@/data/resume';
import { Shapes } from '@/components/Art';

export const Footer: React.FC = () => (
  <footer id="contact" className="footer wrap">
    <h2>Contact</h2>
    <a className="footer-mail" href={`mailto:${ENV.EMAIL}`}>
      {ENV.EMAIL}
    </a>
    <div className="footer-row">
      <p>
        <a href={`tel:${ENV.PHONE.replace(/\s/g, '')}`}>{ENV.PHONE}</a>
        <br />
        {PERSON.location}
      </p>
      <Shapes />
      <nav aria-label="Elsewhere">
        <a href={ENV.GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={PERSON.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href={PERSON.cv} download>Download CV</a>
      </nav>
    </div>
  </footer>
);
