/**
 * Phase 7A General Cardiology Question Bank — Batch 10D (GC-0489 to GC-0500)
 * Categories: Pulmonary hypertension (1), Adult congenital heart disease (1),
 * Pericardial diseases and myocarditis (2), Aortic and peripheral vascular diseases (1),
 * Cardiovascular disease in pregnancy (1), Cardio-oncology (1), Infective endocarditis (2),
 * Cardiac emergencies and critical care (1), Haemodynamics and cardiac catheterisation (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_10D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0489',
    batchId: 'phase-7a-batch-10',
    title: 'Acute vasodilator testing (AVT) responder criteria in idiopathic PAH',
    category: 'Pulmonary hypertension',
    subcategory: 'Vasoreactivity testing and calcium-channel blocker therapy',
    learningObjective: 'Apply the exact ESC/ERS acute vasodilator testing responder criteria (fall in mPAP ≥10 mmHg to an absolute mPAP ≤40 mmHg with unchanged or increased cardiac output) and identify the small PAH subgroups eligible for testing.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '34-year-old woman with idiopathic pulmonary arterial hypertension undergoing diagnostic right heart catheterisation.',
    medicalHistory: 'Progressive exertional dyspnoea for 8 months; CTD screen, HIV, portal hypertension, and V/Q scan negative.',
    clinicalExamination: 'BP 112/70 mmHg, HR 78 bpm, loud P2, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 34-year-old woman with confirmed idiopathic PAH undergoes acute vasodilator testing with inhaled nitric oxide (20 ppm) during right heart catheterisation. Baseline haemodynamics are mPAP 52 mmHg, PAWP 8 mmHg, cardiac output 4.6 L/min, and PVR 9.6 WU. During inhaled NO challenge, her mPAP falls to 36 mmHg, PAWP remains 8 mmHg, and cardiac output rises to 5.1 L/min. Under the 2022 ESC/ERS PH guidelines, how should this response be classified and managed?',
    investigations: [
      { label: 'Baseline RHC', value: 'mPAP 52 mmHg, PAWP 8 mmHg, CO 4.6 L/min, PVR 9.6 WU', abnormal: true },
      { label: 'Inhaled NO Challenge', value: 'mPAP 36 mmHg (Δ -16 mmHg), PAWP 8 mmHg, CO 5.1 L/min, PVR 5.5 WU', abnormal: false },
    ],
    options: [
      'Non-responder because mPAP did not normalize below 20 mmHg; start upfront triple PAH therapy immediately',
      'Non-responder because PVR remained above 3.0 WU; initiate intravenous epoprostenol',
      'Indeterminate test requiring re-challenge with oral sildenafil in the catheter laboratory',
      'Positive acute vasodilator responder (mPAP decrease ≥10 mmHg to an absolute level ≤40 mmHg with unchanged or increased cardiac output); initiate high-dose calcium-channel blocker therapy (e.g., nifedipine, diltiazem, or amlodipine) with mandatory 3–4 month RHC reassessment',
      'Contraindication to calcium-channel blockers due to systemic hypotension risk in idiopathic PAH',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Per the 2022 ESC/ERS PH guidelines, acute vasodilator testing (AVT) is recommended exclusively in idiopathic, heritable, and drug/toxin-associated PAH (using inhaled NO, inhaled iloprost, or IV epoprostenol). A positive acute response requires a fall in mPAP by ≥10 mmHg to reach an absolute mPAP ≤40 mmHg with an unchanged or increased cardiac output. Here mPAP dropped 16 mmHg to 36 mmHg while CO increased from 4.6 to 5.1 L/min—meeting all responder criteria. High-dose CCBs are first-line, but strict reassessment (including repeat RHC at 3–4 months) is required to confirm long-term response (WHO FC I–II with near-normal haemodynamics).',
    incorrectOptionExplanations: {
      '0': 'Normalization below 20 mmHg is not required; the validated Sitbon responder threshold is ≥10 mmHg reduction to ≤40 mmHg with preserved/increased CO.',
      '1': 'PVR <3 WU is not part of the acute responder definition, and responders have excellent long-term survival on high-dose CCBs.',
      '2': 'Oral sildenafil is not a validated acute vasoreactivity challenge agent because of prolonged vasodilatory action and hypotension risk.',
      '4': 'High-dose CCBs are specifically indicated in AVT-positive IPAH/HPAH/DPAH patients (and contraindicated only in AVT-negative patients or when AVT was not performed).',
    },
    pathophysiology:
      'Approximately 10% of IPAH patients have predominantly vasoconstrictive rather than fixed proliferative pulmonary arteriopathy, rendering them sensitive to high-dose L-type calcium-channel blockade.',
    clinicalReasoning:
      'Baseline mPAP 52 -> 36 mmHg (Δ -16 ≥10, final ≤40) with CO 4.6 -> 5.1 (increased) -> true Sitbon responder -> high-dose CCB + mandatory 3–4 month RHC follow-up.',
    clinicalManagementImplications:
      'Titrate CCB progressively to high tolerated doses (diltiazem if HR >80 bpm, nifedipine/amlodipine if HR <80 bpm) and repeat RHC at 3–4 months; add standard PAH therapy if sustained response is not achieved.',
    examinationPearl:
      'Sitbon AVT Responder Criteria: ΔmPAP ≥10 mmHg, final mPAP ≤40 mmHg, CO unchanged/increased. Only test IPAH, HPAH, and drug/toxin-associated PAH!',
    commonExaminationTrap:
      'Using empirical CCBs without a positive AVT, or performing AVT in systemic sclerosis PAH where responders are virtually absent.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0490',
    batchId: 'phase-7a-batch-10',
    title: 'Pulmonary valve replacement indications in asymptomatic repaired Tetralogy of Fallot',
    category: 'Adult congenital heart disease',
    subcategory: 'Repaired Tetralogy of Fallot and chronic pulmonary regurgitation',
    learningObjective: 'Apply CMR volumetric thresholds (RVEDVi ≥160 mL/m² or RVESVi ≥80 mL/m²) and secondary criteria for pulmonary valve replacement in asymptomatic adults with severe pulmonary regurgitation after Tetralogy of Fallot repair.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '29-year-old man with repaired Tetralogy of Fallot presenting for surveillance CMR.',
    medicalHistory: 'Transannular patch repair at age 10 months; currently NYHA class I and plays recreational tennis without syncope or palpitations.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm, soft early diastolic decrescendo murmur at left upper sternal border, no peripheral oedema.',
    clinicalVignette:
      'An asymptomatic 29-year-old man with repaired Tetralogy of Fallot undergoes serial surveillance cardiac MRI. Severe free pulmonary regurgitation (regurgitant fraction 44%) is present. Over 2 years, his CMR-derived RVEDVi has increased from 148 to 166 mL/m² and RVESVi from 72 to 85 mL/m², with RVEF 49% and LVEF 58%. QRS duration is 152 ms (RBBB) without documented ventricular tachycardia, and RVOT systolic gradient is 18 mmHg. Under the 2020 ESC ACHD guidelines, what is the most appropriate management recommendation?',
    investigations: [
      { label: 'Cardiac MRI', value: 'PR fraction 44%, RVEDVi 166 mL/m², RVESVi 85 mL/m², RVEF 49%, LVEF 58%', abnormal: true },
      { label: '12-Lead ECG', value: 'Sinus rhythm, RBBB with QRS duration 152 ms', abnormal: true },
    ],
    options: [
      'Defer intervention until NYHA class III dyspnoea develops, as asymptomatic patients do not benefit from valve replacement',
      'Implant a primary prevention ICD immediately because QRS duration exceeds 140 ms',
      'Start high-dose oral sildenafil to reduce pulmonary regurgitant fraction',
      'Perform diagnostic coronary angiography and reassure with 5-year CMR surveillance',
      'Recommend pulmonary valve replacement (surgical or transcatheter depending on RVOT anatomy) because progressive RV dilatation has crossed CMR thresholds (RVEDVi ≥160 mL/m² and RVESVi ≥80 mL/m²) to preserve reversible RV remodelling',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In asymptomatic adults with repaired Tetralogy of Fallot and severe pulmonary regurgitation, the 2020 ESC ACHD guidelines recommend considering pulmonary valve replacement (Class IIa) when progressive RV dilatation reaches RVEDVi ≥160 mL/m² and/or RVESVi ≥80 mL/m² (or progressive tricuspid regurgitation ≥moderate, RVOT obstruction with RVSP >80 mmHg, or objective decline in exercise capacity), before irreversible RV dysfunction develops. Waiting until severe symptoms or marked RV failure occurs impairs post-PVR reverse remodelling.',
    incorrectOptionExplanations: {
      '0': 'Waiting until severe symptoms risks irreversible RV dilatation and failure to normalize RV volumes post-PVR.',
      '1': 'QRS ≥180 ms (not 140 ms) is the classic arrhythmia risk threshold; isolated QRS 152 ms in an asymptomatic patient with LVEF 58% is not an ICD indication.',
      '2': 'Pulmonary vasodilators do not correct anatomical free pulmonary regurgitation after transannular patch repair.',
      '3': 'RV volumes have already exceeded guideline thresholds for timely PVR; 5-year surveillance is unsafe.',
    },
    pathophysiology:
      'Chronic severe pulmonary regurgitation imposes sustained RV volume overload; once RVESVi exceeds ~80–85 mL/m² or RVEDVi exceeds ~160 mL/m², myocyte fibrosis limits reverse remodelling after valve competence is restored.',
    clinicalReasoning:
      'Asymptomatic rTOF + severe PR (44%) + RVEDVi 166 (≥160) & RVESVi 85 (≥80) -> ESC Class IIa indication for timely PVR (surgical vs TPVR by RVOT anatomy).',
    clinicalManagementImplications:
      'Evaluate RVOT landing zone and coronary artery proximity on CT/CMR to choose transcatheter PVR versus surgical PVR and assess need for intraoperative cryoablation.',
    examinationPearl:
      'Asymptomatic rTOF PVR CMR Cut-offs (2020 ESC ACHD): RVEDVi ≥160 mL/m² OR RVESVi ≥80 mL/m² (Class IIa). Symptomatic severe PR is Class I!',
    commonExaminationTrap:
      'Deferring PVR until symptoms appear or confusing QRS ≥180 ms (VT/SCD risk marker) with a standalone PVR trigger.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0491',
    batchId: 'phase-7a-batch-10',
    title: 'Colchicine plus NSAID therapy and corticosteroid avoidance in acute idiopathic pericarditis',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Acute pericarditis first-line therapy and recurrence prevention',
    learningObjective: 'Prescribe weight-adjusted colchicine combined with high-dose NSAID/aspirin with gastroprotection as first-line therapy for acute pericarditis and avoid first-line corticosteroids due to increased recurrence risk.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '31-year-old man presenting with 2 days of sharp pleuritic retrosternal chest pain relieved by leaning forward.',
    medicalHistory: 'Viral upper respiratory tract infection 1 week earlier; no autoimmune disease, renal impairment, or GI ulcer history.',
    clinicalExamination: 'Temp 37.7°C, BP 124/76 mmHg, HR 94 bpm, audible triphasic pericardial friction rub, no JVP elevation or pulsus paradoxus.',
    clinicalVignette:
      'A 31-year-old man (weight 78 kg) presents with acute pleuritic chest pain worse supine and relieved sitting forward. ECG demonstrates diffuse concave ST-segment elevation with PR depression in leads I, II, aVF, and V2–V6, and PR elevation in aVR. High-sensitivity troponin T is normal (6 ng/L), CRP is 48 mg/L, and bedside echocardiography shows a trivial 3 mm pericardial effusion without tamponade. Under the 2025 ESC Myopericardial Disease guidelines, what is the optimal first-line pharmacological regimen?',
    investigations: [
      { label: '12-Lead ECG', value: 'Diffuse concave ST elevation with PR depression; PR elevation in aVR', abnormal: true },
      { label: 'Biomarkers & Echo', value: 'hs-cTnT 6 ng/L (normal), CRP 48 mg/L; 3 mm effusion, normal LV/RV', abnormal: true },
    ],
    options: [
      'Oral prednisolone 1 mg/kg/day for 2 weeks as monotherapy to abolish inflammation rapidly',
      'Dual antiplatelet therapy plus therapeutic low-molecular-weight heparin',
      'Short 5-day course of ibuprofen monotherapy without colchicine',
      'High-dose NSAID (e.g., ibuprofen 600 mg TID or aspirin 750–1,000 mg TID with PPI gastroprotection, tapered once symptoms and CRP normalize) PLUS weight-adjusted colchicine 0.5 mg twice daily for 3 months, alongside exercise restriction until clinical and CRP resolution',
      'Immediate pericardiocentesis followed by anakinra monotherapy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'First-line treatment of uncomplicated acute idiopathic/viral pericarditis (ESC guidelines, supported by COPE and ICAP trials) combines high-dose NSAID or aspirin (with PPI gastroprotection, tapered after symptom and CRP resolution) PLUS weight-adjusted colchicine (0.5 mg BD for ≥70 kg, or 0.5 mg OD for <70 kg) for 3 months. Adding colchicine approximately halves the risk of recurrent pericarditis. Systemic corticosteroids are NOT first-line because they promote viral replication and significantly increase recurrence rates.',
    incorrectOptionExplanations: {
      '0': 'First-line high-dose corticosteroids dramatically increase pericarditis recurrence and are reserved for NSAID/colchicine contraindication, pregnancy (>20 weeks for NSAIDs), or specific autoimmune/uraemic causes.',
      '1': 'Normal troponin, classic pleuritic/positional pain, rub, and diffuse PR depression indicate acute pericarditis, not STEMI; anticoagulation risks haemorrhagic tamponade.',
      '2': 'Omitting colchicine doubles recurrence risk, and a fixed 5-day NSAID course without CRP-guided tapering invites rebound.',
      '4': 'A 3 mm effusion without tamponade is not drained, and IL-1 inhibitors (anakinra/rilonacept) are reserved for corticosteroid-dependent, colchicine-resistant recurrent pericarditis.',
    },
    pathophysiology:
      'Colchicine binds tubulin and inhibits neutrophil microtubule polymerization and NLRP3 inflammasome assembly, suppressing IL-1β-mediated pericardial autoinflammation.',
    clinicalReasoning:
      'Uncomplicated acute idiopathic pericarditis (normal troponin, no high-risk features, weight 78 kg) -> NSAID/aspirin + PPI + colchicine 0.5 mg BD x 3 months + exercise restriction.',
    clinicalManagementImplications:
      'Restrict strenuous physical activity until symptom and CRP normalization (at least 3 months in competitive athletes) and monitor CRP to guide NSAID taper.',
    examinationPearl:
      'Acute Pericarditis First-Line: High-dose NSAID/ASA + PPI + Colchicine (0.5 mg OD if <70 kg; 0.5 mg BD if ≥70 kg) for 3 months (6 months if recurrent). Avoid first-line steroids!',
    commonExaminationTrap:
      'Starting corticosteroids first-line or prescribing colchicine for only 1–2 weeks instead of 3 months.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0492',
    batchId: 'phase-7a-batch-10',
    title: 'Anti-IL-1 therapy (anakinra/rilonacept) in colchicine-resistant corticosteroid-dependent recurrent pericarditis',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Recurrent pericarditis and targeted anti-IL-1 biologics',
    learningObjective: 'Identify indications for anti-IL-1 agents (anakinra or rilonacept) in patients with colchicine-resistant, corticosteroid-dependent recurrent pericarditis exhibiting an inflammatory (elevated CRP) phenotype.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '44-year-old woman with her fourth recurrence of idiopathic pericarditis over 14 months.',
    medicalHistory: 'Every attempt to taper prednisolone below 12.5 mg/day triggers recurrent pleuritic pain, fever, and elevated CRP despite adherent ibuprofen and colchicine.',
    clinicalExamination: 'BP 128/80 mmHg, HR 86 bpm, mild cushingoid facies, no tamponade or constriction.',
    clinicalVignette:
      'A 44-year-old woman presents with her fourth flare of idiopathic recurrent pericarditis despite ongoing colchicine 0.5 mg twice daily and high-dose ibuprofen. Each flare occurs whenever prednisolone is tapered below 12.5 mg/day. Current CRP is 64 mg/L, ESR is 58 mm/h, and cardiac MRI confirms intense diffuse pericardial oedema on T2-STIR and marked circumferential pericardial late gadolinium enhancement without calcific constriction. QuantiFERON-TB and hepatitis B/C screening are negative. What is the most evidence-based third-line medical therapy?',
    investigations: [
      { label: 'Inflammatory Markers', value: 'CRP 64 mg/L, ESR 58 mm/h, WBC 11.4 × 10⁹/L', abnormal: true },
      { label: 'Cardiac MRI', value: 'Marked diffuse pericardial T2 oedema and circumferential pericardial LGE; no calcific constriction', abnormal: true },
    ],
    options: [
      'Escalate prednisolone permanently to 60 mg/day indefinitely',
      'Proceed immediately to radical surgical pericardiectomy without further anti-inflammatory therapy',
      'Switch colchicine to methotrexate monotherapy as first choice',
      'Discontinue all anti-inflammatory drugs and prescribe opioid analgesia alone',
      'Initiate targeted anti-IL-1 therapy (anakinra or rilonacept) to rapidly achieve remission, prevent further recurrences, and enable successful corticosteroid tapering',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In colchicine-resistant, corticosteroid-dependent recurrent pericarditis with an inflammatory phenotype (elevated CRP, fever, pericardial oedema/LGE on CMR), targeted IL-1 inhibition with anakinra (AIRTRIP trial) or rilonacept (RHAPSODY trial) achieves rapid symptom/CRP resolution, dramatically lowers recurrence rates, and permits complete steroid withdrawal. Screening for latent tuberculosis and chronic viral infections is essential prior to initiation.',
    incorrectOptionExplanations: {
      '0': 'Chronic high-dose corticosteroids cause severe toxicity (osteoporosis, diabetes, infection) and perpetuate steroid dependence.',
      '1': 'Pericardiectomy is reserved as a last resort for refractory non-inflammatory/constrictive cases after failing medical therapy including IL-1 blockade.',
      '2': 'Azathioprine or IVIG have much weaker evidence than IL-1 antagonists, which are backed by randomized trials (AIRTRIP, RHAPSODY).',
      '3': 'Active pericardial inflammation on CRP and CMR requires targeted anti-inflammatory control to prevent effusive-constrictive progression.',
    },
    pathophysiology:
      'Recurrent idiopathic pericarditis with high CRP behaves as an autoinflammatory disorder driven by NLRP3 inflammasome hyperactivation and excess IL-1α/IL-1β signalling.',
    clinicalReasoning:
      '4th flare + colchicine-resistant + steroid-dependent + high CRP (64 mg/L) + active CMR pericardial LGE/oedema + TB-negative -> targeted anti-IL-1 (anakinra/rilonacept).',
    clinicalManagementImplications:
      'Administer anti-IL-1 agent (typically for ≥6–12 months before slow tapering) while weaning steroids first, then NSAIDs, monitoring CRP and injection-site reactions.',
    examinationPearl:
      'Colchicine-Resistant, Steroid-Dependent Inflammatory Recurrent Pericarditis (high CRP + CMR LGE): Anti-IL-1 (Anakinra [AIRTRIP] or Rilonacept [RHAPSODY]) is the gold-standard steroid-sparing therapy!',
    commonExaminationTrap:
      'Referring directly for surgical pericardiectomy while active CMR inflammation is still reversible with anti-IL-1 blockade.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0493',
    batchId: 'phase-7a-batch-10',
    title: 'Dual-pathway inhibition (low-dose rivaroxaban + aspirin) in symptomatic chronic PAD (COMPASS / VOYAGER PAD)',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Antithrombotic therapy in lower-extremity peripheral artery disease',
    learningObjective: 'Identify patients with symptomatic chronic peripheral artery disease (including post-revascularisation) who benefit from vascular-dose rivaroxaban 2.5 mg twice daily plus aspirin 100 mg daily to reduce MACE and MALE.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '68-year-old man with symptomatic femoropopliteal peripheral artery disease 10 days after endovascular revascularisation.',
    medicalHistory: 'Type 2 diabetes, hypertension, former smoker; no atrial fibrillation, no prior intracranial haemorrhage or recent major bleeding; eGFR 68 mL/min/1.73 m².',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, warm right foot with palpable dorsalis pedis pulse post-angioplasty.',
    clinicalVignette:
      'A 68-year-old man with lifestyle-limiting claudication and type 2 diabetes underwent uncomplicated right superficial femoral artery drug-coated balloon angioplasty 10 days ago. He has no atrial fibrillation, low bleeding risk, and eGFR 68 mL/min/1.73 m². He is already on rosuvastatin 40 mg and an ACE inhibitor. Based on the VOYAGER PAD and COMPASS trials and the 2024 ESC PAAD / 2024 ACC/AHA PAD guidelines, which antithrombotic strategy offers the strongest evidence to reduce major adverse limb events (acute limb ischaemia, major amputation) and cardiovascular events?',
    investigations: [
      { label: 'Post-Procedure ABI', value: 'Right ABI improved from 0.54 to 0.92; eGFR 68 mL/min/1.73 m²', abnormal: false },
    ],
    options: [
      'Full-dose warfarin targeting INR 2.5–3.5 plus aspirin indefinitely',
      'Aspirin 100 mg daily alone without any second agent indefinitely',
      'Full-dose rivaroxaban 20 mg daily monotherapy',
      'Vascular-dose rivaroxaban 2.5 mg twice daily plus aspirin 100 mg daily (dual-pathway inhibition)',
      'Discontinue all antithrombotic therapy after 30 days once endothelialization completes',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Both COMPASS (chronic symptomatic PAD/CAD) and VOYAGER PAD (symptomatic PAD undergoing lower-extremity revascularisation) demonstrated that dual-pathway inhibition with low-dose rivaroxaban 2.5 mg twice daily plus aspirin 100 mg daily significantly reduces the composite of acute limb ischaemia, major amputation of vascular cause, MI, ischaemic stroke, and CV death compared with aspirin alone. Both the 2024 ESC PAAD and 2024 ACC/AHA PAD guidelines endorse rivaroxaban 2.5 mg BD + aspirin (Class I in ACC/AHA post-revascularisation; Class IIa in ESC) in patients without high bleeding risk.',
    incorrectOptionExplanations: {
      '0': 'Full-dose warfarin plus aspirin causes excessive major and intracranial bleeding without net benefit in chronic PAD (WAVE trial).',
      '1': 'Single antiplatelet therapy leaves substantially higher rates of acute limb ischaemia and re-intervention compared with dual-pathway inhibition post-revascularisation.',
      '2': 'Rivaroxaban 20 mg daily is the AF/VTE dose; in COMPASS, rivaroxaban 5 mg BD monotherapy failed to beat aspirin while increasing bleeding.',
      '4': 'Lifelong antithrombotic therapy is essential in symptomatic PAD to prevent MACE and MALE.',
    },
    pathophysiology:
      'Inhibiting both platelet aggregation (COX-1 via aspirin) and thrombin generation (Factor Xa via vascular-dose rivaroxaban) synergistically reduces atherothrombotic arterial occlusion in high-risk peripheral vascular beds.',
    clinicalReasoning:
      'Post-revascularisation symptomatic PAD + diabetes + low bleeding risk + eGFR 68 -> VOYAGER PAD / COMPASS dual-pathway regimen (rivaroxaban 2.5 mg BD + aspirin 100 mg OD).',
    clinicalManagementImplications:
      'Screen carefully for bleeding risk (prior ICH, recent GI bleed, severe CKD eGFR <15, or concomitant full anticoagulation); short-term clopidogrel (≤30 days) may accompany DPI if stented.',
    examinationPearl:
      'VOYAGER PAD & COMPASS: Rivaroxaban 2.5 mg BD + Aspirin 100 mg OD reduces both MACE and MALE (acute limb ischaemia / amputation) in symptomatic PAD without high bleeding risk!',
    commonExaminationTrap:
      'Prescribing full-dose anticoagulation (rivaroxaban 20 mg or warfarin) instead of the vascular 2.5 mg BD dose.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2024-pad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-compass'],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0494',
    batchId: 'phase-7a-batch-10',
    title: 'Anticoagulation strategy during pregnancy in women with mechanical heart valves',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Mechanical prosthetic valves in pregnancy',
    learningObjective: 'Select the optimal anticoagulation strategy in pregnant women with mechanical heart valves based on first-trimester warfarin dose (≤5 mg/day vs >5 mg/day), avoiding DOACs and balancing maternal valve thrombosis against fetal embryopathy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '30-year-old woman with a mechanical St Jude mitral valve prosthesis presenting at 6 weeks gestation.',
    medicalHistory: 'Mechanical MVR 5 years ago for rheumatic mitral stenosis; therapeutic INR 2.8–3.2 reliably maintained on warfarin 3.5 mg daily.',
    clinicalExamination: 'BP 112/68 mmHg, HR 76 bpm, crisp metallic S1, no murmur or heart failure signs.',
    clinicalVignette:
      'A 30-year-old woman with a mechanical mitral valve presents at 6 weeks of gestation. Her INR has been consistently therapeutic (target 3.0) on a low warfarin dose of 3.5 mg/day. Echocardiography confirms normal prosthetic leaflet motion and mean gradient 4 mmHg. After multidisciplinary pregnancy heart team counselling regarding maternal valve thrombosis versus warfarin embryopathy risk, what is the preferred first-trimester (weeks 6–12) anticoagulation strategy under ESC and ACC/AHA guidelines?',
    investigations: [
      { label: 'Anticoagulation Profile', value: 'Stable therapeutic INR 3.0 on warfarin 3.5 mg/day (≤5 mg/day); normal TTE prosthesis', abnormal: false },
    ],
    options: [
      'Switch immediately to apixaban 5 mg twice daily throughout pregnancy',
      'Switch to aspirin 150 mg daily alone until week 12 to avoid fetal harm',
      'Unmonitored fixed-dose enoxaparin 40 mg subcutaneously once daily',
      'Continue low-dose warfarin (≤5 mg/day) throughout the first trimester with strict INR monitoring (Class IIa), after informed shared decision-making—or alternatively switch to dose-adjusted LMWH with strict weekly peak anti-Xa monitoring (0.8–1.2 IU/mL) if she prioritizes zero warfarin embryopathy risk',
      'Stop all anticoagulation during weeks 6–12 and restart after organogenesis',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Mechanical heart valves carry a very high risk of lethal maternal valve thrombosis in pregnancy. DOACs are strictly contraindicated (Class III). When therapeutic INR is achieved with low-dose warfarin (≤5 mg/day), the risk of warfarin embryopathy is low (<2–3%), making continuation of low-dose VKA throughout the first trimester a Class IIa recommendation (offering the highest maternal protection against valve thrombosis), while dose-adjusted LMWH with strict peak anti-Xa monitoring (and trough anti-Xa ≥0.6 IU/mL per ESC) is a Class IIb/IIa alternative depending on patient preference. From week 36 onward, VKA must be switched to UFH/LMWH before delivery to prevent fetal intracranial haemorrhage.',
    incorrectOptionExplanations: {
      '0': 'DOACs are strictly contraindicated in all patients with mechanical heart valves (RE-ALIGN, PROACT Xa) and also contraindicated in pregnancy.',
      '1': 'Antiplatelet therapy alone causes catastrophic mechanical mitral valve thrombosis.',
      '2': 'Fixed prophylactic enoxaparin (40 mg OD) is grossly subtherapeutic; therapeutic BD dosing with strict anti-Xa monitoring is mandatory whenever LMWH is used.',
      '4': 'Discontinuing anticoagulation with a mechanical mitral valve is potentially fatal.',
    },
    pathophysiology:
      'Pregnancy induces a hypercoagulable state with increased hepatic clearance and expanded volume of distribution; warfarin crosses the placenta (dose-dependent embryopathy at weeks 6–12, markedly lower at ≤5 mg/day), whereas LMWH does not cross the placenta but has higher valve thrombosis rates unless anti-Xa levels are tightly monitored.',
    clinicalReasoning:
      'Mechanical MVR + 6 weeks pregnant + warfarin dose 3.5 mg/day (≤5 mg/day) -> continuing low-dose VKA is Class IIa (highest maternal safety, low embryopathy risk); switch to UFH/LMWH at week 36 for delivery; NEVER DOACs.',
    clinicalManagementImplications:
      'Manage jointly in a Pregnancy Heart Team; switch VKA to UFH/LMWH at 36 weeks (and convert to IV UFH ≥36 hours before planned delivery, stopping 4–6 hours pre-delivery).',
    examinationPearl:
      'Mechanical Valve in Pregnancy (Weeks 6–12): Warfarin ≤5 mg/day -> Continue VKA (Class IIa) preferred for maternal safety! Warfarin >5 mg/day -> Switch to anti-Xa-monitored LMWH or IV UFH (Class IIa)! Switch all VKAs to heparin by week 36!',
    commonExaminationTrap:
      'Using unmonitored LMWH or prescribing a DOAC for a mechanical heart valve in pregnancy.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0495',
    batchId: 'phase-7a-batch-10',
    title: 'Immune checkpoint inhibitor (ICI) myocarditis: urgent diagnosis and high-dose methylprednisolone',
    category: 'Cardio-oncology',
    subcategory: 'Immune checkpoint inhibitor cardiotoxicity',
    learningObjective: 'Recognize fulminant immune checkpoint inhibitor myocarditis (often overlapping with myositis/myasthenia gravis), interrupt ICI immediately, and initiate urgent high-dose intravenous methylprednisolone (500–1,000 mg/day) per 2022 ESC Cardio-Oncology guidelines.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '66-year-old man with metastatic melanoma treated with ipilimumab plus nivolumab.',
    medicalHistory: 'Received his second cycle of combination ICI 10 days ago; no prior coronary disease.',
    clinicalExamination: 'BP 98/62 mmHg, HR 44 bpm, bilateral ptosis, proximal muscle weakness, clear lung fields.',
    clinicalVignette:
      'A 66-year-old man receiving ipilimumab plus nivolumab for metastatic melanoma presents 10 days after cycle 2 with progressive fatigue, diplopia, ptosis, and dyspnoea. ECG reveals new complete right bundle branch block with Mobitz type II second-degree AV block and runs of non-sustained VT. High-sensitivity troponin I is 2,450 ng/L, CK is 4,800 U/L, and bedside echo shows LVEF 48% with global hypokinesia. Urgent coronary angiography excludes obstructive coronary disease. Under the 2022 ESC Cardio-Oncology guidelines, what is the most critical immediate therapy?',
    investigations: [
      { label: 'Biomarkers', value: 'hs-cTnI 2,450 ng/L, CK 4,800 U/L, AST/ALT mildly elevated', abnormal: true },
      { label: 'ECG & Echo', value: 'New RBBB + Mobitz II AV block + NSVT; LVEF 48%; normal coronaries', abnormal: true },
    ],
    options: [
      'Continue nivolumab at 50% reduced dose and start oral ibuprofen plus colchicine',
      'Observe on telemetry and await outpatient cardiac MRI in 2 weeks before starting immunosuppression',
      'Administer oral prednisolone 10 mg daily and arrange elective dual-chamber pacemaker only',
      'Immediately interrupt ICI therapy, admit to CCU with temporary pacing readiness, and initiate urgent intravenous methylprednisolone 500–1,000 mg once daily for 3 days without waiting for biopsy/CMR confirmation',
      'Start intravenous immunoglobulin alone while continuing ipilimumab',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Immune checkpoint inhibitor (ICI) myocarditis has a high mortality rate (~30–50%), classically presents within the first 1–3 cycles (especially with combination CTLA-4 + PD-1 blockade), and frequently overlaps with myositis (high CK) and myasthenia gravis ("triple M" syndrome: myocarditis, myositis, myasthenia with ptosis/diplopia). Per the 2022 ESC Cardio-Oncology guidelines, immediately interrupt ICI (Class I) and administer high-dose IV methylprednisolone 500–1,000 mg daily for 3 days as soon as ICI myocarditis is strongly suspected—never delay steroids waiting for CMR or endomyocardial biopsy—while providing CCU rhythm/haemodynamic support.',
    incorrectOptionExplanations: {
      '0': 'NSAIDs/colchicine do not treat T-cell-mediated ICI myocarditis, and continuing ICI can be rapidly fatal.',
      '1': 'Delaying high-dose IV steroids >24 hours significantly increases major adverse cardiac events and mortality.',
      '2': 'Low-dose oral prednisolone 10 mg/day is completely inadequate for fulminant ICI myocarditis with conduction disease and NSVT.',
      '4': 'Second-line agents (mycophenolate, abatacept, ruxolitinib, IVIG, or plasmapheresis) are added for steroid-refractory disease, never instead of immediate ICI cessation and pulse IV methylprednisolone.',
    },
    pathophysiology:
      'CTLA-4/PD-1 blockade unleashes autoreactive CD8+ T lymphocytes that infiltrate myocardium and skeletal muscle (sharing cross-reactive antigens such as α-myosin), causing necrotizing myocyte injury and conduction system destruction.',
    clinicalReasoning:
      'Ipilimumab + nivolumab (cycle 2) + ptosis/high CK ("triple M") + Mobitz II/NSVT + hs-cTnI 2,450 + normal coronaries -> fulminant ICI myocarditis -> stop ICI + immediate IV methylprednisolone 500–1,000 mg/day + CCU monitoring.',
    clinicalManagementImplications:
      'If troponin fails to decline by >50% or clinical/arrhythmic instability persists within 24–72 hours (steroid-refractory), escalate promptly to second-line immunosuppression (e.g., abatacept, mycophenolate, or JAK inhibitor) and evaluate for myasthenic crisis.',
    examinationPearl:
      'ICI Myocarditis ("Triple M": Myocarditis + Myositis [high CK] + Myasthenia [ptosis]): Stop ICI + IMMEDIATE IV Methylprednisolone 500–1,000 mg/day × 3 days! Never wait for biopsy/CMR!',
    commonExaminationTrap:
      'Delaying pulse IV corticosteroids pending CMR/endomyocardial biopsy, or misinterpreting normal LVEF (~50% of ICI myocarditis has preserved LVEF) as benign.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0496',
    batchId: 'phase-7a-batch-10',
    title: '2023 Duke-ISCVID criteria: FDG-PET/CT and cardiac CT as major imaging criteria in prosthetic valve endocarditis',
    category: 'Infective endocarditis',
    subcategory: '2023 Duke-ISCVID diagnostic criteria and multimodal imaging',
    learningObjective: 'Apply the 2023 Duke-ISCVID and 2023 ESC Endocarditis criteria incorporating 18F-FDG PET/CT and cardiac CT as Major Imaging Criteria for prosthetic valve endocarditis, including the timing rule (>3 months post-surgery).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '71-year-old man with a bioprosthetic aortic valve implanted 2 years ago presenting with 10 days of fever and rigors.',
    medicalHistory: 'Surgical AVR 2 years ago; blood cultures grow Enterococcus faecalis in 3/3 sets.',
    clinicalExamination: 'Temp 38.6°C, BP 128/74 mmHg, HR 96 bpm, no new regurgitant murmur or peripheral stigmata.',
    clinicalVignette:
      'A 71-year-old man with a 2-year-old bioprosthetic aortic valve grows Enterococcus faecalis from 3 consecutive blood culture sets. Both transthoracic and transoesophageal echocardiography are inconclusive due to acoustic shadowing from the prosthetic sewing ring, with no definite vegetation or abscess visualized. Under the 2023 ESC Infective Endocarditis guidelines and 2023 Duke-ISCVID criteria, what is the most appropriate next diagnostic test to confirm prosthetic valve endocarditis and detect paravalvular complications?',
    investigations: [
      { label: 'Blood Cultures', value: 'Enterococcus faecalis in 3/3 sets (Major Microbiological Criterion)', abnormal: true },
      { label: 'TTE & TOE', value: 'Acoustic shadowing around aortic bioprosthesis; no definite vegetation seen', abnormal: false },
    ],
    options: [
      'Rule out infective endocarditis and treat as uncomplicated urinary tract infection for 5 days',
      'Repeat transthoracic echocardiography alone in 4 weeks',
      'Proceed directly to diagnostic right heart catheterisation',
      'Order serum procalcitonin to exclude prosthetic valve infection',
      'Perform cardiac CT angiography and/or 18F-FDG PET/CT (after myocardial glucose suppression diet), as abnormal focal periprosthetic FDG uptake (>3 months post-implant) or CT paravalvular pseudoaneurysm/abscess qualifies as a Major Imaging Criterion',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In suspected prosthetic valve endocarditis (PVE) with negative or inconclusive TOE caused by prosthetic acoustic shadowing, both the 2023 ESC Endocarditis Guidelines and the 2023 Duke-ISCVID criteria endorse cardiac CT (Class I) to detect paravalvular abscesses/pseudoaneurysms/fistulae and 18F-FDG PET/CT (Class I) to demonstrate abnormal focal/heterogeneous metabolic activity around a prosthesis implanted >3 months earlier (both constitute Major Imaging Criteria). Note that 2023 Duke-ISCVID also recognizes Enterococcus faecalis as a typical IE pathogen regardless of community vs healthcare source.',
    incorrectOptionExplanations: {
      '0': 'Three positive E. faecalis blood cultures with a prosthetic valve represent high-probability PVE; an inconclusive TOE never rules out PVE.',
      '1': 'Delaying diagnosis 4 weeks risks aortic root abscess, complete heart block, and fatal embolism.',
      '2': 'Right heart catheterisation has no role in diagnosing prosthetic aortic valve endocarditis.',
      '3': 'Procalcitonin cannot exclude infective endocarditis.',
    },
    pathophysiology:
      'Prosthetic sewing rings reflect ultrasound waves, obscuring early annular abscesses and small vegetations; activated leucocytes in infected perivalvular tissue avidly take up 18F-FDG, while ECG-gated cardiac CT delineates annular anatomy with sub-millimetre spatial resolution.',
    clinicalReasoning:
      'Prosthetic AVR (2 years old, >3 months) + 3/3 E. faecalis + inconclusive TOE -> cardiac CT and/or 18F-FDG PET/CT (Major Imaging Criteria under 2023 ESC & 2023 Duke-ISCVID).',
    clinicalManagementImplications:
      'Combine whole-body 18F-FDG PET/CT (also identifies silent septic emboli and potential colonic portal of entry for E. faecalis) with multidisciplinary Endocarditis Team review.',
    examinationPearl:
      '2023 ESC & Duke-ISCVID Major Imaging Criteria for PVE: Echo + Cardiac CT + 18F-FDG PET/CT (>3 months post-implant; <3 months risks false-positive post-op inflammation — note ESC 2023 allows careful interpretation even earlier with pattern recognition, while Duke-ISCVID retains 3-month Major threshold)!',
    commonExaminationTrap:
      'Excluding prosthetic valve endocarditis on the basis of a single inconclusive TOE without advancing to cardiac CT or 18F-FDG PET/CT.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'duke-iscvid-2023-ie-criteria', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0497',
    batchId: 'phase-7a-batch-10',
    title: 'Partial oral antibiotic transition in stabilized left-sided infective endocarditis (POET trial)',
    category: 'Infective endocarditis',
    subcategory: 'Oral step-down antimicrobial therapy after initial IV stabilization',
    learningObjective: 'Identify eligible patients with stabilized left-sided infective endocarditis (streptococcal, E. faecalis, MSSA, or coagulase-negative staphylococcal) who can safely transition to dual-agent oral antibiotic therapy after ≥10 days of IV therapy per POET and 2023 ESC guidelines.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old man with Streptococcus gallolyticus native mitral valve endocarditis on day 14 of intravenous penicillin plus gentamicin.',
    medicalHistory: 'No IV drug use, normal GI absorption, reliable home support; colonoscopy scheduled to exclude colonic neoplasia.',
    clinicalExamination: 'Afebrile for 9 days, BP 122/74 mmHg, HR 68 bpm, mild mitral regurgitation murmur, no heart failure.',
    clinicalVignette:
      'A 58-year-old man with native mitral valve infective endocarditis caused by penicillin-susceptible Streptococcus gallolyticus has completed 14 days of intravenous antibiotics. He has been afebrile for 9 days, blood cultures cleared on day 2, CRP has fallen from 142 to 11 mg/L, and repeat TOE confirms regression of the vegetation to 6 mm with no abscess, no severe regurgitation, and normal LV function. He has normal gastrointestinal absorption and no psychosocial barriers. Under the 2023 ESC Endocarditis guidelines and the POET trial, what is an appropriate management option?',
    investigations: [
      { label: 'Treatment Response (Day 14)', value: 'Afebrile × 9 days, CRP 11 mg/L, negative repeat blood cultures', abnormal: false },
      { label: 'Repeat TOE', value: 'Regressing 6 mm mitral vegetation, mild MR, no abscess or pseudoaneurysm', abnormal: false },
    ],
    options: [
      'Stop all antibiotics today because CRP is near normal after 14 days',
      'Mandatory inpatient intravenous therapy for a full 6 weeks regardless of clinical stability',
      'Switch to single-agent oral amoxicillin monotherapy at low dose',
      'Transition to a guideline-validated combination oral antibiotic regimen (two drugs from different classes, e.g., amoxicillin + rifampicin or linezolid) to complete the remaining treatment course with close outpatient follow-up (POET criteria)',
      'Perform urgent prophylactic mitral valve replacement before discharge',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In the randomized POET trial (400 patients with stabilized left-sided IE due to Streptococcus, E. faecalis, S. aureus, or coagulase-negative staphylococci), switching after ≥10 days of appropriate IV therapy to a validated two-drug oral antibiotic regimen was non-inferior to continued IV therapy for all-cause mortality, unplanned surgery, embolic events, or relapse—and remained non-inferior (even trended superior) at 5-year follow-up. The 2023 ESC IE Guidelines endorse outpatient oral antibiotic therapy (Class IIa) in clinically stable patients who meet strict POET criteria (afebrile >2 days, CRP <25% of peak or <20 mg/L, WBC <15, repeat TOE excluding abscess/surgical indication, reliable GI absorption/adherence).',
    incorrectOptionExplanations: {
      '0': 'Truncating total antimicrobial duration to 14 days for native mitral IE (without meeting short-course uncomplicated criteria) risks relapse.',
      '1': 'POET proved that clinically stabilized eligible patients do not require full inpatient IV therapy to complete weeks 3–6.',
      '2': 'POET specifically used dual-agent oral regimens from two distinct classes to ensure adequate bactericidal bioavailability and prevent resistance.',
      '4': 'A regressing 6 mm vegetation with mild MR and no abscess has no surgical indication.',
    },
    pathophysiology:
      'Once initial IV bactericidal therapy eradicates high-density planktonic bacteraemia and sterilizes the outer vegetation fibrin matrix, high-bioavailability dual oral therapy sustains therapeutic tissue concentrations during healing.',
    clinicalReasoning:
      'Day 14 IV + S. gallolyticus + afebrile + CRP <20 + repeat TOE without abscess/surgical trigger + intact GI absorption -> meets POET criteria for validated dual-agent oral step-down (ESC Class IIa).',
    clinicalManagementImplications:
      'Always perform a repeat TOE within 48 hours before oral switch to rule out silent abscess formation, and remember colonoscopy is mandatory for S. gallolyticus (formerly S. bovis) IE to exclude colorectal carcinoma.',
    examinationPearl:
      'POET Trial (2023 ESC Class IIa): Stabilized left-sided IE (≥10 days IV, afebrile, falling CRP, repeat TOE ruling out abscess/surgery) can switch to TWO-DRUG oral therapy! Plus: S. gallolyticus IE -> mandatory colonoscopy!',
    commonExaminationTrap:
      'Attempting oral monotherapy instead of a validated two-drug combination, or forgetting to verify absence of abscess on repeat TOE before switching.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-poet'],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0498',
    batchId: 'phase-7a-batch-10',
    title: 'SCAI cardiogenic shock staging and DanGer Shock criteria for microaxial flow pump in STEMI shock',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Cardiogenic shock staging and mechanical circulatory support',
    learningObjective: 'Distinguish SCAI shock stages (A–E) and apply the DanGer Shock trial selection criteria (STEMI-related cardiogenic shock without comatose out-of-hospital cardiac arrest) for microaxial flow pump support versus routine VA-ECMO (ECLS-SHOCK).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '62-year-old man presenting with anterior STEMI and refractory hypotension despite volume assessment and norepinephrine.',
    medicalHistory: 'Hypertension; no cardiac arrest, alert and oriented (GCS 15) on arrival.',
    clinicalExamination: 'BP 82/54 mmHg on norepinephrine 0.25 µg/kg/min, HR 116 bpm, cool mottled extremities, bilateral bibasal crackles.',
    clinicalVignette:
      'A 62-year-old man with an acute proximal LAD STEMI arrives alert (GCS 15, no cardiac arrest) in SCAI stage C/D cardiogenic shock: SBP 82 mmHg on norepinephrine, arterial lactate 4.8 mmol/L, cardiac index 1.7 L/min/m², and LVEF 25%. Immediate culprit-only primary PCI of the proximal LAD is planned. Based on the DanGer Shock, ECLS-SHOCK, and IABP-SHOCK II trials, which statement best describes the evidence for temporary mechanical circulatory support (MCS) in this patient?',
    investigations: [
      { label: 'Shock Profile', value: 'SBP 82 mmHg on norepinephrine, lactate 4.8 mmol/L, CI 1.7 L/min/m², LVEF 25%, GCS 15', abnormal: true },
    ],
    options: [
      'Routine intra-aortic balloon pump (IABP) insertion reduces 30-day and 6-year mortality in STEMI cardiogenic shock',
      'Routine upfront VA-ECMO in all infarct-related cardiogenic shock reduced 30-day mortality in the ECLS-SHOCK trial',
      'Complete multivessel PCI of all non-culprit stenoses during the index shock procedure reduced mortality in CULPRIT-SHOCK',
      'A microaxial transvalvular LV unloading pump (Impella CP) reduced 180-day all-cause mortality in selected non-comatose STEMI cardiogenic shock patients (DanGer Shock trial), albeit with significantly higher rates of bleeding, limb ischaemia, and renal replacement therapy',
      'Routine Impella CP is proven to reduce mortality in comatose out-of-hospital cardiac arrest survivors with anoxic brain injury',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In the DanGer Shock randomized trial (2024), routine use of a microaxial flow pump (Impella CP) in strictly selected STEMI-related cardiogenic shock patients (lactate ≥2.5 mmol/L, LVEF <45%, and EXCLUDING comatose OHCA survivors) reduced 180-day all-cause mortality (45.8% vs 58.5%, HR 0.74), though with substantially higher serious adverse events (bleeding, limb ischaemia, haemolysis, sepsis, and RRT). By contrast, routine IABP (IABP-SHOCK II) and routine VA-ECMO (ECLS-SHOCK) failed to reduce mortality, and culprit-only PCI (CULPRIT-SHOCK) outperformed immediate multivessel PCI.',
    incorrectOptionExplanations: {
      '0': 'IABP-SHOCK II showed zero reduction in 30-day, 1-year, or 6-year mortality; routine IABP is Class III in ESC/ACC guidelines.',
      '1': 'ECLS-SHOCK (420 patients) showed no 30-day mortality benefit from routine VA-ECMO (47.8% vs 49.0%) with higher bleeding and vascular complications.',
      '2': 'CULPRIT-SHOCK showed immediate multivessel PCI INCREASED 30-day death or renal replacement therapy compared with culprit-lesion-only PCI.',
      '4': 'DanGer Shock specifically excluded comatose OHCA patients (GCS <8) because neurological injury dominates survival regardless of cardiac unloading.',
    },
    pathophysiology:
      'A transvalvular microaxial pump directly aspirates blood from the LV cavity into the ascending aorta, simultaneously reducing LV end-diastolic pressure/wall stress (myocardial oxygen demand) and augmenting systemic/coronary perfusion—unlike VA-ECMO which increases LV afterload.',
    clinicalReasoning:
      'Non-comatose (GCS 15) anterior STEMI shock (lactate 4.8, LVEF 25%) -> matches DanGer Shock population (microaxial LV unloading improved 180-day survival with higher vascular/renal complications) + culprit-only index PCI (CULPRIT-SHOCK).',
    clinicalManagementImplications:
      'Perform culprit-only primary PCI, monitor serial lactates and SCAI stage closely, and if deploying microaxial MCS, use ultrasound-guided femoral access, strict anticoagulation monitoring, and early limb perfusion surveillance.',
    examinationPearl:
      'Cardiogenic Shock Landmark Trials Quartet: IABP-SHOCK II (neutral -> Class III routine), CULPRIT-SHOCK (culprit-only PCI wins), ECLS-SHOCK (routine VA-ECMO neutral), DanGer Shock (Impella CP reduced 180-day mortality in non-comatose STEMI shock, higher bleeding/limb ischaemia/RRT)!',
    commonExaminationTrap:
      'Extrapolating DanGer Shock to comatose OHCA patients or believing routine VA-ECMO lowered mortality in ECLS-SHOCK.',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-iabp-shock-ii-2012', 'trial-culprit-shock', 'trial-danger-shock'],
    relatedModuleLinks: ['angio', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0499',
    batchId: 'phase-7a-batch-10',
    title: 'Calculating Gorlin aortic valve area and interpreting Hakki formula simplification',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive valve area calculations (Gorlin and Hakki equations)',
    learningObjective: 'Calculate aortic valve area using the Hakki simplification (AVA ≈ CO / √ΔP) and understand the physiological assumptions and limitations of the Gorlin equation (e.g., bradycardia/tachycardia, low flow, and concurrent aortic regurgitation).',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '76-year-old man undergoing diagnostic cardiac catheterisation for discordant echocardiographic aortic stenosis metrics.',
    medicalHistory: 'Exertional syncope and dyspnoea; poor transthoracic acoustic windows.',
    clinicalExamination: 'BP 116/78 mmHg, HR 72 bpm, harsh late-peaking ejection systolic murmur with absent A2.',
    clinicalVignette:
      'A 76-year-old man with poor echocardiographic windows undergoes left and right heart catheterisation for suspected severe aortic stenosis. Simultaneous LV and ascending aortic pressure tracings demonstrate a mean transvalvular systolic pressure gradient of 49 mmHg. Thermodilution cardiac output is 4.9 L/min at a heart rate of 72 bpm, with no aortic regurgitation. Using the validated Hakki formula simplification of the Gorlin equation, what is his estimated aortic valve area (AVA) and severity classification?',
    investigations: [
      { label: 'Simultaneous LV-Ao Pressures', value: 'Mean systolic gradient 49 mmHg; HR 72 bpm; no aortic regurgitation', abnormal: true },
      { label: 'Cardiac Output', value: 'Thermodilution CO 4.9 L/min', abnormal: false },
    ],
    options: [
      '0.49 cm² — critical aortic stenosis',
      '1.40 cm² — mild-to-moderate aortic stenosis',
      '0.10 cm² — incompatible with survival',
      '2.10 cm² — normal aortic valve area',
      '0.70 cm² — severe aortic stenosis (AVA <1.0 cm²)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The Hakki formula provides a rapid bedside/catheter-lab approximation of the Gorlin equation when heart rate is normal (60–100 bpm): AVA (cm²) ≈ CO (L/min) / √(mean gradient in mmHg). Here: √49 = 7; AVA = 4.9 / 7 = 0.70 cm², confirming severe aortic stenosis (<1.0 cm², mean gradient ≥40 mmHg). The Hakki approximation works because the product of heart rate, systolic ejection period, and the Gorlin constant (44.3) averages roughly 1,000 at normal heart rates, cancelling the 1,000 mL/L conversion factor.',
    incorrectOptionExplanations: {
      '0': '0.49 cm² results from dividing 4.9 by 10 instead of √49 (7).',
      '1': '1.40 cm² would require a cardiac output of 9.8 L/min at a 49 mmHg mean gradient.',
      '2': '0.10 cm² results from dividing CO directly by the gradient (4.9 / 49) without taking the square root.',
      '3': '2.10 cm² grossly underestimates stenosis severity.',
    },
    pathophysiology:
      'By Torricelli’s law of fluid dynamics through an orifice, flow velocity scales with the square root of the pressure drop (√ΔP), so valve orifice area equals transvalvular flow divided by constant × √ΔP.',
    clinicalReasoning:
      'Hakki formula (valid at HR 60–100 bpm, no AR): AVA = CO / √(ΔP_mean) = 4.9 / √49 = 4.9 / 7 = 0.70 cm² -> severe AS.',
    clinicalManagementImplications:
      'Remember that in tachycardia (>100 bpm) or bradycardia (<60 bpm), Hakki loses accuracy and full Gorlin calculation (measuring systolic ejection period) is required; in significant AR, thermodilution underestimates forward transvalvular flow and therefore underestimates true AVA.',
    examinationPearl:
      'Hakki Formula: AVA ≈ CO / √(Mean Gradient) — accurate when HR 60–100 bpm! Caveat: In significant AR, Fick/thermodilution only measures net systemic CO, underestimating total LV forward stroke volume and falsely lowering Gorlin AVA!',
    commonExaminationTrap:
      'Forgetting to take the square root of the mean gradient, or applying thermodilution Gorlin AVA uncritically in patients with severe concurrent aortic regurgitation.',
    guidelineIds: [
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0500',
    batchId: 'phase-7a-batch-10',
    title: 'Ventricular interdependence (systolic area index) in constrictive pericarditis versus restrictive cardiomyopathy',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Constrictive pericarditis versus restrictive cardiomyopathy haemodynamics',
    learningObjective: 'Differentiate constrictive pericarditis from restrictive cardiomyopathy using simultaneous biventricular catheterisation haemodynamics, specifically discordant respiratory RV/LV systolic pressure swings and a systolic area index (SAI) >1.1.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '61-year-old man with recurrent ascites and elevated JVP 6 years after coronary artery bypass grafting.',
    medicalHistory: 'Prior CABG with post-pericardiotomy syndrome; diuretic-refractory right-sided fluid overload.',
    clinicalExamination: 'BP 108/72 mmHg, HR 82 bpm, marked Kussmaul sign, prominent y-descent in JVP, hepatomegaly.',
    clinicalVignette:
      'A 61-year-old man with prior CABG undergoes simultaneous left and right heart catheterisation to distinguish constrictive pericarditis from restrictive cardiomyopathy. Mean RAP is 18 mmHg with prominent x and y descents ("W" sign), LVEDP is 20 mmHg, RVEDP is 19 mmHg, and PA systolic pressure is 38 mmHg. During inspiration, peak RV systolic pressure increases from 36 to 44 mmHg while simultaneous peak LV systolic pressure falls from 112 to 98 mmHg (ventricular discordance), yielding a systolic area index (SAI) of 1.34. Which haemodynamic finding most specifically confirms constrictive pericarditis over restrictive cardiomyopathy?',
    investigations: [
      { label: 'Simultaneous LV/RV Pressures', value: 'RAP 18, RVEDP 19, LVEDP 20 mmHg, PASP 38 mmHg; dip-and-plateau morphology', abnormal: true },
      { label: 'Respiratory Interdependence', value: 'Inspiratory ↑RV systolic pressure with simultaneous ↓LV systolic pressure (discordance); SAI = 1.34', abnormal: true },
    ],
    options: [
      'Presence of a "dip-and-plateau" (square-root) ventricular diastolic pressure waveform alone',
      'Equalization of RVEDP and LVEDP within 5 mmHg alone',
      'Elevated mean right atrial pressure above 15 mmHg',
      'Discordant respiratory changes in simultaneous RV and LV systolic pressures (inspiratory ↑RV / ↓LV) with a systolic area index >1.1, demonstrating enhanced ventricular interdependence inside a rigid pericardial shell',
      'Mildly elevated pulmonary artery systolic pressure of 38 mmHg',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'While dip-and-plateau ("square-root") morphology, elevated filling pressures, and near-equalization of RVEDP/LVEDP can occur in BOTH constrictive pericarditis and restrictive cardiomyopathy (low specificity), dynamic respiratory ventricular discordance—where inspiration increases RV systolic pressure while simultaneously decreasing LV systolic pressure (systolic area index >1.1)—has >95% sensitivity and specificity for constrictive pericarditis. In restrictive cardiomyopathy, RV and LV systolic pressures move CONCORDANTLY (both fall during inspiration).',
    incorrectOptionExplanations: {
      '0': 'The classic dip-and-plateau (square-root) sign occurs in both constrictive pericarditis and restrictive cardiomyopathy and cannot reliably separate them.',
      '1': 'Diastolic pressure equalization within 5 mmHg can be seen in advanced restrictive cardiomyopathy as well as volume-loaded states.',
      '2': 'Elevated RAP >15 mmHg is non-specific and present in constriction, restriction, tamponade, and RV failure.',
      '4': 'PASP <50 mmHg favours constriction over restriction (which typically has PASP >50 mmHg), but is far less specific than dynamic ventricular discordance / SAI >1.1.',
    },
    pathophysiology:
      'A rigid, non-compliant pericardium dissociates intrathoracic pressure swings from intracardiac chambers and fixes total cardiac volume: during inspiration, pulmonary venous pressure drops more than LA pressure, reducing LV filling, allowing the interventricular septum to shift leftward and expanding RV filling/pressure while LV pressure falls (discordance).',
    clinicalReasoning:
      'Simultaneous LV/RV cath showing inspiratory ↑RV / ↓LV systolic pressures (discordance) + SAI 1.34 (>1.1) -> diagnostic gold standard for constrictive pericarditis (vs concordant respiratory swings in restriction).',
    clinicalManagementImplications:
      'Assess pericardial inflammation with CMR/CRP to determine if transient constriction may respond to anti-inflammatory therapy (NSAID/colchicine) versus chronic calcific constriction requiring surgical pericardiectomy.',
    examinationPearl:
      'Constriction vs Restriction Cath Gold Standard: Dynamic Respiratory Ventricular DISCORDANCE (Inspiration: ↑RV, ↓LV) + Systolic Area Index (SAI) >1.1 = Constriction (>95% accuracy)! Concordant swings = Restriction!',
    commonExaminationTrap:
      'Relying solely on the dip-and-plateau sign or diastolic equalization, both of which occur frequently in restrictive cardiomyopathy.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),
];
