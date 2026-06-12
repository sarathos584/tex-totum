'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './CTA.module.css';
import clsx from 'clsx';

export function CTA() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  return (
    <section className={styles.ctaContainer} id="contact">
      <div 
        ref={ref} 
        className={clsx(styles.ctaWrapper, 'reveal-hidden', isVisible && 'reveal-visible')}
      >
        <div className={styles.bgImage}>
          <Image 
            src="/cta-bg.png" 
            alt="Legal documents" 
            fill 
            sizes="(max-width: 1440px) 100vw, 1440px"
          />
        </div>
        
        <div className={styles.content}>
          <h2 className={styles.title}>Need legal guidance?</h2>
          <p className={styles.description}>
            Clear answers. Trusted support. Let legalpoint be your compass in law.
          </p>
          <Button variant="secondary" href="#contact-form">
            Request a consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
