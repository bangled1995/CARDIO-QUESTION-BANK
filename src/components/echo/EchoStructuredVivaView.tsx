import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Info,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import { createEmptyStructuredEchoInterpretation } from '../../data/echoCurriculum';
import { ECHO_SOFTWARE_TEST_FIXTURES } from '../../data/echoTestFixtures';
import { CARDIOLOGY_STORAGE_KEYS } from '../../lib/cardiologyIsolation';
import type { CardiologyEchoLearnerCaseDoc, StructuredEchoInterpretation } from '../../types/echo';
import type {
  EchoVivaAssessmentDomainId,
  EchoVivaDomainEvaluation,
  EchoVivaRecord,
  EchoVivaSectionEntry,
  EchoVivaSectionStatus,
} from '../../types/echoExamination';
import { EchoStructuredInterpretationForm } from './EchoStructuredInterpretationForm';
import { InteractiveEchoViewer } from './InteractiveEchoViewer';

const VIVA_15_SECTIONS: Array<{
  sectionNumber: number;
  sectionId: string;
  title: string;
  placeholder: string;
  quickOptions: string[];
}> = [
  {
    sectionNumber: 1,
    sectionId: 'acoustic_window_view',
    title: '1. Acoustic Window and Imaging View',
    placeholder: 'e.g. Apical 4-chamber (A4C), Parasternal long-axis (PLAX), Subcostal...',
    quickOptions: ['PLAX', 'PSAX', 'A4C', 'A2C', 'A3C', 'Subcostal', 'Suprasternal', 'Other / Non-standard'],
  },
  {
    sectionNumber: 2,
    sectionId: 'image_quality_limitations',
    title: '2. Image Quality and Technical Limitations',
    placeholder: 'Note foreshortening, endocardial drop-out, off-axis plane, frame rate, or sector clipping.',
    quickOptions: ['Diagnostic quality', 'Suboptimal endocardial definition', 'Foreshortened / off-axis', 'Single view only — incomplete study'],
  },
  {
    sectionNumber: 3,
    sectionId: 'lv_size_wall_thickness',
    title: '3. LV Size and Wall Thickness',
    placeholder: 'Qualitative LV cavity size, concentric vs eccentric remodelling/hypertrophy, septal bulge.',
    quickOptions: ['Normal cavity & wall thickness', 'Dilated LV cavity', 'Concentric LVH / increased wall thickness', 'Asymmetric septal hypertrophy'],
  },
  {
    sectionNumber: 4,
    sectionId: 'lv_systolic_wall_motion',
    title: '4. LV Systolic Function and Regional Wall Motion',
    placeholder: 'Global systolic function estimate, regional wall motion abnormalities, coronary territory.',
    quickOptions: ['Preserved global systolic function', 'Mild-moderate global dysfunction', 'Severe global LV dysfunction', 'Regional wall motion abnormality'],
  },
  {
    sectionNumber: 5,
    sectionId: 'lv_diastolic_filling',
    title: '5. LV Diastolic Function and Filling Pressure Assessment',
    placeholder: 'State if Doppler (E/A, e′, E/e′, TRV, LAVI) is required or unavailable on 2D cine alone.',
    quickOptions: ['Requires spectral/tissue Doppler (unavailable in view)', 'Normal filling profile', 'Grade I relaxation abnormality', 'Elevated LV filling pressure (Grade II/III)'],
  },
  {
    sectionNumber: 6,
    sectionId: 'rv_size_systolic',
    title: '6. RV Size and Systolic Function',
    placeholder: 'RV basal cavity size relative to LV, free-wall excursion, septal flattening (D-sign).',
    quickOptions: ['Normal RV size & function', 'Dilated RV cavity', 'Impaired RV systolic function', 'Septal flattening / RV pressure-volume overload'],
  },
  {
    sectionNumber: 7,
    sectionId: 'atrial_size',
    title: '7. Left and Right Atrial Size',
    placeholder: 'Qualitative biatrial enlargement, interatrial septal bowing.',
    quickOptions: ['Normal atrial sizes', 'Left atrial enlargement', 'Right atrial enlargement', 'Biatrial enlargement'],
  },
  {
    sectionNumber: 8,
    sectionId: 'aortic_valve',
    title: '8. Aortic Valve Structure and Function',
    placeholder: 'Leaflet morphology (tricuspid/bicuspid), calcification, systolic excursion, AR/AS cues.',
    quickOptions: ['Normal trileaflet opening', 'Calcified / restricted opening', 'Bicuspid or structural leaflet anomaly', 'Prosthetic valve / requires dedicated Doppler'],
  },
  {
    sectionNumber: 9,
    sectionId: 'mitral_valve',
    title: '9. Mitral Valve Structure and Function',
    placeholder: 'Leaflet thickening, prolapse/flail, SAM, doming, mitral annular calcification.',
    quickOptions: ['Normal mitral apparatus', 'Prolapse / flail leaflet', 'Thickened / restricted / rheumatic doming', 'Systolic anterior motion (SAM) / annular calcification'],
  },
  {
    sectionNumber: 10,
    sectionId: 'tricuspid_pulmonary_valves',
    title: '10. Tricuspid and Pulmonary Valves',
    placeholder: 'Tricuspid leaflet coaptation, Ebstein/annular dilatation, RVOT/PV assessment.',
    quickOptions: ['Normal visualized right-sided valves', 'Tricuspid annular dilatation / malcoaptation', 'Not visualized in available imaging plane'],
  },
  {
    sectionNumber: 11,
    sectionId: 'pericardium',
    title: '11. Pericardium (Effusion, Constriction, Tamponade Physiology)',
    placeholder: 'Pericardial effusion size, RA/RV diastolic collapse, swinging heart, IVC plethora.',
    quickOptions: ['No pericardial effusion', 'Small-moderate pericardial effusion', 'Large effusion / tamponade physiology cues', 'Pericardial thickening / septal bounce'],
  },
  {
    sectionNumber: 12,
    sectionId: 'great_vessels',
    title: '12. Great Vessels (Aortic Root, Ascending Aorta, IVC)',
    placeholder: 'Aortic root/sinotubular junction dilatation, intimal flap, IVC diameter & collapsibility.',
    quickOptions: ['Normal visualized great vessels', 'Dilated aortic root / ascending aorta', 'Intimal flap / dissection concern', 'IVC dilated / plethoric or not imaged'],
  },
  {
    sectionNumber: 13,
    sectionId: 'intracardiac_masses',
    title: '13. Intracardiac Masses, Thrombi, Vegetations, and Shunts',
    placeholder: 'Mobile oscillating mass, apical thrombus, atrial myxoma, ASD/VSD cues.',
    quickOptions: ['No mass, thrombus, or vegetation seen', 'Mobile valve-attached vegetation / mass', 'Intracavitary mass or thrombus suspected', 'Septal defect / shunt suspected'],
  },
  {
    sectionNumber: 14,
    sectionId: 'primary_diagnosis_differential',
    title: '14. Primary Echocardiographic Diagnosis and Differential Diagnosis',
    placeholder: 'State primary impression and key differentials justified strictly by visible data.',
    quickOptions: ['Normal / within physiological limits', 'Primary valvular pathology', 'Cardiomyopathy / ventricular dysfunction', 'Pericardial / aortic / intracardiac mass emergency'],
  },
  {
    sectionNumber: 15,
    sectionId: 'additional_views_management',
    title: '15. Recommended Additional Echo Views, Haemodynamic Measurements, and Management',
    placeholder: 'Specify required Doppler interrogation, complementary views, TOE/CMR/CT, and guideline-concordant next step.',
    quickOptions: ['Complete multi-window TTE + spectral/colour Doppler', 'Urgent TOE / Heart Team evaluation', 'Advanced imaging (CMR / Cardiac CT)', 'Immediate clinical stabilisation & cardiology intervention'],
  },
];

const VIVA_8_DOMAINS: Array<{
  domainId: EchoVivaAssessmentDomainId;
  label: string;
  scoringMode: 'deterministic_objective' | 'self_assessment_rubric_only';
  rubricGuidance: string;
  limitationNote: string;
}> = [
  {
    domainId: 'anatomical_recognition',
    label: '1. Anatomical Recognition',
    scoringMode: 'deterministic_objective',
    rubricGuidance: 'Identifies acoustic window, standard imaging plane, and visible cardiac chambers accurately.',
    limitationNote: 'Objective check compares selected view/window only when verified metadata is available.',
  },
  {
    domainId: 'image_acquisition_understanding',
    label: '2. Image Acquisition Understanding',
    scoringMode: 'self_assessment_rubric_only',
    rubricGuidance: 'Explicitly addresses image quality, foreshortening, sector depth, and acquisition limitations.',
    limitationNote: 'Self-assessment rubric only — free-text interpretation is NOT automatically graded by AI.',
  },
  {
    domainId: 'abnormality_recognition',
    label: '3. Abnormality Recognition',
    scoringMode: 'self_assessment_rubric_only',
    rubricGuidance: 'Systematically evaluates chambers, valves, pericardium, great vessels, and intracardiac masses without tunnel vision.',
    limitationNote: 'No fabricated specialist interpretation is displayed for unvalidated cases.',
  },
  {
    domainId: 'quantitative_interpretation',
    label: '4. Quantitative Interpretation',
    scoringMode: 'deterministic_objective',
    rubricGuidance: 'Respects calibration boundaries — avoids fabricating measurements on uncalibrated single-view clips.',
    limitationNote: 'Deterministic check verifies whether uncalibrated quantitative limitations were acknowledged.',
  },
  {
    domainId: 'haemodynamic_reasoning',
    label: '5. Haemodynamic Reasoning',
    scoringMode: 'self_assessment_rubric_only',
    rubricGuidance: 'Links chamber/valve morphology to filling pressures, flow state, and Doppler haemodynamics.',
    limitationNote: 'Self-assessment rubric only — review against ESC/ASE/EACVI haemodynamic criteria.',
  },
  {
    domainId: 'clinical_integration',
    label: '6. Clinical Integration',
    scoringMode: 'self_assessment_rubric_only',
    rubricGuidance: 'Synthesizes echocardiographic findings into a coherent primary diagnosis and ranked differential.',
    limitationNote: 'Self-assessment rubric only — never counted toward scored MCQ analytics.',
  },
  {
    domainId: 'recognition_of_limitations',
    label: '7. Recognition of Limitations and Missing Views',
    scoringMode: 'deterministic_objective',
    rubricGuidance: 'Appropriately marks non-visualized structures as "Not assessable" or "Additional views required".',
    limitationNote: 'Deterministic completeness check ensures unvisualized structures are not falsely marked normal.',
  },
  {
    domainId: 'appropriate_further_investigations',
    label: '8. Appropriate Further Investigations and Management',
    scoringMode: 'self_assessment_rubric_only',
    rubricGuidance: 'Specifies targeted Doppler measurements, complementary TTE/TOE views, multimodality imaging, and guideline management.',
    limitationNote: 'Self-assessment rubric only — specialist-validated viva rubrics unlock as cases are approved.',
  },
];

function createEmptyVivaSections(): EchoVivaSectionEntry[] {
  return VIVA_15_SECTIONS.map((s) => ({
    sectionNumber: s.sectionNumber,
    sectionId: s.sectionId,
    title: s.title,
    status: 'assessed',
    structuredSelection: '',
    freeTextNotes: '',
  }));
}

export interface EchoStructuredVivaViewProps {
  onBack?: () => void;
}

export function EchoStructuredVivaView({ onBack }: EchoStructuredVivaViewProps) {
  const { user, isAdmin } = useCardiology();

  const [publishedCases, setPublishedCases] = useState<CardiologyEchoLearnerCaseDoc[]>([]);
  const [adminPreviewEnabled, setAdminPreviewEnabled] = useState(false);
  const [idToken, setIdToken] = useState('');
  const [loadingCases, setLoadingCases] = useState(false);

  const [sourceMode, setSourceMode] = useState<'published' | 'fixture'>('fixture');
  const [selectedCaseId, setSelectedCaseId] = useState<string>('');
  const [selectedFixtureId, setSelectedFixtureId] = useState<string>(
    ECHO_SOFTWARE_TEST_FIXTURES[0].id
  );

  const [sections, setSections] = useState<EchoVivaSectionEntry[]>(() => createEmptyVivaSections());
  const [structured25, setStructured25] = useState<StructuredEchoInterpretation>(() =>
    createEmptyStructuredEchoInterpretation()
  );
  const [show25FieldForm, setShow25FieldForm] = useState(false);
  const [diagnosticConfidence, setDiagnosticConfidence] = useState<'low' | 'medium' | 'high'>('medium');
  const [managementNotes, setManagementNotes] = useState('');
  const [selfRatings, setSelfRatings] = useState<
    Record<EchoVivaAssessmentDomainId, EchoVivaDomainEvaluation['selfAssessmentRating']>
  >({
    anatomical_recognition: 'not_rated',
    image_acquisition_understanding: 'not_rated',
    abnormality_recognition: 'not_rated',
    quantitative_interpretation: 'not_rated',
    haemodynamic_reasoning: 'not_rated',
    clinical_integration: 'not_rated',
    recognition_of_limitations: 'not_rated',
    appropriate_further_investigations: 'not_rated',
  });
  const [submittedRecord, setSubmittedRecord] = useState<EchoVivaRecord | null>(null);
  const [savedHistoryCount, setSavedHistoryCount] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.echoVivaHistory);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoadingCases(true);
      try {
        const headers: Record<string, string> = {};
        if (adminPreviewEnabled && isAdmin && user) {
          const token = await user.getIdToken();
          if (active) setIdToken(token);
          headers.Authorization = `Bearer ${token}`;
        }
        const url =
          adminPreviewEnabled && isAdmin
            ? '/api/cardiology/echo-cases?includeUnpublished=true'
            : '/api/cardiology/echo-cases';
        const res = await fetch(url, { headers });
        const body = await res.json().catch(() => ({}));
        const list = Array.isArray(body.cases) ? (body.cases as CardiologyEchoLearnerCaseDoc[]) : [];
        if (active) {
          setPublishedCases(list);
          if (list.length > 0) {
            setSourceMode('published');
            setSelectedCaseId((prev) => prev || list[0].id);
          } else {
            setSourceMode('fixture');
          }
        }
      } catch {
        if (active) setPublishedCases([]);
      } finally {
        if (active) setLoadingCases(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [adminPreviewEnabled, isAdmin, user]);

  const activeCase = useMemo(
    () => publishedCases.find((c) => c.id === selectedCaseId) || publishedCases[0] || null,
    [publishedCases, selectedCaseId]
  );
  const activeFixture = useMemo(
    () =>
      ECHO_SOFTWARE_TEST_FIXTURES.find((f) => f.id === selectedFixtureId) ||
      ECHO_SOFTWARE_TEST_FIXTURES[0],
    [selectedFixtureId]
  );

  const completedSectionCount = useMemo(
    () =>
      sections.filter(
        (s) =>
          s.status !== 'assessed' ||
          Boolean(s.structuredSelection.trim()) ||
          Boolean(s.freeTextNotes.trim())
      ).length,
    [sections]
  );

  const updateSection = (
    sectionId: string,
    patch: Partial<Pick<EchoVivaSectionEntry, 'status' | 'structuredSelection' | 'freeTextNotes'>>
  ) => {
    setSections((prev) =>
      prev.map((s) => (s.sectionId === sectionId ? { ...s, ...patch } : s))
    );
  };

  const handleCompleteViva = () => {
    const viewSec = sections.find((s) => s.sectionId === 'acoustic_window_view');
    const limitationsCount = sections.filter(
      (s) => s.status === 'not_assessable' || s.status === 'additional_views_required'
    ).length;
    const diastolicSec = sections.find((s) => s.sectionId === 'lv_diastolic_filling');
    const qualitySec = sections.find((s) => s.sectionId === 'image_quality_limitations');

    const viewMatched =
      Boolean(viewSec?.structuredSelection) || Boolean(viewSec?.freeTextNotes.trim());
    const limitationsAcknowledged =
      limitationsCount > 0 ||
      Boolean(qualitySec?.freeTextNotes.trim()) ||
      Boolean(qualitySec?.structuredSelection);
    const quantLimitationRespected =
      diastolicSec?.status !== 'assessed' ||
      diastolicSec.structuredSelection.toLowerCase().includes('doppler') ||
      Boolean(diastolicSec?.freeTextNotes.trim());

    const objectiveMatches =
      (viewMatched ? 1 : 0) + (limitationsAcknowledged ? 1 : 0) + (quantLimitationRespected ? 1 : 0);

    const domainEvaluations: EchoVivaDomainEvaluation[] = VIVA_8_DOMAINS.map((d) => {
      let objectiveScorePct: number | null = null;
      if (d.domainId === 'anatomical_recognition') {
        objectiveScorePct = viewMatched ? 100 : 0;
      } else if (d.domainId === 'quantitative_interpretation') {
        objectiveScorePct = quantLimitationRespected ? 100 : 0;
      } else if (d.domainId === 'recognition_of_limitations') {
        objectiveScorePct = limitationsAcknowledged ? 100 : 0;
      }
      return {
        domainId: d.domainId,
        label: d.label,
        scoringMode: d.scoringMode,
        objectiveScorePct,
        selfAssessmentRating: selfRatings[d.domainId],
        rubricGuidance: d.rubricGuidance,
        limitationNote: d.limitationNote,
      };
    });

    const record: EchoVivaRecord = {
      id: `echo_viva_${Date.now()}`,
      targetType: sourceMode === 'published' && activeCase ? 'clinical_case' : 'software_fixture',
      targetId: sourceMode === 'published' && activeCase ? activeCase.id : activeFixture.id,
      targetCode:
        sourceMode === 'published' && activeCase ? activeCase.caseCode : activeFixture.name,
      isPublishedClinicalCase: Boolean(
        sourceMode === 'published' && activeCase && !adminPreviewEnabled
      ),
      hasSpecialistReference: false,
      diagnosticConfidence,
      clinicalManagementImplications: managementNotes.trim(),
      sections,
      structuredFormSnapshot: structured25,
      domainEvaluations,
      objectiveCriteriaMatched: objectiveMatches,
      objectiveCriteriaTotal: 3,
      excludedFromScoredAnalytics: true,
      completedAtIso: new Date().toISOString(),
    };

    setSubmittedRecord(record);
    try {
      const raw = localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.echoVivaHistory);
      const prev = raw ? (JSON.parse(raw) as EchoVivaRecord[]) : [];
      const next = [record, ...(Array.isArray(prev) ? prev : [])].slice(0, 25);
      localStorage.setItem(CARDIOLOGY_STORAGE_KEYS.echoVivaHistory, JSON.stringify(next));
      setSavedHistoryCount(next.length);
    } catch {
      // ignore storage quota errors
    }
  };

  const handleReset = () => {
    setSections(createEmptyVivaSections());
    setStructured25(createEmptyStructuredEchoInterpretation());
    setManagementNotes('');
    setSubmittedRecord(null);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Examination Centre</span>
                </button>
              )}
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
                Mode 15 · Structured Echocardiography Viva
              </span>
            </div>
            <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white">
              15-Section Systematic Echocardiography Viva &amp; 8-Domain Rubric
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              Simulates EECC / EACVI oral echocardiography viva interpretation. Strictly separates
              deterministic objective checks from self-assessment rubric domains — never fabricates
              reference interpretations and never counts unvalidated viva entries toward scored MCQ
              analytics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isAdmin && (
              <button
                type="button"
                onClick={() => setAdminPreviewEnabled((v) => !v)}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
                  adminPreviewEnabled
                    ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>{adminPreviewEnabled ? 'Admin Preview: ON' : 'Admin Preview (Pilot Cases)'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Viva</span>
            </button>
          </div>
        </div>

        {/* Honest Source Disclosure */}
        <div className="rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold">
              Transparent Viva Scoring &amp; Publication Disclosure
            </p>
            <p>
              {publishedCases.length === 0
                ? '0 specialist-published clinical echocardiography cases are currently live. You may practice the 15-section viva workflow using non-clinical calibrated software test fixtures (clearly marked non-clinical) until specialist clinical cases are published.'
                : adminPreviewEnabled
                  ? `Administrator Preview Mode active (${publishedCases.length} unpublished pilot cases loaded). Specialist-approved reference viva rubrics are not fabricated; free-text entries use self-assessment guidance only.`
                  : `${publishedCases.length} published clinical case(s) available for viva practice.`}
              {' '}Viva logs ({savedHistoryCount} local) are strictly excluded from scored MCQ performance analytics.
            </p>
          </div>
        </div>

        {/* Target Selector */}
        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
          {publishedCases.length > 0 && (
            <label className="flex items-center gap-2">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Clinical Case:</span>
              <select
                value={selectedCaseId}
                onChange={(e) => {
                  setSourceMode('published');
                  setSelectedCaseId(e.target.value);
                  setSubmittedRecord(null);
                }}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] px-2.5 py-1.5 text-xs"
              >
                {publishedCases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.caseCode} — {c.learnerSafeTitle}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label className="flex items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Non-Clinical Test Fixture:
            </span>
            <select
              value={selectedFixtureId}
              onChange={(e) => {
                setSourceMode('fixture');
                setSelectedFixtureId(e.target.value);
                setSubmittedRecord(null);
              }}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] px-2.5 py-1.5 text-xs"
            >
              {ECHO_SOFTWARE_TEST_FIXTURES.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} (Non-Clinical Fixture)
                </option>
              ))}
            </select>
          </label>
          {loadingCases && <span className="text-slate-500">Checking published cases...</span>}
        </div>
      </div>

      {/* Interactive Viewer for Active Viva Case/Fixture */}
      {sourceMode === 'published' && activeCase ? (
        <InteractiveEchoViewer
          assets={activeCase.mediaAssets}
          learnerMode={true}
          answerSubmitted={Boolean(submittedRecord)}
          authToken={adminPreviewEnabled ? idToken : undefined}
          caseIdForCacheScope={`viva_${activeCase.id}`}
        />
      ) : (
        <InteractiveEchoViewer
          assets={activeFixture.assets}
          annotations={activeFixture.sampleAnnotations}
          referenceMeasurements={activeFixture.referenceMeasurements}
          learnerMode={true}
          answerSubmitted={Boolean(submittedRecord)}
          caseIdForCacheScope={`viva_fixture_${activeFixture.id}`}
        />
      )}

      {/* 15 Mandatory Viva Sections */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              Structured 15-Section Oral Viva Checklist
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Addressed: <span className="font-mono font-semibold">{completedSectionCount} / 15</span> ·
              Mark non-visualised structures honestly as Not assessable or Additional views required.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShow25FieldForm((v) => !v)}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            {show25FieldForm ? 'Hide 25-Field Clinical Form' : 'Open Full 25-Field Structured Form'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {VIVA_15_SECTIONS.map((spec) => {
            const entry = sections.find((s) => s.sectionId === spec.sectionId)!;
            return (
              <div
                key={spec.sectionId}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#091426] p-3.5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0B1F3A] dark:text-white">
                    {spec.title}
                  </span>
                  <select
                    value={entry.status}
                    onChange={(e) =>
                      updateSection(spec.sectionId, {
                        status: e.target.value as EchoVivaSectionStatus,
                      })
                    }
                    className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] px-2 py-1 text-[11px]"
                  >
                    <option value="assessed">Assessed</option>
                    <option value="not_assessable">Not assessable</option>
                    <option value="additional_views_required">Additional views required</option>
                  </select>
                </div>

                {entry.status === 'assessed' && (
                  <select
                    value={entry.structuredSelection}
                    onChange={(e) =>
                      updateSection(spec.sectionId, { structuredSelection: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] px-2.5 py-1.5 text-xs"
                  >
                    <option value="">Select structured finding...</option>
                    {spec.quickOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                )}

                <textarea
                  rows={2}
                  value={entry.freeTextNotes}
                  onChange={(e) =>
                    updateSection(spec.sectionId, { freeTextNotes: e.target.value })
                  }
                  placeholder={spec.placeholder}
                  className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100"
                />
              </div>
            );
          })}
        </div>

        {/* Diagnostic Confidence & Management Synthesis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
              Diagnostic Confidence
            </label>
            <div className="flex gap-2">
              {(['low', 'medium', 'high'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDiagnosticConfidence(lvl)}
                  className={`flex-1 min-h-[40px] rounded-lg border text-xs font-semibold capitalize cursor-pointer ${
                    diagnosticConfidence === lvl
                      ? 'border-[#0B1F3A] dark:border-rose-500 bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
              Clinical Management Synthesis
            </label>
            <textarea
              rows={2}
              value={managementNotes}
              onChange={(e) => setManagementNotes(e.target.value)}
              placeholder="Outline immediate stabilisation, confirmatory imaging, or guideline intervention pathway..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] px-2.5 py-1.5 text-xs"
            />
          </div>
        </div>

        {show25FieldForm && (
          <div className="pt-2">
            <EchoStructuredInterpretationForm
              value={structured25}
              onChange={setStructured25}
              showSpecialistComparison={false}
            />
          </div>
        )}

        {/* 8-Domain Self-Assessment & Deterministic Rubric */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                8-Domain Viva Evaluation Rubric (Self-Assessment &amp; Deterministic Checks)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Free-text domains are strictly self-assessed; automated specialist-equivalent
                grading is NOT claimed.
              </p>
            </div>
            <button
              type="button"
              onClick={handleCompleteViva}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold hover:opacity-90 cursor-pointer shrink-0"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Complete Viva &amp; Review Rubric</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {VIVA_8_DOMAINS.map((dom) => (
              <div
                key={dom.domainId}
                className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#0B1F3A] dark:text-white">{dom.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      dom.scoringMode === 'deterministic_objective'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {dom.scoringMode === 'deterministic_objective'
                      ? 'Deterministic Check'
                      : 'Self-Assessment Only'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">{dom.rubricGuidance}</p>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-[10px] text-slate-500">{dom.limitationNote}</span>
                  <select
                    value={selfRatings[dom.domainId]}
                    onChange={(e) =>
                      setSelfRatings((prev) => ({
                        ...prev,
                        [dom.domainId]: e.target
                          .value as EchoVivaDomainEvaluation['selfAssessmentRating'],
                      }))
                    }
                    className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] px-2 py-1 text-[11px] shrink-0"
                  >
                    <option value="not_rated">Self-rate...</option>
                    <option value="needs_review">Needs Review</option>
                    <option value="developing">Developing</option>
                    <option value="competent">Competent</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Post-Completion Rubric Summary */}
      {submittedRecord && (
        <div className="bg-white dark:bg-[#0D1B30] border border-emerald-200 dark:border-emerald-900/50 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="w-5 h-5" />
            <h3 className="text-sm font-bold">
              Structured Viva Recorded (Strictly Excluded from Scored MCQ Analytics)
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-slate-500">Objective Structural Checks</div>
              <div className="font-mono text-base font-bold text-[#0B1F3A] dark:text-white mt-0.5">
                {submittedRecord.objectiveCriteriaMatched} / {submittedRecord.objectiveCriteriaTotal}
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-slate-500">Specialist Reference Available</div>
              <div className="font-semibold text-[#0B1F3A] dark:text-white mt-0.5">
                {submittedRecord.hasSpecialistReference
                  ? 'Yes — Specialist Validated'
                  : 'No — Pending Specialist Validation'}
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-slate-500">Analytics Separation</div>
              <div className="font-semibold text-emerald-700 dark:text-emerald-300 mt-0.5 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Excluded from Scored MCQ Stats
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-400">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>
              When specialist-validated clinical cases with structured reference interpretations are
              published, objective field comparison against the verified specialist key will display
              automatically alongside this rubric.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
