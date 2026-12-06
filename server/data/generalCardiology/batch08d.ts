/**
 * Phase 7A General Cardiology Question Bank — Batch 8D (GC-0389 to GC-0400)
 * Categories: Adult congenital heart disease (2), Pericardial diseases and myocarditis (1),
 * Aortic and peripheral vascular diseases (2), Cardiovascular disease in pregnancy (1),
 * Cardio-oncology (1), Infective endocarditis (1), Cardiac emergencies and critical care (1),
 * Cardiovascular pharmacology (1), Haemodynamics and cardiac catheterisation (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_08D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0389',
    batchId: 'phase-7a-batch-08',
    title: 'Repaired Tetralogy of Fallot — CMR RV volume thresholds for pulmonary valve replacement and QRS >=180 ms SCD risk',
    category: 'Adult congenital heart disease',
    subcategory: 'Conotruncal ACHD — repaired Tetralogy of Fallot pulmonary valve replacement',
    learningObjective: 'Apply 2020 ESC ACHD CMR thresholds for pulmonary valve replacement in asymptomatic adults with repaired Tetralogy of Fallot and severe pulmonary regurgitation (RVEDVi >=160 mL/m^2 and/or RVESVi >=80 mL/m^2, progressive RV dysfunction, or tricuspid regurgitation) and recognise QRS duration >=180 ms as a major risk factor for sustained VT and sudden cardiac death.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '33-year-old man who underwent transannular patch repair of Tetralogy of Fallot at age 18 months attending routine ACHD surveillance.',
    medicalHistory: 'Reports feeling essentially asymptomatic (NYHA Class I), works full time; no syncope or documented sustained VT.',
    clinicalExamination: 'BP 120/72 mmHg, HR 66 bpm, sternotomy scar, soft low-pitched early diastolic decrescendo murmur along the left sternal border, mild parasternal heave.',
    clinicalVignette:
      'A 33-year-old asymptomatic man with repaired Tetralogy of Fallot (childhood transannular patch) undergoes surveillance ECG and cardiac MRI. His 12-lead ECG shows complete RBBB with QRS duration progressively widening from 158 ms to 184 ms over 3 years. Cardiac MRI demonstrates severe free pulmonary regurgitation (regurgitant fraction 48%), RV end-diastolic volume index (RVEDVi) = 172 mL/m^2, RV end-systolic volume index (RVESVi) = 88 mL/m^2, RVEF = 44% (down from 51%), and normal LVEF 58%. Under the 2020 ESC ACHD Guidelines, what is the clinical significance of his CMR volumes and QRS >=180 ms, and what intervention should be recommended?',
    investigations: [
      { label: 'Cardiac MRI RV Quantification', value: 'Severe PR (RF 48%); RVEDVi = 172 mL/m^2 (>=160); RVESVi = 88 mL/m^2 (>=80); RVEF declined 51% -> 44%', abnormal: true },
      { label: '12-Lead ECG', value: 'Complete RBBB with QRS duration 184 ms (>=180 ms high-risk SCD marker!)', abnormal: true },
    ],
    options: [
      'Continue conservative observation until he develops overt NYHA Class III right heart failure and ascites because asymptomatic severe PR never merits intervention',
      'Prescribe high-dose oral sildenafil to eliminate free pulmonary regurgitation across the transannular patch',
      'Perform urgent atrial septal defect closure to unload the right ventricle',
      'Recommend ELECTIVE PULMONARY VALVE REPLACEMENT (PVR — surgical or transcatheter if anatomy suitable; CLASS IIa, Level C in 2020 ESC ACHD for asymptomatic severe PR meeting threshold criteria: RVEDVi >=160 mL/m^2 AND/OR RVESVi >=80 mL/m^2, progressive RV dilatation/dysfunction, or progressive >=moderate TR!) BEFORE irreversible RV remodelling occurs — AND perform comprehensive VENTRICULAR ARRHYTHMIA / SCD RISK STRATIFICATION (Holter/EP evaluation, because QRS >=180 ms is a major classical predictor of sustained VT and sudden cardiac death in repaired ToF!)',
      'Implant a CRT-P pacemaker immediately without addressing the severe pulmonary regurgitation',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Childhood transannular patch repair of Tetralogy of Fallot (ToF) relieves RVOT obstruction at the cost of lifelong chronic FREE PULMONARY REGURGITATION (PR) — the #1 long-term driver of progressive RV volume overload, RV failure, tricuspid regurgitation, sustained VT, and sudden death in adult ToF! Because patients often feel well until RV remodelling passes the "point of no return" (where RV volumes fail to normalise even after valve replacement!), Cardiac MRI is the Class I gold-standard surveillance modality! Under the 2020 ESC ACHD Guidelines: (1) SYMPTOMATIC severe PR = CLASS I Pulmonary Valve Replacement (PVR — transcatheter Melody/Sapien/self-expanding valve if RVOT conduit/anatomy is suitable, otherwise surgical PVR); (2) ASYMPTOMATIC severe PR = CLASS IIa PVR when ANY of the following thresholds are reached: (a) Progressive RV dilatation with RVEDVi >=160 mL/m^2 AND/OR RVESVi >=80 mL/m^2 (the two classic CMR cut-offs — BOTH exceeded here at 172 and 88 mL/m^2!!), (b) Progressive objective decline in exercise capacity (CPET), (c) Progressive RV systolic dysfunction, (d) Progressive >=moderate TR, or (e) RVOT obstruction (RVSP >80 mmHg)! (3) ARRHYTHMIA / SCD RISK: QRS DURATION >=180 ms (and/or rapid QRS widening, LV systolic dysfunction, non-sustained VT, extensive RV LGE, or inducible VT at EP study!) is the classic marker of macro-re-entrant VT around the VSD/RVOT surgical patch -> mandates EP risk stratification (and pre-PVR VT mapping/ablation if inducible VT exists, because a prosthetic valve can subsequently block catheter access to the anatomical isthmus!).',
    incorrectOptionExplanations: {
      '0': 'Waiting for overt NYHA III RV failure misses the reversible RV remodelling window (once RVEDVi >>170–180 / RVESVi >>90, RV dimensions often fail to normalise post-PVR!).',
      '1': 'Pulmonary vasodilators (sildenafil) do NOT repair a mechanically incompetent transannular pulmonary valve.',
      '2': 'The volume load here is severe free pulmonary regurgitation (RF 48%), not an atrial septal defect.',
      '4': 'CRT does not treat severe free pulmonary regurgitation (QRS 184 ms here is RBBB from ToF repair/RV stretch, NOT LBBB dyssynchrony!).',
    },
    pathophysiology:
      'Lifelong severe pulmonary regurgitation imposes chronic RV diastolic volume overload, stretching the right ventricle (RVEDVi >=160 / RVESVi >=80 mL/m^2), slowing intraventricular conduction around surgical RVOT/VSD scars (QRS >=180 ms), and creating anatomical isthmuses for lethal re-entrant VT.',
    clinicalReasoning:
      'Repaired ToF + Asymptomatic Severe PR -> CMR cut-offs (2020 ESC ACHD Class IIa PVR): RVEDVi >=160 mL/m^2 OR RVESVi >=80 mL/m^2 (or progressive RV dysfunction / TR / falling CPET)! Always pair with VT/SCD workup when QRS >=180 ms!',
    clinicalManagementImplications:
      'Refer to an ACHD Heart Team for surgical vs transcatheter PVR evaluation and consider pre-procedural EP study/ablation of anatomical VT isthmuses given QRS 184 ms prior to valve implantation.',
    examinationPearl:
      'Repaired Tetralogy of Fallot adult CMR thresholds for PVR (2020 ESC ACHD Class IIa in asymptomatic severe PR): RVEDVi >=160 mL/m^2 OR RVESVi >=80 mL/m^2! Major SCD/VT marker = QRS >=180 ms (consider EP study/ablation BEFORE PVR if inducible VT)!',
    commonExaminationTrap:
      'Deferring PVR until symptoms appear despite RVEDVi 172 and RVESVi 88 mL/m^2, or overlooking the SCD significance of QRS >=180 ms.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['cmr', 'ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0390',
    batchId: 'phase-7a-batch-08',
    title: 'Adult aortic coarctation — diagnostic gradient thresholds, associated bicuspid valve/berry aneurysms, and covered stent intervention',
    category: 'Adult congenital heart disease',
    subcategory: 'Left-sided obstructive ACHD — native and recurrent aortic coarctation',
    learningObjective: 'Diagnose adult aortic coarctation (upper-to-lower extremity systolic BP gradient >=20 mmHg, radio-femoral delay, bilateral inferior rib notching, bicuspid aortic valve in ~50–85%, and intracranial berry aneurysms in ~10%), apply Class I intervention thresholds (hypertensive with invasive peak-to-peak gradient >=20 mmHg or >=50% aortic narrowing), and select endovascular covered stenting as first-line treatment in suitable adult anatomy (2020 ESC ACHD).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '28-year-old man referred for severe refractory upper-limb hypertension discovered at a routine workplace health check.',
    medicalHistory: 'Hypertension (right arm BP 168/94 mmHg despite amlodipine + ramipril); complains of mild calf fatigue on uphill running; known bicuspid aortic valve.',
    clinicalExamination: 'Right arm BP 168/94 mmHg, left arm BP 164/92 mmHg, right leg BP 122/76 mmHg (arm-to-leg systolic gradient = 46 mmHg!), marked radio-femoral pulse delay, continuous interscapular murmur.',
    clinicalVignette:
      'A 28-year-old man with a bicuspid aortic valve and refractory upper-limb hypertension has a right-arm BP of 168/94 mmHg versus leg BP 122/76 mmHg (gradient 46 mmHg) with marked radio-femoral pulse delay. Chest X-ray demonstrates bilateral inferior notching of ribs 3–8 and a "figure-of-3" aortic contour. CT/MR aortography confirms a discrete severe juxtaductal aortic coarctation (70% luminal narrowing distal to the left subclavian artery) with large internal mammary and intercostal collaterals, and invasive catheterisation confirms a peak-to-peak systolic gradient of 38 mmHg. Under the 2020 ESC ACHD Guidelines, what is the Class I first-line intervention and what lifelong surveillance is mandatory afterwards?',
    investigations: [
      { label: 'Four-Limb BP & Invasive Cath', value: 'Arm-leg SBP gradient 46 mmHg; invasive peak-to-peak coarctation gradient 38 mmHg (>=20 mmHg Class I threshold!)', abnormal: true },
      { label: 'CT Aortography', value: 'Discrete 70% juxtaductal coarctation distal to left subclavian artery + extensive intercostal collaterals + bicuspid aortic valve', abnormal: true },
    ],
    options: [
      'Manage exclusively with triple oral antihypertensives without mechanical relief because adult coarctation intervention carries prohibitive mortality',
      'Perform plain balloon angioplasty alone without stenting as first-line treatment in all adults',
      'Initiate lifelong therapeutic warfarin and defer aortic imaging permanently once arm BP drops below 140/90 mmHg',
      'Perform open thoracotomy surgical patch aortoplasty as mandatory first-line therapy over stenting in every discrete adult coarctation',
      'Perform ENDOVASCULAR STENT IMPLANTATION (specifically a COVERED STENT — CLASS I, Level C in 2020 ESC ACHD for suitable discrete adult native or recurrent coarctation with hypertension and invasive peak-to-peak gradient >=20 mmHg [or >=50% narrowing relative to diaphragmatic aorta!]), AND enforce LIFELONG SURVEILLANCE for persistent/recurrent hypertension (~30–50% long-term!), recoarctation, stent-site aneurysm, ascending aortopathy/bicuspid aortic valve progression, and screen for intracranial berry aneurysms (~10% prevalence, especially if headache/family history)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'COARCTATION OF THE AORTA (CoA) is NOT merely a focal mechanical narrowing — it is a lifelong systemic arteriopathy associated strongly with BICUSPID AORTIC VALVE (~50–85%!), ascending aortopathy, Turner syndrome, and CIRCLE OF WILLIS INTRACRANIAL BERRY ANEURYSMS (~10% prevalence — subarachnoid haemorrhage risk!)! Classic clinical signs: upper-extremity hypertension with lower-extremity hypotension (arm-to-leg SBP gradient >=20 mmHg; note if coarctation is proximal to the left subclavian, RIGHT arm BP > LEFT arm BP!), radio-femoral delay, interscapular collateral murmur, bilateral INFERIOR NOTCHING of posterior ribs 3–8 (dilated intercostal collaterals!), and "figure-of-3" sign on CXR. Under the 2020 ESC ACHD Guidelines: (1) CLASS I INDICATION FOR INTERVENTION: Hypertensive patients with increased non-invasive arm-leg gradient confirmed by INVASIVE PEAK-TO-PEAK GRADIENT >=20 mmHg (note: heavy collaterals can mask the gradient -> >=50% aortic narrowing relative to diaphragmatic aorta on CMR/CT in hypertensive patients is Class IIa even if gradient <20 mmHg!); (2) FIRST-LINE ADULT TECHNIQUE (CLASS I): TRANSCATHETER STENTING — preferentially with a COVERED STENT (which protects against catastrophic aortic wall tear/rupture and pseudoaneurysm!) in technically suitable adult anatomy (plain balloon angioplasty alone has high recoarctation and aneurysm rates in adults!); (3) LIFELONG FOLLOW-UP: Repair NEVER "cures" systemic vascular stiffness — ~30–50% remain/become hypertensive later in life, requiring lifelong BP/ABPM control and periodic CMR/CT imaging every 3–5 years for recoarctation, repair-site aneurysm, and bicuspid aortopathy!',
    incorrectOptionExplanations: {
      '0': 'Uncorrected severe adult coarctation carries high premature mortality (median age ~35 years historically!) from stroke/intracranial haemorrhage, aortic rupture, heart failure, and accelerated CAD — mechanical relief is Class I!',
      '1': 'Plain balloon angioplasty alone without stenting in adults suffers high elastic recoil, recoarctation, and late aortic aneurysm formation; covered stenting is the adult Class I gold standard!',
      '2': 'Coarctation does not require warfarin, and lifelong serial CMR/CT aortic surveillance (every 3–5 yr) is mandatory even after successful repair.',
      '3': 'In discrete adult native/recurrent coarctation with suitable anatomy, transcatheter COVERED STENTING is preferred over open thoracotomy (avoids spinal cord ischaemia, massive collateral bleeding, and thoracotomy morbidity!).',
    },
    pathophysiology:
      'Discrete juxtaductal aortic narrowing creates upper-body systolic hypertension, abnormal aortic baroreceptor resetting, and dilated intercostal collateral vessels eroding the inferior costal grooves (ribs 3–8), while abnormal arterial elasticity persists lifelong even post-repair.',
    clinicalReasoning:
      'Adult CoA (arm-leg gradient >=20 mmHg, radio-femoral delay, rib notching, BAV + berry aneurysms) -> Class I intervention if hypertensive + invasive gradient >=20 mmHg (or >=50% narrowing) -> First-line = COVERED STENT! Lifelong CMR/CT + BP follow-up!',
    clinicalManagementImplications:
      'Perform baseline brain MRA/CTA if headaches or family history of SAH (or selectively per ACHD centre policy), monitor post-stent hypertension aggressively (beta-blockers/ACEi/ARBs), and image the repaired aorta and bicuspid aortic root every 3–5 years by CMR/CT.',
    examinationPearl:
      'Adult Aortic Coarctation: Classic associations = Bicuspid aortic valve (50–85%), intracranial berry aneurysms (~10%), Turner syndrome! Class I intervention = Hypertensive + invasive peak-to-peak gradient >=20 mmHg (or >=50% narrowing) -> Adult 1st line = COVERED STENT! Never discharge from lifelong CMR/BP follow-up!',
    commonExaminationTrap:
      'Assuming successful coarctation stenting cures hypertension permanently or choosing plain balloon angioplasty without a covered stent in an adult.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ct', 'cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0391',
    batchId: 'phase-7a-batch-08',
    title: 'Acute cardiac tamponade — bedside haemodynamics, echocardiographic collapse sequence, and emergency pericardiocentesis',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Pericardial emergencies — cardiac tamponade physiology and resuscitation',
    learningObjective: 'Diagnose acute cardiac tamponade (Beck triad, pulsus paradoxus >10 mmHg, electrical alternans, RA systolic collapse and RV early diastolic collapse with plethoric non-collapsing IVC and reciprocal respiratory Doppler inflow variation on TTE) and execute immediate echo-guided pericardiocentesis while avoiding aggressive positive-pressure intubation prior to drainage.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old woman with stage IV lung adenocarcinoma presenting with worsening dyspnoea, dizziness, and progressive hypotension over 24 hours.',
    medicalHistory: 'Metastatic non-small cell lung cancer; no known coronary disease.',
    clinicalExamination: 'BP 82/56 mmHg (drops to 62/44 mmHg on quiet inspiration -> pulsus paradoxus 20 mmHg!), HR 126 bpm, JVP severely elevated to the earlobe with prominent x descent and ABSENT y descent, muffled heart sounds, clear lung fields.',
    clinicalVignette:
      'A 58-year-old woman with metastatic lung adenocarcinoma presents in obstructive shock (BP 82/56 mmHg, HR 126 bpm, pulsus paradoxus 20 mmHg, JVP to earlobe with blunted y descent, clear lungs). Her 12-lead ECG shows sinus tachycardia, low QRS voltage, and beat-to-beat QRS amplitude alternation (electrical alternans). Bedside TTE shows a large 3.2 cm circumferential pericardial effusion with a swinging heart, RIGHT ATRIAL SYSTOLIC COLLAPSE, RIGHT VENTRICULAR EARLY DIASTOLIC COLLAPSE, a plethoric non-collapsing IVC (2.6 cm), and a 38% inspiratory drop in mitral E velocity. What is the Class I immediate life-saving intervention — and what airway/ventilatory trap must be avoided BEFORE pericardial drainage?',
    investigations: [
      { label: 'Bedside Physiology & ECG', value: 'Pulsus paradoxus 20 mmHg (>10 mmHg), absent JVP y descent, low QRS voltage + electrical alternans', abnormal: true },
      { label: 'Emergency Bedside TTE', value: '3.2 cm pericardial effusion, RA systolic collapse, RV early diastolic collapse, plethoric IVC, >25% mitral E inspiratory drop', abnormal: true },
    ],
    options: [
      'Perform IMMEDIATE ECHO-GUIDED PERICARDIOCENTESIS (with indwelling pericardial drain — CLASS I, Level C in 2025 ESC Pericardial Guidelines!) supported by cautious modest IV crystalloid/vasopressor bridging ONLY as a brief bridge to drainage, while STRICTLY AVOIDING PREMATURE POSITIVE-PRESSURE INTUBATION / DEEP SEDATION BEFORE DRAINAGE whenever airway/oxygenation allows (positive intrathoracic pressure + vasodilatory induction drugs crush venous return into the compressed right heart and frequently precipitate immediate lethal cardiac arrest!)',
      'Perform immediate rapid-sequence endotracheal intubation with high PEEP (14 cm H2O) and propofol before arranging echocardiography',
      'Administer intravenous furosemide 80 mg plus intravenous nitroglycerin infusion to lower the markedly elevated JVP',
      'Initiate oral colchicine plus ibuprofen and observe for 48 hours to allow gradual effusion resorption',
      'Order an urgent cardiac MRI before deciding whether pericardiocentesis is indicated',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CARDIAC TAMPONADE is an absolute mechanical obstructive-shock emergency where rising intrapericardial pressure exceeds intracardiac diastolic pressures, equalising diastolic pressures across all four chambers (RA ≈ RVEDP ≈ PAWP ≈ LVEDP ≈ intrapericardial pressure!) and abolishing ventricular filling! Classic diagnostic hallmarks: (1) Bedside: Beck triad (hypotension, elevated JVP, muffled heart sounds), PULSUS PARADOXUS (>10 mmHg fall in SBP on quiet inspiration — exaggerated ventricular interdependence!), and JVP showing steep x descent with ABSENT/BLUNTED y descent (no rapid early diastolic ventricular emptying — contrast with constriction\'s steep y descent!); (2) ECG: Low QRS voltage + ELECTRICAL ALTERNANS (heart swinging like a pendulum in fluid); (3) Echo: RA systolic collapse (earliest, most sensitive), RV EARLY DIASTOLIC COLLAPSE (most specific!), plethoric IVC (<50% collapse), and >25–30% inspiratory fall in mitral E velocity (>40–50% rise in tricuspid E)! CRITICAL MANAGEMENT & RESUSCITATION TRAPS: (a) EMERGENCY ECHO- OR FLUOROSCOPY-GUIDED PERICARDIOCENTESIS IS CLASS I (even removing the first 50–100 mL causes a dramatic instant BP jump on the steep pericardial pressure-volume curve!); (b) AVOID INTUBATION / HIGH PEEP / PROPOFOL BEFORE DRAINAGE unless in extremis/apnoea — positive intrathoracic pressure + venodilators abolish RV preload and cause instant PEA arrest! (c) NEVER give diuretics or nitrates (preload depletion collapses cardiac output!); (d) Note the ONE classic exception where urgent surgical repair replaces bedside pericardiocentesis: Type A aortic dissection haemopericardium (drainage spikes BP and triggers fatal free rupture -> straight to OR unless peri-arrest for tiny 10–30 mL bridge!).',
    incorrectOptionExplanations: {
      '1': 'Rapid-sequence intubation with propofol + high PEEP in un-drained tamponade is a notorious cause of instantaneous peri-intubation cardiac arrest (high intrathoracic pressure + loss of sympathetic tone crushes RV venous return)!',
      '2': 'Diuretics and nitroglycerin slash preload in a preload-dependent obstructed heart, precipitating immediate cardiovascular collapse!',
      '3': 'Anti-inflammatory pills take days to weeks and have ZERO role in acute obstructive shock from malignant tamponade.',
      '4': 'Sending an unstable tamponade patient (BP 82/56, RV diastolic collapse) to the MRI scanner is lethal — bedside echo has already confirmed the diagnosis!',
    },
    pathophysiology:
      'Rigid fluid-filled pericardial space forces exaggerated inspiratory ventricular interdependence (inspiratory RV filling bows the interventricular septum into the LV, collapsing LV stroke volume -> pulsus paradoxus >10 mmHg) and collapses thin-walled right heart chambers.',
    clinicalReasoning:
      'Shock + Pulsus paradoxus >10 mmHg + JVP absent y descent + Electrical alternans + RV diastolic collapse + plethoric IVC = Cardiac Tamponade -> IMMEDIATE ECHO-GUIDED PERICARDIOCENTESIS (Class I)! AVOID diuretics, nitrates, and premature intubation/PEEP before drainage!',
    clinicalManagementImplications:
      'Leave an indwelling pigtail catheter draining slowly (<500 mL initial bolus to avoid rare pericardial decompression syndrome) until output <30 mL/24 h, send fluid for cytology/microbiology, and arrange a surgical pericardial window if recurrent malignant effusion occurs.',
    examinationPearl:
      'Cardiac Tamponade: Pulsus paradoxus >10 mmHg + JVP ABSENT y descent + Electrical alternans + RV early diastolic collapse + plethoric IVC -> IMMEDIATE ECHO-GUIDED PERICARDIOCENTESIS (Class I)! NEVER give diuretics/nitrates and AVOID intubation/PEEP prior to drainage! (Exception: Type A dissection -> OR!)',
    commonExaminationTrap:
      'Intubating with propofol/high PEEP before draining tamponade, or giving furosemide for the markedly elevated JVP.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'ecg', 'cases'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0392',
    batchId: 'phase-7a-batch-08',
    title: 'Intermittent claudication in lower-extremity PAD — Class I supervised exercise therapy, GDMT, and cilostazol heart-failure contraindication',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Lower-extremity PAD — intermittent claudication first-line therapy',
    learningObjective: 'Manage stable intermittent claudication with Class I supervised exercise therapy (SET) plus comprehensive GDMT (smoking cessation, high-intensity statin targeting LDL-C <1.4 mmol/L, single antiplatelet or aspirin + low-dose rivaroxaban 2.5 mg BD per COMPASS) BEFORE considering revascularisation, and recognise heart failure of any severity as an absolute contraindication to cilostazol.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '66-year-old man with stable lifestyle-limiting right calf intermittent claudication after walking 200 metres, completely relieved within 2 minutes of rest.',
    medicalHistory: 'Current smoker (15 cigarettes/day), ischaemic HFrEF (LVEF 36%, NYHA Class II), hypertension, dyslipidaemia; NO rest pain, NO foot ulceration or gangrene.',
    clinicalExamination: 'BP 132/76 mmHg, HR 68 bpm, diminished right dorsalis pedis pulse, warm intact foot skin without ulcers; resting right ABI = 0.64.',
    clinicalVignette:
      'A 66-year-old man with stable right calf intermittent claudication at 200 metres (resting ABI 0.64, intact skin, NO rest pain or ulcers) AND ischaemic HFrEF (LVEF 36%) asks about first-line treatment to improve his walking distance and reduce his cardiovascular risk. Under the 2024 ESC PAAD and 2024 ACC/AHA PAD Guidelines, what is the Class I first-line strategy — and why is CILOSTAZOL STRICTLY CONTRAINDICATED in this patient?',
    investigations: [
      { label: 'Resting Ankle-Brachial Index', value: 'Right ABI 0.64 (moderate PAD; no rest pain or tissue loss)', abnormal: true },
      { label: 'Comorbid Cardiac Function', value: 'Ischaemic HFrEF (LVEF 36%)', abnormal: true },
    ],
    options: [
      'Proceed directly to urgent femoropopliteal endovascular stenting as first-line treatment without attempting exercise therapy or smoking cessation',
      'Initiate CLASS I SUPERVISED EXERCISE THERAPY (SET — 30–45 min >=3x/week for >=12 weeks, walking to moderate-to-maximum claudication pain -> proven equivalent/superior walking-distance gain vs stenting!) PLUS intensive GDMT (complete SMOKING CESSATION, high-intensity statin targeting LDL-C <1.4 mmol/L, BP/diabetes control, and antithrombotic therapy — single antiplatelet [clopidogrel/aspirin] or aspirin + rivaroxaban 2.5 mg BD per COMPASS if low bleeding risk!), deferring revascularisation unless disabling symptoms persist despite >=3 months of SET + GDMT — AND STRICTLY AVOID CILOSTAZOL (Class III BLACK-BOX CONTRAINDICATION in HEART FAILURE OF ANY SEVERITY because PDE3 inhibitors like milrinone/cilostazol increase ventricular arrhythmias and mortality in HF!)',
      'Prescribe cilostazol 100 mg twice daily as first-line monotherapy because PDE3 inhibition improves survival in HFrEF',
      'Prescribe lifelong therapeutic warfarin (INR 2.0–3.0) plus clopidogrel to prevent acute calf occlusion',
      'Advise strict bed rest and complete avoidance of walking to prevent calf muscle ischaemia',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In contrast to Chronic Limb-Threatening Ischaemia (CLTI — urgent revascularisation!), STABLE INTERMITTENT CLAUDICATION carries a LOW risk of major amputation (<1–2%/year) but a VERY HIGH risk of MI, stroke, and cardiovascular death (~20–30% over 5 years!). Therefore, BOTH the 2024 ESC PAAD and 2024 ACC/AHA PAD Guidelines mandate: (1) INTENSIVE SECONDARY PREVENTION GDMT (Class I): Complete smoking cessation, high-intensity statin (ESC target LDL-C <1.4 mmol/L + >=50% reduction!), ACEi/ARB BP control, SGLT2i/GLP-1 RA if diabetic (STRIDE showed semaglutide also improves walking distance!), and antithrombotic therapy (clopidogrel 75 mg [CAPRIE] or aspirin — OR aspirin + low-dose rivaroxaban 2.5 mg BD per COMPASS in high-ischaemic/low-bleeding-risk symptomatic PAD!); (2) SUPERVISED EXERCISE THERAPY (SET — CLASS I, Level A): Structured treadmill/walking training >=3x/week for >=12 weeks walking to moderate-severe claudication pain stimulates collateral angiogenesis and skeletal muscle mitochondrial adaptation — improving walking distance by 50–200% (matching/beating upfront stenting in CLEVER without procedural complications!); (3) Revascularisation (Class IIa) is reserved ONLY for persistently disabling symptoms AFTER >=3 months of SET + GDMT (and NEVER purely prophylactically in asymptomatic PAD — Class III!); (4) CRITICAL PHARMACOLOGY TRAP: CILOSTAZOL (a phosphodiesterase-3 [PDE3] inhibitor) improves claudication distance in non-HF patients (ACC Class I), BUT IS ABSOLUTELY CONTRAINDICATED (CLASS III / FDA BLACK BOX!) IN PATIENTS WITH HEART FAILURE OF ANY SEVERITY (LVEF 36% here!) because PDE3 inhibitors increase cAMP-mediated ventricular arrhythmias and mortality in HF (PROMISE/milrinone class effect)!',
    incorrectOptionExplanations: {
      '0': 'Upfront endovascular stenting before a trial of Class I Supervised Exercise Therapy + GDMT in stable claudication exposes the patient to restenosis/reintervention risk without improving limb salvage or survival.',
      '2': 'CILOSTAZOL IS A PDE3 INHIBITOR WITH AN ABSOLUTE CLASS III / BLACK-BOX CONTRAINDICATION IN HEART FAILURE OF ANY SEVERITY (increases mortality/arrhythmias in HF)!',
      '3': 'Full-dose anticoagulation (warfarin) in stable chronic PAD without AF/mechanical valve is CLASS III (HARM — WAVE trial: massive major bleeding with zero ischaemic benefit!). Note COMPASS uses VASCULAR LOW-DOSE rivaroxaban 2.5 mg BD + aspirin, NOT full-dose warfarin!',
      '4': 'Avoiding walking worsens deconditioning and claudication; structured walking INTO claudication pain (SET) is Class I therapy!',
    },
    pathophysiology:
      'Supervised repetitive walking to claudication stimulates shear-stress-mediated collateral arteriogenesis and skeletal muscle oxidative enzyme adaptation; PDE3 inhibition (cilostazol) raises cardiomyocyte cAMP, provoking lethal arrhythmias in failing hearts.',
    clinicalReasoning:
      'Stable intermittent claudication (ABI 0.64, no rest pain/ulcers) = (1) Intensive GDMT (stop smoking, statin LDL <1.4, clopidogrel or COMPASS aspirin+rivaroxaban 2.5 mg BD); (2) CLASS I SUPERVISED EXERCISE THERAPY >=3 months FIRST; (3) Revasc ONLY if still disabling after SET! NEVER give CILOSTAZOL in HEART FAILURE of any severity (Class III)!',
    clinicalManagementImplications:
      'Enrol in a formal 12-week supervised exercise programme, optimise HFrEF + PAD overlapping GDMT (statin, ACEi/ARNI, SGLT2i, smoking cessation), and double-check LVEF/HF history before ever writing a prescription for cilostazol.',
    examinationPearl:
      'Intermittent Claudication (2024 ESC/ACC): 1st line = CLASS I SUPERVISED EXERCISE THERAPY (>=12 wk) + GDMT (smoking cessation, statin <1.4, clopidogrel or COMPASS rivaroxaban 2.5 mg BD)! Revasc ONLY if disabling after SET! CILOSTAZOL (PDE3i) = ABSOLUTE CLASS III CONTRAINDICATION IN ANY HEART FAILURE!',
    commonExaminationTrap:
      'Prescribing cilostazol to a claudication patient who also has HFrEF (LVEF 36%), or rushing to upfront stenting before supervised exercise therapy.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2024-pad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-compass'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0393',
    batchId: 'phase-7a-batch-08',
    title: 'Acute limb ischaemia (Rutherford Class IIb) — immediate IV heparin, urgent revascularisation, and compartment syndrome vigilance',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Vascular emergencies — acute limb ischaemia triage (Rutherford classification)',
    learningObjective: 'Triage acute limb ischaemia rapidly by Rutherford clinical class (Class I viable, Class IIa marginally threatened, Class IIb immediately threatened with motor weakness/rest pain, Class III irreversible), administer immediate IV unfractionated heparin (Class I), expedite emergency revascularisation within hours for Class IIb without delaying for unnecessary imaging, and monitor post-reperfusion for compartment syndrome.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '73-year-old woman with atrial fibrillation (non-adherent to anticoagulation) presenting 4 hours after sudden onset of severe left leg pain, numbness, and inability to wiggle her toes.',
    medicalHistory: 'Persistent atrial fibrillation (stopped apixaban 2 weeks ago); no prior peripheral arterial disease.',
    clinicalExamination: 'BP 148/84 mmHg, HR 106 bpm irregularly irregular, left foot is pale, cold, pulseless (absent popliteal and pedal pulses), sensory loss extending over the entire forefoot, and MODERATE MOTOR WEAKNESS of ankle dorsiflexion (Rutherford Class IIb — immediately threatened!), with inaudible arterial Doppler signals and audible venous Doppler signals.',
    clinicalVignette:
      'A 73-year-old woman with un-anticoagulated atrial fibrillation presents 4 hours after abrupt-onset severe left leg pain, pallor, coldness, absent popliteal/pedal pulses, forefoot numbness, and acute ankle dorsiflexion weakness. Handheld Doppler confirms ABSENT pedal arterial signals but AUDIBLE venous Doppler signals (Rutherford Class IIb — immediately threatened viable limb!). Under the 2024 ESC PAAD and 2024 ACC/AHA PAD Guidelines, what is the immediate Class I management sequence?',
    investigations: [
      { label: 'Bedside Rutherford Staging', value: 'Class IIb (Immediately Threatened): rest pain, extensive sensory loss, acute motor weakness, inaudible arterial Doppler, audible venous Doppler', abnormal: true },
      { label: 'ECG', value: 'Atrial fibrillation (un-anticoagulated — classic cardioembolic source)', abnormal: true },
    ],
    options: [
      'Order an outpatient CT angiogram and vascular clinic appointment next week while starting oral aspirin 75 mg',
      'Perform immediate primary above-knee amputation because motor weakness means the limb is already irreversibly dead',
      'Administer IMMEDIATE INTRAVENOUS UNFRACTIONATED HEPARIN (bolus + infusion — CLASS I, Level C to halt thrombus propagation and protect distal microcirculation!), give IV analgesia, and proceed IMMEDIATELY (within hours — DO NOT delay for prolonged non-invasive workup!) to EMERGENCY REVASCULARISATION (surgical Fogarty thromboembolectomy or urgent endovascular mechanical thrombectomy — preferred over slow 24-hour catheter-directed thrombolysis in Class IIb motor deficit!), followed by vigilant post-reperfusion monitoring for COMPARTMENT SYNDROME (fasciotomy if needed) and lifelong AF anticoagulation!',
      'Start oral apixaban 5 mg twice daily and observe on the medical ward for 48 hours to see if endogenous fibrinolysis clears the embolus',
      'Elevate the ischaemic leg to 45 degrees above the heart and apply ice packs to reduce calf swelling',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'ACUTE LIMB ISCHAEMIA (ALI — abrupt drop in limb perfusion <14 days, caused classically by cardioembolism in AF or acute-on-chronic plaque/bypass thrombosis!) is a "TIME IS MUSCLE" vascular emergency — skeletal muscle necrosis begins within 4–6 hours! Rapid bedside RUTHERFORD STAGING dictates urgency: (1) Class I (Viable): No sensory/motor loss, audible arterial & venous Doppler -> Heparin + urgent imaging/revasc within 6–24 h; (2) Class IIa (Marginally Threatened): Minimal sensory loss (toes only), NO motor deficit, inaudible arterial / audible venous Doppler -> Heparin + urgent revasc (catheter-directed thrombolysis or thrombectomy) within 6–24 h; (3) Class IIb (IMMEDIATELY THREATENED — THIS PATIENT!): Extensive sensory loss + ANY MOTOR WEAKNESS (foot drop/toe weakness!), inaudible arterial / audible venous Doppler -> IMMEDIATE IV UNFRACTIONATED HEPARIN (Class I!) + EMERGENCY REVASCULARISATION WITHIN HOURS (do NOT wait for slow 24–48 h thrombolysis or unnecessary delaying CT scans -> surgical Fogarty balloon thromboembolectomy [ideal for fresh AF saddle/femoral-popliteal embolus!] or rapid endovascular mechanical aspiration thrombectomy!); (4) Class III (Irreversible): Profound anaesthesia, paralysis/rigor, INAUDIBLE ARTERIAL AND VENOUS Doppler -> Primary amputation (revascularising a dead Class III limb unleashes lethal hyperkalaemia, myoglobinuria, acidosis, and reperfusion death!). After Class IIb revascularisation, ALWAYS monitor closely for REPERFUSION COMPARTMENT SYNDROME (severe calf pain on passive stretch, tense compartment -> emergency four-compartment fasciotomy!)!',
    incorrectOptionExplanations: {
      '0': 'Skeletal muscle becomes irreversibly necrotic within ~6 hours; outpatient delay guarantees limb loss and life-threatening rhabdomyolysis!',
      '1': 'Motor weakness with audible venous Doppler and pliable non-rigor muscle is Rutherford CLASS IIb (IMMEDIATELY THREATENED, SALVAGEABLE!), NOT irreversible Class III!',
      '3': 'Oral anticoagulants do NOT dissolve an occlusive arterial embolus in an immediately threatened limb; immediate IV UFH + emergency surgical/endovascular clot removal is mandatory!',
      '4': 'Elevating an ischaemic limb and applying ice worsen arterial inflow and vasoconstriction (keep the leg slightly dependent/neutral and warm while heading straight to the OR/angio suite!).',
    },
    pathophysiology:
      'Acute thromboembolic arterial occlusion abruptly terminates distal perfusion; ischaemic peripheral nerves fail first (sensory loss -> motor weakness), followed within ~4–6 hours by irreversible myonecrosis, and subsequent reperfusion causes capillary leak swelling within rigid fascial compartments.',
    clinicalReasoning:
      'Acute Limb Ischaemia Rutherford triage: IIb (sensory loss + MOTOR WEAKNESS + audible venous Doppler) = SALVAGEABLE EMERGENCY! Immediate IV UFH (Class I) + EMERGENCY rapid revascularisation (surgical thromboembolectomy / mechanical thrombectomy within hours) + watch for post-reperfusion COMPARTMENT SYNDROME!',
    clinicalManagementImplications:
      'Initiate IV UFH immediately at bedside, check serum potassium/CK/lactate, expedite emergency vascular surgery/interventional revascularisation, perform bedside TTE post-op for intracardiac thrombus source, and resume therapeutic OAC for AF.',
    examinationPearl:
      'Acute Limb Ischaemia (Rutherford Class IIb = sensory loss + MOTOR WEAKNESS + audible venous Doppler): Immediate IV UNFRACTIONATED HEPARIN + EMERGENCY rapid revascularisation (Fogarty embolectomy / mechanical thrombectomy — NOT slow 24 h lysis!) + monitor for COMPARTMENT SYNDROME! (Class III = paralysis/rigor + NO venous Doppler -> Primary amputation!)',
    commonExaminationTrap:
      'Delaying emergency Class IIb revascularisation for prolonged non-invasive scans or slow thrombolysis, or amputating a salvageable Class IIb limb prematurely.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2024-pad', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['guidelines', 'cases'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0394',
    batchId: 'phase-7a-batch-08',
    title: 'Peripartum cardiomyopathy (PPCM) — postpartum GDMT lactation safety, anticoagulation/bromocriptine considerations, and subsequent pregnancy risk',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Pregnancy-related heart failure — peripartum cardiomyopathy management',
    learningObjective: 'Manage peripartum cardiomyopathy (LVEF <45% presenting toward the end of pregnancy or within 5 months postpartum): differentiate pregnancy-safe vasodilators (hydralazine + nitrates + metoprolol/labetalol) from postpartum lactation-safe HFrEF GDMT (enalapril/captopril + metoprolol are compatible with breastfeeding, whereas ARNI/SGLT2i/MRA/ivabradine lack safety data), consider anticoagulation when LVEF <35%, and counsel against subsequent pregnancy when LVEF remains <50–55%.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '31-year-old woman presenting 6 weeks postpartum with progressive orthopnoea, paroxysmal nocturnal dyspnoea, and bilateral ankle oedema.',
    medicalHistory: 'Uncomplicated twin delivery 6 weeks ago (mild gestational hypertension); no prior heart disease; currently breastfeeding her twins.',
    clinicalExamination: 'BP 114/72 mmHg, HR 104 bpm, JVP 12 cm H2O, S3 gallop, bibasilar lung crackles, bilateral pitting leg oedema.',
    clinicalVignette:
      'A 31-year-old breastfeeding woman presents 6 weeks postpartum with acute heart failure. TTE confirms newly diagnosed peripartum cardiomyopathy (PPCM) with global LV hypokinesis, LVEF 30%, LV end-diastolic diameter 61 mm, and no LV thrombus. She wishes to continue breastfeeding if safe. Under the 2025 ESC Cardiovascular Disease in Pregnancy Guidelines, which statement accurately guides her postpartum pharmacotherapy, thrombosis risk, and future pregnancy counselling?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'Global LV hypokinesis, LVEF 30% (<45%), LVEDD 61 mm, no LV thrombus', abnormal: true },
      { label: 'Biomarkers', value: 'NT-proBNP 3,800 pg/mL; normal troponin; normal thyroid function', abnormal: true },
    ],
    options: [
      'Avoid all ACE inhibitors during breastfeeding because enalapril and captopril are strictly contraindicated in lactation',
      'Advise her that once LVEF recovers to 40%, a subsequent pregnancy carries <5% risk of relapse and is completely safe',
      'Start sacubitril/valsartan, spironolactone, and dapagliflozin immediately while encouraging continued full breastfeeding because all three have established newborn lactation safety data',
      'Start postpartum HFrEF GDMT using LACTATION-COMPATIBLE agents if she continues breastfeeding (ENALAPRIL or CAPTOPRIL, METOPROLOL, and loop diuretic — OR stop lactation if escalating to full quadruple GDMT with ARNI/MRA/SGLT2i or if considering BROMOCRIPTINE [Class IIb in ESC to inhibit cardiotoxic 16-kDa prolactin cleavage, ALWAYS paired with at least prophylactic anticoagulation!]), consider prophylactic/therapeutic ANTICOAGULATION given severe LVEF <=30–35% (high LV thrombus/embolism risk in hypercoagulable postpartum state!), and COUNSEL STRONGLY AGAINST SUBSEQUENT PREGNANCY if LVEF fails to recover >=50–55% (mWHO Class IV — >30–50% risk of severe relapse and ~20% mortality!)',
      'Implant a permanent primary-prevention ICD immediately at week 6 postpartum before trialling medical therapy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'PERIPARTUM CARDIOMYOPATHY (PPCM) is an idiopathic dilated cardiomyopathy presenting with LVEF <45% toward the end of pregnancy or in the first ~5 months postpartum (exclusion of other causes; risk factors: multiparity, twin pregnancy, preeclampsia, advanced maternal age, African ancestry, and ~15% share TTN truncating mutations!). Master FOUR high-yield PPCM board rules (2025 ESC Pregnancy Guidelines): (1) ANTENATAL vs POSTPARTUM DRUG SAFETY: DURING pregnancy, ACEi/ARB/ARNI/MRA/SGLT2i/ivabradine are STRICTLY CONTRAINDICATED (teratogenic -> use hydralazine + nitrates + beta-1 selective blocker [metoprolol] + furosemide). POSTPARTUM during BREASTFEEDING: ENALAPRIL, CAPTOPRIL, and METOPROLOL (and carvedilol/furosemide) have minimal milk transfer and ARE COMPATIBLE WITH BREASTFEEDING (whereas ARNI, SGLT2i, ivabradine, and bromocriptine [which suppresses lactation!] are avoided while breastfeeding — if severe/refractory HF, halting lactation permits full modern quadruple GDMT!). (2) BROMOCRIPTINE (BOARD scheme): ESC gives Class IIb consideration to bromocriptine (blocks pituitary prolactin -> prevents oxidative cleavage into anti-angiogenic/cardiotoxic 16-kDa prolactin!) — ALWAYS paired with >=prophylactic anticoagulation (heparin) because bromocriptine + postpartum state + LVEF <=35% carry high thromboembolic risk! (3) DEFERRING ICD IMPLANTATION: Because ~50–60% of PPCM women recover LVEF >50% within 6–12 months on GDMT, DEFER permanent ICD for >=6 months (consider a wearable cardioverter-defibrillator [WCD] bridge if LVEF <=35%)! (4) SUBSEQUENT PREGNANCY COUNSELLING: If LVEF DOES NOT RECOVER (<50–55%) -> SUBSEQUENT PREGNANCY IS STRICTLY CONTRAINDICATED (mWHO Class IV: ~40–50% severe deterioration and up to 20% maternal death!). Even if LVEF normalises (>50–55%), ~20% relapse risk persists -> requires pre-conception counselling and close cardio-obstetric monitoring!',
    incorrectOptionExplanations: {
      '0': 'Enalapril and captopril are strictly contraindicated DURING PREGNANCY (foetal renal dysgenesis), NOT during breastfeeding — both are explicitly compatible with breastfeeding postpartum!',
      '1': 'Persistent LV dysfunction (LVEF 40% <50–55%) carries a massive ~40–50% risk of catastrophic deterioration and ~15–20% mortality in a subsequent pregnancy (mWHO Class IV — strictly advised AGAINST!).',
      '2': 'ARNI (sacubitril/valsartan) and SGLT2 inhibitors lack human lactation safety data and are NOT recommended during active breastfeeding (use enalapril/captopril + metoprolol if breastfeeding, or discontinue lactation for full quadruple therapy!).',
      '4': 'Over 50% of PPCM patients recover normal LVEF within 6 months — early permanent ICD implantation at week 6 is premature (use a wearable cardioverter-defibrillator bridge if LVEF <=35% while optimising GDMT!).',
    },
    pathophysiology:
      'Oxidative stress in late pregnancy/postpartum cleaves 23-kDa prolactin via cathepsin D into an anti-angiogenic, pro-apoptotic 16-kDa prolactin fragment that damages myocardial microvasculature alongside anti-angiogenic placental sFlt-1 and underlying TTN genetic susceptibility.',
    clinicalReasoning:
      'PPCM (LVEF <45% late pregnancy/<=5 mo postpartum): (1) Postpartum breastfeeding-safe GDMT = Enalapril/Captopril + Metoprolol (halt lactation if full ARNI/SGLT2i or bromocriptine needed); (2) Anticoagulate if LVEF <=30–35% or on bromocriptine; (3) Defer permanent ICD >=6 mo (WCD bridge -> ~50% recover!); (4) LVEF <50–55% = mWHO IV contraindication to future pregnancy!',
    clinicalManagementImplications:
      'Perform genetic testing consideration (TTN overlap ~15%), initiate thromboprophylaxis/anticoagulation while LVEF <=35%, provide safe non-oestrogen contraception immediately, and reassess LVEF at 6 months before any ICD or future pregnancy decisions.',
    examinationPearl:
      'PPCM board rules (2025 ESC Pregnancy): (1) ACEi (enalapril/captopril) = CONTRAINDICATED in pregnancy, SAFE in breastfeeding! (2) Defer permanent ICD >=6 mo (use WCD bridge — >50% recover!); (3) Always anticoagulate if bromocriptine used or LVEF <=30–35%; (4) Persistent LVEF <50–55% = mWHO Class IV CONTRAINDICATION to subsequent pregnancy!',
    commonExaminationTrap:
      'Withholding enalapril during breastfeeding (confusing pregnancy teratogenicity with lactation safety), or implanting a permanent ICD immediately at 6 weeks postpartum.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0395',
    batchId: 'phase-7a-batch-08',
    title: 'Immune checkpoint inhibitor (ICI) fulminant myocarditis — 3M myositis/myasthenia overlap and immediate high-dose IV methylprednisolone',
    category: 'Cardio-oncology',
    subcategory: 'Immunotherapy cardiotoxicity — immune checkpoint inhibitor myocarditis',
    learningObjective: 'Diagnose immune checkpoint inhibitor (ICI) myocarditis rapidly (early onset median ~30 days, combination CTLA-4/PD-1 highest risk, conduction block/arrhythmias, preserved LVEF in ~50%, concomitant "3M" myositis + myasthenia gravis overlap with elevated CK/ptosis), immediately interrupt/permanently discontinue the ICI, and administer high-dose IV methylprednisolone 500–1,000 mg/day within 24 hours (adding abatacept/ruxolitinib/MMF if steroid-refractory — 2022 ESC Cardio-Oncology Guidelines).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old man with metastatic melanoma presenting 28 days after receiving combination ipilimumab (anti-CTLA-4) plus nivolumab (anti-PD-1) immunotherapy.',
    medicalHistory: 'No prior cardiac disease; developed progressive proximal limb weakness, drooping eyelids (ptosis), and mild dyspnoea over 4 days.',
    clinicalExamination: 'BP 114/68 mmHg, HR 54 bpm, bilateral fatigable ptosis, proximal shoulder weakness, clear chest.',
    clinicalVignette:
      'A 64-year-old man with metastatic melanoma presents 28 days after starting combination ipilimumab + nivolumab with bilateral ptosis, proximal muscle weakness, and new PR prolongation (260 ms) plus new RBBB and frequent ventricular ectopy on ECG. High-sensitivity troponin I is 1,850 ng/L, serum creatine kinase (CK) is 4,200 U/L, and acetylcholine receptor (AChR) antibodies are pending. Urgent coronary angiography confirms normal coronary arteries, and bedside TTE shows a PRESERVED LVEF of 58%. Under the 2022 ESC Cardio-Oncology Guidelines, what is the diagnosis and the Class I immediate treatment?',
    investigations: [
      { label: 'Biomarkers & ECG', value: 'hs-cTnI 1,850 ng/L; CK 4,200 U/L (concomitant myositis); new first-degree AV block + new RBBB + PVCs', abnormal: true },
      { label: 'Coronary Angiogram & TTE', value: 'Normal coronary arteries; PRESERVED LVEF 58% (seen in ~50% of ICI myocarditis!)', abnormal: false },
    ],
    options: [
      'Rule out immune checkpoint inhibitor myocarditis because his LVEF is preserved at 58% and continue scheduled nivolumab',
      'Hold immunotherapy and wait 2 weeks for outpatient cardiac MRI and endomyocardial biopsy results before starting any corticosteroids',
      'Start low-dose oral prednisolone 10 mg daily and oral colchicine as outpatient therapy',
      'Rechallenge with single-agent pembrolizumab next week once troponin falls below 1,000 ng/L',
      'Diagnose IMMUNE CHECKPOINT INHIBITOR (ICI) MYOCARDITIS WITH CLASSIC "3M" OVERLAP SYNDROME (Myocarditis + Myositis [CK 4,200] + Myasthenia Gravis [ptosis] — carrying ~30–50% mortality!): IMMEDIATELY INTERRUPT/PERMANENTLY DISCONTINUE ICI therapy, admit to CCU telemetry (high risk of sudden complete heart block/VT!), and administer IMMEDIATE HIGH-DOSE INTRAVENOUS METHYLPREDNISOLONE 500–1,000 mg/DAY FOR 3–5 DAYS (CLASS I, Level C — start WITHIN 24 HOURS without waiting for CMR/biopsy; delayed steroids massively increase MACE/death!), escalating rapidly to SECOND-LINE IMMUNOSUPPRESSION (e.g. ABATACEPT [CTLA-4 agonist] / ruxolitinib / MMF / IVIG / tocilizumab) if troponin/conduction fail to improve within 24–72 hours!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'IMMUNE CHECKPOINT INHIBITOR (ICI — anti-PD-1 nivolumab/pembrolizumab, anti-PD-L1, anti-CTLA-4 ipilimumab!) MYOCARDITIS is rare (~0.5–1%) but the SINGLE MOST LETHAL cardio-oncology emergency (case fatality rate ~30–50% — highest with DUAL CTLA-4 + PD-1 blockade!). Memorise FIVE life-saving board pearls from the 2022 ESC Cardio-Oncology Guidelines: (1) EARLY PRESENTATION: Median onset is ~30 days (usually within the first 1–3 cycles!); (2) PRESERVED LVEF TRAP: ~50% of fulminant/fatal ICI myocarditis patients present with a COMPLETELY NORMAL LVEF (>=50%) — NEVER exclude ICI myocarditis because TTE LVEF is 58%!! (3) CLASSIC "3M OVERLAP SYNDROME": ~25–30% have simultaneous MYOCARDITIS + MYOSITIS (high CK, myalgia/weakness!) + MYASTHENIA GRAVIS (ptosis, diplopia, bulbar/respiratory failure — AChR antibodies -> high mortality, check respiratory FVC/NIF!); (4) CONDUCTION & ARRHYTHMIA PREDOMINANCE: New AV block, bundle branch block, or VT/VF frequently herald sudden cardiac arrest -> continuous CCU telemetry!; (5) IMMEDIATE HIGH-DOSE IV STEROIDS (CLASS I, Level C): Stop ICI immediately AND give IV METHYLPREDNISOLONE 500–1,000 mg/day IMMEDIATELY (within 24 hours of suspicion — DO NOT DELAY for CMR or endomyocardial biopsy; initiating >=500 mg within 24 h cuts MACE dramatically!). If troponin does not fall >=50% or conduction/arrhythmias persist at 24–72 h -> escalate immediately to SECOND-LINE IMMUNOSUPPRESSION (ABATACEPT [reverses CTLA-4 blockade directly!] ± ruxolitinib, MMF, IVIG, plasmapheresis)! Permanent ICI discontinuation is standard after confirmed severe/fulminant ICI myocarditis.',
    incorrectOptionExplanations: {
      '0': 'LVEF IS PRESERVED (>=50%) IN ~50% OF FULMINANT ICI MYOCARDITIS CASES! Continuing nivolumab here would be fatal!',
      '1': 'Delaying IV methylprednisolone beyond 24–72 hours while waiting for CMR/biopsy multiplies major adverse cardiac events and mortality several-fold — treat FIRST with IV methylprednisolone 500–1,000 mg/day, then perform CMR/biopsy when safe!',
      '2': 'Low-dose oral steroids and colchicine are wholly inadequate for T-cell-mediated fulminant ICI myocarditis (high-dose IV pulse methylprednisolone 500–1,000 mg/d is Class I!).',
      '3': 'Rechallenging a patient with fulminant/3M-overlap ICI myocarditis carries an unacceptably high risk of fatal recurrence.',
    },
    pathophysiology:
      'Dual CTLA-4/PD-1 blockade unleashes autoreactive CD4+/CD8+ T lymphocytes targeting shared cardiac/skeletal muscle/neuromuscular antigens (alpha-myosin), causing necrotising lymphocytic myocarditis, conduction system destruction, and overlapping myositis/myasthenia.',
    clinicalReasoning:
      'Combination ipilimumab+nivolumab (day 28) + high troponin + normal coronaries + NORMAL LVEF 58% + new AV/RBBB + high CK + ptosis = ICI Myocarditis "3M Overlap" -> STOP ICI + CCU telemetry + IMMEDIATE IV METHYLPREDNISOLONE 500–1,000 mg/d (DO NOT wait for CMR/biopsy!) -> Abatacept/ruxolitinib if steroid-refractory!',
    clinicalManagementImplications:
      'Perform urgent bedside FVC/NIF neuromuscular respiratory monitoring for myasthenia crisis (avoid magnesium/beta-blockers that worsen myasthenia if unstable!), confirm via CMR/biopsy once steroids started, and monitor daily hs-cTnI for >=50% decline.',
    examinationPearl:
      'ICI Myocarditis (2022 ESC Cardio-Oncology): Median onset ~30 days (highest on dual CTLA-4 + PD-1), NORMAL LVEF in ~50% (!), classic "3M Overlap" (Myocarditis + Myositis [high CK] + Myasthenia [ptosis]) -> STOP ICI + IMMEDIATE IV METHYLPREDNISOLONE 500–1,000 mg/day (DO NOT delay for CMR/biopsy!) -> Abatacept if steroid-refractory!',
    commonExaminationTrap:
      'Ruling out ICI myocarditis because LVEF is normal (58%), or delaying high-dose IV methylprednisolone until a CMR or biopsy is performed.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0396',
    batchId: 'phase-7a-batch-08',
    title: 'Partial oral antibiotic transition in stabilised left-sided infective endocarditis — POET trial eligibility criteria and 2023 ESC Guidelines',
    category: 'Infective endocarditis',
    subcategory: 'Antimicrobial therapy — outpatient/partial oral step-down (POET trial)',
    learningObjective: 'Apply the landmark POET trial and 2023 ESC Infective Endocarditis Guidelines (Class IIa) to select strictly stabilised left-sided IE patients (>=10 days appropriate IV therapy, eligible pathogen [Streptococcus, E. faecalis, MSSA, CoNS], afebrile >=2 days, CRP <25% peak / <20 mg/L, repeat TOE excluding abscess/surgical indication, intact GI absorption) for dual oral antibiotic step-down.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '62-year-old man on hospital day 14 of intravenous amoxicillin + ceftriaxone for Enterococcus faecalis native aortic valve infective endocarditis.',
    medicalHistory: 'Initially presented with 10 days of fever and a 6 mm mobile aortic leaflet vegetation with mild AR; clinically stabilised rapidly on IV antibiotics; normal GI tract, reliable social support, BMI 26 kg/m^2.',
    clinicalExamination: 'Afebrile (36.6°C) for 9 consecutive days, BP 124/74 mmHg, HR 68 bpm, comfortable, no heart failure signs.',
    clinicalVignette:
      'A 62-year-old man with Enterococcus faecalis native aortic valve infective endocarditis has completed 14 days of targeted intravenous antibiotics. He has been afebrile for 9 days, repeat blood cultures are sterile, CRP has fallen from 165 to 14 mg/L (<25% of peak and <20 mg/L), WBC is normal (7.4 x 10^9/L), and a repeat TOE performed yesterday confirms a shrinking 4 mm vegetation with mild AR and ZERO perivalvular abscess or surgical indication. Based on the POET trial and 2023 ESC Infective Endocarditis Guidelines, is step-down to outpatient oral antibiotics appropriate?',
    investigations: [
      { label: 'Clinical & Lab Stability (Day 14 IV)', value: 'Afebrile 9 days, sterile cultures, CRP fell 165 -> 14 mg/L (<25% peak & <20 mg/L), normal WBC', abnormal: false },
      { label: 'Repeat Pre-Transition TOE', value: 'Shrinking 4 mm aortic vegetation, mild AR, NO perivalvular abscess or surgical indication', abnormal: false },
    ],
    options: [
      'YES — he fulfils ALL strict POET trial and 2023 ESC Infective Endocarditis stability criteria (>=10 days IV therapy, eligible pathogen [Streptococcus, E. faecalis, S. aureus, or CoNS], afebrile >2 days, falling CRP <25% peak / <20 mg/L, normal WBC, repeat TOE ruling out abscess/new surgical indication, and intact GI absorption/adherence) -> transition to a targeted DUAL ORAL ANTIBIOTIC REGIMEN (e.g. amoxicillin + linezolid or moxifloxacin/rifampicin per susceptibility, Class IIa, Level A!) with close outpatient follow-up (proven non-inferior at 6 months AND associated with lower 5-year all-cause mortality in POET!)',
      'NO — left-sided infective endocarditis MUST always complete the entire 4–6 weeks exclusively via inpatient intravenous antibiotics in every patient without exception',
      'YES — switch to single-agent oral amoxicillin monotherapy without checking a repeat TOE',
      'NO — Enterococcus faecalis was explicitly excluded from the POET trial and cannot be treated with partial oral step-down',
      'YES — discontinue all antibiotics completely at day 14 because his CRP is below 20 mg/L',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'For decades, dogma dictated 4–6 weeks of continuous inpatient IV antibiotics for ALL left-sided infective endocarditis. The landmark Danish POET randomised trial (NEJM 2019, n=400 stabilised left-sided IE patients — including native AND prosthetic valves! — caused by Streptococcus spp., Enterococcus faecalis, Staphylococcus aureus [MSSA], or coagulase-negative staphylococci) overturned this dogma: transitioning strictly stabilised patients after >=10 DAYS OF IV THERAPY to a DUAL-AGENT ORAL ANTIBIOTIC REGIMEN (two active agents with distinct mechanisms/high bioavailability!) was NON-INFERIOR to continued inpatient IV therapy on the 6-month primary composite (all-cause death, unplanned surgery, embolic events, or relapse: 9.0% vs 12.1%, p=0.40) — AND at 5-YEAR EXTENDED FOLLOW-UP showed significantly LOWER ALL-CAUSE MORTALITY (16.4% vs 27.1%, HR 0.57!) while slashing hospital length of stay and catheter-related complications! Accordingly, the 2023 ESC Infective Endocarditis Guidelines recommend OPAT or PARTIAL ORAL ANTIBIOTIC TREATMENT (CLASS IIa, Level A) ONLY when ALL stability criteria are strictly verified: (1) >=10 days appropriate IV therapy (>=7 days post-valve surgery); (2) Eligible susceptible organism (Streptococcus, E. faecalis, MSSA, CoNS — NOT MRSA, fungi, or Gram-negatives!); (3) Afebrile >=2 days, CRP <25% of peak or <20 mg/L, WBC <15 x 10^9/L; (4) REPEAT TOE within 48 h prior to switch excluding perivalvular abscess, leaflet perforation, or surgical indication; (5) Intact GI absorption, BMI <40, and reliable adherence/outpatient monitoring!',
    incorrectOptionExplanations: {
      '1': 'POET (NEJM 2019 & 5-yr follow-up) and 2023 ESC IE Guidelines (Class IIa, Level A) proved partial oral step-down is safe and effective in strictly stabilised left-sided IE!',
      '2': 'POET specifically mandated a DUAL oral antibiotic regimen (never monotherapy!) AND a mandatory pre-switch REPEAT TOE to rule out silent abscess formation!',
      '3': 'Enterococcus faecalis WAS one of the four core included organisms in POET (24% of the trial cohort — alongside Streptococcus, MSSA, and CoNS; MRSA was the excluded organism!).',
      '4': 'Total antibiotic duration for E. faecalis IE remains 4–6 weeks — stopping at day 14 guarantees devastating bacteraemic relapse!',
    },
    pathophysiology:
      'Once initial >=10-day bactericidal IV therapy clears bacteraemia and sterilises/shrinks surface vegetations without deep abscess formation, high-bioavailability dual oral antibiotics maintain bactericidal tissue concentrations through the remainder of the 4–6 week course.',
    clinicalReasoning:
      'POET / 2023 ESC IE Partial Oral Switch checklist (Class IIa): (1) >=10 d IV; (2) Strep / E. faecalis / MSSA / CoNS (NOT MRSA!); (3) Afebrile >=2 d + CRP <25% peak / <20 + WBC normal; (4) REPEAT TOE excluding abscess/surgery; (5) Good GI absorption -> DUAL oral regimen + close clinic follow-up!',
    clinicalManagementImplications:
      'Verify antimicrobial susceptibilities with the Endocarditis Team, prescribe a validated POET dual-agent oral combination (completing full 4–6 week total duration), and review clinically and biochemically 1–3x weekly.',
    examinationPearl:
      'POET Trial (2023 ESC IE Class IIa): Stabilised left-sided IE (Strep, E. faecalis, MSSA, CoNS — NOT MRSA!) after >=10 days IV + afebrile + CRP <20 + REPEAT TOE excluding abscess -> DUAL oral antibiotic step-down non-inferior at 6 mo & lower 5-yr mortality!',
    commonExaminationTrap:
      'Thinking POET applies to MRSA or allows oral monotherapy without a pre-transition repeat TOE, or insisting all left-sided IE must stay inpatient IV for 6 weeks.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-poet'],
    relatedModuleLinks: ['echo', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0397',
    batchId: 'phase-7a-batch-08',
    title: 'AMI cardiogenic shock mechanical circulatory support and PCI strategy — CULPRIT-SHOCK, IABP-SHOCK II, ECLS-SHOCK, and DanGer Shock',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Cardiogenic shock — AMI-CS revascularisation and MCS landmark trials',
    learningObjective: 'Integrate the four landmark randomised trials of acute MI cardiogenic shock: culprit-lesion-only immediate PCI (CULPRIT-SHOCK), neutrality of routine IABP (IABP-SHOCK II) and routine VA-ECMO (ECLS-SHOCK), and the first proven 180-day survival benefit of a microaxial flow pump (Impella CP) in selected non-comatose STEMI cardiogenic shock (DanGer Shock 2024).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old man presenting with an acute anterior STEMI complicated by SCAI Stage C–D cardiogenic shock without out-of-hospital cardiac arrest or coma.',
    medicalHistory: 'Hypertension, smoker; conscious (GCS 15/15), no comatose post-arrest encephalopathy, no mechanical complication on echo.',
    clinicalExamination: 'BP 78/52 mmHg on noradrenaline, HR 118 bpm, cold mottled limbs, lactate 4.8 mmol/L, LVEF 24% on bedside TTE, intact right ventricular function.',
    clinicalVignette:
      'A 64-year-old conscious man (GCS 15, no cardiac arrest/coma) presents with anterior STEMI and cardiogenic shock (BP 78/52 mmHg on noradrenaline, lactate 4.8 mmol/L, LVEF 24%). Emergent coronary angiography reveals a 100% thrombotic proximal LAD culprit occlusion plus an 80% non-culprit mid-RCA stenosis. Synthesising CULPRIT-SHOCK, IABP-SHOCK II, ECLS-SHOCK, and DanGer Shock (NEJM 2024), which combination of revascularisation and mechanical circulatory support (MCS) strategy is best supported by randomised trial evidence?',
    investigations: [
      { label: 'Shock Phenotype (SCAI Stage C–D)', value: 'Anterior STEMI-CS, LVEF 24%, lactate 4.8 mmol/L, conscious (GCS 15 — NO coma/OHCA), preserved RV', abnormal: true },
      { label: 'Coronary Angiography', value: '100% proximal LAD culprit + 80% non-culprit mid-RCA', abnormal: true },
    ],
    options: [
      'Perform immediate multivessel PCI of BOTH LAD and RCA during the index procedure and insert a routine prophylactic intra-aortic balloon pump (IABP)',
      'Perform CULPRIT-LESION-ONLY IMMEDIATE PCI of the proximal LAD (deferring non-culprit RCA PCI to a staged procedure — Class I per CULPRIT-SHOCK, which proved lower 30-day death/RRT than immediate multivessel PCI!), AVOID routine IABP (Class III — IABP-SHOCK II neutral!) and routine VA-ECMO (ECLS-SHOCK neutral with excess bleeding/limb ischaemia!), and CONSIDER EARLY MICROAXIAL FLOW PUMP (Impella CP) SUPPORT specifically in THIS selected non-comatose STEMI-CS phenotype (proven in DanGer Shock [NEJM 2024] to reduce 180-day all-cause mortality from 58.5% to 45.8% [HR 0.74, NNT = 8!], while vigilantly managing its higher bleeding, limb ischaemia, and RRT risks!)',
      'Insert routine upfront veno-arterial ECMO (VA-ECMO) immediately because ECLS-SHOCK proved a 20% absolute survival benefit in AMI cardiogenic shock',
      'Defer coronary angiography for 48 hours until lactate normalises on high-dose dobutamine and adrenaline',
      'Administer systemic fibrinolysis instead of primary PCI because shock contraindicates catheterisation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'FOUR landmark NEJM randomised trials define modern evidence-based management of Acute Myocardial Infarction Cardiogenic Shock (AMI-CS): (1) CULPRIT-SHOCK (NEJM 2017 -> CLASS I in ESC & ACC/AHA!): Immediate CULPRIT-LESION-ONLY PCI (with option for staged non-culprit PCI later!) SIGNIFICANTLY REDUCED 30-day death or severe renal failure (45.9% vs 55.4%, p=0.01) compared with immediate multivessel PCI (which adds contrast, AKI, ischaemia, and procedural hazard in shock — contrasting sharply with stable non-shock STEMI in COMPLETE!); (2) IABP-SHOCK II (NEJM 2012 -> CLASS III against routine IABP!): Routine IABP showed ZERO reduction in 30-day, 1-year, or 6-year mortality in AMI-CS without mechanical complications (reserve IABP strictly for mechanical VSR/acute MR!); (3) ECLS-SHOCK (NEJM 2023): Routine early VA-ECMO in AMI-CS showed ZERO reduction in 30-day all-cause mortality (47.8% vs 49.0%, p=0.81) while MORE THAN DOUBLING moderate/severe bleeding (23.4% vs 9.6%) and peripheral limb ischaemia (11.0% vs 3.8%)! (4) DANGER SHOCK (NEJM 2024 — the FIRST MCS RCT in 25 years to prove mortality reduction!): In STRICTLY SELECTED STEMI cardiogenic shock patients (LVEF <45%, lactate >=2.5, WITHOUT coma/prolonged OHCA, WITHOUT severe RV failure or mechanical complication!), routine microaxial LV unloading (IMPELLA CP) significantly REDUCED 180-day ALL-CAUSE MORTALITY by 12.7% absolute (45.8% vs 58.5%, HR 0.74, p=0.04; NNT = 8!) — at the trade-off of higher bleeding, limb ischaemia, sepsis, and renal replacement therapy (requiring meticulous vascular/ICU protocols)!',
    incorrectOptionExplanations: {
      '0': 'BOTH immediate multivessel PCI in shock (CULPRIT-SHOCK -> higher death/RRT!) AND routine IABP without mechanical complication (IABP-SHOCK II -> Class III!) are contradicted by landmark RCTs!',
      '2': 'ECLS-SHOCK (NEJM 2023) was COMPLETELY NEUTRAL on mortality (47.8% vs 49.0%) and more than doubled major bleeding and limb ischaemia!',
      '3': 'Immediate revascularisation (SHOCK trial!) is the foundational Class I survival intervention in AMI-CS; delaying PCI 48 hours is fatal (and adrenaline worsens refractory shock/lactate vs noradrenaline!).',
      '4': 'Primary PCI (NOT fibrinolysis!) is Class I mandatory in AMI cardiogenic shock.',
    },
    pathophysiology:
      'In acute STEMI shock, a transvalvular microaxial flow pump (Impella CP) directly decompresses LV end-diastolic volume/pressure (reducing myocardial oxygen demand and pulmonary congestion while boosting systemic perfusion), whereas retrograde VA-ECMO increases LV afterload unless vented.',
    clinicalReasoning:
      'AMI-CS 4-Trial Synthesis: (1) CULPRIT-SHOCK -> Culprit-only immediate PCI (Class I!); (2) IABP-SHOCK II -> NO routine IABP (Class III!); (3) ECLS-SHOCK -> NO routine VA-ECMO (neutral + bleeding/limb ischaemia!); (4) DanGer Shock (2024) -> Selected non-comatose STEMI-CS (LVEF <45%, good RV) -> Impella CP cut 180-day death 58.5% -> 45.8% (NNT = 8)!',
    clinicalManagementImplications:
      'Use noradrenaline (not adrenaline/dopamine) as first-line vasopressor, apply SCAI shock staging (A–E), manage within a multidisciplinary Shock Team, use micropuncture/ultrasound femoral access + distal perfusion surveillance if deploying Impella CP, and stage non-culprit RCA PCI once shock resolves.',
    examinationPearl:
      'AMI Cardiogenic Shock 4-Trial Board Synthesis: CULPRIT-SHOCK = Culprit-only immediate PCI (Class I)! IABP-SHOCK II = NO routine IABP (Class III)! ECLS-SHOCK = NO routine VA-ECMO (neutral + bleeding)! DanGer Shock (2024) = Microaxial Impella CP in NON-COMATOSE STEMI-CS cut 180-day mortality 58.5% -> 45.8% (NNT = 8)!',
    commonExaminationTrap:
      'Applying COMPLETE (stable non-shock STEMI complete revasc) to cardiogenic shock (where CULPRIT-SHOCK proves culprit-only immediate PCI wins!), or claiming VA-ECMO reduced mortality in ECLS-SHOCK.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-culprit-shock', 'study-iabp-shock-ii-2012', 'study-ecls-shock-2023', 'trial-danger-shock'],
    relatedModuleLinks: ['angiography', 'cases', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0398',
    batchId: 'phase-7a-batch-08',
    title: 'Acquired drug-induced Long QT and pause-dependent Torsades de Pointes — IV magnesium, potassium >4.5, overdrive pacing/isoproterenol, and avoiding amiodarone',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Proarrhythmia emergencies — acquired Long QT and Torsades de Pointes',
    learningObjective: 'Manage recurrent pause-dependent drug-induced Torsades de Pointes (sotalol, macrolides, haloperidol, hypokalaemia, bradycardia): withdraw offending QTc-prolonging drugs, give immediate IV magnesium sulphate 2 g even with normal serum Mg2+, replete K+ to 4.5–5.0 mmol/L, accelerate heart rate via temporary transvenous overdrive pacing or IV isoproterenol (in acquired TdP), and strictly avoid Class III/IA QTc-prolonging antiarrhythmics (amiodarone/procainamide/sotalol).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '71-year-old woman taking oral sotalol 120 mg twice daily for paroxysmal AF who received 3 days of intravenous clarithromycin for community-acquired pneumonia.',
    medicalHistory: 'Paroxysmal AF, mild CKD (eGFR 42 mL/min/1.73 m^2 — impairs renal sotalol clearance!), mild loop-diuretic hypokalaemia.',
    clinicalExamination: 'Between episodes: BP 118/70 mmHg, HR 48 bpm (sinus bradycardia with frequent PVC pauses), awake and anxious.',
    clinicalVignette:
      'A 71-year-old woman taking sotalol (with eGFR 42) and IV clarithromycin develops sinus bradycardia (48 bpm), a severely prolonged QTc of 585 ms, and recurrent self-terminating 10-second runs of polymorphic VT twisting around the isoelectric baseline (Torsades de Pointes), consistently initiated by a classic "short-long-short" PVC pause sequence. Serum K+ is 3.2 mmol/L and serum Mg2+ is NORMAL at 0.88 mmol/L (2.1 mg/dL). Under the 2022 ESC VA/SCD Guidelines, what is the immediate Class I pharmacological and rate-modulation strategy?',
    investigations: [
      { label: 'Telemetry & 12-Lead ECG', value: 'Sinus bradycardia 48 bpm, QTc 585 ms, recurrent pause-dependent ("short-long-short") Torsades de Pointes', abnormal: true },
      { label: 'Electrolytes', value: 'K+ 3.2 mmol/L (low); Mg2+ 0.88 mmol/L (NORMAL!)', abnormal: true },
    ],
    options: [
      'Administer an immediate intravenous amiodarone 300 mg bolus followed by continuous infusion to suppress the polymorphic VT',
      'Withhold intravenous magnesium sulphate because her serum Mg2+ level is normal at 0.88 mmol/L, and administer IV procainamide instead',
      'STOP ALL OFFENDING QTc-PROLONGING DRUGS (sotalol + clarithromycin!), administer IMMEDIATE INTRAVENOUS MAGNESIUM SULPHATE 2 g bolus (CLASS I, Level C — EVEN WHEN SERUM Mg2+ IS COMPLETELY NORMAL, because Mg2+ directly blocks L-type Ca2+ early afterdepolarisations!), aggressively replete serum POTASSIUM to 4.5–5.0 mmol/L, and ABOLISH BRADYCARDIA/PAUSES via IV ISOPROTERENOL (if no congenital LQTS/ischaemia) OR TEMPORARY OVERDRIVE PACING (90–110 bpm — Class I for refractory pause-dependent acquired TdP!) — strictly AVOIDING amiodarone/procainamide!',
      'Administer intravenous esmolol infusion to lower her sinus rate from 48 bpm to 38 bpm',
      'Perform immediate urgent left-sided coronary angiography as the sole intervention before giving magnesium or stopping sotalol',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'ACQUIRED DRUG-INDUCED TORSADES DE POINTES (TdP — classic culprits: Class III sotalol/dofetilide/ibutilide [sotalol accumulates dangerously in CKD!], Class IA quinidine/procainamide, macrolides [clarithromycin/erythromycin], fluoroquinolones, haloperidol, methadone, ondansetron; amplified by FEMALE SEX, BRADYCARDIA, HYPOKALAEMIA, HYPOMAGNESAEMIA, and CKD!) is driven by PAUSE-DEPENDENT ("short-long-short") EARLY AFTERDEPOLARISATIONS (EADs) mediated by inward L-type calcium window current during prolonged action potentials! Memorise the 5-step Class I emergency protocol (2022 ESC VA/SCD Guidelines): (1) Immediate unsynchronised defibrillation if sustained/haemodynamically unstable; (2) STOP ALL QTc-PROLONGING DRUGS (sotalol, clarithromycin); (3) IMMEDIATE INTRAVENOUS MAGNESIUM SULPHATE 2 g IV over 1–2 min (may repeat) — CLASS I EVEN WHEN SERUM MAGNESIUM IS COMPLETELY NORMAL! (Mg2+ stabilises myocardial membrane and suppresses L-type Ca2+ EADs WITHOUT shortening the QTc itself!); (4) Aggressively replete POTASSIUM to HIGH-NORMAL (4.5–5.0 mmol/L — directly activates I_Kr potassium channels and shortens QTc!); (5) ACCELERATE HEART RATE to eliminate pauses (reduces QTc & stops short-long-short triggers!) using TEMPORARY TRANSVENOUS OVERDRIVE PACING (90–110 bpm, Class I!) or IV ISOPROTERENOL (Class I/IIa in acquired TdP without congenital LQTS or acute ischaemia!). NEVER give amiodarone or procainamide (further prolong QTc!), and NEVER give beta-blockers (worsen bradycardia and pauses in acquired TdP — contrast with congenital LQTS where beta-blockers ARE first-line!)!',
    incorrectOptionExplanations: {
      '0': 'Amiodarone blocks I_Kr potassium channels, prolongs QTc even further, AND slows heart rate — worsening acquired pause-dependent Torsades de Pointes!',
      '1': 'IV magnesium sulphate 2 g is CLASS I FIRST-LINE EVEN WITH NORMAL SERUM Mg2+ (and procainamide is a Class IA drug that markedly PROLONGS QTc and worsens TdP!).',
      '3': 'Lowering HR from 48 -> 38 bpm with esmolol dramatically lengthens repolarisation and triggers incessant lethal TdP in acquired pause-dependent Long QT!',
      '4': 'The immediate cause is classic drug/CKD/hypokalaemia/bradycardia-induced QTc 585 ms TdP; delaying IV magnesium, K+ repletion, and rate acceleration risks immediate VF arrest.',
    },
    pathophysiology:
      'Renal sotalol accumulation + clarithromycin I_Kr blockade + hypokalaemia + bradycardia prolong phase 2/3 action potential duration, triggering L-type Ca2+-channel-mediated early afterdepolarisations (EADs) after pauses; IV Mg2+ blocks EADs and faster heart rates shorten repolarisation.',
    clinicalReasoning:
      'Acquired pause-dependent TdP (QTc 585 ms, HR 48, sotalol+clarithromycin, K+ 3.2): (1) Stop drugs; (2) IV MgSO4 2 g EVEN IF Mg2+ NORMAL (Class I!); (3) Replete K+ -> 4.5–5.0; (4) Accelerate HR -> Overdrive pacing (90–110 bpm) or IV Isoproterenol! NEVER give amiodarone, procainamide, or beta-blockers!',
    clinicalManagementImplications:
      'Switch away from renally cleared sotalol in CKD (eGFR 42), document drug-induced LQTS prominently in the medical record (CredibleMeds.org), and monitor QTc continuously until <480–500 ms.',
    examinationPearl:
      'Acquired Pause-Dependent Torsades de Pointes (2022 ESC): (1) Stop culprits (sotalol in CKD + macrolide!); (2) IV MAGNESIUM 2 g EVEN IF SERUM Mg2+ IS NORMAL! (3) K+ -> 4.5–5.0 mmol/L; (4) OVERDRIVE PACING (90–110 bpm) or IV ISOPROTERENOL! NEVER give amiodarone, procainamide, or beta-blockers!',
    commonExaminationTrap:
      'Withholding IV magnesium because serum Mg2+ is normal (0.88 mmol/L), or reflexively giving IV amiodarone for polymorphic VT with QTc 585 ms.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0399',
    batchId: 'phase-7a-batch-08',
    title: 'Invasive haemodynamic differentiation of constrictive pericarditis versus restrictive cardiomyopathy — ventricular interdependence and systolic area index',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive haemodynamics — constriction vs restriction catheterisation criteria',
    learningObjective: 'Differentiate constrictive pericarditis from restrictive cardiomyopathy during simultaneous LV/RV catheterisation using respiratory ventricular interdependence (DISCORDANT inspiratory rise in RV systolic pressure with simultaneous fall in LV systolic pressure -> Systolic Area Index >1.1, Talreja 2008), alongside classical static criteria (LVEDP - RVEDP <=5 mmHg, RVEDP/RVSP >1/3, PA systolic pressure <50 mmHg), recognising that the "dip-and-plateau" sign occurs in BOTH.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '63-year-old man with prior mediastinal mantle radiation for Hodgkin lymphoma 18 years ago presenting with refractory ascites, peripheral oedema, and Kussmaul sign.',
    medicalHistory: 'Hodgkin lymphoma treated with chest radiotherapy 18 years ago; preserved LVEF 60%, normal coronary arteries; equivocal pericardial thickening (3.5 mm) on CT.',
    clinicalExamination: 'BP 112/70 mmHg, HR 78 bpm, markedly elevated JVP rising on inspiration (Kussmaul sign) with rapid steep x and y descents ("W/M" waveform), prominent ascites, hepatomegaly.',
    clinicalVignette:
      'A 63-year-old man with prior chest radiotherapy undergoes simultaneous high-fidelity left and right ventricular cardiac catheterisation to distinguish constrictive pericarditis from radiation-induced restrictive cardiomyopathy. Both LV and RV diastolic traces show a prominent early diastolic "dip-and-plateau" (square-root sign), LVEDP is 22 mmHg, RVEDP is 20 mmHg (LVEDP - RVEDP = 2 mmHg), RV systolic pressure is 42 mmHg (RVEDP/RVSP = 0.48 >0.33), and PA systolic pressure is 42 mmHg (<50 mmHg). During deep inspiration, peak RV systolic pressure RISES while peak LV systolic pressure SIMULTANEOUSLY FALLS (complete respiratory DISCORDANCE!), yielding an inspiratory-to-expiratory RV/LV Systolic Area Index (SAI) of 1.32 (>1.1). What is the definitive haemodynamic diagnosis?',
    investigations: [
      { label: 'Static Pressures', value: 'Dip-and-plateau in both ventricles; LVEDP 22 vs RVEDP 20 mmHg (diff <=5 mmHg); RVSP 42 mmHg (RVEDP/RVSP = 0.48 >1/3)', abnormal: true },
      { label: 'Dynamic Respiratory Interdependence', value: 'DISCORDANT inspiratory RV rise + LV fall; Systolic Area Index (SAI) = 1.32 (>1.1 — 97% sensitivity, 100% predictive accuracy!)', abnormal: true },
    ],
    options: [
      'Restrictive cardiomyopathy, because the dip-and-plateau (square-root) sign is pathognomonic exclusively for myocardial restriction',
      'Restrictive cardiomyopathy, because respiratory ventricular discordance (SAI >1.1) proves primary stiff myocardium rather than pericardial constriction',
      'Cardiac tamponade, because Kussmaul sign and prominent rapid y descent are hallmarks of acute tamponade',
      'CONSTRICTIVE PERICARDITIS — definitively confirmed by dynamic RESPIRATORY VENTRICULAR INTERDEPENDENCE (inspiratory DISCORDANCE of RV and LV systolic pressures with SYSTOLIC AREA INDEX [SAI] >1.1 — the single most sensitive [97%] and specific [100%] invasive haemodynamic discriminator per Talreja et al., JACC 2008!), corroborated by static equalisation of LVEDP & RVEDP (<=5 mmHg), RVEDP/RVSP >1/3, and PASP <50 mmHg — noting that the "dip-and-plateau" sign occurs in BOTH constriction and restriction and CANNOT separate them alone!',
      'Group 1 idiopathic pulmonary arterial hypertension with secondary tricuspid regurgitation',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Differentiating CONSTRICTIVE PERICARDITIS (potentially curable with pericardiectomy or anti-inflammatories if transient!) from RESTRICTIVE CARDIOMYOPATHY (infiltrative/radiation myocardial disease!) is one of the highest-yield haemodynamic board classics! First, NEVER rely on the "dip-and-plateau" (square-root sign) alone — it occurs in BOTH constriction and restriction! Second, compare STATIC vs DYNAMIC CATHETERISATION CRITERIA: (1) Traditional STATIC clues favouring constriction (specificity ~70–80%): Equalisation of diastolic pressures (LVEDP - RVEDP <=5 mmHg; in restriction LVEDP usually exceeds RVEDP by >5 mmHg!), RVEDP/RVSP >1/3 (0.48 here), PA systolic pressure <50 mmHg (restriction often has PASP >50 mmHg!). (2) THE GOLD-STANDARD DYNAMIC CRITERION (Talreja et al., JACC 2008 — 97% sensitivity, 100% specificity!!): RESPIRATORY VENTRICULAR INTERDEPENDENCE! Inside a rigid constrictive pericardial shell, total cardiac volume is FIXED and negative intrathoracic pressure during inspiration is NOT transmitted to the LV (dissociation of intrathoracic and intracardiac pressures!) -> so during INSPIRATION, pulmonary capillary wedge pressure falls while LV diastolic pressure does NOT -> reducing LV filling -> septal shift to the left -> RV fills MORE while LV fills LESS -> RV SYSTOLIC PRESSURE RISES WHILE LV SYSTOLIC PRESSURE SIMULTANEOUSLY FALLS ("DISCORDANCE" -> SYSTOLIC AREA INDEX [SAI = (RV_area/LV_area)_insp / (RV_area/LV_area)_exp] >1.1!!). Conversely, in RESTRICTIVE CARDIOMYOPATHY, intrathoracic pressure transmits equally to both ventricles without a rigid shell -> RV and LV systolic pressures rise and fall TOGETHER ("CONCORDANCE", SAI <=1.1)!',
    incorrectOptionExplanations: {
      '0': 'The dip-and-plateau (square-root) sign occurs in BOTH constrictive pericarditis AND restrictive cardiomyopathy — it is completely non-specific between the two!',
      '1': 'Respiratory DISCORDANCE (SAI >1.1) is the gold-standard hallmark of CONSTRICTIVE PERICARDITIS; restrictive cardiomyopathy shows respiratory CONCORDANCE (LV and RV pressures move together)!',
      '2': 'Cardiac tamponade classically has an ABSENT/blunted y descent and typically NO Kussmaul sign — Kussmaul sign and a steep prominent y descent ("W/M" JVP) are classic for CONSTRICTIVE PERICARDITIS!',
      '4': 'PA systolic pressure is only 42 mmHg with LVEDP 22 mmHg (equalised to RVEDP 20 mmHg) and SAI 1.32 — classic constrictive pericarditis, not pre-capillary PAH.',
    },
    pathophysiology:
      'A rigid fibrotic pericardium isolates cardiac chambers from inspiratory drops in intrathoracic pressure and fixes total biventricular volume, forcing exaggerated reciprocal inspiratory RV augmentation at the direct expense of LV filling (ventricular interdependence -> discordant RV/LV systolic pressures, SAI >1.1).',
    clinicalReasoning:
      'Constriction vs Restriction cath matrix: Dip-and-plateau = BOTH! Constriction = DISCORDANT inspiratory RV rise / LV fall (SAI >1.1 — Talreja 2008 gold standard!) + LVEDP-RVEDP <=5 mmHg + RVEDP/RVSP >1/3 + PASP <50 mmHg. Restriction = CONCORDANT RV/LV pressures (SAI <=1.1) + LVEDP > RVEDP by >5 mmHg + PASP >50 mmHg!',
    clinicalManagementImplications:
      'Perform cardiac MRI with T2-STIR/LGE (to check for active reversible pericardial inflammation responsive to NSAIDs/colchicine/steroids in transient constriction vs chronic calcific radiation constriction requiring surgical pericardiectomy).',
    examinationPearl:
      'Constriction vs Restriction Cath Gold Standard (Talreja 2008): Dip-and-plateau occurs in BOTH! CONSTRICTION = Inspiratory DISCORDANCE (RV pressure UP, LV pressure DOWN -> Systolic Area Index >1.1, 97% sens / 100% spec!) + LVEDP-RVEDP <=5 + RVEDP/RVSP >1/3 + PASP <50! RESTRICTION = CONCORDANCE (move together)!',
    commonExaminationTrap:
      'Using the dip-and-plateau sign alone to diagnose constriction, or reversing discordance (constriction) vs concordance (restriction).',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-talreja-2008-constriction-sai'],
    relatedModuleLinks: ['haemodynamics', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0400',
    batchId: 'phase-7a-batch-08',
    title: 'Invasive exercise right heart catheterisation for occult HFpEF — peak exercise PAWP >=25 mmHg and delta PAWP / delta CO slope >2.0 mmHg/L/min',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Exercise haemodynamics — invasive diagnosis of occult HFpEF',
    learningObjective: 'Interpret invasive supine exercise right heart catheterisation to diagnose occult heart failure with preserved ejection fraction (HFpEF) when resting PAWP is normal (<=15 mmHg): diagnostic thresholds are peak supine exercise PAWP >=25 mmHg (Borlaug et al. 2010) and/or an abnormal flow-adjusted delta PAWP / delta CO slope >2.0 mmHg/L/min (ERS 2017 / HFA-ESC HFpEF Consensus / 2022 ESC/ERS PH Guidelines).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old woman with obesity (BMI 34 kg/m^2), hypertension, and unexplained severe exertional dyspnoea despite normal resting NT-proBNP and inconclusive resting echocardiography.',
    medicalHistory: 'Hypertension, BMI 34 kg/m^2; LVEF 62%, normal coronary CT angiogram, normal pulmonary function tests and HRCT chest; resting NT-proBNP 92 pg/mL (blunted by obesity); intermediate HFA-PEFF score (3 points).',
    clinicalExamination: 'BP 134/78 mmHg, HR 70 bpm, clear lungs, no peripheral oedema at rest.',
    clinicalVignette:
      'A 64-year-old woman with unexplained exertional dyspnoea, preserved LVEF 62%, and inconclusive non-invasive testing undergoes invasive supine bicycle EXERCISE RIGHT HEART CATHETERISATION (the diagnostic gold standard for occult HFpEF!). At rest, her haemodynamics appear completely normal: PAWP = 11 mmHg (<=15 mmHg), mPAP = 18 mmHg, and Fick cardiac output = 5.0 L/min. At just 40 Watts of supine leg ergometry (reproducing her exact clinical dyspnoea!), her PAWP skyrockets to 31 mmHg, mPAP rises to 44 mmHg, and Fick cardiac output rises only modestly to 8.5 L/min (delta PAWP = +20 mmHg, delta CO = +3.5 L/min -> delta PAWP / delta CO slope = 5.7 mmHg/L/min; delta mPAP / delta CO slope = 7.4 mmHg/L/min). Based on Borlaug et al. (2010), the ERS Exercise Haemodynamics Statement, and the 2022 ESC/ERS PH Guidelines, what is the definitive diagnosis?',
    investigations: [
      { label: 'Resting Supine RHC', value: 'Normal at rest: PAWP 11 mmHg (<=15), mPAP 18 mmHg (<=20), CO 5.0 L/min', abnormal: false },
      { label: 'Peak Supine Exercise RHC (40 W)', value: 'PAWP surged 11 -> 31 mmHg (>=25 mmHg!); mPAP 18 -> 44 mmHg; CO 5.0 -> 8.5 L/min -> delta PAWP/delta CO slope = 5.7 mmHg/L/min (>2.0!)', abnormal: true },
    ],
    options: [
      'Normal physiological exercise response excluding heart failure because resting PAWP was 11 mmHg (<=15 mmHg)',
      'Exercise-induced pre-capillary Group 1 pulmonary arterial hypertension because mPAP rose to 44 mmHg',
      'Chronic thromboembolic pulmonary disease requiring immediate balloon pulmonary angioplasty',
      'Non-cardiac physical deconditioning alone because cardiac output rose from 5.0 to 8.5 L/min',
      'DEFINITIVE OCCULT HEART FAILURE WITH PRESERVED EJECTION FRACTION (HFpEF — with post-capillary exercise pulmonary hypertension!), PROVEN BY GOLD-STANDARD INVASIVE EXERCISE RHC: resting PAWP <=15 mmHg does NOT exclude early HFpEF (Borlaug et al., Circulation 2010!), whereas supine peak exercise PAWP >=25 mmHg (31 mmHg here!) AND a steep flow-adjusted delta PAWP / delta CO slope >2.0 mmHg/L/min (5.7 here! alongside delta mPAP / delta CO >3.0 mmHg/L/min) definitively establish elevated left-sided filling pressures on exertion — guiding initiation of Class I SGLT2 inhibitor + GLP-1/GIP RA weight-loss therapy (STEP-HFpEF/SUMMIT) + MRA/diuretics!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Many patients with early or obesity-related HFpEF have COMPLETELY NORMAL resting filling pressures (resting PAWP <=15 mmHg) and normal/low resting NT-proBNP — becoming symptomatic ONLY during exertion when the stiff left ventricle fails to relax/accommodate rising venous return! In the landmark study by Borlaug et al. (Circulation 2010), >50% of early HFpEF patients had normal resting PAWP <=15 mmHg yet developed explosive left atrial hypertension during low-level supine bicycle exercise! Gold-standard INVASIVE EXERCISE RIGHT HEART CATHETERISATION cut-offs (HFA-ESC HFpEF Consensus, ERS Exercise Haemodynamics Statement, and 2022 ESC/ERS PH Guidelines): (1) RESTING HFpEF: Resting PAWP >=15 mmHg (or LVEDP >=16 mmHg); (2) OCCULT EXERCISE HFpEF: Peak supine exercise PAWP >=25 mmHg (31 mmHg here!) — AND because PAWP rises slightly with very high athletic cardiac outputs, the modern flow-indexed gold standard is an abnormal DELTA PAWP / DELTA CO SLOPE >2.0 mmHg/L/min (here [31 - 11] / [8.5 - 5.0] = 20 / 3.5 = 5.7 mmHg/L/min!!); (3) EXERCISE PULMONARY HYPERTENSION (newly reintroduced in 2022 ESC/ERS PH Guidelines!): Defined by a DELTA mPAP / DELTA CO SLOPE >3.0 mmHg/L/min (here [44 - 18] / 3.5 = 7.4 mmHg/L/min!), differentiated into post-capillary exercise PH (HFpEF) by the accompanying delta PAWP / delta CO slope >2.0 mmHg/L/min (whereas pre-capillary exercise PH has delta mPAP/delta CO >3.0 with normal delta PAWP/delta CO <=2.0)!',
    incorrectOptionExplanations: {
      '0': 'Over half of early/obesity HFpEF patients have normal resting PAWP <=15 mmHg (Borlaug 2010); a surge to PAWP 31 mmHg at 40 W with slope 5.7 mmHg/L/min is profoundly pathological!',
      '1': 'Pre-capillary exercise PH requires delta mPAP/delta CO >3.0 WITH a NORMAL delta PAWP/delta CO <=2.0 mmHg/L/min; here PAWP surged to 31 mmHg (slope 5.7!), proving POST-CAPILLARY left-heart HFpEF!',
      '2': 'CTEPD/CTEPH is pre-capillary with normal exercise PAWP (<=20 mmHg, delta PAWP/delta CO <=2.0), NOT a 31 mmHg PAWP surge.',
      '3': 'Pure deconditioning exhibits normal low exercise PAWP (<20–25 mmHg) and normal delta PAWP/delta CO slope <=2.0 mmHg/L/min.',
    },
    pathophysiology:
      'Impaired active LV relaxation, myocardial stiffness, chronotropic incompetence, and pericardial restraint (amplified in obesity) prevent LV diastolic filling augmentation during exercise, forcing LA/PAWP pressure above 25 mmHg and passively backing up into the pulmonary circulation.',
    clinicalReasoning:
      'Normal resting PAWP (<=15 mmHg) + unexplained dyspnoea + LVEF >=50% -> Invasive Exercise RHC gold standard: Peak supine exercise PAWP >=25 mmHg AND/OR delta PAWP / delta CO slope >2.0 mmHg/L/min = DEFINITIVE OCCULT HFpEF! (Bonus: Exercise PH = delta mPAP / delta CO >3.0 mmHg/L/min!)',
    clinicalManagementImplications:
      'Initiate Class I SGLT2 inhibitor (empagliflozin/dapagliflozin), consider GLP-1/GIP RA (semaglutide STEP-HFpEF / tirzepatide SUMMIT for obesity-related HFpEF!) and finerenone (FINEARTS-HF), structured exercise training, and careful loop diuretic titration.',
    examinationPearl:
      'Gold-standard Invasive Exercise RHC thresholds (Borlaug 2010 / 2022 ESC/ERS PH): Occult HFpEF = Supine peak exercise PAWP >=25 mmHg AND/OR delta PAWP / delta CO slope >2.0 mmHg/L/min! Exercise PH = delta mPAP / delta CO slope >3.0 mmHg/L/min (post-capillary if delta PAWP/delta CO >2.0)!',
    commonExaminationTrap:
      'Ruling out HFpEF because resting PAWP is 11 mmHg and resting NT-proBNP is 92 pg/mL in an obese patient, or calling an mPAP of 44 mmHg with PAWP 31 mmHg "pre-capillary PAH".',
    guidelineIds: [
      { id: 'ers-2017-exercise-haemodynamics', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-borlaug-2010-exercise-hfpef', 'trial-step-hfpef', 'trial-summit'],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'trials'],
  }),
];
