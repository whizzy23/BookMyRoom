import React, { Suspense } from 'react';
import AnimatedLoader from './AnimatedLoader';

const SuspenseWrapper = ({ 
  children, 
  fallback = null,
  loaderVariant = 'spinner',
  loaderSize = 'lg',
  loaderText = 'Loading...',
  showLoaderText = true,
  className = 'min-h-screen flex items-center justify-center'
}) => {
  const defaultFallback = (
    <div className={className}>
      <AnimatedLoader
        variant={loaderVariant}
        size={loaderSize}
        text={loaderText}
        showText={showLoaderText}
      />
    </div>
  );

  return (
    <Suspense fallback={fallback || defaultFallback}>
      {children}
    </Suspense>
  );
};

export default SuspenseWrapper;

