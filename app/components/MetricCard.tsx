'use client';

import { Card } from './Card';
import { StatDisplay } from './StatDisplay';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
  };
  icon?: LucideIcon;
  prefix?: string;
  suffix?: string;
  description?: string;
}

export function MetricCard(props: MetricCardProps) {
  return (
    <Card variant="elevated">
      <StatDisplay {...props} />
      {props.description && (
        <p className="text-caption text-text-secondary mt-2">{props.description}</p>
      )}
    </Card>
  );
}
