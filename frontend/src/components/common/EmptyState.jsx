import React from 'react';
import { Sparkles } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Sparkles,
  title = 'Nothing found',
  description = 'Try adjusting your filters or exploring another category.',
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 bg-white/70 rounded-3xl border border-dashed border-blush-200">
      <div className="w-16 h-16 rounded-full bg-blush-50 border border-blush-200 flex items-center justify-center mb-4">
        <Icon className="w-7 h-7 text-blush-500" />
      </div>
      <h3 className="font-display text-2xl font-semibold text-ink-900 mb-2">{title}</h3>
      <p className="text-sm text-ink-500 max-w-md mb-6">{description}</p>
      {action}
    </div>
  );
}
