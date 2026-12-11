import { ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onNavigateHome?: () => void;
}

export function Header({ onNavigateHome }: HeaderProps) {
  return (
    <header className="border-b border-stone-200/70 bg-[#FAF8F5]">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4 lg:max-w-6xl">
        <a
          href="/"
          onClick={(e) => {
            if (
              onNavigateHome &&
              !e.metaKey &&
              !e.ctrlKey &&
              !e.shiftKey &&
              !e.altKey &&
              e.button === 0
            ) {
              e.preventDefault();
              onNavigateHome();
            }
          }}
          className="inline-flex min-h-[44px] items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F766E] text-white"
            aria-hidden="true"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" />
              <path d="M12 8v4l2.5 2.5" />
              <path d="M8.5 4.8c2.2 1.1 4.8 1.1 7 0" />
            </svg>
          </span>
          <span className="text-xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap">
            Caloriq
          </span>
        </a>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E0D8] bg-white px-3 py-1.5 text-[11px] font-medium text-[#57534E] whitespace-nowrap shrink-0 sm:px-3.5 sm:text-xs">
          <ShieldCheck
            className="h-3.5 w-3.5 shrink-0 text-[#0F766E]"
            aria-hidden="true"
          />
          <span>100% Offline • Browser-Only</span>
        </div>
      </div>
    </header>
  );
}
