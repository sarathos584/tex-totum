'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { motion, useScroll, useTransform, MotionValue, useMotionValue, animate, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import styles from './About.module.css';
import clsx from 'clsx';

const Character = ({ children, progress, range }: { children: React.ReactNode, progress: MotionValue<number>, range: [number, number] }) => {
  const color = useTransform(progress, range, ["rgba(17, 19, 21, 0.2)", "rgba(17, 19, 21, 1)"]);
  return (
    <motion.span style={{ color }}>
      {children}
    </motion.span>
  );
};

const Counter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: 2.5, ease: [0.16, 1, 0.3, 1] });
      return controls.stop;
    }
  }, [isInView, count, value]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>{suffix}
    </span>
  );
};

export function About() {
  const { ref: statsRef, isVisible: statsVisible } = useScrollReveal({ threshold: 0.2 });
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 45%"]
  });

  const missionText = "We make law accessible, clear, and effective. LegalPoint helps businesses and individuals resolve legal issues quickly, transparently, and efficiently, using technology, expertise, and a personalized approach to protect their interests and ensure confidence in the future.";
  const totalChars = missionText.length;

  const wordsStructure = useMemo(() => {
    let counter = 0;
    return missionText.split(" ").map(word => {
      const chars = word.split('').map(char => {
        const idx = counter++;
        return { char, idx };
      });
      counter++; // Account for the space between words
      return chars;
    });
  }, [missionText]);

  return (
    <section className={clsx('section-container', styles.about)} id="about">
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Our mission</h2>
        <Button variant="outline" href="#about" className={styles.readMoreBtn}>
          READ MORE
        </Button>
      </div>

      <div
        ref={containerRef}
        className={styles.missionTextContainer}
      >
        {wordsStructure.map((word, i) => (
          <span key={i} style={{ display: 'inline-block', marginRight: '0.25em' }}>
            {word.map(({ char, idx }) => {
              const start = idx / totalChars;
              const end = (idx + 1) / totalChars;
              return (
                <Character key={idx} progress={scrollYProgress} range={[start, end]}>
                  {char}
                </Character>
              );
            })}
          </span>
        ))}
      </div>

      <div
        ref={statsRef}
        className={styles.statsGrid}
      >
        <div className={clsx(styles.statItem, 'reveal-hidden', statsVisible && 'reveal-visible')} style={{ transitionDelay: '0.1s' }}>
          <div className={styles.statNumber}><Counter value={26} suffix="+" /></div>
          <div className={styles.statLabel}>Companies we have helped</div>
        </div>

        <div className={clsx(styles.statItem, 'reveal-hidden', statsVisible && 'reveal-visible')} style={{ transitionDelay: '0.2s' }}>
          <div className={styles.statNumber}><Counter value={4424} suffix="+" /></div>
          <div className={styles.statLabel}>Legal consultations</div>
        </div>

        <div className={clsx(styles.statItem, 'reveal-hidden', statsVisible && 'reveal-visible')} style={{ transitionDelay: '0.3s' }}>
          <div className={styles.statNumber}><Counter value={2} suffix="+" /></div>
          <div className={styles.statLabel}>Years of experience</div>
        </div>
      </div>
    </section>
  );
}
