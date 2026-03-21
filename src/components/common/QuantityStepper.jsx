import React from 'react';

const QuantityStepper = ({ value, onChange }) => (
  <div className="flex items-center gap-2 bg-mist rounded-xl px-3 py-2">
    <button onClick={() => onChange(Math.max(1, value - 1))} className="px-2 text-lg font-bold">-</button>
    <span className="w-6 text-center font-semibold">{value}</span>
    <button onClick={() => onChange(value + 1)} className="px-2 text-lg font-bold text-amber">+</button>
  </div>
);

export default QuantityStepper;
