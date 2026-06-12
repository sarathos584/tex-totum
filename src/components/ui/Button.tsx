import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from './Button.module.css';
import clsx from 'clsx';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'outlineDark' | 'solidGold';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  withIcon?: boolean;
}

export function Button({ 
  children, 
  variant = 'primary', 
  href, 
  withIcon = true,
  className,
  ...props 
}: ButtonProps) {
  const buttonClass = clsx(
    styles.button, 
    styles[variant], 
    !withIcon && styles.noIcon,
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {withIcon && (
        <span className={styles.iconContainer}>
          <ArrowUpRight size={16} strokeWidth={2.5} />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={buttonClass}>
        {content}
      </Link>
    );
  }

  return (
    <button className={buttonClass} {...props}>
      {content}
    </button>
  );
}
