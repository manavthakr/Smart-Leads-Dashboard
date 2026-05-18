import React from 'react';
import { Loader2 } from 'lucide-react';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap: Record<string, string> = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-10 w-10',
};

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className = '' }) => (
  <Loader2
    className={`animate-spin text-violet-500 ${sizeMap[size] ?? sizeMap.md} ${className}`}
  />
);

export const PageLoader: React.FC = () => (
  <div className="flex items-center justify-center h-64">
    <div className="flex flex-col items-center gap-3">
      <Spinner size="lg" />
      <p className="text-sm text-muted">Loading...</p>
    </div>
  </div>
);

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
}) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    {icon && (
      <div className="mb-4 p-4 rounded-2xl bg-surface-2 text-muted">{icon}</div>
    )}
    <h3 className="text-base font-semibold text-app mb-1">{title}</h3>
    {description && <p className="text-sm text-muted mb-4 max-w-sm">{description}</p>}
    {action}
  </div>
);

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = 'Something went wrong',
  onRetry,
}) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="mb-4 p-4 rounded-2xl bg-red-500/10 text-red-400">
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
      </svg>
    </div>
    <h3 className="text-base font-semibold text-app mb-1">Error</h3>
    <p className="text-sm text-muted mb-4">{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="text-sm text-violet-400 hover:text-violet-300 underline"
      >
        Try again
      </button>
    )}
  </div>
);
