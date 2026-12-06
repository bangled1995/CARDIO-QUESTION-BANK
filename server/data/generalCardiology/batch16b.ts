/**
 * Phase 7A General Cardiology Question Bank — Batch 16B (GC-0764 to GC-0775)
 * Categories: Electrophysiology and cardiac devices (2), Valvular heart disease (3),
 * Echocardiography principles (3), Advanced cardiac imaging (2), Interventional cardiology (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_16B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0764',
    batchId: 'phase-7a-batch-16',
    title: 'Primary-prevention ICD timing after acute myocardial infarction (DINAMIT / IRIS 40-day & 90-day revascularisation rule)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'ICD timing after myocardial infarction and revascularisation',
    learningObjective: 'Apply the mandatory waiting period before primary-prevention ICD implantation after acute MI or coronary revascularisation (DINAMIT / IRIS / 2022 ESC VA/SCD & 2017 AHA/ACC/HRS): wait AT LEAST 40 DAYS after acute MI (and ≥90 days after CABG/PCI revascularisation in ACC/AHA) on optimal GDMT before reassessing LVEF ≤35%, using a wearable cardioverter-defibrillator (WCD) only in select high-risk bridge cases.',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '59-year-old man on Day 5 after successful primary PCI for anterior STEMI with LVEF 30% and NO sustained VT/VF after the first 48 hours.',
    medicalHistory: 'Successful proximal LAD primary PCI 5 days ago; no cardiac arrest or sustained VT beyond the first 48 hours; starting quadruple GDMT; pre-discharge echo shows LVEF 30% with stunned anterior wall.',
    clinicalExamination: 'BP 116/70 mmHg, HR 70 bpm, Killip class I, pain-free, ready for discharge.',
    clinicalVignette:
      'A 59-year-old man is ready for hospital discharge on Day 5 after successful primary PCI of an occluded proximal LAD for anterior STEMI. He has had NO sustained ventricular tachycardia or fibrillation since reperfusion. His pre-discharge echocardiogram shows LVEF 30% with anterior wall hypokinesia, and he has been started on quadruple HFrEF GDMT. Should a permanent primary-prevention ICD be implanted prior to discharge today?',
    investigations: [
      { label: 'Day 5 Post-STEMI Echo', value: 'LVEF 30% (Day 5 post-primary PCI), NO sustained VT/VF >48 h post-MI', abnormal: true },
    ],
    options: [
      'NO — routine primary-prevention ICD implantation within the first 40 days after acute MI is NOT recommended (Class III — DINAMIT and IRIS trials proved zero all-cause mortality benefit, as reduced arrhythmic deaths were offset by higher non-arrhythmic deaths, AND stunned myocardium frequently recovers LVEF >35% on GDMT!); optimize GDMT and reassess LVEF at ≥40 days (ESC: ≥6 weeks; ACC/AHA: ≥40 days post-MI and ≥90 days post-revascularisation)!',
      'YES — implant a dual-chamber ICD before hospital discharge on Day 5 because LVEF is ≤35% (Class I)',
      'YES — implant a CRT-D before discharge regardless of QRS width because LVEF is 30%',
      'NO — primary-prevention ICDs are never indicated after myocardial infarction even if LVEF remains 28% at 3 months',
      'Start lifelong oral sotalol 160 mg twice daily on Day 5 instead of GDMT',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both the DINAMIT and IRIS randomized trials proved that routine early primary-prevention ICD implantation within the first 40 days after acute myocardial infarction produces ZERO reduction in all-cause mortality (fewer sudden arrhythmic deaths were completely offset by increased non-arrhythmic cardiac deaths and procedural morbidity), AND up to 40–50% of reperfused STEMI patients with acute myocardial stunning recover LVEF >35% within 6–12 weeks on modern quadruple GDMT! Therefore:\n- 2022 ESC VA/SCD Guidelines: Reassess LVEF ≥6 WEEKS (≥40 days) after acute MI on optimal GDMT before primary-prevention ICD (Class I if LVEF remains ≤35% & NYHA II–III; early <40 d primary-prevention ICD = Class III!).\n- 2017 AHA/ACC/HRS Guidelines: Wait ≥40 days post-MI AND ≥90 days post-revascularisation (PCI/CABG) on GDMT!\n(CRITICAL EXCEPTION: Sustained monomorphic VT or VF occurring >48 HOURS after MI without reversible acute ischaemia IS a Class I SECONDARY-prevention ICD indication that does NOT wait 40 days!)',
    incorrectOptionExplanations: {
      '1': 'Implanting a primary-prevention ICD on Day 5 post-MI violates DINAMIT/IRIS evidence and is Class III (not recommended).',
      '2': 'CRT is not indicated on Day 5 post-MI (and Class III if QRS <130 ms).',
      '3': 'If LVEF remains ≤35% (NYHA II–III) at ≥40–90 days on GDMT, primary-prevention ICD IS Class I, Level A indicated (MADIT-II / SCD-HeFT).',
      '4': 'Prophylactic sotalol post-MI increased mortality in SWORD (d-sotalol) and is contraindicated in acute post-MI HFrEF.',
    },
    pathophysiology:
      'Reperfused post-STEMI myocardium undergoes reversible post-ischaemic stunning that progressively recovers contractility over 6–12 weeks; early post-MI mortality is frequently driven by pump failure or myocardial rupture rather than shockable arrhythmias.',
    clinicalReasoning:
      'Day 5 post-anterior STEMI primary PCI + LVEF 30% + NO sustained VT/VF >48 h -> DINAMIT/IRIS rule -> DO NOT implant primary ICD now (Class III)! Optimize GDMT -> Reassess LVEF at ≥40–90 days!',
    clinicalManagementImplications:
      'Note the VEST trial for wearable cardioverter-defibrillators (WCD) during the 40-day post-MI waiting window: neutral on the primary arrhythmic death endpoint (largely due to poor wear compliance), giving WCD only a Class IIb ("may be considered in select high-risk post-MI patients") recommendation in ESC 2022!',
    examinationPearl:
      'Post-MI ICD Timing Rule (DINAMIT / IRIS): Wait ≥40 DAYS post-MI (≥6 wk ESC; ≥90 days post-PCI/CABG in ACC/AHA) on GDMT before PRIMARY-prevention ICD! (Early <40 d primary ICD = Class III!) EXCEPTION: Sustained VT/VF occurring >48 HOURS post-MI = SECONDARY prevention -> Implant ICD BEFORE discharge (Class I)!',
    commonExaminationTrap:
      'Implanting a primary-prevention ICD on Day 5 after anterior STEMI, or confusing VT/VF <48 hours (acute ischaemic — no immediate ICD) with VT/VF >48 hours (secondary prevention — ICD before discharge!).',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['echo', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0765',
    batchId: 'phase-7a-batch-16',
    title: 'Cardiac resynchronisation therapy (CRT) selection: LBBB ≥150 ms (Class I) vs non-LBBB vs narrow QRS <130 ms (Class III)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'CRT patient selection and QRS morphology/duration rules',
    learningObjective: 'Apply the 2021 ESC Pacing/CRT Guidelines exact QRS-morphology and QRS-duration hierarchy in symptomatic HFrEF (LVEF ≤35% in sinus rhythm on GDMT): LBBB ≥150 ms = Class I, Level A; LBBB 130–149 ms = Class IIa, Level B; non-LBBB ≥150 ms = Class IIa, Level B; non-LBBB 130–149 ms = Class IIb; QRS <130 ms (without AV block pacing need) = Class III HARM (EchoCRT)!',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: 'Four symptomatic HFrEF patients (LVEF 28–32%, NYHA II–III, optimal GDMT for 6 months, sinus rhythm, no AV block) evaluated for CRT implantation.',
    medicalHistory: 'Comparing LBBB ≥150 ms, RBBB 138 ms, narrow QRS 118 ms, and LBBB 140 ms across the 2021 ESC Pacing/CRT recommendation classes.',
    clinicalExamination: 'All four patients are euvolaemic in sinus rhythm.',
    clinicalVignette:
      'Four patients with symptomatic HFrEF (LVEF 30%, NYHA class II–III) on 6 months of maximally tolerated quadruple GDMT in sinus rhythm (no AV block) are referred for cardiac resynchronisation therapy (CRT) evaluation. Under the 2021 ESC Cardiac Pacing and CRT Guidelines, WHICH patient carries the ONLY CLASS I, LEVEL A recommendation for CRT implantation?',
    investigations: [
      { label: '2021 ESC CRT Matrix', value: 'Comparing QRS morphology (LBBB vs non-LBBB) and duration (<130, 130–149, ≥150 ms) in HFrEF LVEF ≤35% sinus rhythm', abnormal: false },
    ],
    options: [
      'Patient A: Narrow QRS 118 ms with echocardiographic tissue-Doppler mechanical dyssynchrony',
      'Patient B: Right bundle branch block (RBBB) with QRS duration 138 ms',
      'Patient C: Non-specific intraventricular conduction delay (IVCD) with QRS duration 146 ms',
      'Patient D: True Left Bundle Branch Block (LBBB) with QRS duration 164 ms (≥150 ms — the ONLY Class I, Level A CRT indication in 2021 ESC Pacing/CRT Guidelines!)',
      'All four patients carry identical Class I, Level A indications for CRT because LVEF is ≤35%',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The 2021 ESC Cardiac Pacing and CRT Guidelines sharpened CRT selection by downgrading LBBB 130–149 ms from Class I to Class IIa, leaving TRUE LBBB WITH QRS ≥150 ms as the SOLE CLASS I, LEVEL A CRT indication in sinus rhythm HFrEF (LVEF ≤35% on GDMT)!\nExact 2021 ESC CRT Hierarchy (Sinus Rhythm, LVEF ≤35%, GDMT, no AV block):\n- LBBB + QRS ≥150 ms -> CLASS I, Level A (Patient D — highest responder rate!)\n- LBBB + QRS 130–149 ms -> CLASS IIa, Level B (downgraded from Class I in 2021!)\n- Non-LBBB (RBBB/IVCD) + QRS ≥150 ms -> CLASS IIa, Level B\n- Non-LBBB (RBBB/IVCD) + QRS 130–149 ms -> CLASS IIb, Level B (weakest benefit — Patients B & C!)\n- Narrow QRS <130 ms (even WITH echo mechanical dyssynchrony — Patient A!) -> CLASS III, Level A (EchoCRT proved CRT INCREASES MORTALITY in narrow QRS <130 ms!)',
    incorrectOptionExplanations: {
      '0': 'EchoCRT proved that CRT in HFrEF with narrow QRS <130 ms (even with echo dyssynchrony!) INCREASES mortality — strictly Class III, Level A!',
      '1': 'Non-LBBB (RBBB) with QRS 130–149 ms (138 ms) is only Class IIb in 2021 ESC CRT guidelines (minimal CRT response).',
      '2': 'Non-LBBB (IVCD) with QRS 130–149 ms (146 ms) is likewise Class IIb, not Class I.',
      '4': 'CRT efficacy depends critically on LBBB morphology and QRS ≥150 ms — implanting CRT in QRS <130 ms causes harm!',
    },
    pathophysiology:
      'True LBBB ≥150 ms causes profound delayed activation of the posterolateral LV free wall relative to the septum; biventricular pacing restores synchronous mechanical contraction, raising stroke volume and driving reverse LV remodelling.',
    clinicalReasoning:
      '2021 ESC CRT Matrix (Sinus Rhythm, LVEF ≤35%): ONLY LBBB ≥150 ms = Class I, Level A! (LBBB 130–149 & non-LBBB ≥150 = Class IIa; non-LBBB 130–149 = Class IIb; QRS <130 = Class III EchoCRT HARM!)',
    clinicalManagementImplications:
      'Always optimize CRT post-implant to achieve >95–98% biventricular pacing capture (treating frequent PVCs or rapid AF via AV node ablation if needed, since <90–92% BiV pacing loses survival benefit!).',
    examinationPearl:
      '2021 ESC CRT Matrix (Sinus Rhythm, LVEF ≤35%): LBBB ≥150 ms = CLASS I, Level A (ONLY Class I!) | LBBB 130–149 ms = Class IIa | Non-LBBB ≥150 ms = Class IIa | Non-LBBB 130–149 ms = Class IIb | QRS <130 ms = CLASS III HARM (EchoCRT)! Target BiV pacing ≥95–98%!',
    commonExaminationTrap:
      'Assigning Class I to RBBB 138 ms or forgetting that EchoCRT made narrow QRS <130 ms strictly Class III even with echo dyssynchrony.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'hrs-2023-physiologic-pacing', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0766',
    batchId: 'phase-7a-batch-16',
    title: 'Asymptomatic severe primary (degenerative) mitral regurgitation: surgical repair triggers (LVEF ≤60%, LVESD ≥40 mm, AF, PASP >50 mmHg)',
    category: 'Valvular heart disease',
    subcategory: 'Primary mitral regurgitation surgical timing',
    learningObjective: 'Apply the 2025 ESC/EACTS & 2020 ACC/AHA VHD surgical thresholds in asymptomatic severe primary mitral regurgitation (e.g., P2 flail): Class I surgery when LVEF ≤60% OR LVESD ≥40 mm (note higher 60% LVEF cutoff because MR offloads into the low-pressure LA!), and Class IIa early mitral valve repair (in a high-repair-probability >95% Heart Valve Centre!) for new AF, resting PASP >50 mmHg, severe LA dilatation (LAVI ≥60 mL/m²), or even completely preserved LV/SR when durable repair is ≥95% likely.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old asymptomatic man with severe degenerative primary MR (isolated P2 flail leaflet), LVEF 58%, and LVESD 41 mm.',
    medicalHistory: 'Completely asymptomatic (NYHA I, runs 5 km easily); TTE shows severe primary MR (P2 flail, EROA 0.52 cm², RVol 74 mL), LVEF 58% (dropped from 68% 1 year ago), LVESD 41 mm, sinus rhythm, PASP 34 mmHg.',
    clinicalExamination: 'BP 124/72 mmHg, HR 64 bpm, loud grade 4/6 apical pansystolic murmur radiating to axilla.',
    clinicalVignette:
      'A 58-year-old completely asymptomatic man (runs 5 km without dyspnoea) undergoes annual surveillance TTE for severe degenerative primary mitral regurgitation due to an isolated posterior leaflet (P2) flail segment (EROA 0.52 cm², regurgitant volume 74 mL). His LVEF has declined from 68% last year to 58% today, and his LVESD has increased to 41 mm. He is in sinus rhythm with PASP 34 mmHg. Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, what is the recommended management?',
    investigations: [
      { label: 'Surveillance TTE', value: 'Severe primary MR (P2 flail, EROA 0.52 cm²), LVEF 58% (≤60%!), LVESD 41 mm (≥40 mm!), sinus rhythm', abnormal: true },
    ],
    options: [
      'Continue annual observation until LVEF falls below 50% or exertional dyspnoea develops',
      'Start high-dose ACE inhibitor and beta-blocker to cure P2 flail leaflet regurgitation and defer surgery',
      'Perform transcatheter edge-to-edge repair (M-TEER) as first-line Class I therapy over surgical repair in a low-risk 58-year-old',
      'Perform mechanical mitral valve replacement as preferred over surgical repair for isolated P2 flail',
      'Refer for SURGICAL MITRAL VALVE REPAIR (Class I, Level B!) NOW because he has crossed BOTH Class I asymptomatic LV dysfunction/remodelling thresholds for severe primary MR (LVEF ≤60% AND LVESD ≥40 mm — remember LVEF 58% already reflects impaired intrinsic contractility in severe MR due to low-impedance LA unloading!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In severe primary mitral regurgitation, the left ventricle ejects backward into the low-pressure left atrium, artificially boosting measured LVEF by ~10% — therefore an LVEF of 58% (≤60%) ALREADY represents significant intrinsic LV contractile dysfunction! Under BOTH the 2025 ESC/EACTS and 2020 ACC/AHA Valvular Heart Disease Guidelines, asymptomatic severe primary MR carries a CLASS I, LEVEL B indication for SURGICAL MITRAL VALVE REPAIR (strongly preferred over replacement — especially for isolated P2 flail, which has >95–98% durable repair success at experienced centres!) whenever:\n- LVEF ≤60% (here 58%!) OR\n- LVESD ≥40 mm (here 41 mm!)!\nEven if LVEF were >60% and LVESD <40 mm, early surgical repair at an expert Heart Valve Centre is Class IIa for new AF, PASP >50 mmHg, severe LA enlargement (LAVI ≥60 mL/m²), or even in preserved LV/SR with flail leaflet when durable repair likelihood is >95% and surgical mortality <1%!',
    incorrectOptionExplanations: {
      '0': 'Waiting until LVEF drops <50% in primary MR guarantees permanent postoperative LV dysfunction and excess late mortality — the Class I cutoff in primary MR is LVEF ≤60% (NOT 50%!) and LVESD ≥40 mm (NOT 50 mm!)!',
      '1': 'No vasodilator or GDMT cures anatomical ruptured chordae / P2 flail primary MR (Class III to use vasodilators to delay surgery in normotensive primary MR).',
      '2': 'M-TEER in primary MR is reserved ONLY for symptomatic patients at HIGH or PROHIBITIVE surgical risk (Class IIa/IIb) — low-risk 58-year-old P2 flail gets surgical mitral repair (Class I)!',
      '3': 'Surgical mitral valve REPAIR is vastly superior to replacement (lower operative mortality, better LV function, no lifelong warfarin!) and is Class I preferred whenever repairable (isolated P2 flail is the easiest, most durable repair!).',
    },
    pathophysiology:
      'Low-pressure systolic regurgitant unloading into the left atrium masks underlying myofibrillar contractile decline, making LVEF ≤60% and LVESD ≥40 mm critical early thresholds before irreversible postoperative LV failure sets in.',
    clinicalReasoning:
      'Asymptomatic severe primary MR (P2 flail) + LVEF 58% (≤60%) + LVESD 41 mm (≥40 mm) -> Class I SURGICAL MITRAL VALVE REPAIR NOW (never wait for LVEF <50% or symptoms, and never M-TEER in low-risk 58-y P2 flail)!',
    clinicalManagementImplications:
      'Compare the exact asymptomatic Class I LVEF & LVESD thresholds across the 3 big left-sided valve lesions: Severe AS = LVEF <50% | Severe AR = LVEF ≤50–55%, LVESD >50 mm (>25 mm/m²) | Severe Primary MR = LVEF ≤60%, LVESD ≥40 mm!',
    examinationPearl:
      'Asymptomatic Valve Surgery LVEF / LVESD Thresholds Side-by-Side: Severe AS -> LVEF <50% | Severe AR -> LVEF ≤50–55%, LVESD >50 mm (LVESDi >25) | Severe Primary MR -> LVEF ≤60%, LVESD ≥40 mm (highest LVEF cutoff due to LA unloading!)! Isolated P2 flail + low risk = Surgical REPAIR (Class I, NOT M-TEER, NOT MVR)!',
    commonExaminationTrap:
      'Waiting for LVEF <50% or LVESD >50 mm (the aortic thresholds!) in severe primary mitral regurgitation instead of acting at LVEF ≤60% and LVESD ≥40 mm.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0767',
    batchId: 'phase-7a-batch-16',
    title: 'Mechanical prosthetic valve antithrombotic therapy: target INR by valve position/thrombogenicity and strict DOAC contraindication',
    category: 'Valvular heart disease',
    subcategory: 'Mechanical heart valve anticoagulation and INR targets',
    learningObjective: 'Apply the 2025 ESC/EACTS & 2020 ACC/AHA VHD mechanical valve INR targets (low-thrombogenicity modern bileaflet mechanical AVR without risk factors = INR 2.5 [2.0–3.0]; mechanical MVR or mechanical AVR WITH risk factors [AF, prior TE, LVEF <35%, older caged-ball/tilting-disc] = INR 3.0 [2.5–3.5]; On-X AVR 1.5–2.0 + ASA after 3 mo per PROACT) and enforce Class III contraindication to ALL DOACs (RE-ALIGN, PROACT Xa).',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '54-year-old woman with a bileaflet mechanical mitral valve asking to switch from warfarin to apixaban.',
    medicalHistory: 'Mechanical bileaflet MVR implanted 4 years ago for rheumatic MS; also has persistent AF; finds monthly INR monitoring inconvenient and asks to switch to apixaban 5 mg twice daily.',
    clinicalExamination: 'BP 120/74 mmHg, HR 72 bpm, crisp mechanical mitral clicks.',
    clinicalVignette:
      'A 54-year-old woman with a modern bileaflet mechanical mitral valve (implanted 4 years ago) and persistent atrial fibrillation asks if she can switch from warfarin to apixaban 5 mg twice daily to avoid routine INR checks. Under the 2025 ESC/EACTS and 2020 ACC/AHA Valvular Heart Disease Guidelines, what is her required anticoagulant and target INR?',
    investigations: [
      { label: 'Prosthesis', value: 'Bileaflet mechanical MITRAL valve + persistent AF', abnormal: true },
    ],
    options: [
      'Switch safely to apixaban 5 mg twice daily because Factor Xa inhibitors were proven non-inferior to warfarin in PROACT Xa',
      'Switch to dabigatran 150 mg twice daily plus aspirin 75 mg daily',
      'Continue lifelong Vitamin K Antagonist (warfarin) targeting an INR of 3.0 (range 2.5–3.5 for mechanical MITRAL position — vs 2.5 [2.0–3.0] for isolated low-risk bileaflet mechanical AVR!) — ALL DOACs (dabigatran, apixaban, rivaroxaban, edoxaban) are STRICTLY CLASS III CONTRAINDICATED for mechanical heart valves (RE-ALIGN & PROACT Xa both halted early for excess valve thrombosis and stroke!)',
      'Continue warfarin targeting a reduced INR of 1.5–2.0 because her bileaflet mitral valve is >3 years old',
      'Switch to dual antiplatelet therapy (aspirin plus clopidogrel) for life',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Every mechanical heart valve (aortic, mitral, tricuspid, or pulmonic — regardless of generation!) requires LIFELONG VITAMIN K ANTAGONIST (warfarin/acenocoumarol/phenprocoumon) therapy! Both RE-ALIGN (dabigatran vs warfarin) and PROACT Xa (apixaban vs warfarin even in the lowest-thrombogenicity On-X aortic valve!) were terminated early for catastrophic EXCESS VALVE THROMBOSIS AND THROMBOEMBOLIC STROKE with DOACs — establishing a universal CLASS III, LEVEL A/B CONTRAINDICATION to ALL DOACs in mechanical valves! Target INR under 2025 ESC/EACTS & 2020 ACC/AHA:\n- Modern bileaflet mechanical AORTIC valve WITHOUT risk factors -> Target INR 2.5 (range 2.0–3.0) [On-X AVR specifically can consider 1.5–2.0 + low-dose ASA after 3 mo per ACC/AHA Class IIb].\n- Mechanical MITRAL valve (THIS PATIENT!) OR mechanical AVR WITH risk factors (AF, prior thromboembolism, LVEF <35%, MS, hypercoagulable state, or older-generation tilting-disc/caged-ball) -> Target INR 3.0 (range 2.5–3.5)! (Offer patient INR self-monitoring/self-management [Class I] to ease convenience while improving TTR!)',
    incorrectOptionExplanations: {
      '0': 'PROACT Xa (apixaban in On-X mechanical AVR) was stopped early for excess thromboembolic strokes/valve thrombosis (4.2% vs 1.3%/patient-year) — apixaban is Class III CONTRAINDICATED in mechanical valves!',
      '1': 'RE-ALIGN (dabigatran in mechanical valves) was stopped early for excess stroke, valve thrombosis, AND bleeding — Class III CONTRAINDICATED!',
      '3': 'Reduced INR 1.5–2.0 + aspirin applies ONLY to the specialized On-X AORTIC valve after 3 months — NEVER to any mechanical MITRAL valve (which requires INR 3.0 [2.5–3.5])!',
      '4': 'DAPT alone carries catastrophic fatal mechanical mitral valve thrombosis risk.',
    },
    pathophysiology:
      'Pyrolytic carbon mechanical valve leaflets activate the contact/intrinsic coagulation pathway (Factors XII -> XI -> IX) generating massive local thrombin spikes that single-factor DOACs cannot suppress as effectively as multi-factor VKA depletion (II, VII, IX, X).',
    clinicalReasoning:
      'Mechanical MITRAL valve -> Lifelong VKA (Warfarin) target INR 3.0 (2.5–3.5)! ALL DOACs = Strictly Class III Contraindicated (RE-ALIGN & PROACT Xa)! Offer home INR self-monitoring!',
    clinicalManagementImplications:
      'Contrast mechanical valves vs BIOPROSTHETIC valves + AF: in BIOPROSTHETIC valves with AF (including TAVI + AF), DOACs ARE preferred over warfarin (Class I/IIa — RIVER trial proved rivaroxaban non-inferior/favorable in bioprosthetic MV + AF, after the first 3 months post-implant)!',
    examinationPearl:
      'Mechanical Valve Anticoagulation Rules: ALL Mechanical Valves -> Lifelong VKA ONLY (DOACs = Class III — RE-ALIGN & PROACT Xa failed!)! Bileaflet AVR (no RFs) = INR 2.5 (2.0–3.0) | Mechanical MVR or AVR + RFs (AF/LVEF <35%/prior TE) = INR 3.0 (2.5–3.5)! Contrast: Bioprosthetic Valve + AF -> DOACs ARE Preferred (RIVER)!',
    commonExaminationTrap:
      'Prescribing apixaban or using the 2.0–3.0 aortic INR target (or On-X 1.5–2.0 target) for a mechanical MITRAL valve.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0768',
    batchId: 'phase-7a-batch-16',
    title: 'Paradoxical low-flow, low-gradient severe aortic stenosis with preserved LVEF: diagnostic criteria and CT aortic valve calcium scoring',
    category: 'Valvular heart disease',
    subcategory: 'Paradoxical low-flow low-gradient aortic stenosis',
    learningObjective: 'Diagnose paradoxical low-flow, low-gradient severe aortic stenosis (LVEF ≥50%, small concentric hypertrophied LV, stroke volume index <35 mL/m², AVA ≤1.0 cm² [AVAi ≤0.6 cm²/m²], mean gradient <40 mmHg): first control hypertension & exclude LVOT measurement error, then confirm true-severe calcification via non-contrast CT Aortic Valve Calcium (AVC) scoring (Men ≥2,000 AU, Women ≥1,200 AU -> severe AS very likely; Men ≥3,000 / Women ≥1,600 AU -> almost certain!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '78-year-old woman with exertional dyspnoea, small concentrically hypertrophied LV (LVEF 64%), SVi 29 mL/m², AVA 0.78 cm², and mean aortic gradient 31 mmHg.',
    medicalHistory: 'Hypertension (currently well controlled at BP 124/72 mmHg), NYHA III exertional dyspnoea; carefully re-measured LVOT diameter matches CT annulus, confirming true low stroke volume index (29 mL/m² <35 mL/m²), AVA 0.78 cm² (AVAi 0.48 cm²/m²), Vmax 3.4 m/s, mean gradient 31 mmHg, and heavily calcified trileaflet aortic valve.',
    clinicalExamination: 'BP 124/72 mmHg, HR 72 bpm, harsh systolic murmur, soft A2.',
    clinicalVignette:
      'A 78-year-old woman with well-controlled blood pressure (124/72 mmHg) presents with NYHA III exertional dyspnoea. Carefully verified echocardiography reveals a small, concentrically hypertrophied left ventricle with LVEF 64%, stroke volume index 29 mL/m² (<35 mL/m²), AVA 0.78 cm² (indexed 0.48 cm²/m²), Vmax 3.4 m/s, and mean transaortic gradient 31 mmHg (<40 mmHg) — suspected paradoxical low-flow, low-gradient severe aortic stenosis. What is the PREFERRED NEXT diagnostic test (Class IIa/I in ESC/EACTS 2025 & ASE guidelines) to definitively adjudicate true-severe vs moderate aortic stenosis?',
    investigations: [
      { label: 'Verified Normotensive Echo', value: 'LVEF 64%, small concentric LV, SVi 29 mL/m² (<35), AVA 0.78 cm², Vmax 3.4 m/s, Mean gradient 31 mmHg (<40), BP 124/72 mmHg', abnormal: true },
    ],
    options: [
      'High-dose dobutamine stress echocardiography (40 mcg/kg/min) as the primary test of choice in small-cavity preserved-LVEF concentric hypertrophy',
      'Non-contrast gated cardiac CT Aortic Valve Calcium (AVC) score — flow-independent anatomical quantification of valve calcification (in WOMEN: ≥1,200 Agatston units = severe AS likely, ≥1,600 AU = almost certain! [in MEN: ≥2,000 AU likely, ≥3,000 AU almost certain!]) to confirm true-severe paradoxical LFLG AS and guide Class IIa TAVI/AVR!',
      'Exercise treadmill ECG testing to provoke chest pain',
      'Reassure that mean gradient <40 mmHg with LVEF 64% ALWAYS rules out severe aortic stenosis',
      'Perform routine endomyocardial biopsy before any valve assessment',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Paradoxical low-flow, low-gradient (LFLG) severe AS occurs classically in older hypertensive women with pronounced concentric LV remodelling, small LV cavity size, diastolic dysfunction, and impaired longitudinal strain (often also coexisting with AF or ATTR amyloidosis!), resulting in a low forward stroke volume index (<35 mL/m²) DESPITE preserved LVEF ≥50% -> producing a deceptively low mean gradient (<40 mmHg) despite truly severe valve narrowing (AVA ≤1.0 cm²)! Step-by-step workup:\n1. First verify measurement accuracy (especially LVOT diameter — undermeasuring LVOT by 2 mm falsely shrinks AVA because LVOT is SQUARED!) AND re-examine when NORMOTENSIVE (BP <140/90 — severe hypertension blunts the transvalvular gradient!).\n2. Unlike classical reduced-LVEF LFLG AS (which uses low-dose DSE), DSE is often poorly tolerated and less helpful in small-cavity preserved-LVEF paradoxical LFLG AS (risk of dynamic LVOT/cavitary obliteration!). Instead, NON-CONTRAST CARDIAC CT AORTIC VALVE CALCIUM (AVC) SCORING is the GOLD-STANDARD flow-independent adjudicator:\n   - WOMEN: Severe AS likely ≥1,200 AU (very likely ≥1,600 AU; unlikely <800 AU).\n   - MEN: Severe AS likely ≥2,000 AU (very likely ≥3,000 AU; unlikely <1,600 AU).\nIf CT AVC confirms severe calcification in this symptomatic 78-year-old woman, TAVI is indicated (Class IIa/I)!',
    incorrectOptionExplanations: {
      '0': 'Low-dose DSE (max 20 mcg/kg/min, NEVER 40!) is the primary test for CLASSICAL reduced-LVEF (<50%) LFLG AS; in preserved-LVEF small-cavity paradoxical LFLG AS, CT aortic valve calcium scoring is preferred over DSE (which provokes mid-cavitary obliteration and arrhythmia)!',
      '2': 'Exercise testing is strictly Class III CONTRAINDICATED in SYMPTOMATIC (NYHA III) suspected severe aortic stenosis!',
      '3': 'Paradoxical LFLG AS (LVEF ≥50%, SVi <35 mL/m², MG <40 mmHg, AVA ≤1.0 cm²) carries a WORSE prognosis than high-gradient AS if left untreated!',
      '4': 'While ATTR cardiac amyloidosis should be kept in mind (check ECG voltage/GLS/bone scan if red flags present), CT AVC score directly confirms severe calcific AS without invasive myocardial biopsy.',
    },
    pathophysiology:
      'Concentric hypertrophy shrinks LV end-diastolic volume and stroke volume (<35 mL/m²) despite preserved LVEF; because transvalvular gradient varies with the square of flow, low stroke volume produces a low gradient (<40 mmHg) across a critically calcified orifice.',
    clinicalReasoning:
      '78-y woman + NYHA III + LVEF 64% + small LV + SVi 29 (<35) + AVA 0.78 + MG 31 (<40) + normotensive -> Paradoxical LFLG AS -> Non-contrast CT Aortic Valve Calcium Score (Women ≥1,200 AU / Men ≥2,000 AU)!',
    clinicalManagementImplications:
      'Always screen elderly patients with paradoxical LFLG AS for coexisting wild-type ATTR cardiac amyloidosis (red flags: carpal tunnel, low ECG voltage, RALS >1.0 apical-sparing GLS, thick septum/RV wall), since ~15% have dual pathology!',
    examinationPearl:
      'CT Aortic Valve Calcium (AVC) Cutoffs for Severe AS (Paradoxical LFLG or No-Flow-Reserve Classical LFLG): MEN ≥2,000 AU (almost certain ≥3,000 AU) | WOMEN ≥1,200 AU (almost certain ≥1,600 AU)! Always check normotensive BP & LVOT² accuracy FIRST! NEVER do exercise stress test in symptomatic severe AS!',
    commonExaminationTrap:
      'Ordering high-dose dobutamine stress echo or exercise testing in a symptomatic small-LV paradoxical LFLG AS woman instead of non-contrast CT aortic valve calcium scoring.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'eacvi-scct-2020-structural-ct', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['echo', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0769',
    batchId: 'phase-7a-batch-16',
    title: 'Continuity equation aortic valve area (AVA) calculation and the squared LVOT diameter measurement error trap',
    category: 'Echocardiography principles',
    subcategory: 'Aortic stenosis Doppler continuity equation',
    learningObjective: 'Calculate aortic valve area via the continuity equation (AVA = [π × (LVOTd/2)² × VTI_LVOT] / VTI_AV) and recognize that LVOT diameter measurement is the SINGLE LARGEST source of calculation error because it is SQUARED, whereas Dimensionless Velocity Index (DVI = VTI_LVOT / VTI_AV; severe AS <0.25) eliminates LVOT diameter error completely!',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '75-year-old man undergoing transthoracic echocardiography for calcific aortic stenosis.',
    medicalHistory: 'Measured parameters: LVOT diameter = 2.0 cm, LVOT VTI = 20 cm, aortic valve CW VTI = 100 cm, peak aortic velocity = 4.4 m/s.',
    clinicalExamination: 'BP 128/74 mmHg, HR 68 bpm, harsh systolic murmur.',
    clinicalVignette:
      'A 75-year-old man with calcific aortic stenosis undergoes transthoracic echocardiography. Measured Doppler parameters are: LVOT diameter = 2.0 cm (measured inner-edge to inner-edge in mid-systole in zoomed PLAX), LVOT pulsed-wave VTI = 20 cm, aortic valve continuous-wave VTI = 100 cm, and peak aortic velocity = 4.4 m/s. Calculate his continuity equation Aortic Valve Area (AVA) AND Dimensionless Velocity Index (DVI = VTI_LVOT / VTI_AV).',
    investigations: [
      { label: 'Doppler Measurements', value: 'LVOTd = 2.0 cm, LVOT VTI = 20 cm, AV VTI = 100 cm, AV Vmax = 4.4 m/s', abnormal: true },
    ],
    options: [
      'AVA = 0.63 cm² AND DVI = 0.20 (both definitively in the SEVERE AS range: AVA ≤1.0 cm² and DVI <0.25!)',
      'AVA = 1.26 cm² AND DVI = 0.20 (moderate AS)',
      'AVA = 0.63 cm² AND DVI = 0.50 (mild AS)',
      'AVA = 2.51 cm² AND DVI = 0.20 (normal valve)',
      'AVA = 0.80 cm² AND DVI = 0.40',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Step-by-step continuity equation calculation:\n1. LVOT Cross-Sectional Area (CSA_LVOT) = π × (LVOTd / 2)² = 0.785 × (LVOTd)²\n   = 0.785 × (2.0 cm)² = 0.785 × 4 = 3.14 cm²! (Notice: whenever LVOTd = 2.0 cm, radius = 1.0 cm, so CSA_LVOT = π = 3.14 cm²!)\n2. Stroke Volume = CSA_LVOT × VTI_LVOT = 3.14 cm² × 20 cm = 62.8 mL.\n3. Continuity AVA = (CSA_LVOT × VTI_LVOT) / VTI_AV = 62.8 / 100 = 0.628 ≈ 0.63 cm²! (Definitively severe AS ≤1.0 cm²!)\n4. Dimensionless Velocity Index (DVI) = VTI_LVOT / VTI_AV = 20 / 100 = 0.20! (Severe AS cutoff is DVI <0.25 — completely independent of LVOT diameter measurement error!)\nRemember the board-exam error amplification rule: because LVOT diameter is SQUARED in the formula, a tiny 10% (2 mm) undermeasurement of LVOT diameter causes a ~20% underestimate of AVA!',
    incorrectOptionExplanations: {
      '1': '1.26 cm² mistakenly uses 2πr instead of πr² (or doubles the area); CSA for diameter 2.0 cm is π × 1² = 3.14 cm², giving 3.14 × 20 / 100 = 0.63 cm².',
      '2': 'DVI is VTI_LVOT / VTI_AV = 20 / 100 = 0.20 (severe <0.25), not 0.50.',
      '3': '2.51 cm² mistakenly used diameter (2.0 cm) instead of radius (1.0 cm) inside πr², multiplying AVA by 4!',
      '4': 'Both AVA (0.63 cm²) and DVI (0.20) are incorrect in this option.',
    },
    pathophysiology:
      'By conservation of mass, systolic stroke volume traversing the LVOT equals stroke volume traversing the stenotic aortic orifice (CSA_LVOT × VTI_LVOT = AVA × VTI_AV).',
    clinicalReasoning:
      'LVOTd = 2.0 cm -> r = 1.0 cm -> CSA = 3.14 cm². AVA = (3.14 × 20) / 100 = 0.63 cm² (≤1.0 severe!). DVI = 20 / 100 = 0.20 (<0.25 severe!)!',
    clinicalManagementImplications:
      'Always interrogate the aortic valve from MULTIPLE acoustic windows (apical 5-chamber, apical 3-chamber, RIGHT PARASTERNAL with a Pedoff non-imaging probe, and suprasternal!) so you never underestimate peak velocity from an off-axis Doppler beam!',
    examinationPearl:
      'Continuity Equation Shortcuts: CSA_LVOT = 0.785 × LVOTd² (when LVOTd = 2.0 cm, CSA = 3.14 cm²)! AVA = CSA × (VTI_LVOT / VTI_AV) = CSA × DVI! Severe AS = AVA ≤1.0 cm², DVI <0.25, Vmax ≥4.0 m/s, MG ≥40 mmHg! Biggest error source = LVOTd (because it is SQUARED)!',
    commonExaminationTrap:
      'Plugging diameter (2.0 cm) instead of radius (1.0 cm) into πr², which quadruples calculated AVA.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0770',
    batchId: 'phase-7a-batch-16',
    title: 'Mitral stenosis pressure half-time (PHT = 220 / MVA): why severe AR, stiff LV, and post-PMC invalidate PHT',
    category: 'Echocardiography principles',
    subcategory: 'Mitral stenosis quantification and Doppler pitfalls',
    learningObjective: 'Calculate mitral valve area via Pressure Half-Time (MVA = 220 / PHT) and identify the classic clinical conditions that INVALIDATE PHT by artificially SHORTENING PHT (OVERESTIMATING MVA — making severe MS look mild!): severe aortic regurgitation, acute post-PMC (changed atrial/LV compliance), and severe LV diastolic stiffness/elevated LVEDP -> mandating 3D/2D direct planimetry instead!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '52-year-old woman with mixed rheumatic mitral stenosis AND severe aortic regurgitation showing discordant PHT-derived MVA (2.0 cm²) vs 3D planimetry MVA (0.95 cm²).',
    medicalHistory: 'Rheumatic heart disease involving both mitral and aortic valves; TTE shows direct 3D planimetry MVA = 0.95 cm² (severe MS), mean transmitral gradient 14 mmHg, AND severe aortic regurgitation; however, mitral E-wave pressure half-time (PHT) measures only 110 ms (giving PHT MVA = 220 / 110 = 2.0 cm²!).',
    clinicalExamination: 'BP 146/56 mmHg, HR 74 bpm, combined diastolic rumble and early diastolic decrescendo murmur.',
    clinicalVignette:
      'A 52-year-old woman with rheumatic heart disease has BOTH mitral stenosis and severe aortic regurgitation. On transthoracic and 3D transoesophageal echocardiography, direct anatomical planimetry at the mitral leaflet tips confirms SEVERE mitral stenosis with an MVA of 0.95 cm² (mean transmitral gradient 14 mmHg). However, continuous-wave Doppler across the mitral valve yields a surprisingly short pressure half-time (PHT) of 110 ms (calculating a PHT MVA = 220 / 110 = 2.0 cm²). What explains this dramatic discrepancy, and which measurement is authoritative?',
    investigations: [
      { label: 'Mitral Stenosis Echo', value: '3D planimetry MVA = 0.95 cm² (severe), MG 14 mmHg; PHT = 110 ms (220/110 = 2.0 cm²!); concomitant SEVERE Aortic Regurgitation', abnormal: true },
    ],
    options: [
      'PHT-derived MVA (2.0 cm²) is always more accurate than 3D planimetry, so her mitral stenosis is only mild',
      'Concomitant SEVERE AORTIC REGURGITATION rapidly fills the left ventricle from the aorta during diastole, causing LV diastolic pressure to climb steeply and equalise rapidly with LA pressure — artificially SHORTENING mitral pressure half-time (110 ms) and OVERESTIMATING MVA (making severe MS look mild at 2.0 cm²!)! Direct 3D/2D planimetry at the leaflet tips (0.95 cm²) is the authoritative reference standard!',
      'Severe aortic regurgitation artificially PROLONGS mitral pressure half-time, making mild MS look severe',
      'Concomitant severe AR invalidates 3D anatomical planimetry of the mitral leaflet orifice',
      'Use the continuity equation (SV_LVOT / VTI_MV) to measure MVA accurately in severe aortic regurgitation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Mitral Pressure Half-Time (MVA = 220 / PHT; severe MS ≤1.5 cm² corresponds to PHT ≥150 ms, very severe ≤1.0 cm² to PHT ≥220 ms!) depends not ONLY on orifice size, but ALSO on left atrial and left ventricular compliance and diastolic filling rate! Therefore, PHT is INVALIDATED in FOUR classic board-exam situations:\n1. CONCOMITANT SEVERE AORTIC REGURGITATION (THIS PATIENT!): Retrograde AR flow pours into the LV during diastole -> LVEDP skyrockets rapidly -> LA–LV gradient drops faster -> PHT is artificially SHORTENED -> MVA (220 / PHT) is FALSELY OVERESTIMATED (severe 0.95 cm² MS looks mild at 2.0 cm²!)!\n2. Immediately AFTER Percutaneous Mitral Commissurotomy (PMC): Acute changes in LA/LV compliance invalidate PHT for the first 48–72 hours!\n3. Reduced LV compliance / severe LVH / elevated LVEDP: Rapidly rising LVEDP shortens PHT -> overestimates MVA!\n4. Large ASD (LA decompresses into RA -> lowers LA pressure -> prolongs/alters gradient!).\nAnd notice why Option 4 (continuity equation) ALSO fails here: Continuity equation (SV_LVOT / VTI_MV) requires NO significant AR or MR (because SV_LVOT includes AR regurgitant volume, breaking flow conservation across the mitral valve!) — making DIRECT 3D/2D PLANIMETRY (0.95 cm²) the true gold standard!',
    incorrectOptionExplanations: {
      '0': 'Severe AR completely invalidates PHT by rapidly filling the LV in diastole and shortening PHT — trusting PHT (2.0 cm²) misses severe MS!',
      '2': 'Severe AR SHORTENS (does not prolong!) PHT because retrograde filling accelerates the rise in LV diastolic pressure, shrinking the LA–LV gradient faster.',
      '3': 'Direct 3D planimetry (aligned precisely perpendicular to the narrowest funnel leaflet tips) is purely anatomical and completely unaffected by concomitant AR!',
      '4': 'The continuity equation across the mitral valve (SV_LVOT / VTI_MV) is strictly INVALID when concomitant significant AR or MR is present because transaortic flow no longer equals transmitral flow!',
    },
    pathophysiology:
      'Diastolic aortic regurgitant inflow rapidly pressurizes the left ventricle, collapsing the transmitral LA–LV pressure half-time independently of the fixed narrowed mitral orifice.',
    clinicalReasoning:
      'Rheumatic MS + Severe AR -> 3D planimetry MVA 0.95 cm² (true severe MS!) vs PHT 110 ms (2.0 cm²) -> Severe AR accelerates LV diastolic pressure rise -> SHORTENS PHT -> OVERESTIMATES MVA! (Continuity equation also invalid in AR!) -> Trust 3D planimetry!',
    clinicalManagementImplications:
      'Remember that PHT is ALSO invalid for measuring prosthetic mitral valve area (prosthetic mitral valves use DVI, mean gradient, and continuity equation rather than 220/PHT!).',
    examinationPearl:
      'Mitral Stenosis PHT Traps (MVA = 220 / PHT): PHT is INVALID (artificially SHORTENED -> OVERESTIMATES MVA!) in: (1) Severe AORTIC REGURGITATION! (2) Immediately post-PMC (<72 h)! (3) Stiff LV / High LVEDP! (4) Prosthetic MV! And Continuity Equation is ALSO invalid if significant AR or MR coexists -> Use 3D/2D PLANIMETRY!',
    commonExaminationTrap:
      'Thinking severe aortic regurgitation prolongs PHT (it SHORTENS PHT and makes severe MS look falsely mild!) or using continuity equation in the presence of severe AR.',
    guidelineIds: [
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0771',
    batchId: 'phase-7a-batch-16',
    title: 'Agitated saline bubble study: differentiating intracardiac PFO/ASD (≤3 cardiac cycles) from intrapulmonary AV shunt (>3–5 cycles) and persistent left SVC',
    category: 'Echocardiography principles',
    subcategory: 'Contrast echocardiography and bubble studies',
    learningObjective: 'Interpret agitated saline contrast ("bubble") echocardiography accurately: bubbles appearing in the LA/LV within 1–3 cardiac cycles after RA opacification (especially on Valsalva release) indicate an INTRACARDIAC shunt (PFO/ASD), delayed bubbles >3–5 cycles entering via pulmonary veins indicate an INTRAPULMONARY shunt (AVM / hepatopulmonary syndrome), and left-arm injection opacifying a dilated CORONARY SINUS FIRST diagnoses a Persistent Left Superior Vena Cava (PLSVC)!',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '44-year-old man with unexplained dilated coronary sinus (19 mm) on TTE undergoing left-arm vs right-arm agitated saline injection.',
    medicalHistory: 'Incidental 19 mm dilated coronary sinus noted in the parasternal long-axis view; normal RV size, normal pulmonary pressures; agitated saline injected via LEFT antecubital vein opacifies the dilated coronary sinus FIRST before entering the right atrium, whereas RIGHT antecubital injection opacifies the right atrium directly without entering the coronary sinus.',
    clinicalExamination: 'BP 120/74 mmHg, HR 68 bpm, completely asymptomatic, normal SpO2 99%.',
    clinicalVignette:
      'A 44-year-old asymptomatic man has a markedly dilated coronary sinus (19 mm) discovered in the parasternal long-axis view on transthoracic echocardiography, with normal right ventricular size and normal PA pressures. Agitated saline is injected via a LEFT antecubital vein: dense microbubbles immediately opacify the dilated coronary sinus FIRST, then flow into the right atrium (and NOT into the left atrium). Subsequent injection via the RIGHT antecubital vein opacifies the right atrium directly without early coronary sinus opacification. What is the diagnosis?',
    investigations: [
      { label: 'Bilateral Bubble Study', value: 'Left arm injection -> Dilated coronary sinus (19 mm) opacifies FIRST, then RA (no LA bubbles); Right arm injection -> RA directly', abnormal: true },
    ],
    options: [
      'Patent foramen ovale (PFO) with large right-to-left shunt',
      'Hepatopulmonary syndrome with intrapulmonary arteriovenous malformations',
      'Unroofed coronary sinus atrial septal defect draining into the left atrium',
      'Persistent Left Superior Vena Cava (PLSVC) draining normally into the coronary sinus and right atrium — a benign congenital venous variant (~0.3–0.5% general population, #1 cause of isolated dilated coronary sinus with normal RA pressure!) important to recognize before central line, pacemaker/CRT, or retrograde cardioplegia placement!',
      'Total anomalous pulmonary venous return (TAPVR) into the coronary sinus',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Whenever an echo shows an unexpectedly DILATED CORONARY SINUS (>12–15 mm) in the parasternal long-axis view (posterior to the AV groove — don\'t mistake it for the descending thoracic aorta, which sits further posterior outside the pericardium!), think immediately of PERSISTENT LEFT SUPERIOR VENA CAVA (PLSVC) and inject agitated saline into the LEFT ARM!\n1. PLSVC draining normally into the coronary sinus -> RA (~90% of PLSVCs, THIS PATIENT!): LEFT-arm bubbles opacify the DILATED CORONARY SINUS FIRST, then the RA (NO bubbles enter the LA!), while RIGHT-arm bubbles enter the RA directly via the normal right SVC! Benign haemodynamically, but critical to document before left-sided pacemaker/ICD/CRT implantation (difficult lead manipulation!) or cardiac surgery (retrograde cardioplegia escapes up the PLSVC!).\n2. UNROOFED CORONARY SINUS (rare ~8–10% of PLSVCs!): LEFT-arm bubbles opacify the LEFT ATRIUM first (causing cyanosis/paradoxical embolism!).\n3. Standard Intracardiac vs Intrapulmonary Shunt Timing: Bubbles in LA within ≤3 beats after RA = Intracardiac PFO/ASD; delayed bubbles >3–5 beats streaming from pulmonary veins = Intrapulmonary shunt (HHT AVM / Hepatopulmonary syndrome)!',
    incorrectOptionExplanations: {
      '0': 'A PFO causes bubbles to cross the fossa ovalis from RA into LA within ≤3 beats (especially on Valsalva release) — here zero bubbles entered the LA and the coronary sinus opacified BEFORE the RA!',
      '1': 'Intrapulmonary shunts cause delayed LA bubble appearance (>3–5 beats) arriving from the pulmonary veins, not instant coronary sinus opacification.',
      '2': 'An unroofed coronary sinus with PLSVC would send left-arm bubbles directly into the LEFT ATRIUM (causing right-to-left shunt/cyanosis), whereas here zero bubbles entered the LA.',
      '4': 'TAPVR into the coronary sinus causes massive RV volume overload, cyanosis, and does NOT explain isolated left-arm systemic venous opacification of the coronary sinus.',
    },
    pathophysiology:
      'Failure of embryonic obliteration of the left anterior cardinal vein leaves a persistent left SVC descending anterior to the left hilum into the coronary sinus and right atrium.',
    clinicalReasoning:
      'Dilated coronary sinus (19 mm) + Normal RV -> Left-arm saline opacifies CORONARY SINUS FIRST, then RA (zero LA bubbles); Right-arm opacifies RA directly = Classic Persistent Left SVC (PLSVC)!',
    clinicalManagementImplications:
      'Remember to note PLSVC prominently in the chart if the patient ever requires a pacemaker/ICD/CRT (choose right-sided pectoral access or specialized coronary sinus tools!) or cardiac surgery.',
    examinationPearl:
      'Agitated Saline Bubble Study 3 Board Classics: (1) LA bubbles ≤3 beats (esp. Valsalva release) = Intracardiac PFO/ASD! (2) Delayed LA bubbles >3–5 beats = Intrapulmonary shunt (HPS / HHT AVM)! (3) Dilated Coronary Sinus + LEFT-Arm Injection opacifies CS FIRST -> RA = Persistent Left SVC (PLSVC)! [If Left-arm bubbles go straight to LA -> Unroofed CS!]',
    commonExaminationTrap:
      'Injecting agitated saline only into the right arm (which completely misses a Persistent Left SVC!) or misdiagnosing a benign PLSVC as an unroofed coronary sinus despite zero LA bubbles.',
    guidelineIds: [
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0772',
    batchId: 'phase-7a-batch-16',
    title: 'Cardiac MRI LGE viability (transmurality <25–50% vs >75%) and microvascular obstruction ("no-reflow" dark core) post-STEMI',
    category: 'Advanced cardiac imaging',
    subcategory: 'Ischaemic LGE patterns, viability, and microvascular obstruction (MVO)',
    learningObjective: 'Interpret ischaemic Late Gadolinium Enhancement (LGE) on cardiac MRI: subendocardial-to-transmural LGE following a coronary territory defines infarction; <25% transmurality predicts high likelihood (~80%) of functional recovery whereas >50–75% transmurality predicts minimal recovery (<10%); a DARK hypointense subendocardial core surrounded by bright transmural LGE post-STEMI represents MICROVASCULAR OBSTRUCTION (MVO — powerful predictor of adverse remodelling and MACE!).',
    difficulty: 'Advanced',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '61-year-old man undergoing 1.5T cardiac MRI 4 days after late-presenting anterior STEMI showing transmural anterior LGE enclosing a dark central subendocardial core.',
    medicalHistory: 'Presented 11 hours after anterior STEMI onset; proximal LAD stented with final TIMI 2 flow; Day 4 CMR shows akinetic anterior/apical walls with 90% transmural bright LGE containing a central jet-black hypointense core within the anterior subendocardium that persists on late post-contrast images.',
    clinicalExamination: 'BP 112/68 mmHg, HR 82 bpm, recovering in CCU.',
    clinicalVignette:
      'A 61-year-old man undergoes 1.5T cardiac MRI 4 days after late primary PCI (11 hours from symptom onset) for an acute anterior STEMI. Late gadolinium enhancement (LGE) images reveal extensive 90% transmural bright hyperenhancement throughout the akinetic anterior and apical walls, enclosing a distinct central JET-BLACK (hypointense) subendocardial core inside the bright infarct zone that fails to enhance even 15 minutes post-gadolinium. What does this dark core represent, and what is its prognostic and viability implication?',
    investigations: [
      { label: 'Day 4 Post-STEMI CMR', value: '90% transmural bright LAD-territory LGE enclosing a central jet-black hypointense subendocardial core persisting at 15 min', abnormal: true },
    ],
    options: [
      'Preserved viable hibernating subendocardium with >80% likelihood of complete contractile recovery',
      'Microvascular obstruction (MVO / persistent "no-reflow" zone where severe capillary destruction and microvascular thrombosis physically block gadolinium contrast from penetrating the necrotic infarct core!) — combined with >75% (90%) LGE transmurality, this predicts virtually ZERO segmental functional recovery (<5–10%) and is a powerful independent predictor of adverse LV remodelling, heart failure, and MACE!',
      'Benign chemical-shift imaging artifact that carries no prognostic significance',
      'Intracavitary mobile left ventricular thrombus attached to the septum',
      'Acute viral myocarditis sparing the subendocardium',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Late gadolinium enhancement (LGE) CMR post-STEMI delivers two crucial board-exam pearls:\n1. MICROVASCULAR OBSTRUCTION (MVO / "No-Reflow" Zone): Appears as a DARK, HYPOINTENSE CORE embedded INSIDE bright transmural infarct LGE (persisting on late 10–15 min LGE images!). Because capillary walls are destroyed and plugged with microthrombi/endothelial debris, gadolinium contrast physically CANNOT diffuse into the necrotic centre! MVO (often accompanied by intramyocardial haemorrhage [IMH] visible as a dark T2* core!) is one of the strongest independent CMR predictors of adverse LV dilatation, heart failure hospitalisation, arrhythmias, and mortality post-STEMI!\n2. LGE Transmurality Viability Rule (Kim et al., NEJM): Segmental contractile recovery likelihood declines sharply with LGE transmural extent: 0% LGE -> ~80% recovery | 1–25% -> ~60% | 26–50% -> ~40% | 51–75% -> ~10% | >75% (here 90% + MVO!) -> <2–5% recovery (non-viable transmural scar)!',
    incorrectOptionExplanations: {
      '0': 'A dark core INSIDE bright transmural LGE is the EXACT OPPOSITE of viable myocardium — it is severe microvascular destruction/no-reflow (MVO) with <5% chance of contractile recovery!',
      '2': 'Persistent subendocardial hypointensity inside acute transmural LGE is true pathological MVO, a potent negative prognostic biomarker.',
      '3': 'An LV mural thrombus sits INSIDE the LV blood-pool cavity adjacent to the endocardium (best confirmed on long-TI ~600 ms LGE), whereas MVO sits WITHIN the bright myocardial wall itself!',
      '4': 'Myocarditis produces patchy non-coronary subepicardial/mid-wall LGE sparing the subendocardium, whereas ischaemic MI ALWAYS starts at the subendocardium ("wavefront phenomenon") within a single coronary territory!',
    },
    pathophysiology:
      'Prolonged ischaemia (11 hours) and reperfusion destroy distal coronary capillaries and plug microvessels with platelets/neutrophils/erythrocytes, physically blocking gadolinium wash-in into the dead infarct core.',
    clinicalReasoning:
      'Day 4 late anterior STEMI + 90% transmural bright LAD LGE + jet-black core INSIDE the bright infarct wall = Microvascular Obstruction (MVO) -> Non-viable (>75% transmurality) + high risk of adverse LV remodelling/HF/MACE!',
    clinicalManagementImplications:
      'Patients with large anterior transmural scar + MVO merit aggressive early quadruple HFrEF GDMT (STRONG-HF), surveillance for LV apical thrombus, and ≥40-day LVEF reassessment for primary-prevention ICD.',
    examinationPearl:
      'Post-STEMI CMR LGE Pearls: (1) Dark core INSIDE bright infarct wall = Microvascular Obstruction (MVO / No-Reflow -> severe adverse remodelling & MACE)! (2) Dark mass INSIDE LV blood cavity on long-TI (600 ms) = LV Thrombus! (3) Viability cutoff = <50% transmural LGE (viable, especially <25%) vs >50–75% (non-viable scar)!',
    commonExaminationTrap:
      'Mistaking the dark hypointense core of microvascular obstruction (MVO) inside a bright transmural infarct for healthy dark viable myocardium!',
    guidelineIds: [
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'scmr-2020-standardized-postprocessing', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['cmr', 'angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0773',
    batchId: 'phase-7a-batch-16',
    title: 'Pre-TAVI gated cardiac CT sizing (SCCT 2019): systolic annular area/perimeter, coronary ostial height, and iliofemoral access',
    category: 'Advanced cardiac imaging',
    subcategory: 'Structural heart CT (pre-TAVI planning)',
    learningObjective: 'Apply the 2019 SCCT Pre-TAVI CT Consensus: measure the aortic annulus strictly during SYSTOLE (typically 20–40% of R–R interval, when the oval annulus expands to its largest circular dimensions — avoiding diastolic undersizing and paravalvular leak!), assess coronary ostial height (<10–12 mm + narrow sinuses of Valsalva <30 mm = high coronary obstruction risk!), evaluate LVOT/annular calcium (annular rupture risk), and map full iliofemoral access.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '81-year-old woman undergoing pre-TAVI multiphasic gated cardiac CT angiography showing larger systolic than diastolic annular dimensions and low left main height (8.5 mm).',
    medicalHistory: 'Symptomatic severe trileaflet AS; multiphasic CT shows systolic (30% R–R) annular area 430 mm² (perimeter 75 mm) vs diastolic (75% R–R) annular area 385 mm²; left main coronary ostial height above annulus is 8.5 mm with narrow sinus of Valsalva (26 mm) and bulky calcified left coronary cusp (leaflet length 14 mm).',
    clinicalExamination: 'BP 132/76 mmHg, HR 72 bpm, severe symptomatic AS.',
    clinicalVignette:
      'An 81-year-old woman with symptomatic severe aortic stenosis undergoes multiphasic ECG-gated pre-TAVI CT angiography. Her aortic annulus measures 430 mm² in systole (30% R–R) versus 385 mm² in diastole (75% R–R). Additionally, the left main coronary ostium sits only 8.5 mm above the basal annular plane, the left sinus of Valsalva width is narrow at 26 mm, and the heavily calcified left coronary leaflet measures 14 mm long. Under the 2019 SCCT TAVI CT Consensus, which annular phase must be used for valve sizing AND what critical procedural hazard is flagged by the 8.5 mm left main height?',
    investigations: [
      { label: 'Pre-TAVI Multiphasic CT', value: 'Systolic (30% R–R) annular area 430 mm² vs Diastolic (75% R–R) 385 mm²; LM ostial height 8.5 mm (<10 mm), SOV width 26 mm (<30 mm), calcified LCC length 14 mm', abnormal: true },
    ],
    options: [
      'Size the TAVI valve strictly on DIASTOLIC images (385 mm²) because diastole has the least motion artifact, and ignore the 8.5 mm left main height because native leaflets always fold downward',
      'Size the TAVI valve on SYSTOLIC images (430 mm² at 20–40% R–R — when the elliptical annulus assumes its largest circular area, preventing dangerous valve undersizing and severe paravalvular leak!) AND flag VERY HIGH RISK OF ACUTE LEFT MAIN CORONARY OBSTRUCTION (LM height <10–12 mm + narrow SOV <30 mm + bulky 14 mm calcified leaflet > ostial height!) requiring Heart Team consideration of SAVR, coronary wire/snorkel protection, or BASILICA leaflet laceration!',
      'Oversize a balloon-expandable valve by +35% over systolic area despite heavy LVOT calcification',
      'Use non-gated chest CT without contrast because annular area is constant across the cardiac cycle',
      'Perform immediate transfemoral balloon-expandable TAVI without coronary protection because coronary obstruction only occurs in bicuspid valves',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Pre-procedural multiphasic ECG-gated cardiac CT is the absolute gold standard for TAVI planning (2019 SCCT & 2020 EACVI/SCCT Consensus):\n1. SYSTOLIC SIZING (20–40% R–R interval!): During diastole, the aortic annulus is oval/elliptical with a smaller cross-sectional area (385 mm²); during SYSTOLE, high intraventricular pressure pushes the annulus into its MAXIMAL circular area (430 mm²)! Sizing off diastolic frames causes systematic UNDERSIZING -> severe paravalvular regurgitation or valve embolisation! (Remember: contrast this with CCTA for coronary arteries, which is acquired in mid-DIASTOLE 70–80%!)\n2. CORONARY OBSTRUCTION RED FLAGS: Left main/RCA ostial height <10–12 mm (here 8.5 mm!) + narrow Sinus of Valsalva (<30 mm, here 26 mm!) + bulky calcified leaflet LONGER than the coronary height (14 mm > 8.5 mm!) predicts catastrophic acute left main occlusion when the TAVI frame pins the calcified native leaflet over the coronary ostium! Heart Team options: SAVR (if operable), coronary guidewire/pre-positioned chimney stent protection, or BASILICA (bioprosthetic/native aortic scallop intentional laceration to prevent iatrogenic coronary artery obstruction)!',
    incorrectOptionExplanations: {
      '0': 'Diastolic sizing underestimates true maximal annular area (risking PVL/embolisation), and native calcified leaflets fold UPWARD (not downward!) during TAVI expansion, sealing off a low 8.5 mm left main ostium!',
      '2': 'Massive +35% oversizing of a balloon-expandable valve in the presence of bulky LVOT/annular calcium causes FATAL ANNULAR RUPTURE (normal balloon-expandable oversizing is ~5–15% by area)!',
      '3': 'Non-gated non-contrast CT cannot define the basal virtual hinge-point annular ring, systolic dimensions, or coronary heights.',
      '4': 'Coronary obstruction occurs in both native trileaflet AS and especially valve-in-valve TAVI (~2–4% in ViV!) whenever coronary height <10–12 mm and SOV is narrow.',
    },
    pathophysiology:
      'Transcatheter stent-frame expansion displaces the native calcified aortic leaflet upward and outward toward the sinus wall; if leaflet length exceeds coronary ostial height inside a narrow sinus (<30 mm), it seals the left main ostium shut.',
    clinicalReasoning:
      'Pre-TAVI CT -> ALWAYS size in SYSTOLE (20–40% R–R = largest circular area, 430 mm²)! LM height 8.5 mm (<10–12) + SOV 26 mm (<30) + 14 mm calcified leaflet = Extreme Acute LM Obstruction Risk -> SAVR / Coronary protection / BASILICA!',
    clinicalManagementImplications:
      'Also remember the two other major pre-TAVI CT red flags: (1) Large calcific nodule in the LVOT beneath the left/non-coronary cusp -> High risk of ANNULAR RUPTURE with balloon-expandable valves (favour self-expanding valve!), and (2) Short membranous septum length (<2–4 mm) + baseline RBBB -> High risk of permanent PACEMAKER (complete AV block)!',
    examinationPearl:
      'Pre-TAVI CT Golden Rules (SCCT 2019): (1) Size Annulus in SYSTOLE (20–40% R–R — largest area; prevents PVL/undersizing)! [Coronary CCTA = Diastole!] (2) Acute Coronary Obstruction Risk = Coronary height <10–12 mm + Narrow SOV <30 mm + Leaflet length > ostial height -> SAVR / BASILICA / Coronary protection! (3) Bulky LVOT calcium -> Annular rupture risk (avoid aggressive balloon-expandable oversizing)!',
    commonExaminationTrap:
      'Sizing a TAVI annulus from diastolic CT phases (like standard coronary CCTA) instead of systolic phases (20–40% R–R).',
    guidelineIds: [
      { id: 'scct-2019-tavi-ct-consensus', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'eacvi-scct-2020-structural-ct', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['ct', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0774',
    batchId: 'phase-7a-batch-16',
    title: 'Severe calcified coronary lesion preparation (Fujino OCT "5-5-5" rule): intravascular lithotripsy (IVL) vs rotational/orbital atherectomy',
    category: 'Interventional cardiology',
    subcategory: 'Calcified coronary lesion modification (IVL and atherectomy)',
    learningObjective: 'Apply intracoronary imaging calcium scoring (Fujino OCT criteria: arc >180°, thickness >0.5 mm, length >5 mm -> high stent underexpansion risk requiring upfront calcium modification!) and choose rationally between rotational/orbital atherectomy (uncrossable severe luminal calcium, ablating superficial plaque) and intravascular lithotripsy (IVL — sonic pressure waves fracturing BOTH superficial AND deep circumferential calcium in crossable lesions with minimal perforation/no-reflow risk!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old man with stable angina undergoing OCT-guided PCI of a concentric 360-degree heavily calcified proximal LAD stenosis.',
    medicalHistory: 'Hypertension, CKD Stage 3a; OCT catheter easily crosses a 14 mm long proximal LAD lesion showing a 360-degree circumferential ring of thick calcium (thickness 1.1 mm, arc 360°, length 14 mm — Fujino OCT score 4/4).',
    clinicalExamination: 'BP 132/76 mmHg, HR 66 bpm, undergoing radial PCI.',
    clinicalVignette:
      'A 74-year-old man undergoes OCT-guided PCI of a heavily calcified proximal LAD stenosis (reference diameter 3.5 mm). The OCT catheter crosses the lesion cleanly and demonstrates a concentric 360° ring of deep and superficial calcium measuring 1.1 mm thick and 14 mm long (Fujino OCT calcium score 4/4 — arc >180°, thickness >0.5 mm, length >5 mm). Which lesion preparation strategy is MOST appropriate BEFORE deploying a drug-eluting stent?',
    investigations: [
      { label: 'Coronary OCT', value: '360° concentric calcium arc (>180°), thickness 1.1 mm (>0.5 mm), length 14 mm (>5 mm) — Fujino score 4/4; lesion crossable', abnormal: true },
    ],
    options: [
      'Deploy a 3.5 mm DES directly without lesion modification because modern stent platforms expand through 360° thick calcium rings',
      'Perform dedicated upfront calcium modification — specifically intravascular lithotripsy (IVL, delivering circumferential acoustic shockwaves that fracture BOTH superficial AND deep 1.1 mm thick concentric calcium with minimal risk of perforation or distal atherectomy no-reflow!) or atherectomy/cutting balloon — confirming calcium fracture and full 1:1 balloon expansion BEFORE implanting the DES!',
      'Inflate an oversized 4.5 mm semi-compliant balloon to 28 atm to crack the 360° calcium ring',
      'Abort PCI permanently because 360° calcium is an absolute contraindication to percutaneous revascularisation',
      'Use aspiration thrombectomy to remove calcified plaque',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Deploying a drug-eluting stent inside an unprepared concentric 360° thick calcified ring guarantees SEVERE STENT UNDEREXPANSION — the #1 predictor of acute stent thrombosis and in-stent restenosis (and once the stent is deployed, atherectomy cannot easily be used behind metal struts!). Under the validated Fujino OCT Calcium Score (max 4 points: calcium arc >180° = 2 pts, maximum thickness >0.5 mm = 1 pt, length >5 mm = 1 pt), a score of 4/4 (this lesion: 360°, 1.1 mm, 14 mm!) mandates UPFRONT CALCIUM MODIFICATION BEFORE STENTING:\n- Because the lesion is CROSSABLE with thick (1.1 mm) DEEP + superficial concentric 360° calcium in a large 3.5 mm vessel, INTRAVASCULAR LITHOTRIPSY (IVL — Disrupt CAD III!) is uniquely ideal: pulsatile sonic pressure waves pass safely through soft tissue and fracture BOTH superficial AND deep 360° calcium rings cleanly with <1% perforation or slow-flow risk!\n- By contrast, when a severe calcified lesion is BALLOON-UNCROSSABLE, ROTATIONAL or ORBITAL ATHERECTOMY is required first to debulk/open a channel (or combined "RotaTripsy"!). Always confirm full 1:1 balloon expansion/calcium fracture BEFORE deploying the DES!',
    incorrectOptionExplanations: {
      '0': 'Direct stenting into a 360°, 1.1 mm thick calcium ring causes severe irreversible stent underexpansion ("napkin-ring" constraint) and high risk of stent thrombosis/ISR.',
      '2': 'Oversizing a semi-compliant balloon at 28 atm in thick eccentric/concentric calcium causes "dog-boning" and catastrophic Ellis Type III coronary perforation!',
      '3': 'Modern calcium modification (IVL, rotational/orbital atherectomy, laser, cutting/scoring balloons) achieves >90–95% procedural success in calcified lesions.',
      '4': 'Aspiration thrombectomy removes soft red thrombus, not solid calcified plaque.',
    },
    pathophysiology:
      'A continuous 360° circumferential ring of >0.5 mm thick hydroxyapatite prevents radial stent expansion; lithotripsy acoustic waves generate localized micro-fractures throughout deep and superficial calcium, restoring vessel compliance.',
    clinicalReasoning:
      'OCT Fujino 4/4 (360° arc >180°, thickness 1.1 mm >0.5, length 14 mm >5) + crossable 3.5 mm LAD -> Upfront calcium modification (IVL ideal for crossable deep+superficial 360° ring!) -> Confirm fracture/full expansion BEFORE deploying DES!',
    clinicalManagementImplications:
      'Remember the universal interventional golden rule for calcified lesions: "Never deploy a stent until a 1:1 non-compliant balloon expands completely without a waist!"',
    examinationPearl:
      'Fujino OCT Calcium Rule ("180 / 0.5 / 5"): Arc >180° (2 pts) + Thickness >0.5 mm (1 pt) + Length >5 mm (1 pt) = 4/4 -> MUST modify calcium BEFORE stenting! Uncrossable lesion -> Rotational/Orbital Atherectomy! Crossable thick/deep 360° ring -> Intravascular Lithotripsy (IVL)! NEVER stent before full 1:1 balloon expansion!',
    commonExaminationTrap:
      'Stenting directly into a 360° thick calcified ring hoping high-pressure post-dilatation will fix it afterward (causing underexpansion or Ellis III perforation!).',
    guidelineIds: [
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0775',
    batchId: 'phase-7a-batch-16',
    title: 'Contrast-associated acute kidney injury (CA-AKI) prevention in PCI (PRESERVE / ACR 2024): isotonic saline & contrast minimisation (NOT NAC/bicarbonate)',
    category: 'Interventional cardiology',
    subcategory: 'Contrast-associated AKI prevention in coronary angiography/PCI',
    learningObjective: 'Apply 2024 ACR Contrast Safety & 2024 ESC CCS / PRESERVE trial evidence for preventing contrast-associated AKI in CKD undergoing PCI: isotonic 0.9% normal saline hydration + strict iodinated contrast volume minimisation (target contrast volume / eGFR <2–3, use radial access + IVUS zero-contrast guidance + low/iso-osmolar contrast) are Class I, whereas oral N-acetylcysteine (NAC) and sodium bicarbonate offer ZERO benefit over normal saline (PRESERVE — Class III/not recommended)!',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '73-year-old diabetic man with Stage 4 CKD (eGFR 24 mL/min/1.73m²) scheduled for urgent NSTEMI coronary angiography and PCI.',
    medicalHistory: 'Diabetic nephropathy (eGFR 24 mL/min/1.73m², baseline creatinine 245 µmol/L), LVEF 52% (euvolaemic, no pulmonary oedema); taking metformin, ramipril, empagliflozin, and atorvastatin.',
    clinicalExamination: 'BP 132/76 mmHg, HR 72 bpm, euvolaemic, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 73-year-old diabetic man with Stage 4 CKD (eGFR 24 mL/min/1.73m²) and euvolaemic status (LVEF 52%, no pulmonary congestion) requires coronary angiography and PCI for high-risk NSTEMI. Applying the PRESERVE trial, 2024 ACR Contrast Media Safety Manual, and 2023 ESC ACS Guidelines, which combination of interventions is EVIDENCE-BASED and CLASS I recommended to minimize contrast-associated acute kidney injury (CA-AKI)?',
    investigations: [
      { label: 'Renal Profile', value: 'Stage 4 CKD (eGFR 24 mL/min/1.73m²), diabetic, euvolaemic, LVEF 52%; high-risk NSTEMI needing angiography/PCI', abnormal: true },
    ],
    options: [
      'Oral N-acetylcysteine 1,200 mg twice daily plus intravenous sodium bicarbonate as superior to normal saline (Class I)',
      'Prophylactic post-procedure haemodialysis immediately after PCI to remove iodinated contrast',
      'Intravenous isotonic 0.9% normal saline hydration (e.g., 1 mL/kg/h pre/post, or LVEDP-guided hydration per POSEIDON!) + strict contrast volume minimisation (using low- or iso-osmolar contrast, radial access, biplane/IVUS ultra-low-contrast PCI targeting contrast volume <2–3× eGFR = <50–70 mL!) + high-dose statin + temporarily holding metformin at the time of procedure (rechecking eGFR at 48 h) — AVOIDING ineffective oral NAC, sodium bicarbonate, and prophylactic haemodialysis!',
      'High-dose intravenous furosemide plus mannitol bolus immediately before contrast injection',
      'Cancel indicated coronary angiography permanently because eGFR <30 mL/min is an absolute contraindication to PCI in high-risk NSTEMI',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In the landmark PRESERVE randomized trial (5,177 high-risk CKD patients undergoing angiography, NEJM 2018), BOTH intravenous sodium bicarbonate AND oral N-acetylcysteine (NAC) showed ZERO benefit over simple isotonic 0.9% normal saline for death, need for dialysis, persistent kidney decline, or CA-AKI! Therefore, modern evidence-based CA-AKI prevention (2023 ESC ACS / 2024 ACR Contrast Manual) rests on FOUR proven pillars:\n1. ISOTONIC 0.9% NORMAL SALINE hydration (Class I — tailored to LVEDP [POSEIDON protocol] if HF/congestion present!).\n2. STRICT IODINATED CONTRAST VOLUME MINIMISATION (Class I — aim for contrast volume / eGFR <2–3, here <50–70 mL, using radial access [lower AKI/cholesterol emboli than femoral!], low- or iso-osmolar contrast, and IVUS-guided ultra-low-contrast PCI!).\n3. Temporarily HOLD METFORMIN at the time of iodinated contrast in eGFR <30 / AKI (preventing lactic acidosis if AKI occurs; restart after 48 h if renal function is stable!).\n4. AVOID harmful/futile rituals: NO oral NAC, NO sodium bicarbonate (PRESERVE), NO routine furosemide/mannitol forced diuresis without matched fluid replacement, and NO prophylactic haemodialysis (Class III — dialysis after contrast does NOT prevent CA-AKI and causes hypotension/vascular harm!).',
    incorrectOptionExplanations: {
      '0': 'The large PRESERVE trial definitively disproved both oral N-acetylcysteine and IV sodium bicarbonate compared with standard isotonic saline.',
      '1': 'Prophylactic haemodialysis or haemofiltration solely to prevent CA-AKI is strictly Class III (no benefit, increased morbidity).',
      '3': 'Volume depletion from forced furosemide/mannitol diuresis markedly WORSENS contrast-associated AKI.',
      '4': 'CKD Stage 4 is NOT an absolute contraindication to indicated high-risk NSTEMI revascularisation — ultra-low-contrast radial IVUS-guided PCI is safe and effective.',
    },
    pathophysiology:
      'Iodinated contrast causes renal medullary vasoconstriction and direct tubular epithelial toxicity; isotonic saline maintains tubular urine flow and dilutes intratubular contrast concentration while contrast minimisation reduces toxic load linearly.',
    clinicalReasoning:
      'Stage 4 CKD (eGFR 24) + NSTEMI PCI -> Proven CA-AKI prevention = Isotonic 0.9% Saline (or LVEDP-guided) + Strict Contrast Minimisation (<2–3× eGFR, radial + IVUS) + Hold Metformin ×48 h! NO NAC, NO NaHCO3 (PRESERVE), NO prophylactic dialysis!',
    clinicalManagementImplications:
      'Remember that radial access also sharply reduces CHOLESTEROL CRYSTAL EMBOLISATION ("blue toe syndrome", livedo reticularis, eosinophilia, subacute progressive AKI 2–6 weeks post-cath) compared with scraping atheromatous descending aortas via femoral access!',
    examinationPearl:
      'CA-AKI Prevention Evidence (PRESERVE / ACR 2024 / ESC): DO = Isotonic 0.9% Saline (LVEDP-guided POSEIDON if HF) + Ultra-low Contrast (<2–3× eGFR, radial + IVUS) + Low/Iso-osmolar contrast + Hold Metformin ×48 h if eGFR <30! DO NOT = Oral NAC (failed PRESERVE!), NaHCO3 (failed PRESERVE!), Prophylactic Dialysis (Class III!), Unmatched Furosemide!',
    commonExaminationTrap:
      'Prescribing oral N-acetylcysteine, sodium bicarbonate, or prophylactic haemodialysis to prevent contrast-associated AKI.',
    guidelineIds: [
      { id: 'acr-2024-contrast-media-safety', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio'],
  }),
];
