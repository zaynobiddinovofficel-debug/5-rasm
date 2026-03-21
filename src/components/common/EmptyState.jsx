import React from 'react';

const EmptyState = ({ title, description, action }) => (
  <div className="text-center py-16">
    <div className="w-16 h-16 mx-auto rounded-full bg-mist flex items-center justify-center text-3xl">🍽️</div>
    <h4 className="mt-4 text-lg font-semibold text-midnight">{title}</h4>
    {description && <p className="text-gray-500 mt-1">{description}</p>}
    {action}
  </div>
);

export default EmptyState;
