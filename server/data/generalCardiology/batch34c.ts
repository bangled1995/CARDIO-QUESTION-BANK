import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_34C_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1676',
    batchId: 'phase-7a-batch-34',
    title: 'Continuity equation sensitivity to LVOT diameter measurement error in aortic stenosis quantification',
    category: 'Echocardiography principles',
    subcategory: 'Continuity equation physics and pitfalls',
    learningObjective: 'Recognise that LVOT diameter is squared in the continuity equation, making inner-edge-to-inner-edge mid-systolic measurement the single greatest source of calculated aortic valve area error.',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '75-year-old woman',
    medicalHistory: 'Mild exertional fatigue; referred for repeat echocardiographic grading of aortic stenosis after an external report noted severe stenosis (AVA 0.88 cm2) despite a peak velocity of only 3.2 m/s and mean gradient of 23 mmHg.',
    clinicalExamination: 'Normal carotid upstroke, grade 2/6 early-peaking systolic murmur, preserved A2, BP 130/76 mmHg.',
    clinicalVignette: 'Review of the external study shows normal LVEF (62%), LVOT VTI of 22 cm, and aortic valve CW VTI of 68 cm (Doppler velocity index = 22/68 = 0.32). However, the external sonographer measured the LVOT diameter in diastole at a calcified protrusion as 1.8 cm instead of the true zoomed mid-systolic inner-edge-to-inner-edge measurement of 2.1 cm.',
    investigations: [
      { label: 'LVOT VTI / Aortic CW VTI', value: '22 cm / 68 cm (DVI = 0.32, normal-to-moderate >0.25)', abnormal: false },
      { label: 'External LVOT diameter (erroneous)', value: '1.8 cm -> calculated AVA = 0.82 cm2', abnormal: true },
      { label: 'Corrected zoomed mid-systolic LVOT diameter', value: '2.1 cm -> calculated AVA = 1.12 cm2 (moderate AS)', abnormal: true }
    ],
    options: [
      'LVOT diameter is squared in the continuity equation (CSA = 0.785 x d^2), so a 3 mm underestimation (1.8 vs 2.1 cm) reduces calculated AVA by ~27% (from 1.12 to 0.82 cm2); cross-checking the dimensionless Doppler velocity index (DVI = 0.32, >0.25) exposes the LVOT measurement error',
      'Aortic CW VTI is squared in the continuity equation, making CW tracing the largest source of AVA underestimation',
      'LVOT diameter should always be measured in end-diastole from outer edge to outer edge to maximise reproducibility',
      'A Doppler velocity index (DVI) of 0.32 confirms critical severe aortic stenosis regardless of LVOT diameter',
      'A 3 mm error in LVOT diameter alters calculated aortic valve area by less than 5% and is clinically negligible'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'In the continuity equation, AVA = [0.785 x (LVOT diameter)^2 x LVOT VTI] / AV VTI. Because LVOT diameter is SQUARED, even a modest 2–3 mm underestimation (here 1.8 cm vs 2.1 cm: 1.8^2 = 3.24 vs 2.1^2 = 4.41) artificially shrinks calculated stroke volume and AVA by ~27%, falsely misclassifying moderate AS (AVA 1.12 cm2, Vmax 3.2 m/s, MG 23 mmHg) as severe. Measuring the LVOT in zoomed parasternal long-axis mid-systole inner-edge-to-inner-edge (within 3–10 mm of the annulus) and verifying with the dimensionless Doppler velocity index (DVI = LVOT VTI / AV VTI; <0.25 supports severe AS, here 0.32) immediately catches this classic pitfall.',
    incorrectOptionExplanations: {
      '1': 'AV VTI enters the denominator linearly (not squared); it is LVOT diameter that is squared and amplifies small linear errors dramatically.',
      '2': 'Per ASE/EACVI 2017 guidelines, LVOT diameter is measured in MID-SYSTOLE (maximum opening) from INNER edge to INNER edge just proximal to the aortic cusp insertions, never in end-diastole outer-to-outer.',
      '3': 'Severe aortic stenosis corresponds to DVI <0.25; a DVI of 0.32 supports moderate (not severe) stenosis.',
      '4': 'Because area scales with the square of diameter, a 14% linear underestimation (1.8 vs 2.1 cm) causes a massive ~27% area underestimation.'
    },
    pathophysiology: 'Conservation of volumetric flow (SV_LVOT = SV_AV) links cross-sectional area (pi r^2) and Doppler VTI; elliptical LVOT geometry and calcium protrusion frequently cause 2D diameter underestimation if not properly zoomed and aligned.',
    clinicalReasoning: 'Vmax 3.2 m/s + MG 23 mmHg + preserved A2 + DVI 0.32 (>0.25) + AVA jumping from 0.82 to 1.12 cm2 upon correcting LVOT diameter from 1.8 to 2.1 cm = classic squared-diameter continuity pitfall.',
    clinicalManagementImplications: 'Always inspect the dimensionless DVI (<0.25 for severe AS) and verify LVOT diameter plausibility against patient body surface area (typically ~2.0–2.3 cm in average adults) whenever AVA appears discordant with gradient.',
    examinationPearl: 'LVOT diameter is SQUARED in the continuity equation (the #1 source of AVA error!). Always cross-check the dimensionless index (DVI = LVOT VTI / AV VTI; <0.25 = severe AS).',
    commonExaminationTrap: 'Accepting a severe AVA (<1.0 cm2) with low gradient without checking LVOT diameter measurement accuracy and DVI.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['echo', 'calculators', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1677',
    batchId: 'phase-7a-batch-34',
    title: 'Apical-sparing longitudinal strain bull\'s-eye pattern and non-invasive diagnostic pathway in cardiac amyloidosis',
    category: 'Echocardiography principles',
    subcategory: 'Speckle-tracking strain and infiltrative cardiomyopathy',
    learningObjective: 'Recognise the apical-sparing ("cherry-on-top") GLS pattern suggestive of cardiac amyloidosis and execute the mandatory monoclonal protein screen plus Tc-99m PYP/DPD scintigraphy pathway.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '77-year-old man',
    medicalHistory: 'Bilateral carpal tunnel release 6 years ago, spontaneous biceps tendon rupture ("Popeye sign"), and 6 months of progressive HFpEF dyspnoea and mild orthostatic dizziness.',
    clinicalExamination: 'BP 108/66 mmHg (previously hypertensive, no longer needing antihypertensives), JVP +5 cm, mild ankle oedema, low-voltage limb leads on ECG.',
    clinicalVignette: 'Transthoracic echocardiography demonstrates concentric biventricular wall thickening (IVSd 16 mm, PWd 15 mm), biatrial enlargement, thickened interatrial septum, preserved LVEF of 54%, and grade III restrictive diastolic filling. Speckle-tracking global longitudinal strain is severely reduced (-10.8%) with markedly depressed basal and mid-ventricular strain (-5% to -8%) contrasting sharply with preserved apical segments (-20%), producing a classic "cherry-on-top" bull\'s-eye map (relative apical longitudinal strain ratio 1.5).',
    investigations: [
      { label: '2D speckle-tracking GLS', value: 'GLS -10.8% with classic apical-sparing ("cherry-on-top") bull\'s-eye; relative apical strain ratio 1.5 (>1.0)', abnormal: true },
      { label: 'ECG vs Echo voltage-mass discordance', value: 'Low limb-lead QRS voltage despite 16 mm LV wall thickness', abnormal: true },
      { label: 'Extracardiac red flags', value: 'Prior bilateral carpal tunnel syndrome and spontaneous biceps tendon rupture', abnormal: true }
    ],
    options: [
      'Proceed directly to Tc-99m PYP/DPD bone scintigraphy alone and start tafamidis immediately if Perugini Grade 2–3 uptake is seen, without haematologic testing',
      'Order serum free light-chain assay PLUS serum and urine immunofixation electrophoresis (to rule out AL amyloidosis urgently) alongside Tc-99m PYP/DPD/HMDP scintigraphy (with SPECT), followed by TTR genetic sequencing if ATTR is confirmed',
      'Diagnose benign hypertensive left ventricular hypertrophy because LVEF is preserved at 54%',
      'Initiate high-dose diltiazem and digoxin for HFpEF symptom relief',
      'Diagnose Anderson-Fabry disease definitively because apical sparing is pathognomonic for alpha-galactosidase A deficiency'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Concentric LV wall thickening with low ECG QRS voltage, bilateral carpal tunnel syndrome, spontaneous biceps tendon rupture, and the speckle-tracking apical-sparing ("cherry-on-top") GLS pattern (relative apical strain >1.0) are classic red flags for cardiac amyloidosis. Per ASNC/SCMR 2019 and ESC 2023 Cardiomyopathy guidelines, the FIRST mandatory step alongside Tc-99m PYP/DPD/HMDP scintigraphy (with SPECT confirmation of myocardial uptake) is ALWAYS a full monoclonal protein screen (serum free light chains + serum AND urine immunofixation electrophoresis — NOT SPEP alone!) because up to 20% of AL amyloidosis patients have positive Perugini Grade 2–3 bone tracer uptake and misdiagnosing AL as ATTR delays life-saving plasma-cell chemotherapy. Once ATTR is confirmed without monoclonal protein, TTR gene sequencing distinguishes wild-type (ATTRwt) from hereditary (ATTRv).',
    incorrectOptionExplanations: {
      '0': 'Never diagnose ATTR from a positive PYP/DPD scan without excluding a monoclonal protein first: ~10–20% of AL cardiac amyloidosis yields Grade 2–3 bone scan uptake, and untreated AL is rapidly fatal.',
      '2': 'LVEF is characteristically preserved until late-stage amyloidosis even when longitudinal mechanics (GLS -10.8%) and stroke volume are severely impaired; resolving prior hypertension is a classic amyloid autonomic clue.',
      '3': 'Non-dihydropyridine calcium-channel blockers (verapamil/diltiazem) and digoxin bind to amyloid fibrils or provoke severe hypotension/conduction block and are generally avoided in cardiac amyloidosis.',
      '4': 'Anderson-Fabry disease characteristically reduces inferolateral basal longitudinal strain (matching inferolateral LGE) and lowers native T1 on CMR, rather than classic concentric apical sparing with carpal tunnel and biceps rupture.'
    },
    pathophysiology: 'Amyloid fibril infiltration predominantly accumulates in the basal-to-mid subendocardium and extracellular matrix (increasing ECV and stiffening longitudinal subendocardial fibres) while relatively sparing the apical myocardium until advanced stages.',
    clinicalReasoning: 'Apical-sparing GLS + low ECG voltage vs 16 mm wall thickness + bilateral carpal tunnel + biceps rupture = cardiac amyloidosis -> ALWAYS do SFLC + serum/urine IFE FIRST/concurrently with Tc-99m PYP/DPD SPECT + TTR genetics if ATTR.',
    clinicalManagementImplications: 'If AL is excluded and Perugini Grade 2–3 myocardial uptake on SPECT confirms ATTR, initiate disease-modifying TTR stabiliser/silencer therapy (tafamidis, acoramidis, or vutrisiran) and genotype TTR.',
    examinationPearl: 'Cardiac amyloidosis rule #1: NEVER interpret Tc-99m PYP/DPD scintigraphy without serum free light chains + serum & urine immunofixation (NOT SPEP alone!) to exclude AL amyloidosis.',
    commonExaminationTrap: 'Starting tafamidis solely on a Grade 3 PYP/DPD bone scan without ruling out AL monoclonal gammopathy, or ordering SPEP alone (which misses ~30% of AL cases).',
    guidelineIds: [
      { id: 'asnc-scmr-2019-amyloidosis-imaging', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'eacvi-ase-2015-strain-standardization', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['echo', 'imaging', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1678',
    batchId: 'phase-7a-batch-34',
    title: 'Updated 2018 Lake Louise CMR criteria for diagnosing acute non-ischaemic myocarditis',
    category: 'Advanced cardiac imaging',
    subcategory: 'Parametric CMR in myocarditis',
    learningObjective: 'Apply the 2018 Updated Lake Louise Criteria requiring both a T1-based myocardial injury criterion and a T2-based myocardial oedema criterion for highest diagnostic specificity in acute myocarditis.',
    difficulty: 'Advanced',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '27-year-old man',
    medicalHistory: 'Five days after a viral gastroenteritis illness, presents with acute substernal chest pain, diffuse mild concave ST elevation, and high-sensitivity troponin I of 2,100 ng/L; CT coronary angiography confirms completely normal coronary arteries.',
    clinicalExamination: 'Afebrile, BP 120/74 mmHg, HR 76 bpm, normal cardiopulmonary exam.',
    clinicalVignette: 'Cardiac MRI with parametric mapping at 1.5T is performed on Day 3 of admission. Cine imaging shows preserved LVEF (57%). Parametric mapping and contrast sequences reveal patchy subepicardial lateral-wall late gadolinium enhancement, regionally elevated native T1 (1,125 ms; local normal <1,030 ms) and ECV (34%), plus regionally elevated T2 relaxation time (64 ms; local normal <52 ms) and high T2-STIR signal intensity in the lateral subepicardium.',
    investigations: [
      { label: 'T1-based markers', value: 'Subepicardial lateral non-ischaemic LGE + elevated native T1 (1,125 ms) and ECV (34%)', abnormal: true },
      { label: 'T2-based markers', value: 'Elevated myocardial T2 mapping (64 ms) + focal lateral T2-STIR hyperintensity', abnormal: true },
      { label: 'Coronary CT angiography / LVEF', value: 'Normal coronaries; LVEF 57%', abnormal: false }
    ],
    options: [
      'Subendocardial ischaemic myocardial infarction because LGE is positive in the lateral wall',
      'Inconclusive study because early gadolinium enhancement (EGE) ratio was not reported, which remains mandatory under 2018 Lake Louise Criteria',
      'Confirmed acute non-ischaemic myocardial inflammation fulfilling BOTH main 2018 Updated Lake Louise Criteria (positive T1-based non-ischaemic injury AND positive T2-based myocardial oedema), providing high diagnostic accuracy (~88–91%)',
      'Chronic healed myocarditis scar only, because acute myocarditis does not elevate T2 mapping',
      'Normal variant study because preserved LVEF (57%) rules out acute myocarditis'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'The 2018 Updated Lake Louise Criteria replaced the older 2009 2-of-3 framework (which had lower sensitivity and relied on technically fragile early gadolinium enhancement) with a streamlined 2-of-2 parametric framework requiring BOTH: (1) a T2-based criterion indicating acute myocardial oedema (regional/global elevated T2 mapping time OR regional T2-weighted hyperintensity), AND (2) a T1-based criterion indicating non-ischaemic myocardial injury (elevated native T1, elevated ECV, OR non-ischaemic subepicardial/mid-wall LGE). Fulfilling both main criteria achieves ~88% sensitivity and ~96% specificity (Luetkens et al.), with pericardial effusion/inflammation and LV wall-motion abnormality serving as supportive criteria.',
    incorrectOptionExplanations: {
      '0': 'Ischaemic infarction ALWAYS involves the subendocardium first and follows a coronary territory; subepicardial/mid-wall LGE sparing the subendocardium is the hallmark of non-ischaemic myocarditis.',
      '1': 'Early gadolinium enhancement (EGE) was specifically removed as a required standalone criterion in the 2018 Lake Louise revision in favour of robust quantitative T1/ECV and T2 parametric mapping.',
      '3': 'Markedly elevated T2 mapping (64 ms) and T2-STIR oedema prove ACUTE active inflammation rather than solely chronic healed scar (which would show LGE with normal T2).',
      '4': 'Most patients with uncomplicated acute myocarditis present with preserved LVEF (>50%) and focal subepicardial lateral inflammation.'
    },
    pathophysiology: 'Acute viral/immune myocardial injury induces intracellular/interstitial water accumulation (prolonging T2 relaxation time) alongside myocyte necrosis, capillary leak, and extracellular volume expansion (prolonging native T1/ECV and retaining gadolinium in a non-ischaemic subepicardial pattern).',
    clinicalReasoning: 'Normal coronaries + non-ischaemic subepicardial LGE & elevated T1/ECV (T1 criterion) + elevated T2 mapping & T2-STIR (T2 criterion) = definitive 2018 Lake Louise acute myocarditis.',
    clinicalManagementImplications: 'Advise strict abstinence from competitive and moderate-to-high-intensity endurance exercise for at least 3–6 months (ESC 2025 myopericardial guidance) until clinical, biomarker, arrhythmia, and CMR reassessment confirms resolution.',
    examinationPearl: '2018 Updated Lake Louise Criteria for acute myocarditis = BOTH a T1 criterion (native T1 / ECV / non-ischaemic LGE) AND a T2 criterion (T2 mapping / T2-STIR oedema).',
    commonExaminationTrap: 'Requiring the obsolete 2009 Early Gadolinium Enhancement (EGE) ratio or mistaking subepicardial LGE for subendocardial coronary infarction.',
    guidelineIds: [
      { id: 'lake-louise-2018-myocarditis-cmr', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-luetkens-2019-llc'],
    relatedModuleLinks: ['cmr', 'imaging', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1679',
    batchId: 'phase-7a-batch-34',
    title: 'ACR-NKF 2021 safety consensus on Group II macrocyclic gadolinium contrast agents in advanced chronic kidney disease',
    category: 'Advanced cardiac imaging',
    subcategory: 'CMR contrast safety and renal impairment',
    learningObjective: 'Distinguish ultra-low-risk Group II macrocyclic gadolinium agents from contraindicated Group I linear agents in Stage 4–5 CKD so essential contrast-enhanced CMR is not inappropriately withheld.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 100,
    patientDemographics: '61-year-old man',
    medicalHistory: 'Stage 4 chronic kidney disease (eGFR 22 mL/min/1.73 m2, not on dialysis) presenting with unexplained recurrent monomorphic VT and new LV dysfunction (LVEF 38%); coronary angiography is unobstructed.',
    clinicalExamination: 'Euvolaemic, BP 126/78 mmHg, HR 64 bpm, no dermatologic thickening.',
    clinicalVignette: 'The electrophysiology team requests contrast-enhanced cardiac MRI with late gadolinium enhancement to differentiate cardiac sarcoidosis, arrhythmogenic cardiomyopathy, and silent infarction before planning VT ablation and ICD therapy. The radiology trainee proposes cancelling gadolinium entirely because eGFR is below 30 mL/min/1.73 m2.',
    investigations: [
      { label: 'Renal function', value: 'eGFR 22 mL/min/1.73 m2 (Stage 4 CKD)', abnormal: true },
      { label: 'Clinical indication', value: 'Unexplained monomorphic VT + LVEF 38% (suspected cardiac sarcoidosis vs scar)', abnormal: true }
    ],
    options: [
      'Administer a Group I linear non-ionic agent (gadodiamide) at double dose because linear agents clear faster in Stage 4 CKD',
      'Permanently prohibit ALL gadolinium-based contrast agents in any patient with eGFR <30 mL/min/1.73 m2 regardless of clinical urgency',
      'Initiate urgent prophylactic haemodialysis solely to remove a single standard dose of macrocyclic gadolinium in a non-dialysis Stage 4 CKD patient',
      'Proceed with contrast-enhanced CMR using the lowest diagnostic dose of an ACR Group II macrocyclic gadolinium agent (e.g. gadoterate meglumine, gadobutrol, or gadoteridol) after risk-benefit evaluation, because the risk of nephrogenic systemic fibrosis with Group II agents is vanishingly low (<0.07%) and outweighed by diagnostic necessity',
      'Substitute iodinated CT contrast in the MRI scanner to obtain late enhancement without gadolinium'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Per the landmark ACR-NKF 2021 Consensus Statement, virtually all unconfounded cases of nephrogenic systemic fibrosis (NSF) occurred with older, less-stable Group I linear gadolinium chelates (gadodiamide, gadopentetate, gadoversetamide), which remain strictly CONTRAINDICATED in eGFR <30 or AKI. By contrast, high-stability Group II agents — predominantly macrocyclic agents (gadoterate meglumine, gadobutrol, gadoteridol) plus linear ionic gadobenate — carry an exceedingly low risk of NSF (<0.07%, near zero across thousands of Stage 4–5 CKD exposures). Therefore, when clinically indicated (e.g. diagnosing cardiac sarcoidosis/scar in unexplained VT), a standard low dose of a Group II macrocyclic GBCA should NOT be withheld solely for eGFR <30, nor should dialysis be initiated solely for GBCA clearance in non-dialysis patients.',
    incorrectOptionExplanations: {
      '0': 'Group I linear non-ionic agents (gadodiamide) readily dissociate free Gd3+ ions in renal failure and carry the highest NSF risk; they are strictly contraindicated in Stage 4–5 CKD.',
      '1': 'Reflexively banning Group II macrocyclic GBCAs in eGFR <30 causes greater patient harm from missed/delayed life-saving diagnoses (such as cardiac sarcoidosis or viable scar mapping) than the vanishingly small NSF risk.',
      '2': 'ACR-NKF 2021 explicitly advises AGAINST initiating haemodialysis or placing a dialysis catheter solely to clear a Group II GBCA in non-dialysis CKD patients because vascular access/dialysis risks exceed NSF risk.',
      '4': 'Iodinated CT contrast is not paramagnetic for MRI LGE imaging and carries iodinated contrast-associated AKI risk.'
    },
    pathophysiology: 'Macrocyclic chelates encapsulate the Gd3+ ion within a rigid pre-organised ring cage with vastly higher kinetic stability than linear chelates, preventing transmetallation and release of free fibrogenic gadolinium ions despite prolonged renal elimination half-life.',
    clinicalReasoning: 'Stage 4 CKD (eGFR 22) + high-stakes indication (monomorphic VT / suspected sarcoidosis) -> use lowest diagnostic dose of Group II macrocyclic GBCA (gadoterate/gadobutrol/gadoteridol); NEVER use Group I linear agents; do NOT start dialysis just to clear Group II GBCA.',
    clinicalManagementImplications: 'Also leverage non-contrast parametric mapping (native T1/T2) alongside standard-dose Group II LGE to maximise diagnostic yield with a single low GBCA dose.',
    examinationPearl: 'ACR-NKF 2021 GBCA rule: Group I linear agents = contraindicated in eGFR <30; Group II macrocyclic agents (gadoterate, gadobutrol, gadoteridol) = near-zero NSF risk (<0.07%) — DO NOT withhold when CMR LGE is clinically essential, and do NOT initiate dialysis just for clearance.',
    commonExaminationTrap: 'Refusing clinically vital macrocyclic Group II CMR LGE in eGFR 22 based on outdated Group I linear GBCA restrictions.',
    guidelineIds: [
      { id: 'acr-nkf-2021-gbca-kidney', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['cmr', 'imaging', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1680',
    batchId: 'phase-7a-batch-34',
    title: 'Fractional flow reserve (FFR) physiology-guided revascularisation in multivessel stable CAD (FAME and FAME 2)',
    category: 'Interventional cardiology',
    subcategory: 'Invasive coronary physiology',
    learningObjective: 'Apply FAME and FAME 2 evidence to stent haemodynamically significant stenoses (FFR <=0.80) while safely deferring non-ischaemic intermediate lesions (FFR >0.80).',
    difficulty: 'Foundation',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Stable CCS Class II angina on amlodipine, bisoprolol, aspirin, and atorvastatin; referred for invasive coronary angiography.',
    clinicalExamination: 'BP 126/76 mmHg, HR 62 bpm, normal cardiac auscultation.',
    clinicalVignette: 'Diagnostic coronary angiography shows visually intermediate 60–70% stenoses in two vessels: the mid-LAD and the mid-RCA. Invasive fractional flow reserve (FFR) under maximal intravenous adenosine hyperaemia yields an FFR of 0.72 in the mid-LAD and an FFR of 0.87 in the mid-RCA.',
    investigations: [
      { label: 'Mid-LAD stenosis (65% visual)', value: 'FFR = 0.72 (ischaemic <=0.80)', abnormal: true },
      { label: 'Mid-RCA stenosis (65% visual)', value: 'FFR = 0.87 (non-ischaemic >0.80)', abnormal: false }
    ],
    options: [
      'Stent both the mid-LAD and mid-RCA based on visual 65% angiographic appearance because FFR misses eccentric plaques',
      'Defer both lesions because FFR must fall below 0.60 before PCI improves symptoms or urgent revascularisation',
      'Stent the mid-RCA (FFR 0.87) and defer the mid-LAD (FFR 0.72)',
      'Refer immediately for two-vessel surgical CABG despite non-ischaemic RCA physiology',
      'Perform PCI to the haemodynamically significant mid-LAD (FFR 0.72 <=0.80) and safely defer the mid-RCA (FFR 0.87 >0.80) to optimal medical therapy per FAME and FAME 2'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Visual angiography correlates poorly with true myocardial ischaemia in intermediate (40–90%) coronary stenoses. In the landmark FAME trial, FFR-guided multivessel PCI (stenting only lesions with FFR <=0.80) reduced 1-year MACE (death, MI, or repeat revascularisation) by ~28% while implanting fewer stents and using less contrast than angiography-guided PCI. In FAME 2, PCI plus OMT for FFR <=0.80 lesions significantly reduced the primary composite (driven sharply by lower urgent revascularisation) compared with OMT alone, whereas deferring lesions with FFR >0.80 (DEFER/FAME) is safe with very low annual event rates.',
    incorrectOptionExplanations: {
      '0': 'Stenting non-ischaemic lesions (FFR >0.80, here RCA 0.87) exposes the patient to peri-procedural MI, stent thrombosis, and restenosis without relieving ischaemia.',
      '1': 'The validated ischaemic threshold in FAME and FAME 2 is FFR <=0.80 (not <0.60); an FFR of 0.72 indicates substantial inducible ischaemia.',
      '2': 'This reverses the physiology: lower FFR means a larger pressure drop across the lesion (Pd/Pa = 0.72 = severe obstruction), whereas 0.87 is physiologically non-limiting.',
      '3': 'Functional single-vessel mid-LAD disease (RCA FFR 0.87) does not warrant CABG.'
    },
    pathophysiology: 'Under maximal microvascular vasodilation (adenosine), myocardial resistance is constant and minimal, so the distal-to-aortic pressure ratio (Pd/Pa = FFR) directly equals the fraction of maximal normal blood flow preserved across the epicardial stenosis.',
    clinicalReasoning: 'Mid-LAD FFR 0.72 (<=0.80 -> stent) + mid-RCA FFR 0.87 (>0.80 -> safely defer to OMT) = textbook FAME physiology-guided PCI.',
    clinicalManagementImplications: 'Functional reclassification by FFR converts many angiographic 2- or 3-vessel cases into functional 1-vessel disease, reducing unnecessary stents and complications.',
    examinationPearl: 'FFR <=0.80 = haemodynamically significant ischaemia (treat if symptomatic/indicated); FFR >0.80 = safe to defer to OMT (DEFER, FAME, FAME 2).',
    commonExaminationTrap: 'Stenting an FFR 0.87 lesion purely because it looks 65% narrowed on the angiogram ("oculostenotic reflex").',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-fame', 'trial-fame-2'],
    relatedModuleLinks: ['angiography', 'trials', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1681',
    batchId: 'phase-7a-batch-34',
    title: 'Non-hyperaemic pressure ratios (iFR <=0.89) versus FFR in serial tandem lesions and adenosine intolerance',
    category: 'Interventional cardiology',
    subcategory: 'Non-hyperaemic coronary physiology',
    learningObjective: 'Compare non-hyperaemic iFR (<=0.89) with hyperaemic FFR (<=0.80) using DEFINE-FLAIR/iFR-SWEDEHEART and recognise iFR pullback superiority for assessing tandem serial stenoses without hyperaemic cross-talk.',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '62-year-old woman',
    medicalHistory: 'Severe brittle asthma (recent hospitalisation for bronchospasm) and persistent exertional angina on medical therapy.',
    clinicalExamination: 'BP 124/74 mmHg, HR 66 bpm, mild end-expiratory wheeze.',
    clinicalVignette: 'Coronary angiography demonstrates two serial intermediate (60–70%) lesions in tandem along the proximal and mid-LAD. Because severe asthma contraindicates adenosine, the operator uses instantaneous wave-free ratio (iFR) with motorised/manual longitudinal pullback co-registered to angiography.',
    investigations: [
      { label: 'Distal LAD iFR', value: '0.82 (ischaemic cutoff <=0.89)', abnormal: true },
      { label: 'iFR pullback pressure step-ups', value: 'Proximal LAD delta-iFR = 0.14; mid-LAD delta-iFR = 0.02 (minimal gradient)', abnormal: true },
      { label: 'Comorbidity', value: 'Severe brittle asthma (adenosine contraindicated)', abnormal: true }
    ],
    options: [
      'Use iFR pullback (cutoff <=0.89, validated non-inferior to FFR in DEFINE-FLAIR and iFR-SWEDEHEART) to avoid adenosine bronchospasm AND accurately quantify each tandem lesion\'s individual gradient without hyperaemic cross-talk — stenting the proximal LAD (delta-iFR 0.14) and re-measuring post-PCI rather than blindly stenting both lesions',
      'Administer high-dose intravenous adenosine regardless of severe brittle asthma because iFR has never been validated in randomised outcome trials',
      'Apply an ischaemic cutoff of iFR <=0.80 identical to FFR, concluding that a distal iFR of 0.82 is non-ischaemic',
      'Stent both proximal and mid-LAD lesions simultaneously without pullback because resting indices cannot separate tandem lesions',
      'Abandon invasive physiology entirely because asthma precludes all coronary pressure-wire assessment'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Instantaneous wave-free ratio (iFR) samples Pd/Pa during the diastolic wave-free period when microvascular resistance is naturally stable and minimal at rest — requiring NO adenosine (avoiding bronchospasm in brittle asthma). Both DEFINE-FLAIR and iFR-SWEDEHEART demonstrated non-inferiority of iFR (cutoff <=0.89) compared with FFR (cutoff <=0.80) for 1-year MACE with lower patient discomfort and shorter procedure times. Furthermore, in serial tandem stenoses, hyperaemic FFR suffers from haemodynamic "cross-talk" (each lesion attenuates maximal hyperaemic flow across the other), whereas resting flow remains relatively constant across moderate stenoses, allowing iFR pullback to accurately map each focal pressure step-up and avoid unnecessary long stenting.',
    incorrectOptionExplanations: {
      '1': 'Adenosine can trigger life-threatening bronchospasm in severe brittle asthma, and iFR has robust Class I randomised trial validation (DEFINE-FLAIR, iFR-SWEDEHEART).',
      '2': 'The validated ischaemic threshold for iFR (and RFR/dPR) is <=0.89 — NOT <=0.80 (which is the hyperaemic FFR threshold); thus an iFR of 0.82 is clearly ischaemic.',
      '3': 'Resting iFR pullback is actually SUPERIOR to hyperaemic FFR pullback in tandem lesions precisely because resting flow does not experience marked cross-talk until lesions are critical.',
      '4': 'Non-hyperaemic pressure ratios (iFR/RFR) were developed specifically to enable safe, adenosine-free invasive physiological guidance.'
    },
    pathophysiology: 'During the diastolic wave-free period (~25% into diastole until 5 ms before diastole ends), forward and backward pressure waves are quiescent and microvascular resistance is constant; resting flow stays stable across non-critical tandem lesions, permitting linear additive pressure-drop mapping.',
    clinicalReasoning: 'Severe asthma + serial tandem LAD lesions + distal iFR 0.82 (<=0.89) + proximal delta-iFR 0.14 vs mid 0.02 = treat proximal LAD first and re-measure post-PCI iFR.',
    clinicalManagementImplications: 'Always repeat iFR after stenting the primary proximal step-up; if post-PCI distal iFR normalises >0.89, the mid-LAD lesion is spared unnecessary stenting.',
    examinationPearl: 'Cutoffs: FFR <=0.80 (hyperaemic) vs iFR/RFR <=0.89 (resting, adenosine-free!). iFR pullback avoids adenosine in asthma AND minimises tandem-lesion hyperaemic cross-talk.',
    commonExaminationTrap: 'Applying the 0.80 FFR cutoff to iFR (misreading iFR 0.82 as normal) or giving adenosine to a severe asthmatic.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-define-flair', 'trial-ifr-swedeheart'],
    relatedModuleLinks: ['angiography', 'trials', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1682',
    batchId: 'phase-7a-batch-34',
    title: 'Selecting OCT versus IVUS for ACS culprit mechanism identification and complex ostial/CKD PCI',
    category: 'Interventional cardiology',
    subcategory: 'Intracoronary imaging selection (OCT vs IVUS)',
    learningObjective: 'Match the distinct physical strengths of OCT (10–15 um near-infrared resolution for plaque erosion/rupture/SCAD) versus IVUS (contrast-free deep penetration for ostial left main and advanced CKD).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '49-year-old woman',
    medicalHistory: 'Smoker presenting with NSTEMI (hs-TnI 1,240 ng/L) and transient anterior T-wave inversion; normal renal function (eGFR 92 mL/min/1.73 m2).',
    clinicalExamination: 'Pain-free, BP 118/72 mmHg, HR 70 bpm, normal cardiopulmonary exam.',
    clinicalVignette: 'Coronary angiography demonstrates a hazy filling defect in the proximal LAD with TIMI 3 flow and mild 45% luminal narrowing. The interventionalist wishes to distinguish between plaque rupture, intact fibrous cap plaque erosion, calcified nodule, or spontaneous coronary artery dissection (SCAD) to guide whether stenting versus antithrombotic conservative therapy is optimal.',
    investigations: [
      { label: 'Angiography', value: 'Hazy 45% proximal LAD lesion with TIMI 3 flow; eGFR 92 mL/min/1.73 m2', abnormal: true },
      { label: 'Diagnostic objective', value: 'Differentiate thin-cap plaque rupture (<65 um), intact fibrous cap erosion, calcified nodule, or SCAD intimal flap', abnormal: true }
    ],
    options: [
      'Intravascular ultrasound (IVUS) is strictly superior to OCT for measuring fibrous cap thickness <65 um and diagnosing intact fibrous cap plaque erosion',
      'Optical coherence tomography (OCT) provides ~10x higher axial resolution (10–15 um vs 100–150 um for IVUS), making it the modality of choice to distinguish plaque rupture, intact fibrous cap erosion, calcified nodule, and SCAD — whereas IVUS is preferred when blood clearance is impossible (aorto-ostial left main) or contrast must be avoided (advanced CKD)',
      'OCT requires no blood clearance and zero contrast flush, making it the preferred modality in Stage 4–5 CKD and aorto-ostial left main lesions',
      'Intracoronary imaging has never been shown to improve clinical outcomes in complex PCI compared with angiography alone',
      'Fractional flow reserve (FFR) alone accurately distinguishes plaque erosion from calcified nodule'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Optical coherence tomography (OCT) uses near-infrared light with ultra-high axial resolution (~10–15 um, 10x sharper than IVUS at ~100–150 um), uniquely resolving thin-cap fibroatheromas (<65 um), fibrous cap rupture, platelet-rich white thrombus over an intact fibrous cap (plaque erosion), protruding calcified nodules, stent malapposition, and calcium thickness. Its two practical limitations are shallow tissue penetration (~1–2 mm) and mandatory contrast/dextran flush to clear red blood cells — which is why IVUS (contrast-free, 4–8 mm penetration) remains preferred for aorto-ostial left main lesions and advanced CKD. Both IVUS and OCT now carry Class I (Level A) recommendations in ESC 2024 CCS guidelines for left main, true bifurcation, and long complex lesions (IVUS-XPL, ULTIMATE, RENOVATE-COMPLEX-PCI, OCTOBER, ILUMIEN IV).',
    incorrectOptionExplanations: {
      '0': 'Standard IVUS resolution (100–150 um) cannot reliably measure a <65 um thin fibrous cap or resolve microscopic endothelial denudation of plaque erosion.',
      '2': 'Red blood cells scatter near-infrared light, so OCT REQUIRES forceful contrast/saline/dextran blood clearance — making IVUS (not OCT) the preferred zero-contrast option in severe CKD and aorto-ostial left main lesions.',
      '3': 'Multiple landmark trials (IVUS-XPL, ULTIMATE, RENOVATE-COMPLEX-PCI, OCTOBER) and meta-analyses prove intracoronary imaging significantly reduces cardiac death, target-vessel MI, and stent thrombosis in complex PCI.',
      '4': 'FFR measures epicardial pressure loss, not plaque morphology or ACS culprit mechanism.'
    },
    pathophysiology: 'Near-infrared light interferometry achieves 10–15 um axial resolution at the expense of optical scattering by erythrocytes and 1–2 mm depth limit, whereas 40–60 MHz ultrasound penetrates blood and deep adventitia (EEL-to-EEL) at ~100–150 um resolution.',
    clinicalReasoning: 'Normal eGFR + non-ostial hazy proximal LAD NSTEMI requiring distinction between rupture vs erosion vs SCAD = OCT; conversely, aorto-ostial left main or eGFR 20 = IVUS.',
    clinicalManagementImplications: 'If OCT confirms an intact fibrous cap plaque erosion with non-critical residual stenosis and TIMI 3 flow, conservative antithrombotic management without stenting (EROSION strategy) can be considered in selected patients, while calcified lesions benefit from OCT calcium-score guidance for lithotripsy/atherectomy.',
    examinationPearl: 'OCT = 10–15 um resolution (best for ACS plaque rupture vs erosion, calcium thickness, stent edge dissection) but needs contrast flush; IVUS = contrast-free & deep EEL penetration (best for aorto-ostial LM and severe CKD).',
    commonExaminationTrap: 'Reversing OCT and IVUS strengths (claiming OCT needs no contrast or that IVUS resolves <65 um fibrous cap erosion).',
    guidelineIds: [
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2019-intracoronary-imaging-p2', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-ilumien-iv', 'trial-october', 'trial-renovate-complex-pci', 'trial-ivus-xpl', 'trial-ultimate'],
    relatedModuleLinks: ['angiography', 'trials', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1683',
    batchId: 'phase-7a-batch-34',
    title: 'Cardiovascular event reduction with semaglutide 2.4 mg in overweight/obese ASCVD without diabetes (SELECT trial)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Cardiometabolic secondary prevention',
    learningObjective: 'Apply the SELECT trial and ESC 2024 CCS Class IIa endorsement of subcutaneous semaglutide 2.4 mg weekly to reduce MACE in non-diabetic overweight/obese patients with established ASCVD.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '58-year-old man',
    medicalHistory: 'Prior anterior NSTEMI with LAD DES 18 months ago; BMI 31.8 kg/m2, HbA1c 39 mmol/mol (5.7%, non-diabetic); already achieving LDL-C 1.2 mmol/L on rosuvastatin 40 mg + ezetimibe 10 mg, BP 122/74 mmHg, taking aspirin and bisoprolol.',
    clinicalExamination: 'Central adiposity (waist circumference 110 cm), BMI 31.8 kg/m2, normal cardiopulmonary exam.',
    clinicalVignette: 'Despite structured dietary counselling and regular walking, his BMI remains >31 kg/m2. He asks whether any pharmacologic obesity therapy has proven hard cardiovascular outcome reduction in non-diabetic patients with prior myocardial infarction.',
    investigations: [
      { label: 'BMI / HbA1c', value: 'BMI 31.8 kg/m2; HbA1c 5.7% (no diabetes mellitus)', abnormal: true },
      { label: 'Secondary prevention lipids & BP', value: 'LDL-C 1.2 mmol/L (<1.4 target); BP 122/74 mmHg', abnormal: false }
    ],
    options: [
      'Advise that GLP-1 receptor agonists reduce cardiovascular events exclusively in patients with overt type 2 diabetes mellitus (HbA1c >=6.5%)',
      'Prescribe phentermine-topiramate because it is the only weight-loss agent proven to reduce cardiovascular mortality in randomised trials',
      'Recommend once-weekly subcutaneous semaglutide titrated to 2.4 mg alongside lifestyle therapy, as the SELECT trial (n=17,604 non-diabetic ASCVD patients with BMI >=27 kg/m2) demonstrated a 20% relative risk reduction in CV death, non-fatal MI, or stroke',
      'Discontinue rosuvastatin and ezetimibe once semaglutide achieves >=10% body weight loss',
      'Advise that semaglutide increases major adverse cardiovascular events in non-diabetic post-MI patients'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In the landmark SELECT trial (n=17,604 adults aged >=45 with established ASCVD, BMI >=27 kg/m2, and NO history of diabetes), once-weekly subcutaneous semaglutide 2.4 mg significantly reduced the primary 3-point MACE endpoint (CV death, non-fatal MI, or non-fatal stroke) by 20% (6.5% vs 8.0%, HR 0.80, p<0.001) alongside ~9.4% mean weight loss and reductions in hs-CRP, blood pressure, and heart failure composite events — with event curves diverging early before maximal weight loss. ESC 2024 CCS guidelines consequently recommend considering semaglutide in overweight/obese CCS patients without diabetes (Class IIa, Level B) to reduce CV mortality, MI, or stroke.',
    incorrectOptionExplanations: {
      '0': 'SELECT specifically enrolled 17,604 patients WITHOUT diabetes mellitus and proved a definitive 20% MACE reduction independent of baseline diabetic status.',
      '1': 'Phentermine-topiramate has no cardiovascular outcome trial proving MACE reduction and carries sympathomimetic heart-rate/BP concerns in CAD.',
      '3': 'Statin plus ezetimibe therapy must NEVER be discontinued in established ASCVD; semaglutide is additive to, not a replacement for, lipid-lowering therapy.',
      '4': 'Semaglutide significantly reduced MACE (HR 0.80) and all-cause mortality (HR 0.81) in SELECT.'
    },
    pathophysiology: 'GLP-1 receptor agonism combines visceral/epicardial adipose reduction with direct anti-inflammatory (marked hs-CRP lowering), natriuretic, antihypertensive, endothelial-protective, and plaque-stabilising mechanisms.',
    clinicalReasoning: 'Established ASCVD (prior NSTEMI) + BMI 31.8 (>=27) + non-diabetic (HbA1c 5.7%) + optimised LDL-C = exact SELECT population -> consider semaglutide 2.4 mg weekly (ESC 2024 Class IIa).',
    clinicalManagementImplications: 'Titrate semaglutide slowly over 16–20 weeks to minimise gastrointestinal side effects, counsel on maintaining lean muscle mass via resistance training/protein intake, and screen for contraindications (medullary thyroid cancer / MEN2).',
    examinationPearl: 'SELECT trial (BMI >=27 + ASCVD + NO diabetes): semaglutide 2.4 mg weekly reduced 3-point MACE by 20% (HR 0.80) -> ESC 2024 CCS Class IIa recommendation.',
    commonExaminationTrap: 'Restricting GLP-1 receptor agonist CV risk reduction solely to patients with type 2 diabetes mellitus.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-select'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1684',
    batchId: 'phase-7a-batch-34',
    title: 'Management of severe chylomicronaemia (>10 mmol/L triglycerides) to prevent acute pancreatitis',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Severe hypertriglyceridaemia and chylomicronaemia',
    learningObjective: 'Prioritise acute pancreatitis prevention in severe hypertriglyceridaemia (>10 mmol/L / >880 mg/dL) using strict dietary fat restriction, secondary trigger correction, fibrates, omega-3 fatty acids, and awareness of FCS.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '43-year-old man',
    medicalHistory: 'Two hospital admissions over the past year for hypertriglyceridaemic acute pancreatitis; recently diagnosed type 2 diabetes (HbA1c 88 mmol/mol) and drinks 30 units of alcohol weekly.',
    clinicalExamination: 'Eruptive yellowish papular xanthomas over the extensor elbows and buttocks; lipaemia retinalis on fundoscopy; non-tender abdomen at outpatient follow-up.',
    clinicalVignette: 'Fasting lipid panel reveals milky-white lipaemic plasma with triglycerides of 24.6 mmol/L (2,180 mg/dL) and total cholesterol of 11.4 mmol/L (Friedewald LDL-C cannot be calculated). He is asymptomatic today in clinic.',
    investigations: [
      { label: 'Fasting triglycerides', value: '24.6 mmol/L (2,180 mg/dL — extreme pancreatitis threshold >10 mmol/L)', abnormal: true },
      { label: 'HbA1c & alcohol intake', value: 'HbA1c 88 mmol/mol (poorly controlled diabetes); 30 units alcohol/week', abnormal: true },
      { label: 'Physical signs', value: 'Eruptive cutaneous xanthomas and lipaemia retinalis', abnormal: true }
    ],
    options: [
      'Start ezetimibe monotherapy alone because intestinal cholesterol blockade rapidly clears circulating chylomicrons',
      'Prescribe low-dose simvastatin monotherapy as the sole intervention because statins lower triglycerides by >70%',
      'Ignore triglycerides because only LDL-C causes clinical complications and repeat lipids in 12 months',
      'Prioritise urgent pancreatitis prevention: strict alcohol abstinence, very-low-fat diet (<15–20% calories, avoiding simple sugars), aggressive glycaemic control (insulin/antidiabetics), AND add fenofibrate plus prescription high-dose omega-3 fatty acids (2–4 g/day) to bring triglycerides safely below 5.6 mmol/L (500 mg/dL), while evaluating for monogenic familial chylomicronaemia syndrome if refractory',
      'Start bile acid sequestrant (cholestyramine) monotherapy because resins markedly lower serum triglycerides'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'When fasting triglycerides exceed 10 mmol/L (>880 mg/dL — here 24.6 mmol/L with eruptive xanthomas and lipaemia retinalis), circulating chylomicrons accumulate due to saturated lipoprotein lipase (LPL) clearance, creating an immediate, high risk of life-threatening acute pancreatitis. Per ESC/EAS 2025 and AHA/ACC guidelines, immediate management targets pancreatitis prevention first: complete alcohol cessation, strict dietary fat and refined-carbohydrate restriction, urgent correction of uncontrolled diabetes (insulin rapidly activates LPL!), and triglyceride-lowering pharmacotherapy (fenofibrate plus prescription omega-3 fatty acids 2–4 g/day; and if rare monogenic familial chylomicronaemia syndrome with complete LPL deficiency is present, apoC-III inhibitors such as volanesorsen/olezarsen since fibrates require residual LPL).',
    incorrectOptionExplanations: {
      '0': 'Ezetimibe blocks NPC1L1 cholesterol absorption and lowers triglycerides by only ~5–8%, providing negligible protection against chylomicronaemic pancreatitis.',
      '1': 'Statins lower triglycerides by only ~10–30% and are insufficient as monotherapy when TG is 24.6 mmol/L (though added once TG is controlled if ASCVD risk warrants).',
      '2': 'Triglycerides >10 mmol/L carry an acute, potentially fatal pancreatitis risk (~5–15% per year, escalating steeply >20 mmol/L).',
      '4': 'Bile acid sequestrants (cholestyramine/colesevelam) INCREASE hepatic VLDL/triglyceride synthesis and are strictly CONTRAINDICATED when TG >4.5–5.6 mmol/L because they can precipitate acute pancreatitis!'
    },
    pathophysiology: 'Saturated LPL clearance (multifactorial chylomicronaemia driven by genetic susceptibility plus uncontrolled diabetes and alcohol) traps giant triglyceride-rich chylomicrons in pancreatic capillaries; pancreatic lipase hydrolyses them into toxic free fatty acids causing autodigestion and acute pancreatitis.',
    clinicalReasoning: 'TG 24.6 mmol/L + prior pancreatitis + eruptive xanthomas + uncontrolled DM + alcohol = multifactorial chylomicronaemia -> stop alcohol + very-low-fat diet + fix diabetes + fenofibrate + omega-3 (NEVER give bile acid sequestrants!).',
    clinicalManagementImplications: 'If presenting acutely with active hypertriglyceridaemic pancreatitis, admit for NPO status, IV insulin infusion (activates LPL rapidly even in non-diabetics with dextrose cover), and consider plasmapheresis in severe organ failure/pregnancy.',
    examinationPearl: 'TG >10 mmol/L (>880 mg/dL) = pancreatitis emergency! Cut alcohol + fat + fix diabetes (insulin activates LPL) + fenofibrate + omega-3; NEVER give bile acid sequestrants (they RAISE triglycerides!).',
    commonExaminationTrap: 'Prescribing a bile acid sequestrant (which worsens hypertriglyceridaemia and triggers pancreatitis) or relying on statin/ezetimibe monotherapy.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1685',
    batchId: 'phase-7a-batch-34',
    title: 'Comparing ESC 2024 versus AHA/ACC 2025 blood pressure classification and on-treatment systolic targets',
    category: 'Hypertension',
    subcategory: 'Hypertension guideline classification and targets',
    learningObjective: 'Contrast the ESC 2024 "Elevated BP" (120–139/70–89 mmHg) and Hypertension (>=140/90 mmHg) categories with AHA/ACC Stage 1 Hypertension (>=130/80 mmHg), and identify the unified intensive 120–129 mmHg target.',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Type 2 diabetes mellitus and prior NSTEMI (very high cardiovascular risk); currently on no blood pressure medication.',
    clinicalExamination: 'Standardised unattended office BP averages 134/82 mmHg on two separate visits; home BP monitoring averages 133/81 mmHg. HR 68 bpm, normal exam.',
    clinicalVignette: 'A cardiology trainee compares how the ESC 2024 Guidelines for Elevated Blood Pressure and Hypertension versus the AHA/ACC 2025 Hypertension Guideline classify this patient\'s blood pressure of 134/82 mmHg and whether antihypertensive drug therapy should be initiated.',
    investigations: [
      { label: 'Confirmed office & home BP', value: '134/82 mmHg (office) and 133/81 mmHg (home)', abnormal: true },
      { label: 'Cardiovascular risk status', value: 'Very high risk (prior NSTEMI + type 2 diabetes mellitus)', abnormal: true }
    ],
    options: [
      'ESC 2024 classifies 134/82 mmHg as Normal BP and prohibits pharmacological treatment in all patients until BP exceeds 160/100 mmHg',
      'Both ESC 2024 and AHA/ACC 2025 set the diagnostic threshold for Stage 1 Hypertension identically at >=140/90 mmHg and target SBP <140 mmHg only',
      'AHA/ACC 2025 classifies 134/82 mmHg as normal whereas ESC 2024 classifies it as Grade 2 Hypertension',
      'ESC 2024 recommends avoiding SBP below 130 mmHg in all treated adults because SPRINT showed harm below 130 mmHg',
      'ESC 2024 classifies 134/82 mmHg as "Elevated BP" (120–139/70–89 mmHg; keeping Hypertension at >=140/90 mmHg) while AHA/ACC 2025 classifies it as Stage 1 Hypertension (>=130/80 mmHg) — yet BOTH guidelines recommend initiating antihypertensive drug therapy in this high-risk patient (confirmed BP >=130/80 mmHg with ASCVD/diabetes) targeting an on-treatment SBP of 120–129 mmHg (or <130/80 mmHg) as tolerated'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'A key distinction on contemporary board exams is diagnostic labelling versus therapeutic convergence: ESC 2024 introduced three simplified BP categories — Non-elevated (<120/70), Elevated BP (120–139/70–89), and Hypertension (>=140/90) — whereas AHA/ACC classifies >=130/80 mmHg as Stage 1 Hypertension. Crucially, however, BOTH guidelines converge clinically for high-risk patients (established CVD, diabetes, CKD, or 10-year risk >=10%): when confirmed BP is >=130/80 mmHg after lifestyle measures (or upfront in very high risk), drug therapy is recommended (Class I), and ESC 2024 now adopts a streamlined on-treatment SBP target of 120–129 mmHg in most treated adults if well tolerated (ALARA: "as low as reasonably achievable" if frail/elderly/symptomatic), aligning with SPRINT and BPLTTC evidence.',
    incorrectOptionExplanations: {
      '0': 'ESC 2024 explicitly created the "Elevated BP" (120–139/70–89) category precisely to trigger pharmacological treatment when BP is >=130/80 mmHg in high-risk patients (ASCVD, DM, CKD, SCORE2 >=10%).',
      '1': 'AHA/ACC defines Stage 1 Hypertension at >=130/80 mmHg (not >=140/90), and both guidelines now target <130 mmHg (ESC 2024 specifically 120–129 mmHg) rather than stopping at <140 mmHg.',
      '2': 'This reverses both classification systems.',
      '3': 'SPRINT demonstrated a 25% reduction in MACE and 27% reduction in all-cause mortality targeting SBP <120 mmHg versus <140 mmHg, directly underpinning ESC 2024\'s 120–129 mmHg target.'
    },
    pathophysiology: 'Cardiovascular risk increases log-linearly above 115/75 mmHg; in patients with established ASCVD or diabetes, lowering systolic BP from ~134 mmHg into the 120–129 mmHg window yields substantial absolute reductions in stroke, heart failure, and CV mortality.',
    clinicalReasoning: 'BP 134/82 mmHg = ESC "Elevated BP" vs AHA/ACC "Stage 1 HTN" -> because patient has ASCVD + DM (very high risk) and BP >=130/80, BOTH guidelines endorse starting drug therapy targeting 120–129 mmHg as tolerated.',
    clinicalManagementImplications: 'Always confirm with out-of-office HBPM/ABPM, start single-pill low-dose combination therapy when treating hypertension, and apply the ALARA principle (avoiding orthostatic hypotension) in frail or >=85-year-old adults.',
    examinationPearl: 'ESC 2024 BP categories: Non-elevated (<120/70), Elevated BP (120–139/70–89), Hypertension (>=140/90), target SBP 120–129 mmHg! Treat Elevated BP >=130/80 if CVD/DM/CKD/high risk — converging with AHA/ACC Stage 1 (>=130/80).',
    commonExaminationTrap: 'Assuming ESC 2024 withholds pharmacotherapy below 140/90 mmHg in a diabetic post-MI patient, or claiming ESC 2024 still targets <140 mmHg.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-sprint'],
    relatedModuleLinks: ['guidelines', 'trials', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1686',
    batchId: 'phase-7a-batch-34',
    title: 'Preoperative alpha-before-beta adrenergic blockade in phaeochromocytoma to prevent unopposed alpha-receptor hypertensive crisis',
    category: 'Hypertension',
    subcategory: 'Secondary catecholamine hypertension',
    learningObjective: 'Initiate alpha-adrenergic blockade with volume repletion 7–14 days before adding a beta-blocker in phaeochromocytoma and recognise the lethal hazard of beta-blocker-first therapy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '47-year-old woman',
    medicalHistory: 'Paroxysmal severe headaches, drenching sweats, palpitations, and labile BP spikes to 215/120 mmHg; plasma free metanephrines and normetanephrines are 8x upper limit of normal, and adrenal MRI shows a 3.8 cm hypervascular T2-bright right adrenal mass.',
    clinicalExamination: 'BP 172/102 mmHg sitting dropping to 148/90 mmHg standing (contracted intravascular volume), resting sinus tachycardia 106 bpm.',
    clinicalVignette: 'Laparoscopic right adrenalectomy is scheduled in 2 weeks. A junior clinician suggests starting propranolol 40 mg three times daily immediately to calm her tachycardia of 106 bpm before adding an alpha-blocker next week.',
    investigations: [
      { label: 'Plasma free metanephrines', value: '8x upper limit of normal (diagnostic of phaeochromocytoma)', abnormal: true },
      { label: 'Adrenal MRI', value: '3.8 cm T2-bright ("light-bulb" sign) right adrenal mass', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 172/102 sitting -> 148/90 standing; HR 106 bpm', abnormal: true }
    ],
    options: [
      'Start alpha-adrenergic receptor blockade FIRST (phenoxybenzamine or doxazosin) for 7–14 days alongside high-sodium diet and liberal fluid intake to re-expand intravascular volume, adding a beta-blocker ONLY AFTER adequate alpha-blockade is established if tachycardia persists',
      'Start propranolol monotherapy immediately to lower heart rate below 60 bpm before adding doxazosin 5 days later',
      'Use labetalol monotherapy as sole preoperative blockade because its fixed beta-to-alpha blockade ratio eliminates any risk of unopposed alpha crisis',
      'Proceed directly to laparoscopic adrenalectomy tomorrow without preoperative medical preparation to prevent tumour rupture',
      'Administer intravenous metoclopramide and high-dose corticosteroids preoperatively to suppress catecholamine release'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'In phaeochromocytoma, administering a beta-blocker BEFORE establishing adequate alpha-adrenergic blockade blocks beta-2-mediated peripheral skeletal muscle vasodilation while leaving alpha-1-mediated vasoconstriction completely UNOPPOSED — triggering catastrophic paradoxical hypertensive crisis, flash pulmonary oedema, Takotsubo-like catecholamine shock, or intracranial haemorrhage. Mandatory preoperative preparation (7–14 days) starts with alpha-blockade FIRST (doxazosin or phenoxybenzamine) PLUS liberal salt and fluid intake to reverse chronic catecholamine-induced intravascular volume contraction (preventing severe post-resection hypotension); a beta-blocker is added ONLY AFTER alpha-blockade is established if reflex tachycardia persists.',
    incorrectOptionExplanations: {
      '1': 'Starting propranolol first causes unopposed alpha-1 vasoconstriction and precipitates lethal hypertensive crisis and acute pulmonary oedema.',
      '2': 'Labetalol has a much stronger beta-blocking than alpha-blocking potency (~7:1 IV, ~3:1 oral) and can itself provoke paradoxical hypertensive surges in phaeochromocytoma; pure alpha-blockade (phenoxybenzamine or doxazosin) must come first.',
      '3': 'Operating on an unblocked phaeochromocytoma causes massive intraoperative catecholamine surges during tumour manipulation with high perioperative mortality.',
      '4': 'Metoclopramide (D2 antagonist) and corticosteroids can directly precipitate acute catecholamine release and hypertensive crisis in phaeochromocytoma!'
    },
    pathophysiology: 'Circulating adrenaline and noradrenaline simultaneously stimulate vascular alpha-1 vasoconstriction and beta-2 vasodilation; removing beta-2 vasodilation first leaves pure alpha-1 pressor surge while chronically contracted plasma volume risks abrupt vasoplegic collapse once the adrenal vein is clamped.',
    clinicalReasoning: 'Confirmed phaeochromocytoma + scheduled adrenalectomy -> Alpha-blocker FIRST (7–14 days) + salt/water volume expansion -> Beta-blocker SECOND (never first, avoid labetalol monotherapy, avoid metoclopramide/steroids!).',
    clinicalManagementImplications: 'Use IV phentolamine, nicardipine, or clevidipine for acute perioperative hypertensive surges, monitor for postoperative hypoglycaemia (rebound insulin secretion once catecholamines drop), and offer genetic testing (SDHx, VHL, RET, NF1 — ~35–40% are hereditary!).',
    examinationPearl: 'Phaeochromocytoma golden rule: ALPHA-blocker FIRST (doxazosin/phenoxybenzamine) + salt/fluids for 7–14 days -> BETA-blocker SECOND. Avoid beta-first, labetalol-first, metoclopramide, and steroids!',
    commonExaminationTrap: 'Starting propranolol or labetalol first to control a sinus tachycardia of 106 bpm before alpha-blockade is established.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1687',
    batchId: 'phase-7a-batch-34',
    title: 'Sitbon acute vasoreactivity criteria during right heart catheterisation in idiopathic PAH',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1 PAH vasoreactivity testing',
    learningObjective: 'Apply the Sitbon haemodynamic definition of a positive acute vasoreactivity test in idiopathic PAH and restrict high-dose calcium-channel blocker therapy strictly to verified long-term responders.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '37-year-old woman',
    medicalHistory: 'Newly diagnosed idiopathic pulmonary arterial hypertension (WHO Functional Class II) after excluding left heart disease, lung disease, CTEPH, and connective tissue disease.',
    clinicalExamination: 'Loud P2, clear lungs, no peripheral oedema, 6-minute walk distance 470 m.',
    clinicalVignette: 'During diagnostic right heart catheterisation, baseline haemodynamics show mPAP 54 mmHg, PAWP 9 mmHg, cardiac output 4.8 L/min, and PVR 9.4 Wood units. Acute vasoreactivity testing is performed using inhaled nitric oxide (20 ppm). During inhaled nitric oxide administration, mPAP falls to 36 mmHg, PAWP remains 9 mmHg, and cardiac output rises slightly to 5.2 L/min.',
    investigations: [
      { label: 'Baseline RHC', value: 'mPAP 54 mmHg, PAWP 9 mmHg, CO 4.8 L/min, PVR 9.4 WU', abnormal: true },
      { label: 'Inhaled nitric oxide challenge (20 ppm)', value: 'mPAP 36 mmHg (drop of 18 mmHg, absolute <=40 mmHg), PAWP 9 mmHg, CO 5.2 L/min (increased)', abnormal: false }
    ],
    options: [
      'Negative vasoreactivity test because mPAP did not fall below 20 mmHg; avoid calcium-channel blockers permanently',
      'Positive acute vasoreactivity test meeting Sitbon criteria (mPAP drop >=10 mmHg to an absolute mPAP <=40 mmHg with unchanged/increased cardiac output) — initiate high-dose calcium-channel blocker therapy (amlodipine, nifedipine, or diltiazem) with mandatory close follow-up and repeat RHC at 3–4 months to verify sustained long-term response',
      'Perform acute vasoreactivity testing using oral nifedipine or intravenous verapamil in the catheterisation laboratory',
      'Initiate high-dose calcium-channel blockers empirically in ALL Group 1–5 pulmonary hypertension patients without RHC vasoreactivity testing',
      'Exclude calcium-channel blockers because cardiac output rose from 4.8 to 5.2 L/min'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Acute vasoreactivity testing during RHC (using short-acting inhaled nitric oxide, inhaled iloprost, or IV epoprostenol) is recommended specifically in idiopathic, heritable, or drug/toxin-associated PAH (NOT Group 2, 3, 4, or SSc-PAH). Per Sitbon et al. and ESC/ERS 2022 PH guidelines, a positive response requires ALL THREE criteria: (1) mPAP decrease >=10 mmHg, (2) reaching an ABSOLUTE mPAP <=40 mmHg, AND (3) unchanged or INCREASED cardiac output (here drop 18 mmHg, absolute 36 mmHg, CO 4.8 -> 5.2 L/min). Only these ~10% of IPAH patients qualify for high-dose CCB therapy (nifedipine, diltiazem, or amlodipine — NEVER verapamil due to negative inotropy), with mandatory reassessment including repeat RHC at 3–4 months because only ~50% of acute responders remain long-term responders (WHO FC I–II with near-normal haemodynamics).',
    incorrectOptionExplanations: {
      '0': 'The Sitbon absolute threshold is mPAP <=40 mmHg (with >=10 mmHg drop and maintained/increased CO), NOT <20 mmHg; 54 -> 36 mmHg is strongly positive.',
      '2': 'Oral CCBs or IV verapamil must NEVER be used for acute vasoreactivity testing because long-acting hypotension/negative inotropy can cause fatal RV collapse; only ultra-short-acting inhaled NO, iloprost, or IV epoprostenol are safe.',
      '3': 'Giving CCBs empirically to non-vasoreactive PAH patients causes systemic hypotension, reflex tachycardia, and lethal right ventricular ischaemia/failure (Class III Harm).',
      '4': 'An unchanged or INCREASED cardiac output is REQUIRED to prove true pulmonary vasodilation (rather than a fall in mPAP caused by failing cardiac output!).'
    },
    pathophysiology: 'A small subset (~5–10%) of IPAH patients have predominant reversible pulmonary arteriolar smooth-muscle vasoconstriction rather than fixed plexiform obliterative remodelling, conferring near-normal long-term survival on high-dose CCBs.',
    clinicalReasoning: 'IPAH + inhaled NO drop 54 -> 36 mmHg (delta >=10 AND <=40 mmHg) + CO 4.8 -> 5.2 L/min = positive Sitbon vasoreactivity -> titrate high-dose nifedipine/diltiazem/amlodipine (not verapamil) + repeat RHC at 3–4 months.',
    clinicalManagementImplications: 'If repeat RHC at 3–4 months does not confirm sustained WHO FC I–II with near-normal haemodynamics (mPAP <30 mmHg, PVR <4 WU), switch promptly to standard targeted PAH combination therapy (ERA + PDE5i).',
    examinationPearl: 'Sitbon positive vasoreactivity (ONLY in IPAH/HPAH/drug-PAH, using inhaled NO): mPAP drop >=10 mmHg TO <=40 mmHg + unchanged/increased CO -> high-dose amlodipine/nifedipine/diltiazem (NEVER verapamil) + mandatory 3–4 month repeat RHC.',
    commonExaminationTrap: 'Forgetting the absolute <=40 mmHg cutoff, testing vasoreactivity with oral nifedipine/verapamil, or prescribing CCBs to non-responders.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-sitbon-2005-vasoreactivity'],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1688',
    batchId: 'phase-7a-batch-34',
    title: 'Annual screening (DETECT algorithm) and upfront combination therapy in systemic sclerosis-associated PAH',
    category: 'Pulmonary hypertension',
    subcategory: 'Connective tissue disease-associated PAH',
    learningObjective: 'Implement structured annual PAH screening (DETECT algorithm) in systemic sclerosis and initiate upfront combination PAH therapy without empiric calcium-channel blockers or immunosuppression.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '56-year-old woman',
    medicalHistory: 'Limited cutaneous systemic sclerosis (anti-centromere positive, Raynaud phenomenon, telangiectasias) for 7 years; mild progressive exertional breathlessness (WHO FC II–III).',
    clinicalExamination: 'Sclerodactyly, facial telangiectasias, accentuated P2, clear lungs without Velcro crackles.',
    clinicalVignette: 'Annual screening shows FVC 92% predicted, DLCO 44% predicted (FVC%/DLCO% ratio = 2.1, markedly elevated), NT-proBNP 840 pg/mL, and a positive DETECT algorithm score triggering echocardiography (TR Vmax 3.5 m/s) and right heart catheterisation. RHC confirms pre-capillary PAH: mPAP 38 mmHg, PAWP 10 mmHg, CO 4.1 L/min, PVR 6.8 WU. High-resolution chest CT shows NO interstitial lung disease or PVOD features, and V/Q scan is normal.',
    investigations: [
      { label: 'Pulmonary function tests', value: 'FVC 92%, DLCO 44% (FVC%/DLCO% ratio 2.1 — isolated disproportionate DLCO decline)', abnormal: true },
      { label: 'Right heart catheterisation', value: 'mPAP 38 mmHg, PAWP 10 mmHg, CO 4.1 L/min, PVR 6.8 WU (confirmed SSc-PAH)', abnormal: true },
      { label: 'HRCT chest & V/Q scan', value: 'No interstitial lung disease, no PVOD triad, normal V/Q scan', abnormal: false }
    ],
    options: [
      'Start high-dose intravenous cyclophosphamide and prednisolone because SSc-PAH responds dramatically to immunosuppression',
      'Prescribe high-dose nifedipine monotherapy for PAH because systemic sclerosis has a >50% long-term vasoreactivity response rate',
      'Initiate upfront dual oral PAH combination therapy (an endothelin receptor antagonist plus a PDE5 inhibitor, e.g. macitentan/ambrisentan + tadalafil) with structured 3–4 month 4-strata risk reassessment (escalating to parenteral prostacyclin or activin-signalling inhibitor sotatercept if not achieving low risk), while avoiding routine warfarin anticoagulation',
      'Defer all PAH-targeted pharmacotherapy until WHO Functional Class IV and frank right ventricular failure occur',
      'Diagnose Group 3 PH due to interstitial lung disease despite normal FVC (92%) and normal HRCT'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Systemic sclerosis carries an ~8–12% lifetime prevalence of PAH, making annual structured screening (DETECT algorithm — integrating FVC%/DLCO% ratio >1.6, telangiectasias, anti-centromere antibody, NT-proBNP, urate, and right axis deviation — followed by echocardiography and RHC) a Class I recommendation because early detection markedly improves survival. Once confirmed without cardiopulmonary comorbidities, SSc-PAH is treated aggressively with upfront initial dual oral combination therapy (ERA + PDE5i, e.g. ambrisentan + tadalafil per AMBITION, where SSc-PAH derived clear benefit) and tight 3–4 month risk reassessment (escalating to parenteral prostacyclin / sotatercept if low-risk status is not achieved). Crucially, unlike SLE/MCTD-PAH, SSc-PAH does NOT respond to immunosuppression, has <1% vasoreactivity, and routine anticoagulation (warfarin) is NOT recommended in SSc-PAH due to excess gastrointestinal bleeding (e.g. GAVE) and lack of survival benefit.',
    incorrectOptionExplanations: {
      '0': 'Immunosuppression (cyclophosphamide/steroids) can benefit SLE- or MCTD-associated PAH, but is INEFFECTIVE in SSc-PAH (and high-dose steroids risk precipitating scleroderma renal crisis!).',
      '1': 'True vasoreactivity in SSc-PAH is <1% (vasoreactivity testing is not even routinely indicated for CCB selection in SSc-PAH); CCBs treat Raynaud phenomenon, NOT SSc-PAH.',
      '3': 'Early upfront combination therapy in WHO FC II–III significantly delays clinical worsening and improves survival compared with waiting for advanced RV failure.',
      '4': 'Normal FVC (92%) and clear HRCT exclude ILD; an isolated severely low DLCO (44%) with FVC%/DLCO% >1.6 is the classic pulmonary vascular signature of Group 1 SSc-PAH.'
    },
    pathophysiology: 'Microvascular endothelial injury, autoantibody-mediated vasculopathy, and obliterative intimal fibrosis selectively destroy the pulmonary capillary/arteriolar bed in limited cutaneous SSc, causing an isolated drop in DLCO well before spirometric lung volumes change.',
    clinicalReasoning: 'Limited cutaneous SSc + isolated low DLCO 44% (FVC/DLCO 2.1) + clear HRCT/V/Q + RHC mPAP 38 / PAWP 10 / PVR 6.8 = Group 1 SSc-PAH -> upfront dual oral ERA + PDE5i (NO steroids/cyclophosphamide, NO routine warfarin, NO CCB-for-PAH).',
    clinicalManagementImplications: 'Monitor closely for comorbid occult LV diastolic dysfunction (HFpEF) or PVOD-like venular involvement (present in a subset of SSc patients), and refer early for transplant evaluation if high-risk despite maximal triple/sotatercept therapy.',
    examinationPearl: 'SSc-PAH pearls: screen annually with DETECT (isolated low DLCO, FVC%/DLCO% >1.6); treat with upfront ERA + PDE5i; NO immunosuppression (unlike SLE-PAH; steroids risk scleroderma renal crisis!) and NO routine warfarin (GI bleeding).',
    commonExaminationTrap: 'Prescribing high-dose corticosteroids/cyclophosphamide (confusing SSc-PAH with SLE-PAH) or routine warfarin in SSc-PAH.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'qbank']
  })
];
