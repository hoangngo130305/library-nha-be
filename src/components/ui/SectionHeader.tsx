import React from 'react';
import { cn } from '../../utils/cn';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  accent?: string;
  centered?: boolean;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  accent,
  centered = false,
  className,
}) => (
  <div className={cn(centered ? 'text-center' : '', className)}>
    {accent && (
      <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent-700 mb-2">
        {accent}
      </span>
    )}
    <h2 className="text-2xl sm:text-3xl font-bold text-primary-950 leading-tight">{title}</h2>
    {subtitle && (
      <p className="mt-3 text-gray-500 text-base leading-relaxed max-w-2xl">
        {subtitle}
      </p>
    )}
    <div className={cn('mt-3 h-1 w-12 bg-accent-700 rounded', centered && 'mx-auto')} />
  </div>
);
