import { useState } from 'react';
import {
  AlertTriangle,
  BookmarkPlus,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Trash2,
  X,
} from 'lucide-react';
import {
  BmiStandard,
  CalculationResult,
  CheckInEntry,
  GoalId,
  PlannerInputs,
} from '../types/health';

interface ResultsPanelProps {
  inputs: PlannerInputs;
  results: CalculationResult;
  checkIns: CheckInEntry[];
  copied: boolean;
  justSaved: boolean;
  onBmiStandardChange: (standard: BmiStandard) => void;
  onGoalChange: (goalId: GoalId) => void;
  onSaveCheckIn: () => void;
  onDeleteCheckIn: (id: string) => void;
  onClearCheckIns: () => void;
  onCopySummary: () => void;
}

const TONE_STYLES = {
  emerald: {
    badge: 'bg-[#059669]/10 text-[#059669]',
    pinBg: 'bg-[#059669]',
  },
  amber: {
    badge: 'bg-[#D97706]/12 text-[#D97706]',
    pinBg: 'bg-[#D97706]',
  },
  rose: {
    badge: 'bg-[#B91C1C]/10 text-[#B91C1C]',
    pinBg: 'bg-[#B91C1C]',
  },
} as const;

export function ResultsPanel({
  inputs,
  results,
  checkIns,
  copied,
  justSaved,
  onBmiStandardChange,
  onGoalChange,
  onSaveCheckIn,
  onDeleteCheckIn,
  onClearCheckIns,
  onCopySummary,
}: ResultsPanelProps) {
  const [historyOpen, setHistoryOpen] = useState(false);

  const activeBmi = results.bmi.active;
  const activeTone = TONE_STYLES[activeBmi.tone];

  const formatNumber = (n: number) => n.toLocaleString('en-US');

  const healthyRangeText =
    inputs.weightUnit === 'kg'
      ? `${activeBmi.healthyMinKg.toFixed(1)} – ${activeBmi.healthyMaxKg.toFixed(1)} kg`
      : `${activeBmi.healthyMinLbs.toFixed(1)} – ${activeBmi.healthyMaxLbs.toFixed(1)} lbs`;

  const gaugeColsClass =
    activeBmi.standard === 'icmr'
      ? 'grid-cols-[25fr_25fr_20fr_30fr]'
      : 'grid-cols-[22fr_30fr_24fr_24fr]';

  const activeGoalGroup: 'lose' | 'maintain' | 'gain' =
    inputs.goalId === 'gentle_loss' || inputs.goalId === 'steady_loss'
      ? 'lose'
      : inputs.goalId === 'lean_gain'
      ? 'gain'
      : 'maintain';

  const handleGoalGroupClick = (group: 'lose' | 'maintain' | 'gain') => {
    if (group === 'lose') {
      if (inputs.goalId !== 'gentle_loss' && inputs.goalId !== 'steady_loss') {
        onGoalChange('gentle_loss');
      }
    } else if (group === 'maintain') {
      onGoalChange('maintain');
    } else {
      onGoalChange('lean_gain');
    }
  };

  return (
    <section
      aria-label="Live health and calorie results"
      className="min-w-0 min-h-fit rounded-2xl border border-[#E5E0D8] bg-white p-5 pb-8 sm:p-8 sm:pb-10"
    >
      {/* 1. Top Hero Metrics: Daily Calorie Target, BMI Score & Resting Burn (BMR) */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-stone-200/70">
        {/* Daily Calorie Target */}
        <div className="min-w-0 sm:pr-4">
          <div className="text-xs font-medium text-[#78716C]">
            Daily Calorie Target
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5 whitespace-nowrap">
            <span className="font-mono text-[28px] font-bold leading-none tracking-tight text-[#1C1917] tabular-nums sm:text-2xl xl:text-[28px]">
              {formatNumber(results.goalCalories)}
            </span>
            <span className="text-xs font-medium text-[#78716C] whitespace-nowrap">
              kcal/day
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
            {activeGoalGroup === 'maintain'
              ? 'Eat this much daily to maintain your current weight'
              : activeGoalGroup === 'lose'
              ? 'Eat this much daily to lose weight safely'
              : 'Eat this much daily to gain healthy weight'}
          </p>
          {activeGoalGroup !== 'maintain' && (
            <p className="mt-1 text-[11px] text-[#78716C] tabular-nums">
              Maintenance (TDEE): {formatNumber(results.tdee)} kcal/day
            </p>
          )}
        </div>

        {/* BMI Score */}
        <div className="min-w-0 border-t border-stone-200/70 pt-5 sm:border-t-0 sm:px-4 sm:pt-0">
          <div className="text-xs font-medium text-[#78716C]">BMI Score</div>
          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
            <span className="font-mono text-[28px] font-bold leading-none tracking-tight text-[#1C1917] tabular-nums sm:text-2xl xl:text-[28px]">
              {results.bmi.value.toFixed(1)}
            </span>
            <span
              className={`rounded-md px-2 py-0.5 text-xs font-semibold leading-tight whitespace-nowrap ${activeTone.badge}`}
            >
              {activeBmi.categoryLabel}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#57534E] tabular-nums">
            Ideal weight:{' '}
            <span className="font-mono font-medium text-[#059669]">
              {healthyRangeText}
            </span>
          </p>
        </div>

        {/* Resting Burn (BMR) */}
        <div className="min-w-0 border-t border-stone-200/70 pt-5 sm:border-t-0 sm:pl-4 sm:pt-0">
          <div className="text-xs font-medium text-[#78716C]">
            Resting Burn (BMR)
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5 whitespace-nowrap">
            <span className="font-mono text-[28px] font-bold leading-none tracking-tight text-[#1C1917] tabular-nums sm:text-2xl xl:text-[28px]">
              {formatNumber(results.bmr)}
            </span>
            <span className="text-xs font-medium text-[#78716C] whitespace-nowrap">
              kcal/day
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
            Calories burned at complete rest
            {results.bmrFormula === 'Katch-McArdle' && (
              <span className="text-[#78716C]"> · Katch-McArdle</span>
            )}
          </p>
        </div>
      </div>

      {/* 2. Visual BMI Scale Section */}
      <div className="mt-7 border-t border-stone-200/70 pt-7">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-[#57534E]">
            BMI Standard
          </span>

          <div
            role="radiogroup"
            aria-label="BMI clinical standard"
            className="inline-flex rounded-full bg-[#F4F1EC] p-0.5"
          >
            <button
              type="button"
              role="radio"
              aria-checked={inputs.bmiStandard === 'icmr'}
              onClick={() => onBmiStandardChange('icmr')}
              className={`min-h-[44px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                inputs.bmiStandard === 'icmr'
                  ? 'bg-[#0F766E] text-white font-semibold'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Indian (ICMR)
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={inputs.bmiStandard === 'who'}
              onClick={() => onBmiStandardChange('who')}
              className={`min-h-[44px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                inputs.bmiStandard === 'who'
                  ? 'bg-[#0F766E] text-white font-semibold'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Global WHO
            </button>
          </div>
        </div>

        <div className="relative py-1.5">
          <div
            className={`grid h-2 w-full overflow-hidden rounded-full ${gaugeColsClass}`}
            role="img"
            aria-label={`BMI gauge showing ${results.bmi.value.toFixed(
              1
            )} (${activeBmi.categoryLabel}) under ${activeBmi.standardLabel}`}
          >
            <div className="border-r border-white/80 bg-[#D97706]/65" />
            <div className="border-r border-white/80 bg-[#059669]/85" />
            <div className="border-r border-white/80 bg-[#D97706]/80" />
            <div className="bg-[#B91C1C]/70" />
          </div>

          {/* Live Marker Pin centered directly on the track */}
          <div
            className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ease-out"
            style={{ left: `${activeBmi.pointerPercent}%` }}
            aria-hidden="true"
          >
            <span
              className={`block h-4 w-4 rounded-full border-2 border-white shadow-sm ${activeTone.pinBg}`}
            />
          </div>
        </div>

        <div
          className={`mt-2 grid gap-1 text-[10px] leading-tight tabular-nums text-[#78716C] sm:text-[11px] ${gaugeColsClass}`}
        >
          <div>
            <strong className="block font-mono font-medium text-[#D97706]">
              {activeBmi.thresholds.underweight}
            </strong>
            <span>Underweight</span>
          </div>
          <div>
            <strong className="block font-mono font-medium text-[#059669]">
              {activeBmi.thresholds.normal}
            </strong>
            <span>Healthy</span>
          </div>
          <div>
            <strong className="block font-mono font-medium text-[#D97706]">
              {activeBmi.thresholds.overweight}
            </strong>
            <span>Overweight</span>
          </div>
          <div className="text-right">
            <strong className="block font-mono font-medium text-[#B91C1C]">
              {activeBmi.thresholds.obese}
            </strong>
            <span>High (Obese)</span>
          </div>
        </div>
      </div>

      {/* 3. Goal Selector & Timeline */}
      <div className="mt-7 border-t border-stone-200/70 pt-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs font-medium text-[#57534E]">Goal</span>

          <div
            role="radiogroup"
            aria-label="Weight goal"
            className="grid w-full grid-cols-3 rounded-full bg-[#F4F1EC] p-1 sm:inline-flex sm:w-fit"
          >
            {(
              [
                { id: 'lose', label: 'Lose' },
                { id: 'maintain', label: 'Maintain' },
                { id: 'gain', label: 'Gain' },
              ] as const
            ).map((item) => {
              const selected = activeGoalGroup === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleGoalGroupClick(item.id)}
                  className={`min-h-[44px] rounded-full px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] sm:px-5 ${
                    selected
                      ? 'bg-[#0F766E] text-white font-semibold'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-pace toggle only when Lose is active */}
        {activeGoalGroup === 'lose' && (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#78716C]">Fat loss pace</span>
            <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
              {(
                [
                  {
                    id: 'gentle_loss',
                    label: 'Gentle (~0.45 kg/wk · −500 kcal)',
                  },
                  {
                    id: 'steady_loss',
                    label: 'Mild (~0.25 kg/wk · −275 kcal)',
                  },
                ] as const
              ).map((pace) => {
                const selected = inputs.goalId === pace.id;
                return (
                  <button
                    key={pace.id}
                    type="button"
                    onClick={() => onGoalChange(pace.id)}
                    className={`inline-flex min-h-[44px] items-center transition-colors tabular-nums cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                      selected
                        ? 'font-semibold text-[#0F766E] underline decoration-[#0F766E]/40 underline-offset-4'
                        : 'text-[#78716C] hover:text-[#1C1917]'
                    }`}
                  >
                    {pace.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeGoalGroup === 'gain' && (
          <div className="mt-2.5 text-left text-xs text-[#78716C] tabular-nums sm:text-right">
            Lean Muscle Gain (+0.25 kg/wk · +275 kcal)
          </div>
        )}

        {/* Safety Guardrail Alert */}
        {results.safetyFloorEnforced && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-[#D97706]"
          >
            <AlertTriangle
              className="mt-0.5 h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            />
            <p className="tabular-nums">
              To keep you healthy, we kept your daily calorie target at the safe
              minimum of {formatNumber(results.safetyFloorKcal)} kcal/day for{' '}
              {inputs.sex === 'female' ? 'females' : 'males'} (instead of{' '}
              {formatNumber(results.rawGoalCalories)} kcal/day).
            </p>
          </div>
        )}

        <p className="mt-3 text-xs leading-relaxed text-[#57534E] tabular-nums">
          {results.timeline.message}
        </p>
      </div>

      {/* 4. Understated Actions & Collapsible Check-In History */}
      <div className="mt-7 border-t border-stone-200/70 pt-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={onSaveCheckIn}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0D655E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {justSaved ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Saved!
                </>
              ) : (
                <>
                  <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  Save Check-In
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onCopySummary}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#E5E0D8] bg-[#FAF8F5] px-4 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#CFC8BC] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[#059669]"
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-[#059669]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy
                    className="h-3.5 w-3.5 text-[#57534E]"
                    aria-hidden="true"
                  />
                  Copy Summary
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            aria-expanded={historyOpen}
            onClick={() => setHistoryOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-[#E5E0D8]/80 px-3 text-xs font-medium text-[#57534E] transition-colors hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] whitespace-nowrap cursor-pointer tabular-nums sm:w-auto sm:border-0 sm:px-1"
          >
            <span>View Saved History ({checkIns.length})</span>
            {historyOpen ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {historyOpen && (
          <div className="mt-5 border-t border-stone-200/70 pt-4">
            {checkIns.length === 0 ? (
              <p className="text-xs text-[#78716C]">
                No saved check-ins yet. Click Save Check-In to log today&apos;s
                weight, BMI, and target calories locally.
              </p>
            ) : (
              <div>
                <div className="mb-1 flex justify-end">
                  <button
                    type="button"
                    onClick={onClearCheckIns}
                    className="inline-flex min-h-[44px] items-center gap-1 px-2 text-xs font-medium text-[#78716C] transition-colors hover:text-[#B91C1C] cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                    Clear History
                  </button>
                </div>

                <div className="max-h-60 overflow-x-auto overflow-y-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-stone-200/70 text-[11px] font-medium text-[#78716C]">
                        <th className="py-2 pr-3 font-medium">Date</th>
                        <th className="py-2 px-3 text-right font-medium">
                          Weight
                        </th>
                        <th className="py-2 px-3 text-right font-medium">
                          BMI
                        </th>
                        <th className="py-2 px-3 text-right font-medium">
                          Target
                        </th>
                        <th className="py-2 pl-2 text-right font-medium">
                          <span className="sr-only">Delete</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200/60">
                      {checkIns.map((entry) => (
                        <tr key={entry.id}>
                          <td className="py-2 pr-3 text-[#1C1917] whitespace-nowrap">
                            {entry.dateLabel}
                          </td>
                          <td className="py-2 px-3 text-right font-mono text-[#1C1917] tabular-nums whitespace-nowrap">
                            {inputs.weightUnit === 'kg'
                              ? `${entry.weightKg.toFixed(1)} kg`
                              : `${entry.weightLbs.toFixed(1)} lbs`}
                          </td>
                          <td className="py-2 px-3 text-right font-mono text-[#57534E] tabular-nums whitespace-nowrap">
                            {entry.bmi.toFixed(1)}
                          </td>
                          <td className="py-2 px-3 text-right font-mono font-semibold text-[#0F766E] tabular-nums whitespace-nowrap">
                            {formatNumber(entry.targetCalories)} kcal
                          </td>
                          <td className="py-1 pl-1 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => onDeleteCheckIn(entry.id)}
                              aria-label={`Delete check-in from ${entry.dateLabel}`}
                              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#78716C] transition-colors hover:text-[#B91C1C] cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
