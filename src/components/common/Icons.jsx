import React from 'react';

const iconProps = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const BellIcon = (props) => (
  <svg viewBox="0 0 24 24" {...iconProps} {...props}>
    <path d="M14.8 17H9.2c-1.1 0-2-.9-2-2v-3.8a4.8 4.8 0 0 1 9.6 0V15c0 1.1-.9 2-2 2Z" />
    <path d="M5 15h14" />
    <path d="M10 20a2 2 0 0 0 4 0" />
  </svg>
);

export const HomeIcon = (props) => (
  <svg viewBox="0 0 24 24" {...iconProps} {...props}>
    <path d="m3 10 9-7 9 7" />
    <path d="M5 11v9h5v-5h4v5h5v-9" />
  </svg>
);

export const HeartIcon = (props) => (
  <svg viewBox="0 0 24 24" {...iconProps} {...props}>
    <path d="M12 21s-6-4.35-9-8.7C.7 8.95 2.2 5.5 5.4 4.7a4.6 4.6 0 0 1 4.6 1.9 4.6 4.6 0 0 1 4.6-1.9c3.2.8 4.7 4.25 2.4 7.6-3 4.35-9 8.7-9 8.7Z" />
  </svg>
);

export const ShoppingBagIcon = (props) => (
  <svg viewBox="0 0 24 24" {...iconProps} {...props}>
    <path d="M6 7h12l-1 12H7L6 7Z" />
    <path d="M9 10V6a3 3 0 0 1 6 0v4" />
  </svg>
);

export const ClipboardDocumentListIcon = (props) => (
  <svg viewBox="0 0 24 24" {...iconProps} {...props}>
    <path d="M9 4h6v3H9z" />
    <path d="M7 7h10v12H7z" />
    <path d="M9 11h6M9 15h4" />
  </svg>
);

export const UserCircleIcon = (props) => (
  <svg viewBox="0 0 24 24" {...iconProps} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 12a3 3 0 1 0-3-3" />
    <path d="M7 18a5 5 0 0 1 10 0" />
  </svg>
);

export const MagnifyingGlassIcon = (props) => (
  <svg viewBox="0 0 24 24" {...iconProps} {...props}>
    <circle cx="11" cy="11" r="6" />
    <path d="m16.5 16.5 3 3" />
  </svg>
);

export const ChevronLeftIcon = (props) => (
  <svg viewBox="0 0 24 24" {...iconProps} {...props}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);

export const ChevronRightIcon = (props) => (
  <svg viewBox="0 0 24 24" {...iconProps} {...props}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);
