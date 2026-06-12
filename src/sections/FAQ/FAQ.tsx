'use client';

import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './FAQ.module.css';
import clsx from 'clsx';

const faqData = [
  {
    title: 'What does your consultation include?',
    content: 'During the consultation, we analyze your situation, give initial recommendations, and propose a strategy for further action. You will receive a clear understanding of your rights and possible solutions.'
  },
  {
    title: 'How much does your help cost?',
    content: 'The cost of our services depends on the complexity of the issue and the time required. We provide a transparent fee structure upfront, either hourly or fixed-fee based on the engagement.'
  },
  {
    title: 'Can my issue be resolved remotely?',
    content: 'Yes, many legal issues can be handled entirely remotely. We use secure digital platforms for document signing, video consultations, and communication to ensure a seamless experience.'
  },
  {
    title: 'What should I do if my issue is urgent?',
    content: 'If your issue requires immediate attention, please contact us via our emergency phone line or mark your inquiry as "Urgent" in our contact form. We prioritize such cases for rapid response.'
  },
  {
    title: 'What experience do your lawyers have?',
    content: 'Our team consists of highly qualified attorneys with an average of 10+ years of experience in their respective fields, including corporate law, litigation, and international transactions.'
  }
];

export function FAQ() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  const accordionItems = faqData.map((faq) => ({
    title: <span className={styles.title}>{faq.title}</span>,
    content: faq.content
  }));

  return (
    <section className={styles.faq} id="faq">
      <div 
        ref={ref} 
        className={clsx('section-container', 'reveal-hidden', isVisible && 'reveal-visible')}
      >
        <div className={styles.header}>
          <h2 className={styles.heading}>Frequently asked questions</h2>
          <Button variant="outline" href="#help">Help Centre</Button>
        </div>
        
        <div className={styles.accordionContainer}>
          <Accordion items={accordionItems} />
        </div>
      </div>
    </section>
  );
}
