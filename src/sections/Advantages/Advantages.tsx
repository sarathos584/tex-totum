'use client';

import { Briefcase, Diamond, Zap, DollarSign } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Advantages.module.css';
import clsx from 'clsx';

const advantagesData = [
  {
    title: 'Deep\nexpertise',
    description: 'Highly qualified lawyers with experience in various areas of law.',
    icon: Briefcase,
  },
  {
    title: 'Proven\neffectiveness',
    description: 'Thousands of successful cases and solutions driving client success.',
    icon: Diamond,
  },
  {
    title: 'Individual\napproach',
    description: 'We analyze each client\'s situation and offer the best strategies.',
    icon: Zap,
  },
  {
    title: 'Transparent\nprices',
    description: 'Clear cost of services without hidden fees or unexpected payments.',
    icon: DollarSign,
  },
];

export function Advantages() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section className={styles.advantages} id="advantages">
      <div 
        ref={ref} 
        className={clsx('section-container', 'reveal-hidden', isVisible && 'reveal-visible')}
      >
        <h2 className={styles.heading}>Our advantages</h2>
        
        <div className={styles.grid}>
          {advantagesData.map((adv, idx) => {
            const Icon = adv.icon;
            return (
              <div 
                key={idx} 
                className={clsx(styles.card, 'reveal-hidden', isVisible && 'reveal-visible')}
                style={{ transitionDelay: `${idx * 0.1}s` }}
              >
                <div className={styles.iconContainer}>
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className={styles.title} style={{ whiteSpace: 'pre-line' }}>
                  {adv.title}
                </h3>
                <p className={styles.description}>
                  {adv.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
