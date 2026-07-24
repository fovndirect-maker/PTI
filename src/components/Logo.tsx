import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark'; // 'light' for dark backgrounds (white text), 'dark' for light backgrounds (blue text)
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  className = 'h-10',
}) => {
  const isDarkBg = variant === 'light';
  const ptiTextColor = isDarkBg ? '#FFFFFF' : '#004B87';
  const subTextColor = isDarkBg ? '#FFFFFF' : '#004B87';
  const dividerColor = isDarkBg ? 'rgba(255, 255, 255, 0.45)' : '#004B87';

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 380 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
      >
        {/* Top Orange Sweeping Arc over pti */}
        <path
          d="M 62 20 C 95 4, 145 4, 175 20 C 145 10, 95 10, 62 20 Z"
          fill="#F68632"
        />

        {/* Lowercase 'p' */}
        <path
          d="M 12 28 H 32 V 40 C 38 31, 49 28, 60 28 C 78 28, 92 42, 92 60 C 92 78, 78 92, 60 92 C 49 92, 38 89, 32 80 V 116 H 12 V 28 Z M 52 46 C 44 46, 32 52, 32 60 C 32 68, 44 74, 52 74 C 60 74, 72 68, 72 60 C 72 52, 60 46, 52 46 Z"
          fill={ptiTextColor}
        />
        {/* Inner Orange Dot in 'p' */}
        <circle cx="52" cy="60" r="11.5" fill="#F68632" />

        {/* Lowercase 't' */}
        <path
          d="M 102 16 H 122 V 32 H 140 V 48 H 122 V 74 C 122 79, 126 82, 132 82 H 140 V 96 H 126 C 110 96, 102 87, 102 72 V 48 H 94 V 32 H 102 V 16 Z"
          fill={ptiTextColor}
        />

        {/* Lowercase 'i' */}
        <path
          d="M 152 32 H 172 V 96 H 152 V 32 Z"
          fill={ptiTextColor}
        />

        {/* Vertical Divider Line */}
        <line x1="198" y1="28" x2="198" y2="96" stroke={dividerColor} strokeWidth="3" strokeLinecap="round" />

        {/* People Trust Insurance Stacked */}
        <g fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="22">
          {/* Row 1: People */}
          <text x="218" y="46">
            <tspan fill="#F68632">P</tspan>
            <tspan fill={subTextColor}>eople</tspan>
          </text>
          {/* Row 2: Trust */}
          <text x="218" y="70">
            <tspan fill="#F68632">T</tspan>
            <tspan fill={subTextColor}>rust</tspan>
          </text>
          {/* Row 3: Insurance */}
          <text x="218" y="94">
            <tspan fill="#F68632">I</tspan>
            <tspan fill={subTextColor}>nsurance</tspan>
          </text>
        </g>
      </svg>
    </div>
  );
};
