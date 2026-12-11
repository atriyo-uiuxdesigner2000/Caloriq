import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CALCULATOR_PAGES, CalculatorPageConfig } from '../data/calculatorPages';

interface CalculatorGuideProps {
  page: CalculatorPageConfig;
  onNavigate: (slug: string) => void;
}

export function CalculatorGuide({ page, onNavigate }: CalculatorGuideProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    setOpenFaqIndex(null);
  }, [page.slug]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    slug: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mt-6 sm:mt-8">
      <article className="rounded-2xl border border-[#E5E0D8] bg-white p-5 sm:p-6">
        {/* 1. Simple Guide + 3 Quick Steps */}
        <section aria-labelledby="guide-heading">
          <h2
            id="guide-heading"
            className="text-base font-bold tracking-tight text-[#1C1917] sm:text-lg"
          >
            {page.guideTitle}
          </h2>

          <div className="mt-2 space-y-2 text-xs leading-relaxed text-[#57534E] sm:text-[13px]">
            {page.guideParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-stone-200/70 pt-4 sm:grid-cols-3">
            {page.howItWorksSteps.map((step) => (
              <div key={step.title} className="min-w-0">
                <h3 className="text-xs font-semibold text-[#1C1917]">
                  {step.title}
                </h3>
                <p className="mt-0.5 text-[11px] leading-snug text-[#78716C]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Compact Formulas */}
        <section
          aria-labelledby="formulas-heading"
          className="mt-5 border-t border-stone-200/70 pt-4"
        >
          <h3
            id="formulas-heading"
            className="text-xs font-bold uppercase tracking-wider text-[#0F766E]"
          >
            Math Behind It
          </h3>

          <div className="mt-2 divide-y divide-stone-200/60">
            {page.formulas.map((formula) => (
              <div
                key={formula.title}
                className="flex flex-col gap-1 py-2 first:pt-1 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-[#1C1917]">
                    {formula.title}:{' '}
                  </span>
                  <span className="text-xs text-[#57534E]">
                    {formula.explanation}
                  </span>
                </div>
                <code className="w-fit shrink-0 rounded bg-[#FAF8F5] px-2 py-0.5 font-mono text-[11px] font-medium text-[#0F766E] tabular-nums">
                  {formula.equation}
                </code>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Compact FAQ */}
        <section
          aria-labelledby="faq-heading"
          className="mt-5 border-t border-stone-200/70 pt-4"
        >
          <h3
            id="faq-heading"
            className="text-xs font-bold uppercase tracking-wider text-[#0F766E]"
          >
            Quick Questions (FAQ)
          </h3>

          <div className="mt-1.5 divide-y divide-stone-200/60">
            {page.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-1 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqIndex((prev) => (prev === idx ? null : idx))
                    }
                    className="flex min-h-[44px] w-full items-center justify-between gap-3 py-1.5 text-left text-xs font-semibold text-[#1C1917] transition-colors hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 shrink-0 text-[#78716C] transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#0F766E]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-2 pr-5 text-xs leading-relaxed text-[#57534E]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Compact Other Calculators Links */}
        <nav
          aria-label="Specialized BMI and calorie calculators"
          className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-stone-200/70 pt-4 text-xs"
        >
          <span className="mr-1 font-semibold text-[#57534E]">More tools:</span>
          {CALCULATOR_PAGES.map((item) => {
            const active = item.slug === page.slug;
            return (
              <a
                key={item.slug}
                href={item.slug}
                onClick={(e) => handleLinkClick(e, item.slug)}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-md px-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                  active
                    ? 'bg-[#0F766E]/10 font-semibold text-[#0F766E]'
                    : 'text-[#57534E] hover:bg-[#FAF8F5] hover:text-[#1C1917]'
                }`}
              >
                {item.navLabel}
              </a>
            );
          })}
          <span className="ml-auto text-[11px] text-[#78716C]">
            For learning only · Not medical advice
          </span>
        </nav>
      </article>
    </div>
  );
}
