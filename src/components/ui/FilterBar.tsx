'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Category } from '@/types';

interface FilterBarProps {
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
  sortOrder: 'asc' | 'desc';
  onSortChange: (order: 'asc' | 'desc') => void;
}

const CATEGORIES: Category[] = ['All', 'Components', 'Peripherals', 'Monitors'];

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategory,
  onSelectCategory,
  sortOrder,
  onSortChange,
}) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl bg-slate-900/30 p-4 backdrop-blur-[40px] backdrop-saturate-200 border border-white/10 shadow-lg">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-slate-400 mr-2">Category:</span>
        {CATEGORIES.map((category) => (
          <motion.button
            key={category}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
            onClick={() => onSelectCategory(category)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {category}
          </motion.button>
        ))}
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-slate-400">Sort by Price:</span>
        <select
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value as 'asc' | 'desc')}
          className="rounded-lg bg-slate-800 px-3 py-1.5 text-sm font-medium text-white outline-none focus:ring-2 focus:ring-blue-500 border border-slate-700"
        >
          <option value="asc">Lowest to Highest</option>
          <option value="desc">Highest to Lowest</option>
        </select>
      </div>
    </div>
  );
};
