import React from 'react';

const VARIANTS = {
  blush: 'bg-blush-100 text-blush-700 border-blush-200',
  gold: 'bg-gold-100 text-gold-600 border-gold-300',
  cream: 'bg-cream-200 text-ink-700 border-cream-300',
  dark: 'bg-ink-900 text-white border-ink-900',
  green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  red: 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function Badge({ children, variant = 'blush', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide border ${VARIANTS[variant] || VARIANTS.blush} ${className}`}
    >
      {children}
    </span>
  );
}
