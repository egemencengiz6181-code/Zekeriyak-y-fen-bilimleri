'use client';

import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Ön kayıt açılır penceresini (AnalysisModal) açan buton. */
export default function OpenFormButton({
  label = 'Ücretsiz Ön Görüşme Al',
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent('open-analysis-modal'))}
      className={cn(
        'group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#ec2027] hover:bg-[#c8191f] text-white font-semibold text-sm transition-all hover:scale-[1.03] active:scale-95 shadow-[0_0_20px_rgba(236,32,39,0.3)]',
        className
      )}
    >
      {label}
      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </button>
  );
}
