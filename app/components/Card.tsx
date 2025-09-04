'use client';

import { ReactNode } from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'elevated';
  className?: string;
}

export function Card({ children, variant = 'default', className }: CardProps) {
  return (
    <div
      className={clsx(
        'bg-surface rounded-lg p-lg shadow-card transition-all duration-base ease-custom',
        {
          'hover:shadow-xl hover:-translate-y-1': variant === 'elevated',
        },
        className
      )}
    >
      {children}
    </div>
  );
}
