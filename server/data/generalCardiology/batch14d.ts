/**
 * Phase 7A General Cardiology Question Bank — Batch 14D (GC-0689 to GC-0700)
 * Categories: Cardiovascular disease in pregnancy (1), Cardio-oncology (1),
 * Infective endocarditis (2), Cardiac emergencies and critical care (3),
 * Cardiovascular pharmacology (1), Haemodynamics and cardiac catheterisation (4).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_14D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0689',
    batchId: 'phase-7a-batch-14',
    title: 'Severe mitral stenosis in pregnancy: haemodynamic decompensation and percutaneous mitral commissurotomy (PMC)',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Valvular heart disease in pregnancy (mWHO IV)',
    learningObjective: 'Recognize severe rheumatic mitral stenosis (MVA <1.0–1.5 cm²) as poorly tolerated in pregnancy (mWHO IV) due to increased blood volume and heart rate shortening diastole; manage initially with selective beta-1 blockers (metoprolol/bisoprolol) + cautious diuretics, and perform percutaneous mitral commissurotomy (PMC) after 20 weeks gestation if NYHA III–IV or PASP >50 mmHg persists.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '30-year-old woman at 24 weeks gestation with previously undiagnosed severe rheumatic mitral stenosis and refractory pulmonary oedema.',
    medicalHistory: 'Childhood rheumatic fever; presents at 24 weeks gestation with orthopnoea and pulmonary oedema; MVA 0.85 cm², mean gradient 18 mmHg, PASP 64 mmHg, Wilkins score 6, trivial MR, no LA thrombus on TEE.',
    clinicalExamination: 'BP 112/70 mmHg, HR 98 bpm (sinus rhythm), loud S1, opening snap, long mid-diastolic rumble, bibasal crackles.',
    clinicalVignette:
      'A 30-year-old woman at 24 weeks gestation presents with recurrent acute pulmonary oedema due to previously undiagnosed severe rheumatic mitral stenosis (MVA 0.85 cm², mean gradient 18 mmHg, PASP 64 mmHg). Despite intravenous furosemide and uptitrated metoprolol, she remains in NYHA class III–IV with PASP persistently >55 mmHg. Transoesophageal echocardiography shows pliable non-calcified mitral leaflets (Wilkins score 6), trivial mitral regurgitation, and no left atrial appendage thrombus. Under the 2025 ESC Pregnancy Guidelines, what is the optimal intervention?',
    investigations: [
      { label: 'TEE at 24 Weeks', value: 'Severe rheumatic MS: MVA 0.85 cm², mean gradient 18 mmHg, PASP 64 mmHg, Wilkins 6, trivial MR, no LAA thrombus', abnormal: true },
    ],
    options: [
      'Perform urgent open surgical mechanical mitral valve replacement on cardiopulmonary bypass immediately',
      'Perform percutaneous mitral balloon commissurotomy (PMC / Inoue balloon) after 20 weeks gestation in an experienced centre with abdominal radiation shielding/echo guidance (Class IIa) because she remains NYHA III–IV / PASP >50 mmHg despite medical therapy and has favourable valve morphology',
      'Start an ACE inhibitor (enalapril) and nifedipine to unload the left atrium',
      'Induce emergency delivery immediately at 24 weeks gestation without treating the mitral stenosis',
      'Administer intravenous amiodarone to slow the sinus heart rate',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Unlike regurgitant valve lesions (which are generally well tolerated in pregnancy because systemic vascular resistance falls), STENOTIC left-sided lesions—especially SEVERE MITRAL STENOSIS (MVA <1.0 cm², mWHO IV!)—decompensate catastrophically in mid-to-late pregnancy as plasma volume rises 40–50% and sinus tachycardia shortens diastolic filling time across the fixed narrow mitral orifice! First-line therapy is selective beta-1 blockade (metoprolol/bisoprolol — avoiding atenolol which causes fetal growth restriction!) + cautious diuretics + activity restriction. If severe symptoms (NYHA III–IV) or PASP >50 mmHg persist despite medical therapy AND valve morphology is suitable (pliable leaflets, ≤mild MR, no LA thrombus), PERCUTANEOUS MITRAL COMMISSUROTOMY (PMC) performed ideally after week 20 (post-organogenesis) with minimal fluoroscopy/echo guidance is the Class IIa treatment of choice — avoiding cardiopulmonary bypass (which carries ~20–30% fetal mortality)!',
    incorrectOptionExplanations: {
      '0': 'Open cardiac surgery on cardiopulmonary bypass carries ~20–30% fetal loss and is strictly a last resort when PMC is contraindicated or fails.',
      '2': 'ACE inhibitors are strictly teratogenic (Class III in pregnancy), and dihydropyridine vasodilators (nifedipine) cause reflex tachycardia that catastrophically worsens mitral stenosis!',
      '3': 'Delivery at 24 weeks carries extreme neonatal prematurity morbidity/mortality, and labour/autotransfusion before relieving severe MS risks lethal maternal pulmonary oedema.',
      '4': 'Amiodarone causes fetal hypothyroidism/goitre/neurodevelopmental toxicity (avoid in pregnancy unless refractory life-threatening arrhythmia) and is not used for sinus rate control.',
    },
    pathophysiology:
      'Transmitral pressure gradient rises with the SQUARE of flow rate (ΔP ∝ [CO / DFP]²); pregnancy-induced hypervolaemia plus tachycardia exponentially spikes left atrial and pulmonary capillary pressures.',
    clinicalReasoning:
      '24 weeks pregnant + Severe rheumatic MS (MVA 0.85, PASP 64, NYHA III–IV refractory to metoprolol/diuretics) + Wilkins 6 + no LAA clot/MR -> Percutaneous Mitral Commissurotomy (PMC) now (>20 weeks)!',
    clinicalManagementImplications:
      'Remember the two classic beta-blocker caveats in pregnancy: metoprolol and bisoprolol are preferred; ATENOLOL is strictly avoided (associated with intrauterine growth restriction / low birth weight!).',
    examinationPearl:
      'Severe Mitral Stenosis in Pregnancy (mWHO IV): Worse than MR/AR because ↑volume + ↑HR spikes ΔP! 1st line = Metoprolol/Bisoprolol (NEVER atenolol!) + cautious diuretic! Refractory NYHA III–IV or PASP >50 mmHg -> Percutaneous Mitral Commissurotomy (PMC) ideally AFTER 20 weeks (avoids 20–30% fetal loss of CPB)!',
    commonExaminationTrap:
      'Choosing open surgical MVR on cardiopulmonary bypass or prescribing atenolol/ACE inhibitors in pregnant mitral stenosis.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0690',
    batchId: 'phase-7a-batch-14',
    title: 'Immune checkpoint inhibitor (ICI) myocarditis: early fulminant presentation, high-dose IV methylprednisolone, and myasthenia/myositis overlap',
    category: 'Cardio-oncology',
    subcategory: 'Immune checkpoint inhibitor cardiotoxicity',
    learningObjective: 'Recognize immune checkpoint inhibitor (ICI) myocarditis (typically within the first 1–3 cycles / 30–90 days, often coexisting with myositis/myasthenia gravis ["3M triad"], normal LVEF in ~50% early on, high mortality from AV block/VT), immediately HOLD the ICI, and administer urgent HIGH-DOSE IV methylprednisolone (500–1,000 mg/day for 3 days) within 24 hours.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man receiving nivolumab + ipilimumab for metastatic melanoma presenting 3 weeks after Cycle 1 with ptosis, elevated CK/troponin, and new RBBB.',
    medicalHistory: 'Started combination PD-1 (nivolumab) + CTLA-4 (ipilimumab) therapy 3 weeks ago; presents with fatigue, diplopia, proximal muscle weakness, mild dyspnoea; coronary angiogram normal.',
    clinicalExamination: 'BP 118/72 mmHg, HR 96 bpm, bilateral ptosis, proximal deltoid weakness, new bifascicular block (RBBB + LAFB) on ECG.',
    clinicalVignette:
      'A 64-year-old man started combination nivolumab plus ipilimumab for metastatic melanoma 3 weeks ago. He presents with new bilateral ptosis, proximal muscle weakness, fatigue, and mild dyspnoea. ECG reveals a brand-new RBBB with left anterior fascicular block and PR prolongation (230 ms). Labs show hs-cTnI 1,450 ng/L, CK 3,800 U/L, and NT-proBNP 1,900 ng/L. Echocardiography shows a preserved LVEF of 58%, and urgent coronary angiography excludes obstructive CAD. Under the 2022 ESC Cardio-Oncology Guidelines, what is the diagnosis and MANDATORY IMMEDIATE treatment?',
    investigations: [
      { label: 'Biomarkers', value: 'hs-cTnI 1,450 ng/L, CK 3,800 U/L, NT-proBNP 1,900 ng/L; normal coronary arteries', abnormal: true },
      { label: 'ECG & Echo', value: 'New RBBB + LAFB + PR 230 ms (evolving conduction disease); LVEF 58% (preserved)', abnormal: true },
    ],
    options: [
      'Reassure and continue nivolumab + ipilimumab because LVEF is preserved at 58%',
      'Hold ICI temporarily and wait 7 days for an outpatient cardiac MRI before giving any corticosteroids',
      'Immune checkpoint inhibitor (ICI) myocarditis–myositis–myasthenia gravis overlap syndrome ("3M triad"); IMMEDIATELY INTERRUPT ICI therapy (Class I), admit to continuous ICU/telemetry monitoring (high sudden CHB/VT risk despite LVEF 58%), and initiate URGENT high-dose IV methylprednisolone 500–1,000 mg/day for 3–5 days immediately (within 24 h — Class I), escalating to second-line abatacept/MMF/IVIG if steroid-refractory',
      'Treat with oral ibuprofen 600 mg TID plus colchicine 0.5 mg BID alone',
      'Administer intravenous dexrazoxane to chelate immune checkpoint antibodies',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Combination PD-1 + CTLA-4 blockade (nivolumab + ipilimumab) is the highest-risk regimen for IMMUNE CHECKPOINT INHIBITOR (ICI) MYOCARDITIS, which characteristically strikes EARLY (median ~30 days / cycles 1–3), frequently presents with the lethal "3M OVERLAP TRIAD" (Myocarditis + Myositis [high CK] + Myasthenia gravis [ptosis/diplopia/bulbar/respiratory failure]!), and presents with a PRESERVED LVEF (>50%) in ~50% of cases while carrying a ~30–50% fatality rate from sudden complete heart block, ventricular arrhythmias, or cardiogenic shock! Under the 2022 ESC Cardio-Oncology Guidelines (Class I, Level C): (1) IMMEDIATELY INTERRUPT ICI therapy, (2) Admit to continuous telemetry/CCU monitoring, and (3) Give URGENT HIGH-DOSE IV METHYLPREDNISOLONE (500–1,000 mg/day for 3–5 days) IMMEDIATELY (ideally within 24 hours — NEVER delay steroids waiting for CMR or endomyocardial biopsy!). In steroid-refractory or fulminant cases (especially with myasthenia overlap), add second-line immunosuppression (abatacept [CTLA-4 agonist], mycophenolate, IVIG/plasmapheresis, or ruxolitinib).',
    incorrectOptionExplanations: {
      '0': 'Nearly half of fatal ICI myocarditis cases present with a normal LVEF ≥50% initially; new bifascicular/AV conduction block + troponin 1,450 + ptosis/CK 3,800 is an immediate lethal emergency!',
      '1': 'Delaying high-dose IV methylprednisolone >24 hours to wait for CMR or biopsy dramatically increases MACE and mortality (Class I: start IV pulse steroids IMMEDIATELY upon clinical suspicion!).',
      '3': 'NSAIDs and colchicine treat pericarditis, NOT fulminant T-cell-mediated ICI myocarditis.',
      '4': 'Dexrazoxane is an iron-chelating cardioprotectant for ANTHRACYCLINE (doxorubicin) cardiotoxicity, not ICI myocarditis.',
    },
    pathophysiology:
      'Checkpoint blockade unleashes autoreactive CD8+ cytotoxic T-cells against shared striated/cardiac muscle antigens (alpha-myosin, troponin, acetylcholine receptors), causing fulminant lymphocytic myocyte and conduction-system necrosis.',
    clinicalReasoning:
      'Nivolumab + Ipilimumab (3 wk) + Ptosis + CK 3,800 + Troponin 1,450 + New RBBB/LAFB/PR 230 (even with LVEF 58%!) = ICI Myocarditis–Myositis–Myasthenia ("3M Triad") -> STOP ICI + Continuous Telemetry + IMMEDIATE IV Methylprednisolone 500–1,000 mg/d (do NOT wait for CMR)!',
    clinicalManagementImplications:
      'Watch closely for respiratory muscle failure (myasthenic crisis — measure negative inspiratory force/FVC!) and remember that severe/fulminant ICI myocarditis generally mandates PERMANENT discontinuation of ICIs.',
    examinationPearl:
      'ICI Myocarditis Board Clues (2022 ESC Cardio-Oncology): Early onset (1–3 cycles, highest w/ PD-1 + CTLA-4!) + "3M Triad" (Myocarditis + Myositis [↑CK] + Myasthenia [ptosis/diplopia]) + Normal LVEF in ~50% + New Conduction Block! Action: STOP ICI + Telemetry + IMMEDIATE IV Methylprednisolone 500–1,000 mg/d (NEVER wait for CMR/biopsy)!',
    commonExaminationTrap:
      'Being falsely reassured by a preserved LVEF of 58% or delaying pulse IV methylprednisolone while waiting days for a cardiac MRI.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0691',
    batchId: 'phase-7a-batch-14',
    title: 'CIED-related infective endocarditis: mandatory complete hardware extraction (not antibiotics alone)',
    category: 'Infective endocarditis',
    subcategory: 'Cardiac implantable electronic device (CIED) infection',
    learningObjective: 'Apply the 2023 ESC Infective Endocarditis Guidelines Class I, Level B mandate for COMPLETE transvenous lead and generator extraction (plus systemic antibiotics) in definite CIED pocket infection or lead-related infective endocarditis — never attempting conservative antibiotic-only salvage unless strictly inoperable.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '74-year-old man with a 6-year-old dual-chamber ICD presenting with methicillin-resistant Staphylococcus epidermidis bacteraemia and a 14 mm lead vegetation.',
    medicalHistory: 'Prior anterior MI, dual-chamber ICD implanted 6 years ago (NOT pacemaker-dependent); persistent positive blood cultures for MRSE despite 5 days of IV vancomycin; TEE shows 14 mm mobile vegetation attached to the RV ICD lead.',
    clinicalExamination: 'Temp 38.4°C, BP 122/74 mmHg, HR 72 bpm, generator pocket looks benign without erythema.',
    clinicalVignette:
      'A 74-year-old man with a 6-year-old dual-chamber ICD (not pacemaker-dependent) presents with persistent methicillin-resistant Staphylococcus epidermidis bacteraemia despite 5 days of therapeutic intravenous vancomycin. The ICD pocket looks completely clean, but transoesophageal echocardiography demonstrates a 14 mm mobile vegetation attached to the right ventricular defibrillator lead without severe tricuspid regurgitation. Under the 2023 ESC Infective Endocarditis Guidelines, what is the mandatory definitive management?',
    investigations: [
      { label: 'TEE & Microbiology', value: '14 mm mobile vegetation on RV ICD lead; persistent MRSE bacteraemia despite 5 d IV vancomycin', abnormal: true },
    ],
    options: [
      'Complete removal (transvenous extraction) of the ENTIRE CIED system (generator AND all leads) as soon as possible alongside targeted IV antimicrobial therapy (Class I, Level B), delaying contralateral re-implantation until blood cultures are negative for ≥72 hours (or ≥2 weeks if valvular/large vegetations) and reassessing ongoing ICD indication',
      'Treat conservatively with 6 weeks of IV vancomycin plus oral rifampin while leaving the ICD leads in place because the pocket looks clean',
      'Remove the pulse generator only and cap/abandon the RV ICD lead inside the pocket',
      'Switch directly to oral doxycycline suppression for life without lead extraction',
      'Re-implant a new contralateral ICD on the exact same day before clearing bacteraemia',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Staphylococcal biofilm adheres irreversibly to prosthetic CIED leads and generators, rendering antibiotic-only therapy ineffective (relapse >50–80%, mortality >30–50%). Under the 2023 ESC Infective Endocarditis Guidelines (Class I, Level B), COMPLETE REMOVAL of the ENTIRE CIED system (pulse generator AND all transvenous leads — even if the subcutaneous pocket appears clean!) is mandatory as soon as possible in definite CIED-IE or pocket infection! Percutaneous transvenous lead extraction is preferred for most vegetations (<20 mm; surgical extraction considered if >20 mm or concomitant valve surgery). Re-implantation must be performed on the CONTRALATERAL side ONLY after reassessing true device need and confirming blood cultures have been sterile for ≥72 hours (or ≥2 weeks if valvular vegetations coexist).',
    incorrectOptionExplanations: {
      '1': 'A clean-looking pocket does not exclude definite lead endocarditis; antibiotics alone fail to eradicate lead biofilm and carry prohibitive mortality.',
      '2': 'Cutting and abandoning infected intravascular leads leaves the nidus of infection inside the heart and guarantees persistent sepsis/relapse.',
      '3': 'Chronic oral antibiotic suppression is reserved strictly as palliation for frail patients who are completely unfit for extraction.',
      '4': 'Re-implanting a new hardware system during active bacteraemia immediately seeds the new device!',
    },
    pathophysiology:
      'Coagulase-negative staphylococci and S. aureus secrete dense extracellular polymeric biofilm on silicone/polyurethane lead surfaces, shielding bacteria from host phagocytes and vancomycin penetration.',
    clinicalReasoning:
      'Definite CIED lead IE (14 mm RV lead vegetation + persistent MRSE bacteraemia) -> Complete CIED system extraction (generator + ALL leads, Class I Level B) + IV antibiotics -> Contralateral re-implant ONLY after sterile blood cultures ≥72 h (≥2 wk if valvular)!',
    clinicalManagementImplications:
      'If a patient IS pacemaker-dependent during extraction, bridge temporarily using an externalized active-fixation lead connected to a taped external reusable pulse generator (or leadless pacemaker post-clearance) until infection resolves.',
    examinationPearl:
      'CIED Infection / Endocarditis (2023 ESC Class I, Level B): MUST extract the ENTIRE system (generator + ALL leads — NEVER abandon infected leads or treat with antibiotics alone)! Re-implant CONTRALATERALLY only after sterile blood cultures ≥72 h (≥2 wk if valve vegetations) — and consider surgical extraction if lead vegetation >20 mm!',
    commonExaminationTrap:
      'Leaving an infected CIED lead in place because the subcutaneous pocket looks clean or attempting 6 weeks of IV vancomycin alone.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0692',
    batchId: 'phase-7a-batch-14',
    title: 'Infective endocarditis antibiotic prophylaxis (2023 ESC update): high-risk cardiac conditions and dental procedures ONLY',
    category: 'Infective endocarditis',
    subcategory: 'Infective endocarditis prevention and antibiotic prophylaxis',
    learningObjective: 'Apply the 2023 ESC Infective Endocarditis prophylaxis indications: Class I ONLY for HIGH-RISK cardiac patients (prosthetic valve / TAVI / valve repair with prosthetic ring, prior IE, unrepaired cyanotic CHD or CHD repaired with prosthetic material for 6 mo / lifelong if residual shunt, and ventricular assist devices [newly added 2023!]) undergoing invasive DENTAL procedures manipulating gingiva/periapical region (NOT routine GI/GU/bronchoscopy and NOT native bicuspid AV/MVP!).',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: 'Four patients in cardiology clinic asking whether they need amoxicillin 2 g prophylaxis prior to upcoming procedures.',
    medicalHistory: 'Comparing high-risk vs intermediate-risk cardiac lesions across invasive dental vs routine screening colonoscopy procedures.',
    clinicalExamination: 'All four patients are afebrile and clinically stable.',
    clinicalVignette:
      'Under the 2023 ESC Infective Endocarditis Guidelines and AHA recommendations, WHICH ONE of the following patients has a CLASS I indication for single-dose oral antibiotic prophylaxis (amoxicillin 2 g, or cephalexin/clindamycin/azithromycin if penicillin-allergic) 30–60 minutes BEFORE the scheduled procedure?',
    investigations: [
      { label: 'Prophylaxis Framework', value: '2023 ESC IE Guidelines: High-risk cardiac lesion + Invasive dental procedure = Class I', abnormal: false },
    ],
    options: [
      'A 55-year-old man with a native calcific bicuspid aortic valve (moderate AS) undergoing dental scaling and root canal therapy',
      'A 68-year-old man with a mechanical aortic valve undergoing a routine screening colonoscopy without active GI infection',
      'A 48-year-old woman with native mitral valve prolapse and moderate mitral regurgitation undergoing wisdom tooth extraction',
      'A 72-year-old woman who underwent transfemoral TAVI (transcatheter prosthetic aortic valve) 2 years ago and is scheduled for a molar tooth extraction',
      'A 34-year-old man with a secundum ASD completely closed with an Amplatzer device 3 years ago (no residual shunt) undergoing dental cleaning',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under the 2023 ESC Infective Endocarditis Guidelines (upgraded to Class I, Level B for dental procedures in high-risk patients!), antibiotic prophylaxis is indicated ONLY when BOTH conditions are met:\n1. HIGH-RISK CARDIAC CONDITION: (a) ANY prosthetic heart valve (surgical mechanical/bioprosthetic, TAVI [transcatheter valves!], or surgical valve repair with prosthetic ring/material — LIFELONG!), (b) Previous history of IE, (c) Unrepaired cyanotic CHD, or CHD repaired with prosthetic material for the first 6 months (or lifelong if residual shunt/valvular regurgitation), or (d) Ventricular assist devices (LVAD — newly added Class I in 2023 ESC!).\n2. HIGH-RISK PROCEDURE: Invasive DENTAL procedures involving manipulation of the gingival/periapical region or perforation of oral mucosa (e.g., tooth extraction, scaling, root canal) — NOT routine GI colonoscopy, bronchoscopy, or cystoscopy without active infection!\nTherefore, ONLY the woman with a TAVI prosthetic valve undergoing a molar tooth extraction meets Class I criteria!',
    incorrectOptionExplanations: {
      '0': 'Native bicuspid aortic valve without prior IE or prosthesis is intermediate risk — NOT a Class I indication for routine dental IE prophylaxis.',
      '1': 'Routine GI endoscopy/colonoscopy without active infection is NOT an indication for IE antibiotic prophylaxis even in mechanical valve patients (Class III/not recommended).',
      '2': 'Native mitral valve prolapse with MR is NOT a high-risk indication for IE prophylaxis.',
      '4': 'After complete closure of a secundum ASD with NO residual shunt, prophylaxis is required ONLY for the first 6 months until endothelialisation — at 3 years it is no longer indicated.',
    },
    pathophysiology:
      'Invasive gingival/dental manipulation triggers transient viridans streptococcal bacteraemia that readily adheres to non-endothelialised prosthetic valve frames, sewing rings, and damaged prior-IE leaflets.',
    clinicalReasoning:
      'IE Prophylaxis = High-Risk Heart (Prosthetic/TAVI, Prior IE, Cyanotic CHD / <6 mo shunt repair, LVAD) + Invasive DENTAL procedure -> TAVI patient getting tooth extraction (Option 3)!',
    clinicalManagementImplications:
      'Note that in penicillin-allergic patients, the 2023 ESC IE Guidelines REMOVED clindamycin as a preferred prophylaxis alternative (due to high C. difficile colitis risk!), favouring cephalexin (if non-anaphylactic) or azithromycin/clarithromycin/doxycycline!',
    examinationPearl:
      '2023 ESC IE Prophylaxis Updates: (1) High-risk = Prosthetic valve (incl. TAVI/rings), Prior IE, Cyanotic CHD (or <6 mo prosthetic CHD repair), + LVAD (NEW 2023)! (2) Invasive DENTAL procedures ONLY (NO routine GI/GU endoscopy, NO native BAV/MVP)! (3) 2023 ESC DROPPED clindamycin for penicillin allergy (use azithromycin/doxycycline/cephalexin instead)!',
    commonExaminationTrap:
      'Giving IE prophylaxis for routine colonoscopy in a mechanical valve patient, or for native bicuspid aortic valve/MVP.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-2015-endocarditis-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0693',
    batchId: 'phase-7a-batch-14',
    title: 'Electrical storm (incessant VT/VF): sympathetic blockade (propranolol/stellate ganglion block), amiodarone, and urgent ablation',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Ventricular arrhythmia storm management',
    learningObjective: 'Manage electrical storm (≥3 separate VT/VF episodes within 24 hours) systematically: reprogram ICD to minimize shocks, correct K+/Mg2+ and ischaemia, prioritize NON-SELECTIVE beta-blockade (propranolol superior to metoprolol for sympathetic storm!) + IV amiodarone, escalate to deep sedation/intubation or percutaneous stellate ganglion block, and perform urgent catheter ablation for scar-related monomorphic VT storm.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '68-year-old man with ischaemic cardiomyopathy (LVEF 28%) receiving 7 appropriate ICD shocks in 4 hours for monomorphic VT.',
    medicalHistory: 'Prior anterior MI, dual-chamber ICD; already received IV amiodarone 300 mg bolus + infusion and IV metoprolol 15 mg; K+ 4.4 mmol/L, Mg2+ 1.1 mmol/L, no acute ST elevation; remains anxious and terrified with recurrent monomorphic VT at 185 bpm.',
    clinicalExamination: 'BP 108/66 mmHg between episodes, HR 96 bpm, profoundly anxious/diaphoretic, recurrent 185 bpm monomorphic VT.',
    clinicalVignette:
      'A 68-year-old man with prior anterior MI (LVEF 28%) and an ICD presents in electrical storm after 7 appropriate ICD shocks over 4 hours for recurrent scar-related monomorphic VT (185 bpm). Electrolytes are optimized (K+ 4.4 mmol/L, Mg2+ 2.4 mg/dL), acute coronary ischaemia is excluded, and he has already received IV amiodarone and IV metoprolol. He remains terrified and hyperadrenergic with breakthrough VT episodes every 15 minutes. Under the 2022 ESC Ventricular Arrhythmia / SCD Guidelines, which immediate escalation is MOST effective to break the sympathetic storm while arranging urgent VT catheter ablation?',
    investigations: [
      { label: 'Telemetry & Labs', value: 'Recurrent monomorphic VT 185 bpm (7 ICD shocks/4 h); K+ 4.4 mmol/L, Mg2+ 2.4 mg/dL; no STEMI', abnormal: true },
    ],
    options: [
      'Switch from metoprolol to a NON-SELECTIVE beta-blocker (propranolol) alongside deep sedation/anxiolysis (or intubation/propofol) and consider percutaneous left stellate ganglion block (autonomic modulation) + ICD reprogramming (ATP/higher detection delay) as a bridge to urgent scar-related VT catheter ablation',
      'Administer intravenous flecainide 2 mg/kg to terminate scar-related monomorphic VT',
      'Administer intravenous isoproterenol infusion to overdrive-suppress ischaemic monomorphic VT',
      'Deactivate the ICD permanently and discharge on oral sotalol',
      'Administer intravenous verapamil 10 mg bolus because all monomorphic VT responds to calcium channel blockers',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Electrical storm (≥3 separate episodes of sustained VT/VF in 24 h) is fueled by a vicious positive feedback loop of pain, fear, and massive cardiac sympathetic catecholamine surge! Under the 2022 ESC VA/SCD Guidelines:\n1. NON-SELECTIVE BETA-BLOCKERS (propranolol — blocking BOTH beta-1 AND presynaptic beta-2 receptors that otherwise trigger myocardial norepinephrine release!) demonstrated superior VT termination and freedom from arrhythmias over beta-1-selective metoprolol in randomized electrical storm trials (Class I for non-selective beta-blocker + amiodarone!).\n2. Deep sedation/analgesia (midazolam/fentanyl/propofol ± intubation) and AUTONOMIC MODULATION (ultrasound-guided left/bilateral stellate ganglion block — Class IIb/IIa) rapidly abolish adrenergic storm.\n3. Reprogram ICD (prefer ATP, lengthen detection intervals) to prevent painful unnecessary shocks.\n4. Urgent CATHETER ABLATION is Class I, Level B for recurrent drug-refractory scar-related monomorphic VT storm!',
    incorrectOptionExplanations: {
      '1': 'Class IC agents (flecainide) are strictly Class III CONTRAINDICATED in ischaemic scar/structural heart disease (CAST — worsens incessant VT/VF!).',
      '2': 'Isoproterenol is reserved specifically for pause-dependent torsades de pointes or Brugada syndrome VF storm — in ischaemic scar-related VT, catecholamines catastrophically worsen electrical storm!',
      '3': 'Discharging a patient in active electrical storm is fatal, and oral sotalol is hazardous in HFrEF LVEF 28%.',
      '4': 'IV verapamil causes catastrophic haemodynamic collapse/asystole in structural scar-related VT (verapamil works ONLY for idiopathic fascicular LV VT in structurally normal hearts!).',
    },
    pathophysiology:
      'Painful ICD shocks trigger massive sympathetic discharge; unblocked cardiac beta-2 receptors enhance presynaptic norepinephrine release and shorten ventricular refractoriness around infarct border-zone scar.',
    clinicalReasoning:
      'Ischaemic scar VT storm refractory to metoprolol + amiodarone -> Switch to NON-SELECTIVE beta-blocker (PROPRANOLOL!) + Deep sedation + Stellate ganglion block + Urgent VT Catheter Ablation (Class I)! NEVER flecainide, isoproterenol, or verapamil!',
    clinicalManagementImplications:
      'Contrast this sharply with BRUGADA SYNDROME VF storm (where IV ISOPROTERENOL and QUINIDINE are the life-saving drugs — beta-blockers/amiodarone do NOT work!) and PAUSE-DEPENDENT TORSADES (IV magnesium + overdrive pacing/isoproterenol)!',
    examinationPearl:
      'Electrical Storm Drug Differentiator (2022 ESC VA/SCD): (1) Ischaemic/Scar VT Storm -> PROPRANOLOL (non-selective beats metoprolol!) + Amiodarone + Sedation/Stellate Block + Urgent Ablation (Class I)! (2) Brugada VF Storm -> ISOPROTERENOL + QUINIDINE! (3) Torsades Storm -> IV Mg2+ + Overdrive Pacing / Isoproterenol!',
    commonExaminationTrap:
      'Giving isoproterenol or flecainide in ischaemic scar VT storm, or overlooking that non-selective propranolol is superior to metoprolol in sympathetic VT storm.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0694',
    batchId: 'phase-7a-batch-14',
    title: 'Post-cardiac arrest management without ST elevation (TOMAHAWK / COACT): delayed vs immediate coronary angiography',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Out-of-hospital cardiac arrest (OHCA) post-resuscitation care',
    learningObjective: 'Apply the 2023 ESC ACS Guidelines Class III recommendation against routine IMMEDIATE unselected coronary angiography in resuscitated comatose OHCA patients WITHOUT ST-segment elevation and WITHOUT haemodynamic/electrical instability (COACT and TOMAHAWK trials showed no survival benefit vs delayed/selective angiography).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old comatose man resuscitated from a witnessed VF out-of-hospital cardiac arrest with NO ST elevation on post-ROSC ECG.',
    medicalHistory: 'ROSC achieved after 14 minutes; post-ROSC ECG shows sinus rhythm with non-specific T-wave flattening and NO ST-segment elevation; haemodynamically stable on low-dose norepinephrine, no recurrent VT/VF.',
    clinicalExamination: 'GCS 3 (intubated), BP 114/68 mmHg, HR 82 bpm, pupils reactive, no focal ST elevation.',
    clinicalVignette:
      'A 64-year-old man achieves return of spontaneous circulation (ROSC) after 14 minutes of resuscitation from a witnessed ventricular fibrillation out-of-hospital cardiac arrest. He remains comatose (intubated, GCS 3) but is haemodynamically stable (BP 114/68 mmHg on minimal norepinephrine) with no recurrent arrhythmias. His post-ROSC 12-lead ECG shows sinus rhythm with mild non-specific T-wave flattening and NO ST-segment elevation or new LBBB. Under the 2023 ESC ACS Guidelines (informed by COACT and TOMAHAWK), what is the recommended coronary angiography strategy?',
    investigations: [
      { label: 'Post-ROSC ECG', value: 'Sinus rhythm, mild non-specific T-wave flattening, NO ST elevation', abnormal: false },
      { label: 'Status', value: 'Comatose (GCS 3), haemodynamically stable (BP 114/68), electrically stable', abnormal: true },
    ],
    options: [
      'Transport immediately from the emergency department to the cath lab for emergency coronary angiography (Class I)',
      'Administer immediate intravenous tenecteplase for presumed occult coronary occlusion',
      'Routine IMMEDIATE emergency coronary angiography is NOT recommended (Class III, Level A — COACT & TOMAHAWK showed no 30-day/1-year survival advantage and slightly higher early death/neurological deficit in TOMAHAWK); prioritize ICU post-resuscitation care, exclusion of non-coronary causes (CT head/PE), and perform DELAYED/selective angiography once neurologically/clinically appropriate (unless shock or refractory electrical instability develops)',
      'Never perform coronary angiography at any time after OHCA without ST elevation even after full neurological recovery',
      'Perform immediate prophylactic VA-ECMO cannulation despite BP 114/68 mmHg',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'While resuscitated OHCA patients WITH ST-segment elevation on post-ROSC ECG MUST undergo immediate emergency primary PCI (Class I), two landmark randomized trials—COACT (shockable rhythm without STEMI) and TOMAHAWK (both shockable and non-shockable rhythms without STEMI)—proved that routine IMMEDIATE coronary angiography in haemodynamically stable comatose OHCA survivors WITHOUT ST elevation provides ZERO survival benefit (and TOMAHAWK even showed a modest signal toward higher 30-day death or severe neurological deficit, HR 1.16, likely from delaying ICU neuro-resuscitation and diagnostic CT for intracranial/non-cardiac causes!). Accordingly, the 2023 ESC ACS Guidelines downgraded routine immediate angiography in stable non-STEMI OHCA to CLASS III, LEVEL A, reserving immediate angiography ONLY for persistent ST elevation, cardiogenic shock, or refractory electrical instability!',
    incorrectOptionExplanations: {
      '0': 'Immediate angiography is Class I ONLY if the post-ROSC ECG shows persistent ST-segment elevation (or if haemodynamic/electrical instability supervenes), NOT in stable non-STEMI comatose OHCA.',
      '1': 'Routine empiric fibrinolysis after OHCA without STEMI or confirmed massive PE increases intracranial bleeding without survival benefit.',
      '3': 'Once the patient stabilizes and/or demonstrates neurological recovery, delayed selective angiography (or non-invasive CAD evaluation) is appropriate to identify underlying ischaemic cardiomyopathy or culprit CAD.',
      '4': 'VA-ECMO is not indicated in a haemodynamically stable post-ROSC patient.',
    },
    pathophysiology:
      'Over 70–80% of non-STEMI OHCA patients do not have an acute thrombotic coronary occlusion requiring immediate mechanical opening; neurological hypoxic-ischaemic injury is the dominant determinant of survival.',
    clinicalReasoning:
      'Comatose OHCA survivor + NO ST elevation + Haemodynamically & electrically stable -> COACT & TOMAHAWK -> NO routine immediate cath (2023 ESC Class III, Level A) -> ICU neuro-care + CT head/PE check + delayed selective angiography!',
    clinicalManagementImplications:
      'Also remember TTM2 trial (2023 ESC ACS Class I): maintain active fever prevention (temperature ≤37.5–37.8°C) rather than mandatory deep hypothermia (33°C), which did not improve survival over normothermia with fever control.',
    examinationPearl:
      'Post-OHCA Angiography Rule (2023 ESC ACS): Post-ROSC ST-Elevation -> Immediate Cath (Class I)! NO ST-Elevation + Stable -> NO routine immediate cath (Class III, Level A — COACT & TOMAHAWK)! Exception forcing early cath even without STE = Cardiogenic Shock or Electrical Storm!',
    commonExaminationTrap:
      'Rushing a stable comatose non-STEMI OHCA survivor straight to emergency angiography instead of prioritizing ICU neuro-resuscitation and ruling out non-coronary causes.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0695',
    batchId: 'phase-7a-batch-14',
    title: 'VA-ECMO complications: Harlequin (North-South) syndrome and LV distension/unloading',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Mechanical circulatory support (VA-ECMO) physiology and complications',
    learningObjective: 'Recognize the two signature complications of peripheral femoral VA-ECMO: (1) Harlequin (North-South / differential hypoxaemia) syndrome — hypoxic native LV blood perfusing the right radial artery/brain/coronaries detected ONLY via a RIGHT RADIAL arterial line (treated by optimizing ventilation, increasing ECMO flow, or converting to V-AV ECMO), and (2) LV afterload-induced distension/pulmonary oedema requiring LV venting/unloading (Impella ECPELLA, IABP, or atrial septostomy).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Complication recognition',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '54-year-old man on peripheral femoral-femoral VA-ECMO for fulminant myocarditis whose LV is beginning to recover alongside severe pulmonary oedema.',
    medicalHistory: 'Day 4 on peripheral femoral VA-ECMO (3.8 L/min); LV contractility improving (pulse pressure rose from 8 to 32 mmHg), severe bilateral pulmonary oedema on CXR; SpO2 on left foot is 99%, SpO2 on RIGHT HAND is 74%.',
    clinicalExamination: 'BP 104/72 mmHg (right radial arterial line), right radial PaO2 44 mmHg (SaO2 74%), femoral/left foot SaO2 99%, bilateral pulmonary crackles.',
    clinicalVignette:
      'A 54-year-old man on peripheral femoral-femoral veno-arterial ECMO (VA-ECMO) for fulminant myocarditis shows recovering native left ventricular contractility (arterial pulse pressure widening from 8 to 32 mmHg) alongside severe bilateral pulmonary oedema. Oxygen saturation on his left toe is 99%, whereas his RIGHT RADIAL arterial blood gas reveals PaO2 44 mmHg (SaO2 74%). What is this life-threatening VA-ECMO complication and why is a right radial arterial line mandatory during femoral VA-ECMO?',
    investigations: [
      { label: 'Differential Oxygenation', value: 'Right radial ABG: PaO2 44 mmHg, SaO2 74% (hypoxic!) vs Left foot SpO2 99% (fully oxygenated)', abnormal: true },
      { label: 'ECMO & Lung Status', value: 'Peripheral femoral VA-ECMO, recovering LV ejection (PP 32 mmHg), severe bilateral pulmonary oedema', abnormal: true },
    ],
    options: [
      'Aortic dissection of the descending thoracic aorta; stop VA-ECMO immediately without support',
      'Harlequin (North-South) syndrome / differential hypoxaemia — recovering native LV ejects poorly oxygenated blood (from oedematous lungs) into the aortic root, coronaries, and innominate/right carotid/right radial arteries while retrograde oxygenated femoral ECMO blood only reaches the distal arch/lower body; mandatory RIGHT RADIAL monitoring detects cerebral/coronary hypoxia, treated by optimising ventilator FiO2/PEEP, diuresis/LV unloading, increasing ECMO flow, or converting to V-AV ECMO',
      'Oxygenator membrane failure because lower extremity saturation is 99%',
      'Simple pulse oximeter probe malfunction on the right hand because femoral VA-ECMO always perfuses the brain first',
      'Acute heparin-induced thrombocytopenia causing right radial arterial thrombosis',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In peripheral femoral VA-ECMO, oxygenated blood returns RETROGRADE up the descending aorta, meeting ANTEGRADE blood ejected by the native LV at a "watershed / mixing cloud" zone in the aortic arch! As native LV function recovers while the lungs remain severely oedematous (poor gas exchange), the LV pushes DEOXYGENATED blood directly into the coronary arteries, innominate artery (right carotid + right radial artery!), and cerebral circulation — while the legs stay pink at 99% from the femoral cannula! This is HARLEQUIN (NORTH-SOUTH) SYNDROME (differential hypoxaemia). That is precisely why a RIGHT RADIAL ARTERIAL LINE (closest accessible branch to the aortic root/coronaries/brain!) is MANDATORY in every peripheral VA-ECMO patient! Immediate management includes: (1) Optimize mechanical ventilation (↑FiO2, ↑PEEP, aggressive diuresis/LV unloading to clear pulmonary oedema), (2) Temporarily increase VA-ECMO flow to push the mixing cloud proximally (watching for LV distension), and (3) If refractory, convert to V-AV ECMO (adding a venous return cannula into the IJ/SVC to deliver pre-oxygenated blood into the pulmonary circulation!) or central cannulation.',
    incorrectOptionExplanations: {
      '0': 'Stopping VA-ECMO abruptly in a patient with severe pulmonary oedema causes immediate cardiac arrest.',
      '2': 'Left foot SpO2 of 99% proves the ECMO oxygenator membrane is functioning perfectly — the hypoxia is from native poorly ventilated lungs perfusing the upper body.',
      '3': 'Retrograde femoral VA-ECMO perfuses the LOWER body first and the aortic root/coronaries/right carotid LAST — right radial ABG PaO2 44 mmHg is true life-threatening cerebral/coronary hypoxia!',
      '4': 'Radial thrombosis diminishes pulse waveform amplitude, not selective arterial desaturation with 99% foot saturation.',
    },
    pathophysiology:
      'Antegrade hypoxic blood ejected by a recovering LV through congested lungs collides with retrograde oxygenated femoral ECMO flow in the aortic arch, depriving the myocardium and brain of oxygen while hyper-oxygenating the lower body.',
    clinicalReasoning:
      'Peripheral femoral VA-ECMO + recovering LV + pulmonary oedema + Right Radial SaO2 74% vs Left Foot 99% = Harlequin (North-South) Syndrome -> Optimize vent/PEEP + diurese/unload LV + ↑ECMO flow or convert to V-AV ECMO!',
    clinicalManagementImplications:
      'Watch also for the other hallmark peripheral VA-ECMO hazard: retrograde arterial pressure raises LV afterload, causing aortic valve closure, LV distension, blood stasis/thrombus, and flash pulmonary oedema — treated by LV unloading (Impella ["ECPELLA"], IABP, or atrial septostomy).',
    examinationPearl:
      'Peripheral Femoral VA-ECMO 2 Classic Complications: (1) HARLEQUIN (North-South) Syndrome = Hypoxic upper body (detect ONLY via RIGHT RADIAL arterial line!) when LV recovers + lungs are bad -> Fix lungs/PEEP, ↑flow, or convert to V-AV ECMO! (2) LV Distension (↑retrograde afterload) -> Unload LV (Impella "ECPELLA" / IABP / septostomy)!',
    commonExaminationTrap:
      'Monitoring oxygenation from a femoral or left radial arterial line during peripheral VA-ECMO and missing fatal cerebral/coronary hypoxia (Harlequin syndrome).',
    guidelineIds: [
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0696',
    batchId: 'phase-7a-batch-14',
    title: 'Amiodarone-induced thyrotoxicosis (AIT Type 1 vs Type 2) and multi-organ toxicity surveillance',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Antiarrhythmic drug toxicity and thyroid management',
    learningObjective: 'Differentiate Amiodarone-Induced Thyrotoxicosis Type 1 (iodine-induced hyper-synthesis in underlying nodular goitre/Graves: hypervascular colour Doppler, treated with high-dose thionamides ± potassium perchlorate) from Type 2 (destructive thyroiditis in a normal gland: ABSENT vascularity on colour Doppler, treated with oral corticosteroids/prednisone).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '68-year-old man on chronic amiodarone for VT presenting with recurrent VT, weight loss, suppressed TSH, and an avascular normal-sized thyroid gland.',
    medicalHistory: 'Taking amiodarone 200 mg daily for 2 years; no prior thyroid disease; TSH <0.01 mU/L, free T4 58 pmol/L, TSH-receptor antibodies negative; thyroid colour-flow Doppler ultrasound shows a normal-sized gland with ABSENT internal vascularity.',
    clinicalExamination: 'BP 134/72 mmHg, HR 102 bpm, mild hand tremor, non-tender normal-sized thyroid without bruit.',
    clinicalVignette:
      'A 68-year-old man taking amiodarone 200 mg daily for 2 years for ischaemic VT presents with weight loss, tremor, and breakthrough palpitations. Labs show TSH <0.01 mU/L, markedly elevated free T4 (58 pmol/L), and negative TSH-receptor antibodies. Thyroid colour-flow Doppler ultrasonography reveals a normal-sized homogeneous gland with ABSENT parenchymal vascularity (Pattern 0). What is the underlying mechanism and first-line medical therapy?',
    investigations: [
      { label: 'Thyroid Profile', value: 'TSH <0.01 mU/L, free T4 58 pmol/L, TRAb negative', abnormal: true },
      { label: 'Colour Doppler US', value: 'Normal-sized homogeneous thyroid with ABSENT internal vascularity (Pattern 0)', abnormal: true },
    ],
    options: [
      'AIT Type 1 (Jod-Basedow hyper-synthesis); treat with propylthiouracil monotherapy alone',
      'Amiodarone-induced hypothyroidism; start levothyroxine 100 mcg daily',
      'Factitious thyrotoxicosis unrelated to amiodarone; reassure and observe',
      'AIT Type 2 (amiodarone-induced destructive thyroiditis releasing preformed hormone from a normal avascular gland); treat first-line with oral CORTICOSTEROIDS (e.g., prednisone 30–40 mg/day tapered over 2–3 months) while coordinating with cardiology/endocrinology on amiodarone continuation vs withdrawal',
      'Administer urgent radioactive iodine (I-131) ablation immediately',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Amiodarone contains ~37% iodine by weight (a single 200 mg tablet delivers ~75 mg organic iodine — >100× daily dietary needs!) and causes two distinct forms of thyrotoxicosis:\n- AIT TYPE 1 (Jod-Basedow phenomenon): Iodine-driven excess hormone SYNTHESIS in a pre-existing autonomous nodular goitre or latent Graves disease -> INCREASED vascularity on colour Doppler -> Treat with high-dose THIONAMIDES (carbimazole/methimazole ± potassium perchlorate).\n- AIT TYPE 2 (Destructive thyroiditis — much more common in iodine-replete countries!): Direct cytotoxic amiodarone disruption of normal thyroid follicles dumping preformed T4/T3 into the blood -> Normal gland with ABSENT vascularity on colour Doppler and negative TRAb -> Treat FIRST-LINE with ORAL CORTICOSTEROIDS (prednisone 30–40 mg/day) to halt destructive inflammation! (If uncertain/mixed Type 1+2, combine thionamide + prednisone!)',
    incorrectOptionExplanations: {
      '0': 'Absent vascularity on colour Doppler in a normal gland with negative TRAb defines AIT Type 2 (destructive thyroiditis), which responds poorly to thionamides alone because preformed hormone is leaking rather than being newly synthesized.',
      '1': 'Suppressed TSH (<0.01) with markedly elevated free T4 (58 pmol/L) is overt thyrotoxicosis, not hypothyroidism (note: amiodarone-induced hypothyroidism is simply treated with levothyroxine while continuing amiodarone!).',
      '2': 'Untreated AIT precipitates refractory VT/AF storm and high-output heart failure.',
      '4': 'Radioactive iodine (I-131) uptake is near zero due to massive iodine saturation from amiodarone and destructive thyroiditis, making I-131 completely ineffective.',
    },
    pathophysiology:
      'Direct amiodarone and desethylamiodarone cytotoxicity lyses normal thyroid follicular epithelium, releasing stored colloid T4/T3 into the circulation without active hormone synthesis or hyperaemia.',
    clinicalReasoning:
      'Chronic amiodarone + TSH <0.01, high fT4 + Normal thyroid + Negative TRAb + ABSENT vascularity on colour Doppler = AIT Type 2 (Destructive Thyroiditis) -> Oral Prednisone 30–40 mg/d!',
    clinicalManagementImplications:
      'Because amiodarone has a massive terminal half-life of 40–100 days, stopping amiodarone does NOT rapidly cure AIT — and stopping it abruptly in an unstable VT patient can worsen arrhythmias before thyroid hormone falls! Remember baseline + 6-monthly surveillance for amiodarone: TFTs, LFTs, PFTs/CXR (DLCO), ECG (QTc).',
    examinationPearl:
      'Amiodarone Thyroid Cheat Sheet: Hypothyroidism -> Keep amiodarone + add Levothyroxine! AIT Type 1 (Goitre/Graves, ↑Doppler vascularity) -> Thionamides (Methimazole/Carbimazole)! AIT Type 2 (Normal gland, ABSENT Doppler vascularity = destructive) -> PREDNISONE! Mixed/Unclear -> BOTH!',
    commonExaminationTrap:
      'Treating avascular AIT Type 2 destructive thyroiditis with methimazole monotherapy or radioactive iodine.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0697',
    batchId: 'phase-7a-batch-14',
    title: 'Brockenbrough-Braunwald-Morrow sign on invasive LV-aortic pressure tracing in obstructive HCM',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Dynamic LVOT obstruction invasive waveforms',
    learningObjective: 'Recognize the Brockenbrough-Braunwald-Morrow sign on simultaneous LV and aortic pressure tracings after a premature ventricular contraction (PVC): in dynamic obstructive HCM, post-extrasystolic potentiation INCREASES LV systolic pressure and LVOT gradient while DECREASING aortic pulse pressure (whereas fixed valvular AS increases BOTH LV pressure and aortic pulse pressure).',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '52-year-old man undergoing invasive simultaneous LV and ascending aortic pressure recording showing a spontaneous PVC.',
    medicalHistory: 'Loud dynamic systolic murmur, asymmetric septal hypertrophy; baseline LV 165/18 mmHg, Ao 125/74 mmHg (gradient 40 mmHg, aortic pulse pressure 51 mmHg).',
    clinicalExamination: 'BP 125/74 mmHg, HR 66 bpm, spike-and-dome carotid contour.',
    clinicalVignette:
      'During simultaneous left ventricular and ascending aortic catheterisation in a 52-year-old man, baseline pressures are LV 165/18 mmHg and Ao 125/74 mmHg (gradient 40 mmHg, aortic pulse pressure 51 mmHg). Immediately following a spontaneous premature ventricular contraction (PVC) and compensatory pause, the post-extrasystolic beat shows LV systolic pressure jumping to 220 mmHg, Ao pressure changing to 108/70 mmHg (aortic pulse pressure FALLS from 51 to 38 mmHg, with a "spike-and-dome" aortic contour), and the LV–aortic gradient surging from 40 to 112 mmHg. What is this classic haemodynamic sign and what does it diagnose?',
    investigations: [
      { label: 'Post-PVC Beat', value: 'LVSP surges 165 -> 220 mmHg, LV–Ao gradient surges 40 -> 112 mmHg, Aortic pulse pressure FALLS 51 -> 38 mmHg ("spike-and-dome")', abnormal: true },
    ],
    options: [
      'Brockenbrough-Braunwald-Morrow sign — diagnostic of DYNAMIC left ventricular outflow tract obstruction (obstructive hypertrophic cardiomyopathy), distinguishing it from fixed valvular aortic stenosis where post-PVC aortic pulse pressure INCREASES',
      'Severe fixed calcific valvular aortic stenosis because the transvalvular gradient rose after a PVC',
      'Severe acute aortic regurgitation because aortic diastolic pressure fell by 4 mmHg',
      'Pulsus alternans indicating end-stage dilated cardiomyopathy',
      'Catheter damping artifact in the ascending aorta',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Following a PVC and compensatory pause, intracellular calcium accumulation triggers strong post-extrasystolic contractility potentiation alongside longer diastolic filling. In FIXED valvular aortic stenosis, this stronger contraction raises LV systolic pressure, transvalvular gradient, AND forward stroke volume — so AORTIC PULSE PRESSURE INCREASES! In contrast, in DYNAMIC OBSTRUCTIVE HCM, the post-PVC hypercontractile surge violently pulls the anterior mitral leaflet against the hypertrophied septum (severe SAM), acutely choking off the LVOT in mid-systole — causing LVSP and LVOT gradient to skyrocket (165 -> 220; ΔP 40 -> 112 mmHg) WHILE AORTIC PULSE PRESSURE PARADOXICALLY FALLS (51 -> 38 mmHg) with a classic "spike-and-dome" arterial tracing! This is the pathognomonic BROCKENBROUGH-BRAUNWALD-MORROW SIGN!',
    incorrectOptionExplanations: {
      '1': 'In fixed valvular AS, the gradient rises post-PVC too, BUT aortic pulse pressure INCREASES (does NOT drop!) because the orifice is fixed rather than dynamically collapsing.',
      '2': 'Aortic regurgitation produces a wide aortic pulse pressure that widens further after a pause, not a narrowing pulse pressure with a 112 mmHg systolic LV–Ao gradient.',
      '3': 'Pulsus alternans is beat-to-beat alternating pulse amplitude in regular sinus rhythm due to severe LV failure, not a post-PVC dynamic gradient surge.',
      '4': 'A spike-and-dome contour with a 112 mmHg gradient specifically on the post-PVC beat is true dynamic obstruction, not catheter damping.',
    },
    pathophysiology:
      'Post-extrasystolic calcium-driven hypercontractility narrows the subaortic outflow tract and accelerates Venturi/drag forces on the anterior mitral leaflet, intensifying SAM and cutting late-systolic forward stroke volume.',
    clinicalReasoning:
      'Post-PVC beat: ↑↑LVSP (165->220) + ↑↑Gradient (40->112) + PARADOXICAL DROP in Aortic Pulse Pressure (51->38) + Spike-and-Dome = Brockenbrough-Braunwald-Morrow Sign -> Obstructive HCM!',
    clinicalManagementImplications:
      'For the exact same reason, positive inotropes (dobutamine, digoxin), preload depletion (diuretics), and afterload reduction (nitrates/ACEi) worsen obstructive HCM, whereas beta-blockers, verapamil, disopyramide, and mavacamten blunt hypercontractility and open the LVOT.',
    examinationPearl:
      'Brockenbrough-Braunwald-Morrow Sign (Post-PVC Beat): Obstructive HCM = ↑LVSP + ↑↑Gradient + ↓AORTIC PULSE PRESSURE (+ spike-and-dome)! Fixed Valvular AS = ↑LVSP + ↑Gradient + ↑AORTIC PULSE PRESSURE!',
    commonExaminationTrap:
      'Thinking any rise in LV–aortic gradient after a PVC indicates obstructive HCM (the gradient rises in fixed AS too — the defining discriminator is the DROP in aortic pulse pressure!).',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0698',
    batchId: 'phase-7a-batch-14',
    title: 'Invasive haemodynamic differentiation of pre-capillary, isolated post-capillary (IpcPH), and combined post- and pre-capillary PH (CpcPH)',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Pulmonary hypertension haemodynamic classification (2022 ESC/ERS & 2024 WSPH)',
    learningObjective: 'Apply the updated 2022 ESC/ERS & 2024 WSPH haemodynamic definitions: PH = mPAP >20 mmHg; Pre-capillary = PAWP ≤15 & PVR >2 WU; Isolated post-capillary (IpcPH) = PAWP >15 & PVR ≤2 WU; Combined post- and pre-capillary (CpcPH) = PAWP >15 & PVR >2 WU.',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '73-year-old woman with long-standing HFpEF undergoing right heart catheterisation for severe pulmonary hypertension.',
    medicalHistory: 'Hypertension, AF, HFpEF (LVEF 60%), severe dyspnoea; RHC shows mPAP 44 mmHg, PAWP 22 mmHg, Fick cardiac output 4.0 L/min.',
    clinicalExamination: 'BP 134/78 mmHg, HR 78 bpm, JVP elevated, bilateral ankle oedema.',
    clinicalVignette:
      'A 73-year-old woman with HFpEF undergoes resting supine right heart catheterisation. Measured haemodynamics are: mPAP = 44 mmHg, end-expiratory PAWP = 22 mmHg, RA pressure = 14 mmHg, and Fick cardiac output = 4.0 L/min. Calculate her pulmonary vascular resistance (PVR) and classify her pulmonary hypertension haemodynamic phenotype under the 2022 ESC/ERS and 2024 WSPH definitions.',
    investigations: [
      { label: 'Right Heart Cath', value: 'mPAP 44 mmHg, PAWP 22 mmHg, RAP 14 mmHg, CO 4.0 L/min', abnormal: true },
    ],
    options: [
      'PVR = 11.0 WU; Pre-capillary pulmonary arterial hypertension (Group 1 PAH)',
      'PVR = 5.5 WU; Isolated post-capillary pulmonary hypertension (IpcPH)',
      'PVR = 2.0 WU; Normal pulmonary circulation',
      'PVR = 5.5 WU ([44 − 22] / 4.0); Combined post- and pre-capillary pulmonary hypertension (CpcPH: mPAP >20 mmHg, PAWP >15 mmHg, AND PVR >2.0 WU) — note that routine PAH-targeted vasodilators are NOT recommended (Class III) in Group 2 HF-PH',
      'PVR = 1.5 WU; Exercise-induced pulmonary hypertension',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Step-by-step haemodynamic calculation:\n1. Transpulmonary Gradient (TPG) = mPAP − PAWP = 44 − 22 = 22 mmHg.\n2. Pulmonary Vascular Resistance (PVR) = (mPAP − PAWP) / CO = 22 / 4.0 = 5.5 Wood Units (WU)!\n3. Updated 2022 ESC/ERS & 2024 WSPH Definitions (note the LOWERED cutoffs: mPAP >20 mmHg [was ≥25] and PVR >2.0 WU [was >3.0]!):\n   - Pre-capillary PH: mPAP >20, PAWP ≤15, PVR >2.0 WU\n   - Isolated Post-capillary PH (IpcPH): mPAP >20, PAWP >15, PVR ≤2.0 WU\n   - COMBINED Post- and Pre-capillary PH (CpcPH): mPAP >20, PAWP >15, PVR >2.0 WU -> Met here (mPAP 44, PAWP 22, PVR 5.5 WU)!\nCrucially, under the 2022 ESC/ERS PH Guidelines, PAH-approved drugs (ERAs, PDE5i, riociguat, prostacyclins) are Class III (NOT recommended) in Group 2 PH associated with left heart disease (causing fluid retention/pulmonary oedema), with focus strictly on optimizing HFpEF therapy and decongestion (and referring severe CpcPH [PVR >5 WU] to PH centres for individualized evaluation/trials)!',
    incorrectOptionExplanations: {
      '0': '11.0 WU mistakenly divides mPAP alone (44 / 4.0) without subtracting PAWP (22 mmHg), and PAWP 22 (>15) rules out isolated pre-capillary PAH.',
      '1': 'IpcPH requires PVR ≤2.0 WU; a PVR of 5.5 WU (>2.0 WU) with PAWP >15 mmHg defines Combined Post- and Pre-capillary PH (CpcPH).',
      '2': 'mPAP 44, PAWP 22, and PVR 5.5 WU are severely abnormal.',
      '4': 'PVR is (44 − 22) / 4.0 = 5.5 WU, not 1.5 WU.',
    },
    pathophysiology:
      'Chronic passive elevation of left atrial and pulmonary venous pressure triggers secondary reactive pulmonary arteriolar vasoconstriction and intimal/medial remodelling (raising PVR >2–5 WU on top of elevated PAWP).',
    clinicalReasoning:
      'mPAP 44 (>20) + PAWP 22 (>15) + PVR = (44−22)/4.0 = 5.5 WU (>2.0) -> Combined Post- and Pre-Capillary PH (CpcPH) -> Optimize HFpEF/decongestion; NO routine PAH vasodilators (Class III)!',
    clinicalManagementImplications:
      'Always measure PAWP at END-EXPIRATION (when intrathoracic pressure approaches zero, avoiding respiratory averaging artifacts in obese/COPD patients — though in severe COPD with large swings, averaging over respiratory cycles is discussed in ESC/ERS guidelines).',
    examinationPearl:
      '2022 ESC/ERS & 2024 WSPH PH Thresholds ("20 / 15 / 2"): PH = mPAP >20 mmHg! Pre-capillary = PAWP ≤15 & PVR >2 WU! IpcPH = PAWP >15 & PVR ≤2 WU! CpcPH = PAWP >15 & PVR >2 WU! PVR = (mPAP − PAWP) / CO! Group 2 HF-PH = NO routine PAH drugs (Class III)!',
    commonExaminationTrap:
      'Forgetting to subtract PAWP from mPAP when calculating PVR, or using the outdated pre-2022 PVR >3.0 WU cutoff.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0699',
    batchId: 'phase-7a-batch-14',
    title: 'Pulmonary Artery Pulsatility Index (PAPi) and CPO for right ventricular failure assessment in cardiogenic shock',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Cardiogenic shock invasive haemodynamic indices (CPO and PAPi)',
    learningObjective: 'Calculate and interpret Cardiac Power Output (CPO = [MAP × CO] / 451; severe shock <0.6 W) and Pulmonary Artery Pulsatility Index (PAPi = [PASP − PADP] / RAP; severe RV failure <0.9–1.0 in acute MI / <1.85 pre-LVAD) to guide targeted right-sided vs biventricular mechanical support.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '62-year-old man with inferior/RV STEMI complicated by refractory cardiogenic shock undergoing pulmonary artery catheterisation.',
    medicalHistory: 'Proximal RCA primary PCI 3 hours ago; remains hypotensive on norepinephrine + dobutamine; MAP 58 mmHg, CO 3.1 L/min, PA pressure 28/16 mmHg, RA pressure 20 mmHg, PAWP 11 mmHg.',
    clinicalExamination: 'BP 76/49 mmHg (MAP 58), HR 104 bpm, JVP 20 cm, clear lung fields, oliguria, lactate 5.4 mmol/L.',
    clinicalVignette:
      'A 62-year-old man remains in refractory cardiogenic shock 3 hours after primary PCI of a proximal RCA occlusion (inferior/RV STEMI). Pulmonary artery catheterisation reveals: MAP = 58 mmHg, cardiac output = 3.1 L/min, PA pressure = 28/16 mmHg, RA pressure = 20 mmHg, and PAWP = 11 mmHg. Calculate his Cardiac Power Output (CPO = [MAP × CO] / 451) and Pulmonary Artery Pulsatility Index (PAPi = [PASP − PADP] / RAP), and identify the dominant failing ventricle.',
    investigations: [
      { label: 'PA Catheter Data', value: 'MAP 58 mmHg, CO 3.1 L/min, PA 28/16 mmHg, RAP 20 mmHg, PAWP 11 mmHg (RAP/PAWP ratio 1.82)', abnormal: true },
    ],
    options: [
      'CPO = 0.85 W (normal), PAPi = 2.4 (normal RV); isolated distributive vasoplegia',
      'CPO = 0.40 W (<0.6 W = severe cardiogenic shock) AND PAPi = 0.60 ([28 − 16] / 20; <0.9 = severe acute RIGHT VENTRICULAR failure, reinforced by RAP 20 > PAWP 11 with RAP/PAWP 1.82) — contraindicating isolated left-sided Impella CP (which requires RV preload) and indicating right-sided/biventricular support (e.g., Impella RP / ProtekDuo or VA-ECMO) + inotropy',
      'CPO = 0.40 W, PAPi = 1.4 (normal RV); isolated LV failure best treated with Impella CP alone',
      'CPO = 1.20 W, PAPi = 0.60; administer 3 L rapid normal saline boluses because RAP is 20 mmHg',
      'CPO = 0.20 W, PAPi = 3.5; start high-dose IV nitroglycerin',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Step-by-step shock haemodynamic indices:\n1. Cardiac Power Output (CPO) = (MAP × CO) / 451 = (58 × 3.1) / 451 = 179.8 / 451 = 0.40 Watts! (Normal ≥0.8–1.0 W; CPO <0.60 W is the strongest invasive predictor of in-hospital mortality in cardiogenic shock!)\n2. Pulmonary Artery Pulsatility Index (PAPi) = (PASP − PADP) / RAP = (28 − 16) / 20 = 12 / 20 = 0.60! (A PAPi <0.9 in acute MI shock — or <1.85 before LVAD — plus RAP/PAWP >0.8 [here 20/11 = 1.82!] confirms SEVERE ACUTE RIGHT VENTRICULAR FAILURE!)\n3. Clinical implication: Placing an isolated left-sided Impella CP into a severe RV-failure patient fails because the failing RV cannot deliver preload across the lungs to the LV (causing suction alarms and collapse!), AND giving massive fluids when RAP is already 20 mmHg overdistends the RV further! Right-sided mechanical support (Impella RP, ProtekDuo RVAD) or VA-ECMO alongside inotropes (dobutamine/milrinone + norepinephrine) and pulmonary vasodilators (inhaled NO) is required!',
    incorrectOptionExplanations: {
      '0': 'Both CPO (0.40 W) and PAPi (0.60) are severely depressed.',
      '2': 'PAPi is (28 − 16) / 20 = 0.60 (severe RV failure), NOT 1.4; isolated LV Impella CP will experience severe suction events without RV output.',
      '3': 'CPO is 0.40 W (not 1.20 W), and fluid boluses when RAP is already 20 mmHg (well above optimal RV filling ~10–14 mmHg!) worsen RV dilatation, tricuspid regurgitation, and leftward septal shift!',
      '4': 'Nitrates venodilate and catastrophically drop preload and systemic pressure in acute RV infarction shock.',
    },
    pathophysiology:
      'Ischaemic RV necrosis abolishes RV systolic pulse generation (narrow PA pulse pressure 28−16 = 12 mmHg) while damming venous blood upstream (RAP 20 mmHg), starving the LV of preload (PAWP 11 mmHg) and collapsing systemic CPO.',
    clinicalReasoning:
      'CPO = (58 × 3.1)/451 = 0.40 W (<0.6 W = severe shock)! PAPi = (28−16)/20 = 0.60 (<0.9 = severe RV failure)! RAP/PAWP = 20/11 = 1.82! -> RV-predominant shock -> Avoid excess fluids (>RAP 15) & avoid isolated LV Impella -> RV MCS (Impella RP/ProtekDuo) or VA-ECMO!',
    clinicalManagementImplications:
      'Early pulmonary artery catheterisation in SCAI Stage C–E cardiogenic shock (especially inferior/RV MI or mixed shock) accurately phenotypes LV vs RV vs biventricular failure and guides MCS device selection.',
    examinationPearl:
      'Cardiogenic Shock Golden Formulas: CPO = (MAP × CO) / 451 (Severe shock <0.6 W)! PAPi = (PASP − PADP) / RAP (Acute MI RV failure <0.9; Pre-LVAD RV failure <1.85)! RAP/PAWP >0.8 also signals RV failure! Beware: Once RAP >15 mmHg in RV MI, STOP giving fluids!',
    commonExaminationTrap:
      'Pushing more IV fluid boluses in RV infarction when RAP is already 20 mmHg, or choosing isolated left-sided Impella CP when PAPi is 0.60.',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0700',
    batchId: 'phase-7a-batch-14',
    title: 'Mitral stenosis invasive haemodynamics: PAWP vs direct LA pressure phase delay and true transmitral gradient',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Mitral stenosis catheterisation waveforms and artifacts',
    learningObjective: 'Recognize the classic technical pitfall when using Pulmonary Artery Wedge Pressure (PAWP) instead of direct transseptal LA pressure to measure the mitral stenosis gradient: PAWP has a ~50–100 ms phase delay and damping relative to direct LA pressure, causing significant OVERESTIMATION of the transmitral diastolic gradient unless the PAWP tracing is properly time-aligned (v-wave peak bisected by LV downstroke) and confirmed as true wedge by oximetry (>95% saturation).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '58-year-old woman with rheumatic mitral stenosis undergoing simultaneous PAWP and LV pressure catheterisation.',
    medicalHistory: 'Discordant TTE mean mitral gradient (7 mmHg) vs cath lab unshifted PAWP–LV gradient (15 mmHg); heart rate 84 bpm.',
    clinicalExamination: 'BP 118/72 mmHg, HR 84 bpm, mid-diastolic rumble.',
    clinicalVignette:
      'A 58-year-old woman with rheumatic mitral stenosis has discordant findings between transthoracic echocardiography (mean transmitral gradient 7 mmHg, MVA 1.6 cm²) and invasive simultaneous PAWP–LV catheterisation (computer-calculated mean gradient 15 mmHg). On reviewing the raw simultaneous LV and PAWP tracings, you notice that the peak of the PAWP v-wave falls well to the RIGHT (80 ms AFTER) the descending limb of the LV pressure curve, and the wedge tracing is overdamped. What explains the large discrepancy between the echo and cath gradients?',
    investigations: [
      { label: 'Simultaneous LV–PAWP Tracing', value: 'Unshifted PAWP–LV gradient = 15 mmHg vs Echo 7 mmHg; PAWP v-wave peak is delayed 80 ms to the RIGHT of the LV downstroke', abnormal: true },
    ],
    options: [
      'Transthoracic echocardiography always underestimates mitral stenosis gradients by 50% due to pressure recovery',
      'Unshifted PAWP–LV gradient OVERESTIMATES true mitral stenosis severity because retrograde transmission through the pulmonary capillary bed introduces a ~50–100 ms time/phase delay (shifting the PAWP v-wave rightward past the LV downstroke and artificially inflating the diastolic area between curves) — requiring leftward phase-alignment of PAWP (or direct transseptal LA pressure) AND wedge oximetry confirmation (>95% SaO2) to exclude an underwedged hybrid PA tracing',
      'PAWP phase delay UNDERESTIMATES the true transmitral gradient, meaning her mitral stenosis is actually critical (>25 mmHg)',
      'Left ventricular catheter damping caused the v-wave to move leftward',
      'Simultaneous femoral artery and PAWP tracings should be substituted for LV pressure',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Measuring the transmitral gradient using simultaneous PAWP and LV pressure introduces TWO major classic cath-lab artifacts that OVERESTIMATE mitral stenosis severity (frequently by 30–50%!): (1) PHASE DELAY: Because the pressure pulse must travel backward through the pulmonary veins and capillaries to the wedged balloon catheter, the PAWP waveform lags ~50–100 ms behind direct LA pressure — shifting the tall v-wave rightward into early LV diastole and massively inflating the shaded area between PAWP and LV pressure! Shifting the PAWP tracing LEFTWARD so the peak of the v-wave is bisected by the LV pressure downstroke corrects this phase artifact (though direct transseptal LA pressure remains the true gold standard!). (2) UNDERWEDGING / HYBRID PA TRACING: If the balloon is incompletely wedged, pulmonary artery pressure bleeds into the tracing, artificially elevating PAWP — always verify true wedge position by aspirating arterialized blood (SaO2 ≥95%)!',
    incorrectOptionExplanations: {
      '0': 'Doppler echocardiography directly measures instantaneous transmitral velocity without capillary phase delay and is usually more accurate than unshifted PAWP–LV tracings.',
      '2': 'PAWP phase delay and underwedging OVERESTIMATE (never underestimate!) the transmitral gradient.',
      '3': 'The v-wave is delayed RIGHTWARD (late) due to pulmonary capillary transmission lag of the PAWP catheter, not leftward.',
      '4': 'Femoral arterial pressure cannot measure LV diastolic pressure.',
    },
    pathophysiology:
      'Retrograde pulse-wave propagation across compliant pulmonary veins and capillaries delays the PAWP tracing by 50–100 ms relative to instantaneous LV relaxation, creating an artificial diastolic pressure separation.',
    clinicalReasoning:
      'Echo MG 7 mmHg vs Unshifted PAWP–LV MG 15 mmHg + v-wave peak shifted 80 ms RIGHT of LV downstroke -> Classic PAWP phase delay OVERESTIMATION -> Phase-align PAWP leftward (bisect v-wave peak with LV downstroke) + verify wedge SaO2 ≥95% (or do direct transseptal LA pressure)!',
    clinicalManagementImplications:
      'Never refer a patient for mitral valve surgery or balloon commissurotomy based solely on an unshifted, unverified PAWP–LV gradient that disagrees sharply with quality Doppler echocardiography.',
    examinationPearl:
      'Mitral Stenosis Cath Lab Pitfall: Unshifted PAWP–LV ALWAYS OVERESTIMATES the transmitral gradient due to 50–100 ms capillary PHASE DELAY (v-wave shifted RIGHT of LV downstroke) or UNDERWEDGING! Fix: Shift PAWP LEFT so LV downstroke bisects v-wave peak + Confirm true wedge with SaO2 ≥95% (or direct transseptal LA)!',
    commonExaminationTrap:
      'Assuming unshifted PAWP–LV catheterisation is automatically superior to Doppler echocardiography or thinking PAWP delay underestimates the gradient.',
    guidelineIds: [
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),
];
