import React from 'react';
import { Sparkles } from 'lucide-react';

export default function LoadingSpinner({ label = 'Loading treasures...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-2 border-blush-200" />
        <div className="absolute inset-0 rounded-full border-2 border-t-gold-400 border-r-blush-400 animate-spin" />
        <Sparkles className="w-5 h-5 text-gold-500 absolute inset-0 m-auto" />
      </div>
      <p className="text-sm text-ink-500 font-medium tracking-wide">{label}</p>
    </div>
  );
}

export function ProductGridSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="rounded-3xl bg-white border border-cream-300/70 overflow-hidden p-3">
          <div className="aspect-square rounded-2xl skeleton mb-4" />
          <div className="h-3 w-1/3 rounded-full skeleton mb-2" />
          <div className="h-4 w-4/5 rounded-full skeleton mb-3" />
          <div className="h-8 w-full rounded-full skeleton" />
        </div>
      ))}
    </div>
  );
}
