/**
 * Phase 7A General Cardiology Question Bank — Batch 17B (GC-0814 to GC-0825)
 * Categories: Electrophysiology and cardiac devices (2), Valvular heart disease (3),
 * Echocardiography principles (3), Advanced cardiac imaging (1), Interventional cardiology (3).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_17B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0814',
    batchId: 'phase-7a-batch-17',
    title: 'Pacemaker-mediated tachycardia (PMT / endless-loop tachycardia) — mechanism, magnet termination, and PVARP extension programming',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Dual-chamber pacemaker troubleshooting and timing cycles',
    learningObjective: 'Recognize pacemaker-mediated tachycardia (PMT: regular ventricular-paced tachycardia at the upper tracking rate triggered by a PVC with intact retrograde VA conduction), terminate acutely with magnet application (asynchronous DOO mode breaking atrial sensing), and prevent recurrence permanently by lengthening the Post-Ventricular Atrial Refractory Period (PVARP).',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '74-year-old man with a dual-chamber DDD pacemaker implanted for complete AV block presenting with abrupt-onset palpitations at an exact regular rate of 130 bpm (matching his programmed upper tracking rate).',
    medicalHistory: 'Programmed DDD 60–130 bpm, PVARP 250 ms; telemetry shows tachycardia initiated immediately after a single premature ventricular contraction (PVC).',
    clinicalExamination: 'BP 114/72 mmHg, HR 130 bpm regular, mild dyspnoea.',
    clinicalVignette:
      'A 74-year-old man with a DDD pacemaker (programmed 60–130 bpm, PVARP 250 ms) presents with abrupt palpitations at a steady rate of 130 bpm (his upper tracking rate). Telemetry shows the tachycardia starts immediately after a single PVC, with every paced ventricular beat followed by a retrograde P wave outside the PVARP that triggers the next paced ventricular beat. Applying a clinical magnet over the generator immediately terminates the rhythm. What is the diagnosis and definitive programming fix?',
    investigations: [
      { label: 'Device Telemetry', value: 'PVC -> retrograde P wave (VA time 280 ms > PVARP 250 ms) -> endless-loop V-paced tachycardia at UTR 130 bpm; terminates with magnet', abnormal: true },
    ],
    options: [
      'Pacemaker-mediated tachycardia (PMT / endless-loop tachycardia) — prevented definitively by LENGTHENING the Post-Ventricular Atrial Refractory Period (PVARP, e.g. to >300–320 ms, or enabling automatic PVC-triggered PVARP extension) so retrograde P waves fall inside PVARP and are NOT tracked!',
      'Atrial flutter with 2:1 tracking — prevented by shortening PVARP to 150 ms and raising the upper tracking rate to 170 bpm',
      'Lead dislodgement with ventricular undersensing — treated by immediate surgical lead extraction',
      'Pacemaker syndrome — treated by reprogramming from DDD mode to single-chamber VVI mode',
      'Runaway pacemaker battery failure — treated by emergency generator explantation without programming',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'PACEMAKER-MEDIATED TACHYCARDIA (PMT, or endless-loop tachycardia) is an artificial macro-reentrant circuit in DDD/VDD pacemakers where:\n- Antegrade limb = the pacemaker itself (atrial sensing -> AV delay -> ventricular pacing).\n- Retrograde limb = native retrograde VA conduction (typically initiated by a PVC, loss of atrial capture, or long AV delay).\nIf the retrograde P wave arrives AFTER the Post-Ventricular Atrial Refractory Period (PVARP; here VA time 280 ms > PVARP 250 ms), the atrial channel senses it and triggers another ventricular paced beat -> endless loop locked at the Upper Tracking Rate (130 bpm)!\n- ACUTE TERMINATION: Place a MAGNET over the generator -> forces asynchronous DOO mode (disables atrial sensing -> breaks the antegrade limb instantaneously!).\n- PERMANENT PROGRAMMING FIX: LENGTHEN PVARP beyond the measured retrograde VA conduction time (e.g., to 325–350 ms) and/or activate automatic PVC-response PVARP extension (which automatically extends PVARP after every sensed PVC so the retrograde P wave is ignored)!',
    incorrectOptionExplanations: {
      '1': 'Shortening PVARP to 150 ms would WORSEN PMT by unmasking even faster retrograde VA conduction!',
      '2': 'Both atrial sensing and ventricular pacing are working normally (indeed, tracking the retrograde P wave proves intact sensing/capture); this is a timing-cycle loop, not lead dislodgement.',
      '3': 'Reprogramming to VVI causes pacemaker syndrome (AV dyssynchrony) rather than curing it; simply extending PVARP preserves physiologic DDD pacing.',
      '4': 'True runaway pacemaker is obsolete in modern pulse generators and does not initiate via a PVC with retrograde P waves.',
    },
    pathophysiology:
      'Intact retrograde His-Purkinje/AV-nodal conduction after a PVC depolarizes the atrium outside PVARP, creating a self-sustaining electronic-anatomical circus movement capped at the upper tracking rate.',
    clinicalReasoning:
      'DDD pacemaker + PVC trigger + V-paced tachycardia at exact UTR (130 bpm) + magnet terminates -> PMT (Endless-Loop Tachycardia) -> Fix = EXTEND PVARP (above VA time) + enable PVC-PVARP extension!',
    clinicalManagementImplications:
      'Remember: lengthening PVARP increases Total Atrial Refractory Period (TARP = AV delay + PVARP), which lowers the 2:1 block point (60,000 / TARP), so avoid making PVARP excessively long in active younger patients (use automated PVC-triggered PVARP extension instead!).',
    examinationPearl:
      'Pacemaker-Mediated Tachycardia (PMT): Triggered by PVC + retrograde P wave outside PVARP -> V-paced at Upper Tracking Rate! Acute break = MAGNET (DOO mode)! Permanent fix = EXTEND PVARP (>VA time) / enable PVC-PVARP extension!',
    commonExaminationTrap:
      'Shortening PVARP (which worsens PMT) or mistaking PMT for atrial flutter/lead malfunction.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0815',
    batchId: 'phase-7a-batch-17',
    title: 'Subcutaneous ICD (S-ICD) limitations — no bradycardia pacing, no ATP for monomorphic VT, and no CRT (Class III contraindications)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Subcutaneous ICD vs transvenous ICD patient selection',
    learningObjective: 'Apply 2022 ESC VA/SCD Guidelines for subcutaneous ICD (S-ICD) selection: Class IIa alternative to transvenous ICD when vascular access is difficult, young/high infection risk, AND pacing therapy for bradycardia, CRT, or anti-tachycardia pacing (ATP) for recurrent monomorphic VT is NOT anticipated (PRAETORIAN trial).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '64-year-old man with prior anterior MI (LVEF 28%, LBBB with QRS 162 ms, NYHA III) and two recent episodes of haemodynamically tolerated monomorphic VT terminated cleanly by overdrive pacing.',
    medicalHistory: 'No dialysis or endocarditis; patent bilateral subclavian veins; on optimal quadruple HFrEF GDMT.',
    clinicalExamination: 'BP 116/70 mmHg, HR 54 bpm (baseline sinus bradycardia with first-degree AV block).',
    clinicalVignette:
      'A 64-year-old man with ischaemic cardiomyopathy (LVEF 28%, NYHA class III, true LBBB with QRS duration 162 ms) and two documented episodes of monomorphic ventricular tachycardia (plus resting sinus bradycardia at 54 bpm) is referred for defibrillator implantation. He asks whether a purely subcutaneous ICD (S-ICD) would be better for him than a transvenous system to avoid intravascular leads. Under the 2022 ESC VA/SCD Guidelines, which response is MOST accurate?',
    investigations: [
      { label: 'Device Requirements', value: 'LVEF 28% + LBBB 162 ms (Class I CRT-D indication!) + recurrent monomorphic VT (benefits from ATP) + bradycardia', abnormal: true },
    ],
    options: [
      'A standalone S-ICD is Class I preferred because it delivers biventricular CRT pacing non-invasively through the sternum',
      'A standalone S-ICD delivers painless anti-tachycardia pacing (ATP) more effectively than transvenous ICDs',
      'A standalone S-ICD is indicated for ALL ischaemic cardiomyopathy patients regardless of QRS duration or bradycardia',
      'A standalone S-ICD is NOT appropriate here because it CANNOT provide cardiac resynchronisation therapy (CRT — which is Class I indicated for his LBBB 162 ms & LVEF 28%), CANNOT deliver bradycardia pacing (only brief post-shock backup), and CANNOT deliver painless anti-tachycardia pacing (ATP) for recurrent monomorphic VT — he requires a transvenous CRT-D!',
      'Neither an S-ICD nor a transvenous device is indicated because monomorphic VT never recurs on beta-blockers',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under the 2022 ESC VA/SCD Guidelines (and PRAETORIAN trial), a standalone SUBCUTANEOUS ICD (S-ICD) is a Class IIa, Level B alternative to a transvenous ICD (avoiding lead fracture, tricuspid regurgitation, and systemic bloodstream endocarditis — ideal in young channelopathy/HCM patients, haemodialysis, prior device infection, or occluded central veins) **ONLY WHEN**:\n1. NO bradycardia pacing is required,\n2. NO cardiac resynchronisation therapy (CRT) is required, AND\n3. NO anti-tachycardia pacing (ATP) for recurrent monomorphic VT is anticipated!\nThis patient fails ALL THREE exclusions: he has a Class I, Level A indication for CRT-D (LVEF 28%, NYHA III, LBBB 162 ms), recurrent monomorphic VT that responds to painless ATP, AND resting bradycardia -> Transvenous CRT-D is mandatory!',
    incorrectOptionExplanations: {
      '0': 'S-ICDs sit entirely extrathoracically (no intracardiac leads) and CANNOT provide CRT pacing.',
      '1': 'Standalone S-ICDs CANNOT deliver anti-tachycardia pacing (ATP) — every monomorphic VT episode would require a painful 80 J high-voltage shock (unless paired with a communicating leadless pacemaker in investigational/modular systems).',
      '2': 'S-ICD is strictly inappropriate whenever pacing, CRT, or ATP is needed.',
      '4': 'Sustained monomorphic VT with LVEF 28% is a Class I secondary-prevention ICD indication (plus Class I CRT for LBBB ≥150 ms).',
    },
    pathophysiology:
      'Extrathoracic parasternal shocking coils protect against endovascular infection and lead mechanical fatigue at the cost of inability to capture myocardium reliably at low energy for chronic pacing, CRT, or painless ATP.',
    clinicalReasoning:
      'Ischaemic CM LVEF 28% + LBBB 162 ms (needs CRT!) + recurrent MMVT (needs ATP!) + bradycardia -> Standalone S-ICD CANNOT do CRT, pacing, or ATP -> Implant Transvenous CRT-D!',
    clinicalManagementImplications:
      'Remember also: every S-ICD candidate must pass pre-implant surface ECG vector screening (to prevent T-wave oversensing and inappropriate shocks!).',
    examinationPearl:
      'Standalone S-ICD Exclusions ("No 3 Pacing Needs"): CANNOT deliver (1) Bradycardia pacing, (2) CRT, or (3) Painless ATP for monomorphic VT! Ideal for young/channelopathy/dialysis/prior-infection patients who ONLY need VF/fast-VT defibrillation (Class IIa — PRAETORIAN)!',
    commonExaminationTrap:
      'Selecting an S-ICD for a patient with LBBB ≥150 ms (who needs CRT-D) or recurrent monomorphic VT (who benefits from painless ATP).',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0816',
    batchId: 'phase-7a-batch-17',
    title: 'Severe primary (degenerative) mitral regurgitation — asymptomatic surgical triggers (LVEF ≤60%, LVESD ≥40 mm, new AF, sPAP >50 mmHg) and valve repair preference',
    category: 'Valvular heart disease',
    subcategory: 'Primary mitral regurgitation surgical timing',
    learningObjective: 'Apply the 2025 ESC/EACTS & 2020 ACC/AHA VHD Guidelines Class I surgical triggers in asymptomatic severe primary MR (LVEF ≤60% OR LVESD ≥40 mm — remember LV dysfunction starts EARLY at LVEF ≤60% due to low-impedance LA unloading!) and Class IIa triggers (new-onset AF, resting sPAP >50 mmHg, or marked LA dilatation ≥60 mL/m² when durable repair likelihood >95% at an expert centre).',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 70,
    patientDemographics: '61-year-old asymptomatic man with severe degenerative primary mitral regurgitation due to isolated P2 scallop flail leaflet, LVEF 58%, LVESD 42 mm, in sinus rhythm.',
    medicalHistory: 'Exercises briskly daily without dyspnoea; normal coronary arteries; low surgical risk (EuroSCORE II 0.9%).',
    clinicalExamination: 'BP 126/74 mmHg, HR 66 bpm, loud pansystolic apical murmur radiating to axilla, displaced apex beat.',
    clinicalVignette:
      'A 61-year-old completely asymptomatic man undergoes routine surveillance echocardiography for severe primary degenerative mitral regurgitation caused by an isolated P2 scallop flail leaflet. Over the past 12 months his LVEF has fallen from 68% to 58% and his LV end-systolic diameter (LVESD) has increased from 36 mm to 42 mm. He is in sinus rhythm with low surgical risk. Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, what is the MOST appropriate management?',
    investigations: [
      { label: 'Surveillance Echocardiogram', value: 'Severe primary MR (P2 flail, EROA 0.52 cm²), LVEF 58% (≤60%!), LVESD 42 mm (≥40 mm!)', abnormal: true },
    ],
    options: [
      'Continue watchful waiting until LVEF drops below 50% or NYHA class III symptoms develop',
      'Initiate sacubitril/valsartan and re-evaluate in 2 years because vasodilators cure flail leaflet primary MR',
      'Perform transcatheter edge-to-edge repair (M-TEER) as Class I first-line therapy in a low-risk surgical candidate with isolated P2 flail',
      'Proceed directly to mechanical mitral valve replacement rather than repair because durability is superior for P2 flail',
      'Refer for surgical MITRAL VALVE REPAIR now (Class I, Level B) — in severe primary MR, LVEF ≤60% OR LVESD ≥40 mm already represents overt LV systolic dysfunction requiring prompt surgery (repair strongly preferred over replacement for P2 flail!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Because severe mitral regurgitation unloads the left ventricle backward into a low-pressure left atrium, the apparent LVEF is artificially OVERESTIMATED! Consequently, by the time LVEF falls to ≤60% (here 58%!) or LVESD reaches ≥40 mm (here 42 mm!), irreversible subclinical myocardial damage has ALREADY begun!\nUnder BOTH the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines:\n- Asymptomatic severe primary MR with LVEF ≤60% OR LVESD ≥40 mm = CLASS I, LEVEL B indication for surgery!\n- Surgical MITRAL VALVE REPAIR is strongly preferred over replacement (Class I) whenever durable repair is expected — an isolated P2 scallop flail has >95% durable repair success with lower operative mortality, preserved subvalvular apparatus, and no anticoagulation!\n- M-TEER (MitraClip/PASCAL) in primary MR is reserved for symptomatic patients with HIGH/PROHIBITIVE surgical risk (Class IIb ESC / Class IIa ACC-AHA), NOT low-risk surgical candidates!',
    incorrectOptionExplanations: {
      '0': 'Waiting for LVEF <50% in primary MR is a classic lethal mistake — 50% is the threshold for AORTIC stenosis/regurgitation, whereas PRIMARY MR triggers surgery at LVEF ≤60% and LVESD ≥40 mm!',
      '1': 'Medical vasodilators do NOT delay surgical progression in normotensive organic flail-leaflet primary MR.',
      '2': 'M-TEER is NOT first-line for low-risk surgical candidates with P2 flail (surgical repair provides far more complete and durable elimination of MR).',
      '3': 'Surgical mitral valve repair has dramatically superior survival and lower thromboembolic/bleeding morbidity than mechanical replacement in degenerative P2 prolapse/flail.',
    },
    pathophysiology:
      'Low-impedance systolic ejection into the left atrium masks declining intrinsic myocardial contractility; waiting until LVEF <50% leads to severe postoperative LV dysfunction once the pop-off regurgitant pathway is closed.',
    clinicalReasoning:
      'Asymptomatic severe primary MR (P2 flail) + LVEF 58% (≤60%!) + LVESD 42 mm (≥40 mm!) -> Class I surgical trigger MET! Low risk + P2 flail -> Surgical Mitral Valve REPAIR (Class I)!',
    clinicalManagementImplications:
      'Compare the exact asymptomatic Class I/IIa LV cut-offs across valves: Primary MR = LVEF ≤60% or LVESD ≥40 mm | Severe AR = LVEF ≤50% (ESC) / ≤55% (ACC-AHA) or LVESD >50 mm (>25 mm/m²) | Severe AS = LVEF <50% (Class I) or <55% (Class IIa)!',
    examinationPearl:
      'Asymptomatic Severe Primary MR Class I Surgery Triggers: LVEF ≤60% OR LVESD ≥40 mm! (Class IIa: new AF, sPAP >50 mmHg, or LA ≥60 mL/m² with durable repair >95% at expert centre). Repair > Replacement for P2 flail; M-TEER only if high/prohibitive surgical risk!',
    commonExaminationTrap:
      'Using LVEF <50% (the AS/AR cut-off) instead of LVEF ≤60% for severe primary mitral regurgitation.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0817',
    batchId: 'phase-7a-batch-17',
    title: 'Ventricular secondary (functional) mitral regurgitation — COAPT vs MITRA-FR / RESHAPE-HF2 selection for M-TEER after optimal GDMT/CRT',
    category: 'Valvular heart disease',
    subcategory: 'Secondary mitral regurgitation and M-TEER selection',
    learningObjective: 'Distinguish COAPT-like "disproportionate" severe secondary MR (EROA ≥0.30–0.40 cm², non-massively dilated LV with LVEDD ≤70 mm, LVEF 20–50%, persistent NYHA II–IV symptoms despite maximally tolerated quadruple GDMT + CRT if indicated -> Class I/IIa M-TEER!) from MITRA-FR-like severe LV dilation/unoptimized GDMT where GDMT/CRT optimization must come FIRST.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '68-year-old man with non-ischaemic HFrEF (LVEF 32%, LVEDD 61 mm, QRS 104 ms) and severe ventricular secondary MR (EROA 0.42 cm², regurgitant volume 64 mL) remaining NYHA class III with two HF hospitalizations despite 6 months of maximally tolerated quadruple GDMT.',
    medicalHistory: 'Already on target-dose sacubitril/valsartan, carvedilol, spironolactone, empagliflozin, and torasemide; unobstructed coronary arteries; PA systolic pressure 48 mmHg; normal RV function.',
    clinicalExamination: 'BP 110/68 mmHg, HR 66 bpm, apical pansystolic murmur, euvolaemic.',
    clinicalVignette:
      'A 68-year-old man with non-ischaemic HFrEF (LVEF 32%, LVEDD 61 mm, narrow QRS 104 ms, unobstructed coronaries) has persistent NYHA class III dyspnoea and two heart failure hospitalizations in the past year despite 6 months of maximally tolerated quadruple GDMT (ARNI, beta-blocker, MRA, SGLT2i). Echocardiography confirms severe ventricular secondary mitral regurgitation (EROA 0.42 cm², regurgitant volume 64 mL), normal RV function, sPAP 48 mmHg, and favourable leaflet anatomy for grasping. What is the MOST appropriate next intervention?',
    investigations: [
      { label: 'Echocardiogram (on Max GDMT)', value: 'LVEF 32%, LVEDD 61 mm (≤70 mm), severe secondary MR (EROA 0.42 cm², RVol 64 mL), sPAP 48 mmHg', abnormal: true },
      { label: 'GDMT & Rhythm', value: 'Maximal quadruple GDMT × 6 mo; narrow QRS 104 ms (not CRT candidate); normal coronaries', abnormal: false },
    ],
    options: [
      'Isolated surgical mechanical mitral valve replacement as Class I first-line therapy for secondary MR',
      'Implant a CRT-D despite narrow QRS 104 ms to shrink the mitral annulus',
      'Refer for transcatheter mitral edge-to-edge repair (M-TEER — Class I/IIa in ESC 2025 & ACC/AHA 2020) because he meets COAPT criteria (persistent symptoms on maximal GDMT, LVEF 20–50%, LVEDD ≤70 mm, severe disproportionate secondary MR, sPAP <70 mmHg, no severe RV failure)',
      'Defer any mitral intervention because MITRA-FR proved M-TEER never improves survival or HF hospitalizations in any secondary MR patient',
      'Discontinue sacubitril/valsartan and switch to high-dose digoxin monotherapy',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In VENTRICULAR SECONDARY MITRAL REGURGITATION, the mandatory Step 1 is ALWAYS maximally tolerated quadruple GDMT (and CRT if QRS ≥130 ms / LBBB — which often reverses secondary MR!). Once maximal GDMT/CRT has been achieved and severe secondary MR persists with NYHA II–IV symptoms, evaluate COAPT / RESHAPE-HF2 suitability for M-TEER:\n- LVEF 20–50% (here 32%)\n- LV not end-stage dilated (LVESD ≤70 mm / LVEDD ≤70 mm; here 61 mm)\n- Severe MR (EROA ≥0.30–0.40 cm²; here 0.42 cm² — disproportionate to modest LV size!)\n- sPAP ≤70 mmHg and NO severe RV dysfunction or haemodynamic instability.\nIn COAPT (5-year follow-up confirmed!) and RESHAPE-HF2, M-TEER dramatically reduced HF hospitalizations and all-cause mortality — earning a Class I (2025 ESC/EACTS for COAPT-eligible ventricular SMR) / Class IIa (2020 ACC/AHA) recommendation! Conversely, isolated mitral valve surgery for secondary MR without CABG carries high risk and lacks survival benefit.',
    incorrectOptionExplanations: {
      '0': 'Isolated mitral valve surgery for secondary MR (without concomitant CABG) carries high mortality and no proven survival advantage over M-TEER or GDMT.',
      '1': 'CRT is Class III HARM in narrow QRS <130 ms (EchoCRT)!',
      '3': 'MITRA-FR enrolled patients with much more severely dilated LVs (LVEDVi 135 vs 101 mL/m²), smaller MR severity (EROA 0.31 vs 0.41 cm²), and less stable GDMT; COAPT and RESHAPE-HF2 definitively proved M-TEER benefit in properly selected patients!',
      '4': 'Stopping ARNI in HFrEF causes rapid clinical decompensation and worsens MR.',
    },
    pathophysiology:
      'Papillary muscle displacement tethers mitral leaflets apically; in COAPT-like disproportionate SMR, the regurgitant volume itself drives progressive pulmonary congestion and LV decompensation, so clipping the leaflets restores forward flow.',
    clinicalReasoning:
      'HFrEF LVEF 32% + LVEDD 61 mm + max quadruple GDMT × 6 mo + narrow QRS + EROA 0.42 cm² + NYHA III + sPAP 48 -> Textbook COAPT-eligible ventricular SMR -> M-TEER!',
    clinicalManagementImplications:
      'Always verify GDMT optimization (and CRT if indicated) BEFORE referring for M-TEER — referring an under-medicated patient who has never tried ARNI/SGLT2i/CRT is a frequent board exam trap!',
    examinationPearl:
      'Secondary MR Workflow: Step 1 = Maximize Quadruple GDMT + CRT (if indicated)! Step 2 = If persistent symptoms + COAPT criteria (LVEF 20–50%, LVESD ≤70 mm, severe SMR, sPAP ≤70 mmHg, no severe RV failure) -> M-TEER (COAPT / RESHAPE-HF2)! Isolated MV surgery (no CABG) is avoided!',
    commonExaminationTrap:
      'Citing MITRA-FR to reject a textbook COAPT-eligible patient, or referring for isolated surgical MVR instead of M-TEER.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0818',
    batchId: 'phase-7a-batch-17',
    title: 'Bioprosthetic valve thrombosis (HALT / RLM) — 4D cardiac CT diagnosis and first-line anticoagulation trial (VKA) before redo intervention',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic valve thrombosis and 4D cardiac CT',
    learningObjective: 'Recognize subclinical/clinical bioprosthetic valve thrombosis (rising mean gradient ≥10 mmHg from post-implant baseline, thickened immobile leaflets with Hypo-Attenuated Leaflet Thickening [HALT] and Reduced Leaflet Motion [RLM] on 4D ECG-gated cardiac CT), and treat first-line with oral anticoagulation (VKA — Class I) rather than immediate redo surgery/TAVI in haemodynamically stable patients.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '77-year-old woman who underwent TAVI 8 months ago (post-TAVI mean gradient 9 mmHg) now presenting with mild exertional dyspnoea and a new mean transprosthetic gradient of 34 mmHg.',
    medicalHistory: 'Taking aspirin 75 mg daily alone since TAVI; afebrile, negative blood cultures, normal CRP; haemodynamically stable (NYHA II).',
    clinicalExamination: 'BP 132/76 mmHg, HR 72 bpm, new louder ejection systolic murmur, no pulmonary oedema.',
    clinicalVignette:
      'A 77-year-old woman who underwent uncomplicated TAVI 8 months ago (post-procedure baseline mean gradient 9 mmHg) develops mild exertional dyspnoea (NYHA class II). She is afebrile with negative blood cultures. TTE shows her mean transprosthetic aortic gradient has jumped from 9 mmHg to 34 mmHg with reduced leaflet excursion. 4D ECG-gated cardiac CT reveals classic meniscal Hypo-Attenuated Leaflet Thickening (HALT) involving two bioprosthetic leaflets with >50% Reduced Leaflet Motion (RLM) and NO leaflet calcification. What is the MOST appropriate first-line management?',
    investigations: [
      { label: 'Echocardiography', value: 'Bioprosthetic AV mean gradient jumped 9 -> 34 mmHg at 8 months post-TAVI; negative blood cultures', abnormal: true },
      { label: '4D Cardiac CT', value: 'Hypo-Attenuated Leaflet Thickening (HALT) + >50% Reduced Leaflet Motion (RLM), zero calcification', abnormal: true },
    ],
    options: [
      'Emergency redo surgical aortic valve replacement because gradient >30 mmHg always signifies irreversible structural valve degeneration',
      'Perform urgent valve-in-valve TAVI inside the thrombosed prosthesis immediately',
      'Initiate therapeutic oral anticoagulation (VKA targeting INR 2.0–3.0, or DOAC/UFH bridge — Class I in 2025 ESC/EACTS & Class IIa in 2020 ACC/AHA VHD Guidelines) for 3–6 months with repeat echo/CT reassessment, because bioprosthetic leaflet thrombosis (HALT/RLM) resolves with gradient normalization in >80–90% of patients!',
      'Switch from aspirin to clopidogrel monotherapy and repeat TTE in 2 years',
      'Administer urgent systemic alteplase 100 mg IV in this stable NYHA II patient',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'An early (months to first 1–2 years) abrupt jump in bioprosthetic mean gradient (≥10 mmHg above baseline, here 9 -> 34 mmHg) with NO leaflet calcification and characteristic meniscal Hypo-Attenuated Leaflet Thickening (HALT) + Reduced Leaflet Motion (RLM) on 4D cardiac CT is BIOPROSTHETIC VALVE THROMBOSIS — NOT irreversible structural valve degeneration (which typically takes 7–15 years and shows calcified/torn leaflets)! In haemodynamically stable patients with clinical bioprosthetic thrombosis:\n- First-line treatment = THERAPEUTIC ORAL ANTICOAGULATION (VKA preferred — Class I, Level C in ESC/EACTS VHD Guidelines; DOAC considered alternative) for 3–6 months, which resolves leaflet thrombus and normalizes gradients in >80–90% of cases!\n- Redo valve-in-valve TAVI or surgery is reserved ONLY for anticoagulation failure or severe haemodynamic instability (and doing valve-in-valve directly onto fresh thrombus risks catastrophic cerebral thromboembolism!).',
    incorrectOptionExplanations: {
      '0': 'True structural valve degeneration rarely occurs at 8 months and displays leaflet calcification/tearing; HALT at 8 months is reversible leaflet thrombosis!',
      '1': 'Deploying a valve-in-valve TAVI onto fresh bioprosthetic thrombus risks massive embolic stroke and is unnecessary when VKA resolves thrombosis in >85% of cases.',
      '3': 'Antiplatelet therapy (aspirin/clopidogrel) fails to resolve established bioprosthetic fibrin-rich leaflet thrombosis.',
      '4': 'Systemic fibrinolysis carries major bleeding/stroke risk and is reserved for critically unstable/shock prosthetic thrombosis when surgery is unavailable — never first-line in stable NYHA II bioprosthetic HALT.',
    },
    pathophysiology:
      'Low-shear neo-sinus blood stasis behind TAVI/surgical bioprosthetic leaflets triggers fibrin-rich thrombus deposition (HALT), restricting leaflet opening (RLM) and mimicking prosthetic stenosis until dissolved by anticoagulation.',
    clinicalReasoning:
      '8 mo post-TAVI + gradient jump 9 -> 34 mmHg + afebrile + 4D-CT HALT/RLM without calcification -> Clinical Bioprosthetic Valve Thrombosis -> First-line Oral Anticoagulation (VKA) + repeat echo/CT!',
    clinicalManagementImplications:
      'Note the distinction: Routine prophylactic anticoagulation after TAVI WITHOUT another OAC indication is Class III HARM (GALILEO / ATLANTIS — increased bleeding/mortality; give single antiplatelet therapy instead!), whereas CONFIRMED clinical bioprosthetic thrombosis with rising gradient DOES require therapeutic anticoagulation!',
    examinationPearl:
      'Bioprosthetic Valve Thrombosis (HALT + RLM on 4D-CT + rising gradient ≥10 mmHg): First-line treatment in stable patients = Therapeutic Anticoagulation (VKA — resolves >85%!) before considering redo surgery/ViV-TAVI! (Routine OAC post-TAVI without OAC indication/thrombosis = Class III HARM — GALILEO!)',
    commonExaminationTrap:
      'Rushing to valve-in-valve TAVI or redo surgery for reversible bioprosthetic leaflet thrombosis (HALT/RLM), or misdiagnosing it as early structural degeneration.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ct', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0819',
    batchId: 'phase-7a-batch-17',
    title: 'Continuity equation calculation for aortic valve area (AVA) and dimensionless velocity index (DVI <0.25) pitfall of LVOT diameter squaring',
    category: 'Echocardiography principles',
    subcategory: 'Aortic stenosis Doppler quantification and pitfalls',
    learningObjective: 'Calculate aortic valve area using the continuity equation [AVA = 0.785 × (LVOTd)² × VTI_LVOT / VTI_AV], compute the Dimensionless Velocity Index [DVI = VTI_LVOT / VTI_AV; <0.25 = severe AS independent of LVOT diameter error], and recognize that LVOT diameter measurement error is SQUARED.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '75-year-old man undergoing transthoracic echocardiography for calcific aortic stenosis: LVOT diameter 2.0 cm, LVOT VTI 20 cm, aortic valve CW Doppler VTI 100 cm.',
    medicalHistory: 'Normal LVEF 60%, sinus rhythm HR 70 bpm.',
    clinicalExamination: 'BP 124/74 mmHg, harsh crescendo-decrescendo systolic murmur.',
    clinicalVignette:
      'During transthoracic echocardiography for calcific aortic stenosis, the sonographer measures: LVOT diameter = 2.0 cm, LVOT PW Doppler VTI = 20 cm, and aortic valve CW Doppler VTI = 100 cm. What are the calculated aortic valve area (AVA) by the continuity equation and the Dimensionless Velocity Index (DVI), and which measurement error has the LARGEST mathematical impact on AVA?',
    investigations: [
      { label: 'Doppler & 2D Echo', value: 'LVOTd = 2.0 cm, LVOT VTI = 20 cm, AV VTI = 100 cm', abnormal: true },
    ],
    options: [
      'AVA = 1.26 cm², DVI = 0.40 (mild-to-moderate AS); aortic valve VTI is squared in the equation',
      'AVA = 0.31 cm², DVI = 0.20 (critical AS); heart rate is squared in the equation',
      'AVA = 1.57 cm², DVI = 0.50 (moderate AS); LVOT VTI is squared in the equation',
      'AVA = 0.80 cm², DVI = 0.25 (moderate AS); peak velocity alone replaces VTI without squaring any variable',
      'AVA = 0.63 cm² [0.785 × (2.0)² × 20 / 100 = 3.14 × 0.20] and DVI = 0.20 [20 / 100 < 0.25 -> severe AS!]; LVOT diameter measurement error is the largest source of error because LVOTd is SQUARED (a 10% underestimation of LVOTd causes a ~20% underestimation of AVA!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Step 1 — Continuity Equation:\nLVOT cross-sectional area (CSA) = π × (LVOTd / 2)² = 0.785 × (2.0)² = 0.785 × 4.0 = 3.14 cm².\nStroke Volume = CSA_LVOT × VTI_LVOT = 3.14 × 20 = 62.8 mL.\nAVA = Stroke Volume / VTI_AV = 62.8 / 100 = 0.63 cm² (<1.0 cm² -> SEVERE AS!)\nStep 2 — Dimensionless Velocity Index (DVI):\nDVI = VTI_LVOT / VTI_AV = 20 / 100 = 0.20 (<0.25 -> confirms SEVERE AS completely independent of LVOT diameter measurement!).\nStep 3 — Error Analysis: Because LVOT diameter is SQUARED in CSA = 0.785 × d², even a tiny 2 mm error (e.g., measuring 1.8 cm instead of 2.0 cm, a 10% error) produces a ~19–20% error in calculated AVA — making LVOTd the single greatest source of error in AS quantification (which is why checking DVI <0.25 is mandatory!).',
    incorrectOptionExplanations: {
      '0': 'Arithmetic error: 0.785 × 4 × 20 / 100 = 0.63 cm² (not 1.26 cm²), DVI = 20/100 = 0.20, and LVOT diameter (not AV VTI) is squared.',
      '1': 'Forgetting to multiply by 4 (using radius 1.0² instead of diameter 2.0² with 0.785, or dividing by 2) yields 0.31 cm² — remember 0.785 × d² = π × r² = 3.14 × 1² = 3.14 cm²!',
      '2': 'Arithmetic error; AVA is 0.63 cm² and DVI is 0.20.',
      '3': 'AVA is 0.63 cm² (not 0.80 cm²) and DVI is 0.20 (not 0.25).',
    },
    pathophysiology:
      'Conservation of mass dictates that volumetric flow entering the LVOT equals volumetric flow exiting the stenotic aortic orifice (Area₁ × VTI₁ = Area₂ × VTI₂).',
    clinicalReasoning:
      'CSA = 0.785 × 2² = 3.14 cm². DVI = 20/100 = 0.20 (<0.25 severe!). AVA = 3.14 × 0.20 = 0.63 cm² (<1.0 severe!). Largest error = LVOT diameter (squared)!',
    clinicalManagementImplications:
      'Remember the second major continuity equation pitfall: placing the PW Doppler sample volume too close to the stenotic valve enters the flow convergence/acceleration zone (falsely HIGH LVOT VTI -> OVERESTIMATES AVA -> misses severe AS!).',
    examinationPearl:
      'Continuity Equation: AVA = 0.785 × (LVOTd)² × (VTI_LVOT / VTI_AV)! DVI = VTI_LVOT / VTI_AV (<0.25 = Severe AS, removes LVOTd error!). LVOTd is SQUARED (10% error -> ~20% AVA error!). Always interrogate from multiple windows (apical + right parasternal + suprasternal) with Pedoff probe!',
    commonExaminationTrap:
      'Mixing up πr² vs 0.785d² (off by factor of 4) or forgetting that LVOT diameter is the squared term driving error.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0820',
    batchId: 'phase-7a-batch-17',
    title: 'Mitral regurgitation PISA calculation (EROA = 2πr² × Va / Vmax) and pitfalls of eccentric jets and non-hemispheric convergence',
    category: 'Echocardiography principles',
    subcategory: 'Quantitative mitral regurgitation assessment (PISA)',
    learningObjective: 'Calculate Effective Regurgitant Orifice Area (EROA) using the Proximal Isovelocity Surface Area (PISA) method [EROA = (2πr² × Va) / Vmax] with baseline Nyquist velocity shifted in the direction of the MR jet (~30–40 cm/s), know severe MR threshold (EROA ≥0.40 cm²), and recognize pitfalls (non-holosystolic late-systolic MR overestimates severity; eccentric/elliptical secondary MR orifices underestimate true EROA!).',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '66-year-old man with primary mitral valve prolapse undergoing quantitative MR PISA assessment: aliasing velocity (Va) shifted downward to 40 cm/s, hemispheric PISA radius (r) = 1.0 cm, peak MR CW velocity (Vmax) = 500 cm/s.',
    medicalHistory: 'Holosystolic central-to-mildly eccentric MR jet; normal sinus rhythm.',
    clinicalExamination: 'BP 126/74 mmHg, loud apical pansystolic murmur.',
    clinicalVignette:
      'During quantitative transthoracic echocardiography for holosystolic primary mitral regurgitation, the colour Doppler baseline is shifted in the direction of the regurgitant jet to an aliasing velocity (Va) of 40 cm/s. The hemispheric proximal isovelocity surface area (PISA) radius (r) measures 1.0 cm, and the continuous-wave Doppler peak MR velocity (Vmax) is 500 cm/s. What is the calculated EROA and severity grade, and what critical pitfall applies if the MR jet occurs ONLY in late systole?',
    investigations: [
      { label: 'PISA Parameters', value: 'Va = 40 cm/s, PISA radius r = 1.0 cm, MR Vmax = 500 cm/s (holosystolic)', abnormal: true },
    ],
    options: [
      'EROA = 0.50 cm² [2 × 3.14 × (1.0)² × 40 / 500 = 251 / 500 = 0.50 cm² -> SEVERE MR (≥0.40 cm²)!]; if the MR jet were ONLY late-systolic (non-holosystolic), a single peak-frame PISA EROA OVERESTIMATES true regurgitant volume/severity — so regurgitant volume (EROA × MR VTI) must be integrated across actual jet duration!',
      'EROA = 0.25 cm² (moderate MR); late-systolic MR underestimates severity on single-frame PISA',
      'EROA = 1.00 cm² (torrential MR); the colour baseline should be shifted AWAY from the direction of the MR jet',
      'EROA = 0.16 cm² (mild MR); PISA radius is not squared in the hemispheric surface area formula',
      'EROA = 0.50 cm²; PISA works identically with zero underestimation in crescentic/elliptical secondary functional MR orifices',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Step 1 — PISA Formula:\nRegurgitant Flow Rate (Q) = Surface area of hemisphere × Aliasing velocity = 2πr² × Va\n= 2 × 3.1416 × (1.0 cm)² × 40 cm/s = 251.3 mL/s.\nEROA = Q / Vmax = 251.3 / 500 cm/s = **0.50 cm²**!\nSince severe primary MR threshold is EROA ≥0.40 cm² (and RVol ≥60 mL, vena contracta ≥7 mm), 0.50 cm² confirms SEVERE MR!\nStep 2 — Crucial PISA Pitfalls (ASE 2017 Native Regurgitation Guidelines):\n- NON-HOLOSYSTOLIC (e.g., late-systolic MVP) MR: Single peak-systolic EROA looks huge even though regurgitation lasts only 30–40% of systole -> OVERESTIMATES severity! Always calculate Regurgitant Volume (EROA × MR VTI) or check volumetric/CMR RVol!\n- SECONDARY (FUNCTIONAL) MR: The orifice is typically crescentic/elliptical along the coaptation line (not circular/hemispheric) -> 2D hemispheric PISA UNDERESTIMATES true EROA (3D vena contracta area is more accurate)!',
    incorrectOptionExplanations: {
      '1': 'Arithmetic error: 2π(1)²×40/500 = 0.50 cm² (not 0.25 cm²), and non-holosystolic late-systolic MR OVERESTIMATES (not underestimates) true severity if judged solely by peak single-frame EROA.',
      '2': 'Baseline must be shifted IN THE DIRECTION of the regurgitant jet (downward in apical views for MR), and 2π×40/500 = 0.50 cm² (not 1.00 cm²).',
      '3': 'Hemispheric surface area is 2πr² — PISA radius IS squared (so even tiny radius measurement errors cause huge EROA errors!).',
      '4': 'In functional/secondary MR, the elongated crescentic orifice violates the circular-hemisphere assumption and UNDERESTIMATES true EROA.',
    },
    pathophysiology:
      'As blood accelerates toward a regurgitant orifice, concentric hemispheric isovelocity shells form where flow rate (2πr² × Va) equals instantaneous orifice flow (EROA × Vmax).',
    clinicalReasoning:
      'PISA Q = 2π(1.0)² × 40 = 251 mL/s; EROA = 251 / 500 = 0.50 cm² (≥0.40 = severe MR!). Pitfall: Late-systolic MVP MR -> single peak EROA overestimates -> check Regurgitant Volume!',
    clinicalManagementImplications:
      'Shortcut for board exams: When Va = 40 cm/s and Vmax = 500 cm/s (typical MR), EROA ≈ 0.50 × r²! So r ≥0.9 cm -> EROA ≥0.40 cm² (Severe MR)!',
    examinationPearl:
      'PISA Formula: EROA = (2πr² × Va) / Vmax! Shift Nyquist baseline IN DIRECTION of MR jet (~30–40 cm/s). Severe MR = EROA ≥0.40 cm² (shortcut: at Va 40 & Vmax 500, r ≥0.9 cm ≈ severe!). Pitfalls: Late-systolic MR -> OVERESTIMATES severity; Elliptical secondary MR -> UNDERESTIMATES EROA!',
    commonExaminationTrap:
      'Forgetting the factor of 2 in hemisphere area (using πr² instead of 2πr²), or misclassifying brief late-systolic MR as severe based purely on a single peak-frame EROA.',
    guidelineIds: [
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0821',
    batchId: 'phase-7a-batch-17',
    title: '2025 ASE Diastolic Function Update — left atrial reservoir strain (LASr <18%) as tie-breaker and elevated LAP algorithm',
    category: 'Echocardiography principles',
    subcategory: 'Left ventricular diastolic function and filling pressures (ASE 2025)',
    learningObjective: 'Apply the 2025 ASE Diastolic Function Guidelines incorporating Left Atrial Reservoir Strain (LASr <18% indicating elevated LAP/LA stiffness) alongside E/e′, e′ velocity, TR velocity (>2.8 m/s), LAVI (>34 mL/m²), and pulmonary vein S/D ratio (<1) to accurately determine left atrial pressure (LAP) when standard indices are indeterminate or missing.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '71-year-old woman with exertional dyspnoea and preserved LVEF 62% undergoing diastolic function echocardiography: E/A 1.2, average E/e′ 12, septal e′ 6 cm/s, LAVI 38 mL/m², NO measurable TR jet, pulmonary vein S/D ratio 0.7, and left atrial reservoir strain (LASr) 14%.',
    medicalHistory: 'Hypertension and type 2 diabetes; sinus rhythm HR 70 bpm; no mitral valve disease or LBBB.',
    clinicalExamination: 'BP 134/78 mmHg, HR 70 bpm, clear lungs at rest.',
    clinicalVignette:
      'A 71-year-old woman with exertional dyspnoea and preserved LVEF 62% undergoes transthoracic echocardiography to assess left ventricular filling pressures. Mitral inflow shows E/A 1.2 (E = 84 cm/s), septal e′ = 6 cm/s, lateral e′ = 8 cm/s (average E/e′ = 12), and LAVI = 38 mL/m². There is NO tricuspid regurgitation jet to estimate PASP. Additional indices show pulmonary vein S/D ratio 0.7 and left atrial reservoir strain (LASr) 14% (normal >24–30%). Under the 2025 ASE Diastolic Function Guidelines, what do these findings indicate?',
    investigations: [
      { label: 'Core Diastolic Indices', value: 'LVEF 62%, E/A 1.2, avg E/e′ 12, LAVI 38 mL/m² (>34), TR jet absent', abnormal: true },
      { label: 'Supplemental Indices (ASE 2025)', value: 'LA reservoir strain (LASr) 14% (<18%!), pulmonary vein S/D ratio 0.7 (<1.0)', abnormal: true },
    ],
    options: [
      'Normal LV filling pressures (Grade 0) because average E/e′ is below 14 and TR jet is absent',
      'Constriction physiology because LASr is reduced below 18%',
      'Automatically indeterminate forever — invasive catheterisation is the only way to interpret missing TR velocity',
      'Elevated left atrial pressure / LV filling pressures (Grade II diastolic dysfunction) — because when primary criteria are equivocal or a variable (like TR jet) is absent, reduced LA reservoir strain (LASr <18%) AND pulmonary vein S/D <1.0 serve as validated tie-breakers confirming elevated LAP under the 2025 ASE Diastolic Function Guidelines!',
      'Low preload/hypovolaemia because pulmonary vein S/D ratio is <1.0',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A major advance of the 2025 ASE Diastolic Function Guidelines (updating the 2016 algorithm, which frequently left patients "indeterminate" when TR velocity was unmeasurable!) is the formal integration of **LEFT ATRIAL RESERVOIR STRAIN (LASr)** and **pulmonary venous S/D ratio (<1.0)** (and Ar–A duration >30 ms / IVRT ≤70 ms) as validated supplemental adjudicators of elevated left atrial pressure (LAP)!\n- Core abnormalities present: reduced e′ (septal <7 cm/s -> myocardial relaxation impaired!) + dilated LAVI 38 mL/m² (>34) + borderline average E/e′ 12, with missing TR velocity.\n- Supplemental tie-breakers: **LASr 14% (<18% threshold strongly correlates with PAWP >15 mmHg / elevated LAP!)** AND **pulmonary vein systolic blunting (S/D = 0.7 < 1.0)** -> Confirms **ELEVATED LAP (Grade II diastolic dysfunction)** — supporting the diagnosis of HFpEF!',
    incorrectOptionExplanations: {
      '0': 'Average E/e′ of 12 lies in the grey zone (8–14), NOT proving normal filling pressure, especially with reduced e′ (6 cm/s), enlarged LA (38 mL/m²), LASr 14%, and PV S/D 0.7.',
      '1': 'Constrictive pericarditis is characterized by preserved/elevated medial e′ (annulus reversus) and septal bounce, not isolated low LASr.',
      '2': 'The 2025 ASE guidelines specifically added LASr (<18%), PV S/D (<1), and Ar–A duration (>30 ms) to resolve indeterminate/missing-TR cases non-invasively!',
      '4': 'Pulmonary vein S/D <1.0 (systolic flow blunting relative to diastolic D wave) indicates HIGH left atrial pressure (unless young healthy adult with vigorous LV suction), not hypovolaemia.',
    },
    pathophysiology:
      'Elevated left atrial pressure stiffens the thin-walled left atrium, reducing passive systolic compliance/reservoir stretch (low LASr <18%) and blunting systolic forward pulmonary venous inflow (S/D <1).',
    clinicalReasoning:
      'HFpEF suspect + E/A 1.2 + avg E/e′ 12 (grey zone) + LAVI 38 + NO TR jet -> Apply ASE 2025 supplemental criteria: LASr 14% (<18%!) + PV S/D 0.7 (<1.0) -> Elevated LAP (Grade II diastolic dysfunction)!',
    clinicalManagementImplications:
      'If resting filling pressures remain truly normal/equivocal despite unexplained exertional dyspnoea, proceed to diastolic stress echocardiography (bicycle exercise E/e′ >14 + TR velocity >2.8–3.4 m/s) or exercise RHC (PAWP ≥25 mmHg).',
    examinationPearl:
      '2025 ASE Diastolic Function Update: When TR velocity is absent or E/e′ is in the grey zone (8–14), use LA Reservoir Strain (LASr <18% -> Elevated LAP!) and Pulmonary Vein S/D <1.0 (or Ar–A >30 ms) to break the tie and avoid "indeterminate" reports!',
    commonExaminationTrap:
      'Ruling out elevated LAP merely because E/e′ is 12 (<14) and no TR jet is seen, ignoring reduced LASr (<18%) and blunted PV S/D (<1.0).',
    guidelineIds: [
      { id: 'ase-2025-diastolic-function', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0822',
    batchId: 'phase-7a-batch-17',
    title: 'Cardiac MRI with non-conditional vs MR-conditional CIEDs (HRS 2017) — safe protocol when non-abandoned leads and standardized checklist followed',
    category: 'Advanced cardiac imaging',
    subcategory: 'Cardiac MRI safety with pacemakers and ICDs (CIEDs)',
    learningObjective: 'Apply the 2017 HRS Expert Consensus on MRI in patients with CIEDs: MRI at 1.5 T is Class I for MR-conditional devices and Class IIa for NON-conditional transvenous devices WITHOUT fractured, epicardial, or abandoned leads (MagnaSafe Registry) when a formal institutional protocol (interrogation, asynchronous DOO/VOO if pacing-dependent, disabling tachy-therapies in ICDs, continuous ECG/SpO2 monitoring, immediate post-MRI re-interrogation) is followed.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '63-year-old woman with a non-MR-conditional dual-chamber ICD implanted 5 years ago (no abandoned or epicardial leads; non-pacing-dependent) who requires 1.5 T cardiac MRI for suspected cardiac sarcoidosis.',
    medicalHistory: 'Normal lead impedances and capture thresholds on interrogation today; not pacemaker-dependent (intrinsic sinus rhythm 66 bpm).',
    clinicalExamination: 'BP 124/74 mmHg, HR 66 bpm, well.',
    clinicalVignette:
      'A 63-year-old woman with a 5-year-old non-MR-conditional dual-chamber ICD (two intact transvenous leads, NO abandoned, fractured, or epicardial leads; she is NOT pacemaker-dependent) needs a 1.5 T cardiac MRI with wideband LGE to evaluate suspected cardiac sarcoidosis. Under the 2017 HRS Expert Consensus on MRI and Radiation Exposure in Patients with CIEDs (informed by the MagnaSafe Registry), which statement is MOST accurate?',
    investigations: [
      { label: 'CIED Interrogation', value: 'Non-MR-conditional dual-chamber ICD (5 yr old); normal thresholds/impedances; NO abandoned/fractured/epicardial leads; NOT pacing-dependent', abnormal: false },
    ],
    options: [
      'MRI is strictly and permanently contraindicated in ALL patients with any non-MR-conditional ICD regardless of clinical indication',
      'She may undergo 1.5 T cardiac MRI without changing ICD programming or disabling tachyarrhythmia shock therapies',
      'She must undergo surgical transvenous lead extraction and replacement with an MR-conditional ICD strictly to obtain one MRI scan',
      'All ICD leads must be programmed to asynchronous VOO mode at 100 bpm even though she is NOT pacing-dependent',
      '1.5 T cardiac MRI IS reasonable and safe (Class IIa, Level B — MagnaSafe / HRS 2017) under a standardized institutional protocol: pre-scan interrogation, disabling tachyarrhythmia detection/therapies (and programming ODO/monitor-only since non-dependent, or DOO/VOO ONLY if pacing-dependent!), continuous ECG/pulse-oximetry supervision by ACLS-trained staff, wideband LGE to reduce artefact, and immediate post-scan restoration of programming!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The landmark MagnaSafe Registry (1,500 non-MR-conditional scans) and 2017 HRS Consensus overturned the outdated blanket ban on MRI in non-conditional CIEDs!\n- MR-conditional CIED (used within labelling): Class I, Level A.\n- NON-MR-conditional transvenous CIED with NO fractured, epicardial, or abandoned leads at 1.5 T: **CLASS IIa, LEVEL B** under a strict standardized protocol!\nKey Protocol Rules (HRS 2017):\n1. Pre- and post-MRI complete device interrogation.\n2. Disable ALL ICD tachyarrhythmia detection/therapies during scanning (prevents inappropriate shocks from RF gradient noise!).\n3. Pacing mode: If PACING-DEPENDENT -> program asynchronous mode (DOO/VOO) to prevent oversensing/asystole; if NOT pacing-dependent (this patient!) -> program inhibited/off (ODO/DDI/VVI without rate response) to avoid R-on-T competitive pacing!\n4. Use **wideband LGE** sequences on cardiac MRI to eliminate metallic generator hyperintensity artefact!\n5. Continuous ECG/SpO2 monitoring with external defibrillator + ACLS personnel present, and IMMEDIATE post-scan re-enabling of ICD therapies!',
    incorrectOptionExplanations: {
      '0': 'Outdated pre-MagnaSafe dogma! Non-conditional intact transvenous CIEDs can safely undergo 1.5 T MRI under HRS 2017 Class IIa protocol.',
      '1': 'Leaving ICD tachy-therapies active during MRI causes electromagnetic interference oversensing and dangerous inappropriate shocks or battery drain!',
      '2': 'Lead extraction carries serious procedural risk (SVC tear, mortality ~0.5–1%) and is completely unnecessary to perform a 1.5 T MRI on an intact non-conditional system.',
      '3': 'Asynchronous pacing (DOO/VOO) is used ONLY in PACING-DEPENDENT patients; in non-dependent patients, asynchronous pacing risks competitive R-on-T pacing triggering VF!',
    },
    pathophysiology:
      'MRI radiofrequency fields can induce lead-tip heating or electromagnetic interference oversensing; standardized mode reprogramming (tachy off, asynchronous only if dependent) and 1.5 T SAR limits prevent adverse events.',
    clinicalReasoning:
      'Non-conditional ICD (5 yr) + NO abandoned/fractured/epicardial leads + non-dependent -> 1.5 T CMR is Class IIa (HRS 2017 / MagnaSafe)! Protocol: Tachy OFF + inhibited/ODO mode (NOT VOO since non-dependent!) + wideband LGE + monitor + restore settings post-scan!',
    clinicalManagementImplications:
      'Note that even abandoned leads carry a Class IIb individualized risk-benefit consideration at specialized centres in newer practice, though intact non-abandoned leads represent the standard Class IIa pathway.',
    examinationPearl:
      'HRS 2017 CIED MRI Rules (1.5 T): Conditional = Class I | Non-conditional intact transvenous (NO abandoned/epicardial/fractured leads) = Class IIa (MagnaSafe)! Tachy therapies ALWAYS OFF! Pacing-dependent -> DOO/VOO (asynchronous); Non-dependent -> ODO/inhibited (avoid R-on-T!). Use WIDEBAND LGE for CMR!',
    commonExaminationTrap:
      'Refusing clinically vital cardiac MRI in an intact non-conditional ICD, or programming asynchronous VOO in a non-pacing-dependent patient.',
    guidelineIds: [
      { id: 'hrs-2017-cied-mri-consensus', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0823',
    batchId: 'phase-7a-batch-17',
    title: 'Left main & complex PCI intracoronary imaging (IVUS / OCT) — RENOVATE-COMPLEX-PCI, OCTOBER, ILUMIEN IV & ESC 2024 CCS Class I, Level A upgrade',
    category: 'Interventional cardiology',
    subcategory: 'Intracoronary imaging guidance in complex and left main PCI',
    learningObjective: 'Apply the 2024 ESC CCS Guidelines Class I, Level A upgrade for intracoronary imaging (IVUS or OCT) to guide PCI of anatomically complex lesions — specifically left main stem, true bifurcations, and long lesions — supported by RENOVATE-COMPLEX-PCI, OCTOBER, and network meta-analyses, and recognize IVUS advantage over OCT in ostial left main lesions (no blood clearance needed).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '66-year-old man with severe distal left main stem bifurcation stenosis (Medina 1,1,1; low SYNTAX score 19) undergoing Heart-Team-approved PCI.',
    medicalHistory: 'Stable CCS angina refractory to medical therapy; eGFR 68 mL/min/1.73 m²; LVEF 58%.',
    clinicalExamination: 'BP 128/74 mmHg, HR 64 bpm, stable in cath lab.',
    clinicalVignette:
      'A 66-year-old man with severe distal left main bifurcation disease (Medina 1,1,1, SYNTAX score 19) is approved by the Heart Team for PCI. Under the 2024 ESC Chronic Coronary Syndromes Guidelines (incorporating RENOVATE-COMPLEX-PCI and OCTOBER) and EAPCI consensus documents, what is the recommendation class for intracoronary imaging (IVUS or OCT) during left main and complex bifurcation PCI, and which modality is preferred if the lesion involves the AORTO-OSTIAL left main?',
    investigations: [
      { label: 'Coronary Anatomy', value: 'Distal left main Medina 1,1,1 bifurcation stenosis (SYNTAX 19), planned complex PCI', abnormal: true },
    ],
    options: [
      'Intracoronary imaging is Class IIb (optional) only if angiographic stent thrombosis occurs',
      'OCT is strictly superior to IVUS in aorto-ostial left main lesions because OCT requires zero blood clearance from the aorta',
      'Angiography alone is non-inferior to IVUS/OCT in complex left main and bifurcation PCI',
      'Intracoronary imaging (IVUS or OCT) is upgraded to CLASS I, LEVEL A in the 2024 ESC CCS Guidelines for anatomically complex PCI (specifically left main stem, true bifurcations, and long lesions) to optimize stent sizing, landing zones, expansion, and reduce MACE/cardiac death — and IVUS is specifically preferred over OCT for AORTO-OSTIAL left main lesions because IVUS does not require contrast blood flushing!',
      'Target minimum stent area (MSA) in the main left main trunk is 4.0 mm²',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A landmark update of the 2024 ESC Chronic Coronary Syndromes Guidelines (backed by RENOVATE-COMPLEX-PCI, OCTOBER, and large randomized meta-analyses showing reduced target-vessel failure, stent thrombosis, AND cardiac death!) is upgrading **INTRACORONARY IMAGING (IVUS OR OCT) TO CLASS I, LEVEL A** for guiding PCI of anatomically complex lesions — specifically **LEFT MAIN STEM, TRUE BIFURCATIONS, AND LONG LESIONS**!\nTechnical Modality Choice (EAPCI Consensus):\n- **IVUS** is preferred for **AORTO-OSTIAL lesions** (ostial LM / ostial RCA — blood cannot be flushed cleanly at the aortic ostium for OCT!), **severe CKD** (zero-contrast/ultra-low-contrast IVUS!), and very large vessels (>5 mm).\n- **OCT** provides ~10× higher spatial resolution (10–20 µm vs 100–150 µm) — ideal for detecting subtle edge dissections, thin-cap plaque/erosion vs rupture, strut malapposition, stent thrombosis mechanisms, and calcium thickness quantification!\n- **Left Main MSA Optimization Targets (Kang / EXCEL criteria)**: Main LM trunk ≥8 mm², polygon of confluence ≥7 mm², ostial LAD ≥6 mm², ostial LCx ≥5 mm² ("5-6-7-8 rule"!).',
    incorrectOptionExplanations: {
      '0': 'Intracoronary imaging was upgraded from Class IIa to CLASS I, LEVEL A in 2024 ESC CCS Guidelines for LM, true bifurcations, and long lesions!',
      '1': 'Exact opposite! OCT REQUIRES vigorous contrast/dextran blood clearance (which fails at the wide aorto-ostial junction), so IVUS is preferred for aorto-ostial LM/RCA lesions!',
      '2': 'RENOVATE-COMPLEX-PCI, OCTOBER, ULTIMATE, and IVUS-XPL proved imaging-guided complex PCI significantly reduces target-vessel failure, stent thrombosis, and cardiac mortality vs angiography alone.',
      '4': 'A left main MSA of 4.0 mm² represents severe catastrophic stent underexpansion — remember the "5-6-7-8 rule" (LCx ≥5, LAD ≥6, POC ≥7, LM trunk ≥8 mm²)!',
    },
    pathophysiology:
      '2D lumenography systematically underestimates true vessel diameter, calcium arc, and stent underexpansion — the #1 predictor of left main stent thrombosis and restenosis.',
    clinicalReasoning:
      'Distal LM Medina 1,1,1 PCI -> 2024 ESC CCS Class I, Level A IVUS/OCT guidance! Aorto-ostial LM (or severe CKD) -> Prefer IVUS (no blood flush needed)! LM MSA rule -> 5-6-7-8 mm²!',
    clinicalManagementImplications:
      'Also remember non-LM IVUS cut-offs: MSA >5.5 mm² (or >80% of mean reference lumen area) in proximal epicardial vessels, and for severe calcified lesions check OCT "Rule of 5s" (calcium thickness >0.5 mm, arc >180°, length >5 mm -> requires calcium modification such as IVL/rotational/orbital atherectomy before stenting!).',
    examinationPearl:
      '2024 ESC CCS Complex PCI Upgrade: IVUS or OCT = CLASS I, LEVEL A for Left Main, True Bifurcations, and Long Lesions! IVUS > OCT for Aorto-Ostial LM & Severe CKD (no flush needed!). LM MSA "5-6-7-8 Rule": LCx ≥5, LAD ≥6, POC ≥7, LM ≥8 mm²!',
    commonExaminationTrap:
      'Picking OCT for an aorto-ostial left main lesion (impossible to clear blood cleanly) or citing outdated Class IIa instead of 2024 ESC Class I, Level A.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angio', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0824',
    batchId: 'phase-7a-batch-17',
    title: 'Coronary bifurcation PCI (EBC 18th Consensus) — provisional single-stent strategy default vs DK-Crush for complex true distal LM bifurcation',
    category: 'Interventional cardiology',
    subcategory: 'Coronary bifurcation stenting techniques (EBC 2024)',
    learningObjective: 'Apply the European Bifurcation Club (EBC) 18th Consensus rules: provisional 1-stent strategy (main vessel stent sized to distal MV + mandatory Proximal Optimization Technique [POT] sized to proximal MV) is the default strategy for most bifurcations (including EBC MAIN), whereas upfront 2-stent DK-Crush is specifically supported for complex true distal left main bifurcations with long (>10 mm) severely diseased large side branches (DKCRUSH-V).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '64-year-old man with a Medina 1,1,0 mid-LAD/diagonal bifurcation stenosis (main vessel proximal 3.5 mm, distal 3.0 mm; diagonal side branch 2.5 mm with only a focal 3 mm ostial pinch and TIMI 3 flow).',
    medicalHistory: 'Stable angina, positive FFR 0.71 in mid-LAD; planned single-vessel bifurcation PCI.',
    clinicalExamination: 'BP 126/74 mmHg, HR 64 bpm, stable in cath lab.',
    clinicalVignette:
      'A 64-year-old man undergoes PCI for a Medina 1,1,0 mid-LAD / first diagonal bifurcation lesion (proximal LAD reference 3.5 mm, distal LAD reference 3.0 mm, diagonal branch 2.5 mm with only a minimal focal ostial pinch). Under the 18th European Bifurcation Club (EBC) Consensus, what is the default optimal stenting strategy and stent-sizing rule?',
    investigations: [
      { label: 'Bifurcation Anatomy', value: 'Medina 1,1,0 mid-LAD/D1: prox MV 3.5 mm, distal MV 3.0 mm, focal ostial D1', abnormal: true },
    ],
    options: [
      'Provisional 1-stent strategy (EBC default!): size the main-vessel stent 1:1 to the DISTAL main vessel diameter (3.0 mm) to prevent distal edge dissection/carina shift, then perform mandatory Proximal Optimization Technique (POT) with a short 3.5 mm non-compliant balloon just proximal to the carina to appose proximal struts and open the side-branch ostium!',
      'Mandatory upfront 2-stent culotte technique for every coronary bifurcation regardless of side-branch lesion length',
      'Size the main-vessel stent 1:1 to the PROXIMAL main vessel diameter (3.5 mm) and skip POT completely',
      'Perform routine kissing balloon inflation without POT even when the side branch has TIMI 3 flow and <50% ostial narrowing',
      'Simultaneous kissing stents (SKS) creating a double-barrel metallic neocarina in the mid-LAD',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The European Bifurcation Club (EBC 18th Consensus, 2024) establishes three rock-solid rules for coronary bifurcation PCI:\n1. **PROVISIONAL 1-STENT STRATEGY IS THE DEFAULT** for the vast majority of non-LM (and even simple LM — EBC MAIN!) bifurcations ("Keep It Simple and Safe"): lower procedural time, less metal/stent thrombosis, and equal or better outcomes than routine upfront 2-stent techniques! (Upfront 2-stent — especially DK-Crush [DKCRUSH-V] — is reserved for complex true bifurcations with a large diseased side branch ≥2.5–2.75 mm AND lesion length >10 mm or difficult rewiring risk.)\n2. **DISTAL-VESSEL STENT SIZING**: ALWAYS size the main-vessel stent 1:1 to the **DISTAL main vessel** (here 3.0 mm — NEVER the 3.5 mm proximal vessel, which causes catastrophic distal edge dissection and carina shift occluding the diagonal!).\n3. **MANDATORY POT (Proximal Optimization Technique)**: Follow stent deployment with a short non-compliant balloon sized 1:1 to the **PROXIMAL main vessel** (3.5 mm), positioned strictly with its distal marker at the carina -> corrects proximal malapposition and flares struts away from the side-branch ostium!',
    incorrectOptionExplanations: {
      '1': 'Routine upfront 2-stent techniques in simple/Medina 1,1,0 bifurcations increase MI, stent thrombosis, and restenosis vs provisional stenting.',
      '2': 'Sizing a stent to the 3.5 mm proximal reference for a 3.0 mm distal vessel causes severe distal edge dissection and carina shift closing off the side branch!',
      '3': 'Routine kissing balloon inflation in a wide-open TIMI 3 side branch adds elliptical proximal distortion without clinical benefit (Nordic III); POT is mandatory, KBI is selective!',
      '4': 'Simultaneous kissing stents (SKS) create an unendothelialized metallic neocarina with high stent thrombosis rates and are strongly discouraged by EBC.',
    },
    pathophysiology:
      'Murray/Finet law dictates that the proximal main vessel is always larger than the distal daughter branch; distal-sized stenting plus proximal POT respects fractal bifurcation geometry without inducing carina shift.',
    clinicalReasoning:
      'Medina 1,1,0 mid-LAD/D1 (prox 3.5, dist 3.0) -> EBC Default = Provisional 1-stent! Size stent to DISTAL MV (3.0 mm) + Mandatory POT with 3.5 mm NC balloon just proximal to carina!',
    clinicalManagementImplications:
      'If side-branch bailout stenting IS required after provisional stenting, rewire through the DISTAL stent strut closest to the carina (best scaffolding of SB ostium!), perform kissing balloon inflation, and always finish with a FINAL re-POT!',
    examinationPearl:
      'EBC Bifurcation Golden Rules: Default = Provisional 1-stent | Size MV stent 1:1 to DISTAL MV | Mandatory POT (short NC balloon sized 1:1 to PROXIMAL MV at carina)! Reserve upfront 2-stent (DK-Crush — DKCRUSH-V) for complex true distal LM with large SB lesion >10 mm!',
    commonExaminationTrap:
      'Sizing the main-vessel stent to the proximal vessel diameter (causes distal dissection & carina shift!) or forcing upfront 2-stent PCI on a simple Medina 1,1,0 lesion.',
    guidelineIds: [
      { id: 'ebc-2024-bifurcation-18th', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-eacts-2018-myocardial-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0825',
    batchId: 'phase-7a-batch-17',
    title: 'Severe calcified coronary lesion preparation — intravascular lithotripsy (IVL) vs rotational/orbital atherectomy and OCT calcium "Rule of 5s"',
    category: 'Interventional cardiology',
    subcategory: 'Calcified lesion modification and stent underexpansion prevention',
    learningObjective: 'Apply intracoronary imaging calcium modification criteria (OCT "Rule of 5s": max calcium arc >180°, thickness >0.5 mm, length >5 mm -> high risk of stent underexpansion!) and distinguish calcium modification tools: rotational/orbital atherectomy for uncrossable tight concentric calcified stenoses versus intravascular lithotripsy (IVL) for deep/concentric/nodular/bifurcation calcium without wire bias or distal embolization.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '74-year-old man with CKD undergoing proximal LAD PCI; a 2.5 mm non-compliant balloon fails to expand ("dog-boning") at 20 atm, and OCT reveals a 310° circumferential calcified ring with calcium thickness 0.95 mm and length 14 mm.',
    medicalHistory: 'Crossed easily with a standard 0.014-inch workhorse wire and OCT catheter; large diagonal branch arises immediately adjacent to the calcified segment.',
    clinicalExamination: 'BP 132/76 mmHg, HR 64 bpm, stable in cath lab.',
    clinicalVignette:
      'During proximal LAD PCI in a 74-year-old man with CKD, a 2.5 mm non-compliant balloon demonstrates persistent "dog-boning" at 20 atm despite easy passage of a workhorse wire and OCT catheter. OCT reveals a 310° circumferential calcific ring measuring 0.95 mm in thickness and 14 mm in length, immediately adjacent to a large protected diagonal side branch. What is the MOST appropriate next step BEFORE deploying a drug-eluting stent?',
    investigations: [
      { label: 'OCT Calcium Score ("Rule of 5s")', value: 'Arc 310° (>180° = 2 pts), thickness 0.95 mm (>0.5 mm = 1 pt), length 14 mm (>5 mm = 1 pt) -> Max score 4/4!', abnormal: true },
      { label: 'Balloon Expansion', value: 'Persistent NC balloon "dog-boning" at 20 atm; lesion is balloon/OCT-crossable next to a large diagonal branch', abnormal: true },
    ],
    options: [
      'Deploy the drug-eluting stent immediately and hope high-pressure post-dilatation at 28 atm cracks the 0.95 mm ring',
      'Abort PCI permanently and tell the patient calcified LAD lesions cannot be modified',
      'Deploy a longer bioresorbable scaffold without further lesion preparation',
      'Inflate an oversized 4.0 mm semi-compliant balloon to 24 atm until it ruptures the calcific ring',
      'Perform dedicated calcium modification BEFORE stenting — specifically Intravascular Lithotripsy (IVL, ideal here because the lesion is balloon-crossable with deep 0.95 mm circumferential 310° calcium adjacent to a protected side branch, delivering sonic pressure waves that fracture deep/superficial calcium while keeping a side-branch protection wire in place!) or rotational/orbital atherectomy — and confirm full balloon expansion before stent deployment!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'NEVER deploy a drug-eluting stent into an undilatable, dog-boning calcified lesion — once jailed behind stent struts, severe stent underexpansion is extraordinarily difficult to fix and causes catastrophic stent thrombosis and restenosis!\nThis patient scores the maximum **4/4 on the OCT Calcium "Rule of 5s"** (Fujino score predicting stent underexpansion):\n- Calcium arc >180° (310° -> 2 points)\n- Calcium thickness >0.5 mm (0.95 mm -> 1 point)\n- Calcium length >5 mm (14 mm -> 1 point).\nDedicated calcium modification is MANDATORY before stenting:\n- **Intravascular Lithotripsy (IVL — Shockwave)** is uniquely ideal here because: (1) the lesion is balloon-crossable, (2) acoustic pressure waves fracture BOTH superficial AND DEEP thick calcium (0.95 mm — whereas rotational atherectomy only ablates superficial luminal calcium!), (3) zero wire-bias/slow-flow embolization, AND (4) allows keeping a second protective guidewire in the large diagonal branch (impossible during rotational atherectomy, which cuts/shears a jailed wire!).\n- Conversely, if the lesion were **balloon-UNCROSSABLE**, rotational or orbital atherectomy (or laser) would be required first ("RotaTripsy" if deep calcium still fails to yield!).',
    incorrectOptionExplanations: {
      '0': 'Deploying a DES inside an uncracked 310°/0.95 mm calcific ring guarantees severe stent underexpansion, high-pressure balloon rupture, perforation, or acute stent thrombosis!',
      '1': 'Modern calcium modification (IVL, rotational/orbital atherectomy, cutting/scoring balloons) achieves >90–95% procedural success in severe calcified CAD.',
      '2': 'Bioresorbable scaffolds have weaker radial strength and are strictly avoided in heavily calcified lesions.',
      '3': 'Oversized semi-compliant balloons at 24 atm cause uncontrolled dog-boning, severe dissection, and lethal coronary perforation!',
    },
    pathophysiology:
      'Thick (>0.5 mm), circumferential (>180°) medial/intimal calcium rings resist radial balloon stress; pulsatile sonic lithotripsy waves induce microfractures across superficial and deep calcific plates without injuring elastic soft tissue.',
    clinicalReasoning:
      'NC balloon dog-boning + OCT 4/4 calcium score (310°, 0.95 mm, 14 mm) + crossable + adjacent diagonal -> NEVER stent undilatable calcium! Use IVL (fractures deep 310° calcium + permits diagonal wire protection!) -> Verify full NC expansion -> Deploy DES!',
    clinicalManagementImplications:
      'Remember the practical algorithm: Uncrossable lesion -> Rotational/orbital atherectomy (or laser) first | Crossable + deep/circumferential calcium or bifurcation -> IVL (or "RotaTripsy" combo for uncrossable + deep thick calcium!).',
    examinationPearl:
      'OCT Calcium "Rule of 5s" (Score 4/4): Arc >180° (2 pts) + Thickness >0.5 mm (1 pt) + Length >5 mm (1 pt) -> Mandatory calcium modification BEFORE stenting! Uncrossable = Rotablator/Orbital | Crossable deep/concentric/bifurcation = IVL (allows SB protection wire & fractures deep calcium)! NEVER stent a dog-boning lesion!',
    commonExaminationTrap:
      'Deploying a DES before cracking a dog-boning 310° calcific ring, or leaving a side-branch protection wire in place during rotational atherectomy (wire transection!).',
    guidelineIds: [
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio'],
  }),
];
