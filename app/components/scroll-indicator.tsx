'use client';

import { ChevronDown } from 'lucide-react';

export default function ScrollIndicator() {
  const handleScroll = () => {
    document.getElementById('full-experience')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={handleScroll}
      aria-label="Scroll to explore the full portfolio"
      className="group absolute bottom-7 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
    >
      <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase opacity-70 group-hover:opacity-100 transition-opacity">
        Scroll to explore
      </span>

      <span className="text-[10px] opacity-50">
        Discover the full experience
      </span>

      <div className="relative flex flex-col items-center">
        <div className="h-8 w-px bg-current opacity-30" />

        <ChevronDown size={22} strokeWidth={1.5} className="animate-bounce" />
      </div>
    </button>
  );
}
