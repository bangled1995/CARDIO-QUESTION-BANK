import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckSquare, ClipboardList, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { CARDIOLOGY_STORAGE_KEYS } from '../../lib/cardiologyIsolation';
import {
  INTEGRATED_VIVA_DOMAINS,
  type IntegratedVivaDomainKey,
  type IntegratedVivaRubric,
} from '../../types/integratedClinicalCases';

interface VivaSelfAssessmentRecord {
  savedAtIso: string;
  scenarioLabel: string;
  checkedDomainKeys: IntegratedVivaDomainKey[];
  totalDomains: number;
}

const DEFAULT_DOMAIN_BENCHMARKS: Record<
  IntegratedVivaDomainKey,
  { prompt: string; benchmark: string; criteria: string[] }
> = {
  clinicalSummary: {
    prompt: 'Deliver a 45-second structured consultant handover summarising age, presentation, and acuity.',
    benchmark: 'Concise synthesis of demographic profile, dominant syndrome, exact symptom-to-door timing, key history, and immediate physiological stability.',
    criteria: ['Captures acuity and time course immediately', 'Avoids reading raw data chronologically without synthesis'],
  },
  problemRepresentation: {
    prompt: 'Frame a one-sentence semantic problem representation (key qualifiers, tempo, anatomy).',
    benchmark: 'Integrates age/risk factors + tempo (hyperacute/subacute/chronic) + syndromic phenotype + haemodynamic state into a focused clinical problem frame.',
    criteria: ['Uses precise semantic qualifiers', 'Directs differential narrowing cleanly'],
  },
  differentialDiagnoses: {
    prompt: 'Provide a ranked differential diagnosis prioritising life-threatening must-not-miss conditions.',
    benchmark: 'Separates primary working diagnosis from high-mortality alternatives (STEMI, aortic dissection, massive PE, tamponade, fulminant myocarditis, prosthetic thrombosis).',
    criteria: ['Ranks most likely vs high-risk emergencies explicitly', 'Avoids premature diagnostic closure'],
  },
  supportingFindings: {
    prompt: 'Cite the strongest bedside, biomarker, imaging, and haemodynamic evidence supporting your leading diagnosis.',
    benchmark: 'Links specific objective findings across modalities directly to the underlying pathophysiological mechanism.',
    criteria: ['Integrates objective multi-test findings accurately'],
  },
  conflictingFindings: {
    prompt: 'Identify discordant or unexpected results across tests and explain how to reconcile them.',
    benchmark: 'Audits measurement assumptions (low-flow state, LVOT sizing, pressure recovery, zeroing/damping artefact, load dependence) before dismissing any modality.',
    criteria: ['Explains physiological or technical basis for inter-modality discordance'],
  },
  initialInvestigations: {
    prompt: 'Justify immediate bedside and first-line investigations with urgency tiers.',
    benchmark: 'Prioritises 12-lead ECG (<10 min), focused bedside TTE when unstable, targeted biomarkers (serial hs-cTn, lactate, ABG), and avoids care-delaying low-yield tests.',
    criteria: ['Matches investigation timing to clinical acuity'],
  },
  advancedInvestigations: {
    prompt: 'Specify when and why advanced imaging (CMR, CCTA, TOE) or invasive catheterisation is indicated.',
    benchmark: 'Selects definitive tie-breaker tests (e.g., CMR LGE/T2 for MINOCA/myocarditis, CT Agatston/annular sizing for AS/TAVI, RHC for PH/constrictive/exercise HFpEF) with renal/radiation safety.',
    criteria: ['Justifies diagnostic yield, contraindications, and timing'],
  },
  ecgInterpretation: {
    prompt: 'Give a systematic 12-lead ECG analysis linked to coronary anatomy or arrhythmia substrate.',
    benchmark: 'Rate, rhythm, axis, PR/QRS/QTc intervals, ischaemic territory/reciprocal changes, conduction disease, and chamber overload correlated with bedside perfusion.',
    criteria: ['Systematic, accurate, and anatomically correlated'],
  },
  imagingInterpretation: {
    prompt: 'Synthesise TTE/TOE, CMR, CCTA, and coronary angiography findings quantitatively.',
    benchmark: 'Reports LVEF/RV function, valve gradients/AVA/EROA, CAD-RADS/SYNTAX/TIMI flow, LGE scar pattern/viability, and pericardial/structural anatomy cleanly.',
    criteria: ['Applies guideline severity thresholds accurately'],
  },
  haemodynamicInterpretation: {
    prompt: 'Interpret invasive RHC/LHC pressures, CO/CI, PVR, CPO, shunts, and waveform physiology.',
    benchmark: 'Classifies PH (mPAP >20, PAWP >15, PVR >2 WU), computes Fick/TD output and CPO, identifies ventricular interdependence or Brockenbrough-Braunwald-Morrow signs, and checks calibration.',
    criteria: ['Correct numerical and waveform physiological reasoning'],
  },
  diagnosticSynthesis: {
    prompt: 'State your unified final diagnosis integrating anatomical, functional, and haemodynamic mechanisms.',
    benchmark: 'Coherent end-to-end unifying diagnosis resolving all clinical, imaging, and haemodynamic data points.',
    criteria: ['Resolves initial presentation and longitudinal trajectory'],
  },
  immediateManagement: {
    prompt: 'Outline time-critical stabilisation, emergency interventions, and team activations.',
    benchmark: 'ABCDE priorities, oxygenation target, vasoactive/inotropic support, antithrombotic/anticoagulation choices, urgent reperfusion/cardioversion/pericardiocentesis, and Shock/Heart Team activation.',
    criteria: ['Safe, time-prioritised acute care without harmful delays'],
  },
  definitiveManagement: {
    prompt: 'Detail definitive medical, interventional, structural, surgical, or device therapy.',
    benchmark: 'Applies Heart Team consensus (PCI vs CABG, TAVI vs SAVR, TEER, four-pillar GDMT, ICD/CRT, MCS/LVAD/transplant) incorporating patient anatomy, risk, and preferences.',
    criteria: ['Evidence-aligned definitive pathway with alternatives weighed'],
  },
  complications: {
    prompt: 'Anticipate procedural and disease-related complications and specify escalation triggers.',
    benchmark: 'Identifies mechanical complications, shock escalation, malignant arrhythmia, conduction block, contrast AKI, bleeding, or stent/valve thrombosis with concrete rescue thresholds.',
    criteria: ['Proactive surveillance and clear escalation plan'],
  },
  prognosis: {
    prompt: 'Discuss short- and long-term prognostic determinants using validated risk markers.',
    benchmark: 'Integrates SCAI shock stage, LVEF/scar burden, RV-PA coupling, natriuretic peptides, frailty, and comorbidities into realistic prognostic framing.',
    criteria: ['Evidence-based risk stratification'],
  },
  followUp: {
    prompt: 'Define post-discharge surveillance, GDMT uptitration, repeat imaging, and rehabilitation.',
    benchmark: 'Specifies structured titration intervals, repeat LVEF/valve/aortic surveillance, ICD/CRT reassessment windows (40/90 days), cardiac rehab, and family screening where genetic.',
    criteria: ['Concrete longitudinal follow-up milestones'],
  },
  patientCounselling: {
    prompt: 'Explain the diagnosis, procedural risks/benefits, medication adherence, and red flags to the patient.',
    benchmark: 'Clear, jargon-free shared decision-making addressing absolute risks, lifestyle/activity/driving advice, adherence, and goals of care.',
    criteria: ['Empathetic, structured, patient-centred communication'],
  },
  guidelineEvidenceJustification: {
    prompt: 'Cite governing ESC and ACC/AHA guidelines, transatlantic differences, and landmark trials.',
    benchmark: 'Accurately applies Class I/II/III recommendations across ESC (2021–2025) and ACC/AHA (2020–2025) frameworks and cites pivotal RCTs accurately.',
    criteria: ['Accurate Class/LOE and landmark trial citations'],
  },
};

function loadSavedVivaHistory(): VivaSelfAssessmentRecord[] {
  try {
    const raw = window.localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.integratedVivaHistory);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as VivaSelfAssessmentRecord[];
    return Array.isArray(parsed) ? parsed.slice(0, 10) : [];
  } catch {
    return [];
  }
}

export const IntegratedClinicalVivaView: React.FC<{
  activeCaseLabel?: string;
  caseVivaRubric?: IntegratedVivaRubric;
}> = ({ activeCaseLabel = 'General Multimodality Cardiology Viva', caseVivaRubric }) => {
  const [checkedDomains, setCheckedDomains] = useState<Set<IntegratedVivaDomainKey>>(new Set());
  const [notesByDomain, setNotesByDomain] = useState<Record<string, string>>({});
  const [revealModelAnswers, setRevealModelAnswers] = useState(false);
  const [history, setHistory] = useState<VivaSelfAssessmentRecord[]>(() => loadSavedVivaHistory());
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const toggleDomain = (key: IntegratedVivaDomainKey) => {
    setCheckedDomains((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const completionPct = useMemo(
    () => Math.round((checkedDomains.size / INTEGRATED_VIVA_DOMAINS.length) * 100),
    [checkedDomains]
  );

  const handleSaveSelfAssessment = () => {
    const entry: VivaSelfAssessmentRecord = {
      savedAtIso: new Date().toISOString(),
      scenarioLabel: activeCaseLabel,
      checkedDomainKeys: Array.from(checkedDomains),
      totalDomains: INTEGRATED_VIVA_DOMAINS.length,
    };
    const next = [entry, ...history].slice(0, 10);
    setHistory(next);
    try {
      window.localStorage.setItem(
        CARDIOLOGY_STORAGE_KEYS.integratedVivaHistory,
        JSON.stringify(next)
      );
    } catch {
      // ignore storage errors
    }
    setSavedNotice(
      `Saved self-assessment (${checkedDomains.size}/${INTEGRATED_VIVA_DOMAINS.length} domains checked) locally in cm_integrated_viva_history_v1.`
    );
  };

  const handleReset = () => {
    setCheckedDomains(new Set());
    setNotesByDomain({});
    setRevealModelAnswers(false);
    setSavedNotice(null);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-4 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-3">
        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold">
            Structured Self-Assessment Oral Viva — Free-Text Responses Are Not Automatically Scored
          </p>
          <p className="mt-1">
            {caseVivaRubric?.automatedScoringDisclosure ||
              'Free-text viva responses are stored strictly for learner self-reflection against specialist model answers and scoring criteria. No automated natural-language scoring or AI grading is performed.'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            18-Domain Postgraduate Cardiology Viva Checklist
          </p>
          <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
            {activeCaseLabel}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums mt-0.5">
            Self-assessed mastery: {checkedDomains.size} / {INTEGRATED_VIVA_DOMAINS.length} domains (
            {completionPct}%)
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRevealModelAnswers((v) => !v)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            {revealModelAnswers ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {revealModelAnswers ? 'Hide Specialist Benchmarks' : 'Reveal Specialist Benchmarks'}
          </button>
          <button
            type="button"
            onClick={handleSaveSelfAssessment}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-slate-900 dark:bg-white px-4 py-2 text-xs font-semibold text-white dark:text-slate-900 hover:opacity-90"
          >
            <CheckSquare className="h-3.5 w-3.5" />
            Save Self-Assessment
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {savedNotice && (
        <div className="rounded-md border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 px-4 py-2.5 text-xs text-emerald-900 dark:text-emerald-200">
          {savedNotice}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {INTEGRATED_VIVA_DOMAINS.map((domain) => {
          const fallback = DEFAULT_DOMAIN_BENCHMARKS[domain.key];
          const modelAnswer = caseVivaRubric?.modelAnswers[domain.key] || fallback.benchmark;
          const criteria = caseVivaRubric?.keyScoringCriteria[domain.key] || fallback.criteria;
          const checked = checkedDomains.has(domain.key);

          return (
            <div
              key={domain.key}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 tabular-nums">
                    Domain {String(domain.number).padStart(2, '0')}
                  </p>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {domain.label}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    {fallback.prompt}
                  </p>
                </div>
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleDomain(domain.key)}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  Met
                </label>
              </div>

              <textarea
                rows={2}
                value={notesByDomain[domain.key] ?? ''}
                onChange={(e) =>
                  setNotesByDomain((prev) => ({ ...prev, [domain.key]: e.target.value }))
                }
                placeholder="Draft oral viva talking points (self-reflection only, not auto-graded)..."
                className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-slate-400"
              />

              {revealModelAnswers && (
                <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3 space-y-1.5 text-xs">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Specialist Model Answer Benchmark
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {modelAnswer}
                  </p>
                  <ul className="list-disc pl-4 text-slate-600 dark:text-slate-400 space-y-0.5 pt-1">
                    {criteria.map((c, cIdx) => (
                      <li key={cIdx}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {history.length > 0 && (
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <ClipboardList className="h-3.5 w-3.5" />
            Recent Local Viva Self-Assessments
          </h4>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {history.map((item, idx) => (
              <div key={idx} className="py-2 flex items-center justify-between gap-2">
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {item.scenarioLabel}
                </span>
                <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                  {item.checkedDomainKeys.length}/{item.totalDomains} domains ·{' '}
                  {new Date(item.savedAtIso).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
