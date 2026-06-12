'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { useModal } from '@/context/ModalContext';
import styles from './Footer.module.css';

const Facebook = ({ size = 20, strokeWidth = 1.5 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const Twitter = ({ size = 20, strokeWidth = 1.5 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

const Linkedin = ({ size = 20, strokeWidth = 1.5 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const Instagram = ({ size = 20, strokeWidth = 1.5 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

export function Footer() {
  const { openContactModal } = useModal();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.headline}>
            <span>Let&apos;s resolve your legal</span>
            <br />
            <span>challenges</span>
            <Button variant="outlineDark" onClick={openContactModal}>Let&apos;s talk</Button>
            <span>together</span>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <div className={styles.logoSection}>
            <Link href="/" className={styles.logo}>
              <Image
                src="/lex-totum-white.png"
                alt="Lex Totum Logo"
                width={200}
                height={45}
                style={{ objectFit: 'contain', objectPosition: 'left' }}
              />
            </Link>
            <div className={styles.socialLinks}>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook size={20} strokeWidth={1.5} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter size={20} strokeWidth={1.5} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={20} strokeWidth={1.5} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram size={20} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <nav className={styles.nav}>
            <Link href="/#services" className={styles.navLink}>Services</Link>
            <Link href="/#about" className={styles.navLink}>About us</Link>
            <Link href="/#client-stories" className={styles.navLink}>Client stories</Link>
            <Link href="/contact" className={styles.navLink}>Contact us</Link>
          </nav>

          <div className={styles.contact}>
            <p>Room No 7, Ground floor,</p>
            <p>Court View Arcade, Court Rd,</p>
            <p>opposite District court complex,</p>
            <p>Mananchira, Kozhikode,</p>
            <p>Kerala 673001</p>
            <a href="tel:08606875979">086068 75979</a>
            <a href="mailto:contact@legalpoint.com">contact@lextotum.com</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
