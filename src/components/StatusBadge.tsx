import React from 'react';
import type { ImplementationStatus } from '../db/types';
import { Badge } from './Badge';

export const StatusBadge: React.FC<{ status: ImplementationStatus; className?: string }> = ({
  status,
  className = '',
}) => {
  const tone =
    status === 'FUNCTIONAL MVP'
      ? 'teal'
      : status === 'SIMULATED DEMONSTRATION'
      ? 'amber'
      : 'indigo';

  return (
    <Badge tone={tone} className={className}>
      {status}
    </Badge>
  );
};
