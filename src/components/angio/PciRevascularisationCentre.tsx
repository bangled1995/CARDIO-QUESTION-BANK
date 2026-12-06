import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ExternalLink,
  HeartPulse,
  Pill,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import {
  ANTITHROMBOTIC_PATHWAYS,
  PCI_REVASCULARISATION_MODULES,
  PHASE_5A_ADDED_GUIDELINE_IDS,
  PHASE_5A_ADDED_TRIAL_IDS,
} from '../../data/angioCurriculum';
import { CARDIOLOGY_GUIDELINE_BY_ID } from '../../data/cardiologyGuidelinesRegistry';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../../data/cardiologyTrialsRegistry';

export const PciRevascularisationCentre: React.FC = () => {
  const [trialSearch, setTrialSearch] = useState('');

  const angioGuidelines = useMemo(() => {
    const ids = Array.from(
      new Set([
        'esc-2024-ccs',
        'esc-2023-acs',
        'acc-aha-2025-acs',
        ...PHASE_5A_ADDED_GUIDELINE_IDS,
      ])
    );
    return ids.map((id) => CARDIOLOGY_GUIDELINE_BY_ID[id]).filter(Boolean);
  }, []);

  const angioTrials = useMemo(() => {
    const ids = new Set(['trial-ischemia', 'trial-complete', ...PHASE_5A_ADDED_TRIAL_IDS]);
    const list = CARDIOLOGY_TRIALS_REGISTRY.filter((t) => ids.has(t.id));
    if (!trialSearch.trim()) return list;
    const q = trialSearch.toLowerCase();
    return list.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.mainResults.toLowerCase().includes(q) ||
        t.clinicalImplications.toLowerCase().includes(q)
    );
  }, [trialSearch]);

  return (
    <div className="space-y-6">
      {/* Revascularisation & Interventional Principles */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-rose-700" />
          <h3 className="text-base font-bold text-slate-900">
            PCI, Revascularisation Strategy &amp; Interventional Complications
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PCI_REVASCULARISATION_MODULES.map((mod) => (
            <div
              key={mod.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900">{mod.title}</h4>
                <span className="text-[10px] font-mono bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-600">
                  {mod.evidenceAnchor}
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{mod.summary}</p>
              <ul className="list-disc list-inside text-xs text-slate-800 space-y-1">
                {mod.keyPrinciples.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Antithrombotic & High Bleeding Risk Pathways */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Pill className="w-5 h-5 text-rose-700" />
          <h3 className="text-base font-bold text-slate-900">
            Post-PCI Antithrombotic &amp; ARC-HBR Decision Pathways
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ANTITHROMBOTIC_PATHWAYS.map((p) => (
            <div key={p.id} className="rounded-xl border border-slate-200 p-4 space-y-2">
              <div className="text-sm font-bold text-slate-900">{p.scenario}</div>
              <div className="text-xs text-slate-800 bg-emerald-50/70 border border-emerald-200 rounded-lg p-2.5">
                <strong>Default Regimen:</strong> {p.defaultRegimen}
              </div>
              <div className="text-xs text-slate-700">
                <strong>De-escalation / HBR Option:</strong> {p.deEscalationOption}
              </div>
              <div className="text-xs text-rose-900 bg-rose-50/70 border border-rose-200 rounded-lg p-2.5 flex items-start gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Contraindications &amp; Bleeding Guard:</strong> {p.contraindicationsAndPitfalls}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Guidelines Anchoring Phase 5A */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-700" />
          <h3 className="text-base font-bold text-slate-900">
            Verified Interventional Cardiology Guidelines &amp; Consensus Documents ({angioGuidelines.length})
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {angioGuidelines.map((g) => (
            <div key={g.id} className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold text-rose-700">
                  <span>{g.organization}</span>
                  <span className="font-mono text-slate-500">{g.publicationYear}</span>
                </div>
                <div className="text-xs font-bold text-slate-900 mt-1">{g.title}</div>
                <p className="text-[11px] text-slate-600 mt-1.5 line-clamp-3">{g.keyRecommendationSummary}</p>
              </div>
              <div className="mt-2.5 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px]">
                <span className="font-mono text-slate-500 truncate max-w-[180px]">{g.doi || g.officialUrl}</span>
                <a
                  href={g.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-rose-700 hover:underline font-semibold flex items-center gap-0.5 shrink-0"
                >
                  Source <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Landmark Interventional Trials Registry */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-rose-700" />
            <h3 className="text-base font-bold text-slate-900">
              Verified Landmark Interventional Trials ({angioTrials.length})
            </h3>
          </div>
          <input
            type="text"
            value={trialSearch}
            onChange={(e) => setTrialSearch(e.target.value)}
            placeholder="Filter trials (e.g., FAME, FREEDOM, CULPRIT-SHOCK, OCT)..."
            className="w-full sm:w-80 rounded-lg border border-slate-300 px-3 py-2 text-xs"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {angioTrials.map((t) => (
            <div key={t.id} className="rounded-lg border border-slate-200 p-3.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{t.name}</span>
                  <span className="text-[11px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                    {t.publicationYear}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">{t.journal}</div>
                <p className="text-xs text-slate-700 mt-2 leading-relaxed">{t.mainResults}</p>
                <div className="mt-2 text-[11px] text-slate-800 bg-slate-50 border border-slate-100 rounded p-2">
                  <Stethoscope className="w-3 h-3 inline mr-1 text-rose-600" />
                  {t.clinicalImplications}
                </div>
              </div>
              <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="font-mono text-slate-500 truncate max-w-[190px]">{t.doi}</span>
                <a
                  href={t.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-rose-700 hover:underline font-semibold flex items-center gap-0.5 shrink-0"
                >
                  DOI <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
