import React from 'react';

interface BrandMarkProps {
  variant?: 'principal' | 'horizontal' | 'symbol';
  tone?: 'light' | 'dark';
  className?: string;
  alt?: string;
}

/**
 * Componente oficial del logotipo de JARAGUA Hotel & Restaurante.
 * Respeta estrictamente el Manual de Identidad Gráfica 2026:
 * - Usa los trazos vectoriales exactos extraídos del manual oficial.
 * - Mantiene proporción original (sin estrujar, sin rotar, sin sombras).
 * - Tamaño mínimo 60px en versiones completas.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'horizontal',
  tone = 'light',
  className = 'h-10 w-auto',
  alt = 'JARAGUA Hotel & Restaurante',
}) => {
  const srcMap: Record<NonNullable<BrandMarkProps['variant']>, Record<'light' | 'dark', string>> = {
    principal: {
      light: '/brand/jaragua-principal-light.svg',
      dark: '/brand/jaragua-principal-dark.svg',
    },
    horizontal: {
      light: '/brand/jaragua-horizontal-light.svg',
      dark: '/brand/jaragua-horizontal-dark.svg',
    },
    symbol: {
      light: '/brand/jaragua-symbol-light.svg',
      dark: '/brand/jaragua-symbol.svg',
    },
  };

  return (
    <img
      src={srcMap[variant][tone]}
      alt={alt}
      draggable={false}
      className={`select-none object-contain ${variant !== 'symbol' ? 'min-w-[60px]' : ''} ${className}`}
    />
  );
};
