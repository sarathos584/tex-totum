'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, Scale, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useModal } from '@/context/ModalContext';
import styles from './Hero.module.css';
import clsx from 'clsx';

export function Hero() {
  const [showMoreTags, setShowMoreTags] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openContactModal } = useModal();

  const descriptionText = "Legal Point is your reliable legal partner. We provide expert support to businesses and individuals, helping to resolve legal issues in the field of corporate law, international transactions and litigation.";
  const descriptionWords = descriptionText.split(" ");

  return (
    <section className={styles.hero} id="home">
      <div className={styles.mobileHeader}>
        <Link href="/" className={styles.logo}>
          <Image
            src="/lex-totum.png"
            alt="Lex Totum Logo"
            width={180}
            height={40}
            style={{ objectFit: 'contain', objectPosition: 'left' }}
            priority
          />
        </Link>
        <button
          className={styles.hamburgerBtn}
          aria-label="Menu"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className={styles.mobileMenuDrawer}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.7, 0, 0.3, 1] }}
            >
              <nav className={styles.mobileNav}>
                <Link href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
                <Link href="#about" onClick={() => setIsMobileMenuOpen(false)}>About us</Link>
                <Link href="#resources" onClick={() => setIsMobileMenuOpen(false)}>Resources</Link>
                <Link href="#client-stories" onClick={() => setIsMobileMenuOpen(false)}>Client stories</Link>
              </nav>
              <div className={styles.mobileMenuFooter}>
                <Button href="#contact" variant="primary">Book a call</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className={styles.leftColumn}>
        <div className={styles.topContent}>
          <motion.div
            className={styles.logoContainer}
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.7, 0, 0.3, 1] }}
          >
            <Link href="/" className={styles.logo}>
              <Image
                src="/lex-totum.png"
                alt="Lex Totum Logo"
                width={200}
                height={45}
                style={{ objectFit: 'contain', objectPosition: 'left' }}
                priority
              />
            </Link>
          </motion.div>

          <motion.h1
            className={styles.description}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.005, delayChildren: 0.9 }
              }
            }}
          >
            {descriptionWords.map((word, index) => (
              <span key={index} style={{ display: 'inline-block', marginRight: '0.25em' }}>
                {word.split('').map((char, charIndex) => (
                  <motion.span
                    key={charIndex}
                    variants={{
                      hidden: { opacity: 0, y: 5 },
                      visible: { opacity: 1, y: 0 }
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h1>
        </div>

        <div className={styles.textContent}>
          <motion.div
            className={styles.tagsContainer}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1, ease: [0.7, 0, 0.3, 1] }}
          >
            <div className={styles.tags}>
              <span className={styles.tag}>Corporate & Business Law</span>
              <span className={styles.tag}>Dispute Resolution & Litigation</span>
              <span className={styles.tag}>Employment & Labor Law</span>
              {showMoreTags ? (
                <>
                  <span className={styles.tag}>Real Estate Law</span>
                  <span className={styles.tag}>Intellectual Property</span>
                  <span className={styles.tag}>Tax Law</span>
                  <span className={styles.tag}>Family Law</span>
                  <span className={styles.tag}>Immigration Law</span>
                </>
              ) : (
                <span className={styles.tag} onClick={() => setShowMoreTags(true)}>+5</span>
              )}
            </div>
            <div>
              <Button variant="solidGold" onClick={openContactModal}>
                Book a Free Consultation
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className={styles.rightColumn}
        initial={{ width: "calc(100% - var(--spacing-8))" }}
        animate={{ width: "calc(60% - var(--spacing-4))" }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.7, 0, 0.3, 1] }}
        style={{ willChange: "width" }}
      >
        <motion.div
          className={styles.heroHeader}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.7, 0, 0.3, 1] }}
        >
          <nav className={styles.heroNav}>
            <Link href="#services" className={styles.heroNavLink}>Services</Link>
            <Link href="#about" className={styles.heroNavLink}>About us</Link>
            <Link href="#resources" className={styles.heroNavLink}>Resources</Link>
            <Link href="#client-stories" className={styles.heroNavLink}>Client stories</Link>
          </nav>
          <Button href="#contact" variant="secondary">
            Book a call
          </Button>
        </motion.div>

        <div className={styles.imageWrapper}>
          <Image
            src="/hero-image.png"
            alt="Legal team collaborating"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className={styles.overlay}>
          <h2 className={clsx('h1', styles.overlayTitle)}>
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.0, ease: [0.7, 0, 0.3, 1] }}
            >
              Your compass
            </motion.div>
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1, ease: [0.7, 0, 0.3, 1] }}
            >
              in law
            </motion.div>
          </h2>

        </div>
      </motion.div>
    </section>
  );
}
