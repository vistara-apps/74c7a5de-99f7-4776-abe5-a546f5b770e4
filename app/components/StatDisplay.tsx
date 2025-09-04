'use client';

import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface StatDisplayProps {
  label: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
  };
  icon?: LucideIcon;
  prefix?: string;
  suffix?: string;
}

export function StatDisplay({ 
  label, 
  value, 
  change, 
  icon: Icon, 
  prefix = '', 
  suffix = '' 
}: StatDisplayProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-caption text-text-secondary">{label}</span>
        {Icon && <Icon className="w-4 h-4 text-text-secondary" />}
      </div>
      
      <div className="flex items-baseline space-x-2">
        <span className="text-heading font-bold text-text-primary">
          {prefix}{value}{suffix}
        </span>
        {change && (
          <span
            className={`text-caption font-medium ${
              change.type === 'increase' ? 'text-green-500' : 'text-red-500'
            }`}
          >
            {change.type === 'increase' ? '+' : '-'}{Math.abs(change.value)}%
          </span>
        )}
      </div>
    </div>
  );
}
