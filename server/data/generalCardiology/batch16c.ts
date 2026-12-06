/**
 * Phase 7A General Cardiology Question Bank — Batch 16C (GC-0776 to GC-0788)
 * Categories: Preventive cardiology and dyslipidaemia (3), Hypertension (2),
 * Pulmonary hypertension (1), Adult congenital heart disease (2),
 * Pericardial diseases and myocarditis (3), Aortic and peripheral vascular diseases (1),
 * Cardiovascular disease in pregnancy (1).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_16C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0776',
    batchId: 'phase-7a-batch-16',
    title: 'Severe hypertriglyceridaemia (≥10 mmol/L / ≥885 mg/dL) — acute pancreatitis prevention and chylomicronaemia management',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Severe hypertriglyceridaemia and pancreatitis prevention',
    learningObjective: 'Prioritize immediate pancreatitis prevention in severe hypertriglyceridaemia (TG >10 mmol/L / >885 mg/dL) with strict very-low-fat diet, alcohol cessation, secondary-cause reversal (uncontrolled diabetes), and fibrate plus prescription omega-3 fatty acids before addressing residual LDL-C.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '46-year-old man with poorly controlled type 2 diabetes (HbA1c 10.4%) and daily heavy alcohol intake presenting with fasting triglycerides 16.8 mmol/L (1,488 mg/dL).',
    medicalHistory: 'No prior ASCVD, eruptive xanthomas on extensor surfaces, no abdominal pain today; serum amylase and lipase normal.',
    clinicalExamination: 'BP 134/82 mmHg, BMI 31 kg/m², lipaemia retinalis on fundoscopy, yellow papular eruptive xanthomas on buttocks and elbows.',
    clinicalVignette:
      'A 46-year-old man with poorly controlled type 2 diabetes (HbA1c 10.4%) and heavy daily alcohol intake presents for routine review with eruptive xanthomas and lipaemia retinalis. He has no abdominal pain and normal serum lipase. Fasting lipid panel shows total cholesterol 9.8 mmol/L, triglycerides 16.8 mmol/L (1,488 mg/dL), HDL-C 0.65 mmol/L, and uncalculable LDL-C. What is the MOST appropriate immediate therapeutic priority?',
    investigations: [
      { label: 'Fasting Triglycerides', value: '16.8 mmol/L (1,488 mg/dL) with lipaemia retinalis and eruptive xanthomas', abnormal: true },
      { label: 'HbA1c / Lipase', value: 'HbA1c 10.4%; serum lipase normal', abnormal: true },
    ],
    options: [
      'Start bile-acid sequestrant (cholestyramine) monotherapy because it directly clears chylomicrons',
      'Start ezetimibe monotherapy and recheck lipids in 6 months without dietary modification',
      'Refer immediately for emergency therapeutic plasma exchange despite absence of acute pancreatitis',
      'Start rosuvastatin 40 mg alone and advise a standard Mediterranean high-olive-oil diet (40% fat calories)',
      'Prioritize acute pancreatitis prevention: strict very-low-fat diet (<10–15% calories from fat), complete alcohol abstinence, urgent glycaemic optimization, and fibrate (fenofibrate) plus high-dose prescription omega-3 fatty acids',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'When fasting triglycerides exceed 10 mmol/L (885 mg/dL; >500–1,000 mg/dL in ACC/AHA), chylomicronaemia creates an immediate, life-threatening risk of hypertriglyceridaemic acute pancreatitis. Immediate management targets TG reduction below 5.6 mmol/L (500 mg/dL) via: (1) strict very-low-fat diet (<10–15% total energy from fat, eliminating even healthy oils temporarily), (2) complete alcohol abstinence, (3) aggressive glycaemic control (insulin activates lipoprotein lipase), and (4) fenofibrate plus prescription omega-3 fatty acids (2–4 g/day). Statin therapy is then optimized once TG falls safely.',
    incorrectOptionExplanations: {
      '0': 'Bile-acid sequestrants (cholestyramine/colesevelam) RAISE triglycerides and are strictly CONTRAINDICATED when TG >5.6 mmol/L (>500 mg/dL)!',
      '1': 'Ezetimibe has minimal effect on chylomicronaemia and fails to protect against imminent pancreatitis.',
      '2': 'Plasmapheresis is reserved for severe hypertriglyceridaemia complicated by acute pancreatitis with organ dysfunction or pregnancy-associated refractory chylomicronaemia, not asymptomatic outpatient presentation.',
      '3': 'A 40%-fat diet (even olive oil) drives chylomicron production and can precipitate acute pancreatitis when LPL is saturated at TG >10 mmol/L.',
    },
    pathophysiology:
      'Above ~10 mmol/L, lipoprotein lipase (LPL) clearance saturates, causing massive chylomicron accumulation; pancreatic lipase hydrolyses chylomicrons inside pancreatic capillaries, releasing toxic free fatty acids that trigger ischaemia and necrotizing pancreatitis.',
    clinicalReasoning:
      'TG 16.8 mmol/L + eruptive xanthomas + HbA1c 10.4% -> Chylomicronaemia syndrome -> Pancreatitis risk trumps ASCVD risk immediately -> Very-low-fat diet + zero alcohol + glycaemic control + fenofibrate/omega-3.',
    clinicalManagementImplications:
      'Always screen for secondary drivers (uncontrolled diabetes, alcohol, oral oestrogens, glucocorticoids, isotretinoin, protease inhibitors, nephrotic syndrome, hypothyroidism); if familial chylomicronaemia syndrome (monogenic LPL deficiency) is suspected, fibrates have minimal efficacy and apoC-III antisense therapy (volanesorsen/olezarsen) may be needed.',
    examinationPearl:
      'TG ≥10 mmol/L (≥885 mg/dL): Prevent pancreatitis FIRST (very-low-fat diet <10–15%, zero alcohol, control diabetes, fenofibrate + omega-3). NEVER prescribe bile-acid sequestrants in hypertriglyceridaemia — they worsen TG!',
    commonExaminationTrap:
      'Prescribing a bile-acid sequestrant or recommending a high-fat Mediterranean diet when chylomicronaemia requires immediate fat restriction.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0777',
    batchId: 'phase-7a-batch-16',
    title: 'Bempedoic acid mechanism of action, CLEAR Outcomes cardiovascular benefit, and hyperuricaemia/gout warning',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Non-statin lipid-lowering therapies in statin intolerance',
    learningObjective: 'Recognize bempedoic acid as a liver-activated ATP-citrate lyase (ACL) inhibitor proven in CLEAR Outcomes to reduce MACE in statin-intolerant patients without skeletal muscle activation, while monitoring for hyperuricaemia, gout, and cholelithiasis.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '64-year-old woman with prior NSTEMI, documented complete statin intolerance (myalgia on three statins including low-dose intermittent rosuvastatin), and history of recurrent gout.',
    medicalHistory: 'Currently on ezetimibe 10 mg daily with LDL-C 2.9 mmol/L (112 mg/dL); serum urate 460 µmol/L (7.7 mg/dL) with two gout flares in the past year.',
    clinicalExamination: 'BP 126/74 mmHg, HR 66 bpm, no active synovitis today.',
    clinicalVignette:
      'A 64-year-old woman with prior NSTEMI has complete statin intolerance across three different statins (including once-weekly rosuvastatin). On ezetimibe 10 mg daily her LDL-C remains 2.9 mmol/L (112 mg/dL). She also has a history of recurrent gout with baseline serum urate 460 µmol/L (7.7 mg/dL). Bempedoic acid 180 mg daily is discussed based on CLEAR Outcomes. Which statement accurately describes bempedoic acid pharmacology, efficacy, and safety in this patient?',
    investigations: [
      { label: 'Lipids on Ezetimibe', value: 'LDL-C 2.9 mmol/L (112 mg/dL); target <1.4 mmol/L (<55 mg/dL)', abnormal: true },
      { label: 'Serum Urate', value: '460 µmol/L (7.7 mg/dL) with recurrent gout flares', abnormal: true },
    ],
    options: [
      'It is a prodrug activated exclusively in the liver (not skeletal muscle) to inhibit ATP-citrate lyase upstream of HMG-CoA reductase, reduced 4-point MACE by 13% in statin-intolerant patients in CLEAR Outcomes, and inhibits renal OAT2 causing hyperuricaemia and increased gout risk requiring careful urate monitoring or preference for a PCSK9 inhibitor',
      'It directly inhibits intestinal NPC1L1 cholesterol absorption and causes severe myositis at the same rate as high-intensity simvastatin',
      'It lowers LDL-C by 65% as monotherapy and lowers serum uric acid levels, making it first-line for gout prophylaxis',
      'It is an oral CETP inhibitor that failed to reduce cardiovascular events in CLEAR Outcomes',
      'It can be safely co-administered with simvastatin 40 mg daily without any drug-drug interaction or myopathy risk',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Bempedoic acid is an oral prodrug converted to its active CoA thioester by very-long-chain acyl-CoA synthetase-1 (ACSVL1), an enzyme expressed in hepatocytes but ABSENT in skeletal muscle — explaining its low myalgia rate. Active bempedoyl-CoA inhibits ATP-citrate lyase (ACL) upstream of HMG-CoA reductase, lowering LDL-C by ~17–25% (~38% combined with ezetimibe). In CLEAR Outcomes (13,970 statin-intolerant patients), bempedoic acid significantly reduced 4-point MACE by 13% (HR 0.87, p=0.004). However, its glucuronide metabolite inhibits renal OAT2, raising serum urate and increasing gout (3.1% vs 2.1%) and cholelithiasis — important in this patient with active gout, where a PCSK9 monoclonal antibody or inclisiran avoids gout exacerbation and achieves far greater LDL-C lowering to <1.4 mmol/L.',
    incorrectOptionExplanations: {
      '1': 'NPC1L1 is the target of ezetimibe; bempedoic acid targets hepatic ATP-citrate lyase and avoids skeletal muscle activation.',
      '2': 'Bempedoic acid lowers LDL-C by ~21% (not 65%) and RAISES (not lowers) serum uric acid via OAT2 inhibition.',
      '3': 'CLEAR Outcomes was a positive trial (13% MACE reduction) for an ACL inhibitor, not a CETP inhibitor.',
      '4': 'Bempedoic acid inhibits OATP1B1/1B3 and increases simvastatin/pravastatin exposure — co-administration with simvastatin >20 mg or pravastatin >40 mg is contraindicated due to myopathy risk!',
    },
    pathophysiology:
      'Hepatic ACSVL1 selectivity spares skeletal muscle from cholesterol-synthesis inhibition; hepatic ACL blockade depletes intracellular cholesterol, upregulating LDL receptors via SREBP-2.',
    clinicalReasoning:
      'Statin-intolerant NSTEMI + recurrent gout -> Know CLEAR Outcomes (ACL inhibitor, liver-only ACSVL1 activation, 13% MACE reduction) + renal OAT2 urate elevation/gout risk + simvastatin >20 mg contraindication.',
    clinicalManagementImplications:
      'In the 2025 ESC/EAS Focused Update on Dyslipidaemias, bempedoic acid carries a Class I, Level B recommendation in statin-intolerant patients unable to reach LDL-C goals; however, in recurrent gout or when >50% further LDL-C reduction is needed (2.9 -> <1.4 mmol/L), PCSK9i is typically superior.',
    examinationPearl:
      'Bempedoic acid = Liver-only prodrug (ACSVL1) -> inhibits ATP-citrate lyase -> CLEAR Outcomes (-13% MACE in statin-intolerant). Key adverse effects: hyperuricaemia/gout (OAT2), cholelithiasis, tendon rupture; NEVER combine with simvastatin >20 mg or pravastatin >40 mg.',
    commonExaminationTrap:
      'Forgetting the OAT2-mediated hyperuricaemia/gout risk or assuming bempedoic acid alone achieves the 50–60% LDL-C drop of PCSK9 inhibitors.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-2022-nonstatin-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0778',
    batchId: 'phase-7a-batch-16',
    title: 'Lipoprotein(a) [Lp(a)] threshold, universal once-in-a-lifetime measurement, and LDL-C correction pitfalls',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Lipoprotein(a) risk assessment and management',
    learningObjective: 'Apply ESC/EAS recommendations to measure Lp(a) at least once in every adult lifetime, recognize Lp(a) >105–125 nmol/L (>50 mg/dL) as a causal risk-enhancing factor for ASCVD and calcific aortic stenosis, and know why standard statins do not lower Lp(a).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '49-year-old asymptomatic man with a strong family history of premature MI (father age 48) and calcific aortic stenosis (older brother age 56), fasting LDL-C 2.7 mmol/L (104 mg/dL), and Lp(a) 265 nmol/L (~115 mg/dL).',
    medicalHistory: 'Non-smoker, BP 122/76 mmHg, HbA1c 5.3%, SCORE2 10-year risk 3.5% before considering Lp(a).',
    clinicalExamination: 'Normal cardiovascular examination; no xanthomas.',
    clinicalVignette:
      'A 49-year-old asymptomatic non-smoking man with a strong family history of premature myocardial infarction and premature calcific aortic stenosis undergoes preventive lipid screening. His calculated SCORE2 10-year CVD risk is 3.5%, LDL-C is 2.7 mmol/L (104 mg/dL), and his first-ever lipoprotein(a) [Lp(a)] concentration is markedly elevated at 265 nmol/L (~115 mg/dL). Under ESC/EAS dyslipidaemia guidelines, which statement is MOST accurate regarding his risk and current guideline-directed management?',
    investigations: [
      { label: 'Lipoprotein(a)', value: '265 nmol/L (~115 mg/dL; >105–125 nmol/L high-risk threshold)', abnormal: true },
      { label: 'Lipid Panel', value: 'LDL-C 2.7 mmol/L (104 mg/dL), HDL-C 1.4 mmol/L, TG 1.1 mmol/L', abnormal: false },
    ],
    options: [
      'Lp(a) is purely a benign inflammatory biomarker with no causal role in atherosclerosis or aortic valve calcification',
      'High-intensity statin therapy lowers plasma Lp(a) by 45–55% via hepatic LDL-receptor upregulation',
      'Lp(a) should be measured every 3 months because dietary saturated fat intake causes 60% fluctuations in plasma concentration',
      'Elevated Lp(a) (>105 nmol/L / >50 mg/dL) is an independent, genetically determined causal risk factor for both ASCVD and calcific aortic valve stenosis that warrants risk upward reclassification and intensive global risk-factor/LDL-C lowering (plus cascade testing in relatives), while noting that statins do NOT lower Lp(a) and may mildly raise it',
      'Oral niacin 2 g/day is Class I recommended to lower Lp(a) and reduce cardiovascular mortality',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Lp(a) is an LDL-like particle covalently bound to apolipoprotein(a) via a disulphide bridge; ~80–90% of its plasma level is genetically determined by the LPA gene (KIV-2 kringle repeats), so ESC/EAS recommends measuring Lp(a) AT LEAST ONCE IN EVERY ADULT LIFETIME (preferably in molar units, nmol/L). Levels >105–125 nmol/L (>50 mg/dL) causally increase risk of ASCVD (via oxidized phospholipids, pro-atherogenic and pro-thrombotic effects) AND calcific aortic valve stenosis; extremely high levels (>430 nmol/L / >180 mg/dL) confer lifetime ASCVD risk equivalent to heterozygous FH. Because statins do NOT lower Lp(a) (and may raise it by ~10–20%), current management intensifies overall risk-factor control and aggressive LDL-C lowering (while Lp(a)-targeted RNA therapies such as pelacarsen/olpasiran/lepodisiran remain in Phase 3 outcome trials).',
    incorrectOptionExplanations: {
      '0': 'Mendelian randomization and GWAS prove Lp(a) is strongly CAUSAL for both ASCVD and calcific aortic valve stenosis.',
      '1': 'Statins do NOT lower Lp(a) — they often increase Lp(a) slightly (~10–20%) — though statins remain essential to lower net apoB/LDL-C burden.',
      '2': 'Plasma Lp(a) is 80–90% genetically fixed and minimally affected by diet or lifestyle; once-in-a-lifetime measurement suffices in most adults.',
      '4': 'Although niacin lowers Lp(a) by ~20–25%, AIM-HIGH and HPS2-THRIVE proved zero cardiovascular benefit and significant harm (infections, bleeding, diabetes) — Class III.',
    },
    pathophysiology:
      'Apolipoprotein(a) carries pro-inflammatory oxidized phospholipids (OxPL) into the arterial intima and aortic valve leaflets, accelerating osteogenic valvular calcification and atherothrombosis while mimicking plasminogen to impair fibrinolysis.',
    clinicalReasoning:
      'Premature MI + calcific AS family history + Lp(a) 265 nmol/L -> Causal genetic risk enhancer -> Reclassify risk upward, treat LDL-C/BP aggressively, cascade-screen relatives, know statins do not reduce Lp(a).',
    clinicalManagementImplications:
      'Standard Friedewald/Martin-Hopkins LDL-C assays include cholesterol carried inside Lp(a) (~30% of Lp(a) mass), which can make apparent LDL-C response to statins look blunted when Lp(a) is very high ("statin resistance" mimic).',
    examinationPearl:
      'Measure Lp(a) ONCE in every adult lifetime (ESC/EAS). High Lp(a) (>105–125 nmol/L / >50 mg/dL) causally drives BOTH ASCVD and calcific aortic stenosis; statins do NOT lower Lp(a), PCSK9i lower it modestly (~20–25%), and niacin is Class III.',
    commonExaminationTrap:
      'Assuming statins lower Lp(a) by 50% or recommending niacin to treat elevated Lp(a).',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-cvd-prevention', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0779',
    batchId: 'phase-7a-batch-16',
    title: '2024 ESC Hypertension Guidelines — new "Elevated BP" category (120–139 / 70–89 mmHg) and target SBP 120–129 mmHg',
    category: 'Hypertension',
    subcategory: 'Blood pressure classification and treatment targets',
    learningObjective: 'Apply the 2024 ESC Hypertension Guidelines classification (Non-elevated <120/70, Elevated BP 120–139/70–89, Hypertension ≥140/90 mmHg) and the universal treated systolic BP target of 120–129 mmHg (as low as reasonably achievable if not tolerated).',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '58-year-old man with established coronary artery disease and confirmed office BP 134/82 mmHg (confirmed by home BP averaging 132/80 mmHg) on lifestyle measures alone.',
    medicalHistory: 'Prior PCI to RCA 2 years ago; currently taking aspirin, atorvastatin, and bisoprolol 2.5 mg; eGFR 84 mL/min/1.73 m²; no orthostatic hypotension.',
    clinicalExamination: 'BP 134/82 mmHg seated (mean of 3 standardized readings), standing BP 132/80 mmHg, HR 64 bpm.',
    clinicalVignette:
      'A 58-year-old man with established coronary artery disease (prior RCA PCI) has standardized office BP 134/82 mmHg confirmed by 7-day home BP monitoring averaging 132/80 mmHg after 3 months of lifestyle modification. He is not frail and has no orthostatic hypotension. Under the 2024 ESC Guidelines for the Management of Elevated Blood Pressure and Hypertension, how is his BP classified and what is the recommended management and systolic BP target?',
    investigations: [
      { label: 'Office & Home BP', value: 'Office 134/82 mmHg; 7-day Home BP 132/80 mmHg', abnormal: true },
      { label: 'Cardiovascular Risk', value: 'Established ASCVD (very high CVD risk)', abnormal: true },
    ],
    options: [
      'Normal blood pressure — no antihypertensive therapy needed unless office BP exceeds 140/90 mmHg',
      'Stage 2 Hypertension — initiate triple therapy immediately to target SBP <110 mmHg',
      'Grade 1 Hypertension — target SBP 130–139 mmHg because lowering below 130 mmHg increases coronary events',
      'Elevated BP — defer pharmacotherapy indefinitely because antihypertensives are Class III below 140/90 mmHg in ESC guidelines',
      'Elevated Blood Pressure (120–139 / 70–89 mmHg) WITH established CVD and BP ≥130/80 mmHg — initiate BP-lowering drug therapy (after 3 months lifestyle) targeting a treated systolic BP of 120–129 mmHg (Class I, Level A)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The 2024 ESC Hypertension Guidelines introduced a simplified three-tier classification: (1) Non-elevated BP (<120/70 mmHg), (2) Elevated BP (120–139 / 70–89 mmHg), and (3) Hypertension (≥140/90 mmHg). In patients with Elevated BP who have established CVD (or SCORE2 ≥10%, diabetes, moderate-to-severe CKD, or FH) AND confirmed BP ≥130/80 mmHg after 3 months of lifestyle intervention, BP-lowering pharmacotherapy IS Class I, Level A recommended. Furthermore, the 2024 ESC guidelines harmonized the treated target across most adults (including CAD, diabetes, CKD) to SBP 120–129 mmHg (provided well tolerated; otherwise apply the ALARA principle — "as low as reasonably achievable").',
    incorrectOptionExplanations: {
      '0': 'In the 2024 ESC guidelines, BP 134/82 mmHg is "Elevated BP" (not normal), and with established CVD + BP ≥130/80 mmHg, drug therapy is Class I indicated.',
      '1': '134/82 mmHg is not ≥140/90 mmHg, and targeting <110 mmHg is not recommended (risk of hypoperfusion/syncope).',
      '2': 'Hypertension starts at ≥140/90 mmHg in ESC 2024, and SPRINT/STEP/BPLTTC refuted the old fear of treating to 120–129 mmHg in CAD.',
      '3': 'ESC 2024 explicitly recommends pharmacotherapy in high-risk Elevated BP (≥130/80 mmHg) after lifestyle measures.',
    },
    pathophysiology:
      'Cardiovascular event risk increases log-linearly above 115/75 mmHg; in patients with established coronary atherosclerosis, absolute risk reduction from lowering SBP into the 120–129 mmHg zone is substantial.',
    clinicalReasoning:
      'Office 134/82 + Home 132/80 + prior PCI -> 2024 ESC "Elevated BP" with established CVD and BP ≥130/80 mmHg -> Start drug therapy -> Target SBP 120–129 mmHg!',
    clinicalManagementImplications:
      'For older frail patients (≥85 years), symptomatic orthostatic hypotension, or limited life expectancy, relax to ALARA rather than forcing SBP into 120–129 mmHg.',
    examinationPearl:
      '2024 ESC BP Categories: Non-elevated <120/70 | Elevated BP 120–139/70–89 | Hypertension ≥140/90. Treat Elevated BP ≥130/80 if high CVD risk (CVD, CKD, DM, SCORE2 ≥10%). Universal treated target: SBP 120–129 mmHg (Class I, Level A)!',
    commonExaminationTrap:
      'Using the outdated 2018 ESC "Optimal/Normal/High-Normal" categories or leaving treated SBP at 130–139 mmHg in a fit CAD patient.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0780',
    batchId: 'phase-7a-batch-16',
    title: 'Primary aldosteronism screening (ARR), medication interference, and adrenal venous sampling (AVS) before adrenalectomy',
    category: 'Hypertension',
    subcategory: 'Secondary hypertension — primary aldosteronism',
    learningObjective: 'Screen patients with resistant hypertension or spontaneous/diuretic-induced hypokalaemia for primary aldosteronism using the aldosterone-to-renin ratio (ARR), recognize non-interfering antihypertensives (verapamil, hydralazine, doxazosin), and require adrenal venous sampling (AVS) in patients >35 years before unilateral adrenalectomy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '54-year-old man with resistant hypertension (BP 162/98 mmHg on amlodipine, losartan, chlorthalidone), mild hypokalaemia (K+ 3.2 mmol/L), and confirmed primary aldosteronism with a 1.1 cm left adrenal nodule on CT.',
    medicalHistory: 'Positive saline-infusion confirmatory test (post-saline aldosterone 360 pmol/L); surgical candidate wishing for curative unilateral adrenalectomy.',
    clinicalExamination: 'BP 158/94 mmHg, HR 72 bpm, no cushingoid stigmata.',
    clinicalVignette:
      'A 54-year-old man with resistant hypertension and mild hypokalaemia (K+ 3.2 mmol/L) has biochemically confirmed primary aldosteronism (markedly elevated aldosterone-to-renin ratio and failure to suppress aldosterone during saline infusion testing). Dedicated adrenal CT shows a 1.1 cm lipid-rich left adrenal adenoma and a normal-appearing right adrenal gland. He is fit and wishes to pursue surgical cure if appropriate. What is the MOST appropriate next step BEFORE proceeding to unilateral adrenalectomy?',
    investigations: [
      { label: 'Confirmatory Test', value: 'Failed aldosterone suppression on IV saline loading (confirmed primary aldosteronism)', abnormal: true },
      { label: 'Adrenal CT', value: '1.1 cm left adrenal nodule; normal right adrenal gland (patient age 54 years)', abnormal: true },
    ],
    options: [
      'Proceed directly to laparoscopic left adrenalectomy based on the 1.1 cm CT nodule alone',
      'Perform percutaneous CT-guided biopsy of the 1.1 cm left adrenal nodule',
      'Perform bilateral adrenal venous sampling (AVS) to confirm true unilateral aldosterone lateralization because adrenal CT misclassifies laterality in ~30–40% of patients aged >35 years due to non-functioning incidentalomas',
      'Start lifelong spironolactone and declare surgery contraindicated because CT shows only a 1.1 cm lesion',
      'Repeat plasma renin activity after starting high-dose spironolactone to confirm lateralization',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In patients aged >35 years with biochemically confirmed primary aldosteronism who desire surgical cure, bilateral ADRENAL VENOUS SAMPLING (AVS) is mandatory before unilateral adrenalectomy. Non-functioning adrenal incidentalomas become increasingly common after age 35, and adrenal CT/MRI discordantly misclassifies unilateral vs bilateral disease in ~30–40% of cases — risking removal of a non-functioning adenoma while the contralateral microadenoma or bilateral adrenal hyperplasia continues secreting aldosterone. Only young patients (<35 years) with florid primary aldosteronism (spontaneous hypokalaemia, marked aldosterone excess) and a clear solitary unilateral adenoma (>1 cm) with normal contralateral gland may bypass AVS.',
    incorrectOptionExplanations: {
      '0': 'At age 54, relying on CT alone risks unnecessary surgery in ~35% of patients because a 1.1 cm nodule may be a non-functioning incidentaloma with bilateral hyperplasia or contralateral microadenoma.',
      '1': 'Adrenal biopsy cannot distinguish an aldosterone-producing adenoma from a non-functioning cortical adenoma and carries bleeding/phaeochromocytoma crisis risks.',
      '3': 'A 1.1 cm unilateral aldosterone-producing adenoma is an ideal surgical target once AVS confirms lateralization.',
      '4': 'Spironolactone raises renin and confounds biochemical testing; it never determines surgical lateralization.',
    },
    pathophysiology:
      'Autonomous zona glomerulosa aldosterone secretion activates mineralocorticoid receptors in renal collecting ducts, causing Na+/water retention, renin suppression, K+/H+ wasting, and direct myocardial/vascular fibrosis independent of BP.',
    clinicalReasoning:
      'Age 54 + confirmed primary aldosteronism + 1.1 cm left adrenal nodule + wants surgery -> Age >35 -> Mandatory bilateral AVS before adrenalectomy!',
    clinicalManagementImplications:
      'If AVS shows bilateral aldosterone hypersecretion (or patient declines surgery), treat medically with a mineralocorticoid receptor antagonist (spironolactone or eplerenone), targeting normalization of potassium and BP.',
    examinationPearl:
      'Primary Aldosteronism Subtyping: Age >35 wanting surgery -> ALWAYS perform Adrenal Venous Sampling (AVS) before adrenalectomy (CT misclassifies ~35% due to incidentalomas!). Only bypass AVS if age <35 + florid PA + clear unilateral adenoma + normal contralateral gland.',
    commonExaminationTrap:
      'Sending a 54-year-old directly to left adrenalectomy on CT findings alone without AVS confirmation.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0781',
    batchId: 'phase-7a-batch-16',
    title: 'Chronic thromboembolic pulmonary hypertension (CTEPH) — V/Q scan as gold-standard screening test and pulmonary endarterectomy (PEA)',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 4 pulmonary hypertension (CTEPH)',
    learningObjective: 'Identify ventilation/perfusion (V/Q) scintigraphy as the mandatory screening test of choice to exclude CTEPH in all patients with unexplained pulmonary hypertension (superior sensitivity to CTPA), and recognize surgical pulmonary endarterectomy (PEA) as the potentially curative first-line therapy for operable disease.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '61-year-old woman with 9 months of progressive exertional dyspnoea (WHO FC III), unprovoked DVT 3 years ago (stopped anticoagulation after 6 months), and pre-capillary PH on RHC (mPAP 46 mmHg, PAWP 9 mmHg, PVR 7.8 WU).',
    medicalHistory: 'Routine CT pulmonary angiogram at her local hospital was reported as "no acute pulmonary embolism".',
    clinicalExamination: 'Loud P2, JVP elevated 5 cm with prominent a-wave, mild ankle oedema, SpO2 94% on room air.',
    clinicalVignette:
      'A 61-year-old woman with a prior unprovoked DVT 3 years ago presents with progressive exertional dyspnoea (WHO FC III). Right heart catheterisation confirms severe pre-capillary pulmonary hypertension (mPAP 46 mmHg, PAWP 9 mmHg, PVR 7.8 WU). A standard CT pulmonary angiogram (CTPA) performed locally was reported as "negative for acute pulmonary embolism." Before labelling her as idiopathic PAH and starting vasodilators, what is the SINGLE MOST IMPORTANT diagnostic test to exclude CTEPH (Group 4 PH)?',
    investigations: [
      { label: 'Right Heart Catheterisation', value: 'mPAP 46 mmHg, PAWP 9 mmHg, PVR 7.8 WU (pre-capillary PH)', abnormal: true },
      { label: 'Local CTPA', value: 'Reported negative for acute pulmonary embolism', abnormal: false },
    ],
    options: [
      'Serum D-dimer assay to exclude chronic organized pulmonary thromboemboli',
      'Planar or SPECT ventilation/perfusion (V/Q) lung scan (Class I, Level C) — because V/Q scintigraphy has ~96–97% sensitivity and ~99% negative predictive value for CTEPH, whereas routine CTPA frequently misses distal chronic webs/bands',
      'Empirical initiation of bosentan plus sildenafil without further vascular imaging because local CTPA was negative',
      'Transoesophageal echocardiography to visualize distal segmental pulmonary arterial webs',
      'Routine bilateral lower-limb venography as a substitute for pulmonary perfusion imaging',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines, a VENTILATION/PERFUSION (V/Q) LUNG SCAN is mandatory (Class I, Level C) in ALL patients with unexplained pre-capillary pulmonary hypertension to screen for CTEPH (Group 4 PH). Even when standard CTPA is read as "negative for acute PE", chronic fibrotic webs, slits, and subsegmental occlusions are frequently missed by non-expert CTPA interpretation (sensitivity as low as ~50–70% in routine practice), whereas V/Q scanning has 96–97% sensitivity and virtually rules out CTEPH when normal! If mismatched segmental perfusion defects are present, refer to an expert CTEPH multidisciplinary team for lifelong anticoagulation, digital subtraction pulmonary angiography, and assessment for potentially curative PULMONARY ENDARTERECTOMY (PEA), balloon pulmonary angioplasty (BPA), or riociguat.',
    incorrectOptionExplanations: {
      '0': 'D-dimer is frequently normal in chronic organized fibrotic thromboembolic disease (CTEPH) and cannot exclude Group 4 PH.',
      '2': 'Misdiagnosing operable CTEPH as IPAH deprives the patient of potentially curative surgical pulmonary endarterectomy (PEA).',
      '3': 'TOE cannot visualize segmental or subsegmental pulmonary arteries.',
      '4': 'Up to 25–30% of CTEPH patients have no history of VTE and normal leg veins; lower-limb imaging never excludes CTEPH.',
    },
    pathophysiology:
      'Incomplete fibrinolysis of thromboemboli leads to fibrotic luminal webs/occlusions in elastic pulmonary arteries and secondary distal microvasculopathy in unobstructed territories due to shear stress from redirected flow.',
    clinicalReasoning:
      'Pre-capillary PH + negative local CTPA -> NEVER exclude CTEPH without a V/Q scan (Class I)! Mismatched perfusion defects -> Expert CTEPH team -> Lifelong anticoagulation + PEA (first-line curative if operable) / BPA / riociguat.',
    clinicalManagementImplications:
      'All CTEPH patients require lifelong therapeutic anticoagulation (VKAs traditionally preferred, especially mandatory if antiphospholipid syndrome is present — DOACs are contraindicated in triple-positive APS!).',
    examinationPearl:
      'Screening test of choice for CTEPH = V/Q lung scan (Class I, Level C — sensitivity ~97%; NEVER rely on a normal routine CTPA to rule out CTEPH!). First-line treatment for operable CTEPH = surgical Pulmonary Endarterectomy (PEA); inoperable/persistent = BPA + riociguat.',
    commonExaminationTrap:
      'Accepting a locally read "negative CTPA" as ruling out CTEPH and diagnosing idiopathic PAH prematurely.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0782',
    batchId: 'phase-7a-batch-16',
    title: 'Secundum ASD closure criteria vs Eisenmenger / severe PAH contraindication (PVR ≥5 WU)',
    category: 'Adult congenital heart disease',
    subcategory: 'Atrial septal defect closure and pulmonary vascular resistance thresholds',
    learningObjective: 'Apply 2020 ESC ACHD Guidelines for ASD closure: Class I when RV volume overload is present and PVR <3 WU; Class IIb/fenestrated consideration only in PVR 3–5 WU with persistent left-to-right shunt; Class III HARM (strictly contraindicated) when PVR ≥5 WU despite targeted PAH therapy or in Eisenmenger physiology.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '39-year-old woman with a large 28 mm secundum ASD, resting SpO2 87%, digital clubbing, bidirectional predominantly right-to-left shunting, and RHC showing PVR 9.4 WU (unchanged after PAH therapy trial).',
    medicalHistory: 'Progressive cyanosis and exertional dyspnoea over 6 years; secondary erythrocytosis (Hb 186 g/L).',
    clinicalExamination: 'Central cyanosis, finger clubbing, loud palpable P2, SpO2 87% at rest dropping to 76% on 6-minute walk.',
    clinicalVignette:
      'A 39-year-old woman with a previously unrepaired 28 mm secundum atrial septal defect presents with central cyanosis (resting SpO2 87%, falling to 76% on exertion), digital clubbing, and haemoglobin 186 g/L. Echocardiography shows a severely dilated hypertrophied RV with predominantly right-to-left atrial shunting. Right heart catheterisation shows mPAP 62 mmHg, PAWP 10 mmHg, Qp:Qs 0.85, and PVR 9.4 WU (remaining 8.2 WU after targeted PAH vasodilator therapy). What is the recommendation regarding transcatheter or surgical ASD closure?',
    investigations: [
      { label: 'RHC Haemodynamics', value: 'mPAP 62 mmHg, PAWP 10 mmHg, PVR 9.4 WU (8.2 WU post-therapy), Qp:Qs 0.85', abnormal: true },
      { label: 'Oximetry / Echo', value: 'Resting SpO2 87%, exercise SpO2 76%; bidirectional predominantly right-to-left shunt', abnormal: true },
    ],
    options: [
      'Urgent percutaneous Amplatzer ASD closure to normalize oxygen saturation immediately',
      'Surgical patch closure of the ASD with concomitant tricuspid annuloplasty',
      'Routine therapeutic phlebotomy every 4 weeks to lower haemoglobin below 140 g/L before ASD closure',
      'Initiate high-dose beta-blocker and close the defect once heart rate is <60 bpm',
      'ASD closure is STRICTLY CONTRAINDICATED (Class III, Level C) — she has Eisenmenger physiology with PVR ≥5 WU; closing the "pop-off" defect precipitates fatal right ventricular failure and low cardiac output; manage medically with targeted PAH therapy (endothelin receptor antagonist/PDE5i) and specialized ACHD care',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Under the 2020 ESC ACHD Guidelines, ASD closure is STRICTLY CONTRAINDICATED (Class III, Level C) in patients with Eisenmenger physiology, exercise-induced desaturation from right-to-left shunting, OR PVR ≥5 WU that does not fall below 5 WU with targeted PAH therapy! In severe irreversible pulmonary vascular disease, the ASD acts as a vital right-to-left "pop-off valve" preserving LV preload and systemic cardiac output at the expense of cyanosis; sealing it causes acute catastrophic RV failure and death (converting Eisenmenger syndrome into a worse-prognosis idiopathic-PAH-like phenotype). Note also that routine phlebotomy is harmful in compensated secondary erythrocytosis (causes iron deficiency, microcytosis, hyperviscosity, and stroke!).',
    incorrectOptionExplanations: {
      '0': 'Percutaneous closure in Eisenmenger physiology / PVR ≥5 WU is Class III HARM — causes acute fatal RV decompensation.',
      '1': 'Surgical closure carries even higher perioperative mortality and is equally Class III contraindicated.',
      '2': 'Routine phlebotomy is strictly contraindicated in compensated cyanotic ACHD (causes iron-deficient microcytosis, which worsens viscosity and stroke risk); phlebotomy is reserved only for severe hyperviscosity symptoms with Hct >65% after excluding dehydration and iron deficiency.',
      '3': 'Beta-blockers do not reverse fixed pulmonary arteriopathy (PVR 9.4 WU) and cannot render Eisenmenger syndrome operable.',
    },
    pathophysiology:
      'Long-standing severe pulmonary vascular remodelling raises PVR above systemic vascular resistance, reversing shunt direction; the atrial communication sustains LV filling and systemic perfusion during RV pressure overload.',
    clinicalReasoning:
      'Secundum ASD + resting/exercise cyanosis + PVR 9.4 WU (≥5 WU) + Qp:Qs <1.0 -> Eisenmenger syndrome -> Closure = Class III HARM! Treat with PAH-targeted therapy (ERA such as bosentan/macitentan ± PDE5i) at specialist ACHD centre.',
    clinicalManagementImplications:
      '2020 ESC ACHD ASD PVR cut-offs: PVR <3 WU (+ RV volume overload) -> Class I closure; PVR 3–5 WU (+ significant L-to-R shunt Qp:Qs >1.5) -> Class IIa; PVR ≥5 WU -> Class III (unless PAH therapy lowers PVR <5 WU with persistent Qp:Qs >1.5, where fenestrated closure may be considered Class IIb).',
    examinationPearl:
      'ASD Closure PVR Rules (ESC 2020 ACHD): PVR <3 WU = Class I | PVR 3–5 WU (Qp:Qs >1.5) = Class IIa | PVR ≥5 WU or Eisenmenger = CLASS III CONTRAINDICATED! Also: NEVER perform routine phlebotomy in cyanotic ACHD!',
    commonExaminationTrap:
      'Closing an ASD to "fix cyanosis" in Eisenmenger syndrome, or ordering routine phlebotomy for a compensatory Hb of 186 g/L.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0783',
    batchId: 'phase-7a-batch-16',
    title: 'Repaired Tetralogy of Fallot (rTOF) — CMR thresholds for pulmonary valve replacement (PVR) in asymptomatic severe PR',
    category: 'Adult congenital heart disease',
    subcategory: 'Repaired Tetralogy of Fallot and pulmonary valve replacement timing',
    learningObjective: 'Apply 2020 ESC ACHD Guidelines CMR volumetric thresholds for pulmonary valve replacement in asymptomatic adults with repaired Tetralogy of Fallot and severe pulmonary regurgitation (RVEDVi ≥160 mL/m² or RVESVi ≥80 mL/m², progressive RV systolic dysfunction, or progressive TR).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '31-year-old asymptomatic man who underwent transannular patch repair of Tetralogy of Fallot at age 14 months, presenting for surveillance CMR.',
    medicalHistory: 'Plays recreational football without symptoms; ECG shows RBBB with QRS duration 162 ms; no sustained arrhythmias on Holter.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm, soft early diastolic decrescendo murmur at left upper sternal border, clear lungs.',
    clinicalVignette:
      'A 31-year-old asymptomatic man who underwent transannular patch repair of Tetralogy of Fallot in infancy returns for routine cardiac MRI surveillance. He has free pulmonary regurgitation (regurgitant fraction 48%), progressive RV dilation with RVEDVi 168 mL/m² (up from 148 mL/m² two years ago), RVESVi 86 mL/m², RVEF 46%, LVEF 58%, and moderate tricuspid regurgitation. ECG shows RBBB with QRS 162 ms. Under the 2020 ESC ACHD Guidelines, what is the MOST appropriate management recommendation?',
    investigations: [
      { label: 'Surveillance Cardiac MRI', value: 'PR fraction 48%, RVEDVi 168 mL/m², RVESVi 86 mL/m², RVEF 46%, moderate TR', abnormal: true },
      { label: '12-Lead ECG', value: 'Sinus rhythm, RBBB, QRS duration 162 ms', abnormal: true },
    ],
    options: [
      'Refer for pulmonary valve replacement (PVR — Class IIa, Level C in 2020 ESC ACHD Guidelines) because asymptomatic severe PR meets CMR volumetric thresholds (RVEDVi ≥160 mL/m² and RVESVi ≥80 mL/m²) to enable reverse RV remodelling before irreversible RV dysfunction occurs',
      'Defer intervention until he develops NYHA class III right heart failure or sustained ventricular tachycardia',
      'Implant a primary-prevention ICD immediately without pulmonary valve replacement because QRS is >150 ms',
      'Start lifelong sildenafil to reduce pulmonary regurgitation fraction',
      'Perform urgent balloon pulmonary valvuloplasty to relieve RV volume overload',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In repaired Tetralogy of Fallot (rTOF), pulmonary valve replacement (PVR) is Class I, Level C in SYMPTOMATIC severe PR (and/or at least moderate RVOTO). In ASYMPTOMATIC patients with severe PR and/or RVOTO, the 2020 ESC ACHD Guidelines recommend considering PVR (Class IIa, Level C) when ANY of the following criteria are met to preserve the window for full RV reverse remodelling:\n- Progressive RV dilatation to RVEDVi ≥160 mL/m² OR RVESVi ≥80 mL/m² (both exceeded here: 168 and 86 mL/m²!)\n- Progressive RV systolic dysfunction\n- Progressive tricuspid regurgitation (at least moderate)\n- Objective decrease in exercise capacity\n- RVOTO with RVSP >80 mmHg.\nWaiting until severe symptoms or RVEDVi >170–180 mL/m² risks permanent failure of RV volume normalization.',
    incorrectOptionExplanations: {
      '1': 'Waiting for overt right heart failure or sustained VT misses the reversible RV remodelling window and worsens long-term survival.',
      '2': 'QRS ≥180 ms (not 150 ms) is the classical electrophysiologic risk marker in rTOF, and treating the underlying haemodynamic lesion (PVR) is indicated first; isolated QRS 162 ms without inducible VT/scar/LV dysfunction is not a Class I ICD indication.',
      '3': 'Sildenafil does not treat structural transannular-patch pulmonary valve incompetence.',
      '4': 'Balloon valvuloplasty treats stenosis, not free regurgitation, and would worsen PR.',
    },
    pathophysiology:
      'Decades of free diastolic pulmonary regurgitation after transannular patch repair cause progressive RV eccentric dilatation, tricuspid annular dilation, ventricular-ventricular interaction impairing LV filling, and mechanoelectrical scar substrate for VT.',
    clinicalReasoning:
      'Asymptomatic rTOF + severe PR (48%) + CMR RVEDVi 168 (≥160) & RVESVi 86 (≥80) + moderate TR -> Meets 2020 ESC ACHD Class IIa PVR thresholds -> Refer for PVR (transcatheter if suitable RVOT anatomy, else surgical)!',
    clinicalManagementImplications:
      'Also perform pre-PVR arrhythmia risk assessment (Holter, CMR LGE, and programmed ventricular stimulation if high-risk features present) so surgical cryoablation of VT isthmuses can be performed concomitantly if surgical PVR is chosen.',
    examinationPearl:
      'Repaired TOF — ESC 2020 PVR CMR Thresholds (Asymptomatic Severe PR, Class IIa): RVEDVi ≥160 mL/m² OR RVESVi ≥80 mL/m² (or progressive RV dysfunction / ≥moderate TR / falling exercise capacity / RVSP >80 mmHg). Symptomatic severe PR = Class I!',
    commonExaminationTrap:
      'Deferring PVR until symptoms appear despite crossing RVEDVi ≥160 mL/m² and RVESVi ≥80 mL/m², or confusing QRS ≥180 ms with 150 ms.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0784',
    batchId: 'phase-7a-batch-16',
    title: 'Colchicine-resistant corticosteroid-dependent recurrent pericarditis — IL-1 blockade (anakinra / rilonacept)',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Recurrent pericarditis and IL-1 inhibition',
    learningObjective: 'Manage incessant or corticosteroid-dependent, colchicine-resistant recurrent pericarditis with an inflammatory phenotype (elevated CRP/CMR pericardial LGE) using anti-IL-1 agents (anakinra or rilonacept — AIRTRIP / RHAPSODY) rather than escalating chronic high-dose corticosteroids.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '42-year-old woman with her fourth episode of idiopathic recurrent pericarditis flaring every time oral prednisolone is tapered below 10 mg/day despite adherence to colchicine 0.5 mg twice daily and ibuprofen.',
    medicalHistory: 'No tuberculosis or connective tissue disease; developed cushingoid weight gain and steroid-induced hyperglycaemia.',
    clinicalExamination: 'Temp 37.9°C, BP 124/76 mmHg, pleuritic retrosternal pain relieved by leaning forward, faint pericardial friction rub.',
    clinicalVignette:
      'A 42-year-old woman experiences her fourth flare of idiopathic recurrent pericarditis whenever prednisolone is tapered below 10 mg daily, despite full adherence to colchicine 0.5 mg twice daily and high-dose ibuprofen. Her CRP is 78 mg/L and cardiac MRI shows intense pericardial oedema (T2-STIR) and circumferential pericardial late gadolinium enhancement without constriction. She has developed cushingoid side effects. What is the MOST effective guideline-recommended third-line therapy for her inflammatory, colchicine-resistant, steroid-dependent recurrent pericarditis?',
    investigations: [
      { label: 'Inflammatory Markers', value: 'CRP 78 mg/L (high inflammatory phenotype); TB QuantiFERON negative', abnormal: true },
      { label: 'Cardiac MRI', value: 'Marked pericardial T2 oedema and circumferential pericardial LGE; no constrictive physiology', abnormal: true },
    ],
    options: [
      'Double prednisolone to 60 mg daily for 6 months and discontinue colchicine',
      'Perform immediate total pericardiectomy before trying targeted anti-inflammatory therapy',
      'Switch to oral methotrexate plus prophylactic rifampicin for presumed occult tuberculosis',
      'Initiate anti-IL-1 therapy (anakinra or rilonacept) — proven in AIRTRIP and RHAPSODY to induce rapid remission, allow complete steroid withdrawal, and dramatically reduce pericarditis recurrence in inflammatory colchicine-resistant, steroid-dependent disease',
      'Start lifelong oral anticoagulation to prevent pericardial fibrinous organization',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In patients with colchicine-resistant, corticosteroid-dependent recurrent pericarditis exhibiting an INFLAMMATORY phenotype (elevated CRP, fever, pericardial oedema/LGE on CMR), targeted IL-1 inhibition with ANAKINRA (IL-1 receptor antagonist; AIRTRIP trial) or RILONACEPT (IL-1α/β trap; RHAPSODY trial) is the guideline-recommended third-line therapy (Class I/IIa in ESC 2025 Myocarditis & Pericarditis Guidelines). IL-1 blockade rapidly resolves pain and CRP within days, enables safe steroid tapering off completely, and reduces recurrence hazard by >85–95%, avoiding the severe toxicity of chronic steroids and reserving pericardiectomy only for truly refractory or chronic calcific constrictive disease.',
    incorrectOptionExplanations: {
      '0': 'High-dose corticosteroids (≥0.5–1.0 mg/kg) actually INCREASE the risk of future pericarditis recurrences and cause severe cushingoid toxicity; when steroids are used in pericarditis, low-dose (0.2–0.5 mg/kg) with very slow tapering is mandatory.',
      '1': 'Pericardiectomy is a last-resort option (Class IIb/IIa only after failure of medical therapy including IL-1 blockade or in chronic permanent constriction); active CMR inflammation is medically reversible!',
      '2': 'QuantiFERON is negative and empiric anti-TB therapy is inappropriate in idiopathic inflammatory recurrent pericarditis.',
      '4': 'Anticoagulation is not indicated for pericarditis and increases risk of haemorrhagic pericardial effusion/tamponade.',
    },
    pathophysiology:
      'Autoinflammatory NLRP3 inflammasome activation in pericardial mesothelial cells drives excessive IL-1α/IL-1β release; blocking IL-1 interrupts the self-perpetuating inflammatory loop.',
    clinicalReasoning:
      '4th flare + colchicine-resistant + steroid-dependent + high CRP (78) + bright CMR pericardial LGE/T2 -> Classic autoinflammatory recurrent pericarditis -> Anti-IL-1 agent (anakinra / rilonacept)!',
    clinicalManagementImplications:
      'Always screen for latent tuberculosis and hepatitis B before starting IL-1 inhibitors, and taper anti-IL-1 therapy slowly (rather than abrupt cessation) after sustained clinical and CMR remission to prevent rebound flares.',
    examinationPearl:
      'Colchicine-resistant, steroid-dependent recurrent pericarditis + high CRP/fever/CMR LGE -> Anti-IL-1 therapy (anakinra [AIRTRIP] or rilonacept [RHAPSODY])! Remember: HIGH-dose steroids promote recurrence; CMR pericardial LGE identifies REVERSIBLE inflammatory disease!',
    commonExaminationTrap:
      'Escalating prednisolone to high doses (which worsens recurrence rates) or rushing to pericardiectomy before IL-1 blockade.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0785',
    batchId: 'phase-7a-batch-16',
    title: 'Transient inflammatory constrictive pericarditis — CMR pericardial LGE guiding anti-inflammatory trial before pericardiectomy',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Transient constrictive pericarditis vs chronic calcific constriction',
    learningObjective: 'Distinguish transient inflammatory constrictive pericarditis (recent onset <3 months, elevated CRP, intense pericardial oedema/LGE on CMR) — which frequently resolves completely with 2–3 months of NSAID + colchicine (± low-dose steroid) — from chronic burnt-out calcific constriction requiring surgical pericardiectomy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '56-year-old man who had acute viral pericarditis 6 weeks ago now presenting with ankle oedema, elevated JVP with Kussmaul sign, septal bounce, and annulus reversus.',
    medicalHistory: 'Treated initially with only 10 days of ibuprofen (no colchicine) 6 weeks ago.',
    clinicalExamination: 'BP 112/74 mmHg, HR 86 bpm, JVP +8 cm rising on inspiration (Kussmaul sign), pericardial knock, bilateral pedal oedema.',
    clinicalVignette:
      'A 56-year-old man who had acute viral pericarditis 6 weeks ago (treated with only 10 days of ibuprofen without colchicine) returns with bilateral leg oedema, Kussmaul sign, and a pericardial knock. Echocardiography confirms constrictive physiology (respiratory septal bounce, hepatic vein expiratory diastolic flow reversal, medial e′ 14 cm/s > lateral e′ 9 cm/s). Laboratory testing shows CRP 54 mg/L, chest CT shows NO pericardial calcification, and cardiac MRI demonstrates thickened pericardium (5 mm) with intense T2-STIR oedema and circumferential pericardial LGE. What is the MOST appropriate next step?',
    investigations: [
      { label: 'Echo & CT', value: 'Constrictive physiology (septal bounce, annulus reversus); ZERO pericardial calcification on CT', abnormal: true },
      { label: 'CMR & CRP', value: 'CRP 54 mg/L; pericardium 5 mm with bright T2 oedema and circumferential LGE (active inflammation)', abnormal: true },
    ],
    options: [
      'Urgent surgical total pericardiectomy within 48 hours because constrictive physiology is always irreversible',
      'Implant a biventricular pacemaker to abolish interventricular septal bounce',
      'Pericardiocentesis because constrictive physiology is caused by pressurized fluid',
      'Observation with loop diuretics alone without anti-inflammatory therapy because constriction does not respond to NSAIDs or colchicine',
      'Initiate a 2–3 month trial of intensive anti-inflammatory therapy (NSAID + colchicine, plus low-dose corticosteroid or anti-IL-1 if needed) alongside diuretics, because acute/subacute (<3 months) non-calcific constrictive pericarditis with elevated CRP and bright CMR pericardial LGE frequently resolves completely (transient constriction)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Up to 15–20% of constrictive pericarditis cases represent TRANSIENT INFLAMMATORY CONSTRICTIVE PERICARDITIS — typically occurring within 3 months of acute pericarditis or cardiac surgery, characterized by elevated CRP, absence of pericardial calcification on CT, and intense pericardial oedema (T2-STIR) and LGE on CMR. Because the rigidity reflects acute fibrin/oedema rather than permanent fibrotic scar or calcification, a 2–3 month course of empiric anti-inflammatory therapy (NSAID + colchicine, adding low-dose corticosteroids or anti-IL-1 if refractory) resolves constrictive haemodynamics in ~70–85% of cases, sparing the patient high-risk pericardiectomy! Surgical pericardiectomy is reserved for chronic (>3–6 months), calcific, non-inflammatory ("burnt-out") constriction or failure of medical therapy.',
    incorrectOptionExplanations: {
      '0': 'Immediate pericardiectomy in active inflammatory non-calcific subacute constriction exposes the patient to unnecessary surgical mortality (5–10%) when 2–3 months of anti-inflammatory therapy often cures it completely.',
      '1': 'Septal bounce in constriction is a mechanical respiratory ventricular-interdependence phenomenon, not electrical LBBB.',
      '2': 'Constriction is caused by a stiff thickened pericardial shell, not fluid tamponade; pericardiocentesis is unhelpful and unsafe without significant effusion.',
      '3': 'Diuretics only relieve congestion transiently without reversing active pericardial inflammation, allowing progression to permanent fibrosis.',
    },
    pathophysiology:
      'Acute pericardial inflammation produces an oedematous, fibrin-coated, non-compliant pericardium that mimics chronic constriction haemodynamically but remains fully reversible before collagen cross-linking and calcification occur.',
    clinicalReasoning:
      '6 weeks post-pericarditis + constrictive echo + NO CT calcification + high CRP (54) + bright CMR T2/LGE -> Transient inflammatory constriction -> 2–3 month anti-inflammatory trial (NSAID + colchicine ± steroid) BEFORE considering pericardiectomy!',
    clinicalManagementImplications:
      'Repeat echocardiography and CMR at 2–3 months to verify resolution of septal bounce, hepatic vein reversal, and pericardial LGE before declaring medical cure or proceeding to pericardiectomy.',
    examinationPearl:
      'Constrictive Pericarditis Rule: Recent (<3 mo) + NO calcification + High CRP + Bright CMR pericardial LGE/T2 = TRANSIENT INFLAMMATORY CONSTRICTION -> Treat medically 2–3 months (NSAID + colchicine ± steroid)! Chronic (>3–6 mo) / Calcific / No LGE = Surgical Pericardiectomy!',
    commonExaminationTrap:
      'Sending a patient with subacute non-calcific inflammatory constriction (bright CMR LGE, high CRP) straight to surgical pericardiectomy.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0786',
    batchId: 'phase-7a-batch-16',
    title: 'Giant cell myocarditis (GCM) — endomyocardial biopsy urgency, fulminant VT/AV block presentation, and aggressive immunosuppression',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Fulminant myocarditis and giant cell myocarditis',
    learningObjective: 'Recognize the classic clinical triad of giant cell myocarditis (rapidly progressive fulminant heart failure, refractory ventricular arrhythmias, and high-grade AV block often in middle-aged adults with autoimmune history), requiring urgent endomyocardial biopsy (Class I) and immediate multi-agent T-cell-directed immunosuppression (corticosteroids + ciclosporin/tacrolimus ± ATG).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '44-year-old man with history of ulcerative colitis presenting with 10 days of rapidly worsening cardiogenic shock (LVEF 18%), new complete AV block, and recurrent polymorphic VT despite normal coronary angiography.',
    medicalHistory: 'Ulcerative colitis in remission on mesalazine; no viral prodrome; troponin I 14,500 ng/L; normal epicardial coronary arteries on emergency angiography.',
    clinicalExamination: 'BP 84/54 mmHg on noradrenaline and dobutamine, paced ventricular rhythm with frequent VT salvos, cool extremities, elevated JVP.',
    clinicalVignette:
      'A 44-year-old man with ulcerative colitis deteriorates over 10 days into cardiogenic shock (LVEF 18%) complicated by new complete heart block and recurrent ventricular tachycardia storms despite normal epicardial coronary arteries on emergency angiography. High-sensitivity troponin I is 14,500 ng/L. He is stabilized on VA-ECMO/Impella support. What is the MOST critical immediate diagnostic step to guide life-saving targeted therapy?',
    investigations: [
      { label: 'Coronary Angiogram & Echo', value: 'Normal coronary arteries; LVEF 18% biventricular failure; troponin I 14,500 ng/L', abnormal: true },
      { label: 'Telemetry', value: 'New complete AV block with recurrent VT storms requiring temporary pacing and amiodarone', abnormal: true },
    ],
    options: [
      'Defer tissue diagnosis and discharge with empirical colchicine and ibuprofen once shock resolves',
      'Perform routine viral throat swabs and wait 6 weeks for convalescent serology before starting immunosuppression',
      'Perform urgent endomyocardial biopsy (Class I) to diagnose giant cell myocarditis (or eosinophilic/sarcoid myocarditis) and immediately initiate multi-agent T-cell immunosuppression (high-dose IV corticosteroids + calcineurin inhibitor ± ATG/mycophenolate) alongside early transplant evaluation',
      'Treat with IV aciclovir and high-dose oral beta-blockers without biopsy',
      'Perform immediate septal alcohol ablation to control recurrent ventricular tachycardia',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Rapidly progressive fulminant heart failure (<2–4 weeks) accompanied by HIGH-GRADE AV BLOCK and REFRACTORY VENTRICULAR ARRHYTHMIAS in a young/middle-aged adult (especially with an autoimmune history like IBD, thymoma, or thyroiditis — present in ~20% of cases) is the hallmark presentation of GIANT CELL MYOCARDITIS (GCM). Urgent ENDOMYOCARDIAL BIOPSY (EMB) is a CLASS I indication in fulminant myocarditis with shock, AV block, or refractory VT (sensitivity ~80–85% in GCM) because GCM is almost universally fatal without immediate multi-agent T-cell-directed immunosuppression (IV pulse methylprednisolone + ciclosporin or tacrolimus ± mycophenolate/ATG) and early bridge-to-transplant planning! Immunosuppression improves 1-year transplant-free survival from ~10–20% to ~60–70%.',
    incorrectOptionExplanations: {
      '0': 'NSAIDs are contraindicated in acute myocarditis (worsen myocardial necrosis and heart failure), and untreated GCM has >80–90% 1-year death/transplant rate.',
      '1': 'Viral serology has zero utility in guiding fulminant myocarditis therapy and delays life-saving immunosuppression.',
      '3': 'High-dose beta-blockers worsen cardiogenic shock, and aciclovir does not treat T-cell-mediated GCM.',
      '4': 'Alcohol septal ablation is for obstructive HCM, never fulminant myocarditis.',
    },
    pathophysiology:
      'CD4+/CD8+ T-cell-mediated autoimmune myocardial necrosis with characteristic multinucleated giant cells destroys both working myocardium and the specialized His-Purkinje conduction system rapidly.',
    clinicalReasoning:
      'Autoimmune history (UC) + 10-day fulminant shock + complete AV block + VT storm + normal coronaries -> Think GIANT CELL MYOCARDITIS -> Urgent EMB (Class I) -> Multi-agent T-cell immunosuppression + early MCS/transplant listing!',
    clinicalManagementImplications:
      'Remember the two other specific biopsy-proven myocarditis entities requiring immediate immunosuppression: necrotizing eosinophilic myocarditis and cardiac sarcoidosis (also causes AV block + VT, though typically more subacute/chronic than GCM).',
    examinationPearl:
      'Fulminant HF + High-grade AV block + VT storm (+ autoimmune disease in ~20%) = GIANT CELL MYOCARDITIS -> Urgent Endomyocardial Biopsy (Class I) -> Immediate multi-agent immunosuppression (IV steroids + calcineurin inhibitor ± ATG) + early transplant listing!',
    commonExaminationTrap:
      'Relying on CMR alone (unsafe/impractical in unstable shock/VA-ECMO and cannot distinguish GCM from viral/sarcoid) instead of urgent endomyocardial biopsy.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0787',
    batchId: 'phase-7a-batch-16',
    title: '2024 ESC PAAD & 2022 ACC/AHA Aortic Disease Guidelines — Marfan syndrome root surgery thresholds (≥50 mm vs ≥45 mm with risk factors)',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Heritable thoracic aortic disease (Marfan and Loeys-Dietz syndromes)',
    learningObjective: 'Apply elective aortic root replacement thresholds in Marfan syndrome (≥50 mm standard Class I; ≥45 mm with high-risk features such as family history of dissection, rapid growth ≥3 mm/year, severe AR/MR, or pregnancy desire) versus lower thresholds in Loeys-Dietz syndrome (≥40–45 mm).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '29-year-old man with confirmed FBN1-positive Marfan syndrome whose aortic root (sinuses of Valsalva) measured 46 mm on gated CT angiography, up from 42 mm one year ago, and whose father suffered a Type A aortic dissection at age 38.',
    medicalHistory: 'Taking losartan 100 mg daily and bisoprolol 5 mg daily; mild aortic regurgitation; normal LVEF 62%.',
    clinicalExamination: 'BP 110/68 mmHg, HR 58 bpm, marfanoid habitus, pectus excavatum.',
    clinicalVignette:
      'A 29-year-old man with genetically confirmed FBN1-positive Marfan syndrome undergoes annual ECG-gated CT aortography. His aortic root at the sinuses of Valsalva now measures 46 mm (increased by 4 mm over the past 12 months from 42 mm). His father died of an acute Type A aortic dissection at age 38. He is already on maximally tolerated losartan and bisoprolol. Under the 2024 ESC PAAD and 2022 ACC/AHA Aortic Disease Guidelines, what is the MOST appropriate management?',
    investigations: [
      { label: 'ECG-Gated CT Aortography', value: 'Aortic root 46 mm (4 mm growth in 12 months; rapid growth ≥3 mm/year)', abnormal: true },
      { label: 'Genetics & Family History', value: 'FBN1-positive Marfan syndrome; paternal Type A dissection at age 38', abnormal: true },
    ],
    options: [
      'Continue medical surveillance and defer elective surgery until aortic root reaches ≥55 mm',
      'Refer for elective valve-sparing aortic root replacement (David/Yacoub) or composite root replacement now (Class IIa/I at ≥45 mm in Marfan syndrome WITH high-risk features: family history of dissection and rapid growth ≥3 mm/year)',
      'Perform thoracic endovascular aortic repair (TEVAR) across the aortic root and sinuses of Valsalva',
      'Discontinue bisoprolol because ARBs alone eliminate aortic dissection risk in Marfan syndrome',
      'Defer surgery until severe aortic regurgitation and LVEF <50% develop',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In Marfan syndrome, standard prophylactic aortic root replacement is Class I at diameter ≥50 mm. However, BOTH the 2024 ESC PAAD Guidelines and 2022 ACC/AHA Aortic Disease Guidelines lower the surgical threshold to ≥45 mm (Class IIa in ESC / Class I–IIa in ACC/AHA at experienced centres) when HIGH-RISK FEATURES are present: (1) family history of aortic dissection, (2) rapid aortic growth ≥3 mm/year, (3) severe aortic or mitral regurgitation, or (4) planned pregnancy (≥45 mm; ESC 2025/2024 pregnancy even considers ≥45 mm high risk before conception). This patient has BOTH a paternal dissection history AND 4 mm/year rapid growth at 46 mm, warranting elective root replacement (ideally valve-sparing root replacement at an experienced aortic centre)!',
    incorrectOptionExplanations: {
      '0': '55 mm is the threshold for non-syndromic sporadic degenerative ascending aneurysms (and even that drops to ≥50–52 mm in select low-risk patients at expert centres); waiting to 55 mm in Marfan with rapid growth risks fatal Type A dissection.',
      '2': 'TEVAR is strictly contraindicated in heritable thoracic aortic disease (Marfan/Loeys-Dietz/vEDS) due to fragile aortic wall/retrograde dissection, AND TEVAR cannot treat the aortic root/coronary ostia.',
      '3': 'Combining a beta-blocker PLUS an ARB at maximally tolerated doses provides additive reduction in aortic root growth in Marfan syndrome (ESC 2024 PAAD Class IIa).',
      '4': 'Waiting for severe AR or LV dysfunction defeats prophylactic dissection prevention.',
    },
    pathophysiology:
      'FBN1 mutations impair fibrillin-1 microfibril integrity and dysregulate TGF-β signalling, causing cystic medial degeneration and accelerated root dilatation with markedly lower dissection diameter thresholds than degenerative aneurysms.',
    clinicalReasoning:
      'Marfan (FBN1+) + root 46 mm + growth 4 mm/yr (≥3 mm/yr) + father Type A dissection -> Crossed ≥45 mm high-risk Marfan threshold -> Elective surgical root replacement (valve-sparing preferred if anatomically suitable)!',
    clinicalManagementImplications:
      'Contrast surgical diameter thresholds: Sporadic degenerative ascending ≥55 mm (or ≥50–52 mm low-risk expert centre) | BAV ≥55 mm (≥50 mm with risk factors) | Marfan ≥50 mm (≥45 mm with risk factors) | Loeys-Dietz (TGFBR1/2) ≥40–45 mm!',
    examinationPearl:
      'Marfan Root Surgery Thresholds: ≥50 mm standard (Class I) | ≥45 mm WITH high-risk features (family history of dissection, growth ≥3 mm/yr, severe AR/MR, pregnancy planning)! Remember: TEVAR is contraindicated in connective tissue aortopathies!',
    commonExaminationTrap:
      'Applying the 55 mm sporadic aneurysm threshold to Marfan syndrome or overlooking the 45 mm high-risk threshold.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0788',
    batchId: 'phase-7a-batch-16',
    title: 'Peripartum cardiomyopathy (PPCM) — BOARD framework, bromocriptine consideration, and contraindication to subsequent pregnancy if LVEF fails to recover',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Peripartum cardiomyopathy management and subsequent pregnancy counselling',
    learningObjective: 'Manage peripartum cardiomyopathy (PPCM) postpartum using standard HFrEF GDMT safe for breastfeeding (enalapril/captopril, metoprolol, hydralazine; avoiding ARNI/SGLT2i during breastfeeding), consider bromocriptine (with prophylactic anticoagulation) in severe LVEF ≤35%, and counsel against subsequent pregnancy if LVEF remains <50–55%.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '33-year-old woman 3 weeks postpartum presenting with acute pulmonary oedema and newly diagnosed peripartum cardiomyopathy (LVEF 24%, LV end-diastolic diameter 61 mm).',
    medicalHistory: 'Uncomplicated pregnancy until delivery 3 weeks ago; no pre-existing cardiac disease; now stabilized on IV furosemide and non-invasive ventilation.',
    clinicalExamination: 'BP 108/68 mmHg, HR 104 bpm, SpO2 95% on 4 L O2, S3 gallop, bibasal crackles.',
    clinicalVignette:
      'A 33-year-old woman presents 3 weeks postpartum with acute decompensated heart failure and newly diagnosed peripartum cardiomyopathy (LVEF 24%, LVEDD 61 mm, normal coronary arteries). She is haemodynamically stabilized with IV loop diuretics. Regarding postpartum pharmacotherapy and long-term counselling under the 2025 ESC Cardiovascular Disease in Pregnancy Guidelines, which statement is MOST accurate?',
    investigations: [
      { label: 'Postpartum Echocardiogram', value: 'LVEF 24%, LVEDD 61 mm, global hypokinesia, mild functional MR', abnormal: true },
      { label: 'NT-proBNP', value: '6,800 pg/mL; normal troponin trend and excluded PE', abnormal: true },
    ],
    options: [
      'ACE inhibitors and beta-blockers are contraindicated postpartum even after delivery, so treat exclusively with digoxin and furosemide',
      'If bromocriptine is administered for severe PPCM, anticoagulation must be withheld because bromocriptine causes severe coagulopathy and haemorrhage',
      'Implant a permanent primary-prevention ICD immediately during the index postpartum admission because LVEF is 24%',
      'If her LVEF remains persistently reduced at 38% at 12 months, a subsequent pregnancy carries minimal risk (<5%) and can be safely encouraged',
      'Initiate guideline-directed HFrEF therapy (ensuring lactation safety if breastfeeding, e.g., enalapril/captopril + metoprolol; avoid ARNI/SGLT2i while breastfeeding), consider bromocriptine (Class IIb) ALWAYS paired with at least prophylactic anticoagulation in severe PPCM (LVEF ≤35%), defer permanent ICD given high early recovery rates (~50–70%), and advise AGAINST subsequent pregnancy if LVEF fails to recover (>50–55%)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Postpartum PPCM management follows the ESC "BOARD" framework (Bromocriptine, Oral heart failure therapies, Anticoagulants, vasoRelaxants, Diuretics):\n1. Oral HFrEF GDMT is started immediately postpartum (captopril/enalapril and metoprolol/bisoprolol are compatible with breastfeeding; ARNI and SGLT2i lack lactation safety data and are held while breastfeeding or started if lactation is suppressed).\n2. Bromocriptine (2.5 mg OD 7 days, or 2.5 mg BD 2 weeks then OD 6 weeks if LVEF <25%/shock) may be considered (Class IIb) to block prolactin cleavage into vasculotoxic 16-kDa prolactin — AND MUST ALWAYS be paired with at least prophylactic-dose anticoagulation (LMWH/UFH) because bromocriptine increases thrombotic/MI/stroke risk!\n3. Because 50–70% of PPCM patients recover LVEF >50% within 6–12 months, early permanent ICD implantation is deferred (use WCD bridge if high arrhythmic risk).\n4. Subsequent pregnancy is STRONGLY DISCOURAGED (mWHO IV / high mortality & ~50% relapse) if LVEF remains <50–55% (even with full recovery >50%, ~20% relapse risk persists, requiring close counselling).',
    incorrectOptionExplanations: {
      '0': 'ACE inhibitors (enalapril, captopril, benazepril) and beta-blockers (metoprolol) ARE indicated postpartum and safe in breastfeeding (teratogenicity only applies during pregnancy!).',
      '1': 'The exact opposite is true: bromocriptine is PRO-THROMBOTIC (MI/stroke risk) and MUST ALWAYS be accompanied by at least prophylactic anticoagulation!',
      '2': 'PPCM has one of the highest rates of complete LV recovery (50–70% within 6–12 months), so immediate permanent ICD implantation is avoided; optimize GDMT and consider WCD if needed.',
      '3': 'Persistent LV dysfunction (LVEF <50%) carries a ~30–50% risk of severe deterioration and substantial maternal mortality in a subsequent pregnancy — strictly advised against!',
    },
    pathophysiology:
      'Oxidative stress cleaves pituitary prolactin via cathepsin D into an anti-angiogenic, pro-apoptotic 16-kDa fragment that damages myocardial microvasculature alongside anti-angiogenic placental sFlt-1.',
    clinicalReasoning:
      'Postpartum PPCM (LVEF 24%) -> Start HFrEF GDMT (lactation-safe) + consider bromocriptine ALWAYS with anticoagulation + defer permanent ICD (high recovery rate) + contraindicate next pregnancy if LVEF stays <50–55%!',
    clinicalManagementImplications:
      'Because LVEF is <30–35% in the hypercoagulable postpartum state, therapeutic or prophylactic anticoagulation is especially critical (and mandatory if bromocriptine is given or LV thrombus is present).',
    examinationPearl:
      'PPCM Rules (ESC Pregnancy): Postpartum = Start GDMT (enalapril/metoprolol safe in lactation) | Bromocriptine (Class IIb) MUST ALWAYS include anticoagulation (thrombosis risk!) | Defer permanent ICD (50–70% recover!) | Persistent LVEF <50% = Contraindication to future pregnancy!',
    commonExaminationTrap:
      'Withholding ACE inhibitors postpartum (confusing pregnancy teratogenicity with lactation) or prescribing bromocriptine without mandatory anticoagulation.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),
];
