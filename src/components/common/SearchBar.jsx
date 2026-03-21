import React from 'react';
import { MagnifyingGlassIcon } from '../common/Icons';
import { useI18n } from '../../hooks/useI18n';

const SearchBar = ({ value, onChange, placeholder }) => {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-card border border-softgray/60">
      <MagnifyingGlassIcon className="w-5 h-5 text-gray-500" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || t('search_placeholder')}
        className="flex-1 bg-transparent outline-none text-midnight"
      />
    </div>
  );
};

export default SearchBar;
