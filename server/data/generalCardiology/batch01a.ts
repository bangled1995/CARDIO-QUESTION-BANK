/**
 * Protected Server-Side General Cardiology Question Bank — Batch 1A (GC-0001 to GC-0013)
 * Categories: ACS (4), CCS (3), Heart Failure (3), Cardiomyopathies (2), Arrhythmias (1).
 * Strictly server-only unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_01A: CardiologyQuestion[] = [
  // GC-0001 | ACS | Foundation | correctIndex 0
  buildGeneralCardiologyQuestion({
    id: 'GC-0001',
    batchId: 'phase-7a-batch-01',
    title: 'NSTEMI Immediate Invasive Timing with Refractory Ischaemia',
    category: 'Acute coronary syndromes',
    subcategory: 'NSTE-ACS risk stratification and invasive timing',
    learningObjective:
      'Identify very-high-risk NSTE-ACS criteria mandating an immediate (<2 hours) invasive strategy under 2023 ESC and 2025 ACC/AHA ACS guidelines.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '64-year-old man presenting to an emergency department with 24/7 primary PCI capability',
    medicalHistory: 'Hypertension, type 2 diabetes mellitus, 35 pack-year smoking history; taking ramipril 5 mg and metformin 1 g twice daily.',
    clinicalExamination:
      'Diaphoretic and distressed despite sublingual nitroglycerin and IV morphine 4 mg. BP 102/66 mmHg, HR 104 bpm, SpO2 96% on air, bibasal fine crackles.',
    clinicalVignette:
      'A 64-year-old man presents with 2 hours of severe substernal chest tightness radiating to the jaw. Despite aspirin 300 mg, IV unfractionated heparin, and titrated intravenous glyceryl trinitrate, he continues to experience 8/10 ischaemic chest pain with transient 3 mm horizontal ST-segment depression in V3–V6 and 1.5 mm ST elevation in aVR. Initial high-sensitivity cardiac troponin T is markedly elevated. Which management strategy is most appropriate now?',
    investigations: [
      { parameter: 'hs-cTnT (0 h)', siValue: '184 ng/L', conventionalValue: '0.184 ng/mL', referenceRange: '<14 ng/L', flag: 'Critical' },
      { parameter: 'Serum creatinine', siValue: '98 µmol/L', conventionalValue: '1.11 mg/dL', referenceRange: '62–106 µmol/L', flag: 'Normal' },
      { parameter: 'Haemoglobin', siValue: '142 g/L', conventionalValue: '14.2 g/dL', referenceRange: '130–170 g/L', flag: 'Normal' },
      { parameter: '12-lead ECG', siValue: '3 mm ST depression V3–V6; 1.5 mm ST elevation aVR', referenceRange: 'Sinus rhythm without ST deviation', flag: 'Critical' },
    ],
    options: [
      'Immediate invasive coronary angiography within 2 hours',
      'Early invasive coronary angiography within 24 hours after loading prasugrel',
      'Intravenous fibrinolysis with tenecteplase followed by rescue PCI if pain persists',
      'Urgent coronary CT angiography to exclude left main stenosis prior to catheterisation',
      'Conservative stabilisation with high-dose intravenous beta-blocker and angiography at 48–72 hours',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Refractory angina despite optimal anti-ischaemic therapy, accompanied by diffuse ST depression with ST elevation in aVR (suggesting left main or severe proximal multivessel ischaemia) and pulmonary congestion, meets very-high-risk NSTE-ACS criteria. Both 2023 ESC ACS Guidelines (Class I, Level C) and 2025 ACC/AHA ACS Guideline mandate an immediate invasive strategy (<2 hours).',
    incorrectOptionExplanations: {
      '1': 'An early (<24 h) strategy applies to stabilised high-risk NSTEMI without refractory pain; routine prasugrel pretreatment before defining anatomy in NSTE-ACS is contraindicated (Class III) due to bleeding risk.',
      '2': 'Fibrinolysis is strictly contraindicated in NSTE-ACS without persistent ST-segment elevation and increases intracranial haemorrhage and mortality.',
      '3': 'CCTA is reserved for low-to-intermediate clinical likelihood suspected ACS with non-diagnostic ECG and normal/borderline troponin, never unstable very-high-risk NSTEMI.',
      '4': 'Delaying angiography to 48–72 hours risks progression to cardiogenic shock or VF; high-dose IV beta-blockers are hazardous with acute crackles and borderline blood pressure.',
    },
    pathophysiology:
      'Diffuse subendocardial ischaemia with reciprocal ST elevation in aVR reflects critical flow limitation in the left main stem, proximal LAD, or severe three-vessel disease with superimposed thrombus.',
    clinicalReasoning:
      'Classify the presentation as NSTE-ACS, identify very-high-risk features (refractory ischaemic pain, acute HF, diffuse ST depression + aVR ST elevation), and trigger immediate (<2 h) angiography without pre-angiography prasugrel.',
    clinicalManagementImplications:
      'Activate the catheterisation laboratory immediately, maintain IV unfractionated heparin, withhold oral P2Y12 pretreatment until surgical versus PCI strategy is defined, and prepare for left main PCI or urgent CABG.',
    examinationPearl:
      'In NSTE-ACS, very-high-risk features mandate immediate (<2 h) angiography regardless of the GRACE score.',
    commonExaminationTrap:
      'Loading prasugrel prior to coronary angiography in NSTE-ACS — Class III (harm) per ACCOAST and 2023 ESC ACS Guidelines.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class 1', levelOfEvidence: 'LOE B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'angiography'],
  }),

  // GC-0002 | ACS | Advanced | correctIndex 1
  buildGeneralCardiologyQuestion({
    id: 'GC-0002',
    batchId: 'phase-7a-batch-01',
    title: 'Multivessel STEMI Non-Culprit Revascularisation Strategy',
    category: 'Acute coronary syndromes',
    subcategory: 'Multivessel disease in STEMI',
    learningObjective:
      'Apply COMPLETE trial evidence and 2023 ESC / 2025 ACC/AHA ACS recommendations for complete revascularisation in haemodynamically stable STEMI.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '59-year-old woman post primary PCI for inferior STEMI',
    medicalHistory: 'Dyslipidaemia, well-controlled hypertension; no stroke, renal impairment, or cardiogenic shock.',
    clinicalExamination:
      'Pain-free and stable 2 hours post primary PCI. BP 126/74 mmHg, HR 68 bpm, clear lung fields, normal JVP.',
    clinicalVignette:
      'A 59-year-old woman undergoes successful primary PCI with a single drug-eluting stent to an occluded mid right coronary artery for acute inferior STEMI (TIMI 3 flow restored). Angiography also reveals a discrete 85% calcific stenosis in the proximal LAD (3.25 mm vessel) with TIMI 3 flow. She is haemodynamically stable without cardiogenic shock or heart failure. Based on current guidelines and landmark trials, what is the best management of the non-culprit LAD lesion?',
    investigations: [
      { parameter: 'Peak hs-cTnI', siValue: '14,200 ng/L', conventionalValue: '14.2 ng/mL', referenceRange: '<16 ng/L', flag: 'Critical' },
      { parameter: 'LVEF (bedside TTE)', siValue: '50%', referenceRange: '≥55%', flag: 'Low' },
      { parameter: 'eGFR', siValue: '84 mL/min/1.73m²', referenceRange: '>60 mL/min/1.73m²', flag: 'Normal' },
    ],
    options: [
      'Culprit-only revascularisation with revascularisation only for refractory angina',
      'Complete revascularisation of the non-culprit LAD stenosis during the index procedure or staged within 45 days',
      'Mandatory surgical referral for urgent CABG within 24 hours after stopping ticagrelor',
      'Defer all invasive assessment until a routine stress CMR is performed at 6 months',
      'Routine intra-aortic balloon pump insertion followed by staged PCI at 3 months',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In haemodynamically stable STEMI with multivessel disease, COMPLETE (n=4,041) showed a 26% relative risk reduction in CV death or MI (7.8% vs 10.5%, HR 0.74, p=0.004) with complete revascularisation versus culprit-only PCI. Both 2023 ESC ACS (Class I, Level A) and 2025 ACC/AHA ACS recommend complete revascularisation during the index procedure or staged within 45 days.',
    incorrectOptionExplanations: {
      '0': 'Culprit-only index PCI applies to STEMI with cardiogenic shock (CULPRIT-SHOCK), not haemodynamically stable STEMI.',
      '2': 'Stopping ticagrelor immediately after fresh RCA stenting risks acute stent thrombosis; discrete single-vessel proximal LAD stenosis is readily treated by staged PCI.',
      '3': 'Delaying assessment for 6 months exposes the patient to early non-culprit plaque rupture and recurrent MI.',
      '4': 'Routine IABP provides no benefit in haemodynamically stable STEMI.',
    },
    pathophysiology:
      'Acute STEMI drives systemic pan-coronary inflammatory activation; severe non-culprit stenoses frequently harbour thin-cap fibroatheromas prone to early destabilisation.',
    clinicalReasoning:
      'Separate haemodynamically stable multivessel STEMI (COMPLETE -> Class I A complete revascularisation) from cardiogenic shock STEMI (CULPRIT-SHOCK -> culprit-only index PCI).',
    clinicalManagementImplications:
      'Schedule index-admission or early outpatient staged PCI (within 45 days) to the proximal LAD alongside potent DAPT and intensive lipid lowering.',
    examinationPearl:
      'Stable multivessel STEMI = COMPLETE (Class I A complete revascularisation within 45 days); Cardiogenic shock STEMI = CULPRIT-SHOCK (Class I B culprit-only index PCI).',
    commonExaminationTrap:
      'Conflating CULPRIT-SHOCK with haemodynamically stable STEMI and leaving an 85% proximal LAD lesion untreated.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class 1', levelOfEvidence: 'LOE A' },
    ],
    trialIds: ['trial-complete', 'trial-culprit-shock'],
    relatedModuleLinks: ['angiography'],
  }),

  // GC-0003 | ACS | Specialist | correctIndex 2
  buildGeneralCardiologyQuestion({
    id: 'GC-0003',
    batchId: 'phase-7a-batch-01',
    title: 'Post-ACS Antithrombotic De-escalation in AF with High Bleeding Risk',
    category: 'Acute coronary syndromes',
    subcategory: 'Oral anticoagulation overlap and ARC-HBR',
    learningObjective:
      'Apply AUGUSTUS and 2023 ESC ACS Guidelines to select apixaban dosing and triple-to-dual antithrombotic duration after PCI in atrial fibrillation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    patientDemographics: '76-year-old man with permanent AF undergoing PCI for NSTEMI',
    medicalHistory: 'Permanent AF (CHA2DS2-VA 4), prior upper GI bleed 14 months ago (healed ulcer), CKD stage 3a; takes apixaban 5 mg twice daily.',
    clinicalExamination:
      'Uncomplicated radial PCI with a single DES to mid-LCx; BP 128/76 mmHg, HR 72 bpm irregularly irregular.',
    clinicalVignette:
      'A 76-year-old man with permanent atrial fibrillation (CHA2DS2-VA 4) and an upper GI bleed 14 months ago undergoes uncomplicated radial PCI with one drug-eluting stent to a non-calcified mid-circumflex lesion for NSTEMI. He received periprocedural aspirin and clopidogrel alongside apixaban 5 mg twice daily. His weight is 78 kg, serum creatinine 118 µmol/L (eGFR 52 mL/min/1.73m²), and haemoglobin 118 g/L. What is the most appropriate discharge antithrombotic regimen?',
    investigations: [
      { parameter: 'Serum creatinine', siValue: '118 µmol/L', conventionalValue: '1.33 mg/dL', referenceRange: '62–106 µmol/L', flag: 'High' },
      { parameter: 'eGFR', siValue: '52 mL/min/1.73m²', referenceRange: '>60 mL/min/1.73m²', flag: 'Low' },
      { parameter: 'Haemoglobin', siValue: '118 g/L', conventionalValue: '11.8 g/dL', referenceRange: '130–170 g/L', flag: 'Low' },
      { parameter: 'Body weight', siValue: '78 kg', conventionalValue: '172 lb', flag: 'Normal' },
    ],
    options: [
      'Warfarin (INR 2.0–3.0) + aspirin 75 mg + ticagrelor 90 mg twice daily for 6 months',
      'Apixaban 2.5 mg twice daily + aspirin 75 mg + prasugrel 10 mg daily for 3 months',
      'Triple therapy (apixaban 5 mg twice daily + aspirin 75 mg + clopidogrel 75 mg) for up to 1 week, then apixaban 5 mg twice daily + clopidogrel 75 mg for 6–12 months, plus PPI',
      'Discontinue apixaban for 12 months and treat with aspirin + ticagrelor 90 mg twice daily',
      'Discontinue both antiplatelet agents at discharge and continue apixaban 5 mg twice daily monotherapy immediately',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In AUGUSTUS, apixaban plus clopidogrel without prolonged aspirin markedly reduced major or CRNM bleeding versus VKA and versus triple therapy without increasing ischaemic events. Under 2023 ESC ACS Guidelines, default triple therapy is limited to ≤1 week followed by NOAC + clopidogrel for 6 months in high bleeding risk (up to 12 months default) with PPI, then NOAC monotherapy. Apixaban remains 5 mg twice daily because he meets 0 of 3 reduction criteria (age <80, weight >60 kg, Cr <133 µmol/L).',
    incorrectOptionExplanations: {
      '0': 'Warfarin + ticagrelor triple therapy for 6 months carries extreme bleeding risk; ticagrelor/prasugrel are Class III contraindicated in triple therapy.',
      '1': 'Off-label apixaban underdosing raises cardioembolic stroke risk, and prasugrel is contraindicated in triple therapy.',
      '3': 'Stopping OAC in AF with CHA2DS2-VA 4 causes unacceptable stroke risk; DAPT does not substitute for anticoagulation.',
      '4': 'Stopping all antiplatelet therapy immediately post-stenting risks catastrophic acute stent thrombosis.',
    },
    pathophysiology:
      'Coronary stent thrombosis is platelet-driven (requiring P2Y12 inhibition) whereas LAA thrombosis in AF is fibrin/stasis-driven (requiring anticoagulation); prolonged triple therapy compounds GI bleeding.',
    clinicalReasoning:
      'Verify three elements: NOAC over VKA, full apixaban 5 mg BD dose (0/3 reduction criteria met), and short ≤1-week triple therapy transitioning to apixaban + clopidogrel + PPI.',
    clinicalManagementImplications:
      'Co-prescribe a PPI throughout combined therapy, monitor Hb and eGFR, and step down to apixaban 5 mg BD monotherapy at 6 months given ARC-HBR status and non-complex PCI.',
    examinationPearl:
      'Apixaban 2.5 mg BD reduction requires ≥2 of: Age ≥80 years, Weight ≤60 kg, Serum creatinine ≥133 µmol/L (1.5 mg/dL).',
    commonExaminationTrap:
      'Empirically halving apixaban to 2.5 mg twice daily solely because clopidogrel is co-prescribed.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'arc-hbr-2019-consensus' },
    ],
    trialIds: ['trial-augustus'],
    relatedModuleLinks: ['angiography', 'evidence-masterclass'],
  }),

  // GC-0004 | ACS | Specialist | correctIndex 3
  buildGeneralCardiologyQuestion({
    id: 'GC-0004',
    batchId: 'phase-7a-batch-01',
    title: 'Post-Infarction Acute Papillary Muscle Rupture Differentiation',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-infarction mechanical complications',
    learningObjective:
      'Differentiate acute posteromedial papillary muscle rupture from ventricular septal rupture using coronary anatomy, murmur physics, and pulmonary artery oximetry.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '68-year-old woman on day 4 after late-presenting inferior STEMI',
    medicalHistory: 'Presented 18 hours after symptom onset with inferior STEMI (occluded dominant RCA); managed conservatively.',
    clinicalExamination:
      'Sudden severe dyspnoea and shock. BP 78/48 mmHg, HR 122 bpm, SpO2 84% on 15 L/min O2, diffuse bilateral alveolar crackles, soft early systolic murmur at apex without thrill.',
    clinicalVignette:
      'Four days after a late-presenting inferior STEMI, a 68-year-old woman suddenly develops flash pulmonary oedema and hypotension (BP 78/48 mmHg). Auscultation reveals a soft, short apical systolic murmur without a parasternal thrill. Urgent pulmonary artery catheterisation shows PAWP 34 mmHg with giant v-waves of 58 mmHg, right atrial O2 saturation 62%, and pulmonary artery O2 saturation 63%. What is the most likely diagnosis?',
    investigations: [
      { parameter: 'PAWP mean / v-wave', siValue: '34 mmHg / v-wave 58 mmHg', referenceRange: '6–12 mmHg', flag: 'Critical' },
      { parameter: 'RA / PA O2 saturation', siValue: '62% / 63% (no step-up)', referenceRange: '65–75%', flag: 'Low' },
      { parameter: 'Arterial lactate', siValue: '5.4 mmol/L', conventionalValue: '48.6 mg/dL', referenceRange: '<2.0 mmol/L', flag: 'Critical' },
    ],
    options: [
      'Acute post-infarction ventricular septal rupture',
      'Left ventricular free wall rupture with subacute cardiac tamponade',
      'Acute right ventricular myocardial infarction',
      'Acute posteromedial papillary muscle rupture causing torrential mitral regurgitation',
      'Acute stent thrombosis with anterior re-infarction',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The posteromedial papillary muscle has a single blood supply (posterior descending artery, typically RCA), making it uniquely vulnerable to rupture 2–7 days post-inferior MI. Torrential MR into a non-compliant left atrium produces flash pulmonary oedema, a soft/short murmur (rapid LA-LV pressure equalisation), giant PAWP v-waves, and NO RA-to-PA oxygen saturation step-up.',
    incorrectOptionExplanations: {
      '0': 'VSR produces a loud harsh holosystolic murmur with a palpable parasternal thrill AND a ≥7–8% O2 saturation step-up from RA to RV/PA.',
      '1': 'Free wall rupture causes tamponade with clear lungs and equalised diastolic pressures, not flash pulmonary oedema with 58 mmHg PAWP v-waves.',
      '2': 'RV infarction presents with clear lungs, raised JVP, and low/normal PAWP rather than alveolar pulmonary oedema.',
      '4': 'She had no stent implanted and isolated anterior ischaemia does not explain sudden day-4 giant 58 mmHg v-waves.',
    },
    pathophysiology:
      'Single-vessel PDA perfusion leaves the posteromedial papillary muscle susceptible to ischaemic avulsion, creating a flail mitral leaflet, rapid LA pressure surge, pulmonary oedema, and severe forward-flow shock.',
    clinicalReasoning:
      'Day-4 inferior MI + flash pulmonary oedema + soft apical murmur + giant v-wave + NO oximetry step-up (RA 62% -> PA 63%) cleanly differentiates papillary muscle rupture from VSR.',
    clinicalManagementImplications:
      'Confirm by urgent bedside TTE/TOE, initiate afterload reduction if BP allows plus temporary mechanical support (IABP or VA-ECMO) as bridge to emergent surgical mitral valve replacement/repair.',
    examinationPearl:
      'Acute severe MR frequently has a SOFT or SILENT murmur because LA and LV pressures equalise rapidly — never rely on murmur loudness.',
    commonExaminationTrap:
      'Assuming giant PAWP v-waves alone rule out VSR — large VSR can also generate prominent v-waves, so confirming NO O2 step-up is essential.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class 1', levelOfEvidence: 'LOE B-NR' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),

  // GC-0005 | CCS | Advanced | correctIndex 4
  buildGeneralCardiologyQuestion({
    id: 'GC-0005',
    batchId: 'phase-7a-batch-01',
    title: 'ISCHEMIA Trial Application in Stable Moderate-to-Severe Ischaemia',
    category: 'Chronic coronary syndromes',
    subcategory: 'Revascularisation vs optimal medical therapy',
    learningObjective:
      'Apply ISCHEMIA trial findings and 2024 ESC CCS / 2023 AHA/ACC CCD guidelines in stable CAD after excluding left main disease and severe LV dysfunction.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '63-year-old man with stable CCS class II exertional angina',
    medicalHistory: 'Hypertension, hyperlipidaemia, no diabetes; taking aspirin 75 mg, atorvastatin 80 mg, bisoprolol 5 mg, amlodipine 5 mg.',
    clinicalExamination:
      'BP 124/72 mmHg, HR 58 bpm, normal heart sounds, clear chest, no oedema.',
    clinicalVignette:
      'A 63-year-old man with mild exertional angina (CCS class II) undergoes stress perfusion CMR demonstrating 14% reversible inferolateral ischaemia and LVEF 58%. Coronary CT angiography excludes left main stem stenosis (0% left main) and shows 75% mid-RCA and 70% obtuse marginal stenoses. His quality of life is satisfactory on optimal medical therapy. Based on the ISCHEMIA trial and current CCS guidelines, what should you advise regarding routine early invasive revascularisation?',
    investigations: [
      { parameter: 'Stress CMR ischaemic burden', siValue: '14% of LV myocardium (inferolateral)', referenceRange: '0%', flag: 'High' },
      { parameter: 'LVEF (CMR)', siValue: '58%', referenceRange: '≥55%', flag: 'Normal' },
      { parameter: 'CCTA left main stem', siValue: '0% stenosis (excluded)', referenceRange: '<50%', flag: 'Normal' },
      { parameter: 'LDL-C', siValue: '1.3 mmol/L', conventionalValue: '50 mg/dL', referenceRange: '<1.4 mmol/L', flag: 'Normal' },
    ],
    options: [
      'Routine early PCI is mandatory because ischaemic burden >10% reduces all-cause mortality by >30%',
      'Urgent CABG is indicated purely because two vessels have ≥70% stenosis',
      'Routine invasive PCI eliminates the need for long-term statin and antiplatelet therapy',
      'Optimal medical therapy is inferior to early PCI for preventing all-cause death at 5 years',
      'Continue guideline-directed medical therapy initially, as routine invasive revascularisation does not reduce death or overall MI in this population and is primarily indicated for refractory angina',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In ISCHEMIA (n=5,179; moderate-to-severe ischaemia with left main ≥50% and LVEF <35% excluded), an initial invasive strategy did not reduce the primary composite of CV death, MI, or hospitalisation for unstable angina/HF/resuscitated cardiac arrest compared with optimal medical therapy (HR 0.93, 95% CI 0.80–1.08, p=0.34). Invasive therapy improved angina quality of life primarily in symptomatic patients.',
    incorrectOptionExplanations: {
      '0': 'ISCHEMIA refuted the historical assumption that >10% ischaemia alone confers a survival benefit from routine revascularisation in non-left-main CCS with preserved LVEF.',
      '1': 'Non-left-main, non-LAD two-vessel CAD without diabetes or LVEF ≤35% has no survival advantage from CABG over GDMT.',
      '2': 'Revascularisation treats focal stenoses, not systemic atherosclerosis; lifelong GDMT remains essential.',
      '3': 'Extended follow-up (ISCHEMIA-EXTEND) confirmed no reduction in all-cause mortality with initial invasive management.',
    },
    pathophysiology:
      'Cardiovascular events in chronic coronary syndromes arise across the entire atherosclerotic burden rather than solely from a single haemodynamically severe plaque.',
    clinicalReasoning:
      'Confirm absence of ISCHEMIA exclusions (left main ≥50%, LVEF <35%, recent ACS, unacceptable angina, NYHA III–IV HF), then endorse GDMT first with escalation to PCI if angina becomes lifestyle-limiting.',
    clinicalManagementImplications:
      'Continue high-intensity statin (LDL-C <1.4 mmol/L), aspirin, and anti-anginal therapy; reserve coronary angiography/PCI for refractory symptoms.',
    examinationPearl:
      'ISCHEMIA mandated blinded CCTA before randomisation specifically to exclude ≥50% left main disease.',
    commonExaminationTrap:
      'Applying ISCHEMIA to left main disease or severe ischaemic cardiomyopathy (LVEF ≤35%), which were excluded from the trial.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class 1', levelOfEvidence: 'LOE A' },
    ],
    trialIds: ['trial-ischemia'],
    relatedModuleLinks: ['angiography', 'evidence-masterclass'],
  }),

  // GC-0006 | CCS | Advanced | correctIndex 0
  buildGeneralCardiologyQuestion({
    id: 'GC-0006',
    batchId: 'phase-7a-batch-01',
    title: 'Epicardial Coronary Vasospasm Pharmacotherapy Contraindication',
    category: 'Chronic coronary syndromes',
    subcategory: 'ANOCA / INOCA and vasospastic angina',
    learningObjective:
      'Recognise epicardial vasospastic angina and identify why non-selective beta-blockers exacerbate spasm while calcium channel blockers are first-line.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    patientDemographics: '51-year-old woman with recurrent nocturnal resting chest pain',
    medicalHistory: 'Active 20 pack-year smoker, Raynaud phenomenon; no diabetes or hypertension.',
    clinicalExamination:
      'Normal inter-ictal examination; BP 116/70 mmHg, HR 64 bpm, normal heart sounds.',
    clinicalVignette:
      'A 51-year-old woman who smokes experiences severe substernal chest pain waking her at 04:00 several nights weekly, resolving within 5 minutes of sublingual nitroglycerin. A witnessed ECG during pain shows transient 3 mm ST elevation in leads II, III, and aVF that normalises completely with nitrate. Coronary angiography shows unobstructed arteries, and intracoronary acetylcholine provocation reproduces >90% focal RCA spasm with chest pain and inferior ST elevation. Which medication should be AVOIDED because it may worsen her episodes?',
    investigations: [
      { parameter: 'Serial hs-cTnI', siValue: '4 ng/L → 5 ng/L', referenceRange: '<16 ng/L', flag: 'Normal' },
      { parameter: 'Coronary angiography', siValue: 'Unobstructed epicardial coronaries (<20%)', flag: 'Normal' },
      { parameter: 'ACh provocation', siValue: '>90% focal RCA spasm + ischaemic ECG + pain', flag: 'Critical' },
    ],
    options: [
      'Non-selective beta-blocker (propranolol)',
      'Diltiazem (non-dihydropyridine calcium channel blocker)',
      'Amlodipine (dihydropyridine calcium channel blocker)',
      'Long-acting oral isosorbide mononitrate',
      'Nicorandil (potassium-channel opener and nitrate donor)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Non-selective beta-blockers (propranolol) block beta-2-mediated coronary vasodilation, leaving alpha-1-adrenergic vasoconstriction unopposed and precipitating prolonged or refractory spasm. Under 2024 ESC CCS Guidelines (Class I, Level A), calcium channel blockers (diltiazem or dihydropyridine CCB) plus strict smoking cessation are first-line therapy.',
    incorrectOptionExplanations: {
      '1': 'Diltiazem is a first-line, guideline-recommended coronary vasodilator for vasospastic angina (Class I A).',
      '2': 'Amlodipine is an effective long-acting first-line vasodilator and may be combined with diltiazem in refractory spasm.',
      '3': 'Long-acting nitrates provide effective second-line adjunctive vasodilation timed to nocturnal/early-morning risk.',
      '4': 'Nicorandil is a recognised second-line vasodilator for refractory epicardial vasospasm.',
    },
    pathophysiology:
      'Rho-kinase-mediated vascular smooth muscle hyper-reactivity and endothelial nitric oxide deficiency cause focal epicardial spasm; beta-2 blockade shifts tone toward unopposed alpha-adrenergic vasoconstriction.',
    clinicalReasoning:
      'Identify COVADIS-confirmed epicardial vasospasm (circadian rest angina + transient ST elevation + >90% provoked spasm) -> avoid non-selective beta-blockers and high-dose aspirin.',
    clinicalManagementImplications:
      'Enforce smoking cessation, initiate high-dose diltiazem or amlodipine, add bedtime long-acting nitrate or nicorandil if needed, and avoid propranolol, ergots, and triptans.',
    examinationPearl:
      'Smoking cessation + calcium channel blockers are first-line for vasospastic angina; non-selective beta-blockers are contraindicated.',
    commonExaminationTrap:
      'Prescribing propranolol or high-dose aspirin (>325 mg/day, which inhibits prostacyclin) in vasospastic angina.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2020-inoca-consensus' },
    ],
    relatedModuleLinks: ['angiography', 'ecg'],
  }),

  // GC-0007 | CCS | Specialist | correctIndex 1
  buildGeneralCardiologyQuestion({
    id: 'GC-0007',
    batchId: 'phase-7a-batch-01',
    title: 'Dual-Pathway Antithrombotic Therapy in High-Risk Polyvascular CCS (COMPASS)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Long-term dual antithrombotic therapy',
    learningObjective:
      'Select vascular-dose rivaroxaban 2.5 mg twice daily plus aspirin for high-ischaemic-risk, low-bleeding-risk polyvascular CCS based on COMPASS.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    patientDemographics: '67-year-old man with stable multivessel CAD, type 2 diabetes, and symptomatic PAD',
    medicalHistory: 'CABG 4 years ago for 3VD, type 2 diabetes mellitus, intermittent claudication (ABI 0.72), no prior bleeding, stroke, or AF.',
    clinicalExamination:
      'BP 126/74 mmHg, HR 66 bpm regular, reduced pedal pulses, normal cardiac auscultation.',
    clinicalVignette:
      'A 67-year-old man with prior CABG 4 years ago, type 2 diabetes mellitus, and symptomatic peripheral artery disease (ABI 0.72) attends clinic in sinus rhythm. His eGFR is 54 mL/min/1.73m², haemoglobin 144 g/L, LDL-C 1.2 mmol/L on rosuvastatin + ezetimibe, and he has no bleeding or stroke history. He currently takes aspirin 75 mg daily. Adding which antithrombotic agent is supported by landmark trial evidence to reduce both MACE and major adverse limb events?',
    investigations: [
      { parameter: 'Ankle-brachial index', siValue: '0.72 (right), 0.76 (left)', referenceRange: '0.91–1.30', flag: 'Low' },
      { parameter: 'eGFR', siValue: '54 mL/min/1.73m²', referenceRange: '>60 mL/min/1.73m²', flag: 'Low' },
      { parameter: 'LDL-C', siValue: '1.2 mmol/L', conventionalValue: '46 mg/dL', referenceRange: '<1.4 mmol/L', flag: 'Normal' },
    ],
    options: [
      'Rivaroxaban 20 mg once daily added to aspirin 75 mg daily',
      'Rivaroxaban 2.5 mg twice daily added to aspirin 75 mg daily',
      'Warfarin targeted to INR 2.0–3.0 added to aspirin 75 mg daily',
      'Apixaban 5 mg twice daily replacing aspirin',
      'Prasugrel 10 mg once daily added to aspirin 75 mg daily',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In COMPASS (n=27,395), vascular-dose rivaroxaban 2.5 mg twice daily plus aspirin reduced CV death, stroke, or MI by 24% (HR 0.76, p<0.001) and major adverse limb events by 46% in stable CAD/PAD without high bleeding risk. Under 2024 ESC CCS and PAAD Guidelines (Class IIa, Level A), adding rivaroxaban 2.5 mg twice daily should be considered in high-ischaemic-risk polyvascular disease.',
    incorrectOptionExplanations: {
      '0': 'Full AF-dose rivaroxaban 20 mg daily plus aspirin causes severe haemorrhage without COMPASS validation.',
      '2': 'Warfarin plus aspirin markedly increases intracranial haemorrhage without superior net clinical benefit.',
      '3': 'Apixaban monotherapy has not been established over aspirin in sinus-rhythm stable CAD/PAD.',
      '4': 'Prasugrel 10 mg daily is not indicated in stable CCS without recent PCI/ACS.',
    },
    pathophysiology:
      'Polyvascular atherosclerosis generates persistent thrombin-driven PAR-1 platelet activation; combining very-low-dose Factor Xa inhibition with COX-1 inhibition suppresses both coronary and peripheral limb thrombosis.',
    clinicalReasoning:
      'Verify high ischaemic risk (multivessel CAD + PAD + T2DM + CKD) + low bleeding risk (no prior haemorrhage/lacunar stroke, eGFR >15) -> exact COMPASS regimen: rivaroxaban 2.5 mg twice daily + aspirin.',
    clinicalManagementImplications:
      'Add rivaroxaban 2.5 mg twice daily to aspirin 75–100 mg daily, maintain LDL-C <1.4 mmol/L and cardiometabolic agents, and monitor haemoglobin and eGFR.',
    examinationPearl:
      'The COMPASS vascular dose is rivaroxaban 2.5 mg TWICE daily plus aspirin — distinct from AF/VTE dosing.',
    commonExaminationTrap:
      'Prescribing rivaroxaban 2.5 mg twice daily to patients with prior haemorrhagic/lacunar stroke or eGFR <15 mL/min/1.73m².',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-compass'],
    relatedModuleLinks: ['evidence-masterclass'],
  }),

  // GC-0008 | Heart Failure | Foundation | correctIndex 2
  buildGeneralCardiologyQuestion({
    id: 'GC-0008',
    batchId: 'phase-7a-batch-01',
    title: 'Four-Pillar Foundational GDMT in Non-Diabetic HFrEF',
    category: 'Heart failure',
    subcategory: 'HFrEF foundational four-pillar therapy',
    learningObjective:
      'Select the four Class I disease-modifying drug classes for HFrEF (LVEF ≤40%) regardless of diabetes status.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '61-year-old man with newly diagnosed non-ischaemic HFrEF (NYHA class II)',
    medicalHistory: 'No diabetes mellitus, no asthma, no angioedema; takes furosemide 40 mg daily only.',
    clinicalExamination:
      'Euvolaemic. BP 124/76 mmHg, HR 78 bpm regular, normal JVP, clear lungs, no ankle oedema.',
    clinicalVignette:
      'A 61-year-old man without diabetes mellitus is diagnosed with non-ischaemic HFrEF (LVEF 30%, NYHA class II) after normal coronary angiography. He is euvolaemic with BP 124/76 mmHg, HR 78 bpm, serum potassium 4.3 mmol/L, and eGFR 68 mL/min/1.73m². Which drug combination represents foundational Class I guideline-directed medical therapy to reduce mortality and heart failure hospitalisation?',
    investigations: [
      { parameter: 'LVEF (TTE)', siValue: '30%', referenceRange: '≥55%', flag: 'Low' },
      { parameter: 'NT-proBNP', siValue: '2,450 ng/L', conventionalValue: '2,450 pg/mL', referenceRange: '<125 ng/L', flag: 'High' },
      { parameter: 'Serum potassium', siValue: '4.3 mmol/L', conventionalValue: '4.3 mEq/L', referenceRange: '3.5–5.0 mmol/L', flag: 'Normal' },
      { parameter: 'eGFR', siValue: '68 mL/min/1.73m²', referenceRange: '>60 mL/min/1.73m²', flag: 'Normal' },
    ],
    options: [
      'ACE inhibitor + loop diuretic + digoxin + ivabradine',
      'ARNI + beta-blocker + calcium channel blocker + statin',
      'ARNI (or ACEi) + evidence-based beta-blocker + mineralocorticoid receptor antagonist + SGLT2 inhibitor',
      'ARB + beta-blocker + hydralazine/isosorbide dinitrate (omit SGLT2i because he is non-diabetic)',
      'SGLT2 inhibitor + MRA + vericiguat (defer beta-blocker until LVEF >35%)',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Both 2021/2023 ESC HF Guidelines and 2022 AHA/ACC/HFSA HF Guideline assign Class I, Level A recommendations to all four foundational pillars of HFrEF: ARNI (or ACEi), evidence-based beta-blocker (bisoprolol, carvedilol, metoprolol succinate, or nebivolol), MRA (spironolactone/eplerenone), and SGLT2 inhibitor (dapagliflozin/empagliflozin) irrespective of diabetes status (DAPA-HF, EMPEROR-Reduced).',
    incorrectOptionExplanations: {
      '0': 'Loop diuretics, digoxin, and ivabradine do not reduce all-cause mortality as primary pillars; ivabradine is second-line for sinus HR ≥70 bpm despite target beta-blocker.',
      '1': 'CCBs and routine statins in non-ischaemic HFrEF confer no mortality benefit; non-dihydropyridine CCBs are harmful.',
      '3': 'SGLT2 inhibitors confer identical CV death/HF hospitalisation benefits in non-diabetic HFrEF.',
      '4': 'Beta-blockers must be initiated early once euvolaemic — never deferred until LVEF >35%.',
    },
    pathophysiology:
      'Combined blockade of sympathetic, RAAS, neprilysin, and cardiorenal pathways produces additive reductions in sudden death, pump failure, and adverse remodelling.',
    clinicalReasoning:
      'Normal BP, HR, K+, and eGFR permit rapid simultaneous/sequential initiation of all four Class I pillars followed by close uptitration (STRONG-HF strategy).',
    clinicalManagementImplications:
      'Start sacubitril/valsartan (or ACEi), bisoprolol/carvedilol, eplerenone/spironolactone, and dapagliflozin/empagliflozin 10 mg daily; recheck U&Es in 1–2 weeks and repeat TTE after ≥3 months.',
    examinationPearl:
      'SGLT2 inhibitors carry a Class I, Level A indication across HFrEF, HFmrEF, and HFpEF regardless of diabetes mellitus.',
    commonExaminationTrap:
      'Withholding dapagliflozin or empagliflozin because HbA1c is normal.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class 1', levelOfEvidence: 'LOE A' },
    ],
    trialIds: ['trial-dapa-hf', 'trial-emperor-reduced', 'trial-strong-hf'],
    relatedModuleLinks: ['echo', 'evidence-masterclass'],
  }),

  // GC-0009 | Heart Failure | Advanced | correctIndex 3
  buildGeneralCardiologyQuestion({
    id: 'GC-0009',
    batchId: 'phase-7a-batch-01',
    title: 'HFpEF Therapy Escalation with Non-Steroidal MRA (FINEARTS-HF)',
    category: 'Heart failure',
    subcategory: 'HFmrEF and HFpEF pharmacotherapy',
    learningObjective:
      'Apply FINEARTS-HF trial evidence for finerenone on top of SGLT2 inhibitor therapy in symptomatic HFpEF.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '74-year-old woman with symptomatic HFpEF (LVEF 58%, NYHA II–III)',
    medicalHistory: 'Hypertension, paroxysmal AF (on apixaban), CKD stage 3a; takes empagliflozin 10 mg, furosemide 40 mg, candesartan 16 mg, bisoprolol 5 mg.',
    clinicalExamination:
      'BP 130/74 mmHg, HR 64 bpm, trace ankle oedema, clear lung fields.',
    clinicalVignette:
      'A 74-year-old woman with HFpEF (LVEF 58%, LAVI 44 mL/m², E/e′ 16, NT-proBNP 1,180 ng/L) remains symptomatic in NYHA class II–III despite empagliflozin 10 mg daily, diuretics, and controlled blood pressure. Serum potassium is 4.4 mmol/L and eGFR is 48 mL/min/1.73m². Based on randomised trial evidence in HFmrEF/HFpEF, adding which agent significantly reduces total worsening heart failure events and cardiovascular death?',
    investigations: [
      { parameter: 'LVEF', siValue: '58%', referenceRange: '≥55%', flag: 'Normal' },
      { parameter: 'NT-proBNP', siValue: '1,180 ng/L', conventionalValue: '1,180 pg/mL', referenceRange: '<125 ng/L', flag: 'High' },
      { parameter: 'Serum potassium', siValue: '4.4 mmol/L', conventionalValue: '4.4 mEq/L', referenceRange: '3.5–5.0 mmol/L', flag: 'Normal' },
      { parameter: 'eGFR', siValue: '48 mL/min/1.73m²', referenceRange: '>60 mL/min/1.73m²', flag: 'Low' },
    ],
    options: [
      'Ivabradine 5 mg twice daily',
      'Oral isosorbide mononitrate 60 mg daily',
      'Vericiguat 10 mg daily',
      'Finerenone (non-steroidal mineralocorticoid receptor antagonist)',
      'Digoxin 125 µg daily',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In FINEARTS-HF (n=6,001; LVEF ≥40%), finerenone significantly reduced total worsening heart failure events and CV death versus placebo (rate ratio 0.84, 95% CI 0.74–0.95, p=0.007), including in patients already treated with an SGLT2 inhibitor.',
    incorrectOptionExplanations: {
      '0': 'Ivabradine is restricted to sinus-rhythm HFrEF (LVEF ≤35%, HR ≥70 bpm) and can worsen chronotropic incompetence in HFpEF.',
      '1': 'Isosorbide mononitrate reduced daily activity levels in NEAT-HFpEF and is not recommended in HFpEF.',
      '2': 'Vericiguat failed to improve outcomes in HFpEF (VITALITY-HFpEF).',
      '4': 'Digoxin has no proven outcome benefit in modern HFpEF and carries toxicity risk in CKD.',
    },
    pathophysiology:
      'Mineralocorticoid receptor overactivation promotes myocardial fibrosis, inflammation, and renal sodium retention in HFpEF; selective non-steroidal antagonism mitigates these pathways.',
    clinicalReasoning:
      'Already on Class I A SGLT2i (EMPEROR-Preserved/DELIVER); among remaining choices, only finerenone has definitive positive phase 3 outcome evidence in LVEF ≥40% (FINEARTS-HF).',
    clinicalManagementImplications:
      'Initiate finerenone 10 mg daily (given eGFR 25–60), check K+ and creatinine at 4 weeks, and uptitrate to 20 mg if K+ stays ≤4.8 mmol/L.',
    examinationPearl:
      'FINEARTS-HF made finerenone the second drug class after SGLT2 inhibitors with a clear primary-endpoint win across HFmrEF/HFpEF (LVEF ≥40%).',
    commonExaminationTrap:
      'Prescribing long-acting nitrates for exertional dyspnoea in HFpEF (impairs activity in NEAT-HFpEF).',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-2023-hfpef-ecdp' },
    ],
    trialIds: ['trial-emperor-preserved', 'trial-finearts-hf'],
    relatedModuleLinks: ['evidence-masterclass'],
  }),

  // GC-0010 | Heart Failure | Specialist | correctIndex 4
  buildGeneralCardiologyQuestion({
    id: 'GC-0010',
    batchId: 'phase-7a-batch-01',
    title: 'Intravenous Iron Repletion Thresholds in Non-Anaemic HFrEF',
    category: 'Heart failure',
    subcategory: 'Iron deficiency and comorbidities in HFrEF',
    learningObjective:
      'Apply HF-specific iron deficiency criteria (ferritin <100 or 100–299 + TSAT <20%) and select intravenous rather than oral iron.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    patientDemographics: '66-year-old man with ischaemic HFrEF (LVEF 34%, NYHA II–III)',
    medicalHistory: 'Prior anterior MI; adherent to target four-pillar GDMT. Normal bidirectional GI endoscopy 3 months ago.',
    clinicalExamination:
      'Euvolaemic, BP 114/68 mmHg, HR 62 bpm, no pallor.',
    clinicalVignette:
      'A 66-year-old man with ischaemic HFrEF (LVEF 34%) remains in NYHA class II–III despite maximally tolerated four-pillar GDMT. Blood tests show a normal haemoglobin of 136 g/L (13.6 g/dL), serum ferritin 168 µg/L, and transferrin saturation (TSAT) 15%. Recent upper and lower GI endoscopy was normal. What is the most appropriate management of his iron status?',
    investigations: [
      { parameter: 'Haemoglobin', siValue: '136 g/L', conventionalValue: '13.6 g/dL', referenceRange: '130–170 g/L', flag: 'Normal' },
      { parameter: 'Serum ferritin', siValue: '168 µg/L', conventionalValue: '168 ng/mL', referenceRange: '30–300 µg/L', flag: 'Normal' },
      { parameter: 'Transferrin saturation (TSAT)', siValue: '15%', referenceRange: '20–50%', flag: 'Low' },
    ],
    options: [
      'No iron therapy because haemoglobin is normal (136 g/L)',
      'No iron therapy because serum ferritin exceeds 100 µg/L',
      'Oral ferrous fumarate 210 mg three times daily for 16 weeks',
      'Subcutaneous darbepoetin alfa targeting haemoglobin >150 g/L',
      'Intravenous iron repletion (ferric carboxymaltose or ferric derisomaltose) to improve symptoms, quality of life, and reduce HF hospitalisation',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'HF iron deficiency is defined as ferritin <100 µg/L OR ferritin 100–299 µg/L WITH TSAT <20% irrespective of anaemia. Under the 2023 ESC HF Focused Update, IV ferric carboxymaltose or ferric derisomaltose is Class I, Level A to improve symptoms and QoL, and Class IIa, Level A to reduce HF hospitalisations.',
    incorrectOptionExplanations: {
      '0': 'Iron drives cardiac and skeletal mitochondrial energetics independent of haemoglobin; IV iron benefits non-anaemic HFrEF.',
      '1': 'Ferritin is elevated by chronic HF inflammation; ferritin 100–299 µg/L with TSAT <20% still represents functional iron deficiency.',
      '2': 'Oral iron failed in IRONOUT-HF because elevated hepcidin blocks gut absorption.',
      '3': 'Darbepoetin alfa failed to reduce mortality/HF hospitalisation and increased stroke in RED-HF (Class III, harm).',
    },
    pathophysiology:
      'Chronic inflammation raises hepcidin, blocking intestinal ferroportin; IV iron bypasses enterocyte blockade to restore myocardial oxidative phosphorylation.',
    clinicalReasoning:
      'Check HF criteria (ferritin 168 + TSAT 15% = functional iron deficiency) -> IV iron (not oral iron, not ESA).',
    clinicalManagementImplications:
      'Administer weight/Hb-calculated IV ferric carboxymaltose or ferric derisomaltose and recheck ferritin/TSAT at 3–6 months.',
    examinationPearl:
      'HF iron deficiency = Ferritin <100 µg/L OR (Ferritin 100–299 µg/L AND TSAT <20%) -> IV iron even with normal Hb.',
    commonExaminationTrap:
      'Withholding IV iron because Hb (136 g/L) and ferritin (168 µg/L) appear "normal" on routine lab reference ranges.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class 2a', levelOfEvidence: 'LOE B-R' },
    ],
    relatedModuleLinks: ['evidence-masterclass'],
  }),

  // GC-0011 | Cardiomyopathies | Advanced | correctIndex 0
  buildGeneralCardiologyQuestion({
    id: 'GC-0011',
    batchId: 'phase-7a-batch-01',
    title: 'Mandatory Monoclonal Protein Screen Before ATTR Bone Scintigraphy',
    category: 'Cardiomyopathies',
    subcategory: 'Cardiac amyloidosis (ATTR vs AL diagnostic pathway)',
    learningObjective:
      'Perform serum free light chains plus serum and urine immunofixation before non-invasively diagnosing ATTR amyloidosis via bone scintigraphy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '77-year-old man with HFpEF, carpal tunnel history, and concentric LV thickening',
    medicalHistory: 'Bilateral carpal tunnel decompression 5 years ago, lumbar spinal stenosis, progressive dyspnoea.',
    clinicalExamination:
      'BP 108/68 mmHg, HR 74 bpm, JVP +4 cm, quiet heart sounds, mild ankle oedema.',
    clinicalVignette:
      'A 77-year-old man with prior bilateral carpal tunnel syndrome and lumbar spinal stenosis presents with HFpEF. TTE shows concentric LV wall thickness 16 mm, biatrial enlargement, LVEF 54%, and GLS -11% with apical sparing. ECG demonstrates low limb-lead QRS voltages. Which diagnostic combination must be obtained BEFORE diagnosing ATTR cardiac amyloidosis non-invasively with technetium bone scintigraphy?',
    investigations: [
      { parameter: 'IVSd / LVPWd', siValue: '16 mm / 15 mm', referenceRange: '6–10 mm', flag: 'High' },
      { parameter: 'LV GLS', siValue: '-11.0% (apical sparing ratio 2.6)', referenceRange: '-18% to -22%', flag: 'Low' },
      { parameter: 'NT-proBNP', siValue: '3,840 ng/L', conventionalValue: '3,840 pg/mL', referenceRange: '<125 ng/L', flag: 'High' },
    ],
    options: [
      'Serum free light-chain assay (kappa/lambda ratio) plus serum and urine immunofixation electrophoresis',
      'Serum protein electrophoresis (SPEP) alone without immunofixation',
      'Immediate initiation of tafamidis 61 mg daily based on echocardiographic apical sparing alone',
      'Genetic testing for TTR variants alone before any haematological workup',
      'Abdominal fat pad aspiration as a mandatory test to exclude ATTR amyloidosis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Perugini Grade 2–3 bone scintigraphy has >99% specificity for ATTR cardiac amyloidosis ONLY after a monoclonal protein has been excluded by ALL THREE tests: serum free light chains (FLC), serum immunofixation electrophoresis (SPIE), and urine immunofixation electrophoresis (UPIE). Up to 20% of AL amyloidosis patients show Grade 2–3 cardiac bone tracer uptake, and missing rapidly fatal AL amyloidosis is catastrophic.',
    incorrectOptionExplanations: {
      '1': 'SPEP alone misses 30–40% of AL amyloidosis clones that require immunofixation and serum FLC.',
      '2': 'Apical sparing occurs in both AL and ATTR amyloidosis; tafamidis treats ATTR, not AL.',
      '3': 'Wild-type ATTR has normal TTR sequencing, and genetic testing never rules out AL amyloidosis.',
      '4': 'Abdominal fat pad biopsy has very low sensitivity (~15%) for wild-type ATTR.',
    },
    pathophysiology:
      'Extracellular amyloid fibril infiltration stiffens the myocardium, causing voltage-mass mismatch and restrictive diastolic dysfunction.',
    clinicalReasoning:
      'Suspected amyloidosis -> pair bone scintigraphy with complete monoclonal screen (FLC + SPIE + UPIE). Any positive monoclonal screen mandates tissue biopsy + typing.',
    clinicalManagementImplications:
      'Order FLC, SPIE, UPIE, and 99mTc-DPD/PYP scintigraphy together; if monoclonal screen is negative and Grade 2–3 uptake is present, sequence TTR and evaluate for tafamidis (ATTR-ACT) or vutrisiran (HELIOS-B).',
    examinationPearl:
      'Non-invasive ATTR diagnosis requires BOTH Grade 2–3 bone scintigraphy AND negative FLC + SPIE + UPIE.',
    commonExaminationTrap:
      'Relying on SPEP alone without immunofixation and serum free light chains.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'asnc-scmr-2019-amyloidosis-imaging' },
    ],
    trialIds: ['trial-attr-act', 'trial-helios-b'],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  // GC-0012 | Cardiomyopathies | Specialist | correctIndex 1
  buildGeneralCardiologyQuestion({
    id: 'GC-0012',
    batchId: 'phase-7a-batch-01',
    title: 'Obstructive HCM Escalation to Mavacamten and LVEF Safety Threshold',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy: LVOT obstruction & mavacamten',
    learningObjective:
      'Select mavacamten for beta-blocker-refractory obstructive HCM and apply mandatory LVEF <50% interruption rules.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '54-year-old woman with symptomatic obstructive HCM',
    medicalHistory: 'MYBPC3-positive obstructive HCM, NYHA class III on metoprolol succinate 150 mg daily (HR 54 bpm).',
    clinicalExamination:
      'BP 118/72 mmHg, HR 54 bpm, harsh grade 3/6 systolic murmur at LLSB increasing markedly with Valsalva.',
    clinicalVignette:
      'A 54-year-old woman with obstructive HCM remains in NYHA class III despite maximally tolerated metoprolol succinate 150 mg daily (HR 54 bpm). Echocardiography shows 21 mm basal septal hypertrophy, mitral SAM, resting LVOT gradient 62 mmHg (88 mmHg Valsalva), and LVEF 68%. She prefers medical therapy before considering septal myectomy. Under 2023 ESC and 2024 AHA/ACC HCM guidelines, which second-line therapy and safety monitoring rule apply?',
    investigations: [
      { parameter: 'Maximal wall thickness', siValue: '21 mm (basal anterior septum)', referenceRange: '6–10 mm', flag: 'High' },
      { parameter: 'LVOT peak gradient (rest / Valsalva)', siValue: '62 mmHg / 88 mmHg', referenceRange: '<30 mmHg', flag: 'Critical' },
      { parameter: 'LVEF', siValue: '68%', referenceRange: '≥55%', flag: 'Normal' },
    ],
    options: [
      'Amlodipine 10 mg daily with annual echocardiography',
      'Mavacamten (cardiac myosin inhibitor) titrated to Valsalva LVOT gradient with mandatory periodic LVEF monitoring and temporary interruption if LVEF falls <50%',
      'Ramipril 10 mg daily plus furosemide 80 mg daily to reduce preload',
      'Digoxin 250 µg daily to improve diastolic filling',
      'High-dose sildenafil to lower pulmonary vascular resistance',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In EXPLORER-HCM and VALOR-HCM, mavacamten markedly reduced LVOT gradients, improved symptoms and peak VO2, and reduced septal reduction eligibility. Both 2023 ESC (Class IIa A) and 2024 AHA/ACC (Class 1 B-R) endorse mavacamten for symptomatic obstructive HCM refractory to beta-blockers/verapamil, with mandatory serial TTE monitoring and temporary interruption if LVEF falls <50%.',
    incorrectOptionExplanations: {
      '0': 'Dihydropyridine CCBs lower systemic afterload and worsen dynamic LVOT obstruction.',
      '2': 'ACE inhibitors and aggressive loop diuretics both exacerbate dynamic LVOT obstruction.',
      '3': 'Positive inotropes (digoxin) increase hypercontractility and worsen obstruction.',
      '4': 'PDE5 inhibitors cause vasodilation and severely aggravate LVOT gradients.',
    },
    pathophysiology:
      'Mavacamten inhibits cardiac myosin ATPase, reducing excessive actin-myosin cross-bridges, relieving hypercontractility and mitral SAM.',
    clinicalReasoning:
      'Reject all afterload/preload reducers and positive inotropes; select mavacamten and enforce the <50% LVEF pause threshold.',
    clinicalManagementImplications:
      'Confirm baseline LVEF ≥55%, review CYP2C19/3A4 interactions, perform serial TTE at weeks 4/8/12, and counsel on teratogenicity.',
    examinationPearl:
      'Mavacamten requires baseline LVEF ≥55% to initiate and mandatory interruption if LVEF falls <50%.',
    commonExaminationTrap:
      'Prescribing ACE inhibitors, amlodipine, nitrates, or digoxin in obstructive HCM.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class 1', levelOfEvidence: 'LOE B-R' },
    ],
    trialIds: ['trial-explorer-hcm', 'trial-valor-hcm'],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  // GC-0013 | Arrhythmias | Foundation | correctIndex 2
  buildGeneralCardiologyQuestion({
    id: 'GC-0013',
    batchId: 'phase-7a-batch-01',
    title: '2024 ESC Sex-Neutral CHA2DS2-VA Scoring in Low-Risk AF',
    category: 'Arrhythmias',
    subcategory: 'AF thromboembolic risk (CHA2DS2-VA vs CHA2DS2-VASc)',
    learningObjective:
      'Apply the 2024 ESC/EACTS AF transition to sex-neutral CHA2DS2-VA and confirm neither OAC nor aspirin is indicated at score 0.',
    difficulty: 'Foundation',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '58-year-old woman with newly diagnosed paroxysmal atrial fibrillation',
    medicalHistory: 'No hypertension, diabetes, HF, vascular disease, or prior stroke/TIA; normal TTE.',
    clinicalExamination:
      'BP 118/72 mmHg, HR 68 bpm regular, normal cardiovascular examination.',
    clinicalVignette:
      'A 58-year-old woman presents after a self-limiting 6-hour episode of ECG-documented paroxysmal atrial fibrillation. She has no hypertension, diabetes, heart failure, vascular disease, or thromboembolic history, and her echocardiogram is structurally normal. How does the 2024 ESC/EACTS Atrial Fibrillation Guideline score her thromboembolic risk and recommend antithrombotic therapy?',
    investigations: [
      { parameter: '12-lead ECG (ictal)', siValue: 'Irregularly irregular narrow-complex rhythm, absent P waves, HR 118 bpm', flag: 'High' },
      { parameter: 'TTE LVEF / LAVI', siValue: '62% / 26 mL/m²', referenceRange: '≥55% / <34 mL/m²', flag: 'Normal' },
    ],
    options: [
      'CHA2DS2-VA score is 1 because of female sex; Class I indication for DOAC therapy',
      'CHA2DS2-VA score is 2; Class I indication for apixaban 5 mg twice daily',
      'CHA2DS2-VA score is 0 (female sex removed as a standalone point); oral anticoagulation is NOT indicated',
      'CHA2DS2-VA score is 0; aspirin 75 mg daily is recommended as a Class I alternative',
      'CHA2DS2-VA score is 1; warfarin is preferred over DOAC in women under 65 years',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'The 2024 ESC/EACTS AF Guidelines adopted sex-neutral CHA2DS2-VA (removing female sex as a standalone risk point). Her CHA2DS2-VA score is 0 (and CHA2DS2-VASc is 1 for sex alone), so oral anticoagulation is NOT indicated (Class I at ≥2; Class IIa at 1), and aspirin is Class III contraindicated.',
    incorrectOptionExplanations: {
      '0': 'Female sex no longer adds a point in CHA2DS2-VA, and never warranted OAC alone under CHA2DS2-VASc.',
      '1': 'She has zero clinical stroke risk factors.',
      '3': 'Aspirin is Class III (not recommended) for AF stroke prevention.',
      '4': 'Neither warfarin nor DOAC is indicated at CHA2DS2-VA 0.',
    },
    pathophysiology:
      'Annual stroke incidence in isolated AF without cardiometabolic comorbidity is <0.5%/year, below the net clinical benefit threshold for systemic anticoagulation.',
    clinicalReasoning:
      'Score CHA2DS2-VA = 0 -> no OAC, no aspirin, address lifestyle risk factors, reassess annually.',
    clinicalManagementImplications:
      'Withhold anticoagulation and aspirin; counsel on alcohol/weight/BP monitoring and re-score at age 65 or if comorbidities emerge.',
    examinationPearl:
      '2024 ESC AF uses sex-neutral CHA2DS2-VA (Class I ≥2, Class IIa =1), whereas 2023 ACC/AHA retains CHA2DS2-VASc (≥2 men / ≥3 women) alongside validated risk tools.',
    commonExaminationTrap:
      'Prescribing aspirin for CHA2DS2-VA 0 AF — aspirin provides poor stroke protection with real bleeding harm.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class 1', levelOfEvidence: 'LOE B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'evidence-masterclass'],
  }),
];
