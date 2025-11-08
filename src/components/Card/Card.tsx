import React from 'react';
import styles from './Card.module.scss';
import clsx from 'clsx';

interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ title, children, className }) => {
  return (
    <div className={clsx(styles.card, className)}>
      <h3 className={styles.card__title}>{title}</h3>
      <div className={styles.card__content}>{children}</div>
    </div>
  );
};
