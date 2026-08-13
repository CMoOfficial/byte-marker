'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Product } from '@/types';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/hooks/useCart';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();

  return (
    <motion.div 
      className="group relative flex flex-col overflow-hidden rounded-xl bg-slate-900 shadow-lg"
      whileHover={{ y: -8, boxShadow: '0 20px 25px -5px rgba(59, 130, 246, 0.1), 0 8px 10px -6px rgba(59, 130, 246, 0.1)' }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', damping: 17, stiffness: 200 }}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-slate-800">
        <motion.div
          className="h-full w-full"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', damping: 20, stiffness: 150 }}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </motion.div>
        <div className="absolute top-2 right-2 rounded-full bg-slate-900/80 px-2 py-1 text-xs font-semibold text-blue-400 backdrop-blur-md border border-white/5">
          {product.category}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-bold text-white line-clamp-1 tracking-tight">{product.name}</h3>
        <p className="mt-1 text-sm text-slate-400 line-clamp-2 flex-1 leading-relaxed">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-white tracking-tight">
            ${product.price.toFixed(2)}
          </span>
          <Button onClick={() => addItem(product)} size="sm">
            Add to Cart
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
