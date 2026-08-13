'use client';

import React, { useState, useMemo } from 'react';
import { rawProducts } from '@/lib/db';
import { mapProductDtoToDomain } from '@/mappers/product.mapper';
import { Category, Product } from '@/types';
import { ProductCard } from '@/components/ui/ProductCard';
import { FilterBar } from '@/components/ui/FilterBar';

// Map DTOs to Domain Models when loading the page
const products: Product[] = rawProducts.map(mapProductDtoToDomain);

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== 'All') {
      result = result.filter(product => product.category === selectedCategory);
    }

    result = [...result].sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.price - b.price;
      } else {
        return b.price - a.price;
      }
    });

    return result;
  }, [selectedCategory, sortOrder]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Hardware Catalog</h1>
        <p className="text-slate-400">Find the best components and peripherals for your setup.</p>
      </div>

      <div className="mb-8 sticky top-20 z-30">
        <FilterBar 
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          No products found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
