import React from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  Clock,
  Flag,
  LayoutGrid,
  ShieldAlert,
} from 'lucide-react';
import { formatExamTimerMmSs } from '../../utils/cardiologyExamShared';

export interface CardiologyExamHeaderBarProps {
  title: string;
  currentIndex: number;
  totalQuestions: number;
  answeredCount: number;
  flaggedCount: number;
  isCurrentFlagged: boolean;
  timed: boolean;
  remainingSeconds: number | null;
  deliveryMode: 'exam' | 'tutor';
  policyLabel?: string;
  isAdminPreview?: boolean;
  onToggleFlag: () => void;
  onOpenNavigator: () => void;
  onRequestSubmit: () => void;
  submitDisabled?: boolean;
}

/**
 * Cross-modality shared mobile-first sticky examination header bar (Phase 4E Sections 26 & 29).
 * Enforces >=44px primary touch targets, compact progress + timer display, and clear Admin Preview indicator.
 */
export function CardiologyExamHeaderBar({
  title,
  currentIndex,
  totalQuestions,
  answeredCount,
  flaggedCount,
  isCurrentFlagged,
  timed,
  remainingSeconds,
  deliveryMode,
  policyLabel,
  isAdminPreview = false,
  onToggleFlag,
  onOpenNavigator,
  onRequestSubmit,
  submitDisabled = false,
}: CardiologyExamHeaderBarProps) {
  const isLowTime = timed && remainingSeconds !== null && remainingSeconds <= 120;

  return (
    <div className="sticky top-0 z-20 bg-white/95 dark:bg-[#0D1B30]/95 backdrop-blur border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Title + Progress + Badges */}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm font-bold font-display text-[#0B1F3A] dark:text-white truncate">
              {title}
            </h2>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              {deliveryMode === 'exam' ? 'Exam Mode' : 'Tutor Mode'}
            </span>
            {isAdminPreview && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                <ShieldAlert className="w-3 h-3" />
                Admin Preview (Excluded from Analytics)
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 dark:text-slate-400">
            <span className="font-mono tabular-nums font-semibold text-[#0B1F3A] dark:text-slate-200">
              Q {Math.min(currentIndex + 1, Math.max(1, totalQuestions))} / {totalQuestions}
            </span>
            <span className="font-mono tabular-nums">
              Answered: {answeredCount}/{totalQuestions}
            </span>
            {flaggedCount > 0 && (
              <span className="font-mono tabular-nums text-amber-700 dark:text-amber-300">
                Flagged: {flaggedCount}
              </span>
            )}
            {policyLabel && (
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-300">
                <Calculator className="w-3 h-3 shrink-0" />
                <span className="truncate max-w-[260px]">{policyLabel}</span>
              </span>
            )}
          </div>
        </div>

        {/* Right: Timer + Touch-Friendly Action Buttons (>=44px) */}
        <div className="flex flex-wrap items-center gap-2">
          {timed && remainingSeconds !== null && (
            <div
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg border font-mono tabular-nums text-sm font-bold ${
                isLowTime
                  ? 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#091426] text-[#0B1F3A] dark:text-white'
              }`}
              aria-label="Remaining examination time"
            >
              {isLowTime ? (
                <AlertTriangle className="w-4 h-4 shrink-0" />
              ) : (
                <Clock className="w-4 h-4 shrink-0 text-slate-500" />
              )}
              <span>{formatExamTimerMmSs(remainingSeconds)}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleFlag}
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
              isCurrentFlagged
                ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#091426] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Flag className="w-3.5 h-3.5" />
            <span>{isCurrentFlagged ? 'Flagged' : 'Flag'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenNavigator}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Navigator</span>
          </button>

          <button
            type="button"
            disabled={submitDisabled}
            onClick={onRequestSubmit}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-xs font-semibold disabled:opacity-50 transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Submit Exam</span>
          </button>
        </div>
      </div>
    </div>
  );
}
