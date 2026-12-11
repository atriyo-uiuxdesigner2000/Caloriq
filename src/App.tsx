import { useEffect, useMemo, useState } from 'react';
import { CalculatorGuide } from './components/CalculatorGuide';
import { Header } from './components/Header';
import { InputPanel } from './components/InputPanel';
import { ResultsPanel } from './components/ResultsPanel';
import { CALCULATOR_PAGES, getPageConfigBySlug } from './data/calculatorPages';
import { CheckInEntry, GoalId, PlannerInputs } from './types/health';
import {
  ACTIVITY_OPTIONS,
  DEFAULT_INPUTS,
  GOAL_OPTIONS,
  LBS_PER_KG,
  computeHealthMetrics,
} from './utils/calculations';

const STORAGE_KEY = 'caloriq_planner_inputs_v2';
const CHECKINS_STORAGE_KEY = 'caloriq_checkin_log_v1';

function loadSavedInputs(initialSlug: string): PlannerInputs {
  const pageConfig = getPageConfigBySlug(initialSlug);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        ...DEFAULT_INPUTS,
        ...pageConfig.presetOverrides,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PlannerInputs>;
    const validGoal =
      GOAL_OPTIONS.find((g) => g.id === parsed.goalId)?.id ??
      DEFAULT_INPUTS.goalId;
    return {
      ...DEFAULT_INPUTS,
      ...parsed,
      goalId: validGoal,
      ...pageConfig.presetOverrides,
    };
  } catch {
    return {
      ...DEFAULT_INPUTS,
      ...pageConfig.presetOverrides,
    };
  }
}

function loadSavedCheckIns(): CheckInEntry[] {
  try {
    const raw = window.localStorage.getItem(CHECKINS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CheckInEntry[]) : [];
  } catch {
    return [];
  }
}

function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string
) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function App() {
  const [currentSlug, setCurrentSlug] = useState<string>(
    () => window.location.pathname || '/'
  );
  const [inputs, setInputs] = useState<PlannerInputs>(() =>
    loadSavedInputs(window.location.pathname || '/')
  );
  const [checkIns, setCheckIns] = useState<CheckInEntry[]>(loadSavedCheckIns);
  const [copied, setCopied] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const activePage = useMemo(
    () => getPageConfigBySlug(currentSlug),
    [currentSlug]
  );

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const nextSlug = window.location.pathname || '/';
      const nextPage = getPageConfigBySlug(nextSlug);
      setCurrentSlug(nextPage.slug);
      if (Object.keys(nextPage.presetOverrides).length > 0) {
        setInputs((prev) => ({
          ...prev,
          ...nextPage.presetOverrides,
        }));
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Dynamically sync title, OpenGraph, canonical URL, and Schema.org JSON-LD per sub-page
  useEffect(() => {
    document.title = activePage.metaTitle;
    upsertMetaTag('name', 'description', activePage.metaDescription);
    upsertMetaTag('property', 'og:title', activePage.metaTitle);
    upsertMetaTag('property', 'og:description', activePage.metaDescription);
    upsertMetaTag('name', 'twitter:title', activePage.metaTitle);
    upsertMetaTag('name', 'twitter:description', activePage.metaDescription);

    const canonicalUrl = window.location.origin + activePage.slug;
    upsertMetaTag('property', 'og:url', canonicalUrl);

    let canonicalLink = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: activePage.metaTitle,
          url: canonicalUrl,
          applicationCategory: 'HealthApplication',
          operatingSystem: 'All',
          description: activePage.metaDescription,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: activePage.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };

    let scriptEl = document.head.querySelector<HTMLScriptElement>(
      'script#caloriq-jsonld'
    );
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'caloriq-jsonld';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schemaData);
  }, [activePage]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(inputs));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [inputs]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CHECKINS_STORAGE_KEY,
        JSON.stringify(checkIns)
      );
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [checkIns]);

  const results = useMemo(() => computeHealthMetrics(inputs), [inputs]);

  const handleNavigate = (slug: string) => {
    const targetPage = getPageConfigBySlug(slug);
    if (window.location.pathname !== targetPage.slug) {
      window.history.pushState({}, '', targetPage.slug);
    }
    setCurrentSlug(targetPage.slug);
    if (Object.keys(targetPage.presetOverrides).length > 0) {
      setInputs((prev) => ({
        ...prev,
        ...targetPage.presetOverrides,
      }));
    }
  };

  const handleReset = () => {
    setInputs({
      ...DEFAULT_INPUTS,
      ...activePage.presetOverrides,
    });
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleGoalChange = (goalId: GoalId) => {
    setInputs((prev) => ({ ...prev, goalId }));
  };

  const handleBmiStandardChange = (
    bmiStandard: PlannerInputs['bmiStandard']
  ) => {
    setInputs((prev) => ({ ...prev, bmiStandard }));
  };

  const handleSaveCheckIn = () => {
    const now = new Date();
    const activeGoal =
      GOAL_OPTIONS.find((g) => g.id === inputs.goalId) ?? GOAL_OPTIONS[2];
    const weightKg = Math.round(results.weightKg * 10) / 10;
    const weightLbs = Math.round(results.weightKg * LBS_PER_KG * 10) / 10;

    const entry: CheckInEntry = {
      id: `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
      dateIso: now.toISOString(),
      dateLabel: now.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      weightKg,
      weightLbs,
      bmi: results.bmi.value,
      targetCalories: results.goalCalories,
      goalLabel: activeGoal.label,
    };

    setCheckIns((prev) => [entry, ...prev]);
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1800);
  };

  const handleDeleteCheckIn = (id: string) => {
    setCheckIns((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCheckIns = () => {
    setCheckIns([]);
    try {
      window.localStorage.removeItem(CHECKINS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopySummary = async () => {
    const activeActivity =
      ACTIVITY_OPTIONS.find((a) => a.id === inputs.activityId) ??
      ACTIVITY_OPTIONS[2];
    const activeGoal =
      GOAL_OPTIONS.find((g) => g.id === inputs.goalId) ?? GOAL_OPTIONS[2];

    const heightText =
      inputs.heightUnit === 'cm'
        ? `${Math.round(inputs.heightCm)} cm`
        : `${inputs.heightFeet} ft ${inputs.heightInches} in`;
    const formatWeight = (w: number) => {
      const r = Math.round(w * 10) / 10;
      return Number.isInteger(r) ? String(r) : r.toFixed(1);
    };
    const weightText =
      inputs.weightUnit === 'kg'
        ? `${formatWeight(inputs.weightKg)} kg`
        : `${formatWeight(inputs.weightLbs)} lbs`;

    const activeBmi = results.bmi.active;
    const healthyRange =
      inputs.weightUnit === 'kg'
        ? `${activeBmi.healthyMinKg.toFixed(1)} kg – ${activeBmi.healthyMaxKg.toFixed(1)} kg`
        : `${activeBmi.healthyMinLbs.toFixed(1)} lbs – ${activeBmi.healthyMaxLbs.toFixed(1)} lbs`;

    const summary = [
      'Caloriq — BMI & BMR Calorie Plan',
      `Profile: ${inputs.sex === 'male' ? 'Male' : 'Female'}, ${inputs.age} yrs · ${heightText} · ${weightText}`,
      `Activity: ${activeActivity.label} (×${activeActivity.multiplier})`,
      `BMI: ${results.bmi.value.toFixed(1)} · Indian (ICMR): ${results.bmi.icmr.categoryLabel} | Global WHO: ${results.bmi.who.categoryLabel}`,
      `Ideal Weight Range (${activeBmi.shortLabel}): ${healthyRange}`,
      `Resting Burn (BMR, ${results.bmrFormula}): ${results.bmr.toLocaleString('en-US')} kcal/day`,
      `Total Daily Burn (TDEE): ${results.tdee.toLocaleString('en-US')} kcal/day`,
      `Daily Calorie Target (${activeGoal.label}): ${results.goalCalories.toLocaleString('en-US')} kcal/day`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF8F5] text-[#1C1917]">
      <Header onNavigateHome={() => handleNavigate('/')} />

      <main className="mx-auto max-w-2xl px-4 py-5 pb-10 sm:px-6 sm:py-8 sm:pb-12 lg:max-w-6xl">
        {/* Clean Programmatic Variation Sub-Page Bar & Page Heading */}
        <div className="mb-6">
          <nav
            aria-label="Calculator variations"
            className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-stone-200/70 pb-1 text-xs sm:gap-x-5"
          >
            {CALCULATOR_PAGES.map((page) => {
              const isActive = page.slug === activePage.slug;
              return (
                <a
                  key={page.slug}
                  href={page.slug}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    if (
                      !e.metaKey &&
                      !e.ctrlKey &&
                      !e.shiftKey &&
                      !e.altKey &&
                      e.button === 0
                    ) {
                      e.preventDefault();
                      handleNavigate(page.slug);
                    }
                  }}
                  className={`relative inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    isActive
                      ? 'font-semibold text-[#0F766E] after:absolute after:right-0 after:-bottom-[5px] after:left-0 after:h-[2px] after:bg-[#0F766E]'
                      : 'font-medium text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {page.navLabel}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 sm:mt-5">
            <h1 className="text-xl font-bold tracking-tight text-[#1C1917] sm:text-2xl">
              {activePage.h1}
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E] sm:text-sm">
              {activePage.subtitle}
            </p>
          </div>
        </div>

        {/* Core Interactive Calculator */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[380px_1fr] lg:gap-8 xl:grid-cols-[410px_1fr]">
          <InputPanel
            inputs={inputs}
            leanBodyMassKg={results.leanBodyMassKg}
            leanBodyMassLbs={results.leanBodyMassLbs}
            onChange={setInputs}
            onReset={handleReset}
          />

          <ResultsPanel
            inputs={inputs}
            results={results}
            checkIns={checkIns}
            copied={copied}
            justSaved={justSaved}
            onBmiStandardChange={handleBmiStandardChange}
            onGoalChange={handleGoalChange}
            onSaveCheckIn={handleSaveCheckIn}
            onDeleteCheckIn={handleDeleteCheckIn}
            onClearCheckIns={handleClearCheckIns}
            onCopySummary={handleCopySummary}
          />
        </div>

        {/* Rich Below-the-Fold Guide, Formulas, FAQ & Sub-Page Directory */}
        <CalculatorGuide page={activePage} onNavigate={handleNavigate} />
      </main>
    </div>
  );
}
