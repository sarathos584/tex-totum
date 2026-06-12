'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Accordion } from '@/components/ui/Accordion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Services.module.css';
import clsx from 'clsx';

import { motion } from 'framer-motion';

const servicesData = [
  {
    id: '01',
    title: 'Corporate & business law',
    description: 'We help businesses and individuals resolve civil and commercial disputes efficiently. Our services include litigation, arbitration, mediation, debt recovery, and court judgment enforcement.',
    image: '/services-image.png'
  },
  {
    id: '02',
    title: 'Dispute resolution & litigation',
    description: 'We represent clients in complex civil, commercial, and administrative disputes across all levels of the judicial system, providing robust advocacy and strategic counsel.',
    image: '/services-image.png' // Reusing image for demo
  },
  {
    id: '03',
    title: 'International & foreign company support',
    description: 'Comprehensive legal assistance for foreign businesses entering the local market, including compliance, cross-border transactions, and corporate structuring.',
    image: '/services-image.png'
  },
  {
    id: '04',
    title: 'Employment & labor law',
    description: 'Expert guidance on employment contracts, workplace disputes, regulatory compliance, and labor union negotiations to protect both employer and employee rights.',
    image: '/services-image.png'
  },
  {
    id: '05',
    title: 'Real estate & property law',
    description: 'Legal support for commercial and residential real estate transactions, property development, zoning issues, and landlord-tenant disputes.',
    image: '/services-image.png'
  }
];

export function Services() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  const accordionItems = servicesData.map((service, index) => ({
    title: (
      <div className={styles.titleContainer}>
        <span className={styles.titleText}>{service.title}</span>
      </div>
    ),
    indicator: (
      <span className={styles.titleNumber}>{service.id}</span>
    ),
    content: (isOpen: boolean) => {
      let initialAnim = {};
      
      if (index % 2 === 0) {
        // Even indices (1st, 3rd, 5th): slide from right to left, slightly tilted right
        initialAnim = { scale: 0.8, x: 60, rotate: 6, opacity: 0 };
      } else {
        // Odd indices (2nd, 4th): slide from left to right, slightly tilted left
        initialAnim = { scale: 0.8, x: -60, rotate: -6, opacity: 0 };
      }

      return (
        <div className={styles.contentGrid}>
          <div>
            <p className={styles.description}>{service.description}</p>
            <Link href={`#service-${service.id}`} className={styles.readMore}>
              Read More
            </Link>
          </div>
          <motion.div 
            className={styles.imageContainer}
            initial={initialAnim}
            animate={isOpen ? { scale: 1, x: 0, rotate: 0, opacity: 1 } : initialAnim}
            whileHover={isOpen ? { scale: 1.03 } : {}}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20, 
              mass: 0.8,
              delay: isOpen ? 0.15 : 0
            }}
          >
            <Image 
              src={service.image} 
              alt={service.title} 
              fill 
              sizes="(max-width: 768px) 100vw, 400px"
            />
          </motion.div>
        </div>
      );
    }
  }));

  return (
    <section className={styles.services} id="services">
      <div 
        ref={ref} 
        className={clsx('section-container', 'reveal-hidden', isVisible && 'reveal-visible')}
      >
        <h2 className={styles.heading}>Our services</h2>
        
        <div className={styles.list}>
          <Accordion items={accordionItems} theme="dark" disableRotation />
        </div>
      </div>
    </section>
  );
}
