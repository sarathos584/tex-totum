import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ContactForm } from '@/components/ui/contact/ContactForm';
import styles from './Contact.module.css';
import type { Metadata } from 'next';

const Facebook = ({ size = 16, strokeWidth = 1.5 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const Twitter = ({ size = 16, strokeWidth = 1.5 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

export const metadata: Metadata = {
  title: 'Contact Us | Legal Point',
  description: 'Get in touch with our legal experts for consultation.',
};

export default function ContactPage() {
  return (
    <main className={styles.main}>
      <Navbar alwaysVisible />
      
      <section className={styles.heroSection}>
        <div className={styles.heroContainer}>
          <h1 className={styles.heroTitle}>Let&apos;s make law work<br/>&ndash; start your consultation</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.leftColumn}>
            <div className={styles.contactCard}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>Contacts</h3>
                <div className={styles.socials}>
                  <a href="#" className={styles.socialIcon} aria-label="Facebook">
                    <Facebook size={16} />
                  </a>
                  <a href="#" className={styles.socialIcon} aria-label="Twitter">
                    <Twitter size={16} />
                  </a>
                </div>
              </div>

              <div className={styles.cardBlock}>
                <p>Room No 7, Ground floor,</p>
                <p>Court View Arcade, Court Rd,</p>
                <p>opposite District court complex,</p>
                <p>Mananchira, Kozhikode,</p>
                <p>Kerala 673001</p>
              </div>

              <div className={styles.cardBlock}>
                <span className={styles.cardLabel}>Call us</span>
                <a href="tel:08606875979" className={styles.cardValue}>086068 75979</a>
              </div>

              <div className={styles.cardBlock}>
                <span className={styles.cardLabel}>For general enquiries</span>
                <a href="mailto:contact@lextotum.com" className={styles.cardValue}>contact@lextotum.com</a>
              </div>
            </div>
          </div>

          <div className={styles.rightColumn}>
            <h2 className={styles.formTitle}>Need legal expertise?<br/>Let&apos;s talk.</h2>
            <ContactForm showBudget={true} />
          </div>
        </div>
      </section>
    </main>
  );
}
