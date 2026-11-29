import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="text-center py-5">
      <h2 className="h5">{title}</h2>
      {description && <p className="text-body-secondary mb-3">{description}</p>}
      {action}
    </div>
  );
}
