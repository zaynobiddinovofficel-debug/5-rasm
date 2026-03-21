import React from 'react';
import { cn } from '../../utils/cn';

const OrderTimeline = ({ current, steps }) => (
  <div className="flex gap-3 flex-wrap">
    {steps.map((step) => {
      const active = steps.indexOf(step) <= steps.indexOf(current);
      return (
        <div
          key={step}
          className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-full border text-sm',
            active ? 'border-gold bg-amber/10 text-midnight' : 'border-softgray text-gray-500'
          )}
        >
          <span className={`w-2 h-2 rounded-full ${active ? 'bg-gold' : 'bg-softgray'}`}></span>
          {step}
        </div>
      );
    })}
  </div>
);

export default OrderTimeline;
