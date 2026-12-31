'use client'

import Image, { ImageProps } from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface SmartImageProps extends Omit<ImageProps, 'onLoad' | 'onError'> {
  wrapperClassName?: string
  shimmerClassName?: string
  fallbackSrc?: string
}

/**
 * Network-resilient Image wrapper:
 * - Shows a smooth aquatic shimmer skeleton while loading (no blank gaps on slow 3G/Wi-Fi).
 * - Fades the photo in cleanly once decoded.
 * - Falls back gracefully if a single request fails (no broken-image icons).
 */
export default function SmartImage({
  src,
  alt,
  className,
  wrapperClassName,
  shimmerClassName,
  fallbackSrc = '/images/logo/midhula-farm-hut-logo.jpg',
  priority,
  loading,
  quality = 82,
  ...props
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false)
  const [errored, setErrored] = useState(false)

  const resolvedSrc = errored ? fallbackSrc : src

  return (
    <>
      {!loaded && (
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-0 img-shimmer pointer-events-none',
            shimmerClassName,
            wrapperClassName
          )}
        />
      )}
      <Image
        {...props}
        src={resolvedSrc}
        alt={alt}
        priority={priority}
        loading={priority ? undefined : (loading ?? 'lazy')}
        quality={quality}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!errored) {
            setErrored(true)
          }
          setLoaded(true)
        }}
        className={cn(
          'transition-opacity duration-500 ease-out',
          loaded ? 'opacity-100' : 'opacity-0',
          errored && 'object-contain bg-forest-950 p-6 opacity-80',
          className
        )}
      />
    </>
  )
}
