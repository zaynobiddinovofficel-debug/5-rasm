import React from 'react';
import { cn } from '../../utils/cn';

const BadgePill = ({ children, type = 'default' }) => {
  const styles = {
    default: 'bg-mist text-midnight',
    popular: 'bg-amber/15 text-amber border border-amber/40',
    new: 'bg-leaf/15 text-leaf border border-leaf/40',
    promo: 'bg-gold text-midnight shadow-glow',
  };
  return <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full', styles[type] || styles.default)}>{children}</span>;
};

export default BadgePill;
