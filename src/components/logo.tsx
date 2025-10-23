import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  variant = 'light', 
  size = 'md', 
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'h-8 w-auto',
    md: 'h-10 w-auto',
    lg: 'h-12 w-auto'
  };

  const textColor = variant === 'light' ? '#6F30D7' : '#FFFFFF';
  const accentColor = variant === 'light' ? '#8B5CF6' : '#A78BFA';

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <svg 
        className={sizeClasses[size]} 
        viewBox="0 0 40 40" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Geometric R shape with modern design */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={textColor} />
            <stop offset="100%" stopColor={accentColor} />
          </linearGradient>
        </defs>
        
        {/* Main R letter with geometric design */}
        <path
          d="M8 6 L8 34 L12 34 L12 22 L20 22 C24.4183 22 28 18.4183 28 14 C28 9.58172 24.4183 6 20 6 L8 6 Z M12 10 L20 10 C22.2091 10 24 11.7909 24 14 C24 16.2091 22.2091 18 20 18 L12 18 L12 10 Z"
          fill="url(#logoGradient)"
        />
        
        {/* Diagonal line extending from R */}
        <path
          d="M24 22 L32 34 L28 34 L21 24"
          fill="url(#logoGradient)"
        />
        
        {/* Tech accent dots */}
        <circle cx="32" cy="8" r="2" fill={accentColor} opacity="0.8" />
        <circle cx="36" cy="12" r="1.5" fill={accentColor} opacity="0.6" />
        <circle cx="34" cy="16" r="1" fill={accentColor} opacity="0.4" />
      </svg>
      
      <div className="flex flex-col">
        <span 
          className="font-heading font-bold text-lg leading-none tracking-tight"
          style={{ color: textColor }}
        >
          RayDesign
        </span>
        <span 
          className="font-body text-xs font-medium tracking-wide uppercase"
          style={{ color: variant === 'light' ? '#666666' : '#CCCCCC' }}
        >
          Technologies
        </span>
      </div>
    </div>
  );
};

export default Logo;