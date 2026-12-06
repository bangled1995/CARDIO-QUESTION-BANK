/**
 * Protected Server-Side General Cardiology Question Bank — Batch 1C (GC-0026 to GC-0038)
 * Categories: Advanced Cardiac Imaging (2), Interventional Cardiology (3),
 * Preventive Cardiology & Dyslipidaemia (2), Hypertension (2),
 * Pulmonary Hypertension (2), Adult Congenital Heart Disease (2).
 * Strictly server-only unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_01C: CardiologyQuestion[] = [
  // GC-0026 | Advanced cardiac imaging | Advanced | correctIndex 0
  buildGeneralCardiologyQuestion({
    id: 'GC-0026',
    batchId: 'phase-7a-batch-01',
    title: 'Cardiac MRI LGE Pattern Differentiation in MINOCA Presentation',
    category: 'Advanced cardiac imaging',
    subcategory: 'CMR LGE ischaemic vs non-ischaemic patterns & Lake Louise criteria',
    learningObjective:
      'Differentiate non-ischaemic acute myocarditis from ischaemic myocardial infarction using CMR late gadolinium enhancement distribution and parametric T1/T2 mapping.',
    difficulty: 'Advanced',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    patientDemographics: '31-year-old man presenting with acute chest pain and elevated troponin after viral illness',
    medicalHistory: 'Upper respiratory tract infection 10 days ago; no cardiovascular risk factors; unobstructed coronary arteries on urgent invasive angiography.',
    clinicalExamination:
      'Afebrile, BP 118/72 mmHg, HR 78 bpm regular, normal heart sounds, clear chest.',
    clinicalVignette:
      'A 31-year-old man presents with acute pleuritic-to-pressure chest pain 10 days after a viral illness. High-sensitivity troponin I peaks at 6,400 ng/L, and invasive coronary angiography shows completely normal epicardial coronary arteries. Cardiac MRI performed on day 3 reveals preserved LVEF (58%), patchy subepicardial late gadolinium enhancement in the basal and mid-inferolateral wall sparing the subendocardium, elevated native T1 (1,140 ms at 1.5T), and prolonged T2 relaxation time (64 ms) in the same region. What is the most likely diagnosis?',
    investigations: [
      { parameter: 'Peak hs-cTnI', siValue: '6,400 ng/L', conventionalValue: '6.4 ng/mL', referenceRange: '<16 ng/L', flag: 'Critical' },
      { parameter: 'CMR LGE distribution', siValue: 'Patchy subepicardial inferolateral LGE sparing subendocardium', flag: 'High' },
      { parameter: 'CMR native T1 / T2 (1.5T)', siValue: '1,140 ms / 64 ms', referenceRange: '<1,050 ms / <55 ms', flag: 'High' },
    ],
    options: [
      'Acute non-ischaemic myocarditis satisfying updated 2018 Lake Louise CMR criteria',
      'Transmural myocardial infarction due to recanalised LCx occlusion',
      'Classic Takotsubo (stress) cardiomyopathy',
      'Cardiac transthyretin amyloidosis',
      'Right ventricular arrhythmogenic cardiomyopathy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The updated 2018 Lake Louise CMR criteria require at least one T2-based criterion (myocardial oedema: elevated T2 mapping 64 ms) AND at least one T1-based criterion (non-ischaemic myocardial injury: elevated native T1 1,140 ms and subepicardial LGE sparing the subendocardium in the classic inferolateral wall). This yields high diagnostic specificity for acute myocarditis in a MINOCA presentation.',
    incorrectOptionExplanations: {
      '1': 'Ischaemic infarction ALWAYS involves the subendocardium first ("wavefront phenomenon") and conforms to a coronary arterial territory, whereas subendocardial sparing excludes ischaemic infarction.',
      '2': 'Takotsubo cardiomyopathy typically presents in postmenopausal women with apical/mid-ventricular ballooning, extensive myocardial oedema, and ABSENT dense LGE.',
      '3': 'Cardiac amyloidosis shows global subendocardial/transmural LGE with abnormal gadolinium kinetics (dark blood pool, inability to null myocardium) and markedly elevated ECV, not focal inferolateral subepicardial LGE with acute T2 oedema.',
      '4': 'ARVC predominantly affects RV dilatation, regional RV dyskinesia, and fibrofatty RV/LV replacement without acute viral inferolateral T2 oedema.',
    },
    pathophysiology:
      'Viral or immune-mediated myocyte necrosis triggers subepicardial interstitial oedema (elevated T2) and extracellular expansion allowing gadolinium accumulation (elevated native T1 and non-ischaemic subepicardial LGE).',
    clinicalReasoning:
      'Subendocardial sparing = non-ischaemic injury; T2 elevation (oedema) + T1/subepicardial LGE (injury) = 2018 Lake Louise positive acute myocarditis.',
    clinicalManagementImplications:
      'Avoid NSAIDs if myocardial injury predominates without pericardial pain, advise temporary abstinence from competitive/moderate-to-high-intensity exercise (typically 3–6 months per 2025 ESC Myocarditis/Pericarditis Guidelines pending follow-up resolution), and monitor for arrhythmias.',
    examinationPearl:
      'Ischaemic LGE ALWAYS starts in the subendocardium; subepicardial or mid-wall LGE with subendocardial sparing signifies non-ischaemic pathology (myocarditis, sarcoidosis, DCM).',
    commonExaminationTrap:
      'Misdiagnosing subepicardial inferolateral LGE as a lateral myocardial infarction simply because hs-cTnI is markedly elevated.',
    guidelineIds: [
      { id: 'lake-louise-2018-myocarditis-cmr' },
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-luetkens-2019-llc'],
    relatedModuleLinks: ['cmr'],
  }),

  // GC-0027 | Advanced cardiac imaging | Specialist | correctIndex 1
  buildGeneralCardiologyQuestion({
    id: 'GC-0027',
    batchId: 'phase-7a-batch-01',
    title: 'CAD-RADS 2.0 Reporting with Plaque Burden and High-Risk Plaque Modifiers',
    category: 'Advanced cardiac imaging',
    subcategory: 'Coronary CTA interpretation and CAD-RADS 2.0',
    learningObjective:
      'Assign accurate CAD-RADS 2.0 stenosis categories plus P (plaque burden), HRP (high-risk plaque), and I (ischaemia) modifiers and translate them into clinical management.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'International / General',
    patientDemographics: '58-year-old man with atypical exertional chest discomfort',
    medicalHistory: 'Hypertension, hyperlipidaemia, ex-smoker; not yet on statin therapy.',
    clinicalExamination:
      'BP 132/80 mmHg, HR 62 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 58-year-old man with stable atypical chest pain undergoes coronary CT angiography. Imaging demonstrates a 60% diameter stenosis in the proximal LAD containing low-attenuation plaque (<30 HU), positive remodelling (remodelling index 1.28), and the napkin-ring sign, with a total Agatston calcium score of 210 (moderate overall plaque burden). CT-derived FFR (CT-FFR) measured 2 cm distal to the proximal LAD lesion is 0.74. Under CAD-RADS 2.0 (2022 SCCT/ACC/ACR/NASCI), what is the exact classification and management implication?',
    investigations: [
      { parameter: 'Proximal LAD maximal stenosis', siValue: '60% diameter stenosis', referenceRange: '0%', flag: 'High' },
      { parameter: 'Plaque features', siValue: 'Low-attenuation (<30 HU), positive remodelling (RI 1.28), napkin-ring sign', flag: 'Critical' },
      { parameter: 'Agatston CAC score', siValue: '210 AU (moderate plaque burden)', referenceRange: '0 AU', flag: 'High' },
      { parameter: 'Distal LAD CT-FFR', siValue: '0.74', referenceRange: '>0.80', flag: 'Critical' },
    ],
    options: [
      'CAD-RADS 2/P1/I-; reassurance and defer statin therapy',
      'CAD-RADS 3/P2/HRP/I+; intensive preventive therapy (high-intensity statin + aspirin) and consider invasive coronary angiography given haemodynamically significant proximal LAD ischaemia (CT-FFR ≤0.75) and high-risk plaque',
      'CAD-RADS 4B/P4/N; immediate emergency fibrinolysis',
      'CAD-RADS 3/P2 only; HRP modifier is omitted whenever CT-FFR is reported',
      'CAD-RADS 5/P3/E; chronic total occlusion requiring immediate CABG',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Under CAD-RADS 2.0: 50–69% stenosis = CAD-RADS 3; Agatston score 101–300 (moderate plaque burden) = P2; ≥2 vulnerable plaque features (low-attenuation <30 HU, positive remodelling ≥1.1, spotty calcification, napkin-ring sign — here 3 are present) = HRP modifier; CT-FFR ≤0.75 (0.74) = I+ (positive lesion-specific ischaemia). Together, CAD-RADS 3/P2/HRP/I+ mandates intensive preventive therapy (statin/antiplatelet) and consideration of invasive angiography/revascularisation for symptomatic haemodynamically significant proximal LAD disease.',
    incorrectOptionExplanations: {
      '0': 'CAD-RADS 2 represents 25–49% stenosis, P1 is CAC 1–100, and CT-FFR 0.74 is positive (I+), not negative.',
      '2': 'CAD-RADS 4B denotes ≥50% left main or ≥70% three-vessel disease, P4 is extensive plaque (CAC >1,000), and N means non-diagnostic.',
      '3': 'In CAD-RADS 2.0, HRP is independently reported alongside P and I modifiers because high-risk plaque confers elevated ACS risk beyond luminal stenosis alone (SCOT-HEART).',
      '4': 'CAD-RADS 5 denotes 100% total occlusion, not 60% stenosis.',
    },
    pathophysiology:
      'Low-attenuation lipid-rich necrotic core (<30 HU), outward positive remodelling, and napkin-ring sign identify thin-cap fibroatheromas prone to rupture; CT-FFR ≤0.75 confirms haemodynamic flow limitation across the lesion.',
    clinicalReasoning:
      'Decode each CAD-RADS 2.0 component systematically: 50–69% -> 3; CAC 101–300 -> P2; ≥2 vulnerable features -> HRP; CT-FFR ≤0.75 -> I+.',
    clinicalManagementImplications:
      'Start high-intensity statin and anti-anginal/antiplatelet GDMT immediately; discuss invasive angiography given positive CT-FFR (0.74) in the proximal LAD with high-risk plaque features.',
    examinationPearl:
      'CAD-RADS 2.0 HRP requires ≥2 of 4 CT plaque features: Positive remodelling, Low-attenuation plaque (<30 HU), Spotty calcification, or Napkin-ring sign.',
    commonExaminationTrap:
      'Confusing CAD-RADS 3 (50–69% moderate stenosis) with CAD-RADS 4A (70–99% severe stenosis) or forgetting P2 corresponds to CAC 101–300.',
    guidelineIds: [
      { id: 'scct-acc-aha-2022-cadrads2' },
      { id: 'scct-2021-plaque-cac-consensus' },
    ],
    trialIds: ['study-scot-heart-5yr', 'study-advance-registry-2019'],
    relatedModuleLinks: ['ct'],
  }),

  // GC-0028 | Interventional cardiology | Advanced | correctIndex 2
  buildGeneralCardiologyQuestion({
    id: 'GC-0028',
    batchId: 'phase-7a-batch-01',
    title: 'Physiological Lesion Deferral Using FFR and Non-Hyperaemic Pressure Ratios',
    category: 'Interventional cardiology',
    subcategory: 'Coronary physiology (FFR / iFR)',
    learningObjective:
      'Apply FAME, FAME 2, DEFINE-FLAIR, and iFR-SWEDEHEART thresholds to safely defer PCI of haemodynamically non-significant intermediate coronary stenoses.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '64-year-old man undergoing coronary angiography for stable exertional angina',
    medicalHistory: 'Hypertension, hyperlipidaemia, stable CCS class II angina on low-dose bisoprolol and atorvastatin.',
    clinicalExamination:
      'Stable in cath lab; BP 130/76 mmHg, HR 64 bpm.',
    clinicalVignette:
      'A 64-year-old man with stable CCS class II angina undergoes invasive coronary angiography demonstrating a visually estimated 60% intermediate stenosis in the mid left anterior descending artery with TIMI 3 flow and no other obstructive lesions. Pressure-wire physiological assessment with intravenous adenosine hyperaemia yields an FFR of 0.87 (baseline iFR 0.94), with normal pressure drift check (<0.01). What is the most appropriate management of this mid-LAD lesion?',
    investigations: [
      { parameter: 'Angiographic stenosis (mid LAD)', siValue: '60% visual diameter stenosis', flag: 'High' },
      { parameter: 'Hyperaemic FFR (IV adenosine)', siValue: '0.87', referenceRange: '>0.80 (non-ischaemic)', flag: 'Normal' },
      { parameter: 'Resting iFR', siValue: '0.94', referenceRange: '>0.89 (non-ischaemic)', flag: 'Normal' },
    ],
    options: [
      'Proceed directly with drug-eluting stent implantation because mid-LAD visual stenosis exceeds 50%',
      'Perform rotational atherectomy followed by drug-coated balloon angioplasty',
      'Defer PCI and optimise guideline-directed medical therapy (and investigate microvascular/vasospastic angina if angina persists)',
      'Refer for single-vessel LIMA-to-LAD CABG',
      'Repeat FFR after intracoronary nitroglycerin withdrawal to force the ratio below 0.80',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Both FFR >0.80 (0.87) and iFR >0.89 (0.94) concordantly exclude haemodynamically significant epicardial ischaemia. DEFER, FAME, FAME 2, DEFINE-FLAIR, and iFR-SWEDEHEART proved that deferring PCI in FFR >0.80 / iFR >0.89 lesions is safe and avoids unnecessary stent-related complications (stent thrombosis, restenosis, bleeding from DAPT), carrying a Class I, Level A recommendation across ESC and ACC/AHA guidelines.',
    incorrectOptionExplanations: {
      '0': 'Visual angiographic stenosis correlates poorly with physiological ischaemia; stenting FFR-negative lesions offers no ischaemic benefit while exposing patients to procedural and stent risks.',
      '1': 'Atherectomy and angioplasty are unjustified in a physiologically non-significant stenosis.',
      '3': 'CABG is contraindicated for haemodynamically non-significant single-vessel disease (and leads to competitive flow and early graft failure).',
      '4': 'Intracoronary nitroglycerin is mandatory BEFORE FFR to abolish epicardial spasm; omitting it produces false-positive readings.',
    },
    pathophysiology:
      'Visual 2D angiography frequently overestimates lesion severity; FFR directly measures the fraction of maximal hyperaemic myocardial blood flow preserved across a stenosis (Pd/Pa during hyperaemia).',
    clinicalReasoning:
      'Check thresholds: FFR ≤0.80 = ischaemic; iFR ≤0.89 = ischaemic. Here FFR 0.87 and iFR 0.94 are cleanly negative -> defer PCI, optimise GDMT, and consider CFR/IMR/ACh testing if anginal symptoms persist.',
    clinicalManagementImplications:
      'Defer stenting, intensify preventive and anti-anginal GDMT, and assess coronary microvascular dysfunction (CFR/IMR) if typical angina continues.',
    examinationPearl:
      'Ischaemic cut-offs: FFR ≤0.80; iFR / RFR / dPR ≤0.89. Deferring stenting above these cut-offs is Class I A.',
    commonExaminationTrap:
      'Stenting an angiographically "tight-looking" 60% LAD lesion despite a clearly negative FFR (0.87) and iFR (0.94).',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class 1', levelOfEvidence: 'LOE A' },
    ],
    trialIds: ['trial-fame', 'trial-fame-2', 'trial-define-flair', 'trial-ifr-swedeheart'],
    relatedModuleLinks: ['angiography'],
  }),

  // GC-0029 | Interventional cardiology | Advanced | correctIndex 3
  buildGeneralCardiologyQuestion({
    id: 'GC-0029',
    batchId: 'phase-7a-batch-01',
    title: 'Intravascular Imaging Guidance in Complex Left Main Bifurcation PCI',
    category: 'Interventional cardiology',
    subcategory: 'IVUS and OCT guidance in complex PCI',
    learningObjective:
      'Apply 2024 ESC CCS (Class I A) and landmark RCTs (RENOVATE-COMPLEX-PCI, OCTOBER, ULTIMATE) supporting IVUS/OCT guidance for left main and complex bifurcation PCI.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    patientDemographics: '69-year-old man undergoing Heart Team-approved distal left main PCI',
    medicalHistory: 'CCS class III angina, SYNTAX score 21 (low), prohibitive surgical frailty due to severe COPD; distal left main Medina 1,1,1 bifurcation stenosis.',
    clinicalExamination:
      'Stable in catheterisation laboratory, BP 128/74 mmHg, HR 62 bpm.',
    clinicalVignette:
      'A 69-year-old man with severe COPD and a low SYNTAX score (21) is accepted by the Heart Team for PCI of a distal left main stem bifurcation stenosis (Medina 1,1,1) with heavy fluoroscopic calcification. Under the 2024 ESC Chronic Coronary Syndromes Guidelines and contemporary trials (RENOVATE-COMPLEX-PCI, OCTOBER, ULTIMATE), what is the class of recommendation and clinical benefit of intravascular imaging (IVUS or OCT) guidance during this procedure?',
    investigations: [
      { parameter: 'SYNTAX score', siValue: '21 (low anatomical complexity)', flag: 'High' },
      { parameter: 'Target anatomy', siValue: 'Distal left main Medina 1,1,1 calcified bifurcation', flag: 'Critical' },
    ],
    options: [
      'Class III (not recommended) because intravascular imaging increases contrast load without improving MACE',
      'Class IIb reserved solely for post-stent thrombosis rescue',
      'Equivalent to angiography alone with zero difference in target vessel failure or cardiac death',
      'Class I, Level A recommendation to guide sizing, plaque modification, and stent expansion, significantly reducing target vessel failure, stent thrombosis, and cardiac mortality',
      'OCT is mandatory over IVUS for ostial left main lesions because blood clearance is superior at the aorto-ostial junction',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The 2024 ESC CCS Guidelines upgraded intravascular imaging (IVUS or OCT) to Class I, Level A when performing PCI on anatomically complex lesions — specifically left main stem, true bifurcations, and long lesions — based on RENOVATE-COMPLEX-PCI, OCTOBER, ULTIMATE, and IVUS-XPL, which showed significant reductions in target vessel failure, stent thrombosis, and cardiac death.',
    incorrectOptionExplanations: {
      '0': 'Intravascular imaging (especially zero-contrast IVUS) reduces MACE and mortality in complex PCI and can even lower contrast volume.',
      '1': 'Upgraded from IIa to Class I A in 2024 ESC CCS Guidelines for complex anatomy.',
      '2': 'Meta-analyses and RENOVATE-COMPLEX-PCI / OCTOBER proved major reductions in TVF and cardiac death versus angiography alone.',
      '4': 'IVUS is actually PREFERRED over OCT for aorto-ostial left main lesions because OCT requires complete blood clearance with contrast flushing, which is difficult at the aorto-ostial junction.',
    },
    pathophysiology:
      'Angiography provides only a 2D lumenogram and frequently misses severe circumferential calcium, vessel under-sizing, edge dissections, and stent under-expansion — the leading mechanical causes of left main stent thrombosis and restenosis.',
    clinicalReasoning:
      'Identify complex anatomy (distal left main + true bifurcation + calcification) -> recall 2024 ESC Class I A upgrade for IVUS/OCT -> verify IVUS minimum stent area targets (distal LM >8 mm², proximal LAD >6 mm²).',
    clinicalManagementImplications:
      'Use IVUS pre-PCI to size vessels and plan calcium modification (IVL/atherectomy), optimise final stent expansion and proximal optimisation technique (POT), and exclude major edge dissection or malapposition.',
    examinationPearl:
      '2024 ESC CCS upgraded IVUS/OCT guidance to Class I, Level A for left main, true bifurcations, and long complex lesions; prefer IVUS over OCT for ostial left main disease.',
    commonExaminationTrap:
      'Choosing OCT over IVUS for ostial left main lesions (OCT struggles with blood clearance at the aorto-ostial junction).',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2018-intracoronary-imaging-p1' },
      { id: 'ebc-2024-bifurcation-18th' },
    ],
    trialIds: ['trial-renovate-complex-pci', 'trial-october', 'trial-ultimate', 'trial-ivus-xpl'],
    relatedModuleLinks: ['angiography'],
  }),

  // GC-0030 | Interventional cardiology | Specialist | correctIndex 4
  buildGeneralCardiologyQuestion({
    id: 'GC-0030',
    batchId: 'phase-7a-batch-01',
    title: 'Immediate Cath Lab Rescue of Ellis Type III Coronary Perforation',
    category: 'Interventional cardiology',
    subcategory: 'Cath lab emergencies: coronary perforation',
    learningObjective:
      'Prioritise immediate prolonged balloon tamponade at the perforation site before pericardiocentesis and covered stent deployment in Ellis Type III coronary perforation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    patientDemographics: '74-year-old woman undergoing calcified proximal LAD PCI',
    medicalHistory: 'Heavily calcified proximal LAD lesion treated with high-pressure non-compliant balloon post-dilatation (22 atm) on unfractionated heparin (ACT 295 s).',
    clinicalExamination:
      'Sudden severe chest pain in cath lab; BP drops within 60 seconds from 135/78 to 72/46 mmHg, HR 118 bpm, sluggish cardiac silhouette excursion on fluoroscopy.',
    clinicalVignette:
      'Immediately following high-pressure 1:1 non-compliant balloon post-dilatation of a calcified proximal LAD stent, cineangiography reveals a large jet of free contrast extravasation streaming rapidly into the pericardial space (Ellis Type III perforation). The patient becomes acutely hypotensive (BP 72/46 mmHg, HR 118 bpm) with a rapidly expanding pericardial effusion on emergency bedside echocardiography. Your guidewire remains across the LAD lesion. What is the single most critical FIRST step?',
    investigations: [
      { parameter: 'Angiographic finding', siValue: 'Ellis Type III perforation (free contrast jet into pericardium)', flag: 'Critical' },
      { parameter: 'ACT', siValue: '295 seconds', referenceRange: '250–300 s (during PCI)', flag: 'High' },
      { parameter: 'Bedside TTE', siValue: 'Expanding pericardial effusion with RV diastolic collapse', flag: 'Critical' },
    ],
    options: [
      'Immediately withdraw the coronary guidewire and guide catheter to prevent further vessel trauma',
      'Administer full-dose intravenous protamine sulfate immediately before inflating any balloon',
      'Infuse intravenous glycoprotein IIb/IIIa inhibitor to prevent acute stent thrombosis',
      'Perform immediate repeat high-pressure balloon inflation at 24 atm to seal the stent struts',
      'Immediately advance and inflate a 1:1 semi-compliant balloon at low pressure (6–8 atm) directly across the perforation site to achieve haemostatic tamponade, while preparing emergency pericardiocentesis and a covered stent (ping-pong guide technique)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Ellis Type III coronary perforation carries high acute mortality from haemorrhagic cardiac tamponade. The absolute first, seconds-count step is immediate prolonged low-pressure inflation of a 1:1 balloon directly at the perforation site to arrest bleeding into the pericardium, WITHOUT losing guidewire access. Simultaneously, the team performs emergent pericardiocentesis for tamponade and prepares a covered stent (often via a second "ping-pong" guide catheter to minimise unsealed bleed time).',
    incorrectOptionExplanations: {
      '0': 'Removing the guidewire is catastrophic because it forfeits access to deliver a tamponade balloon or covered stent.',
      '1': 'Reversing heparin with protamine while equipment/guidewires remain in the coronary artery risks instant catastrophic intracoronary thrombosis; protamine is reserved cautiously after balloon/covered-stent haemostasis if bleeding persists.',
      '2': 'GP IIb/IIIa inhibitors dramatically worsen pericardial bleeding and are strictly contraindicated during coronary perforation.',
      '3': 'Re-inflating at 24 atm enlarges the arterial tear and accelerates fatal exsanguination into the pericardium.',
    },
    pathophysiology:
      'Over-expansion of a heavily calcified artery drives rigid calcium spicules through the adventitia, creating a high-pressure arterial communication into the non-compliant pericardial sac causing rapid obstructive shock.',
    clinicalReasoning:
      'Preserve wire position -> immediate low-pressure balloon tamponade to stop arterial jet -> simultaneous pericardiocentesis for tamponade -> covered stent delivery (ping-pong technique) -> cautious anticoagulation reversal only if needed after sealing.',
    clinicalManagementImplications:
      'Keep emergency covered stents and pericardiocentesis kit stocked in every PCI lab; confirm complete angiographic seal after covered stent deployment and monitor serially with TTE for recurrent effusion or stent thrombosis.',
    examinationPearl:
      'Ellis Type III perforation sequence: (1) NEVER lose the wire, (2) Immediate low-pressure 1:1 balloon tamponade, (3) Pericardiocentesis if tamponade, (4) Covered stent (ping-pong guide if large vessel).',
    commonExaminationTrap:
      'Giving protamine BEFORE arresting the jet or withdrawing the guidewire first.',
    guidelineIds: [
      { id: 'acc-aha-scai-2021-revasc' },
      { id: 'esc-2024-ccs' },
    ],
    relatedModuleLinks: ['angiography', 'haemodynamics'],
  }),

  // GC-0031 | Preventive cardiology & dyslipidaemia | Foundation | correctIndex 0
  buildGeneralCardiologyQuestion({
    id: 'GC-0031',
    batchId: 'phase-7a-batch-01',
    title: 'Very-High-Risk Post-ACS LDL-C Target and Stepwise Non-Statin Escalation',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Intensive LDL-C targets and non-statin escalation',
    learningObjective:
      'Apply 2025 ESC/EAS Dyslipidaemias Focused Update LDL-C goals (<1.4 mmol/L and ≥50% reduction) and stepwise ezetimibe/PCSK9 inhibitor intensification post-ACS.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    patientDemographics: '57-year-old man reviewed 6 weeks after NSTEMI and LAD PCI',
    medicalHistory: 'First NSTEMI 6 weeks ago; baseline untreated LDL-C was 4.6 mmol/L (178 mg/dL). Adherent to atorvastatin 80 mg daily without muscle symptoms.',
    clinicalExamination:
      'BP 122/74 mmHg, HR 62 bpm, BMI 26 kg/m², no xanthomas.',
    clinicalVignette:
      'A 57-year-old man attends cardiac rehabilitation 6 weeks after an NSTEMI treated with PCI. Prior to admission, his untreated LDL-C was 4.6 mmol/L (178 mg/dL). He has been strictly adherent to atorvastatin 80 mg daily without adverse effects, and his repeat fasting lipid profile shows LDL-C 2.2 mmol/L (85 mg/dL), HDL-C 1.2 mmol/L, triglycerides 1.5 mmol/L, and normal liver enzymes. Under ESC/EAS Dyslipidaemias guidance, what is the target LDL-C and most appropriate next step?',
    investigations: [
      { parameter: 'Current LDL-C (on atorvastatin 80 mg)', siValue: '2.2 mmol/L', conventionalValue: '85 mg/dL', referenceRange: '<1.4 mmol/L (very high risk)', flag: 'High' },
      { parameter: 'Baseline untreated LDL-C', siValue: '4.6 mmol/L', conventionalValue: '178 mg/dL', flag: 'High' },
      { parameter: 'Triglycerides / ALT', siValue: '1.5 mmol/L / 28 U/L', conventionalValue: '133 mg/dL / 28 U/L', flag: 'Normal' },
    ],
    options: [
      'Target LDL-C is <1.4 mmol/L (55 mg/dL) AND ≥50% reduction from baseline; add ezetimibe 10 mg daily now and reassess in 4–6 weeks (escalating to a PCSK9 inhibitor if still ≥1.4 mmol/L)',
      'Continue atorvastatin 80 mg alone because ≥50% LDL-C reduction has already been achieved',
      'Target LDL-C is <2.6 mmol/L (100 mg/dL); no medication change is required',
      'Switch atorvastatin 80 mg to fenofibrate 160 mg daily',
      'Add over-the-counter omega-3 fish oil supplements',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Any patient with documented ASCVD (post-ACS) is at VERY HIGH cardiovascular risk under ESC/EAS guidelines (including the 2025 ESC/EAS Focused Update), requiring BOTH an LDL-C <1.4 mmol/L (<55 mg/dL) AND ≥50% reduction from baseline (Class I, Level A). Because his LDL-C remains 2.2 mmol/L on maximally tolerated high-intensity statin, adding ezetimibe 10 mg daily (Class I, Level B; IMPROVE-IT) is indicated immediately (with escalation to evolocumab/alirocumab per FOURIER/ODYSSEY OUTCOMES if LDL-C stays ≥1.4 mmol/L).',
    incorrectOptionExplanations: {
      '1': 'Achieving ≥50% reduction alone is insufficient; BOTH the ≥50% reduction AND absolute threshold <1.4 mmol/L must be met.',
      '2': '<2.6 mmol/L applies to moderate-risk primary prevention, not very-high-risk secondary prevention post-ACS.',
      '3': 'Discontinuing statin for fenofibrate removes proven mortality-reducing therapy and fails to lower LDL-C adequately.',
      '4': 'Over-the-counter fish oil has no proven MACE reduction or LDL-C lowering benefit (only high-dose purified icosapent ethyl showed benefit in REDUCE-IT for elevated triglycerides).',
    },
    pathophysiology:
      'Ezetimibe inhibits intestinal NPC1L1 cholesterol absorption, providing an additional ~18–24% LDL-C reduction synergistically with hepatic HMG-CoA reductase inhibition.',
    clinicalReasoning:
      'Post-ACS = very high risk -> dual target (<1.4 mmol/L AND ≥50% drop). Current 2.2 mmol/L exceeds 1.4 -> add ezetimibe 10 mg daily now, recheck in 4–6 weeks, add PCSK9i if still above goal.',
    clinicalManagementImplications:
      'Add ezetimibe 10 mg daily (note: 2025 ESC/EAS also supports upfront statin + ezetimibe in ACS when baseline LDL-C makes statin monotherapy unlikely to achieve <1.4 mmol/L); if recurrent event occurs within 2 years on maximal statin, target drops further to <1.0 mmol/L (<40 mg/dL).',
    examinationPearl:
      'ESC/EAS LDL-C goals: Very high risk = <1.4 mmol/L (<55 mg/dL) + ≥50% drop; Extreme risk (2nd vascular event within 2 yrs) = <1.0 mmol/L (<40 mg/dL).',
    commonExaminationTrap:
      'Stopping intensification once LDL-C drops below 2.5 mmol/L or once a 50% reduction is met without achieving the <1.4 mmol/L absolute target.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-2022-nonstatin-ecdp' },
    ],
    trialIds: ['trial-improve-it', 'trial-fourier', 'trial-odyssey-outcomes'],
    relatedModuleLinks: ['evidence-masterclass'],
  }),

  // GC-0032 | Preventive cardiology & dyslipidaemia | Advanced | correctIndex 1
  buildGeneralCardiologyQuestion({
    id: 'GC-0032',
    batchId: 'phase-7a-batch-01',
    title: 'GLP-1 Receptor Agonist Secondary Prevention in Obesity Without Diabetes (SELECT)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Cardiometabolic prevention and obesity (SELECT)',
    learningObjective:
      'Apply SELECT trial evidence supporting weekly semaglutide 2.4 mg to reduce MACE in non-diabetic patients with established ASCVD and BMI ≥27 kg/m².',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '60-year-old man with prior MI and BMI 32 kg/m² without diabetes',
    medicalHistory: 'Prior STEMI 2 years ago, hypertension, BMI 32.4 kg/m², HbA1c 40 mmol/mol (5.8%, no diabetes); on aspirin, rosuvastatin 40 mg + ezetimibe (LDL-C 1.2 mmol/L), ramipril, bisoprolol.',
    clinicalExamination:
      'BP 124/74 mmHg, HR 60 bpm, waist circumference 110 cm, BMI 32.4 kg/m².',
    clinicalVignette:
      'A 60-year-old man with a history of STEMI 2 years ago and obesity (BMI 32.4 kg/m²) has achieved optimal lipid and blood pressure control (LDL-C 1.2 mmol/L, BP 124/74 mmHg) on standard secondary prevention therapy. His HbA1c is 40 mmol/mol (5.8%), confirming he does NOT have diabetes mellitus. Based on the SELECT cardiovascular outcomes trial and 2024 ESC CCS Guidelines, adding which therapy has demonstrated a 20% relative risk reduction in MACE in non-diabetic overweight/obese patients with established ASCVD?',
    investigations: [
      { parameter: 'BMI', siValue: '32.4 kg/m²', referenceRange: '18.5–24.9 kg/m²', flag: 'High' },
      { parameter: 'HbA1c', siValue: '40 mmol/mol', conventionalValue: '5.8%', referenceRange: '<42 mmol/mol (<6.0%)', flag: 'Normal' },
      { parameter: 'LDL-C', siValue: '1.2 mmol/L', conventionalValue: '46 mg/dL', referenceRange: '<1.4 mmol/L', flag: 'Normal' },
    ],
    options: [
      'Metformin 1 g twice daily',
      'Subcutaneous semaglutide titrated to 2.4 mg once weekly',
      'Orlistat 120 mg three times daily',
      'Pioglitazone 30 mg daily',
      'High-dose niacin 2 g daily',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the SELECT trial (n=17,604; age ≥45, established CVD [MI, stroke, or symptomatic PAD], BMI ≥27 kg/m², WITHOUT diabetes), subcutaneous semaglutide 2.4 mg once weekly significantly reduced the primary MACE composite (CV death, non-fatal MI, or non-fatal stroke) by 20% compared with placebo (6.5% vs 8.0%; HR 0.80, 95% CI 0.72–0.90, p<0.001). The 2024 ESC CCS Guidelines accordingly recommend semaglutide (Class IIa, Level B) in overweight/obese CCS patients without diabetes.',
    incorrectOptionExplanations: {
      '0': 'Metformin has no proven MACE reduction in non-diabetic patients with established ASCVD.',
      '2': 'Orlistat causes modest weight loss without any demonstrated cardiovascular outcome benefit.',
      '3': 'Pioglitazone causes weight gain and fluid retention (contraindicated in HF) and is not indicated in non-diabetic obesity.',
      '4': 'Niacin failed to reduce CV events on top of statins in AIM-HIGH and HPS2-THRIVE while increasing adverse effects.',
    },
    pathophysiology:
      'GLP-1 receptor agonism reduces visceral adiposity, systemic inflammation (hsCRP), blood pressure, and atherogenic remnant lipoproteins, with early cardiovascular curve separation suggesting direct anti-inflammatory/vascular effects beyond weight loss alone.',
    clinicalReasoning:
      'Match patient profile to SELECT inclusion criteria (established ASCVD + BMI ≥27 + no diabetes) -> weekly semaglutide 2.4 mg.',
    clinicalManagementImplications:
      'Initiate structured lifestyle/dietary support alongside gradual subcutaneous semaglutide titration (0.25 mg -> 2.4 mg weekly over 16 weeks) to minimise GI intolerance; note local regulatory/reimbursement eligibility.',
    examinationPearl:
      'SELECT proved semaglutide 2.4 mg weekly reduces MACE by 20% (HR 0.80) in established ASCVD + BMI ≥27 kg/m² WITHOUT diabetes.',
    commonExaminationTrap:
      'Restricting GLP-1 receptor agonists solely to patients with type 2 diabetes mellitus.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-cvd-prevention' },
    ],
    trialIds: ['trial-select'],
    relatedModuleLinks: ['evidence-masterclass'],
  }),

  // GC-0033 | Hypertension | Foundation | correctIndex 2
  buildGeneralCardiologyQuestion({
    id: 'GC-0033',
    batchId: 'phase-7a-batch-01',
    title: '2024 ESC vs 2025 AHA/ACC Hypertension Initiation and Systolic BP Target',
    category: 'Hypertension',
    subcategory: 'BP thresholds, targets, and single-pill combinations',
    learningObjective:
      'Apply the 2024 ESC Elevated BP/Hypertension Guidelines target systolic BP (120–129 mmHg if tolerated) and first-line dual single-pill combination therapy.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '56-year-old man with newly confirmed stage 2 / grade 1 hypertension',
    medicalHistory: 'No diabetes, no CKD, no orthostatic hypotension; confirmed home BP average 148/92 mmHg across 7 days; office BP 154/96 mmHg on two visits.',
    clinicalExamination:
      'Well-appearing, BMI 27 kg/m², office BP 154/96 mmHg, HR 72 bpm, normal fundi and heart sounds.',
    clinicalVignette:
      'A 56-year-old non-frail man without orthostatic hypotension has confirmed hypertension with a 7-day home BP average of 148/92 mmHg and clinic BP 154/96 mmHg. Baseline renal function, potassium, and ECG are normal. Under the 2024 ESC Guidelines for the Management of Elevated Blood Pressure and Hypertension, what are the recommended initial pharmacological strategy and on-treatment systolic blood pressure target?',
    investigations: [
      { parameter: '7-day home BP average', siValue: '148/92 mmHg', referenceRange: '<135/85 mmHg', flag: 'High' },
      { parameter: 'eGFR / Serum K+', siValue: '88 mL/min/1.73m² / 4.2 mmol/L', flag: 'Normal' },
      { parameter: 'Urine ACR', siValue: '1.1 mg/mmol', conventionalValue: '9.7 mg/g', referenceRange: '<3.0 mg/mmol', flag: 'Normal' },
    ],
    options: [
      'Atenolol monotherapy targeting systolic BP 140–149 mmHg',
      'Lifestyle modification alone for 12 months before considering any antihypertensive medication',
      'Low-dose dual single-pill combination (e.g. ACEi/ARB + CCB or thiazide-like diuretic) alongside lifestyle changes, targeting systolic BP 120–129 mmHg if tolerated',
      'Triple therapy immediately with alpha-blocker + beta-blocker + loop diuretic targeting systolic BP <110 mmHg',
      'ACE inhibitor plus ARB dual RAAS blockade targeting systolic BP 130–139 mmHg',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'The 2024 ESC Hypertension Guidelines recommend initiating upfront low-dose dual combination therapy — preferably in a single pill (ACEi or ARB + dihydropyridine CCB or thiazide/thiazide-like diuretic; Class I, Level B) — for most patients with confirmed hypertension (≥140/90 mmHg), alongside a simplified on-treatment systolic BP target of 120–129 mmHg if well tolerated (Class I, Level A, aligned with SPRINT and 2025 AHA/ACC <130/80 mmHg targets).',
    incorrectOptionExplanations: {
      '0': 'Beta-blockers are not first-line for uncomplicated hypertension without a compelling cardiac indication (e.g. angina, HFrEF, post-MI, AF rate control), and 140–149 mmHg is inadequate.',
      '1': 'Confirmed hypertension ≥140/90 mmHg warrants immediate pharmacotherapy alongside lifestyle measures rather than a 12-month delay.',
      '3': 'Alpha-blockers and loop diuretics are not first-line hypertension agents, and targeting <110 mmHg risks hypotension/syncope.',
      '4': 'Combining an ACE inhibitor and an ARB is strictly contraindicated (Class III, harm — ONTARGET showed excess AKI and hyperkalaemia without CV benefit).',
    },
    pathophysiology:
      'Combining complementary antihypertensive mechanisms (RAAS blockade + vasodilation or natriuresis) achieves faster BP control with lower side-effect rates and better adherence than high-dose monotherapy.',
    clinicalReasoning:
      'Confirmed non-frail hypertension ≥140/90 -> upfront dual single-pill combination (RAAS blocker + CCB or thiazide-like diuretic) -> target SBP 120–129 mmHg (2024 ESC) / <130/80 mmHg (2025 AHA/ACC).',
    clinicalManagementImplications:
      'Start e.g. perindopril/amlodipine or ramipril/indapamide single-pill combination, reinforce sodium restriction (<5 g salt/day) and exercise, check renal/K+ panel in 2–4 weeks, and escalate to triple single-pill combination (RAAS + CCB + thiazide-like diuretic) if target is not reached within 1–3 months.',
    examinationPearl:
      '2024 ESC Hypertension unified on-treatment SBP target to 120–129 mmHg for most treated adults (or "as low as reasonably achievable" [ALARA] if frail/elderly/orthostatic).',
    commonExaminationTrap:
      'Combining ACEi + ARB (Class III harm) or choosing a beta-blocker first-line in uncomplicated hypertension.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class 1', levelOfEvidence: 'LOE A' },
    ],
    trialIds: ['trial-sprint'],
    relatedModuleLinks: ['evidence-masterclass'],
  }),

  // GC-0034 | Hypertension | Specialist | correctIndex 3
  buildGeneralCardiologyQuestion({
    id: 'GC-0034',
    batchId: 'phase-7a-batch-01',
    title: 'True Resistant Hypertension Workup and Fourth-Line Spironolactone',
    category: 'Hypertension',
    subcategory: 'Resistant hypertension and secondary causes',
    learningObjective:
      'Confirm true resistant hypertension, screen for primary aldosteronism, and select low-dose spironolactone as the evidence-based fourth-line agent (PATHWAY-2).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '62-year-old man with uncontrolled BP despite maximal triple therapy',
    medicalHistory: 'Hypertension for 12 years; verified adherence (witnessed dosing + pharmacy refill confirmation) to valsartan 320 mg, amlodipine 10 mg, and indapamide 2.5 mg daily. 24-hour ABPM confirms daytime mean 152/92 mmHg.',
    clinicalExamination:
      'BP 158/94 mmHg (both arms, appropriate cuff), HR 70 bpm, no abdominal bruits, no Cushingoid features.',
    clinicalVignette:
      'A 62-year-old man has confirmed true resistant hypertension (24-hour ABPM daytime mean 152/92 mmHg) despite verified adherence to maximally tolerated valsartan 320 mg, amlodipine 10 mg, and indapamide 2.5 mg daily. His eGFR is 64 mL/min/1.73m² and serum potassium is 3.7 mmol/L. Plasma aldosterone-to-renin ratio screening has been drawn and secondary causes (phaeochromocytoma, renal artery stenosis, OSA) are being evaluated. Which fourth-line antihypertensive agent has the strongest randomised trial evidence for BP lowering in true resistant hypertension?',
    investigations: [
      { parameter: '24-h ABPM (daytime mean)', siValue: '152/92 mmHg', referenceRange: '<135/85 mmHg', flag: 'High' },
      { parameter: 'Serum potassium', siValue: '3.7 mmol/L', conventionalValue: '3.7 mEq/L', referenceRange: '3.5–5.0 mmol/L', flag: 'Normal' },
      { parameter: 'eGFR', siValue: '64 mL/min/1.73m²', referenceRange: '>60 mL/min/1.73m²', flag: 'Normal' },
    ],
    options: [
      'Hydralazine 50 mg three times daily',
      'Clonidine 0.1 mg twice daily',
      'Add lisinopril 20 mg daily to valsartan 320 mg',
      'Low-dose spironolactone 25 mg once daily (with potassium and renal function monitoring)',
      'Oral minoxidil 10 mg daily without beta-blocker or loop diuretic',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Once pseudoresistance (white-coat effect, cuff error, non-adherence) is excluded on triple therapy (RAAS blocker + CCB + thiazide-like diuretic), low-dose spironolactone (25–50 mg daily) is the most effective fourth-line agent (PATHWAY-2 demonstrated clear superiority over bisoprolol and doxazosin), carrying a Class IIa, Level B recommendation in 2024 ESC Hypertension Guidelines when eGFR ≥30–45 mL/min/1.73m² and K+ ≤4.5 mmol/L.',
    incorrectOptionExplanations: {
      '0': 'Hydralazine causes reflex tachycardia and lupus-like syndrome and is not preferred over spironolactone.',
      '1': 'Centrally acting alpha-2 agonists (clonidine) cause sedation and severe rebound hypertension on missed doses and are reserved as last-line.',
      '2': 'Dual RAAS blockade (ACEi + ARB) is Class III contraindicated.',
      '4': 'Minoxidil causes severe fluid retention, reflex tachycardia, and pericardial effusion, and is strictly last-line only with a beta-blocker and loop diuretic.',
    },
    pathophysiology:
      'True resistant hypertension is frequently driven by occult sodium retention and inappropriate aldosterone excess (even below overt adenoma thresholds), explaining the striking efficacy of mineralocorticoid receptor blockade.',
    clinicalReasoning:
      'Confirm true resistance (ABPM confirmed + adherent to RAAS + CCB + thiazide-like diuretic) -> check safety (eGFR 64, K+ 3.7) -> draw aldosterone/renin ratio BEFORE starting MRA -> add spironolactone 25 mg daily.',
    clinicalManagementImplications:
      'Start spironolactone 25 mg daily (or eplerenone if gynaecomastia develops), recheck potassium and creatinine in 2–4 weeks, and interpret the pre-MRA aldosterone-to-renin ratio to rule out surgically curable unilateral primary aldosteronism.',
    examinationPearl:
      'PATHWAY-2 established spironolactone as the #1 fourth-line drug for true resistant hypertension (provided K+ ≤4.5 mmol/L and adequate eGFR); always screen for primary aldosteronism.',
    commonExaminationTrap:
      'Adding a beta-blocker or alpha-blocker ahead of spironolactone when K+ is 3.7 mmol/L and eGFR is 64 mL/min/1.73m², or forgetting to draw ARR before starting spironolactone.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class 1', levelOfEvidence: 'LOE A' },
    ],
    relatedModuleLinks: ['evidence-masterclass'],
  }),

  // GC-0035 | Pulmonary hypertension | Advanced | correctIndex 4
  buildGeneralCardiologyQuestion({
    id: 'GC-0035',
    batchId: 'phase-7a-batch-01',
    title: '2022 ESC/ERS & 7th WSPH Haemodynamic Classification of Combined Post-/Pre-Capillary PH',
    category: 'Pulmonary hypertension',
    subcategory: 'Haemodynamic classification (mPAP >20, PAWP 15, PVR 2 WU)',
    learningObjective:
      'Classify pulmonary hypertension accurately using updated 2022 ESC/ERS thresholds (mPAP >20 mmHg, PAWP >15 mmHg, PVR >2 Wood units).',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '71-year-old woman with HFpEF undergoing right heart catheterisation',
    medicalHistory: 'Hypertension, obesity, HFpEF (LVEF 60%), persistent dyspnoea and elevated TR velocity (3.5 m/s) on TTE.',
    clinicalExamination:
      'BP 138/80 mmHg, HR 72 bpm, JVP +5 cm, loud P2, mild bilateral ankle oedema.',
    clinicalVignette:
      'A 71-year-old woman with HFpEF undergoes right heart catheterisation for dyspnoea and echocardiographic suspicion of pulmonary hypertension. Supine resting haemodynamics show: right atrial pressure 10 mmHg, pulmonary artery pressure 56/24 mmHg (mean PAP 36 mmHg), end-expiratory PAWP 21 mmHg, and thermodilution cardiac output 4.0 L/min. Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines and 7th WSPH, how is her pulmonary hypertension classified?',
    investigations: [
      { parameter: 'Mean PAP (mPAP)', siValue: '36 mmHg', referenceRange: '≤20 mmHg', flag: 'Critical' },
      { parameter: 'End-expiratory PAWP', siValue: '21 mmHg', referenceRange: '≤15 mmHg', flag: 'High' },
      { parameter: 'Cardiac output (CO)', siValue: '4.0 L/min', referenceRange: '4.0–8.0 L/min', flag: 'Normal' },
    ],
    options: [
      'No pulmonary hypertension',
      'Pre-capillary pulmonary arterial hypertension (WHO Group 1 PAH)',
      'Isolated post-capillary pulmonary hypertension (IpcPH)',
      'Exercise-induced pulmonary hypertension only',
      'Combined post- and pre-capillary pulmonary hypertension (CpcPH; PVR = 3.75 Wood units)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Under the 2022 ESC/ERS Guidelines, PH is defined by mPAP >20 mmHg (here 36 mmHg). Because PAWP is >15 mmHg (21 mmHg), she has post-capillary PH (Group 2, left heart disease). Computing PVR = (mPAP − PAWP) / CO = (36 − 21) / 4.0 = 15 / 4.0 = 3.75 Wood units. Because PVR exceeds the updated threshold of >2.0 Wood units, this is Combined post- and pre-capillary PH (CpcPH).',
    incorrectOptionExplanations: {
      '0': 'mPAP 36 mmHg clearly exceeds the >20 mmHg PH threshold.',
      '1': 'Pre-capillary PH (Group 1 PAH) strictly requires PAWP ≤15 mmHg; here PAWP is 21 mmHg.',
      '2': 'Isolated post-capillary PH (IpcPH) requires PAWP >15 mmHg AND PVR ≤2.0 Wood units; here PVR is 3.75 WU.',
      '3': 'PH is already overt at rest (mPAP 36 mmHg).',
    },
    pathophysiology:
      'Chronic left atrial hypertension passively transmits into pulmonary veins (PAWP >15 mmHg), and in a subset of patients induces secondary pulmonary arteriolar vasoconstriction and vascular remodelling, raising PVR >2.0 WU (CpcPH) and worsening RV afterload.',
    clinicalReasoning:
      'Step 1: mPAP 36 >20 -> PH present. Step 2: PAWP 21 >15 -> Post-capillary. Step 3: PVR = (36-21)/4.0 = 3.75 WU >2.0 -> Combined post- and pre-capillary PH (CpcPH).',
    clinicalManagementImplications:
      'Optimise left heart/HFpEF management (decongestion, SGLT2i, BP control); routine PAH-targeted vasodilators (ERAs, prostacyclins, riociguat) are NOT recommended (Class III) in Group 2 PH and can precipitate pulmonary oedema.',
    examinationPearl:
      '2022 ESC/ERS PH cut-offs: mPAP >20 mmHg; Pre-capillary = PAWP ≤15 & PVR >2 WU; IpcPH = PAWP >15 & PVR ≤2 WU; CpcPH = PAWP >15 & PVR >2 WU.',
    commonExaminationTrap:
      'Using obsolete pre-2022 cut-offs (mPAP ≥25 mmHg and PVR >3 WU) or prescribing endothelin receptor antagonists for Group 2 CpcPH.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  // GC-0036 | Pulmonary hypertension | Specialist | correctIndex 0
  buildGeneralCardiologyQuestion({
    id: 'GC-0036',
    batchId: 'phase-7a-batch-01',
    title: 'CTEPH Diagnostic Screening and Curative Surgical Pathway',
    category: 'Pulmonary hypertension',
    subcategory: 'CTEPH V/Q screening, PEA, BPA, and riociguat',
    learningObjective:
      'Select ventilation/perfusion (V/Q) scintigraphy as the screening test of choice for CTEPH and prioritise surgical pulmonary endarterectomy (PEA) at an expert centre.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    patientDemographics: '54-year-old man with progressive exertional dyspnoea 9 months after unprovoked PE',
    medicalHistory: 'Unprovoked bilateral pulmonary embolism 9 months ago, continuously anticoagulated with apixaban 5 mg twice daily. No left heart disease or parenchymal lung disease.',
    clinicalExamination:
      'BP 118/72 mmHg, HR 82 bpm, SpO2 94% on room air, accentuated P2, subtle right parasternal heave, clear lungs.',
    clinicalVignette:
      'A 54-year-old man reports persistent WHO functional class III dyspnoea 9 months after an acute pulmonary embolism despite uninterrupted anticoagulation. Transthoracic echocardiography reveals RV dilation and TR Vmax 3.8 m/s. A planar ventilation/perfusion (V/Q) lung scan demonstrates multiple bilateral wedge-shaped mismatched perfusion defects, and right heart catheterisation confirms pre-capillary PH (mPAP 46 mmHg, PAWP 10 mmHg, PVR 7.8 Wood units). Selective pulmonary angiography shows organised proximal main and lobar thromboembolic webs. What is the potentially curative treatment of choice?',
    investigations: [
      { parameter: 'V/Q lung scan', siValue: 'Multiple bilateral mismatched segmental/lobar perfusion defects', flag: 'Critical' },
      { parameter: 'RHC (mPAP / PAWP / PVR)', siValue: '46 mmHg / 10 mmHg / 7.8 WU', flag: 'Critical' },
      { parameter: 'Pulmonary angiography', siValue: 'Proximal main and lobar organised thromboembolic lesions', flag: 'Critical' },
    ],
    options: [
      'Referral to a multidisciplinary CTEPH expert centre for surgical pulmonary endarterectomy (PEA) alongside lifelong anticoagulation',
      'Systemic intravenous alteplase thrombolysis',
      'Initial upfront triple PAH therapy with bosentan, sildenafil, and IV epoprostenol without surgical assessment',
      'Discontinue anticoagulation and insert an inferior vena cava filter alone',
      'Isolated balloon pulmonary angioplasty as preferred first-line over PEA for surgically accessible proximal main-branch disease',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Chronic thromboembolic pulmonary hypertension (CTEPH, WHO Group 4) is uniquely potentially CURABLE by surgical pulmonary endarterectomy (PEA) performed under deep hypothermic circulatory arrest at an expert CTEPH centre (Class I, Level C under 2022 ESC/ERS Guidelines), combined with lifelong therapeutic anticoagulation. Operability must ALWAYS be evaluated by a multidisciplinary CTEPH team; riociguat (CHEST-1) and balloon pulmonary angioplasty (BPA) are reserved for inoperable or persistent/recurrent CTEPH post-PEA.',
    incorrectOptionExplanations: {
      '1': 'Organised fibrotic chronic thromboemboli are resistant to fibrinolysis; alteplase has zero efficacy and causes bleeding.',
      '2': 'Medical therapy alone should never delay surgical operability evaluation for accessible proximal disease, and riociguat (not bosentan/sildenafil) is the approved oral therapy for inoperable CTEPH.',
      '3': 'Lifelong therapeutic anticoagulation is mandatory in all CTEPH patients (Class I C).',
      '4': 'BPA is indicated for surgically INOPERABLE distal segmental/subsegmental CTEPH or residual PH after PEA, not as a substitute for curative PEA in proximal main/lobar disease.',
    },
    pathophysiology:
      'Incomplete resolution of pulmonary emboli transforms thrombus into fibrotic intravascular webs obstructing proximal pulmonary arteries and triggering secondary small-vessel vasculopathy.',
    clinicalReasoning:
      'Persistent dyspnoea post-PE -> V/Q scan (96–97% sensitivity, superior to standard CTPA to rule out CTEPH) -> RHC + pulmonary angiography -> proximal disease -> expert CTEPH team for curative PEA + lifelong anticoagulation.',
    clinicalManagementImplications:
      'Refer immediately to a specialist CTEPH surgical centre, maintain uninterrupted lifelong anticoagulation (note: VKA is specifically required if antiphospholipid syndrome is present), and reserve riociguat/BPA for inoperable or residual PH.',
    examinationPearl:
      'V/Q scan (NOT CTPA) is the screening test of choice to exclude CTEPH, and surgical PEA is the potentially curative Class I treatment for operable disease.',
    commonExaminationTrap:
      'Ruling out CTEPH based on a "negative" routine CTPA or starting PAH vasodilators without surgical operability assessment.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2019-acute-pe' },
    ],
    trialIds: ['trial-chest-1'],
    relatedModuleLinks: ['haemodynamics'],
  }),

  // GC-0037 | ACHD | Advanced | correctIndex 1
  buildGeneralCardiologyQuestion({
    id: 'GC-0037',
    batchId: 'phase-7a-batch-01',
    title: 'Secundum Atrial Septal Defect Closure Criteria and PVR Thresholds',
    category: 'Adult congenital heart disease',
    subcategory: 'ASD closure criteria and pulmonary vascular resistance',
    learningObjective:
      'Apply 2020 ESC ACHD haemodynamic thresholds (RV volume overload + PVR <3 WU Class I; PVR ≥5 WU Class III contraindication) for secundum ASD closure.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    patientDemographics: '38-year-old woman with newly discovered secundum ASD',
    medicalHistory: 'Mild exertional fatigue; no cyanosis, normal exercise SpO2 (98%), no atrial arrhythmias.',
    clinicalExamination:
      'BP 116/70 mmHg, HR 72 bpm, fixed wide splitting of S2, soft grade 2/6 systolic flow murmur at left upper sternal border.',
    clinicalVignette:
      'A 38-year-old woman is evaluated for a systolic murmur and fixed splitting of S2. Transoesophageal echocardiography shows an 18 mm ostium secundum atrial septal defect with adequate (>5 mm) circumferential tissue rims, moderate right ventricular enlargement (RV volume overload), and continuous left-to-right shunting. Right heart catheterisation demonstrates Qp/Qs 2.1, mPAP 22 mmHg, PAWP 9 mmHg, and pulmonary vascular resistance 1.8 Wood units. Resting and exercise SpO2 are 98%. What is the most appropriate management?',
    investigations: [
      { parameter: 'TOE defect size & rims', siValue: '18 mm secundum ASD; adequate (>5 mm) circumferential rims', flag: 'High' },
      { parameter: 'Qp/Qs ratio', siValue: '2.1 : 1 (left-to-right)', referenceRange: '1.0', flag: 'High' },
      { parameter: 'PVR / mPAP', siValue: '1.8 Wood units / 22 mmHg', referenceRange: '<2.0 WU / ≤20 mmHg', flag: 'Normal' },
    ],
    options: [
      'Conservative observation because she has no cyanosis or severe dyspnoea',
      'Percutaneous transcatheter device closure of the secundum ASD',
      'Mandatory surgical median sternotomy repair because percutaneous closure is contraindicated for defects >10 mm',
      'Defer closure permanently because PVR is 1.8 Wood units (Eisenmenger threshold)',
      'Initiate upfront bosentan and sildenafil instead of defect closure',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Under the 2020 ESC ACHD Guidelines, ASD closure is recommended (Class I, Level B) in patients with evidence of right ventricular volume overload and NO PAH (PVR <3 Wood units) regardless of symptoms. Because this is an ostium secundum defect with suitable size (<38 mm) and adequate (>5 mm) rims, percutaneous transcatheter device closure is the first-choice method (Class I, Level C).',
    incorrectOptionExplanations: {
      '0': 'Unclosed ASDs with RV volume overload lead to progressive atrial arrhythmias, tricuspid regurgitation, right heart failure, and late PH; closure is Class I even if minimally symptomatic.',
      '2': 'Transcatheter device closure is first-line for secundum ASDs up to ~38 mm with adequate rims (surgery is reserved for primum, sinus venosus, coronary sinus ASDs, or deficient rims).',
      '3': 'Closure is contraindicated (Class III) in Eisenmenger physiology or PVR ≥5 WU despite targeted PAH therapy; PVR 1.8 WU is completely safe for direct closure.',
      '4': 'PAH vasodilators are unnecessary with PVR 1.8 WU and normal resting mPAP/minimal elevation.',
    },
    pathophysiology:
      'Chronic left-to-right atrial shunting increases pulmonary blood flow (Qp/Qs >1.5), causing right atrial/ventricular volume overload, late atrial fibrillation/flutter, and functional tricuspid regurgitation.',
    clinicalReasoning:
      'Verify (1) RV volume overload present, (2) PVR <3 WU (1.8 WU = safe for direct closure), (3) secundum anatomy with adequate rims -> percutaneous device closure (Class I).',
    clinicalManagementImplications:
      'Perform transcatheter closure with 6 months of post-device antiplatelet therapy and infective endocarditis prophylaxis for 6 months post-implant until endothelialisation completes.',
    examinationPearl:
      '2020 ESC ACHD ASD PVR cut-offs: PVR <3 WU = Close (Class I); PVR 3–5 WU with significant L-to-R shunt = Consider closure (Class IIa); PVR ≥5 WU = Do NOT close (Class III; consider PAH therapy and reassess).',
    commonExaminationTrap:
      'Referring an ostium secundum ASD with adequate rims for open surgery instead of first-line transcatheter closure, or confusing sinus venosus ASD (always surgical) with secundum ASD.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class 1', levelOfEvidence: 'LOE B-NR' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),

  // GC-0038 | ACHD | Specialist | correctIndex 2
  buildGeneralCardiologyQuestion({
    id: 'GC-0038',
    batchId: 'phase-7a-batch-01',
    title: 'Pulmonary Valve Replacement Thresholds in Repaired Tetralogy of Fallot',
    category: 'Adult congenital heart disease',
    subcategory: 'Repaired tetralogy of Fallot: PVR timing',
    learningObjective:
      'Apply 2020 ESC ACHD cardiac MRI volumetric thresholds (RVEDVi ≥160 mL/m² or RVESVi ≥80 mL/m²) for pulmonary valve replacement in asymptomatic repaired Tetralogy of Fallot.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    patientDemographics: '32-year-old man with childhood transannular patch repair of Tetralogy of Fallot',
    medicalHistory: 'Repaired ToF at age 18 months; works full-time and feels subjectively asymptomatic. Serial CMR shows progressive RV dilatation.',
    clinicalExamination:
      'BP 118/72 mmHg, HR 68 bpm, loud diastolic decrescendo murmur along left sternal border, mild parasternal heave.',
    clinicalVignette:
      'A 32-year-old man who underwent transannular patch repair of Tetralogy of Fallot in infancy attends ACHD follow-up feeling subjectively asymptomatic. Cardiac MRI demonstrates severe free pulmonary regurgitation (regurgitant fraction 48%), progressive RV dilation with RVEDVi 168 mL/m² (up from 142 mL/m² 2 years ago), RVESVi 86 mL/m², RV ejection fraction 46%, LVEF 58%, and no residual VSD. His 12-lead ECG shows RBBB with QRS duration 162 ms. Under the 2020 ESC ACHD Guidelines, what is the most appropriate management?',
    investigations: [
      { parameter: 'CMR pulmonary regurgitant fraction', siValue: '48% (severe)', referenceRange: '<5%', flag: 'Critical' },
      { parameter: 'CMR RVEDVi / RVESVi', siValue: '168 mL/m² / 86 mL/m²', referenceRange: 'PVR trigger ≥160 / ≥80 mL/m²', flag: 'Critical' },
      { parameter: '12-lead ECG QRS duration', siValue: '162 ms (RBBB)', referenceRange: '<120 ms', flag: 'High' },
    ],
    options: [
      'Defer pulmonary valve replacement until overt NYHA class III right heart failure develops',
      'Start sildenafil and furosemide without valve intervention',
      'Refer for pulmonary valve replacement (transcatheter if anatomically suitable, otherwise surgical) because asymptomatic severe PR meets CMR volumetric thresholds (RVEDVi ≥160 mL/m² and RVESVi ≥80 mL/m²)',
      'Implant a primary prevention ICD immediately as a substitute for valve replacement',
      'Perform urgent heart-lung transplantation evaluation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In repaired Tetralogy of Fallot with severe pulmonary regurgitation, waiting until symptoms or irreversible RV failure occurs impairs post-PVR RV recovery. Under 2020 ESC ACHD Guidelines (Class IIa, Level C), pulmonary valve replacement should be considered in ASYMPTOMATIC patients with severe PR when progressive RV dilatation reaches RVEDVi ≥160 mL/m² OR RVESVi ≥80 mL/m² (or progressive decline in exercise capacity, RV/LV systolic dysfunction, or progressive TR). Both thresholds are met here (168 and 86 mL/m²).',
    incorrectOptionExplanations: {
      '0': 'Waiting for overt NYHA III failure risks irreversible RV myocardial fibrosis, failure of RV volume normalisation post-PVR, and ventricular arrhythmias.',
      '1': 'Medical vasodilators/diuretics do not correct free mechanical pulmonary regurgitation.',
      '3': 'Primary ICD alone does not unload the volume-overloaded RV; QRS ≥180 ms (with other risk factors) triggers EP/ICD risk evaluation alongside addressing haemodynamic lesions.',
      '4': 'He has preserved LVEF (58%) and mildly reduced RVEF (46%) with a standard surgically/percutaneously correctable valve lesion.',
    },
    pathophysiology:
      'Transannular patch repair destroys pulmonary valve competence; decades of severe diastolic regurgitant volume stretch the RV, creating mechanoelectrical fibrosis, QRS prolongation, and macro-reentrant ventricular tachycardia.',
    clinicalReasoning:
      'Asymptomatic repaired ToF + severe PR -> check CMR volumetric cut-offs (RVEDVi ≥160 mL/m² and/or RVESVi ≥80 mL/m²) -> refer for PVR before irreversible RV failure.',
    clinicalManagementImplications:
      'Evaluate RVOT geometry by CT/CMR for transcatheter vs surgical bioprosthetic PVR and perform pre-procedural arrhythmia risk assessment (Holter/EP review given QRS 162 ms).',
    examinationPearl:
      'Memorise the 2020 ESC ACHD CMR thresholds for PVR in asymptomatic repaired ToF: RVEDVi ≥160 mL/m² OR RVESVi ≥80 mL/m².',
    commonExaminationTrap:
      'Waiting for symptoms in repaired ToF until RVEDVi exceeds 200 mL/m², beyond the threshold where RV remodelling can normalise.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class 2a', levelOfEvidence: 'LOE B-NR' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),
];
