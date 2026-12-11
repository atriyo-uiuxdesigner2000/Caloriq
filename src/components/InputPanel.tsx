import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  ActivityId,
  BiologicalSex,
  HeightUnit,
  PlannerInputs,
  WeightUnit,
} from '../types/health';
import {
  ACTIVITY_OPTIONS,
  cmToFeetInches,
  feetInchesToCm,
  kgToLbs,
  lbsToKg,
} from '../utils/calculations';

interface InputPanelProps {
  inputs: PlannerInputs;
  leanBodyMassKg: number | null;
  leanBodyMassLbs: number | null;
  onChange: (updater: (prev: PlannerInputs) => PlannerInputs) => void;
  onReset: () => void;
}

export function InputPanel({
  inputs,
  leanBodyMassKg,
  leanBodyMassLbs,
  onChange,
  onReset,
}: InputPanelProps) {
  const [ageDraft, setAgeDraft] = useState(String(inputs.age));
  const [cmDraft, setCmDraft] = useState(String(inputs.heightCm));
  const [feetDraft, setFeetDraft] = useState(String(inputs.heightFeet));
  const [inchesDraft, setInchesDraft] = useState(String(inputs.heightInches));
  const [kgDraft, setKgDraft] = useState(String(inputs.weightKg));
  const [lbsDraft, setLbsDraft] = useState(String(inputs.weightLbs));
  const [bodyFatDraft, setBodyFatDraft] = useState(String(inputs.bodyFatPct));

  useEffect(() => {
    setAgeDraft(String(inputs.age));
  }, [inputs.age]);

  useEffect(() => {
    setCmDraft(String(inputs.heightCm));
  }, [inputs.heightCm]);

  useEffect(() => {
    setFeetDraft(String(inputs.heightFeet));
    setInchesDraft(String(inputs.heightInches));
  }, [inputs.heightFeet, inputs.heightInches]);

  useEffect(() => {
    setKgDraft(String(inputs.weightKg));
  }, [inputs.weightKg]);

  useEffect(() => {
    setLbsDraft(String(inputs.weightLbs));
  }, [inputs.weightLbs]);

  useEffect(() => {
    setBodyFatDraft(String(inputs.bodyFatPct));
  }, [inputs.bodyFatPct]);

  const activeActivity =
    ACTIVITY_OPTIONS.find((a) => a.id === inputs.activityId) ??
    ACTIVITY_OPTIONS[2];

  const handleSexChange = (sex: BiologicalSex) => {
    onChange((prev) => ({ ...prev, sex }));
  };

  const handleAgeInput = (raw: string) => {
    setAgeDraft(raw);
    const parsed = Number(raw);
    if (raw.trim() !== '' && Number.isFinite(parsed)) {
      const clamped = Math.max(18, Math.min(80, Math.round(parsed)));
      onChange((prev) => ({ ...prev, age: clamped }));
    }
  };

  const handleAgeBlur = () => {
    const parsed = Number(ageDraft);
    const clamped = Number.isFinite(parsed)
      ? Math.max(18, Math.min(80, Math.round(parsed)))
      : 30;
    setAgeDraft(String(clamped));
    onChange((prev) => ({ ...prev, age: clamped }));
  };

  const handleHeightUnitToggle = (nextUnit: HeightUnit) => {
    if (nextUnit === inputs.heightUnit) return;
    onChange((prev) => {
      if (nextUnit === 'cm') {
        const convertedCm = feetInchesToCm(prev.heightFeet, prev.heightInches);
        return {
          ...prev,
          heightUnit: 'cm',
          heightCm: convertedCm,
        };
      }
      const { feet, inches } = cmToFeetInches(prev.heightCm);
      return {
        ...prev,
        heightUnit: 'ft_in',
        heightFeet: feet,
        heightInches: inches,
      };
    });
  };

  const handleCmInput = (raw: string) => {
    setCmDraft(raw);
    const parsed = Number(raw);
    if (raw.trim() !== '' && Number.isFinite(parsed) && parsed > 0) {
      const { feet, inches } = cmToFeetInches(parsed);
      onChange((prev) => ({
        ...prev,
        heightCm: parsed,
        heightFeet: feet,
        heightInches: inches,
      }));
    }
  };

  const handleCmBlur = () => {
    const parsed = Number(cmDraft);
    const clamped = Number.isFinite(parsed)
      ? Math.max(100, Math.min(250, Math.round(parsed)))
      : 173;
    const { feet, inches } = cmToFeetInches(clamped);
    setCmDraft(String(clamped));
    onChange((prev) => ({
      ...prev,
      heightCm: clamped,
      heightFeet: feet,
      heightInches: inches,
    }));
  };

  const handleFeetInput = (raw: string) => {
    setFeetDraft(raw);
    const parsed = Number(raw);
    if (raw.trim() !== '' && Number.isFinite(parsed) && parsed >= 0) {
      const safeFeet = Math.max(3, Math.min(8, Math.floor(parsed)));
      const convertedCm = feetInchesToCm(safeFeet, inputs.heightInches);
      onChange((prev) => ({
        ...prev,
        heightFeet: safeFeet,
        heightCm: convertedCm,
      }));
    }
  };

  const handleFeetBlur = () => {
    const parsed = Number(feetDraft);
    const clamped = Number.isFinite(parsed)
      ? Math.max(3, Math.min(8, Math.floor(parsed)))
      : 5;
    const convertedCm = feetInchesToCm(clamped, inputs.heightInches);
    setFeetDraft(String(clamped));
    onChange((prev) => ({
      ...prev,
      heightFeet: clamped,
      heightCm: convertedCm,
    }));
  };

  const handleInchesInput = (raw: string) => {
    setInchesDraft(raw);
    const parsed = Number(raw);
    if (raw.trim() !== '' && Number.isFinite(parsed) && parsed >= 0) {
      const safeInches = Math.max(0, Math.min(11, Math.round(parsed)));
      const convertedCm = feetInchesToCm(inputs.heightFeet, safeInches);
      onChange((prev) => ({
        ...prev,
        heightInches: safeInches,
        heightCm: convertedCm,
      }));
    }
  };

  const handleInchesBlur = () => {
    const parsed = Number(inchesDraft);
    const clamped = Number.isFinite(parsed)
      ? Math.max(0, Math.min(11, Math.round(parsed)))
      : 0;
    const convertedCm = feetInchesToCm(inputs.heightFeet, clamped);
    setInchesDraft(String(clamped));
    onChange((prev) => ({
      ...prev,
      heightInches: clamped,
      heightCm: convertedCm,
    }));
  };

  const handleWeightUnitToggle = (nextUnit: WeightUnit) => {
    if (nextUnit === inputs.weightUnit) return;
    onChange((prev) => {
      if (nextUnit === 'kg') {
        const convertedKg = lbsToKg(prev.weightLbs);
        return {
          ...prev,
          weightUnit: 'kg',
          weightKg: convertedKg,
        };
      }
      const convertedLbs = kgToLbs(prev.weightKg);
      return {
        ...prev,
        weightUnit: 'lbs',
        weightLbs: convertedLbs,
      };
    });
  };

  const handleWeightInput = (raw: string) => {
    if (inputs.weightUnit === 'kg') {
      setKgDraft(raw);
      const parsed = Number(raw);
      if (raw.trim() !== '' && Number.isFinite(parsed) && parsed > 0) {
        onChange((prev) => ({
          ...prev,
          weightKg: parsed,
          weightLbs: kgToLbs(parsed),
        }));
      }
    } else {
      setLbsDraft(raw);
      const parsed = Number(raw);
      if (raw.trim() !== '' && Number.isFinite(parsed) && parsed > 0) {
        onChange((prev) => ({
          ...prev,
          weightLbs: parsed,
          weightKg: lbsToKg(parsed),
        }));
      }
    }
  };

  const handleWeightBlur = () => {
    if (inputs.weightUnit === 'kg') {
      const parsed = Number(kgDraft);
      const clamped = Number.isFinite(parsed)
        ? Math.max(30, Math.min(300, Math.round(parsed * 10) / 10))
        : 70;
      setKgDraft(String(clamped));
      onChange((prev) => ({
        ...prev,
        weightKg: clamped,
        weightLbs: kgToLbs(clamped),
      }));
    } else {
      const parsed = Number(lbsDraft);
      const clamped = Number.isFinite(parsed)
        ? Math.max(66, Math.min(660, Math.round(parsed * 10) / 10))
        : 160;
      setLbsDraft(String(clamped));
      onChange((prev) => ({
        ...prev,
        weightLbs: clamped,
        weightKg: lbsToKg(clamped),
      }));
    }
  };

  const handleActivityChange = (activityId: ActivityId) => {
    onChange((prev) => ({ ...prev, activityId }));
  };

  const handleBodyFatToggle = () => {
    onChange((prev) => ({ ...prev, useBodyFat: !prev.useBodyFat }));
  };

  const handleBodyFatInput = (raw: string) => {
    setBodyFatDraft(raw);
    const parsed = Number(raw);
    if (raw.trim() !== '' && Number.isFinite(parsed)) {
      const clamped = Math.max(3, Math.min(60, Math.round(parsed * 10) / 10));
      onChange((prev) => ({ ...prev, bodyFatPct: clamped }));
    }
  };

  const handleBodyFatBlur = () => {
    const parsed = Number(bodyFatDraft);
    const clamped = Number.isFinite(parsed)
      ? Math.max(3, Math.min(60, Math.round(parsed * 10) / 10))
      : 18;
    setBodyFatDraft(String(clamped));
    onChange((prev) => ({ ...prev, bodyFatPct: clamped }));
  };

  const ageSliderProgress = ((inputs.age - 18) / (80 - 18)) * 100;

  return (
    <section
      aria-label="Personal metrics and activity inputs"
      className="min-w-0 rounded-2xl border border-[#E5E0D8] bg-white p-5 pb-8 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4 border-b border-stone-200/70 pb-3.5">
        <h2 className="text-base font-semibold tracking-tight text-[#1C1917]">
          Your Details
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[44px] items-center px-2 text-xs font-medium text-[#78716C] transition-colors hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] cursor-pointer"
        >
          Reset
        </button>
      </div>

      <div className="mt-5 space-y-6">
        {/* Sex & Age Symmetrical Row */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <span className="mb-2 block text-xs font-medium text-[#57534E]">
              Gender
            </span>
            <div
              role="radiogroup"
              aria-label="Gender"
              className="grid grid-cols-2 gap-1 rounded-full bg-[#F4F1EC] p-1"
            >
              {(['male', 'female'] as const).map((sex) => {
                const active = inputs.sex === sex;
                return (
                  <button
                    key={sex}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => handleSexChange(sex)}
                    className={`min-h-[44px] rounded-full px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                      active
                        ? 'bg-[#0F766E] text-white font-semibold'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {sex === 'male' ? 'Male' : 'Female'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0">
            <div className="mb-2 flex items-center justify-between gap-2">
              <label
                htmlFor="caloriq-age-input"
                className="text-xs font-medium text-[#57534E]"
              >
                Age
              </label>
              <div className="flex items-center gap-1">
                <input
                  id="caloriq-age-input"
                  type="number"
                  inputMode="numeric"
                  min={18}
                  max={80}
                  value={ageDraft}
                  onChange={(e) => handleAgeInput(e.target.value)}
                  onBlur={handleAgeBlur}
                  className="min-h-[44px] w-14 border-b border-[#E5E0D8] bg-transparent pb-0.5 text-right font-mono text-base font-semibold text-[#1C1917] tabular-nums focus:border-[#0F766E] focus:outline-none"
                />
                <span className="text-xs text-[#78716C]">yrs</span>
              </div>
            </div>
            <div className="relative flex min-h-[44px] items-center">
              <div
                className="pointer-events-none absolute inset-x-0 h-1.5 overflow-hidden rounded-full bg-[#E5E0D8]"
                aria-hidden="true"
              >
                <div
                  className="h-full bg-[#0F766E]"
                  style={{ width: `${ageSliderProgress}%` }}
                />
              </div>
              <input
                type="range"
                aria-label="Age slider"
                min={18}
                max={80}
                value={inputs.age}
                onChange={(e) => handleAgeInput(e.target.value)}
                className="caloriq-slider relative z-10 w-full cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Height & Weight Symmetrical Grid with Clean Pill Toggles */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <div className="mb-2 flex items-center justify-between gap-2">
              <label
                htmlFor={
                  inputs.heightUnit === 'cm'
                    ? 'caloriq-height-cm'
                    : 'caloriq-height-ft'
                }
                className="text-xs font-medium text-[#57534E]"
              >
                Height
              </label>
              <div
                role="group"
                aria-label="Height unit"
                className="inline-flex rounded-full bg-[#F4F1EC] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => handleHeightUnitToggle('ft_in')}
                  className={`min-h-[44px] rounded-full px-2.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    inputs.heightUnit === 'ft_in'
                      ? 'bg-white text-[#0F766E] font-semibold'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  ft/in
                </button>
                <button
                  type="button"
                  onClick={() => handleHeightUnitToggle('cm')}
                  className={`min-h-[44px] rounded-full px-2.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    inputs.heightUnit === 'cm'
                      ? 'bg-white text-[#0F766E] font-semibold'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  cm
                </button>
              </div>
            </div>

            {inputs.heightUnit === 'ft_in' ? (
              <div className="grid grid-cols-2 gap-2">
                <div className="relative flex min-w-0 items-center">
                  <input
                    id="caloriq-height-ft"
                    type="number"
                    inputMode="numeric"
                    min={3}
                    max={8}
                    aria-label="Height in feet"
                    value={feetDraft}
                    onChange={(e) => handleFeetInput(e.target.value)}
                    onBlur={handleFeetBlur}
                    className="min-h-[44px] w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] py-2 pl-3 pr-7 font-mono text-base font-semibold text-[#1C1917] tabular-nums transition-colors focus:border-[#0F766E] focus:bg-white focus:outline-none"
                  />
                  <span className="pointer-events-none absolute right-2.5 text-xs text-[#78716C]">
                    ft
                  </span>
                </div>
                <div className="relative flex min-w-0 items-center">
                  <input
                    id="caloriq-height-in"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={11}
                    aria-label="Height in inches"
                    value={inchesDraft}
                    onChange={(e) => handleInchesInput(e.target.value)}
                    onBlur={handleInchesBlur}
                    className="min-h-[44px] w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] py-2 pl-3 pr-7 font-mono text-base font-semibold text-[#1C1917] tabular-nums transition-colors focus:border-[#0F766E] focus:bg-white focus:outline-none"
                  />
                  <span className="pointer-events-none absolute right-2.5 text-xs text-[#78716C]">
                    in
                  </span>
                </div>
              </div>
            ) : (
              <div className="relative flex items-center">
                <input
                  id="caloriq-height-cm"
                  type="number"
                  inputMode="decimal"
                  min={100}
                  max={250}
                  aria-label="Height in centimeters"
                  value={cmDraft}
                  onChange={(e) => handleCmInput(e.target.value)}
                  onBlur={handleCmBlur}
                  className="min-h-[44px] w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] py-2 pl-3.5 pr-9 font-mono text-base font-semibold text-[#1C1917] tabular-nums transition-colors focus:border-[#0F766E] focus:bg-white focus:outline-none"
                />
                <span className="pointer-events-none absolute right-3 text-xs text-[#78716C]">
                  cm
                </span>
              </div>
            )}
          </div>

          <div className="min-w-0">
            <div className="mb-2 flex items-center justify-between gap-2">
              <label
                htmlFor="caloriq-weight-input"
                className="text-xs font-medium text-[#57534E]"
              >
                Weight
              </label>
              <div
                role="group"
                aria-label="Weight unit"
                className="inline-flex rounded-full bg-[#F4F1EC] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => handleWeightUnitToggle('kg')}
                  className={`min-h-[44px] rounded-full px-2.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    inputs.weightUnit === 'kg'
                      ? 'bg-white text-[#0F766E] font-semibold'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  kg
                </button>
                <button
                  type="button"
                  onClick={() => handleWeightUnitToggle('lbs')}
                  className={`min-h-[44px] rounded-full px-2.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    inputs.weightUnit === 'lbs'
                      ? 'bg-white text-[#0F766E] font-semibold'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  lbs
                </button>
              </div>
            </div>

            <div className="relative flex items-center">
              <input
                id="caloriq-weight-input"
                type="number"
                inputMode="decimal"
                step="0.1"
                min={inputs.weightUnit === 'kg' ? 30 : 66}
                max={inputs.weightUnit === 'kg' ? 300 : 660}
                value={inputs.weightUnit === 'kg' ? kgDraft : lbsDraft}
                onChange={(e) => handleWeightInput(e.target.value)}
                onBlur={handleWeightBlur}
                className="min-h-[44px] w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] py-2 pl-3.5 pr-10 font-mono text-base font-semibold text-[#1C1917] tabular-nums transition-colors focus:border-[#0F766E] focus:bg-white focus:outline-none"
              />
              <span className="pointer-events-none absolute right-3 text-xs text-[#78716C]">
                {inputs.weightUnit}
              </span>
            </div>
          </div>
        </div>

        {/* Sleek Activity Level Dropdown Selector */}
        <div className="border-t border-stone-200/70 pt-5">
          <label
            htmlFor="caloriq-activity-select"
            className="mb-2 block text-xs font-medium text-[#57534E]"
          >
            Activity Level
          </label>
          <div className="relative">
            <select
              id="caloriq-activity-select"
              value={inputs.activityId}
              onChange={(e) =>
                handleActivityChange(e.target.value as ActivityId)
              }
              className="min-h-[44px] w-full appearance-none rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] py-2.5 pl-3.5 pr-10 text-base font-medium text-[#1C1917] transition-colors focus:border-[#0F766E] focus:bg-white focus:outline-none cursor-pointer"
            >
              {ACTIVITY_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label} (×{option.multiplier})
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-xs text-[#78716C]">
            {activeActivity.description}
          </p>
        </div>

        {/* Hidden-by-Default Body Fat % Text Link */}
        <div className="border-t border-stone-200/70 pt-3">
          {!inputs.useBodyFat ? (
            <button
              type="button"
              onClick={handleBodyFatToggle}
              className="inline-flex min-h-[44px] items-center text-xs font-medium text-[#0F766E] transition-colors hover:text-[#0D655E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] cursor-pointer"
            >
              + Add Body Fat % (if you know it)
            </button>
          ) : (
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="caloriq-bodyfat-input"
                  className="text-xs font-medium text-[#57534E]"
                >
                  Body Fat % (if you know it)
                </label>
                <button
                  type="button"
                  onClick={handleBodyFatToggle}
                  className="inline-flex min-h-[44px] items-center px-1 text-xs font-medium text-[#78716C] transition-colors hover:text-[#1C1917] cursor-pointer"
                >
                  Remove
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative flex min-h-[44px] flex-1 items-center">
                  <div
                    className="pointer-events-none absolute inset-x-0 h-1.5 overflow-hidden rounded-full bg-[#E5E0D8]"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full bg-[#0F766E]"
                      style={{
                        width: `${
                          ((Math.max(4, Math.min(55, inputs.bodyFatPct)) - 4) /
                            (55 - 4)) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                  <input
                    type="range"
                    aria-label="Body fat percentage slider"
                    min={4}
                    max={55}
                    step={0.5}
                    value={Math.max(4, Math.min(55, inputs.bodyFatPct))}
                    onChange={(e) => handleBodyFatInput(e.target.value)}
                    className="caloriq-slider relative z-10 w-full cursor-pointer"
                  />
                </div>

                <div className="relative flex items-center">
                  <input
                    id="caloriq-bodyfat-input"
                    type="number"
                    inputMode="decimal"
                    step="0.5"
                    min={3}
                    max={60}
                    value={bodyFatDraft}
                    onChange={(e) => handleBodyFatInput(e.target.value)}
                    onBlur={handleBodyFatBlur}
                    className="min-h-[44px] w-20 rounded-lg border border-[#E5E0D8] bg-[#FAF8F5] py-1.5 pl-2.5 pr-6 text-right font-mono text-base font-semibold text-[#1C1917] tabular-nums focus:border-[#0F766E] focus:bg-white focus:outline-none"
                  />
                  <span className="pointer-events-none absolute right-2 text-xs text-[#78716C]">
                    %
                  </span>
                </div>
              </div>

              {leanBodyMassKg !== null && leanBodyMassLbs !== null && (
                <p className="text-xs text-[#78716C] tabular-nums">
                  Lean mass:{' '}
                  <span className="font-mono font-medium text-[#0F766E]">
                    {inputs.weightUnit === 'kg'
                      ? `${leanBodyMassKg} kg`
                      : `${leanBodyMassLbs} lbs`}
                  </span>
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
