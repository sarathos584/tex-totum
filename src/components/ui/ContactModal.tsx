'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useModal } from '@/context/ModalContext';
import { ContactForm } from './contact/ContactForm';
import styles from './ContactModal.module.css';

export function ContactModal() {
  const { isContactModalOpen, closeContactModal } = useModal();

  useEffect(() => {
    if (isContactModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isContactModalOpen]);

  return (
    <AnimatePresence>
      {isContactModalOpen && (
        <div className={styles.container}>
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeContactModal}
          />
          <div className={styles.modalWrapper}>
            <motion.div
              className={styles.modalContent}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              <button
                className={styles.closeButton}
                onClick={closeContactModal}
                aria-label="Close modal"
              >
                <X size={24} />
              </button>
              
              <h2 className={styles.title}>Need legal expertise?<br/>Let&apos;s talk.</h2>
              <ContactForm showBudget={false} />
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
