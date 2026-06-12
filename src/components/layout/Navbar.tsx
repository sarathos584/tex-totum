'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { useModal } from '@/context/ModalContext';
import styles from './Navbar.module.css';
import clsx from 'clsx';

interface NavbarProps {
  alwaysVisible?: boolean;
}

export function Navbar({ alwaysVisible = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const { openContactModal } = useModal();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={clsx(styles.header, (scrolled || alwaysVisible) && styles.scrolled)}>
      <div className={styles.container}>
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

        <nav className={styles.nav}>
          <Link href="/#services" className={styles.navLink}>Services</Link>
          <Link href="/#about" className={styles.navLink}>About us</Link>
          <Link href="/#client-stories" className={styles.navLink}>Client stories</Link>
          <Link href="/contact" className={styles.navLink}>Contact us</Link>
        </nav>

        <div className={styles.actions}>
          <Button variant="primary" className={styles.bookButton} onClick={openContactModal}>
            Book a call
          </Button>
        </div>
      </div>
    </header>
  );
}
