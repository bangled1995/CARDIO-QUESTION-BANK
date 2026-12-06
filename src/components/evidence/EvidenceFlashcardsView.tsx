import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Layers, Lock, RotateCw } from 'lucide-react';
import { CARDIOLOGY_STORAGE_KEYS } from '../../lib/cardiologyIsolation';
import type {
  EvidenceFlashcardDomain,
  EvidenceFlashcardRecord,
  EvidenceFlashcardSpacedState,
} from '../../types/evidenceMasterclass';

interface EvidenceFlashcardsViewProps {
  flashcards: EvidenceFlashcardRecord[];
  totalInCatalog: number;
  publishedCount: number;
  isAdmin: boolean;
  adminPreviewEnabled: boolean;
  onToggleAdminPreview: () => void;
}

function loadSpacedState(): Record<string, EvidenceFlashcardSpacedState> {
  try {
    const raw = window.localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.evidenceFlashcardProgress);
    return raw ? (JSON.parse(raw) as Record<string, EvidenceFlashcardSpacedState>) : {};
  } catch {
    return {};
  }
}

export const EvidenceFlashcardsView: React.FC<EvidenceFlashcardsViewProps> = ({
  flashcards,
  totalInCatalog,
  publishedCount,
  isAdmin,
  adminPreviewEnabled,
  onToggleAdminPreview,
}) => {
  const [domainFilter, setDomainFilter] = useState<'ALL' | EvidenceFlashcardDomain>('ALL');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [spacedMap, setSpacedMap] = useState<Record<string, EvidenceFlashcardSpacedState>>(
    loadSpacedState
  );

  const domains = useMemo(() => {
    const set = new Set<EvidenceFlashcardDomain>();
    for (const f of flashcards) set.add(f.domain);
    return Array.from(set);
  }, [flashcards]);

  const deck = useMemo(() => {
    if (domainFilter === 'ALL') return flashcards;
    return flashcards.filter((f) => f.domain === domainFilter);
  }, [flashcards, domainFilter]);

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const currentCard = deck[safeIndex] || null;

  const rateCard = (quality: 1 | 3 | 4 | 5) => {
    if (!currentCard) return;
    const prev = spacedMap[currentCard.id] || {
      cardId: currentCard.id,
      easeFactor: 2.5,
      intervalDays: 1,
      repetitions: 0,
      dueAtMs: Date.now(),
      lastQuality: 3,
      updatedAtMs: Date.now(),
    };
    const nextReps = quality < 3 ? 0 : prev.repetitions + 1;
    const nextInterval =
      quality < 3
        ? 1
        : nextReps === 1
        ? 1
        : nextReps === 2
        ? 6
        : Math.round(prev.intervalDays * prev.easeFactor);
    const nextEase = Math.max(
      1.3,
      prev.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    );
    const updated: Record<string, EvidenceFlashcardSpacedState> = {
      ...spacedMap,
      [currentCard.id]: {
        cardId: currentCard.id,
        easeFactor: Number(nextEase.toFixed(2)),
        intervalDays: nextInterval,
        repetitions: nextReps,
        dueAtMs: Date.now() + nextInterval * 86400_000,
        lastQuality: quality,
        updatedAtMs: Date.now(),
      },
    };
    setSpacedMap(updated);
    try {
      window.localStorage.setItem(
        CARDIOLOGY_STORAGE_KEYS.evidenceFlashcardProgress,
        JSON.stringify(updated)
      );
    } catch {
      // ignore storage errors
    }
    setFlipped(false);
    setIndex((i) => (deck.length > 0 ? (i + 1) % deck.length : 0));
  };

  if (flashcards.length === 0) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-6 dark:border-amber-900/50 dark:bg-amber-950/20">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />
          <div className="space-y-2">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Evidence Flashcards Pending Specialist Verification
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {totalInCatalog} structured evidence flashcards are authored in the Draft catalog (
              {publishedCount} published for learner study). Cards remain unpublished until reviewed
              and approved by a cardiology specialist.
            </p>
            {isAdmin && (
              <button
                type="button"
                onClick={onToggleAdminPreview}
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                <Layers className="h-3.5 w-3.5" />
                {adminPreviewEnabled
                  ? 'Exit Administrator Preview'
                  : 'Open Administrator Draft Preview (All 150 Flashcards)'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const reviewedCount = Object.keys(spacedMap).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3 text-xs">
          <select
            value={domainFilter}
            onChange={(e) => {
              setDomainFilter(e.target.value as 'ALL' | EvidenceFlashcardDomain);
              setIndex(0);
              setFlipped(false);
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="ALL">All Flashcard Domains ({flashcards.length})</option>
            {domains.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <span className="font-mono text-slate-500">
            Card {safeIndex + 1} / {deck.length} · Reviewed: {reviewedCount}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setFlipped(false);
              setIndex((i) => (i - 1 + deck.length) % deck.length);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev
          </button>
          <button
            type="button"
            onClick={() => {
              setFlipped(false);
              setIndex((i) => (i + 1) % deck.length);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {currentCard && (
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
              {currentCard.cardCode} · {currentCard.domain}
            </span>
            <span>
              {currentCard.category} · {currentCard.workflowStatus}
            </span>
          </div>

          <div className="mt-5 min-h-[160px]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {flipped ? 'Verified Evidence Answer' : 'Prompt'}
            </p>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
              {flipped ? currentCard.back : currentCard.front}
            </p>

            {flipped && (
              <div className="mt-4 space-y-2 rounded-lg bg-slate-50 p-3.5 text-xs dark:bg-slate-950">
                <p className="text-slate-700 dark:text-slate-300">
                  <strong>Examination Pearl:</strong> {currentCard.examinationPearl}
                </p>
                <p className="font-mono text-[11px] text-slate-500">
                  Evidence Anchor: {currentCard.evidenceVersion}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCw className="h-3.5 w-3.5" />
              {flipped ? 'Show Prompt' : 'Reveal Answer'}
            </button>

            {flipped && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-500">SM-2 Recall:</span>
                <button
                  type="button"
                  onClick={() => rateCard(1)}
                  className="rounded-lg bg-rose-100 px-3 py-1.5 font-medium text-rose-800 hover:bg-rose-200 dark:bg-rose-950 dark:text-rose-300"
                >
                  Again (1d)
                </button>
                <button
                  type="button"
                  onClick={() => rateCard(3)}
                  className="rounded-lg bg-amber-100 px-3 py-1.5 font-medium text-amber-800 hover:bg-amber-200 dark:bg-amber-950 dark:text-amber-300"
                >
                  Hard
                </button>
                <button
                  type="button"
                  onClick={() => rateCard(4)}
                  className="rounded-lg bg-sky-100 px-3 py-1.5 font-medium text-sky-800 hover:bg-sky-200 dark:bg-sky-950 dark:text-sky-300"
                >
                  Good
                </button>
                <button
                  type="button"
                  onClick={() => rateCard(5)}
                  className="rounded-lg bg-emerald-100 px-3 py-1.5 font-medium text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-950 dark:text-emerald-300"
                >
                  Easy
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
