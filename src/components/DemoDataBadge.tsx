import React from 'react';
import { Badge } from './Badge';

interface DemoDataBadgeProps {
  label?: string;
  className?: string;
}

export const DemoDataBadge: React.FC<DemoDataBadgeProps> = ({
  label = 'DEMO DATA',
  className = '',
}) => {
  return (
    <Badge tone="sand" className={className}>
      {label}
    </Badge>
  );
};
