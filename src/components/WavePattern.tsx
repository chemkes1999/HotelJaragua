import React from 'react';

interface WavePatternProps {
  variant?: 'negative' | 'positive';
  className?: string;
  flip?: boolean;
}

/**
 * Gráfica secundaria oficial (Manual de Identidad Gráfica 2026, pág. 11).
 * Texturas lineales orgánicas en versión negativa (sobre #132A43) y positiva (sobre #F2F0E8).
 */
export const WavePattern: React.FC<WavePatternProps> = ({
  variant = 'negative',
  className = '',
  flip = false,
}) => {
  const strokeColor = variant === 'negative' ? '#5CACA0' : '#5CACA0';
  const baseOpacity = variant === 'negative' ? 0.22 : 0.26;
  const lines = Array.from({ length: 22 }, (_, i) => i);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 420"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none animate-wave-slow ${flip ? '-scale-x-100' : ''} ${className}`}
    >
      {lines.map((i) => {
        const dy = i * 11;
        const c1y = 320 - i * 4.5;
        const c2y = 60 + i * 7.5;
        const endY = 180 + i * 6.5;
        const opacity = Math.max(0.05, baseOpacity - Math.abs(i - 10) * 0.012);
        return (
          <path
            key={i}
            d={`M -40 ${260 + dy} C 240 ${c1y + dy * 0.4}, 480 ${c2y + dy * 0.55}, 820 ${130 + dy * 0.65} S 1120 ${endY + dy * 0.45}, 1260 ${90 + dy * 0.7}`}
            stroke={strokeColor}
            strokeWidth={1.15}
            strokeOpacity={opacity}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
};
