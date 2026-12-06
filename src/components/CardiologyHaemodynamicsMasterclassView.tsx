import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  BookOpen,
  Calculator,
  ClipboardList,
  Eye,
  Gauge,
  HeartPulse,
  Layers,
  Lock,
  ShieldCheck,
  Stethoscope,
  TrendingUp,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import type { HaemodynamicLearnerSafeCase } from '../types/haemodynamics';
import { InteractiveHaemodynamicViewer } from './haemodynamics/InteractiveHaemodynamicViewer';
import { HaemodynamicWaveformLab } from './haemodynamics/HaemodynamicWaveformLab';
import { HaemodynamicCatheterisationLab } from './haemodynamics/HaemodynamicCatheterisationLab';
import { HaemodynamicCardiacOutputPhLab } from './haemodynamics/HaemodynamicCardiacOutputPhLab';
import { HaemodynamicShuntValveLab } from './haemodynamics/HaemodynamicShuntValveLab';
import { HaemodynamicPericardialShockLab } from './haemodynamics/HaemodynamicPericardialShockLab';
import { HaemodynamicStructuredInterpretationForm } from './haemodynamics/HaemodynamicStructuredInterpretationForm';
import { HaemodynamicQuestionBankView } from './haemodynamics/HaemodynamicQuestionBankView';
import { HaemodynamicReadinessDashboard } from './haemodynamics/HaemodynamicReadinessDashboard';

type HaemodynamicsSectionId =
  | 'learning-centre'
  | 'waveform-lab'
  | 'rhc'
  | 'lhc'
  | 'cardiac-output'
  | 'pulmonary-hypertension'
  | 'shunt-lab'
  | 'valvular'
  | 'pericardial'
  | 'shock-mcs'
  | 'exercise-hfpef'
  | 'case-library'
  | 'question-bank'
  | 'readiness';

const HAEMO_SECTIONS: ReadonlyArray<{
  id: HaemodynamicsSectionId;
  number: number;
  label: string;
  shortLabel: string;
}> = [
  { id: 'learning-centre', number: 1, label: 'Haemodynamics Learning Centre', shortLabel: 'Learning Centre' },
  { id: 'waveform-lab', number: 2, label: 'Pressure Waveform Laboratory', shortLabel: 'Waveform Lab' },
  { id: 'rhc', number: 3, label: 'Right Heart Catheterisation', shortLabel: 'Right Heart Cath' },
  { id: 'lhc', number: 4, label: 'Left Heart Catheterisation', shortLabel: 'Left Heart Cath' },
  { id: 'cardiac-output', number: 5, label: 'Cardiac Output Laboratory', shortLabel: 'Cardiac Output' },
  { id: 'pulmonary-hypertension', number: 6, label: 'Pulmonary Hypertension Assessment', shortLabel: 'Pulmonary HTN' },
  { id: 'shunt-lab', number: 7, label: 'Intracardiac Shunt Laboratory', shortLabel: 'Shunt & Oximetry' },
  { id: 'valvular', number: 8, label: 'Valvular Haemodynamics', shortLabel: 'Valvular' },
  { id: 'pericardial', number: 9, label: 'Pericardial and Restrictive Haemodynamics', shortLabel: 'Pericardial / RCM' },
  { id: 'shock-mcs', number: 10, label: 'Cardiogenic Shock and Mechanical Support', shortLabel: 'Shock & MCS' },
  { id: 'exercise-hfpef', number: 11, label: 'Exercise Haemodynamics and HFpEF', shortLabel: 'Exercise & HFpEF' },
  { id: 'case-library', number: 12, label: 'Clinical Case Library', shortLabel: 'Clinical Cases' },
  { id: 'question-bank', number: 13, label: 'Specialist Question Bank', shortLabel: 'Question Bank' },
  { id: 'readiness', number: 14, label: 'Performance and Readiness Dashboard', shortLabel: 'Readiness' },
];

export const CardiologyHaemodynamicsMasterclassView: React.FC = () => {
  const { user, isAdmin, setActiveModule } = useCardiology();
  const [activeSection, setActiveSection] = useState<HaemodynamicsSectionId>('learning-centre');

  // Clinical Case Library state
  const [clinicalCases, setClinicalCases] = useState<HaemodynamicLearnerSafeCase[]>([]);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [casesLoading, setCasesLoading] = useState(false);
  const [casesError, setCasesError] = useState<string | null>(null);
  const [caseAdminPreview, setCaseAdminPreview] = useState(false);

  const loadClinicalCases = useCallback(async () => {
    setCasesLoading(true);
    setCasesError(null);
    try {
      const headers: Record<string, string> = {};
      if (user) {
        const token = await user.getIdToken();
        headers.Authorization = `Bearer ${token}`;
      }
      const url =
        caseAdminPreview && isAdmin
          ? '/api/cardiology/haemodynamics-cases?includeUnpublished=true'
          : '/api/cardiology/haemodynamics-cases';
      const resp = await fetch(url, { headers });
      const data = (await resp.json()) as {
        cases?: HaemodynamicLearnerSafeCase[];
        error?: string;
      };
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      setClinicalCases(data.cases ?? []);
      if ((data.cases ?? []).length > 0 && !selectedCaseId) {
        setSelectedCaseId(data.cases![0].id);
      }
    } catch (err) {
      setCasesError(
        err instanceof Error ? err.message : 'Unable to load invasive haemodynamics case library.'
      );
    } finally {
      setCasesLoading(false);
    }
  }, [caseAdminPreview, isAdmin, user, selectedCaseId]);

  useEffect(() => {
    if (activeSection === 'case-library') {
      void loadClinicalCases();
    }
  }, [activeSection, loadClinicalCases]);

  const activeClinicalCase = clinicalCases.find((c) => c.id === selectedCaseId) ?? null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-slate-800 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
            Invasive Haemodynamics
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Interactive pressure waveform simulator, cardiac output and pulmonary hypertension
            calculators (2022 ESC/ERS &amp; 7th WSPH), shunt oximetry, valvular and pericardial
            haemodynamics, and cardiogenic shock physiology.
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setActiveModule('admin')}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0D1B30] dark:text-white cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4 text-[#9F1239]" />
            <span>Open Admin Governance Studio</span>
          </button>
        )}
      </header>

      {/* 14-Section Masterclass Navigation */}
      <nav
        aria-label="Invasive Haemodynamics Masterclass Sections"
        className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3 dark:border-slate-800"
      >
        {HAEMO_SECTIONS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => setActiveSection(sec.id)}
            className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeSection === sec.id
                ? 'bg-[#0B1F3A] text-white dark:bg-rose-700'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0D1B30] dark:text-slate-300'
            }`}
          >
            {sec.number}. {sec.shortLabel}
          </button>
        ))}
      </nav>

      {/* SECTION 1: LEARNING CENTRE */}
      {activeSection === 'learning-centre' && (
        <div className="space-y-6">
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                id: 'waveform-lab' as const,
                icon: Activity,
                title: 'Pressure Waveform Laboratory',
                desc: '13 deterministic schematic tracings with ECG/respiration, sweep speed, calipers, fast-flush damping, and hydrostatic zeroing simulator.',
              },
              {
                id: 'rhc' as const,
                icon: Stethoscope,
                title: 'Right & Left Heart Catheterisation',
                desc: 'Chamber progression, West Zone 3 PAWP validation gate, retrograde LV crossing, transseptal LA access, and PAWP vs LVEDP divergence.',
              },
              {
                id: 'cardiac-output' as const,
                icon: Calculator,
                title: 'Cardiac Output & Resistance Engine',
                desc: 'Direct vs Estimated Fick (explicit error warning), Thermodilution repeatability, PVR/SVR (×80 dual units), TPG, DPG, and PA compliance.',
              },
              {
                id: 'pulmonary-hypertension' as const,
                icon: Gauge,
                title: 'Pulmonary Hypertension & Vasoreactivity',
                desc: '2022 ESC/ERS & 7th WSPH (2024) classifier with mandatory wedge-validity lockout, WHO Groups 1–5 separation, and Sitbon vasoreactivity.',
              },
              {
                id: 'shunt-lab' as const,
                icon: Layers,
                title: 'Intracardiac Shunts & Valvular Engines',
                desc: 'Flamm mixed venous, chamber step-ups, high-FiO2 dissolved O2 lockout, Gorlin AVA (44.3) / Hakki, Gorlin MVA (37.7), and HOCM BBM sign.',
              },
              {
                id: 'shock-mcs' as const,
                icon: HeartPulse,
                title: 'Pericardial, Shock/MCS & Exercise HFpEF',
                desc: 'Constrictive SAI (>1.1), Cardiogenic Shock CPO/PAPi/Forrester, IABP/Impella/VA-ECMO/LVAD physiology, and multipoint exercise slopes.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveSection(card.id)}
                  className="group rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#0B1F3A] dark:border-slate-800 dark:bg-[#0D1B30] dark:hover:border-rose-500 cursor-pointer"
                >
                  <Icon className="h-5 w-5 text-[#9F1239] dark:text-rose-400" />
                  <h3 className="mt-3 font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] group-hover:underline dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {card.desc}
                  </p>
                </button>
              );
            })}
          </section>

          {/* Direct Embedded Quick Viewer */}
          <InteractiveHaemodynamicViewer
            initialMode="schematic"
            initialSchematicId="normal_rhc_series"
            compact
          />

          {/* Quick Jump Strip to Governance & Assessment */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <button
              type="button"
              onClick={() => setActiveSection('case-library')}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-[#0B1F3A] dark:border-slate-800 dark:bg-[#0D1B30] cursor-pointer"
            >
              <ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1F3A] dark:text-rose-400" />
              <div>
                <div className="font-['Plus_Jakarta_Sans'] text-xs font-bold text-[#0B1F3A] dark:text-white">
                  12. Clinical Case Library &amp; 35-Field Reporting
                </div>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  Protected clinical media viewer with strict calibration lockouts and systematic 35-field worksheet.
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('question-bank')}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-[#0B1F3A] dark:border-slate-800 dark:bg-[#0D1B30] cursor-pointer"
            >
              <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1F3A] dark:text-rose-400" />
              <div>
                <div className="font-['Plus_Jakarta_Sans'] text-xs font-bold text-[#0B1F3A] dark:text-white">
                  13. Specialist Question Bank (30 Pilot / 50 Blueprint)
                </div>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  Server-side graded Best-of-Five bank across waveforms, calculations, and ESC/ACC-AHA/WSPH reasoning.
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('readiness')}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-[#0B1F3A] dark:border-slate-800 dark:bg-[#0D1B30] cursor-pointer"
            >
              <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1F3A] dark:text-rose-400" />
              <div>
                <div className="font-['Plus_Jakarta_Sans'] text-xs font-bold text-[#0B1F3A] dark:text-white">
                  14. Performance &amp; Readiness Dashboard
                </div>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  24 truthful readiness metrics separating software, authentic media, calibration, and specialist validation.
                </p>
              </div>
            </button>
          </section>
        </div>
      )}

      {/* SECTION 2: PRESSURE WAVEFORM LABORATORY */}
      {activeSection === 'waveform-lab' && <HaemodynamicWaveformLab />}

      {/* SECTION 3: RIGHT HEART CATHETERISATION */}
      {activeSection === 'rhc' && <HaemodynamicCatheterisationLab mode="rhc" />}

      {/* SECTION 4: LEFT HEART CATHETERISATION */}
      {activeSection === 'lhc' && <HaemodynamicCatheterisationLab mode="lhc" />}

      {/* SECTION 5: CARDIAC OUTPUT LABORATORY */}
      {activeSection === 'cardiac-output' && <HaemodynamicCardiacOutputPhLab mode="co_resistance" />}

      {/* SECTION 6: PULMONARY HYPERTENSION ASSESSMENT */}
      {activeSection === 'pulmonary-hypertension' && (
        <HaemodynamicCardiacOutputPhLab mode="ph_classification" />
      )}

      {/* SECTION 7: INTRACARDIAC SHUNT LABORATORY */}
      {activeSection === 'shunt-lab' && <HaemodynamicShuntValveLab mode="shunt" />}

      {/* SECTION 8: VALVULAR HAEMODYNAMICS */}
      {activeSection === 'valvular' && <HaemodynamicShuntValveLab mode="valve" />}

      {/* SECTION 9: PERICARDIAL & RESTRICTIVE HAEMODYNAMICS */}
      {activeSection === 'pericardial' && <HaemodynamicPericardialShockLab mode="pericardial" />}

      {/* SECTION 10: CARDIOGENIC SHOCK & MECHANICAL SUPPORT */}
      {activeSection === 'shock-mcs' && <HaemodynamicPericardialShockLab mode="shock" />}

      {/* SECTION 11: EXERCISE HAEMODYNAMICS & HFpEF */}
      {activeSection === 'exercise-hfpef' && <HaemodynamicPericardialShockLab mode="exercise" />}

      {/* SECTION 12: CLINICAL CASE LIBRARY & 35-FIELD REPORTING */}
      {activeSection === 'case-library' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
                  Protected Clinical Haemodynamics Media · Zero Fabricated Recordings
                </div>
                <h2 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
                  Invasive Haemodynamics Clinical Case Library
                </h2>
              </div>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setCaseAdminPreview((v) => !v);
                    setSelectedCaseId(null);
                  }}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                    caseAdminPreview
                      ? 'bg-[#9F1239] text-white'
                      : 'border border-slate-300 bg-white text-[#0B1F3A] dark:border-slate-700 dark:bg-slate-900 dark:text-white'
                  }`}
                >
                  <Eye className="h-4 w-4" />
                  <span>{caseAdminPreview ? 'Exit Admin Case Preview' : 'Admin Preview (7 Unpublished Authentic Cases)'}</span>
                </button>
              )}
            </div>

            {casesError && <p className="mt-3 text-xs text-[#9F1239]">{casesError}</p>}

            {!casesLoading && clinicalCases.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-700 space-y-2">
                <Lock className="mx-auto h-6 w-6 text-slate-400" />
                <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
                  0 Published Clinical Haemodynamic Cases Available for Learners
                </h3>
                <p className="mx-auto max-w-xl text-xs text-slate-600 dark:text-slate-400">
                  Seven authentic open-licensed clinical invasive haemodynamics cases (9 high-resolution static waveform recordings) are ingested in private protected storage awaiting independent specialist review and approval. Use the Pressure Waveform Laboratory above for deterministic schematic practice, and the 35-field structured reporting worksheet below.
                </p>
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
                <aside className="space-y-2 lg:col-span-4">
                  {clinicalCases.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedCaseId(c.id)}
                      className={`w-full rounded-lg border p-3 text-left text-xs cursor-pointer ${
                        selectedCaseId === c.id
                          ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                          : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex justify-between font-mono text-[10px] text-[#9F1239] dark:text-rose-400">
                        <span>{c.caseCode}</span>
                        <span>{c.difficulty}</span>
                      </div>
                      <div className="mt-1 font-semibold text-[#0B1F3A] dark:text-white">
                        {c.learnerSafeTitle}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">
                        {c.category} · {c.mediaAssets.length} asset(s)
                      </div>
                    </button>
                  ))}
                </aside>
                <div className="space-y-4 lg:col-span-8">
                  {activeClinicalCase && (
                    <>
                      <InteractiveHaemodynamicViewer
                        initialMode="clinical_media"
                        clinicalCase={activeClinicalCase}
                        isAdminPreview={caseAdminPreview && isAdmin}
                      />
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-900/50 space-y-2">
                        <div className="font-semibold text-[#0B1F3A] dark:text-white">
                          {activeClinicalCase.learnerSafeTitle}
                        </div>
                        <p className="text-slate-700 dark:text-slate-300">
                          {activeClinicalCase.clinicalContext}
                        </p>
                        <div className="text-[11px] text-slate-500">
                          Licence: {activeClinicalCase.licence} ·{' '}
                          {activeClinicalCase.attributionRevealsDiagnosis
                            ? 'Attribution withheld pre-submission (teaching-only spoiler safeguard).'
                            : activeClinicalCase.attributionNotice}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* Systematic 35-Field Structured Haemodynamic Interpretation Form */}
          <HaemodynamicStructuredInterpretationForm
            caseCode={activeClinicalCase?.caseCode ?? 'GENERAL-WORKSHEET'}
          />
        </div>
      )}

      {/* SECTION 13: SPECIALIST QUESTION BANK */}
      {activeSection === 'question-bank' && <HaemodynamicQuestionBankView />}

      {/* SECTION 14: PERFORMANCE & READINESS DASHBOARD */}
      {activeSection === 'readiness' && <HaemodynamicReadinessDashboard />}
    </div>
  );
};
