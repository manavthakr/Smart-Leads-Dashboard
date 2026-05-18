import React from 'react';
import type { LeadStatus, LeadSource } from '../../types';

type BadgeVariant = LeadStatus | LeadSource | 'admin' | 'sales';

const variantConfig: Record<BadgeVariant, { bg: string; text: string; dot: string }> = {
  New: { bg: 'bg-blue-500/15', text: 'text-blue-400', dot: 'bg-blue-400' },
  Contacted: { bg: 'bg-amber-500/15', text: 'text-amber-400', dot: 'bg-amber-400' },
  Qualified: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', dot: 'bg-emerald-400' },
  Lost: { bg: 'bg-red-500/15', text: 'text-red-400', dot: 'bg-red-400' },
  Website: { bg: 'bg-cyan-500/15', text: 'text-cyan-400', dot: 'bg-cyan-400' },
  Instagram: { bg: 'bg-pink-500/15', text: 'text-pink-400', dot: 'bg-pink-400' },
  Referral: { bg: 'bg-violet-500/15', text: 'text-violet-400', dot: 'bg-violet-400' },
  admin: { bg: 'bg-violet-500/15', text: 'text-violet-400', dot: 'bg-violet-400' },
  sales: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', dot: 'bg-emerald-400' },
};

interface BadgeProps {
  variant: BadgeVariant;
  children?: React.ReactNode;
  showDot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant,
  children,
  showDot = true,
  className = '',
}) => {
  const config = variantConfig[variant] ?? {
    bg: 'bg-gray-500/15',
    text: 'text-gray-400',
    dot: 'bg-gray-400',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text} ${className}`}
    >
      {showDot && (
        <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      )}
      {children ?? variant}
    </span>
  );
};
