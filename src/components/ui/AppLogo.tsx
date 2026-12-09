'use client';

import React, { useState } from 'react';
import { Product } from '@/lib/types';

interface AppLogoProps {
  product: Pick<Product, 'id' | 'name' | 'color'> & { logoUrl?: string };
  className?: string;
  textClassName?: string;
}

/**
 * Renders the official app icon from /images/apps/{id}.png inside a Neo-Brutalist squircle,
 * falling back to the product's initial letter if the image fails to load.
 */
export default function AppLogo({
  product,
  className = 'w-12 h-12 rounded-2xl shadow-[2.5px_2.5px_0px_#1E293B]',
  textClassName = 'text-xl',
}: AppLogoProps) {
  const [imgError, setImgError] = useState(false);
  const src = product.logoUrl || `/images/apps/${product.id}.png`;
  const initialLetter = product.name.charAt(0).toUpperCase();

  return (
    <div
      className={`border-2 border-[#1E293B] flex items-center justify-center font-fun font-bold text-white overflow-hidden shrink-0 ${className}`}
      style={{ backgroundColor: product.color || '#FF6B95' }}
    >
      {!imgError ? (
        <img
          src={src}
          alt={`${product.name} logo`}
          className={src.endsWith('.svg') ? 'w-full h-full object-contain p-1.5' : 'w-full h-full object-cover'}
          loading="lazy"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className={textClassName}>{initialLetter}</span>
      )}
    </div>
  );
}
