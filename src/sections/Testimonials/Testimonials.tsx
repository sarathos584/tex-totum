'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Testimonials.module.css';
import clsx from 'clsx';

const testimonialsData = [
  {
    id: 1,
    name: 'Daniel M.',
    title: 'Director of Global Ventures',
    quote: 'Facing an international contract dispute felt overwhelming until we partnered with LegalPoint. They protected our interests and helped us win the case...',
    avatar: 'https://ui-avatars.com/api/?name=Daniel+M&background=111315&color=fff&size=64'
  },
  {
    id: 2,
    name: 'Elena S.',
    title: 'Founder of StartGlobal Inc.',
    quote: 'Their deep expertise in corporate law saved our startup from potential regulatory pitfalls. The team\'s proactive approach and clear communication were outstanding.',
    avatar: 'https://ui-avatars.com/api/?name=Elena+S&background=111315&color=fff&size=64'
  },
  {
    id: 3,
    name: 'Tom R.',
    title: 'Private Client',
    quote: 'LegalPoint handled my real estate property transaction with utmost professionalism. Everything was transparent, and they kept me informed every step of the way.',
    avatar: 'https://ui-avatars.com/api/?name=Tom+R&background=111315&color=fff&size=64'
  }
];

export function Testimonials() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section className={styles.testimonials} id="client-stories">
      <div 
        ref={ref} 
        className={clsx('section-container', 'reveal-hidden', isVisible && 'reveal-visible')}
      >
        <div className={styles.header}>
          <h2 className={styles.heading}>Client stories</h2>
          <Button variant="outline" href="#stories">View All</Button>
        </div>
        
        <div className={styles.sliderContainer}>
          <div className={styles.slider}>
            {testimonialsData.map((testimonial) => (
              <div key={testimonial.id} className={styles.card}>
                <div className={styles.userInfo}>
                  <div className={styles.avatar}>
                    <Image 
                      src={testimonial.avatar} 
                      alt={testimonial.name} 
                      width={64} 
                      height={64} 
                    />
                  </div>
                  <div>
                    <div className={styles.userName}>{testimonial.name}</div>
                    <div className={styles.userTitle}>{testimonial.title}</div>
                  </div>
                </div>
                <p className={styles.quote}>{testimonial.quote}</p>
                <Link href={`#story-${testimonial.id}`} className={styles.readMore}>
                  Read More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
