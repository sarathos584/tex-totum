'use client';

import React, { useState } from 'react';
import styles from './ContactForm.module.css';
import { Button } from '@/components/ui/Button';
import clsx from 'clsx';

const SERVICES = [
  'Consultation',
  'Case review',
  'Contract drafting',
  'Legal representation',
  'Data privacy & compliance',
  'Other',
];

const BUDGETS = ['500 - 2K', '2K - 10K', 'More than 10K'];

interface ContactFormProps {
  showBudget?: boolean;
}

export function ContactForm({ showBudget = false }: ContactFormProps) {
  const [selectedService, setSelectedService] = useState<string>('Consultation');
  const [selectedBudget, setSelectedBudget] = useState<string>('500 - 2K');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ name, email, selectedService, selectedBudget, details });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.section}>
        <label className={styles.label}>Services</label>
        <div className={styles.badges}>
          {SERVICES.map((service) => (
            <button
              key={service}
              type="button"
              className={clsx(styles.badge, selectedService === service && styles.active)}
              onClick={() => setSelectedService(service)}
            >
              {service}
            </button>
          ))}
        </div>
      </div>

      {showBudget && (
        <div className={styles.section}>
          <label className={styles.label}>Your budget</label>
          <div className={styles.badges}>
            {BUDGETS.map((budget) => (
              <button
                key={budget}
                type="button"
                className={clsx(styles.badge, selectedBudget === budget && styles.active)}
                onClick={() => setSelectedBudget(budget)}
              >
                {budget}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={styles.row}>
        <div className={styles.inputGroup}>
          <label htmlFor="name" className={styles.label}>Your Name</label>
          <input
            id="name"
            type="text"
            className={styles.input}
            placeholder="Emily Robinson"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="email" className={styles.label}>Your Email</label>
          <input
            id="email"
            type="email"
            className={styles.input}
            placeholder="emily.robinson@startuphub.io"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="details" className={styles.label}>Details (optional)</label>
        <input
          id="details"
          type="text"
          className={styles.input}
          placeholder="Looking for support with a cross-border SaaS acquisition ..."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
      </div>

      <Button type="submit" variant="solidGold" className={styles.submitButton}>
        SEND MESSAGE
      </Button>
    </form>
  );
}
