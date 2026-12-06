import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';
import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';

export const GENERAL_CARDIOLOGY_BATCH_25A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1201',
    batchId: 'phase-7a-batch-25',
    title: 'Isolated Posterior (Inferobasal) STEMI Recognition and Emergent Reperfusion',
    category: 'Acute coronary syndromes',
    subcategory: 'STEMI equivalents and posterior myocardial infarction',
    learningObjective: 'Recognise isolated posterior STEMI on standard and posterior ECG leads and activate immediate primary percutaneous coronary intervention.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '59-year-old man',
    medicalHistory: 'Hypertension and active smoking. Presents 75 minutes after abrupt onset of crushing central chest pain radiating to the left shoulder with diaphoresis.',
    clinicalExamination: 'BP 134/82 mmHg, HR 88 bpm, SpO2 98% on room air. Pale, clammy, normal heart sounds, clear lung fields.',
    clinicalVignette: 'A 59-year-old man presents with ongoing severe ischaemic chest pain for 75 minutes. His standard 12-lead ECG shows 2.5 mm horizontal ST-segment depression in leads V1 to V3 accompanied by tall broad R waves (R/S >1 in V2) and upright terminal T waves, without ST elevation in any standard lead. Posterior leads V7 to V9 are immediately recorded and reveal 1.0 mm ST-segment elevation. What is the diagnosis and most appropriate immediate action?',
    investigations: [
      { label: 'Standard 12-Lead ECG', value: '2.5 mm horizontal ST depression in V1-V3 with tall R waves (R/S >1 in V2) and upright T waves; no standard-lead ST elevation', abnormal: true },
      { label: 'Posterior Leads (V7-V9)', value: '1.0 mm ST-segment elevation in V7, V8, and V9', abnormal: true },
      { label: 'Bedside Echo', value: 'Akinesia of basal inferolateral (posterior) left ventricular wall', abnormal: true }
    ],
    options: [
      'Acute isolated posterior (inferobasal) STEMI (typically left circumflex or dominant RCA occlusion); activate the catheterisation laboratory immediately for emergent primary PCI',
      'Low-risk NSTE-ACS; admit to medical ward for serial troponins and routine angiography within 72 hours',
      'Anterior subendocardial ischaemia; start intravenous beta-blocker and observe until troponin returns',
      'Right ventricular hypertrophy with secondary strain; discharge with outpatient echocardiogram',
      'Acute pulmonary embolism; administer immediate systemic tenecteplase without coronary angiography'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Isolated horizontal ST-segment depression in V1-V3 with tall broad R waves and upright T waves represents the mirror-image reciprocal signature of acute transmural posterior (inferobasal) wall injury—most often from acute total left circumflex (LCx) occlusion. Confirming >=0.5 mm ST elevation in posterior leads V7-V9 (>=1.0 mm in men <40 yr) establishes acute STEMI under ESC 2023 and ACC/AHA 2025 ACS guidelines and mandates immediate primary PCI activation without waiting for troponin results.',
    incorrectOptionExplanations: {
      '1': 'Misclassifying isolated posterior STEMI as NSTEMI delays reperfusion of a totally occluded epicardial artery (usually LCx), leading to large inferolateral infarction, mitral regurgitation, and heart failure.',
      '2': 'Anterior subendocardial ischaemia typically shows diffuse ST depression maximal in V4-V6 (with ST elevation in aVR) and does NOT produce >=0.5 mm ST elevation in posterior leads V7-V9 with posterior akinesia.',
      '3': 'Acute crushing chest pain with dynamic posterior lead ST elevation and focal inferolateral wall akinesia is an acute coronary occlusion, not chronic RVH.',
      '4': 'Posterior lead V7-V9 ST elevation and basal inferolateral akinesia diagnose posterior STEMI; primary PCI (not blind PE thrombolysis) is indicated.'
    },
    pathophysiology: 'Because standard precordial leads V1-V3 view the posterior/inferobasal left ventricle from across the cardiac cavity, epicardial ST elevation and Q waves on the posterior wall project inverted onto V1-V3 as ST depression, tall R waves, and upright T waves.',
    clinicalReasoning: 'Whenever a patient with acute ischaemic chest pain has isolated ST depression maximal in V1-V3, ALWAYS record posterior leads V7-V9 immediately (5th intercostal space at posterior axillary line, mid-scapular line, and paraspinal border). Note that the diagnostic ST elevation threshold in V7-V9 is lower (>=0.5 mm) because of greater distance from the myocardium to the posterior chest wall.',
    clinicalManagementImplications: 'Give aspirin 300 mg immediately, anticoagulate with unfractionated heparin, activate emergent primary PCI (<90-120 min), and watch closely for posteromedial papillary muscle ischaemia/mitral regurgitation.',
    examinationPearl: 'ST depression in V1-V3 + tall R wave + upright T wave -> ALWAYS record posterior leads V7-V9 (>=0.5 mm STE confirms isolated posterior STEMI -> immediate primary PCI!).',
    commonExaminationTrap: 'Treating isolated posterior STEMI as routine NSTEMI because standard 12 leads show ST depression rather than elevation.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'angiography', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1202',
    batchId: 'phase-7a-batch-25',
    title: 'Modified Smith-Sgarbossa Criteria for Acute Coronary Occlusion in LBBB',
    category: 'Acute coronary syndromes',
    subcategory: 'STEMI diagnosis in left bundle branch block',
    learningObjective: 'Apply original and modified Smith-Sgarbossa criteria to identify acute transmural myocardial infarction in patients with pre-existing left bundle branch block.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '71-year-old woman',
    medicalHistory: 'Chronic pre-existing complete left bundle branch block documented on clinic ECGs for 4 years, hypertension, and diabetes. Presents with 60 minutes of severe squeezing substernal chest pain and diaphoresis.',
    clinicalExamination: 'BP 118/72 mmHg, HR 96 bpm, SpO2 97% on air. Diaphoretic, S4 gallop, bibasal crackles.',
    clinicalVignette: 'A 71-year-old woman with known chronic complete LBBB presents with 60 minutes of severe ischaemic chest pain. Her 12-lead ECG demonstrates LBBB (QRS 148 ms) with 1.5 mm CONCORDANT ST-segment elevation in leads I and V5-V6 (positive QRS complexes) and 5.5 mm discordant ST elevation in lead V2 where the preceding S-wave depth is 16 mm (ST/S ratio = -0.34). What is the correct ECG interpretation and immediate management?',
    investigations: [
      { label: '12-Lead ECG (LBBB)', value: 'QRS 148 ms; 1.5 mm concordant STE in I, V5-V6; discordant STE 5.5 mm / S-wave 16 mm in V2 (ST/S ratio = -0.34)', abnormal: true },
      { label: 'Prior Baseline ECG (1 year ago)', value: 'LBBB with normal appropriate discordant ST-T changes only', abnormal: false }
    ],
    options: [
      'Expected benign secondary repolarisation abnormality of chronic LBBB; await 3-hour serial troponins before angiography',
      'Positive Sgarbossa and modified Smith-Sgarbossa criteria (concordant STE >=1 mm AND discordant ST/S ratio <=-0.25) confirming acute transmural occlusion MI; activate immediate emergent primary PCI',
      'Acute MI can only be diagnosed in LBBB if the LBBB is confirmed to be completely new-onset',
      'Administer oral nitroglycerin and discharge if chest pain improves because LBBB precludes ECG diagnosis of STEMI',
      'Perform an inpatient treadmill stress test once troponin returns'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Normally in LBBB, ST segments and T waves are DISCORDANT (opposite direction) to the terminal QRS deflection (rule of appropriate discordance). Both CONCORDANT ST elevation >=1 mm in any lead with a positive QRS (original Sgarbossa score 5 points, >90% specific!) and excessively DISCORDANT ST elevation with an ST/S ratio <=-0.25 (modified Smith-Sgarbossa criterion, here -5.5/16 = -0.34, far more sensitive and specific than the old >=5 mm absolute cut-off!) are diagnostic of acute occlusion myocardial infarction in LBBB (and RV-paced rhythms), requiring immediate emergent reperfusion (primary PCI).',
    incorrectOptionExplanations: {
      '0': 'Concordant ST elevation in LBBB is NEVER normal—it carries >90% specificity for acute coronary occlusion and requires immediate cath-lab activation without waiting for troponin.',
      '2': 'Both ESC 2023 and ACC/AHA 2025 ACS guidelines explicitly emphasize that LBBB alone (even if new) is NOT automatically STEMI, whereas chronic LBBB WITH Sgarbossa/Smith-Sgarbossa criteria (or acute haemodynamic instability/ongoing ischaemia) IS a STEMI equivalent requiring immediate reperfusion.',
      '3': 'Discharging or delaying care in a patient meeting concordant and modified Smith-Sgarbossa criteria leads to massive infarction and death.',
      '4': 'Exercise stress testing is contraindicated in acute suspected ACS and uninterpretable for ischaemia in LBBB.'
    },
    pathophysiology: 'Left bundle branch block alters ventricular depolarisation sequence, producing predictable discordant secondary repolarisation shifts proportional to QRS amplitude (~10-15% of S wave); acute epicardial injury currents superimpose primary ST elevation that either flips discordant ST segments concordant or drives discordant ST elevation beyond 25% of the S-wave amplitude.',
    clinicalReasoning: 'Know all three modified Smith-Sgarbossa criteria cold: (1) Concordant ST elevation >=1 mm in >=1 lead with positive QRS; (2) Concordant ST depression >=1 mm in >=1 lead of V1-V3; (3) Excessively discordant ST elevation >=1 mm AND >=25% of the preceding S-wave depth (ST/S <=-0.25). These exact criteria also apply to right ventricular-paced ECGs (Barcelona criteria further add concordant STD >=1 mm in any lead or discordant >=1 mm in leads with max R/S <=6 mm)!',
    clinicalManagementImplications: 'Activate primary PCI immediately upon recognising positive Sgarbossa/Smith-Sgarbossa criteria, compare against prior ECGs without delaying reperfusion, and perform bedside echo if diagnostic uncertainty remains in equivocal LBBB.',
    examinationPearl: 'Modified Smith-Sgarbossa in LBBB or RV pacing: (1) Concordant STE >=1 mm, OR (2) Concordant STD >=1 mm in V1-V3, OR (3) Discordant ST/S ratio <=-0.25 (>=25% of S wave) -> Immediate Primary PCI!',
    commonExaminationTrap: 'Thinking "new LBBB = automatic STEMI" while conversely failing to activate the cath lab for a patient with KNOWN CHRONIC LBBB who meets concordant Sgarbossa criteria.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'angiography', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1203',
    batchId: 'phase-7a-batch-25',
    title: 'de Winter T-Wave Pattern as an Acute Proximal LAD Occlusion STEMI Equivalent',
    category: 'Acute coronary syndromes',
    subcategory: 'High-risk STEMI equivalent ECG patterns',
    learningObjective: 'Identify the de Winter ECG pattern as an acute proximal LAD occlusion equivalent requiring emergent reperfusion rather than delayed NSTE-ACS management.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '51-year-old man',
    medicalHistory: 'Hyperlipidaemia and family history of premature CAD. Presents 45 minutes after sudden severe crushing retrosternal chest pain with nausea and profuse sweating.',
    clinicalExamination: 'BP 122/76 mmHg, HR 92 bpm, SpO2 98% on room air. Appears acutely distressed and clammy.',
    clinicalVignette: 'A 51-year-old man presents with 45 minutes of severe crushing chest pain. His 12-lead ECG shows normal QRS duration with 2.0 mm UPSLOPING J-point ST-segment depression in leads V2 to V5 continuing directly into tall, prominent, symmetrical positive T waves, along with 1.0 mm ST-segment elevation in lead aVR and loss of precordial R-wave progression. There is no classic precordial ST elevation. What is the diagnosis and most appropriate immediate action?',
    investigations: [
      { label: '12-Lead ECG', value: '2 mm upsloping J-point ST depression in V2-V5 transitioning into tall, peaked, symmetric positive T waves + 1 mm ST elevation in aVR (de Winter pattern)', abnormal: true },
      { label: 'Serum Potassium', value: '4.2 mmol/L (normal — excludes hyperkalaemia)', abnormal: false }
    ],
    options: [
      'Benign early repolarisation variant; reassure and discharge after analgesia',
      'Severe acute hyperkalaemia; administer intravenous calcium gluconate and insulin-dextrose before cardiac workup',
      'de Winter T-wave STEMI equivalent signifying acute proximal LAD occlusion; activate immediate emergent primary PCI',
      'Wellens Type B pattern in a pain-free interval; defer angiography for 48 hours',
      'Non-specific diffuse subendocardial ischaemia; treat conservatively with fondaparinux for 72 hours'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'The de Winter ECG pattern—present in ~2% of acute anterior myocardial infarctions—consists of 1-3 mm upsloping ST-segment depression at the J-point in precordial leads V1-V6 that sweeps seamlessly into tall, prominent, symmetrical hyperacute positive T waves (usually accompanied by 0.5-1 mm ST elevation in aVR and poor R-wave progression). It has >95% positive predictive value for ACUTE PROXIMAL LAD OCCLUSION and is explicitly recognised by ESC 2023 and ACC/AHA 2025 ACS guidelines as a high-risk STEMI equivalent requiring immediate emergent primary PCI (do NOT wait for troponin or classic ST elevation!).',
    incorrectOptionExplanations: {
      '0': 'Benign early repolarisation shows concave J-point ELEVATION (not upsloping J-point depression) in an asymptomatic individual.',
      '1': 'Serum potassium is completely normal (4.2 mmol/L); hyperkalaemia produces narrow tented T waves without upsloping J-point ST depression in an acutely crushing chest pain patient.',
      '3': 'Wellens syndrome presents in a PAIN-FREE patient with biphasic or deeply INVERTED T waves in V2-V3; de Winter presents during ACTIVE severe pain with upsloping ST depression and tall POSITIVE hyperacute T waves.',
      '4': 'Treating a proximal LAD occlusion as routine NSTE-ACS with delayed 72-hour angiography causes extensive irreversible anterior myocardial necrosis and cardiogenic shock.'
    },
    pathophysiology: 'Acute proximal LAD occlusion with delayed or altered subendocardial-to-epicardial sarcolemmal ATP-sensitive potassium (K-ATP) channel activation prevents classical epicardial ST elevation while generating massive persistent hyperacute positive T waves with J-point depression.',
    clinicalReasoning: 'Keep the two classic proximal LAD non-STEMI-looking traps cleanly separated: (1) de WINTER = ACTIVE severe pain + upsloping J-point ST depression + tall POSITIVE T waves in V2-V5 -> IMMEDIATE Primary PCI (STEMI equivalent!); (2) WELLENS = PAIN-FREE + biphasic/deeply INVERTED T waves in V2-V3 -> NO stress test, early invasive angiography!',
    clinicalManagementImplications: 'Activate the primary PCI pathway immediately, administer aspirin and anticoagulation, and monitor continuously for ventricular fibrillation or evolution into overt anterior ST elevation.',
    examinationPearl: 'de Winter pattern (active chest pain + upsloping J-point ST depression V2-V5 sweeping into tall symmetric POSITIVE T waves + mild STE in aVR) = Acute Proximal LAD Occlusion STEMI equivalent -> Immediate Primary PCI!',
    commonExaminationTrap: 'Waiting for troponins or classical ST elevation in a patient with the de Winter ECG pattern, or confusing it with hyperkalaemia or Wellens syndrome.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'angiography', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1204',
    batchId: 'phase-7a-batch-25',
    title: 'Post-PCI Antithrombotic Strategy in Atrial Fibrillation and ACS (2023 ESC vs 2025 ACC/AHA & AUGUSTUS)',
    category: 'Acute coronary syndromes',
    subcategory: 'Combined anticoagulation and antiplatelet therapy',
    learningObjective: 'Apply AUGUSTUS trial evidence and distinguish 2023 ESC ACS versus 2025 ACC/AHA ACS aspirin-discontinuation timing and PPI gastroprotection criteria in patients with AF undergoing PCI for ACS.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '73-year-old man',
    medicalHistory: 'Persistent non-valvular atrial fibrillation (CHA2DS2-VA score 4) taking apixaban 5 mg twice daily. Underwent uncomplicated drug-eluting stent PCI to a mid-RCA lesion 5 days ago for NSTEMI. Normal renal function (eGFR 74 mL/min/1.73m2), weight 82 kg, no prior stent thrombosis, standard ischaemic risk, age 73 years receiving combined oral anticoagulant plus antiplatelet therapy.',
    clinicalExamination: 'BP 126/74 mmHg, HR 70 bpm irregularly irregular. Radial access site clean, ready for hospital discharge.',
    clinicalVignette: 'A 73-year-old man with persistent AF (CHA2DS2-VA score 4) underwent uncomplicated mid-RCA DES PCI 5 days ago for NSTEMI and received aspirin, clopidogrel, and apixaban during his inpatient stay. He is now ready for hospital discharge with no anatomical high-ischaemic-risk features. Under the 2023 ESC Acute Coronary Syndromes Guidelines (supported by the AUGUSTUS trial), what is the default recommended antithrombotic discharge regimen?',
    investigations: [
      { label: 'Renal & FBC', value: 'eGFR 74 mL/min/1.73m2, Hb 134 g/L, platelets 220 x10^9/L', abnormal: false },
      { label: 'PCI Details', value: 'Single 3.5 x 22 mm DES in mid-RCA, optimal IVUS expansion, no bifurcation/LM/stent-thrombosis risk', abnormal: false }
    ],
    options: [
      'Continue triple therapy with warfarin (INR 2.0-3.0), aspirin, and ticagrelor for a full 12 months',
      'Stop apixaban for 12 months and discharge on aspirin plus ticagrelor alone',
      'Continue triple therapy with apixaban, aspirin, and clopidogrel for 6 full months',
      'Stop aspirin at hospital discharge (<=1 week default under 2023 ESC ACS) and discharge on dual antithrombotic therapy with full-dose apixaban 5 mg twice daily plus clopidogrel 75 mg daily (with PPI gastroprotection given combined OAC + antiplatelet therapy) for up to 12 months, transitioning to apixaban monotherapy thereafter',
      'Discharge on aspirin 75 mg daily plus half-dose apixaban 2.5 mg twice daily without a P2Y12 inhibitor'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In the 2x2 factorial AUGUSTUS trial (4,614 patients with AF and recent ACS or PCI; NEJM 2019;380:1509-1524), apixaban reduced the primary safety endpoint of ISTH major or clinically relevant nonmajor (CRNM) bleeding compared with warfarin (10.5% vs 14.7%; HR 0.69), and omitting aspirin (placebo vs aspirin on top of OAC + P2Y12 inhibitor, predominantly clopidogrel) reduced ISTH major or clinically relevant nonmajor (CRNM) bleeding from 16.1% to 9.0% (HR 1.89 for aspirin vs placebo, P<0.001) without significantly increasing death or overall ischaemic events. Note the distinct guideline timing windows for discontinuing aspirin: (1) 2023 ESC ACS Guidelines (Section 6.5, Class I, Level A) recommend a default triple antithrombotic therapy duration of up to 1 week (typically stopping aspirin at hospital discharge), extendable up to 1 month (Class IIa) only when ischaemic/stent-thrombosis risk outweighs bleeding risk; (2) 2025 ACC/AHA ACS Guidelines (Section 8.3.2, Class 1, Level A) recommend discontinuing aspirin after 1 to 4 weeks of triple therapy and continuing OAC plus a P2Y12 inhibitor (preferably clopidogrel). For gastroprotection, both guidelines recommend a PPI (Class I/1) specifically in patients receiving combined antithrombotic therapy (such as OAC plus antiplatelet therapy or DAPT) who are at elevated risk of GI bleeding—which includes combined OAC + antiplatelet regimens—selecting a non-CYP2C19-inhibiting PPI (e.g. pantoprazole) with clopidogrel.',
    incorrectOptionExplanations: {
      '0': 'Warfarin + aspirin + ticagrelor carries extreme, unacceptable bleeding risk; potent P2Y12 inhibitors (ticagrelor/prasugrel) are Class III avoided as part of triple therapy with OAC.',
      '1': 'DAPT alone (stopping OAC) is markedly inferior to OAC for AF stroke prevention (ACTIVE-W) and exposes a CHA2DS2-VA 4 patient to disabling cardioembolic stroke.',
      '2': 'Six months of triple therapy is obsolete and causes excessive major/intracranial haemorrhage without proven ischaemic advantage in uncomplicated PCI.',
      '4': 'Inappropriately underdosing apixaban to 2.5 mg twice daily (he meets zero dose-reduction criteria: age 73 <80, weight 82 >60, normal creatinine) increases stroke risk, and omitting a P2Y12 inhibitor right after DES PCI risks acute stent thrombosis.'
    },
    pathophysiology: 'Atrial fibrillation generates fibrin-rich stagnant atrial thrombi (requiring Factor Xa/thrombin inhibition), while fresh coronary stents trigger platelet-rich arterial thrombosis (requiring P2Y12 inhibition); adding aspirin on top of OAC + P2Y12 inhibitor markedly increases ISTH major or clinically relevant nonmajor bleeding while offering minimal incremental antithrombotic benefit in uncomplicated PCI.',
    clinicalReasoning: 'Distinguish the two major guideline frameworks cleanly: (1) 2023 ESC ACS default triple therapy = <=1 week (in-hospital / discharge; extendable up to 1 month if high ischaemic risk outweighs bleeding risk), then DOAC + clopidogrel up to 12 months, then DOAC monotherapy after 12 months; (2) 2025 ACC/AHA ACS recommends discontinuing aspirin after 1 to 4 weeks and continuing OAC + P2Y12 inhibitor (preferably clopidogrel); (3) PPI prophylaxis is Class I/1 recommended when combined antithrombotic therapy (OAC + antiplatelet or DAPT) confers elevated GI bleeding risk (prefer pantoprazole with clopidogrel).',
    clinicalManagementImplications: 'Prescribe pantoprazole or rabeprazole (avoid omeprazole/esomeprazole with clopidogrel due to CYP2C19 inhibition) when combining OAC + antiplatelet therapy or in patients with GI bleeding risk factors, document the exact 12-month stop date for clopidogrel so apixaban monotherapy ensues cleanly, and avoid inappropriate off-label DOAC underdosing.',
    examinationPearl: 'AUGUSTUS primary safety outcome: 9.0% vs 16.1% ISTH major or clinically relevant nonmajor (CRNM) bleeding (placebo vs aspirin). Aspirin stop timing: 2023 ESC ACS = <=1 week default (up to 1 mo if high ischaemic risk); 2025 ACC/AHA ACS = 1-4 weeks. Add a PPI (Class I/1) for combined antithrombotic therapy / elevated GI bleeding risk.',
    commonExaminationTrap: 'Conflating ESC (<=1 week default) and 2025 ACC/AHA (1-4 weeks) aspirin-discontinuation windows, mislabelling the AUGUSTUS 9.0% vs 16.1% endpoint as major bleeding alone rather than ISTH major or CRNM bleeding, or combining ticagrelor/prasugrel in triple therapy.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class 1', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['qbank', 'angiography', 'guidelines'],
    version: 2,
    workflowStatus: 'Specialist Review',
    dateOfEvidenceVerification: '2026-12-06',
    flaggedForAudit: true,
    reviewNotes: 'Audit revision v2 (pending specialist review): Specified 2023 ESC ACS in stem; distinguished 2023 ESC ACS (Section 6.5, <=1 week default, up to 1 month if high ischaemic risk) vs 2025 ACC/AHA ACS (Circulation 2025;151:e771-e862, Section 8.3.2, aspirin discontinuation at 1-4 weeks); clarified PPI indication (combined antithrombotic therapy / elevated GI bleeding risk); labelled AUGUSTUS 9.0% vs 16.1% accurately as ISTH major or clinically relevant nonmajor (CRNM) bleeding (NEJM 2019;380:1509-1524, primary safety endpoint, HR 1.89).',
    additionalApprovalHistory: [
      {
        action: 'edited',
        fromStatus: 'Draft',
        toStatus: 'Specialist Review',
        timestampIso: '2026-12-06T09:18:00.000Z',
        notes: 'v2 audit correction routed to Specialist Review (excluded from guest practice pending specialist sign-off). Sources: 2025 ACC/AHA ACS Guideline (doi:10.1161/CIR.0000000000001309, Section 8.3.2); 2023 ESC ACS Guidelines (Section 6.5); AUGUSTUS Trial (NEJM 2019;380:1509-1524, primary safety endpoint: ISTH major or CRNM bleeding 9.0% vs 16.1%).',
      },
    ],
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1205',
    batchId: 'phase-7a-batch-25',
    title: 'Risk-Factor-Weighted Clinical Likelihood and Non-Invasive Test Selection in Chronic Coronary Syndrome',
    category: 'Chronic coronary syndromes',
    subcategory: 'Pre-test probability and diagnostic test selection',
    learningObjective: 'Apply the 2024 ESC Chronic Coronary Syndromes diagnostic algorithm to match pre-test clinical likelihood and patient anatomy to the optimal non-invasive imaging modality.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '69-year-old man',
    medicalHistory: 'Prior percutaneous coronary intervention with three stents (proximal LAD 2.75 mm, mid-LCx 2.5 mm, mid-RCA 3.0 mm) 4 years ago, hypertension, hyperlipidaemia, and Stage 3a CKD. Presents with 2 months of recurrent typical exertional chest tightness (CCS Class II) on brisk walking.',
    clinicalExamination: 'BP 132/76 mmHg, HR 66 bpm. Normal physical exam, baseline resting ECG shows left bundle branch block (QRS 140 ms).',
    clinicalVignette: 'A 69-year-old man with three prior small-calibre coronary stents (2.5-2.75 mm) and baseline LBBB presents with recurrent stable CCS Class II exertional angina. His resting LVEF is 56%. According to the 2024 ESC Chronic Coronary Syndromes guidelines, what is the most appropriate initial non-invasive diagnostic test to assess myocardial ischaemia?',
    investigations: [
      { label: 'Resting 12-Lead ECG', value: 'Complete left bundle branch block (QRS 140 ms)', abnormal: true },
      { label: 'Prior Coronary History', value: '3 drug-eluting stents (2.5-3.0 mm diameter) implanted 4 years ago', abnormal: true },
      { label: 'Resting Echo', value: 'LVEF 56%, septal bounce due to LBBB', abnormal: false }
    ],
    options: [
      'Standard Bruce protocol treadmill exercise ECG without imaging',
      'Non-contrast coronary artery calcium (CAC) score alone',
      'Coronary CT angiography as the optimal test to evaluate 2.5 mm in-stent restenosis',
      'Immediate invasive coronary angiography without trial of medical therapy or ischaemia assessment',
      'Vasodilator stress perfusion cardiac MRI (or stress PET/SPECT/vasodilator stress imaging) to quantify inducible ischaemia without LBBB or stent-blooming artefacts'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In a patient with high clinical likelihood of obstructive CAD, prior small-calibre coronary stents (<3.0 mm, where metallic stent-blooming artefacts degrade coronary CT angiography accuracy), and baseline complete LBBB (which renders exercise ECG completely uninterpretable for ST-segment shifts and causes false-positive septal defects on exercise/dobutamine stress SPECT/echo), vasodilator stress perfusion cardiac MRI (adenosine/regadenoson CMR) or stress PET provides Class I high-accuracy ischaemia and viability quantification unaffected by LBBB or metallic stent artefacts.',
    incorrectOptionExplanations: {
      '0': 'Exercise ECG has poor diagnostic accuracy in general and is completely NON-DIAGNOSTIC (Class III) for ischaemia in the presence of complete LBBB.',
      '1': 'CAC scoring is used for asymptomatic primary prevention risk stratification and cannot evaluate symptomatic patients with existing coronary stents.',
      '2': 'Standard CCTA is strongly preferred in patients WITHOUT prior stents/heavy calcium and low-to-moderate likelihood (>5-50%); metallic blooming in 2.5-2.75 mm stents severely limits CCTA luminal evaluation for in-stent restenosis.',
      '3': 'Direct invasive coronary angiography is reserved for very high likelihood (>85%) with refractory severe angina (CCS III-IV) despite OMT, LV dysfunction/high-risk features, or ACS—not stable CCS II before medical optimisation/functional assessment.'
    },
    pathophysiology: 'LBBB causes asynchronous septal contraction and secondary ST-T shifts that confound exercise ECG and exercise-induced wall-motion/SPECT perfusion assessment, while hyperaemic vasodilator stress CMR directly images first-pass myocardial gadolinium perfusion across all territories independent of heart-rate-driven septal dyssynchrony.',
    clinicalReasoning: 'Match every patient cleanly to the right ESC 2024 CCS modality: (1) Low-to-moderate RF-CL (>5-50%) + no stents/heavy calcium -> CCTA (Class I); (2) Moderate-to-high RF-CL (15-85%) OR prior stents/heavy calcium/known CAD -> Functional stress imaging (stress CMR, PET, SPECT, or stress echo; Class I); (3) Baseline LBBB -> specifically choose VASODILATOR stress perfusion CMR or vasodilator PET (avoid exercise ECG and avoid exercise/dobutamine SPECT septal artefacts!); (4) Very high likelihood (>85%) + refractory severe symptoms -> Direct ICA with FFR/iFR.',
    clinicalManagementImplications: 'Optimise antianginal and secondary preventive therapy immediately while scheduling vasodilator stress perfusion CMR; escalate to invasive angiography with intracoronary imaging/physiology if extensive ischaemia (>=10% myocardium) or refractory symptoms persist.',
    examinationPearl: 'Prior small stents (<3 mm) + LBBB + stable angina -> Vasodilator stress perfusion CMR (or PET) beats CCTA (stent blooming!), exercise ECG (uninterpretable in LBBB!), and exercise SPECT (LBBB septal artefact!).',
    commonExaminationTrap: 'Ordering CCTA to evaluate 2.5 mm stents or ordering an exercise ECG in a patient with complete LBBB.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' }
    ],
    trialIds: ['study-ce-marc', 'study-mr-inform'],
    relatedModuleLinks: ['qbank', 'cmr', 'ct', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1206',
    batchId: 'phase-7a-batch-25',
    title: 'Haemodynamics and Pharmacotherapy Pitfalls in Symptomatic Myocardial Bridging',
    category: 'Chronic coronary syndromes',
    subcategory: 'Congenital coronary anomalies and myocardial bridging',
    learningObjective: 'Manage haemodynamically significant symptomatic myocardial bridging using negative inotropes/chronotropes while avoiding nitrates and unnecessary stenting.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '44-year-old man',
    medicalHistory: 'Recurrent exertional angina and dyspnoea on vigorous jogging for 1 year. No traditional atherosclerotic risk factors. Exercise stress echo shows reversible mid-anterior wall ischaemia.',
    clinicalExamination: 'BP 124/76 mmHg, HR 78 bpm. Normal physical examination.',
    clinicalVignette: 'A 44-year-old man with exertional angina and anterior inducible ischaemia undergoes coronary angiography and IVUS, revealing a deep, long (28 mm) mid-LAD myocardial bridge with 85% systolic luminal compression ("milking effect") and normal diastolic luminal diameter, without obstructive atherosclerotic plaque. Dobutamine-provoked diastolic instantaneous wave-free ratio (dPR/iFR) across the bridge falls to 0.78 (haemodynamically significant). Interestingly, sublingual glyceryl trinitrate previously WORSENED his chest pain. What is the most appropriate first-line treatment?',
    investigations: [
      { label: 'Coronary Angiography & IVUS', value: '28 mm deep mid-LAD myocardial bridge with 85% systolic compression ("milking") and characteristic IVUS echolucent "half-moon" sign; no atherosclerotic stenosis', abnormal: true },
      { label: 'Dobutamine Diastolic Physiology', value: 'Resting iFR 0.94; dobutamine-provoked diastolic iFR 0.78 (significant dynamic ischaemia)', abnormal: true }
    ],
    options: [
      'First-line beta-blocker (or non-dihydropyridine calcium channel blocker if beta-blocker intolerant) to slow heart rate, prolong diastole, and reduce systolic compression—strictly AVOIDING nitrates and routine stenting',
      'High-dose long-acting oral isosorbide mononitrate plus sublingual GTN as first-line monotherapy',
      'Routine drug-eluting stent implantation across the bridged mid-LAD segment as first-line therapy',
      'Systemic intravenous dobutamine conditioning to overcome systolic compression',
      'Immediate emergency coronary artery bypass grafting before trying any pharmacotherapy'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Symptomatic haemodynamically significant myocardial bridging is treated first-line with BETA-BLOCKERS (or non-dihydropyridine calcium channel blockers such as diltiazem/verapamil, or ivabradine as an adjunct) because reducing heart rate and myocardial contractility directly prolongs diastolic coronary filling time and decreases extrinsic systolic muscular compression of the tunnelled LAD. Conversely, NITRATES are strictly avoided because they accentuate systolic compression (via increased vessel wall compliance and reflex sympathetic tachycardia), paradoxically WORSENING angina—just as this patient experienced! Routine PCI/stenting is avoided due to exceptionally high rates of stent fracture, in-stent restenosis, and coronary perforation.',
    incorrectOptionExplanations: {
      '1': 'Nitrates are famously counterproductive in myocardial bridging: arterial relaxation and reflex tachycardia worsen systolic compression and diastolic flow delay, exacerbating ischaemic symptoms.',
      '2': 'Stenting inside a heavily contracting intramuscular tunnel subjects metal struts to relentless cyclic radial crushing, leading to high rates of stent fracture, restenosis, thrombosis, and perforation.',
      '3': 'Dobutamine increases contractility and heart rate, worsening dynamic bridge compression (which is precisely why dobutamine is used diagnostically to unmask bridge ischaemia!).',
      '4': 'Surgical unroofing (myotomy) or CABG is reserved ONLY for deeply symptomatic patients who remain refractory despite maximally tolerated beta-blocker/CCB/ivabradine medical therapy.'
    },
    pathophysiology: 'An intramyocardial tunnelled segment of the mid-LAD is compressed during systole, with delayed early-diastolic relaxation impeding diastolic coronary inflow—especially during tachycardia and catecholamine surges—producing dynamic diastolic pressure drop (detected best by diastolic-specific indices like dobutamine iFR/dPR rather than mean-cycle FFR).',
    clinicalReasoning: 'Four high-yield board facts on myocardial bridging: (1) Almost always mid-LAD; IVUS shows the classic echolucent "half-moon" sign; (2) Diastolic indices during dobutamine (dobutamine iFR/dPR) are superior to adenosine FFR (which averages systole and diastole and underestimates dynamic bridge ischaemia); (3) First-line therapy = Beta-blocker (+/- non-DHP CCB or ivabradine); (4) AVOID NITRATES and AVOID STENTING (reserve surgical myotomy/unroofing for refractory cases)!',
    clinicalManagementImplications: 'Initiate bisoprolol or metoprolol (titrating resting HR to 55-60 bpm), counsel the patient to avoid nitrates and sympathomimetic stimulants, treat any coexisting proximal atherosclerosis (common just proximal to bridges due to disturbed low shear stress), and refer for surgical unroofing only if refractory.',
    examinationPearl: 'Symptomatic Myocardial Bridging (mid-LAD "milking" + IVUS half-moon sign): First-line = Beta-blocker (or non-DHP CCB); AVOID NITRATES (worsen systolic compression & angina!) and AVOID STENTING (fracture/restenosis/perforation)!',
    commonExaminationTrap: 'Prescribing nitrates or stenting a symptomatic myocardial bridge instead of initiating beta-blocker therapy.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['qbank', 'angiography', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1207',
    batchId: 'phase-7a-batch-25',
    title: 'Low-Dose Anti-Inflammatory Colchicine in Chronic Coronary Disease (LoDoCo2 and ESC 2024)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Residual inflammatory risk and secondary prevention',
    learningObjective: 'Select eligible patients and safety contraindications for low-dose colchicine (0.5 mg daily) in chronic coronary syndrome secondary prevention.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Multivessel coronary artery disease with prior NSTEMI 2 years ago and recurrent PCI 8 months ago despite well-controlled LDL-C (1.2 mmol/L on rosuvastatin 40 mg + ezetimibe 10 mg), BP 122/74 mmHg, and smoking cessation. Normal renal function (eGFR 76 mL/min/1.73m2) and normal hepatic function. No chronic infections or macrolide/cyclosporine use.',
    clinicalExamination: 'BP 122/74 mmHg, HR 62 bpm. Normal physical exam.',
    clinicalVignette: 'A 64-year-old man with recurrent atherosclerotic coronary events despite optimal LDL-C (1.2 mmol/L), controlled BP, and antiplatelet therapy has a persistently elevated high-sensitivity C-reactive protein (hs-CRP 4.2 mg/L), normal renal function (eGFR 76 mL/min/1.73m2), and no interacting CYP3A4/P-gp drugs. Based on LoDoCo2, COLCOT, and the 2024 ESC CCS / 2023 AHA/ACC CCD guidelines, which statement regarding low-dose colchicine (0.5 mg once daily) is correct?',
    investigations: [
      { label: 'Lipids & Inflammation', value: 'LDL-C 1.2 mmol/L (at goal), hs-CRP 4.2 mg/L (elevated residual inflammatory risk)', abnormal: true },
      { label: 'Renal & Hepatic Function', value: 'eGFR 76 mL/min/1.73m2, normal LFTs and FBC', abnormal: false }
    ],
    options: [
      'Colchicine 0.5 mg daily is contraindicated in chronic coronary disease because it only treats acute gout and pericarditis',
      'Low-dose colchicine (0.5 mg once daily) is recommended as an evidence-based anti-inflammatory therapy (ESC 2024 CCS Class IIa, Level A; AHA/ACC 2023 CCD Class IIb) to reduce recurrent MI, stroke, and ischaemia-driven revascularisation—avoiding use in severe CKD (eGFR <30 mL/min/1.73m2) or with strong CYP3A4/P-gp inhibitors (e.g., clarithromycin)',
      'Colchicine 1.5 mg three times daily is required to achieve cardiovascular protection and is safe in dialysis patients',
      'Low-dose colchicine replaces high-intensity statin therapy once LDL-C falls below 1.4 mmol/L',
      'Oral prednisolone 20 mg daily is preferred over colchicine for long-term atherosclerotic inflammation suppression'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In LoDoCo2 (5,522 patients with chronic coronary disease) and COLCOT (4,745 post-MI patients), low-dose colchicine 0.5 mg once daily reduced major adverse cardiovascular events (CV death, spontaneous MI, ischaemic stroke, or ischaemia-driven revascularisation) by 23-31% on top of optimal statin and antiplatelet therapy by targeting NLRP3 inflammasome/IL-1beta/IL-6 vascular inflammation. Consequently, the 2024 ESC Chronic Coronary Syndromes guidelines upgraded low-dose colchicine (0.5 mg daily) to Class IIa, Level A (and AHA/ACC 2023 CCD Class IIb, Level B-R) for atherosclerotic CAD—provided severe CKD (eGFR <30 mL/min/1.73m2), severe hepatic dysfunction, and strong CYP3A4/P-gp inhibitors (clarithromycin, ketoconazole, cyclosporine, ritonavir) are absent.',
    incorrectOptionExplanations: {
      '0': 'LoDoCo2 and COLCOT firmly established low-dose colchicine 0.5 mg daily as an FDA- and ESC-guideline-endorsed cardiovascular secondary prevention agent.',
      '2': 'Only ultra-low-dose colchicine 0.5 mg once daily is used for ASCVD prevention; high dosing causes severe GI toxicity, myopathy, and bone marrow suppression, and colchicine is contraindicated in severe CKD/dialysis.',
      '3': 'Colchicine addresses RESIDUAL INFLAMMATORY risk strictly AS AN ADD-ON to (never a replacement for) intensive LDL-C-lowering statin therapy.',
      '4': 'Chronic systemic corticosteroids worsen hypertension, diabetes, dyslipidaemia, fluid retention, and cardiovascular mortality.'
    },
    pathophysiology: 'Cholesterol crystals inside atherosclerotic plaques activate the macrophage NLRP3 inflammasome, releasing IL-1beta and IL-6 that destabilise fibrous caps; colchicine inhibits microtubule polymerisation, blunting neutrophil chemotaxis and NLRP3 inflammasome assembly.',
    clinicalReasoning: 'Notice the evolving guideline position: ESC 2024 CCS upgraded colchicine 0.5 mg daily to Class IIa, Level A in chronic atherosclerotic CAD (note also the later neutral CLEAR-SYNERGY trial specifically in acute post-STEMI, reinforcing that chronic stable atherosclerotic CAD with residual inflammatory risk and normal renal function is the clearest sweet spot!). Always screen eGFR (>=30) and CYP3A4/P-gp interactions (especially clarithromycin and statin-colchicine myopathy awareness) before prescribing.',
    clinicalManagementImplications: 'Prescribe colchicine 0.5 mg once daily, warn the patient to pause colchicine if prescribed clarithromycin or experiencing acute renal injury/severe diarrhoea, and maintain full statin + ezetimibe + antiplatelet therapy.',
    examinationPearl: 'Low-dose Colchicine 0.5 mg OD in chronic CAD (LoDoCo2 / ESC 2024 CCS Class IIa, Level A): targets residual NLRP3 inflammation to cut MI/stroke/revasc; AVOID if eGFR <30 or co-prescribed strong CYP3A4/P-gp inhibitors (clarithromycin/cyclosporine)!',
    commonExaminationTrap: 'Prescribing colchicine in Stage 4-5 CKD (eGFR <30) or concurrently with clarithromycin/cyclosporine, which causes fatal pancytopenia and rhabdomyolysis.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1208',
    batchId: 'phase-7a-batch-25',
    title: 'Soluble Guanylate Cyclase Stimulator (Vericiguat) in Worsening HFrEF (VICTORIA)',
    category: 'Heart failure',
    subcategory: 'Worsening HFrEF add-on pharmacotherapy',
    learningObjective: 'Identify eligible worsening HFrEF candidates and drug contraindications for vericiguat according to VICTORIA and ESC/AHA heart failure guidelines.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '68-year-old man',
    medicalHistory: 'Ischaemic HFrEF (LVEF 28%, NYHA Class III) recently discharged 3 weeks ago after an admission for acute decompensated heart failure requiring IV furosemide. Taking maximally tolerated sacubitril/valsartan, carvedilol, eplerenone, dapagliflozin, and oral bumetanide. NT-proBNP remains 3,400 ng/L. No PDE-5 inhibitor use.',
    clinicalExamination: 'BP 108/66 mmHg, HR 62 bpm (sinus rhythm). Mild ankle oedema, clear chest.',
    clinicalVignette: 'A 68-year-old man with HFrEF (LVEF 28%) recently hospitalised for worsening heart failure remains NYHA Class III with elevated NT-proBNP (3,400 ng/L) despite maximally tolerated quadruple GDMT (ARNI, beta-blocker, MRA, SGLT2 inhibitor) and resting HR 62 bpm. His systolic BP is 108 mmHg and eGFR is 44 mL/min/1.73m2. Adding which medication is supported by the VICTORIA trial (ESC/AHA Class IIb) to reduce cardiovascular death or heart failure hospitalisation?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'LVEF 28%, QRS 102 ms (not CRT-eligible)', abnormal: true },
      { label: 'Biomarkers & Renal', value: 'NT-proBNP 3,400 ng/L, eGFR 44 mL/min/1.73m2, K+ 4.7 mmol/L', abnormal: true },
      { label: 'ECG', value: 'Sinus rhythm 62 bpm, QRS 102 ms', abnormal: false }
    ],
    options: [
      'Ivabradine 7.5 mg twice daily',
      'Sildenafil 50 mg three times daily',
      'Vericiguat (soluble guanylate cyclase stimulator, starting 2.5 mg daily titrated to 10 mg daily), ensuring avoidance of concurrent PDE-5 inhibitors or riociguat',
      'Discontinue sacubitril/valsartan and switch to atenolol monotherapy',
      'Oral diltiazem 240 mg daily'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In the VICTORIA trial (5,050 high-risk HFrEF patients with LVEF <45% and recent worsening HF hospitalisation within 6 months or outpatient IV diuretics within 3 months), adding the oral soluble guanylate cyclase (sGC) stimulator vericiguat (titrated from 2.5 to 10 mg once daily) significantly reduced the primary composite of cardiovascular death or first HF hospitalisation by 10% (HR 0.90; absolute risk reduction 4.2 events per 100 patient-years, NNT ~24 over 1 year), without causing hyperkalaemia or worsening renal function (usable down to eGFR 15 mL/min/1.73m2!). Both ESC and AHA/ACC/HFSA guidelines assign vericiguat Class IIb for worsening HFrEF despite quadruple GDMT—strictly avoiding concomitant PDE-5 inhibitors (sildenafil/tadalafil) or riociguat due to synergistic severe hypotension.',
    incorrectOptionExplanations: {
      '0': 'Ivabradine requires resting sinus heart rate >=70 bpm (here HR is already 62 bpm on carvedilol).',
      '1': 'PDE-5 inhibitors have no proven benefit in HFrEF without Group 1 PAH and are contraindicated alongside sGC stimulators/nitrates.',
      '3': 'Stopping life-saving sacubitril/valsartan for atenolol (not an evidence-based HFrEF beta-blocker) worsens survival.',
      '4': 'Non-dihydropyridine calcium channel blockers (diltiazem/verapamil) are Class III (Harm) in HFrEF due to negative inotropy and worsening heart failure.'
    },
    pathophysiology: 'Oxidative stress and endothelial dysfunction in worsening HFrEF impair nitric oxide (NO) bioavailability and sGC-cGMP-PKG signalling, causing myocardial stiffness and vascular constriction; vericiguat directly stimulates sGC independently of NO and sensitises sGC to endogenous NO, restoring cGMP signalling.',
    clinicalReasoning: 'Check every add-on HFrEF eligibility gate cleanly: (1) Already on quadruple GDMT (ARNI + BB + MRA + SGLT2i); (2) QRS 102 ms -> NOT CRT-eligible; (3) Resting HR 62 bpm -> NOT ivabradine-eligible (needs sinus HR >=70 bpm); (4) Recent worsening HF event + LVEF <45% + SBP >=100 mmHg + eGFR >=15 -> VERICIGUAT (Class IIb)! Note also VICTORIA subgroup attenuation at extreme NT-proBNP >8,000 ng/L, whereas here NT-proBNP is 3,400 ng/L (ideal sweet spot!).',
    clinicalManagementImplications: 'Start vericiguat 2.5 mg once daily with food, double every 2 weeks to target 10 mg daily as tolerated by blood pressure (hold/reduce if SBP <90 mmHg with symptoms), counsel strictly to avoid PDE-5 inhibitors/riociguat, and monitor haemoglobin lightly (mild anaemia noted in trial).',
    examinationPearl: 'Vericiguat (VICTORIA, Class IIb): oral sGC stimulator for recent WORSENING HFrEF (LVEF <45%) despite quadruple GDMT; safe down to eGFR 15 with NO hyperkalaemia; strictly AVOID PDE-5 inhibitors/riociguat and pregnancy!',
    commonExaminationTrap: 'Prescribing ivabradine when resting sinus HR is 62 bpm (<70 bpm threshold) or co-prescribing vericiguat with sildenafil/tadalafil.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1209',
    batchId: 'phase-7a-batch-25',
    title: 'Hydralazine and Isosorbide Dinitrate Indications in HFrEF (A-HeFT and RAASi Intolerance)',
    category: 'Heart failure',
    subcategory: 'HFrEF vasodilator therapy and special populations',
    learningObjective: 'Identify both Class I (self-identified Black patients with persistent NYHA III-IV HFrEF) and Class IIa/IIb (RAASi-intolerant HFrEF) indications for hydralazine plus isosorbide dinitrate.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 90,
    patientDemographics: '58-year-old Black man',
    medicalHistory: 'Non-ischaemic HFrEF (LVEF 26%) with persistent NYHA Class III exertional dyspnoea despite optimal target-dose sacubitril/valsartan (97/103 mg BD), carvedilol (25 mg BD), spironolactone (25 mg OD), and empagliflozin (10 mg OD). Resting BP remains 134/82 mmHg and resting HR 64 bpm (sinus rhythm, QRS 106 ms).',
    clinicalExamination: 'BP 134/82 mmHg, HR 64 bpm. Mildly elevated JVP, clear lungs, no peripheral oedema.',
    clinicalVignette: 'A 58-year-old self-identified Black man with HFrEF (LVEF 26%, narrow QRS 106 ms) remains persistently symptomatic (NYHA Class III) with BP 134/82 mmHg and HR 64 bpm despite maximal target-dose quadruple GDMT (ARNI, carvedilol, spironolactone, empagliflozin). According to the A-HeFT trial and 2022 AHA/ACC/HFSA Heart Failure guidelines, which additional therapy carries a Class I, Level A recommendation to reduce mortality and heart failure hospitalisations?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'LVEF 26%, dilated LV, no severe primary valve disease', abnormal: true },
      { label: 'ECG', value: 'Sinus rhythm 64 bpm, QRS 106 ms', abnormal: false },
      { label: 'Blood Pressure & Renal', value: 'BP 134/82 mmHg, eGFR 62 mL/min/1.73m2, K+ 4.4 mmol/L', abnormal: false }
    ],
    options: [
      'Amlodipine 10 mg daily for mortality reduction',
      'Oral isosorbide mononitrate monotherapy without hydralazine',
      'Switch carvedilol to sotalol 80 mg twice daily',
      'Combination hydralazine plus isosorbide dinitrate (H-ISDN) added on top of quadruple GDMT',
      'Implant a CRT-D despite narrow QRS 106 ms'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In the A-HeFT trial of self-identified Black patients with NYHA Class III-IV HFrEF on standard neurohormonal therapy, adding fixed-dose hydralazine plus isosorbide dinitrate (H-ISDN) reduced all-cause mortality by 43% (stopping the trial early!) and cut first heart failure hospitalisation by 33%. Both AHA/ACC/HFSA 2022 (Class I, Level A) and ESC HF guidelines (Class IIa) recommend adding H-ISDN in self-identified Black patients with persistent NYHA III-IV HFrEF despite optimal GDMT, and also endorse H-ISDN (Class IIb) as an alternative for ANY HFrEF patient who cannot tolerate an ACEi/ARB/ARNI due to severe renal failure, hyperkalaemia, or angioedema.',
    incorrectOptionExplanations: {
      '0': 'Amlodipine is neutral for survival in HFrEF (PRAISE) and is only used for refractory hypertension/angina, not HFrEF mortality reduction.',
      '1': 'Nitrate monotherapy rapidly induces vascular tolerance via superoxide generation; hydralazine acts as an antioxidant preventing nitrate tolerance AND provides balanced arteriolar afterload reduction.',
      '2': 'Sotalol is a Class III antiarrhythmic without HFrEF survival benefit that increases proarrhythmic risk compared with carvedilol.',
      '4': 'CRT is Class III (Harm) when QRS duration is <130 ms (EchoCRT).'
    },
    pathophysiology: 'Isosorbide dinitrate donates nitric oxide for venous preload reduction, while hydralazine provides arteriolar afterload reduction and scavenges vascular reactive oxygen species (peroxynitrite), preserving endothelial nitric oxide bioavailability and preventing nitrate tolerance.',
    clinicalReasoning: 'Remember BOTH distinct guideline indications for H-ISDN: (1) ADD-ON on top of quadruple GDMT in self-identified Black patients with persistent NYHA III-IV HFrEF (Class I AHA/ACC 2022); (2) SUBSTITUTE for ACEi/ARB/ARNI in any HFrEF patient truly intolerant of all RAAS inhibitors (Class IIb) — NEVER substitute H-ISDN for ARNI/ACEi in patients who CAN tolerate RAASi (V-HeFT II proved enalapril beat H-ISDN!).',
    clinicalManagementImplications: 'Titrate hydralazine/ISDN three times daily (target 75 mg / 40 mg TID as tolerated), counsel on headache/dizziness (often transient) and rare hydralazine-induced lupus at high doses (>200-300 mg/day), and avoid concomitant PDE-5 inhibitors.',
    examinationPearl: 'Hydralazine + Isosorbide Dinitrate (A-HeFT): Class I ADD-ON in self-identified Black patients with NYHA III-IV HFrEF on optimal GDMT (43% mortality drop!); also Class IIb alternative if unable to tolerate any ACEi/ARB/ARNI.',
    commonExaminationTrap: 'Replacing sacubitril/valsartan with H-ISDN instead of ADDING H-ISDN on top of quadruple GDMT, or prescribing nitrate monotherapy without hydralazine.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1210',
    batchId: 'phase-7a-batch-25',
    title: 'Reversible Tachycardia-Induced Cardiomyopathy and Post-Recovery GDMT Persistence',
    category: 'Heart failure',
    subcategory: 'Tachycardia-induced cardiomyopathy and HFimpEF',
    learningObjective: 'Diagnose tachycardia-induced cardiomyopathy using CMR fibrosis imaging and manage both aggressive rhythm/rate restoration and long-term maintenance of GDMT after LVEF recovery.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '54-year-old man',
    medicalHistory: 'Presented 6 months ago with newly diagnosed persistent atrial fibrillation at ventricular rate 136 bpm and newly reduced LVEF 28%. Coronary angiography was normal and cardiac MRI demonstrated ZERO late gadolinium enhancement (0% fibrosis). He underwent successful catheter pulmonary vein isolation plus quadruple HFrEF GDMT.',
    clinicalExamination: 'BP 120/74 mmHg, HR 60 bpm regular (sinus rhythm). Completely asymptomatic (NYHA Class I).',
    clinicalVignette: 'Six months after successful AF catheter ablation and quadruple GDMT for presumed tachycardia-induced cardiomyopathy (normal coronaries, 0% LGE on baseline CMR), a 54-year-old man has remained in stable sinus rhythm and his repeat echocardiogram shows complete normalisation of LVEF from 28% to 58% (HFimpEF) with normal NT-proBNP (64 ng/L). He asks whether he can now stop his sacubitril/valsartan, bisoprolol, eplerenone, and dapagliflozin because his heart has fully recovered. Based on the TRED-HF trial and ESC/AHA guidelines, what is the correct advice?',
    investigations: [
      { label: 'Repeat Transthoracic Echo', value: 'LVEF 58% (previously 28%), normalised LV end-diastolic diameter 50 mm', abnormal: false },
      { label: 'Baseline Cardiac MRI', value: '0% late gadolinium enhancement (absence of scar predicted high LVEF recovery probability in CAMERA-MRI)', abnormal: false },
      { label: 'NT-proBNP & Rhythm', value: 'NT-proBNP 64 ng/L (normal), stable sinus rhythm at 60 bpm', abnormal: false }
    ],
    options: [
      'Stop all four heart failure medications immediately because LVEF >=50% signifies permanent histological cure',
      'Discontinue sacubitril/valsartan and eplerenone while continuing aspirin alone',
      'Implant a prophylactic primary prevention ICD now because LVEF was previously 28%',
      'Stop oral anticoagulation and all beta-blockers immediately after sinus rhythm returns',
      'Continue guideline-directed heart failure pharmacotherapy indefinitely despite LVEF normalisation (HFimpEF) because withdrawal causes ~40-44% relapse of LV systolic dysfunction within 6 months (TRED-HF)'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In the landmark TRED-HF randomised trial of patients with recovered dilated cardiomyopathy (LVEF improved from <40% to >=50%, normalised LV volumes, normal NT-proBNP), phased withdrawal of GDMT resulted in relapse of heart failure/LV systolic dysfunction in 44% of patients within just 6 months (versus 0% who continued therapy!). Therefore, both AHA/ACC/HFSA 2022 (Class I, Level B-R) and ESC HF guidelines explicitly recommend CONTINUING GDMT long-term in patients with heart failure with improved ejection fraction (HFimpEF), even when asymptomatic with normalised LVEF—and especially in tachycardia-induced cardiomyopathy where persistent microscopic ultrastructural remodelling predisposes to abrupt, even faster relapse if tachycardia recurs.',
    incorrectOptionExplanations: {
      '0': 'LVEF normalisation represents clinical REMISSION rather than histological cure; TRED-HF proved nearly half of patients relapse rapidly when GDMT is stopped.',
      '1': 'Aspirin has no role in non-ischaemic cardiomyopathy, and stopping ARNI and MRA risks rapid deterioration of LVEF.',
      '2': 'Primary prevention ICD is NOT indicated once LVEF has recovered to 58% (well above the <=35% threshold).',
      '3': 'Discontinuing beta-blocker and GDMT risks AF recurrence and abrupt cardiomyopathy relapse (and OAC decisions remain strictly governed by CHA2DS2-VA score).'
    },
    pathophysiology: 'Prolonged rapid irregular ventricular rates deplete myocardial energy stores, disrupt T-tubule calcium cycling, and leave persistent extracellular matrix alterations even after macroscopic LVEF normalises, rendering the ventricle exquisitely vulnerable to recurrent remodelling upon neurohormonal blockade withdrawal.',
    clinicalReasoning: 'Remember two high-yield landmark studies linked in this case: (1) CAMERA-MRI showed that AF catheter ablation in idiopathic cardiomyopathy with ZERO CMR LGE produces dramatic LVEF normalisation (+18% vs rate control); (2) TRED-HF proved that once LVEF recovers (HFimpEF), you MUST CONTINUE GDMT (Class I AHA/ACC 2022) because stopping therapy triggers ~44% relapse within 6 months!',
    clinicalManagementImplications: 'Continue quadruple GDMT (reducing loop diuretics if euvolaemic), maintain rhythm surveillance for silent AF recurrence, and reassess anticoagulation strictly by CHA2DS2-VA risk profile.',
    examinationPearl: 'HFimpEF (LVEF recovered from <40% to >=50%): ALWAYS CONTINUE GDMT (Class I AHA/ACC 2022) — TRED-HF showed 44% relapse within 6 months of medication withdrawal! Absence of LGE on CMR predicts highest recovery after AF ablation (CAMERA-MRI).',
    commonExaminationTrap: 'Stopping HFrEF medications once LVEF normalises to >55% in tachycardia-induced or dilated cardiomyopathy.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'cmr', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1211',
    batchId: 'phase-7a-batch-25',
    title: 'Non-Biopsy Diagnostic Algorithm for Transthyretin Cardiac Amyloidosis (ATTR-CM)',
    category: 'Heart failure',
    subcategory: 'Cardiac amyloidosis diagnosis and targeted therapy',
    learningObjective: 'Execute the mandatory non-biopsy diagnostic sequence for transthyretin cardiac amyloidosis, avoiding the lethal error of diagnosing ATTR-CM on bone scintigraphy without excluding AL amyloidosis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '77-year-old man',
    medicalHistory: 'HFpEF (LVEF 54%), bilateral carpal tunnel syndrome surgery 6 years ago, lumbar spinal stenosis, and intolerance of ramipril due to orthostatic hypotension. Echo shows concentric LV wall thickness 16 mm with apical-sparing GLS pattern.',
    clinicalExamination: 'BP 108/68 mmHg, HR 72 bpm. Mild peripheral oedema, raised JVP, spontaneous biceps tendon rupture ("Popeye sign").',
    clinicalVignette: 'A 77-year-old man with HFpEF, bilateral carpal tunnel history, lumbar spinal stenosis, and a "Popeye" biceps tendon rupture undergoes 99mTc-DPD bone scintigraphy showing intense Perugini Grade 3 myocardial radiotracer uptake (greater than rib uptake). Before making a definitive non-biopsy diagnosis of transthyretin cardiac amyloidosis (ATTR-CM) and initiating tafamidis, which mandatory test panel MUST be confirmed negative?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'LV wall thickness 16 mm, LVEF 54%, apical-sparing longitudinal strain ("cherry-on-top")', abnormal: true },
      { label: '99mTc-DPD Scintigraphy', value: 'Perugini Grade 3 myocardial uptake (heart uptake > bone uptake) with SPECT confirmation of myocardial (not blood-pool) localisation', abnormal: true },
      { label: 'ECG', value: 'Pseudoinfarct Q waves in V1-V3, low-normal limb lead voltages discordant with 16 mm wall thickness', abnormal: true }
    ],
    options: [
      'Monoclonal protein screen comprising serum free light chain (kappa/lambda) assay PLUS serum AND urine immunofixation electrophoresis (to rigorously exclude AL amyloidosis), followed by TTR gene sequencing once monoclonal protein is absent',
      'Standard serum protein electrophoresis (SPEP) alone without urine testing or free light chains',
      'No further testing is needed because Perugini Grade 3 bone scintigraphy has 100% specificity for ATTR-CM regardless of light chains',
      'Mandatory endomyocardial biopsy in every patient even if monoclonal protein studies are completely negative',
      'Empirical initiation of tafamidis immediately followed by checking serum light chains in 6 months'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Per the Gillmore 2016 non-biopsy diagnostic criteria adopted by ASNC/SCMR 2019 and ESC 2023 Cardiomyopathies guidelines, Perugini Grade 2 or 3 myocardial uptake on 99mTc-PYP/DPD/HMDP scintigraphy (with SPECT confirmation) achieves ~100% specificity and positive predictive value for ATTR-CM ONLY WHEN A MONOCLONAL PROTEIN HAS BEEN COMPLETELY EXCLUDED by ALL THREE mandatory tests: (1) serum free light chains (sFLC kappa/lambda ratio), (2) serum immunofixation electrophoresis (SIFE), AND (3) urine immunofixation electrophoresis (UIFE). Up to 10-20% of AL amyloidosis patients display Grade 2-3 false-positive bone tracer uptake—missing rapidly fatal AL amyloidosis by skipping light-chain/immunofixation screening is a classic lethal error! Once AL is excluded, TTR genetic sequencing MUST be performed (even in elderly patients!) to distinguish hereditary ATTRv from wild-type ATTRwt.',
    incorrectOptionExplanations: {
      '1': 'Standard SPEP misses ~25-30% of small monoclonal paraproteins in AL amyloidosis; you MUST order all three: serum free light chains + serum immunofixation + urine immunofixation!',
      '2': 'Perugini Grade 2-3 myocardial uptake occurs in up to 10-20% of AL cardiac amyloidosis cases; without excluding monoclonal protein, specificity drops sharply and misdiagnosing AL as ATTR delays life-saving plasma-cell chemotherapy (daratumumab-CyBorD).',
      '3': 'When Grade 2-3 SPECT-confirmed myocardial uptake is accompanied by completely negative sFLC + SIFE + UIFE, endomyocardial biopsy is NOT required (non-invasive diagnosis is Class I). Tissue biopsy IS required only if ANY monoclonal protein is detected!',
      '4': 'Delaying exclusion of AL amyloidosis for 6 months can be fatal because untreated cardiac AL amyloidosis carries a median survival of <6 months.'
    },
    pathophysiology: 'Misfolded wild-type or variant transthyretin tetramers dissociate into monomers that deposit as extracellular cardiac amyloid fibrils (binding bone-avid diphosphonate tracers via microcalcifications), while clonal plasma-cell immunoglobulin light chains cause rapidly toxic AL cardiac amyloidosis.',
    clinicalReasoning: 'Remember the complete non-biopsy ATTR-CM sequence: (1) Red flags (HFpEF + carpal tunnel + lumbar spinal stenosis + Popeye biceps rupture + low/discordant ECG voltage + apical-sparing GLS); (2) Check 3-test AL screen (sFLC + SIFE + UIFE) + 99mTc-PYP/DPD/HMDP with SPECT; (3) If Grade 2-3 AND all 3 AL tests negative -> Definitive ATTR-CM (NO biopsy needed!) -> Do TTR genotyping (even at age 77!) -> Start TTR stabiliser (tafamidis/acoramidis) or silencer (vutrisiran); (4) If ANY monoclonal protein positive -> Urgent haematology referral + tissue/endomyocardial biopsy with mass spectrometry!',
    clinicalManagementImplications: 'Avoid digoxin and non-dihydropyridine CCBs (bind amyloid fibrils causing severe toxicity/AV block), use beta-blockers cautiously, anticoagulate ANY AF in cardiac amyloidosis regardless of CHA2DS2-VA score (Class I due to extreme atrial stasis!), and initiate ATTR disease-modifying therapy.',
    examinationPearl: 'Perugini Grade 2-3 bone scan diagnoses ATTR-CM non-invasively ONLY AFTER ALL THREE AL tests are negative (Serum Free Light Chains + Serum Immunofixation + Urine Immunofixation), followed by mandatory TTR genotyping!',
    commonExaminationTrap: 'Diagnosing ATTR-CM from Grade 3 bone scintigraphy without ordering serum free light chains + serum/urine immunofixation (missing rapidly fatal AL amyloidosis), or ordering SPEP alone.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'asnc-scmr-2019-amyloidosis-imaging', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'cmr', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1212',
    batchId: 'phase-7a-batch-25',
    title: 'Apical Hypertrophic Cardiomyopathy with Apical Aneurysm and Mural Thrombus: Separate Anticoagulation vs ESC and AHA/ACC ICD Frameworks',
    category: 'Cardiomyopathies',
    subcategory: 'Apical HCM and high-risk morphological markers',
    learningObjective: 'Distinguish therapeutic anticoagulation for a confirmed LV apical thrombus from primary-prevention ICD risk stratification, and compare the 2024 AHA/ACC HCM and 2023 ESC Cardiomyopathies guideline approaches to LV apical aneurysm.',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '55-year-old man',
    medicalHistory: 'Incidental abnormal ECG detected on occupational screening, with mild exertional dyspnoea and one brief episode of non-sustained ventricular tachycardia (10 beats at 175 bpm) on 48-hour Holter monitoring. Normal coronary arteries on CCTA.',
    clinicalExamination: 'BP 126/76 mmHg, HR 64 bpm. Normal cardiac examination, no outflow murmur.',
    clinicalVignette: 'A 55-year-old man has a 12-lead ECG showing marked LV hypertrophy with giant deep symmetrical T-wave inversions (12 mm deep) in leads V3 to V6. Unenhanced transthoracic echocardiography initially suggested mild apical thickening only, but contrast-enhanced echocardiography and cardiac MRI reveal classic apical hypertrophic cardiomyopathy ("spade-like" LV cavity) with mid-cavity obliteration and a thin-walled 2.4 cm akinetic left ventricular apical aneurysm containing extensive transmural LGE (18% of LV mass) and a small laminated apical thrombus. Which statement accurately separates the management of the documented LV thrombus from the 2024 AHA/ACC and 2023 ESC approaches to primary-prevention ICD assessment?',
    investigations: [
      { label: '12-Lead ECG', value: 'Sinus rhythm 64 bpm, voltage LVH with giant deep symmetrical negative T waves (-12 mm) in V3-V6', abnormal: true },
      { label: 'Cardiac MRI', value: 'Apical HCM with mid-cavity systolic obliteration, 2.4 cm thin-walled apical aneurysm, 18% transmural apical LGE, small mural apical thrombus', abnormal: true },
      { label: 'Holter Monitor', value: 'One 10-beat run of NSVT at 175 bpm', abnormal: true }
    ],
    options: [
      'Apical HCM with an apical aneurysm and mural thrombus is universally benign and requires neither anticoagulation nor arrhythmic risk assessment',
      'Address the documented LV apical thrombus separately with therapeutic oral anticoagulation regardless of sinus rhythm or ICD candidacy; for primary-prevention ICD evaluation, 2024 AHA/ACC HCM treats an LV apical aneurysm as a major SCD risk factor (Class 2a), whereas 2023 ESC Cardiomyopathies recommends against basing ICD implantation solely on an apical aneurysm and instead integrates the 5-year HCM Risk-SCD score with clinical features and modifiers such as extensive LGE (>=15%)',
      'Because there is no resting LVOT obstruction and he is in sinus rhythm, oral anticoagulation is contraindicated despite the confirmed apical thrombus',
      'Initiate mavacamten immediately as first-line treatment to dissolve the apical thrombus and eliminate ICD evaluation',
      'Perform emergent surgical septal myectomy of the basal septum to cure apical hypertrophy and resolve the thrombus'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Two distinct clinical decisions must be addressed separately here. First, the documented LV apical mural thrombus independently mandates therapeutic oral anticoagulation (VKA or DOAC) to prevent cardioembolic stroke, regardless of sinus rhythm, absence of LVOT obstruction, or whether an ICD is implanted (and anticoagulation is also considered for thromboembolic prevention in HCM apical aneurysms). Second, primary-prevention ICD risk stratification differs between guidelines: (a) under the 2024 AHA/ACC HCM Guideline (Section 6.2.1/6.2.2), an LV apical aneurysm (independent of size) is itself a major categorical SCD risk factor making primary-prevention ICD reasonable (Class 2a, Level B-NR), further reinforced here by extensive LGE (18% >=15%) and NSVT; (b) under the 2023 ESC Cardiomyopathies Guidelines (Section 7.1.5, Table 18), primary-prevention ICD implantation should NOT be based solely on the presence of an LV apical aneurysm—instead, clinicians first calculate the validated 5-year HCM Risk-SCD score (Class I) and then integrate clinical risk modifiers (such as extensive LGE >=15% or LVEF <50%, Class IIb consideration in low/intermediate-risk strata) via shared decision-making.',
    incorrectOptionExplanations: {
      '0': 'Apical aneurysms in HCM carry substantially elevated risks of both thromboembolic stroke and scar-mediated monomorphic VT/SCD compared with uncomplicated apical HCM.',
      '2': 'A documented LV apical mural thrombus independently mandates therapeutic oral anticoagulation regardless of absence of LVOT obstruction or atrial fibrillation.',
      '3': 'Mavacamten is approved for symptomatic obstructive LVOT HCM and neither dissolves mural thrombi nor replaces SCD risk assessment.',
      '4': 'Basal septal myectomy relieves subaortic basal LVOT obstruction, not distal apical hypertrophy, apical thrombus, or apical scar arrhythmia.'
    },
    pathophysiology: 'Mid-ventricular muscular obliteration generates extreme intracavitary systolic pressures inside the isolated apical chamber, causing chronic subendocardial microvascular ischaemia, progressive apical scarring, dyskinetic outpouching (aneurysm), stagnant clot formation, and reentrant scar-mediated monomorphic VT.',
    clinicalReasoning: 'Separate the two management pillars cleanly: (1) Confirmed LV apical thrombus -> therapeutic oral anticoagulation immediately (independent of ICD decision); (2) Primary-prevention ICD assessment -> 2024 AHA/ACC uses categorical major risk factors (apical aneurysm = Class 2a), whereas 2023 ESC uses the 5-year HCM Risk-SCD calculator plus modifiers (extensive LGE >=15%, LVEF <50%) and explicitly advises against basing ICD implantation solely on an apical aneurysm.',
    clinicalManagementImplications: 'Initiate therapeutic oral anticoagulation (VKA or DOAC) for the documented LV apical thrombus with follow-up imaging, perform formal 5-year HCM Risk-SCD calculation alongside extensive LGE (18%) and NSVT review for shared ICD decision-making, initiate beta-blocker therapy, and arrange cascade family screening.',
    examinationPearl: 'In HCM with an LV apical aneurysm and mural thrombus: (1) Confirmed thrombus = independent indication for therapeutic anticoagulation; (2) 2024 AHA/ACC = apical aneurysm is a Class 2a major SCD risk marker for ICD; (3) 2023 ESC = do NOT base ICD solely on apical aneurysm—integrate HCM Risk-SCD 5-year score with clinical features and LGE >=15%.',
    commonExaminationTrap: 'Conflating the 2024 AHA/ACC and 2023 ESC ICD recommendations for LV apical aneurysm, or failing to separate mandatory anticoagulation for a confirmed LV mural thrombus from arrhythmic ICD risk stratification.',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class 2a', levelOfEvidence: 'Level B-NR' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I / IIb', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-chan-2014-hcm-lge'],
    relatedModuleLinks: ['qbank', 'cmr', 'ecg', 'echo'],
    version: 2,
    workflowStatus: 'Specialist Review',
    dateOfEvidenceVerification: '2026-12-06',
    flaggedForAudit: true,
    reviewNotes: 'Audit revision v2 (pending specialist review): Separated 2023 ESC Cardiomyopathies Guideline (Eur Heart J 2023;44(37):3503-3626, Section 7.1.5 — do not base ICD solely on apical aneurysm; integrate HCM Risk-SCD score + modifiers such as LGE >=15%) from 2024 AHA/ACC HCM Guideline (JACC 2024;83(23):2324-2405, Section 6.2.1/6.2.2 — LV apical aneurysm is a Class 2a, Level B-NR major SCD risk factor); explicitly separated management of the documented LV apical mural thrombus from ICD risk stratification.',
    additionalApprovalHistory: [
      {
        action: 'edited',
        fromStatus: 'Draft',
        toStatus: 'Specialist Review',
        timestampIso: '2026-12-06T09:18:00.000Z',
        notes: 'v2 audit correction routed to Specialist Review (excluded from guest practice pending specialist sign-off). Sources: 2023 ESC Cardiomyopathies Guideline (Eur Heart J 2023;44(37):3503-3626, Section 7.1.5); 2024 AHA/ACC HCM Guideline (JACC 2024;83(23):2324-2405, Sections 6.2.1, 6.2.2).',
      },
    ],
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1213',
    batchId: 'phase-7a-batch-25',
    title: 'Desmoplakin (DSP) Arrhythmogenic Left-Dominant Cardiomyopathy and Hot-Phase Myocarditis',
    category: 'Cardiomyopathies',
    subcategory: 'Non-dilated left ventricular cardiomyopathy and high-risk genotypes',
    learningObjective: 'Recognise desmoplakin (DSP) cardiomyopathy presenting with recurrent acute myocarditis-like episodes and ring-like subepicardial CMR LGE, and apply genotype-specific sudden death prevention.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 110,
    patientDemographics: '29-year-old woman',
    medicalHistory: 'Third hospital admission in 2 years for acute severe chest pain with marked troponin elevation (hs-cTnI 4,800 ng/L) and completely normal coronary arteries, previously labelled "recurrent idiopathic viral myocarditis". Family history of unexplained sudden death in her mother at age 43.',
    clinicalExamination: 'BP 116/70 mmHg, HR 72 bpm. Notably thick woolly curly hair and subtle hyperkeratosis of the palms and soles. Normal heart sounds.',
    clinicalVignette: 'A 29-year-old woman with curly hair, mild palmoplantar keratoderma, and a family history of sudden cardiac death presents with her third episode of acute chest pain and marked troponin surge (4,800 ng/L) with completely normal coronary angiography. Cardiac MRI reveals preserved-to-mildly reduced LV ejection fraction (46%), normal RV size/function, and extensive circumferential "ring-like" subepicardial late gadolinium enhancement spanning >3 contiguous LV segments with focal T2 myocardial oedema. Telemetry captures frequent multifocal PVCs (3,200/24 h) and a 9-beat run of NSVT. What is the unifying diagnosis and crucial management implication?',
    investigations: [
      { label: 'Cardiac MRI', value: 'LVEF 46%, normal RV, extensive circumferential "ring-like" subepicardial LV LGE (>=3 contiguous segments) with acute T2 oedema', abnormal: true },
      { label: 'ECG & Holter', value: 'Low QRS voltages in limb leads, inferolateral T-wave inversions, 3,200 PVCs/24 h, 9-beat NSVT', abnormal: true },
      { label: 'Dermatological Clues', value: 'Woolly/curly hair and mild palmoplantar keratoderma', abnormal: true }
    ],
    options: [
      'Benign recurrent viral perimyocarditis; reassure because LVEF >35% excludes sudden cardiac death risk',
      'Cardiac amyloidosis; start tafamidis immediately',
      'Desmoplakin (DSP) arrhythmogenic / non-dilated left ventricular cardiomyopathy (NDLVC) presenting with "hot-phase" myocardial injury; perform genetic confirmation, restrict high-intensity endurance/competitive exercise, initiate beta-blocker/GDMT, and evaluate early for primary prevention ICD despite LVEF >35%',
      'Takotsubo cardiomyopathy; discharge with reassurance after repeat echo in 6 weeks',
      'Isolated microvascular vasospasm; treat with long-acting nitrates alone'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Pathogenic variants in desmoplakin (DSP, a desmosomal linker protein) cause left-dominant arrhythmogenic cardiomyopathy / non-dilated left ventricular cardiomyopathy (NDLVC) characterised by four unmistakable hallmarks: (1) Recurrent episodic "hot-phase" myocardial injury mimicking acute viral myocarditis (acute chest pain + huge troponin spikes + normal coronaries + CMR T2 oedema); (2) Extensive circumferential "ring-like" subepicardial LV LGE on CMR; (3) Cutaneous cardiocutaneous clues (woolly/curly hair and palmoplantar keratoderma); and (4) Extreme ventricular arrhythmia/SCD risk that occurs EARLY even when LVEF is preserved or only mildly reduced (40-50%)! Per the 2023 ESC Cardiomyopathies guidelines, high-risk genotypes (LMNA, FLNC, DSP, PLN, RBM20, TMEM43) warrant genetic confirmation, avoidance of competitive/high-intensity endurance exercise, and primary prevention ICD consideration at LVEF >35% when additional risk markers (extensive LGE, NSVT, syncope) are present.',
    incorrectOptionExplanations: {
      '0': 'Labeling recurrent myocarditis-like episodes with ring-like LGE and family SCD as "benign viral myocarditis" and waiting for LVEF to fall <=35% leads to preventable sudden cardiac death in young DSP carriers.',
      '1': 'Amyloidosis presents in older adults with thick concentric walls, high ECV, and subendocardial/transmural LGE—not a 29-year-old with curly hair, acute troponin spikes, and ring-like subepicardial LGE.',
      '3': 'Takotsubo causes transient apical ballooning without extensive irreversible circumferential ring-like subepicardial scar or cutaneous clues.',
      '4': 'Microvascular vasospasm does not produce extensive circumferential subepicardial fibrosis, palmoplantar keratoderma, or family sudden death.'
    },
    pathophysiology: 'Defective desmoplakin disrupts cardiomyocyte cell-to-cell mechanical junctions, triggering episodic inflammatory cardiomyocyte necrosis ("hot phases") that heals into circumferential subepicardial fibrofatty scar capable of sustaining lethal reentrant ventricular arrhythmias well before severe systolic failure develops.',
    clinicalReasoning: 'Remember the ESC 2023 Cardiomyopathies HIGH-RISK GENOTYPE list where primary prevention ICD is considered EVEN WHEN LVEF >35% (especially with LGE/NSVT/syncope): LMNA, FLNC (truncating), DSP, PLN, RBM20, and TMEM43! And whenever you see "recurrent myocarditis" in a young person with normal coronaries + family history of SCD + ring-like subepicardial LGE -> ALWAYS think DSP (or FLNC) genetic cardiomyopathy!',
    clinicalManagementImplications: 'Order a comprehensive cardiomyopathy gene panel (DSP, FLNC, LMNA, PKP2, DSG2, DSC2, PLN, RBM20), restrict competitive/high-intensity sports, initiate beta-blocker and neurohormonal therapy, evaluate promptly for primary prevention ICD, and perform cascade screening of all first-degree relatives.',
    examinationPearl: 'Recurrent "hot-phase" acute myocarditis + normal coronaries + ring-like subepicardial LV LGE + curly hair/palmoplantar keratoderma = Desmoplakin (DSP) cardiomyopathy -> High SCD risk even when LVEF >35% (ESC 2023 high-risk genotype)!',
    commonExaminationTrap: 'Waiting for LVEF <=35% before considering an ICD in a DSP/FLNC/LMNA cardiomyopathy patient with extensive ring-like LGE and NSVT.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['qbank', 'cmr', 'ecg', 'guidelines']
  })
];

