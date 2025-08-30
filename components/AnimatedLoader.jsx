import React from 'react';

const AnimatedLoader = ({ 
  variant = 'spinner', 
  size = 'md', 
  text = 'Loading...',
  showText = true,
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  };

  const renderLoader = () => {
    switch (variant) {
      case 'dots':
        return (
          <div className="flex space-x-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`${sizeClasses[size]} bg-primary-500 rounded-full animate-bounce`}
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        );

      case 'pulse':
        return (
          <div className={`${sizeClasses[size]} bg-primary-500 rounded-full animate-pulse`} />
        );

      case 'wave':
        return (
          <div className="flex space-x-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-2 bg-primary-500 rounded-full animate-pulse"
                style={{
                  height: `${(i + 1) * 8}px`,
                  animationDelay: `${i * 0.1}s`,
                  animationDuration: '1s'
                }}
              />
            ))}
          </div>
        );

      case 'ring':
        return (
          <div className={`${sizeClasses[size]} relative`}>
            <div className="absolute inset-0 border-4 border-primary-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        );

      case 'shimmer':
        return (
          <div className={`${sizeClasses[size]} bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 rounded-lg animate-pulse`}>
            <div className="w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
          </div>
        );

      case 'cube':
        return (
          <div className={`${sizeClasses[size]} relative transform rotate-45`}>
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="absolute w-1/2 h-1/2 bg-primary-500 animate-pulse"
                style={{
                  left: i % 2 === 0 ? '0' : '50%',
                  top: i < 2 ? '0' : '50%',
                  animationDelay: `${i * 0.1}s`
                }}
              />
            ))}
          </div>
        );

      default:
        return (
          <div className={`${sizeClasses[size]} relative`}>
            <div className="absolute inset-0 border-4 border-primary-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-2 border-4 border-primary-300 border-t-transparent rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          </div>
        );
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center space-y-4 ${className}`}>
      {renderLoader()}
      {showText && (
        <div className="text-center">
          <p className={`${textSizes[size]} font-semibold text-primary-600 mb-1`}>
            {text}
          </p>
          <div className="flex space-x-1 justify-center">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-1 h-1 bg-primary-400 rounded-full animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnimatedLoader;

