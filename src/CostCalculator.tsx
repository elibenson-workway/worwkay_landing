/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import type { Translation } from "./i18n";
import { BUSINESS, PRICING, formatMoney } from "./site";

const LIMITS = {
  dailyCost: { min: 500, max: 15000, step: 100 },
  days: { min: 0.5, max: 20, step: 0.5 },
  plans: { min: 1, max: 20, step: 1 },
};
const DAILY_COST_PRESETS = [2000, 3000, 4000, 5000, 8000];

type Limits = { min: number; max: number; step: number };

function NumberField({
  id,
  label,
  help,
  value,
  onChange,
  limits,
  prefix,
  suffix,
  format,
}: {
  id: string;
  label: string;
  help: string;
  value: number;
  onChange: (value: number) => void;
  limits: Limits;
  prefix?: string;
  suffix?: string;
  format: (value: number) => string;
}) {
  // Raw text while typing, so the field can be empty or half-written.
  const [draft, setDraft] = useState<string | null>(null);
  const helpId = `${id}-help`;

  const handleText = (text: string) => {
    setDraft(text);
    const parsed = Number(text);
    if (text.trim() === "" || !Number.isFinite(parsed)) return;
    const whole = limits.step >= 1 ? Math.round(parsed) : parsed;
    onChange(Math.min(limits.max, Math.max(limits.min, whole)));
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-2">
        <label htmlFor={id} className="font-bold text-white">{label}</label>
        <div className="flex items-center gap-2 shrink-0 rounded-xl border border-slate-600 bg-slate-900 px-3 py-2 focus-within:border-amber-500">
          {prefix && <span className="text-sm font-semibold text-slate-400">{prefix}</span>}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            min={limits.min}
            max={limits.max}
            step={limits.step >= 1 ? 1 : "any"}
            value={draft ?? value}
            onChange={(e) => handleText(e.target.value)}
            onBlur={() => setDraft(null)}
            aria-describedby={helpId}
            className="no-spinner w-16 bg-transparent text-right text-lg font-bold text-white outline-none"
          />
          {suffix && <span className="text-sm font-semibold text-slate-400">{suffix}</span>}
        </div>
      </div>
      <p id={helpId} className="text-sm text-slate-400 mb-4">{help}</p>
      <input
        type="range"
        aria-label={label}
        aria-valuetext={format(value)}
        min={limits.min}
        max={limits.max}
        step={limits.step}
        value={value}
        onChange={(e) => {
          setDraft(null);
          onChange(Number(e.target.value));
        }}
        className="w-full accent-amber-500 cursor-pointer scheme-dark"
      />
      <div className="flex justify-between text-xs text-slate-400 mt-1">
        <span>{format(limits.min)}</span>
        <span>{format(limits.max)}</span>
      </div>
    </div>
  );
}

function CostBar({ label, value, max, className }: { label: string; value: number; max: number; className: string }) {
  return (
    <div>
      <div className="flex justify-between gap-4 text-sm font-bold text-white mb-2">
        <span>{label}</span>
        <span className="tabular-nums">{formatMoney(value)}</span>
      </div>
      <div className="h-4 rounded-full bg-slate-700 overflow-hidden">
        <div className={`h-full rounded-full ${className}`} style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  );
}

function Stat({ label, value, note, tone = "text-white" }: { label: string; value: string; note: string; tone?: string }) {
  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-700">
      <p className="text-sm font-semibold text-slate-400">{label}</p>
      <p className={`text-2xl font-display font-bold tabular-nums my-1 ${tone}`}>{value}</p>
      <p className="text-xs text-slate-400 leading-relaxed">{note}</p>
    </div>
  );
}

export default function CostCalculator({ t }: { t: Translation["calculator"] }) {
  const [dailyCost, setDailyCost] = useState(4000);
  const [days, setDays] = useState(6);
  const [plans, setPlans] = useState(2);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  const price = PRICING.total;
  const manualCost = Math.round(dailyCost * days);
  const saving = manualCost - price;
  const plansPerYear = plans * 12;
  const yearlySaving = saving * plansPerYear;
  // Rounded up so that taking longer than the figure shown always costs more than the plan.
  const breakEvenDays = Math.ceil((price / dailyCost) * 10) / 10;
  const yearlyDays = Math.round(days * plansPerYear * 10) / 10;
  const barMax = Math.max(manualCost, price);

  const outcome = saving > 0 ? "saves" : saving < 0 ? "costs" : "even";
  const verdict = t.verdict[outcome];
  const verdictText = verdict.text(formatMoney(manualCost), formatMoney(Math.abs(saving)));
  const savingTone = saving > 0 ? "text-green-400" : "text-white";

  const copySummary = async () => {
    const summary = [
      t.copySummary.title,
      `${t.dailyCost.label}: ${formatMoney(dailyCost)}`,
      `${t.days.label}: ${t.daysValue(days)}`,
      `${t.manualBar}: ${formatMoney(manualCost)}`,
      `${t.workwayBar}: ${formatMoney(price)} (${t.copySummary.taxIncluded})`,
      `${t.stats.saving}: ${formatMoney(saving)}`,
      `${t.stats.yearly}: ${formatMoney(yearlySaving)} · ${t.stats.yearlyNote(plans, plansPerYear)}`,
      t.copySummary.reviewNote,
      BUSINESS.site,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    setTimeout(() => setCopyState("idle"), 2500);
  };

  return (
    <section id="calculadora" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-3xl mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            {t.titlePre}<span className="text-amber-500">{t.titleHighlight}</span>{t.titlePost}
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-6">{t.subtitle}</p>
          <p className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 px-5 py-3 rounded-2xl border border-dashed border-amber-500/60 bg-amber-500/10">
            <span className="text-xl font-display font-bold">{t.price.main(formatMoney(PRICING.base))}</span>
            <span className="text-sm text-slate-300">{t.price.detail(formatMoney(price))}</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="p-6 sm:p-8 rounded-[2rem] bg-slate-800 border border-slate-700">
            <h3 className="text-2xl font-bold mb-2">{t.inputsHeading}</h3>
            <p className="text-slate-400 mb-8">{t.inputsSubtitle}</p>
            <div className="space-y-10">
              <div>
                <NumberField
                  id="calc-daily-cost"
                  label={t.dailyCost.label}
                  help={t.dailyCost.help}
                  value={dailyCost}
                  onChange={setDailyCost}
                  limits={LIMITS.dailyCost}
                  prefix="$"
                  format={formatMoney}
                />
                <div className="flex flex-wrap gap-2 mt-4">
                  {DAILY_COST_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      aria-pressed={dailyCost === preset}
                      onClick={() => setDailyCost(preset)}
                      className={`px-4 py-2 rounded-full border text-sm font-bold transition-colors ${
                        dailyCost === preset
                          ? "bg-amber-500 border-amber-500 text-slate-900"
                          : "border-slate-600 text-white hover:border-amber-500"
                      }`}
                    >
                      {t.perDay(formatMoney(preset))}
                    </button>
                  ))}
                </div>
              </div>
              <NumberField
                id="calc-days"
                label={t.days.label}
                help={t.days.help}
                value={days}
                onChange={setDays}
                limits={LIMITS.days}
                suffix={t.days.unit}
                format={t.daysValue}
              />
              <NumberField
                id="calc-plans"
                label={t.plans.label}
                help={t.plans.help}
                value={plans}
                onChange={setPlans}
                limits={LIMITS.plans}
                suffix={t.plans.unit}
                format={String}
              />
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-[2rem] bg-slate-800 border border-slate-700">
            <h3 className="text-2xl font-bold mb-2">{t.resultHeading}</h3>
            <p className="text-slate-400 mb-6">{t.resultSubtitle}</p>

            <div
              aria-live="polite"
              className={`p-5 rounded-2xl border mb-6 ${
                saving > 0 ? "bg-green-500/10 border-green-500/30" : "bg-slate-900 border-slate-600"
              }`}
            >
              <p className="text-lg font-bold mb-1">{verdict.title}</p>
              <p className="text-slate-200 leading-relaxed">{verdictText}</p>
            </div>

            <div className="space-y-5 mb-6">
              <CostBar label={t.manualBar} value={manualCost} max={barMax} className="bg-slate-400" />
              <CostBar label={t.workwayBar} value={price} max={barMax} className="bg-amber-500" />
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <Stat label={t.stats.saving} value={formatMoney(saving)} note={t.stats.savingNote(formatMoney(price))} tone={savingTone} />
              <Stat label={t.stats.breakEven} value={t.daysValue(breakEvenDays)} note={t.stats.breakEvenNote} />
              <Stat label={t.stats.yearly} value={formatMoney(yearlySaving)} note={t.stats.yearlyNote(plans, plansPerYear)} tone={savingTone} />
              <Stat label={t.stats.yearlyDays} value={t.daysValue(yearlyDays)} note={t.stats.yearlyDaysNote} />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href={BUSINESS.app} className="flex-1 text-center px-6 py-4 rounded-2xl bg-amber-500 text-slate-900 font-bold hover:bg-amber-600 transition-all">
                {t.cta}
              </a>
              <button
                type="button"
                onClick={copySummary}
                className="flex-1 px-6 py-4 rounded-2xl border-2 border-slate-600 font-bold hover:bg-white/5 transition-all"
              >
                <span aria-live="polite">{t.copy[copyState]}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {t.steps.map((step, i) => (
            <div key={step.title} className="p-6 rounded-[2rem] bg-slate-800 border border-slate-700">
              <p className="text-sm font-bold text-amber-400 mb-3">{i + 1}. {step.label}</p>
              <h3 className="text-lg font-bold mb-2">{step.title}</h3>
              <p className="text-slate-400 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        <p className="max-w-3xl text-sm text-slate-400 leading-relaxed">
          {t.disclaimer(formatMoney(PRICING.base), formatMoney(price))}
        </p>
      </div>
    </section>
  );
}
