'use client';

import React, { useEffect, useState } from 'react';

interface TransparentLogoProps {
  src?: string;
  alt: string;
  className?: string;
  height?: number;
}

export function TransparentLogo({ src = '/images/logo.jfif', alt, className = '', height = 48 }: TransparentLogoProps) {
  const [processedSrc, setProcessedSrc] = useState<string>(src);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      ctx.drawImage(img, 0, 0);

      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      let minX = canvas.width;
      let minY = canvas.height;
      let maxX = 0;
      let maxY = 0;

      // 1. Remove near-white background (> 238) and find bounding box of actual logo content
      for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
          const idx = (y * canvas.width + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          // Check if pixel is near white background
          if (r > 238 && g > 238 && b > 238) {
            data[idx + 3] = 0; // Transparent
          } else {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);

      // Add small safe padding
      const padding = 12;
      minX = Math.max(0, minX - padding);
      minY = Math.max(0, minY - padding);
      maxX = Math.min(canvas.width, maxX + padding);
      maxY = Math.min(canvas.height, maxY + padding);

      const width = maxX - minX;
      const heightBox = maxY - minY;

      if (width > 0 && heightBox > 0) {
        const croppedCanvas = document.createElement('canvas');
        croppedCanvas.width = width;
        croppedCanvas.height = heightBox;
        const croppedCtx = croppedCanvas.getContext('2d');
        if (croppedCtx) {
          croppedCtx.drawImage(canvas, minX, minY, width, heightBox, 0, 0, width, heightBox);
          setProcessedSrc(croppedCanvas.toDataURL('image/png'));
        }
      }
    };
  }, [src]);

  return (
    <img
      src={processedSrc}
      alt={alt}
      style={{ height: `${height}px`, width: 'auto' }}
      className={`object-contain transition-all ${className}`}
    />
  );
}
