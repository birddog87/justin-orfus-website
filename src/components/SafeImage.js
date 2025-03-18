'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function SafeImage({ src, alt, ...props }) {
  const [error, setError] = useState(false);
  
  // Fallback image to display if the main image fails to load
  const fallbackSrc = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iI2YxZjFmMSIvPjx0ZXh0IHg9IjQwMCIgeT0iMzAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMzAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5OTkiPkltYWdlIFBsYWNlaG9sZGVyPC90ZXh0Pjwvc3ZnPg==';
  
  return (
    <Image 
      src={error ? fallbackSrc : src} 
      alt={alt} 
      onError={() => setError(true)}
      {...props}
    />
  );
}
