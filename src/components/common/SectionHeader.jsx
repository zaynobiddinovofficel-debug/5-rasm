import React from 'react';
import { Link } from 'react-router-dom';

const SectionHeader = ({ title, action, to }) => (
  <div className="flex items-center justify-between mb-3">
    <h3 className="text-lg font-semibold text-midnight">{title}</h3>
    {action && to && (
      <Link to={to} className="text-sm text-gold hover:text-amber font-semibold">
        {action}
      </Link>
    )}
  </div>
);

export default SectionHeader;
