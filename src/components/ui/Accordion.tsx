'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import styles from './Accordion.module.css';
import clsx from 'clsx';

interface AccordionItemProps {
  title: React.ReactNode;
  content: React.ReactNode | ((isOpen: boolean) => React.ReactNode);
  isOpen?: boolean;
  onToggle?: () => void;
  theme?: 'light' | 'dark';
  indicator?: React.ReactNode;
  disableRotation?: boolean;
}

export function AccordionItem({ title, content, isOpen = false, onToggle, theme = 'light', indicator, disableRotation = false }: AccordionItemProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  
  const isExpanded = onToggle ? isOpen : internalIsOpen;
  
  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalIsOpen(!internalIsOpen);
    }
  };

  const renderedContent = typeof content === 'function' ? content(isExpanded) : content;

  return (
    <div className={clsx(styles.item, isExpanded && styles.expanded, theme === 'dark' && styles.dark)}>
      <button 
        className={styles.header} 
        onClick={handleToggle}
        aria-expanded={isExpanded}
      >
        <span>{title}</span>
        <span className={clsx(styles.icon, disableRotation && styles.noRotate)}>
          {indicator ? indicator : <Plus size={24} strokeWidth={1.5} />}
        </span>
      </button>
      <div className={styles.contentWrapper}>
        <div className={styles.content}>
          {renderedContent}
        </div>
      </div>
    </div>
  );
}

interface AccordionProps {
  items: { title: React.ReactNode; content: React.ReactNode | ((isOpen: boolean) => React.ReactNode); indicator?: React.ReactNode }[];
  allowMultiple?: boolean;
  theme?: 'light' | 'dark';
  disableRotation?: boolean;
}

export function Accordion({ items, allowMultiple = false, theme = 'light', disableRotation = false }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={styles.accordion}>
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          content={item.content}
          indicator={item.indicator}
          isOpen={openIndex === index}
          onToggle={() => {
            if (!allowMultiple) {
              setOpenIndex(openIndex === index ? null : index);
            }
          }}
          theme={theme}
          disableRotation={disableRotation}
        />
      ))}
    </div>
  );
}
