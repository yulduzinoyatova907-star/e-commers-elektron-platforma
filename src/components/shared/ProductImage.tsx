'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface ProductImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  containerClassName?: string;
  zoomOnHover?: boolean;
  onClick?: () => void;
}

export function ProductImage({
  src,
  alt,
  fill = true,
  width,
  height,
  priority = false,
  sizes,
  className = '',
  containerClassName = '',
  zoomOnHover = false,
  onClick,
}: ProductImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const defaultSizes = fill
    ? sizes || '(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw'
    : sizes;

  return (
    <div
      className={`${fill ? 'absolute inset-0' : 'relative'} overflow-hidden ${containerClassName}`}
      onClick={onClick}
    >
      {isLoading && !hasError && (
        <div className="absolute inset-0 z-10 animate-shimmer" />
      )}

      {hasError ? (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-alt">
          <div className="text-center">
            <svg className="w-8 h-8 text-muted/40 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-muted/40">{alt.charAt(0)}</span>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoading ? 0 : 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className={`w-full h-full ${zoomOnHover ? 'group-hover:scale-110 transition-transform duration-500 ease-out' : ''}`}
        >
          <Image
            src={src}
            alt={alt}
            fill={fill}
            width={!fill ? width : undefined}
            height={!fill ? height : undefined}
            sizes={defaultSizes}
            priority={priority}
            loading={priority ? undefined : 'lazy'}
            onLoad={() => setIsLoading(false)}
            onError={() => { setIsLoading(false); setHasError(true); }}
            className={`object-cover ${className}`}
          />
        </motion.div>
      )}
    </div>
  );
}
