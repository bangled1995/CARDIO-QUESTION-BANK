/**
 * Phase 7A General Cardiology Question Bank — Batch 13D (GC-0639 to GC-0650)
 * Categories: Pericardial diseases and myocarditis (1), Aortic and peripheral vascular diseases (1),
 * Cardiovascular disease in pregnancy (1), Infective endocarditis (2),
 * Cardiac emergencies and critical care (2), Cardiovascular pharmacology (1),
 * Haemodynamics and cardiac catheterisation (4).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_13D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0639',
    batchId: 'phase-7a-batch-13',
    title: 'Transient constrictive pericarditis vs chronic calcific constriction: CMR-guided anti-inflammatory trial',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Constrictive pericarditis subtypes and reversibility',
    learningObjective: 'Distinguish transient inflammatory constrictive pericarditis (subacute onset <3 months, elevated CRP, avid pericardial T2 oedema and LGE on CMR) from chronic fibrotic/calcific constriction, treating transient constriction with a 2–3 month trial of NSAID + colchicine (or steroids) before considering pericardiectomy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '54-year-old man with constrictive physiology developing 5 weeks after idiopathic acute pericarditis.',
    medicalHistory: 'Acute viral pericarditis 5 weeks ago treated with 7 days of ibuprofen only (no colchicine); now has ankle oedema, JVP 12 cm, and septal bounce.',
    clinicalExamination: 'BP 116/74 mmHg, HR 84 bpm, Kussmaul sign positive, peripheral oedema, clear lungs.',
    clinicalVignette:
      'A 54-year-old man presents 5 weeks after an episode of acute idiopathic pericarditis (treated with only 7 days of ibuprofen and no colchicine) with exertional dyspnoea, elevated JVP with Kussmaul sign, and leg oedema. Echocardiography confirms constrictive physiology (ventricular septal bounce, annulus reversus with medial e\' 13 cm/s > lateral e\' 8 cm/s, expiratory hepatic vein diastolic flow reversal). Cardiac CT shows mild pericardial thickening (4 mm) with NO calcification. Cardiac MRI shows bright pericardial T2-STIR oedema and intense circumferential pericardial LGE; CRP is 46 mg/L. What is the most appropriate management?',
    investigations: [
      { label: 'Echocardiogram', value: 'Septal bounce, medial e\' 13 cm/s > lateral e\' 8 cm/s (annulus reversus), expiratory hepatic vein reversal', abnormal: true },
      { label: 'CMR & CT', value: 'Pericardium 4 mm, NO calcification; intense T2 oedema and avid LGE; CRP 46 mg/L', abnormal: true },
    ],
    options: [
      'Refer immediately for urgent surgical pericardiectomy because all constrictive physiology is anatomically irreversible',
      'Treat for transient inflammatory constrictive pericarditis with a 2–3 month trial of anti-inflammatory therapy (NSAID + colchicine, or low-dose corticosteroids if refractory) plus diuretics for congestion, reassessing haemodynamics before considering surgery',
      'Perform urgent diagnostic pericardiocentesis despite absence of significant effusion',
      'Start indefinite oral anticoagulation with warfarin to lyse fibrinous pericardial exudate',
      'Initiate beta-blocker uptitration to 50 bpm to lengthen diastolic filling',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Up to 15–20% of constrictive pericarditis cases represent TRANSIENT CONSTRICTIVE PERICARDITIS caused by active subacute pericardial inflammation (<3 months duration), characterized by elevated CRP, absence of pericardial calcification on CT, and intense pericardial T2 oedema / avid LGE on cardiac MRI. Under the 2025 ESC Myo-Pericardial Guidelines (Class IIa), patients with haemodynamically stable transient inflammatory constriction should receive a 2–3 month trial of empirical anti-inflammatory therapy (high-dose NSAID + colchicine, or low-dose prednisone) plus cautious diuretics, which completely resolves constriction in the majority of cases without requiring surgical pericardiectomy.',
    incorrectOptionExplanations: {
      '0': 'Surgical pericardiectomy is the definitive treatment for CHRONIC permanent (typically >3–6 months, calcific, non-enhancing/low-CRP) constriction, not subacute inflammatory transient constriction.',
      '2': 'Pericardiocentesis is unhelpful and hazardous in dry/effusive-absent inflammatory constriction.',
      '3': 'Anticoagulation does not dissolve inflammatory pericardial thickening and risks haemorrhagic pericarditis.',
      '4': 'In constrictive pericarditis, stroke volume is fixed by the rigid pericardial shell; suppressing compensatory sinus tachycardia with beta-blockers can precipitate low cardiac output!',
    },
    pathophysiology:
      'Active fibrinous exudation and pericardial oedema temporarily stiffen the pericardial sac; suppressing inflammation with NSAID/colchicine/steroids allows resorption and restoration of normal pericardial compliance.',
    clinicalReasoning:
      'Subacute constriction (5 weeks) + NO calcification + elevated CRP (46) + intense CMR T2 oedema & LGE -> Transient inflammatory constriction -> 2–3 month trial of NSAID + colchicine (± steroids) before surgery!',
    clinicalManagementImplications:
      'Avoid aggressive beta-blockade in active constrictive physiology because cardiac output depends heavily on heart rate when stroke volume is fixed.',
    examinationPearl:
      'Transient Constrictive Pericarditis Clues: Duration <3 months + NO calcification + High CRP + Bright CMR T2 oedema & LGE -> Give 2–3 months of NSAID + Colchicine (± steroids) BEFORE considering pericardiectomy!',
    commonExaminationTrap:
      'Sending a patient with subacute inflammatory CMR-enhancing constriction straight to surgical pericardiectomy without a trial of anti-inflammatory therapy.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0640',
    batchId: 'phase-7a-batch-13',
    title: 'Loeys-Dietz syndrome vs Marfan syndrome: aggressive aortic root surgical thresholds',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Heritable thoracic aortic diseases (HTAD)',
    learningObjective: 'Apply lowered prophylactic aortic root replacement thresholds in heritable thoracic aortic disease: ≥45 mm (or ≥40–42 mm in high-risk TGFBR1/TGFBR2 mutations or women planning pregnancy) in Loeys-Dietz syndrome vs ≥50 mm (≥45 mm with risk factors) in Marfan syndrome.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '26-year-old woman with confirmed TGFBR2-positive Loeys-Dietz syndrome and a 44 mm aortic root.',
    medicalHistory: 'Bifid uvula, hypertelorism, arterial tortuosity on MRA; taking losartan 100 mg daily; root grew from 40 mm to 44 mm over 18 months.',
    clinicalExamination: 'BP 110/64 mmHg, HR 62 bpm, no aortic regurgitation murmur, bifid uvula noted.',
    clinicalVignette:
      'A 26-year-old woman with genetically confirmed Loeys-Dietz syndrome (pathogenic TGFBR2 variant, hypertelorism, bifid uvula, diffuse arterial tortuosity) undergoes surveillance gated CT aortography. Her aortic root diameter at the sinuses of Valsalva measures 44 mm (increased from 40 mm 18 months ago), with trivial aortic regurgitation and normal LVEF. She is adherent to losartan and bisoprolol. Under the 2024 ESC PAAD and 2022 ACC/AHA Aortic Disease Guidelines, what is the most appropriate management?',
    investigations: [
      { label: 'Genetics & Phenotype', value: 'Pathogenic TGFBR2 variant (Loeys-Dietz syndrome type 2); arterial tortuosity, bifid uvula', abnormal: true },
      { label: 'Gated CT Aortography', value: 'Aortic root 44 mm (expanded +4 mm in 18 months; rapid growth >3 mm/year)', abnormal: true },
    ],
    options: [
      'Continue medical surveillance until the aortic root reaches 55 mm',
      'Continue medical surveillance until the aortic root reaches 50 mm because she has no aortic regurgitation',
      'Perform urgent endovascular stent-grafting (TEVAR) of the aortic root',
      'Stop losartan and switch to amlodipine monotherapy because ARBs worsen TGF-beta signalling',
      'Refer for prophylactic valve-sparing aortic root replacement (David procedure) now, because TGFBR2 Loeys-Dietz syndrome carries extreme dissection risk at small diameters (threshold ≥40–45 mm, reinforced by rapid growth ≥3 mm/year)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Loeys-Dietz syndrome (especially TGFBR1 and TGFBR2 variants) causes aggressive arterial aneurysm formation and aortic dissection at MUCH smaller diameters than Marfan syndrome or sporadic aneurysms. Both the 2022 ACC/AHA Aortic Disease and 2024 ESC PAAD Guidelines recommend prophylactic aortic root replacement at ≥45 mm generally in Loeys-Dietz (and as low as ≥40 mm in high-risk TGFBR1/TGFBR2 phenotypes, women with small BSA, family history of dissection, or rapid growth ≥3 mm/year). Valve-sparing root replacement (David reimplantation) is preferred in experienced centres when the aortic cusps are structurally normal.',
    incorrectOptionExplanations: {
      '0': '55 mm is the standard threshold for sporadic degenerative ascending aortic aneurysms — waiting to 55 mm in TGFBR2 Loeys-Dietz risks fatal dissection.',
      '1': '50 mm is the baseline threshold for Marfan syndrome without risk factors (45 mm with risk factors), NOT TGFBR2 Loeys-Dietz syndrome.',
      '2': 'TEVAR is generally contraindicated as elective primary therapy in heritable connective tissue disorders (Marfan, Loeys-Dietz, vascular EDS) due to landing-zone degeneration and retrograde dissection.',
      '3': 'ARBs (losartan) attenuate TGF-beta signalling and along with beta-blockers are first-line medical therapy in HTAD.',
    },
    pathophysiology:
      'Paradoxical hyperactivation of TGF-beta/SMAD signalling disrupts elastic lamellae and vascular smooth muscle integrity throughout the entire arterial tree, causing early dissection at small diameters.',
    clinicalReasoning:
      'TGFBR2 Loeys-Dietz syndrome + aortic root 44 mm + growth 4 mm/18 mo -> Prophylactic valve-sparing aortic root replacement (David) NOW + head-to-pelvis arterial MRA/CTA surveillance.',
    clinicalManagementImplications:
      'Unlike Marfan syndrome (predominantly aortic root/thoracoabdominal), Loeys-Dietz requires head-to-pelvis cross-sectional imaging (MRA/CTA) to screen for cerebral, cervical, visceral, and iliac aneurysms.',
    examinationPearl:
      'Aortic Root Elective Surgery Thresholds: Sporadic = 55 mm (50 mm at high-volume centres) | BAV = 55 mm (50 mm w/ risk factors) | Marfan = 50 mm (45 mm w/ risk factors) | Loeys-Dietz (TGFBR1/2) = 40–45 mm! Always image HEAD-TO-PELVIS in Loeys-Dietz!',
    commonExaminationTrap:
      'Applying the 50 mm Marfan or 55 mm sporadic aortic threshold to a patient with TGFBR2 Loeys-Dietz syndrome.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ct', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0641',
    batchId: 'phase-7a-batch-13',
    title: 'Peripartum cardiomyopathy (PPCM): bromocriptine considerations, anticoagulation, and future pregnancy counselling',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Peripartum cardiomyopathy (PPCM)',
    learningObjective: 'Manage acute peripartum cardiomyopathy (PPCM) with guideline-directed post-delivery HFrEF therapy (avoiding teratogenic ACEi/ARB/ARNI/MRA during pregnancy, safe post-delivery enalapril/captopril/beta-blocker during breastfeeding), mandatory prophylactic/therapeutic anticoagulation if bromocriptine is used or LVEF <35%, and counsel that persistent LVEF <50% carries high relapse/mortality risk in subsequent pregnancies.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '31-year-old woman 2 weeks postpartum with newly diagnosed peripartum cardiomyopathy (LVEF 28%).',
    medicalHistory: 'Uncomplicated vaginal delivery 14 days ago; no prior heart disease; now presenting with orthopnoea, bilateral crackles, and sinus tachycardia.',
    clinicalExamination: 'BP 108/68 mmHg, HR 104 bpm, JVP elevated 6 cm, S3 gallop, bibasal crackles.',
    clinicalVignette:
      'A 31-year-old woman presents 2 weeks postpartum with acute heart failure due to peripartum cardiomyopathy (LVEF 28%, LVEDD 61 mm, no LV thrombus). She is stabilised on IV furosemide and initiated on enalapril and metoprolol succinate. The Pregnancy Heart Team discusses adjunctive bromocriptine (2.5 mg BID for 2 weeks then 2.5 mg daily for 6 weeks) and counsels her on future pregnancies. Which statement is MOST accurate under the 2025 ESC Pregnancy and Cardiovascular Disease Guidelines?',
    investigations: [
      { label: 'Postpartum Echo', value: 'LVEF 28%, LVEDD 61 mm, mild functional MR, no visible apical thrombus', abnormal: true },
      { label: 'Labs', value: 'NT-proBNP 4,200 ng/L, hs-cTnI mildly elevated, TSH normal', abnormal: true },
    ],
    options: [
      'If bromocriptine is administered to block prolactin cleavage, at least prophylactic anticoagulation (LMWH/UFH) is MANDATORY due to heightened thromboembolic risk; moreover, because LVEF is <35%, anticoagulation should be strongly considered regardless, and future pregnancy should be strongly discouraged if LVEF fails to recover >50–55%',
      'Bromocriptine should be given without anticoagulation while encouraging unrestricted breastfeeding',
      'She requires immediate primary-prevention ICD implantation during this index hospitalisation because LVEF is 28%',
      'Once LVEF improves to 42%, a subsequent pregnancy carries zero risk of PPCM relapse',
      'ACE inhibitors are permanently contraindicated after delivery even if breastfeeding is stopped',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In PPCM, oxidative stress cleaves 23-kDa prolactin into a cardiotoxic, anti-angiogenic 16-kDa prolactin fragment. If bromocriptine is used (Class IIb in ESC guidelines, particularly with severe LV dysfunction LVEF <25–35%), AT LEAST prophylactic anticoagulation (LMWH/UFH) is MANDATORY (Class IIa) because bromocriptine is linked to thromboembolic events (MI, stroke, venous thrombosis) in the hypercoagulable postpartum period — and bromocriptine suppresses lactation. Moreover, anticoagulation is considered in PPCM with LVEF <35% due to high LV thrombus risk. Finally, subsequent pregnancy is strongly discouraged (mWHO IV) if LVEF remains <50–55% (relapse ~30–50%, substantial mortality); even after complete recovery (LVEF ≥50–55%), relapse risk remains ~20%.',
    incorrectOptionExplanations: {
      '1': 'Bromocriptine stops lactation (inhibits prolactin) and MUST be accompanied by at least prophylactic anticoagulation due to arterial/venous thrombotic complications.',
      '2': 'Over 50% of PPCM patients recover LVEF ≥50% within 6 months; early permanent ICD implantation is avoided (use a wearable cardioverter-defibrillator bridge if LVEF ≤35% while awaiting recovery).',
      '3': 'Persistent LV dysfunction (LVEF 42%, <50%) confers a VERY HIGH risk (30–50% deterioration, up to 20% mortality) in a subsequent pregnancy and is a contraindication to pregnancy (mWHO IV).',
      '4': 'Post-delivery, ACE inhibitors (especially enalapril, captopril, benazepril) are safe even during breastfeeding (and full GDMT is indicated if lactation is suppressed).',
    },
    pathophysiology:
      'Postpartum oxidative stress activates cathepsin D, cleaving prolactin into anti-angiogenic 16-kDa vasoinhibin that triggers endothelial apoptosis and cardiomyocyte metabolic injury.',
    clinicalReasoning:
      'Postpartum PPCM (LVEF 28%) -> BOARD strategy (Bromocriptine + Oral HF drugs + Anticoagulation [mandatory with bromocriptine!] + Relaxants/Diuretics); defer permanent ICD (consider WCD); counsel strictly against next pregnancy if LVEF <50%!',
    clinicalManagementImplications:
      'Remember the ESC BOARD mnemonic for acute PPCM: Bromocriptine (with mandatory anticoagulation), Oral HF drugs, Anticoagulants, vasoRelaxants (if BP >110), Diuretics.',
    examinationPearl:
      'PPCM Exam Rules (2025 ESC): (1) Bromocriptine ALWAYS requires at least prophylactic anticoagulation + stops lactation! (2) Defer permanent ICD for 3–6 mo (high recovery rate; use WCD bridge if LVEF ≤35%)! (3) Persistent LVEF <50% = mWHO IV (contraindication to future pregnancy)!',
    commonExaminationTrap:
      'Prescribing bromocriptine without mandatory anticoagulation, or implanting a permanent ICD in the first 2 weeks of newly diagnosed PPCM.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0642',
    batchId: 'phase-7a-batch-13',
    title: '2023 Duke-ISCVID criteria and 18F-FDG PET/CT in prosthetic valve infective endocarditis',
    category: 'Infective endocarditis',
    subcategory: 'Diagnostic criteria and multimodality imaging',
    learningObjective: 'Apply the 2023 Duke-ISCVID and 2023 ESC Endocarditis Guidelines: abnormal perivalvular 18F-FDG PET/CT uptake (>3 months post-implantation) or cardiac CT perivalvular abscess/pseudoaneurysm serves as a MAJOR imaging criterion when TEE is equivocal in prosthetic valve endocarditis.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '69-year-old man with a mechanical aortic valve (implanted 4 years ago), fever, and Enterococcus faecalis bacteraemia.',
    medicalHistory: 'Mechanical AVR 4 years ago; 3/3 blood culture sets positive for Enterococcus faecalis; initial TTE and TEE limited by severe prosthetic acoustic shadowing.',
    clinicalExamination: 'Temp 38.6°C, BP 122/68 mmHg, HR 96 bpm, crisp prosthetic clicks, no new regurgitation murmur.',
    clinicalVignette:
      'A 69-year-old man who underwent mechanical aortic valve replacement 4 years ago presents with 10 days of fever and rigors. Three separate sets of blood cultures grow Enterococcus faecalis. Transthoracic and transoesophageal echocardiography show no definite mobile vegetation, but severe acoustic shadowing from the mechanical sewing ring obscures the posterior aortic root. Under the 2023 ESC Infective Endocarditis Guidelines and 2023 Duke-ISCVID criteria, what is the most appropriate next diagnostic investigation?',
    investigations: [
      { label: 'Microbiology', value: '3/3 blood culture sets positive for Enterococcus faecalis (typical IE pathogen under 2023 Duke-ISCVID)', abnormal: true },
      { label: 'TEE', value: 'Mechanical AVR well seated, no obvious vegetation, severe posterior sewing-ring acoustic shadowing', abnormal: true },
    ],
    options: [
      'Rule out prosthetic valve endocarditis permanently because TEE was negative and stop antibiotics after 7 days',
      'Perform cardiac gated CT angiography and/or 18F-FDG PET/CT (after high-fat low-carbohydrate myocardial suppression preparation) to detect periprosthetic inflammation, abscess, or pseudoaneurysm — a Major Duke-ISCVID imaging criterion',
      'Perform routine invasive coronary angiography to visualize prosthetic vegetations',
      'Order a single-photon bone scintigraphy scan (99mTc-PYP) to detect prosthetic endocarditis',
      'Wait 6 weeks before repeating echocardiography without additional imaging',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In prosthetic valve endocarditis (PVE), acoustic shadowing on TEE lowers sensitivity to ~70–80%. Both the 2023 ESC Infective Endocarditis Guidelines (Class I, Level B) and the 2023 Duke-ISCVID criteria elevate cardiac CT angiography (best for perivalvular abscess, pseudoaneurysm, fistula, dehiscence) and 18F-FDG PET/CT (high sensitivity for periprosthetic metabolic inflammation, especially >3 months after valve surgery, plus whole-body detection of silent septic emboli or occult colonic source in E. faecalis/S. gallolyticus!) to MAJOR imaging criteria. Also note that Enterococcus faecalis is now classified as a TYPICAL IE pathogen regardless of primary source under 2023 Duke-ISCVID!',
    incorrectOptionExplanations: {
      '0': 'A single equivocal TEE does not exclude PVE in a patient with mechanical AVR and persistent Enterococcus faecalis bacteraemia.',
      '2': 'Invasive angiography does not reliably visualize vegetations and risks dislodging aortic valve vegetations with catheters.',
      '3': '99mTc-PYP bone scintigraphy diagnoses ATTR cardiac amyloidosis, not prosthetic valve endocarditis.',
      '4': 'Delaying diagnosis of PVE for 6 weeks risks fatal root abscess, AV block, and embolic stroke.',
    },
    pathophysiology:
      'Activated macrophages and neutrophils infiltrating the infected prosthetic sewing ring avidly accumulate 18F-FDG, overcoming ultrasonic metallic shadowing that blinds TEE.',
    clinicalReasoning:
      'Mechanical AVR (4 years old) + 3/3 E. faecalis blood cultures + shadowed/equivocal TEE -> Cardiac CT and/or 18F-FDG PET/CT (Class I Major criterion) + colonoscopy workup for E. faecalis portal of entry.',
    clinicalManagementImplications:
      'Always prepare patients with a strict high-fat, zero/low-carbohydrate diet + fasting (± IV heparin) before cardiac 18F-FDG PET/CT to suppress physiological myocardial glucose uptake.',
    examinationPearl:
      '2023 Duke-ISCVID & ESC IE Upgrades: (1) 18F-FDG PET/CT and Cardiac CT are Class I MAJOR imaging criteria for PVE! (2) Enterococcus faecalis is now a TYPICAL pathogen (regardless of source)! (3) Remember >3 months post-op window for FDG-PET specificity (or use WBC-SPECT if <3 months)!',
    commonExaminationTrap:
      'Ruling out prosthetic valve endocarditis based solely on an acoustically shadowed TEE without ordering cardiac CT or 18F-FDG PET/CT.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'duke-iscvid-2023-ie-criteria', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['ct', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0643',
    batchId: 'phase-7a-batch-13',
    title: 'Urgent surgical indications and timing in left-sided native valve infective endocarditis (vegetation size & embolism)',
    category: 'Infective endocarditis',
    subcategory: 'Surgical indications and timing in infective endocarditis',
    learningObjective: 'Apply the 2023 ESC Infective Endocarditis surgical timing definitions (Emergency <24 h, Urgent 3–5 days) and embolism-prevention threshold: urgent surgery for left-sided vegetation ≥10 mm after ≥1 embolic episode despite appropriate antibiotics (Class I), or isolated vegetation ≥10 mm with severe valve dysfunction or other surgical indication.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '57-year-old man with Staphylococcus aureus mitral valve endocarditis, 15 mm mobile vegetation, and a small non-haemorrhagic embolic stroke.',
    medicalHistory: 'Started IV flucloxacillin 4 days ago; developed sudden right arm weakness yesterday; brain MRI shows small 1.2 cm left MCA cortical ischaemic infarct with NO haemorrhage.',
    clinicalExamination: 'Temp 37.9°C, BP 118/72 mmHg, HR 92 bpm, grade 3/6 pansystolic apical murmur, mild right hand pronator drift.',
    clinicalVignette:
      'A 57-year-old man with methicillin-susceptible Staphylococcus aureus native mitral valve infective endocarditis has been receiving targeted IV flucloxacillin for 4 days. Yesterday he developed mild right arm weakness; brain MRI confirms a small 1.2 cm acute ischaemic cortical infarct with NO intracranial haemorrhage and NO coma. Repeat TEE demonstrates a persistently large, highly mobile 15 mm anterior mitral leaflet vegetation with moderate-to-severe mitral regurgitation. Under the 2023 ESC Infective Endocarditis Guidelines, what is the optimal surgical timing?',
    investigations: [
      { label: 'TEE', value: '15 mm mobile anterior mitral leaflet vegetation with moderate-to-severe MR', abnormal: true },
      { label: 'Brain MRI', value: 'Small 1.2 cm acute non-haemorrhagic cortical ischaemic infarct; no haemorrhage', abnormal: true },
    ],
    options: [
      'Proceed with URGENT cardiac surgery (within 3–5 days) without delaying 4 weeks, because a ≥10 mm left-sided vegetation with recurrent/recent embolism is a Class I surgical indication and non-haemorrhagic ischaemic stroke without coma is NOT a contraindication to early surgery',
      'Delay cardiac surgery strictly for at least 4 weeks after any ischaemic stroke regardless of vegetation size',
      'Withhold surgery permanently because Staphylococcus aureus responds completely to 6 weeks of IV flucloxacillin',
      'Initiate therapeutic IV unfractionated heparin to shrink the mitral vegetation',
      'Switch to oral step-down amoxicillin-clavulanate immediately per POET criteria',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under the 2023 ESC Infective Endocarditis Guidelines, left-sided IE with a persistent vegetation ≥10 mm after ≥1 embolic episode despite appropriate antibiotic therapy (or ≥10 mm associated with severe valve stenosis/regurgitation) is a Class I indication for URGENT surgery (within 3–5 days). Critically, a non-haemorrhagic ischaemic stroke (in the absence of coma or severe devastating neurological damage) does NOT require delaying urgent surgery (Class I, Level B)! In contrast, INTRACRANIAL HAEMORRHAGE generally mandates delaying cardiac surgery for ≥1 month (Class IIa) unless life-saving emergency surgery is unavoidable.',
    incorrectOptionExplanations: {
      '1': 'The ≥4-week (≥1 month) surgical delay rule applies to INTRACRANIAL HAEMORRHAGE (or coma), NOT to a small non-haemorrhagic ischaemic stroke where early surgery prevents catastrophic recurrent embolism.',
      '2': 'Large (≥10 mm) mobile S. aureus mitral vegetations carry extremely high recurrent embolic and valve destruction risk despite appropriate antibiotics.',
      '3': 'Anticoagulation does not dissolve infectious vegetations and dramatically increases haemorrhagic transformation of septic brain infarcts (Class III unless independent indication).',
      '4': 'POET oral step-down applies ONLY to clinically stable patients after ≥10 days of IV therapy without abscess, uncontrolled infection, or surgical indications.',
    },
    pathophysiology:
      'Friable fibrin-platelet-bacterial vegetations ≥10 mm on the high-velocity mitral valve shear off into the systemic circulation; cardiopulmonary bypass heparinisation is relatively safe in small non-haemorrhagic infarcts compared to the high risk of fatal repeat embolism.',
    clinicalReasoning:
      'Left-sided IE + 15 mm vegetation (≥10 mm) + embolic ischaemic stroke (NO haemorrhage, NO coma) -> URGENT surgery (3–5 days, Class I) — do NOT delay 4 weeks!',
    clinicalManagementImplications:
      'Always obtain brain imaging before cardiac surgery in embolic IE to exclude asymptomatic intracranial haemorrhage or ruptured mycotic aneurysm.',
    examinationPearl:
      'IE + Stroke Surgical Timing (2023 ESC): Non-haemorrhagic ischaemic stroke (no coma) = DO NOT DELAY urgent surgery (Class I)! Intracranial HAEMORRHAGE = DELAY surgery ≥1 month (Class IIa)!',
    commonExaminationTrap:
      'Mistakenly applying the 4-week intracranial haemorrhage delay rule to a small non-haemorrhagic ischaemic stroke.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-2015-endocarditis-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0644',
    batchId: 'phase-7a-batch-13',
    title: 'SCAI cardiogenic shock staging (A–E) and DanGer Shock microaxial flow pump evidence in STEMI shock',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Cardiogenic shock classification and mechanical circulatory support',
    learningObjective: 'Classify cardiogenic shock using the 2022 SCAI SHOCK stages (A At risk, B Beginning, C Classic hypoperfusion, D Deteriorating, E Extremis) and distinguish routine IABP/VA-ECMO trial neutrality (IABP-SHOCK II, ECLS-SHOCK) from the survival benefit of microaxial flow pump (Impella CP) in selected STEMI-CS without hypoxic brain injury (DanGer Shock).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '63-year-old man with anterior STEMI complicated by SCAI Stage C/D cardiogenic shock without out-of-hospital cardiac arrest.',
    medicalHistory: 'Presented 2 hours after chest pain onset, awake and alert (no cardiac arrest); BP 78/52 mmHg on norepinephrine, lactate 4.8 mmol/L, LVEF 25%.',
    clinicalExamination: 'BP 78/52 mmHg on norepinephrine 0.25 mcg/kg/min, HR 116 bpm, mottled knees, cool extremities, bilateral crackles.',
    clinicalVignette:
      'A 63-year-old man presents 2 hours after onset of anterior STEMI without cardiac arrest. He is awake and alert (GCS 15) with BP 78/52 mmHg despite escalating norepinephrine, lactate 4.8 mmol/L (rising from 2.9 mmol/L), LVEF 25%, and oliguria (SCAI Stage D deteriorating cardiogenic shock). He is undergoing immediate culprit-only primary PCI of an occluded proximal LAD. Reviewing contemporary randomized trials of temporary mechanical circulatory support in STEMI cardiogenic shock, which statement is MOST accurate?',
    investigations: [
      { label: 'Shock Haemodynamics', value: 'BP 78/52 mmHg on escalating norepinephrine; lactate rising 2.9 -> 4.8 mmol/L; LVEF 25% (SCAI Stage D)', abnormal: true },
      { label: 'Neurological Status', value: 'GCS 15, no cardiac arrest / no hypoxic brain injury', abnormal: false },
    ],
    options: [
      'Routine intra-aortic balloon pump (IABP) placement significantly reduces 30-day mortality in STEMI cardiogenic shock (Class I)',
      'Routine upfront VA-ECMO in all STEMI cardiogenic shock patients reduced 30-day all-cause mortality in ECLS-SHOCK',
      'In the DanGer Shock trial (selected STEMI cardiogenic shock patients with LVEF <45% and NO comatose cardiac arrest), routine microaxial flow pump (Impella CP) reduced 180-day all-cause mortality vs standard care (45.8% vs 58.5%), albeit with higher rates of bleeding, limb ischaemia, and renal replacement therapy',
      'Immediate multivessel PCI of all non-culprit stenoses during the index STEMI shock procedure lowers 30-day mortality compared with culprit-only PCI',
      'High-dose dopamine is the preferred first-line vasopressor over norepinephrine in cardiogenic shock',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Understanding the modern STEMI cardiogenic shock trial landscape is essential: (1) IABP-SHOCK II showed NO mortality benefit for routine IABP (Class III in ESC 2023 ACS unless mechanical complication); (2) ECLS-SHOCK showed NO 30-day mortality benefit for routine upfront VA-ECMO with significantly more bleeding and vascular complications; (3) CULPRIT-SHOCK showed culprit-lesion-only PCI REDUCED 30-day death/RRT vs immediate multivessel PCI (Class I culprit-only); and (4) DanGer Shock (NEJM 2024) demonstrated for the first time a 12.7% absolute 180-day mortality reduction (45.8% vs 58.5%, HR 0.74, NNT 8) with a microaxial flow pump (Impella CP) in strictly selected STEMI-CS patients (LVEF <45%, lactate ≥2.5 mmol/L, NO comatose OHCA / no RV-predominant shock), balanced against higher bleeding, limb ischaemia, haemolysis, and RRT.',
    incorrectOptionExplanations: {
      '0': 'IABP-SHOCK II showed no 30-day or 6-year survival benefit; routine IABP in STEMI shock is Class III (reserved only for mechanical complications like acute VSR or papillary muscle rupture).',
      '1': 'ECLS-SHOCK (NEJM 2023) was neutral for 30-day mortality (47.8% vs 49.0%) and increased moderate-to-severe bleeding and peripheral ischaemic complications.',
      '3': 'CULPRIT-SHOCK proved the opposite: culprit-only PCI during index STEMI shock reduced 30-day death/RRT (45.9% vs 55.4%) and is Class I.',
      '4': 'SOAP-II showed dopamine increased arrhythmias and mortality in cardiogenic shock; norepinephrine is the first-line vasopressor.',
    },
    pathophysiology:
      'An axial transvalvular LV-to-aorta flow pump actively unloads LV end-diastolic volume and pressure (lowering wall stress and myocardial oxygen demand) while augmenting systemic perfusion without raising LV afterload as VA-ECMO does.',
    clinicalReasoning:
      'STEMI SCAI-D shock (awake, LVEF 25%, no OHCA) -> Culprit-only PCI (CULPRIT-SHOCK) + Norepinephrine (SOAP-II) + No routine IABP/ECMO -> Microaxial LV unloading (DanGer Shock) is the sole MCS trial showing mortality benefit in this exact phenotype!',
    clinicalManagementImplications:
      'Strict patient selection (excluding comatose post-arrest patients) and meticulous vascular access/anticoagulation protocols are vital to replicate DanGer Shock outcomes without excessive bleeding or limb ischaemia.',
    examinationPearl:
      'STEMI Cardiogenic Shock Trial Quartet: CULPRIT-SHOCK (Culprit-only PCI WINS) | IABP-SHOCK II (Neutral -> Class III) | ECLS-SHOCK (Routine VA-ECMO Neutral) | DanGer Shock (Impella CP WINS 180-d mortality in non-comatose STEMI-CS, +bleeding/limb/RRT)!',
    commonExaminationTrap:
      'Recommending routine IABP, immediate multivessel PCI, or dopamine in STEMI cardiogenic shock.',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-danger-shock', 'trial-culprit-shock', 'study-iabp-shock-ii-2012'],
    relatedModuleLinks: ['haemodynamics', 'angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0645',
    batchId: 'phase-7a-batch-13',
    title: 'Intermediate-high risk acute pulmonary embolism: risk stratification and anticoagulation vs systemic lysis',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Acute pulmonary embolism management',
    learningObjective: 'Distinguish intermediate-high risk acute PE (haemodynamically stable, sPESI ≥1, RV dysfunction on echo/CT AND elevated troponin) from high-risk PE: treat initially with parenteral anticoagulation (LMWH preferred over UFH unless imminent lysis) and close ICU/HDU monitoring for rescue reperfusion rather than routine upfront full-dose systemic thrombolysis.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '68-year-old woman with acute bilateral proximal pulmonary embolism, RV strain, and elevated troponin, normotensive.',
    medicalHistory: 'Knee arthroscopy 3 weeks ago; sudden dyspnoea and pleuritic chest pain; sPESI score 2.',
    clinicalExamination: 'BP 118/74 mmHg, HR 112 bpm, SpO2 91% on 4 L/min O2, elevated JVP, clear lungs.',
    clinicalVignette:
      'A 68-year-old woman presents with acute dyspnoea 3 weeks after knee arthroscopy. CT pulmonary angiography confirms large bilateral saddle/proximal pulmonary emboli with an RV/LV diameter ratio of 1.3. High-sensitivity troponin T is 68 ng/L (elevated) and NT-proBNP is 2,400 ng/L. Her blood pressure is 118/74 mmHg, heart rate 112 bpm, SpO2 91% on 4 L/min oxygen, and serum lactate is 1.4 mmol/L. Under the 2019 ESC Acute PE Guidelines, how is her risk classified and what is the recommended initial management?',
    investigations: [
      { label: 'CTPA & Echo', value: 'Bilateral proximal PE; RV/LV ratio 1.3, dilated hypokinetic RV', abnormal: true },
      { label: 'Biomarkers & Vitals', value: 'BP 118/74 mmHg, HR 112 bpm, hs-cTnT 68 ng/L, NT-proBNP 2,400 ng/L, lactate 1.4 mmol/L', abnormal: true },
    ],
    options: [
      'High-risk PE; administer immediate full-dose systemic alteplase 100 mg IV',
      'Low-risk PE; discharge directly from the emergency department on apixaban',
      'Intermediate-low risk PE; admit to a general ward without telemetry',
      'Intermediate-high risk PE; initiate immediate therapeutic anticoagulation (LMWH or UFH) with close haemodynamic monitoring for rescue reperfusion (thrombolysis or catheter-directed therapy) ONLY if haemodynamic decompensation occurs — routine upfront systemic thrombolysis is NOT recommended (Class III)',
      'Insert an inferior vena cava (IVC) filter instead of initiating anticoagulation',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'This patient is NORMOTENSIVE (BP 118/74 mmHg — not high-risk shock/hypotension) with sPESI ≥1 PLUS BOTH RV dysfunction (RV/LV 1.3) AND elevated myocardial injury biomarkers (hs-cTnT 68 ng/L), placing her in the INTERMEDIATE-HIGH RISK PE category. In PEITHO, routine upfront full-dose systemic tenecteplase prevented early decompensation (2.6% vs 5.6%) ONLY at the cost of a 5-fold increase in major bleeding (11.5%) and 10-fold increase in haemorrhagic stroke (2.0%), with NO mortality reduction. Therefore, the 2019 ESC Acute PE Guidelines give Class III (NOT recommended) to routine primary systemic thrombolysis in intermediate-high risk PE, recommending immediate parenteral anticoagulation (LMWH/UFH) and close HDU/ICU monitoring for rescue reperfusion if overt haemodynamic decompensation develops.',
    incorrectOptionExplanations: {
      '0': 'High-risk PE requires cardiac arrest, obstructive shock (SBP <90 with end-organ hypoperfusion), or persistent hypotension (SBP <90 or drop ≥40 mmHg for >15 min).',
      '1': 'sPESI ≥1 with RV dilatation and elevated troponin excludes low-risk outpatient discharge.',
      '2': 'Intermediate-low risk has EITHER RV dysfunction OR elevated troponin (or neither with sPESI ≥1); having BOTH defines intermediate-high risk requiring close telemetry/HDU monitoring.',
      '4': 'IVC filters are reserved strictly for absolute contraindications to anticoagulation or recurrent PE despite therapeutic anticoagulation (Class III for routine use).',
    },
    pathophysiology:
      'Abrupt pulmonary arterial obstruction spikes RV afterload and wall tension, causing RV ischaemia (troponin release) and leftward septal bowing that threatens LV preload if further decompensation occurs.',
    clinicalReasoning:
      'Normotensive PE + sPESI ≥1 + RV/LV >1.0 + Positive troponin = Intermediate-High Risk PE -> Anticoagulation + close monitoring for rescue reperfusion; NO routine full-dose systemic lysis (PEITHO, Class III)!',
    clinicalManagementImplications:
      'Avoid aggressive IV fluid boluses (>500 mL) in acute PE with RV dilatation because RV overdistension worsens leftward septal shift and precipitates obstructive shock.',
    examinationPearl:
      'ESC Acute PE Risk Matrix: High risk (Shock/SBP <90) = Immediate Systemic Lysis (Class I)! Intermediate-HIGH (Normotensive + RV strain + Troponin+) = Anticoagulate + Monitor closely for rescue lysis/CDT (Routine lysis = Class III per PEITHO)! Avoid large fluid boluses!',
    commonExaminationTrap:
      'Administering routine upfront full-dose systemic thrombolysis to a normotensive intermediate-high risk PE patient (or giving 2 L normal saline boluses to a dilated RV).',
    guidelineIds: [
      { id: 'esc-2019-acute-pe', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0646',
    batchId: 'phase-7a-batch-13',
    title: 'DOAC reversal agents: idarucizumab for dabigatran vs andexanet alfa / 4F-PCC for Factor Xa inhibitors',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Anticoagulant reversal and bleeding emergencies',
    learningObjective: 'Select the correct specific reversal strategy for life-threatening DOAC-associated bleeding: idarucizumab (5 g IV) for dabigatran, and andexanet alfa (or 4-factor prothrombin complex concentrate [4F-PCC] if unavailable) for apixaban/rivaroxaban—avoiding vitamin K or fresh frozen plasma for DOAC reversal.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '74-year-old man on dabigatran 150 mg BID presenting with acute life-threatening intracranial haemorrhage.',
    medicalHistory: 'Non-valvular atrial fibrillation; last dose of dabigatran taken 3 hours ago; CT head shows 25 mL acute parenchymal haematoma.',
    clinicalExamination: 'BP 168/92 mmHg, HR 88 bpm (AF), GCS 12, left hemiparesis.',
    clinicalVignette:
      'A 74-year-old man taking dabigatran 150 mg twice daily for atrial fibrillation presents with sudden left hemiparesis and GCS 12. Urgent non-contrast CT head reveals an acute 25 mL right basal ganglia haemorrhage. His last dose of dabigatran was 3 hours ago. Labs show a prolonged dilute thrombin time (dTT) and aPTT of 64 seconds, INR 1.3, and eGFR 52 mL/min/1.73m². What is the immediate specific reversal treatment of choice?',
    investigations: [
      { label: 'CT Head', value: '25 mL acute right basal ganglia intracerebral haemorrhage', abnormal: true },
      { label: 'Coagulation', value: 'dTT markedly prolonged, aPTT 64 s, INR 1.3; last dabigatran dose 3 hours ago', abnormal: true },
    ],
    options: [
      'Administer intravenous vitamin K 10 mg plus fresh frozen plasma (FFP)',
      'Administer protamine sulfate 50 mg IV slowly',
      'Administer idarucizumab 5 g IV (two consecutive 2.5 g boluses/infusions) immediately to specifically neutralize dabigatran',
      'Administer andexanet alfa bolus followed by 2-hour infusion',
      'Administer tranexamic acid alone and wait 24 hours for renal clearance',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Idarucizumab is a humanized monoclonal antibody fragment (Fab) that binds dabigatran with ~350-fold higher affinity than thrombin, completely reversing its anticoagulant effect within minutes (RE-VERSE AD trial). For life-threatening bleeding (such as intracranial haemorrhage) or emergency surgery in dabigatran-treated patients, idarucizumab 5 g IV (two 2.5 g vials given consecutively) is the Class I specific antidote. Conversely, andexanet alfa (or 4-factor PCC) is used for Factor Xa inhibitors (apixaban, rivaroxaban, edoxaban) — andexanet alfa has ZERO effect on dabigatran.',
    incorrectOptionExplanations: {
      '0': 'Vitamin K and FFP reverse warfarin (vitamin K-dependent factor deficiency), NOT direct thrombin inhibitors like dabigatran.',
      '1': 'Protamine sulfate neutralizes unfractionated heparin (and partially LMWH), NOT dabigatran.',
      '3': 'Andexanet alfa is a recombinant decoy Factor Xa molecule for apixaban/rivaroxaban reversal; it does not bind dabigatran (a direct Factor IIa/thrombin inhibitor).',
      '4': 'Waiting 24 hours for renal clearance during expanding acute intracerebral haemorrhage is fatal; immediate specific reversal with idarucizumab is mandatory.',
    },
    pathophysiology:
      'Idarucizumab irreversibly sequesters both free and thrombin-bound dabigatran in a 1:1 stoichiometric complex, rapidly restoring normal thrombin generation without prothrombotic intrinsic activity.',
    clinicalReasoning:
      'Life-threatening ICH on dabigatran (Factor IIa inhibitor, last dose 3 h ago, high dTT/aPTT) -> Immediate Idarucizumab 5 g IV (2 × 2.5 g)!',
    clinicalManagementImplications:
      'If last dabigatran ingestion was within 2 hours, activated charcoal can also reduce absorption; if idarucizumab is somehow unavailable, haemodialysis removes ~60% of dabigatran because it is only ~35% protein-bound (unlike apixaban/rivaroxaban, which are NOT dialysable).',
    examinationPearl:
      'Anticoagulant Antidote Map: Dabigatran (IIa) -> IDARUCIZUMAB 5 g IV (and dialysable!). Apixaban/Rivaroxaban (Xa) -> ANDEXANET ALFA (or 4F-PCC; NOT dialysable!). Warfarin -> 4F-PCC + IV Vitamin K! UFH -> Protamine!',
    commonExaminationTrap:
      'Confusing idarucizumab (dabigatran) with andexanet alfa (apixaban/rivaroxaban), or giving vitamin K for DOAC bleeding.',
    guidelineIds: [
      { id: 'ehra-2021-noac-guide', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'esc-2024-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0647',
    batchId: 'phase-7a-batch-13',
    title: 'Gorlin equation calculation of aortic valve area and pitfalls in low-flow states',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Valvular haemodynamics and Gorlin formula',
    learningObjective: 'Calculate invasive aortic valve area using the Gorlin equation (AVA = [CO / (SEP × HR)] / [44.3 × √ΔPmean]) and recognize that the Gorlin formula is flow-dependent (underestimating true anatomical orifice area in low-flow states) and overestimates stenosis when concomitant aortic regurgitation is present if Fick/thermodilution forward CO is used.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '77-year-old man undergoing invasive left/right heart catheterisation for discordant aortic stenosis.',
    medicalHistory: 'Hypertension, calcific aortic valve, poor acoustic windows on TTE; no aortic regurgitation.',
    clinicalExamination: 'BP 130/74 mmHg, HR 60 bpm, harsh late-peaking systolic murmur at right upper sternal border.',
    clinicalVignette:
      'A 77-year-old man with poor echocardiographic windows and NO aortic regurgitation undergoes simultaneous left ventricular and ascending aortic pressure pullback catheterisation. Measured haemodynamics are: Fick cardiac output = 4.8 L/min (4,800 mL/min), heart rate = 60 bpm, systolic ejection period (SEP) = 0.30 seconds/beat, and simultaneous LV–aortic mean pressure gradient = 36 mmHg. Using the Gorlin equation (AVA = [CO / (HR × SEP)] / [44.3 × √Mean Gradient]), what is his calculated aortic valve area?',
    investigations: [
      { label: 'Catheterisation Data', value: 'CO 4,800 mL/min, HR 60 bpm, SEP 0.30 s/beat, Mean LV–Ao gradient 36 mmHg, no AR', abnormal: true },
    ],
    options: [
      '0.50 cm²',
      '0.75 cm²',
      '1.00 cm²',
      '1.35 cm²',
      '1.60 cm²',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Step-by-step Gorlin calculation:\n1. Systolic flow per second (transvalvular flow rate) = CO / (HR × SEP) = 4,800 mL/min / (60 beats/min × 0.30 s/beat) = 4,800 / 18 = 266.7 mL/s.\n2. Denominator = 44.3 × √(Mean Gradient) = 44.3 × √36 = 44.3 × 6 = 265.8.\n3. Gorlin AVA = 266.7 / 265.8 ≈ 1.00 cm² (borderline severe aortic stenosis — right at the 1.0 cm² cutoff!).\nNote also the classic Hakki shortcut (AVA ≈ CO [L/min] / √Mean Gradient = 4.8 / 6 = 0.80 cm², which works best when HR × SEP ≈ 22.6; here HR × SEP = 18 because HR is 60 bpm, so the exact Gorlin formula gives 1.00 cm²!).',
    incorrectOptionExplanations: {
      '0': '0.50 cm² would require half the cardiac output (2.4 L/min) or a 4-fold higher gradient (144 mmHg).',
      '1': '0.75–0.80 cm² is the approximate Hakki shortcut estimate (4.8 / √36 = 0.80), which underestimates AVA when heart rate is slow (60 bpm, HR × SEP = 18 instead of ~22.6).',
      '3': '1.35 cm² overestimates the orifice area for a mean gradient of 36 mmHg at CO 4.8 L/min.',
      '4': '1.60 cm² corresponds to mild-to-moderate AS with a much lower mean gradient (~14 mmHg at this flow).',
    },
    pathophysiology:
      'The Gorlin equation applies the Torricelli hydraulic orifice principle to pulsatile flow during the systolic ejection period, relating valve area directly to systolic flow rate and inversely to the square root of the mean transvalvular pressure gradient.',
    clinicalReasoning:
      'Flow rate = 4,800 / (60 × 0.30) = 4,800 / 18 = 266.7 mL/s. Denominator = 44.3 × √36 = 265.8. AVA = 266.7 / 265.8 = 1.00 cm²!',
    clinicalManagementImplications:
      'Always use the exact Gorlin formula rather than the Hakki approximation during bradycardia (<65 bpm) or tachycardia (>95 bpm), and remember that forward Fick CO underestimates total transaortic flow (and therefore artificially shrinks calculated AVA) when significant aortic regurgitation coexists.',
    examinationPearl:
      'Gorlin AVA Formula: AVA = [CO (mL/min) / (HR × SEP)] / [44.3 × √ΔPmean]! (For Mitral Valve: use DFP instead of SEP and constant 37.7 instead of 44.3!) Hakki shortcut (CO / √ΔP) fails at slow or fast heart rates!',
    commonExaminationTrap:
      'Using the Hakki shortcut (4.8 / 6 = 0.80 cm²) when exact HR and SEP are supplied in a bradycardic patient.',
    guidelineIds: [
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0648',
    batchId: 'phase-7a-batch-13',
    title: 'Invasive haemodynamic differentiation of constrictive pericarditis vs restrictive cardiomyopathy',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Constrictive vs restrictive invasive haemodynamics',
    learningObjective: 'Differentiate constrictive pericarditis from restrictive cardiomyopathy on simultaneous LV/RV catheterisation using ventricular interdependence (discordant inspiratory RV peak systolic pressure rise + LV peak systolic pressure fall, Systolic Area Index >1.1) rather than relying solely on the non-specific dip-and-plateau (square root) sign.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old man with prior mediastinal radiotherapy undergoing simultaneous LV/RV haemodynamic catheterisation.',
    medicalHistory: 'Hodgkin lymphoma treated with mantle radiation 18 years ago; progressive ascites, elevated JVP, LVEF 58%.',
    clinicalExamination: 'BP 110/72 mmHg, HR 86 bpm, JVP 15 cm with prominent y descent, hepatomegaly.',
    clinicalVignette:
      'A 64-year-old man with prior chest radiotherapy undergoes simultaneous high-fidelity left and right ventricular pressure catheterisation for right heart failure with preserved LVEF (58%). Both LV and RV tracings display a "dip-and-plateau" (square root) diastolic waveform, LVEDP is 22 mmHg, RVEDP is 21 mmHg, and RVSP is 42 mmHg. During deep inspiration, peak RV systolic pressure RISES from 42 to 48 mmHg while peak LV systolic pressure FALLS from 112 to 98 mmHg (Systolic Area Index = 1.28). What is the definitive haemodynamic diagnosis?',
    investigations: [
      { label: 'Diastolic Pressures', value: 'LVEDP 22 mmHg, RVEDP 21 mmHg (equalised within 1 mmHg); dip-and-plateau morphology', abnormal: true },
      { label: 'Respiratory Dynamics', value: 'Inspiration: RV peak systolic pressure RISES (+6 mmHg) while LV peak systolic pressure FALLS (-14 mmHg); Systolic Area Index 1.28 (>1.1)', abnormal: true },
    ],
    options: [
      'Constrictive pericarditis — discordant respiratory RV/LV peak systolic pressure changes (ventricular interdependence) with Systolic Area Index >1.1 have >95% sensitivity and specificity for constriction over restriction',
      'Restrictive cardiomyopathy — because the dip-and-plateau sign is pathognomonic for myocardial restriction',
      'Cardiac tamponade — because LVEDP and RVEDP are equalised and y descent is prominent',
      'Severe group 1 pulmonary arterial hypertension — because RVSP is 42 mmHg',
      'Severe tricuspid stenosis — because inspiration increases RV systolic pressure',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Classic static criteria (dip-and-plateau / square-root sign, LVEDP ≈ RVEDP within 5 mmHg, RVEDP/RVSP >1/3, RVSP <50 mmHg) overlap significantly between constrictive pericarditis and restrictive cardiomyopathy (up to 25% misclassification). The GOLD-STANDARD invasive discriminator is dynamic RESPIRATORY VENTRICULAR INTERDEPENDENCE: in constrictive pericarditis, the rigid pericardium isolates the heart from intrathoracic pressure swings AND fixes total cardiac volume, so during inspiration LV filling drops (falling LV systolic pressure) while the septum shifts leftward allowing increased RV filling (RISING RV systolic pressure) — i.e., DISCORDANT LV/RV systolic pressures and a Systolic Area Index (ratio of RV/LV systolic pressure-time area in inspiration vs expiration) >1.1 (sensitivity 97%, specificity 100%). In restrictive cardiomyopathy, LV and RV systolic pressures move CONCORDANTLY (both fall during inspiration)!',
    incorrectOptionExplanations: {
      '1': 'Both constriction and restriction produce a dip-and-plateau diastolic waveform; restriction shows CONCORDANT respiratory LV and RV systolic pressure changes (both drop together on inspiration).',
      '2': 'Cardiac tamponade features an ABSENT/blunted y descent (unimpeded early diastolic emptying is blocked by fluid), whereas constriction shows a steep prominent y descent (Friedreich sign).',
      '3': 'RVSP of 42 mmHg is mildly elevated (typical of constriction, which usually has RVSP <50 mmHg; restriction often has RVSP >50–55 mmHg).',
      '4': 'Tricuspid stenosis causes an elevated RA–RV diastolic gradient without equalised LV/RV diastolic pressures or ventricular interdependence.',
    },
    pathophysiology:
      'Dissociation of intrathoracic and intracardiac pressures reduces the pulmonary vein–LA filling gradient during inspiration, shifting the interventricular septum toward the LV inside a fixed-volume pericardial shell.',
    clinicalReasoning:
      'Prior chest radiation + LVEDP ≈ RVEDP + prominent y descent + DISCORDANT inspiratory LV (down) vs RV (up) systolic pressures (SAI 1.28 >1.1) = Constrictive Pericarditis!',
    clinicalManagementImplications:
      'Radiation-induced constrictive pericarditis frequently coexists with radiation myocardial fibrosis/coronary/valvular disease; evaluate surgical risk carefully before pericardiectomy.',
    examinationPearl:
      'Constriction vs Restriction Cath Gold Standard: CONSTRICTION = DISCORDANT inspiratory LV/RV peak systolic pressures (LV drops, RV rises -> Systolic Area Index >1.1)! RESTRICTION = CONCORDANT (both LV and RV drop together on inspiration)! Dip-and-plateau occurs in BOTH!',
    commonExaminationTrap:
      'Relying on the dip-and-plateau sign alone (present in both constriction and restriction) or mistaking tamponade (blunted y descent) for constriction (steep y descent).',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0649',
    batchId: 'phase-7a-batch-13',
    title: 'Exercise right heart catheterisation haemodynamic criteria for occult HFpEF and exercise pulmonary hypertension',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Exercise invasive haemodynamics and HFpEF diagnosis',
    learningObjective: 'Apply exercise right heart catheterisation criteria (2022 ESC/ERS PH & HFA-PEFF consensus): occult HFpEF is confirmed by supine exercise PAWP ≥25 mmHg AND a PAWP/CO slope >2 mmHg/L/min, whereas exercise pulmonary hypertension is defined by an mPAP/CO slope >3 mmHg/L/min.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '67-year-old woman with unexplained exertional dyspnoea, normal resting PAWP, and intermediate HFA-PEFF score.',
    medicalHistory: 'Hypertension, obesity (BMI 33 kg/m²), LVEF 62%, resting NT-proBNP 110 ng/L (low due to obesity), HFA-PEFF score 3.',
    clinicalExamination: 'BP 138/82 mmHg, HR 72 bpm, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 67-year-old woman with obesity and hypertension presents with unexplained exertional dyspnoea. Echocardiography shows LVEF 62% and mild LA enlargement (HFA-PEFF score 3 — intermediate probability). Resting supine right heart catheterisation shows normal pressures: mPAP 18 mmHg, PAWP 11 mmHg, and cardiac output 5.0 L/min. During supine cycle ergometry at peak exercise (60 W), her cardiac output rises to 10.0 L/min (ΔCO = +5.0 L/min), mPAP rises to 42 mmHg (ΔmPAP = +24 mmHg), and PAWP rises steeply to 29 mmHg (ΔPAWP = +18 mmHg). How should these exercise haemodynamics be interpreted?',
    investigations: [
      { label: 'Resting Supine RHC', value: 'mPAP 18 mmHg, PAWP 11 mmHg, CO 5.0 L/min (all normal at rest)', abnormal: false },
      { label: 'Peak Supine Exercise RHC', value: 'mPAP 42 mmHg (mPAP/CO slope 4.8 mmHg/L/min), PAWP 29 mmHg (PAWP/CO slope 3.6 mmHg/L/min), CO 10.0 L/min', abnormal: true },
    ],
    options: [
      'Normal physiological exercise response because cardiac output doubled from 5 to 10 L/min',
      'Pre-capillary exercise pulmonary arterial hypertension because PAWP was normal at rest',
      'Diagnostic of occult HFpEF (post-capillary exercise pulmonary hypertension) because supine exercise PAWP reached ≥25 mmHg (29 mmHg) with an abnormal PAWP/CO slope >2.0 mmHg/L/min (3.6 mmHg/L/min) and mPAP/CO slope >3.0 mmHg/L/min (4.8 mmHg/L/min)',
      'Inconclusive study because resting PAWP must exceed 18 mmHg to diagnose HFpEF',
      'Primary chronotropic incompetence without left ventricular diastolic abnormality',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Many patients with early or obese HFpEF have normal natriuretic peptides and normal resting filling pressures (PAWP <15 mmHg), manifesting pathologically steep left atrial pressure rises ONLY during exertion. Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines and HFA-PEFF consensus, supine exercise RHC definitively diagnoses occult HFpEF when peak exercise PAWP reaches ≥25 mmHg (here 29 mmHg) and the PAWP/CO slope exceeds >2.0 mmHg/L/min (here [29 − 11] / [10 − 5] = 18 / 5 = 3.6 mmHg/L/min!). Furthermore, an mPAP/CO slope >3.0 mmHg/L/min (here 24 / 5 = 4.8 mmHg/L/min) defines exercise pulmonary hypertension—specifically post-capillary exercise PH driven by HFpEF.',
    incorrectOptionExplanations: {
      '0': 'In healthy adults during exercise, PAWP stays <25 mmHg (PAWP/CO slope ≤2.0 mmHg/L/min) and mPAP/CO slope stays ≤3.0 mmHg/L/min.',
      '1': 'Pre-capillary exercise PH requires mPAP/CO slope >3.0 mmHg/L/min WITH a normal PAWP/CO slope ≤2.0 mmHg/L/min; here PAWP surged to 29 mmHg (slope 3.6).',
      '3': 'Normal resting PAWP (<15 mmHg) is common in early HFpEF and is the exact indication for invasive exercise RHC.',
      '4': 'Even if heart rate response were blunted, a surge in PAWP to 29 mmHg with PAWP/CO slope 3.6 mmHg/L/min directly proves severe LV diastolic stiffness/HFpEF.',
    },
    pathophysiology:
      'Impaired LV active relaxation and increased passive myocardial chamber stiffness prevent the left ventricle from accommodating increased venous return during exercise without an abrupt surge in LA and pulmonary venous pressures.',
    clinicalReasoning:
      'Rest PAWP 11 -> Exercise PAWP 29 (≥25 mmHg) & PAWP/CO slope = (29−11)/(10−5) = 3.6 (>2.0) + mPAP/CO slope = 4.8 (>3.0) -> Gold-standard diagnosis of occult HFpEF / post-capillary exercise PH!',
    clinicalManagementImplications:
      'Initiate SGLT2 inhibitor therapy (Class I in HFpEF), targeted weight/cardiometabolic management (GLP-1 RA/GIP-GLP-1 RA in obese HFpEF), and loop diuretics for exertional congestion; do NOT prescribe PAH vasodilators.',
    examinationPearl:
      'Exercise RHC Magic Slopes (2022 ESC/ERS & HFA-PEFF): Exercise PH = mPAP/CO slope >3.0 mmHg/L/min! Occult HFpEF (Post-capillary) = Supine Exercise PAWP ≥25 mmHg AND PAWP/CO slope >2.0 mmHg/L/min! (Remember "3 for mPAP, 2 for PAWP, 25 for peak PAWP"!)',
    commonExaminationTrap:
      'Ruling out HFpEF because resting PAWP (11 mmHg) and resting NT-proBNP (110 ng/L in obesity) are normal.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'ers-2017-exercise-haemodynamics', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0650',
    batchId: 'phase-7a-batch-13',
    title: 'Oximetry run step-up localisation and Qp/Qs calculation in left-to-right intracardiac shunts',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Oximetry runs and shunt quantification (Qp/Qs)',
    learningObjective: 'Localise a left-to-right shunt from a right heart oximetry run (significant step-up ≥7–8% from SVC to RA = ASD/PAPVR; ≥5% from RA to RV = VSD/coronary fistula; ≥5% from RV to PA = PDA/AP window) and calculate Qp/Qs using the Fick saturation ratio (SaO2 − MVO2) / (SpvO2 − SpaO2) with Flamm mixed venous formula.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '42-year-old woman evaluated for right ventricular enlargement with a right heart oximetry run.',
    medicalHistory: 'Mild exertional fatigue, fixed split S2 on auscultation, normal pulmonary vascular resistance (1.4 WU).',
    clinicalExamination: 'BP 118/72 mmHg, HR 72 bpm, fixed widely split S2, grade 2/6 pulmonary flow murmur.',
    clinicalVignette:
      'A 42-year-old woman with right ventricular dilatation undergoes a diagnostic right heart catheterisation oximetry run. Measured oxygen saturations are: SVC = 68%, IVC = 72%, Right Atrium = 84%, Right Ventricle = 84%, Pulmonary Artery = 84%, and Femoral Artery (SaO2) = 99% (assumed pulmonary venous SpvO2 = 99%). Using the Flamm formula for mixed venous saturation (MVO2 = [3 × SVC + 1 × IVC] / 4) and the Fick shunt ratio Qp/Qs = (SaO2 − MVO2) / (SpvO2 − SpaO2), what is the anatomical shunt level and Qp/Qs ratio?',
    investigations: [
      { label: 'Oximetry Run', value: 'SVC 68%, IVC 72%, RA 84%, RV 84%, PA 84%, Arterial (SaO2 = SpvO2) 99%', abnormal: true },
      { label: 'Pulmonary Resistance', value: 'PVR 1.4 WU, mPAP 20 mmHg', abnormal: false },
    ],
    options: [
      'Ventricular-level shunt (VSD) with Qp/Qs = 1.2 : 1 (no closure indicated)',
      'Patent ductus arteriosus (PA-level shunt) with Qp/Qs = 1.5 : 1',
      'Atrial-level left-to-right shunt (ASD / PAPVR, large step-up from mixed venous 69% to RA 84%) with Qp/Qs = 2.0 : 1 — meeting haemodynamic threshold (Qp/Qs ≥1.5:1 with RV overload and PVR <3 WU) for closure',
      'Atrial-level shunt with Qp/Qs = 3.5 : 1 indicating irreversible Eisenmenger physiology',
      'No significant shunt — normal physiological streaming between IVC and RA',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Step-by-step oximetry calculation:\n1. Mixed venous O2 saturation (Flamm formula — mandatory when a shunt enters the RA!) = (3 × SVC + 1 × IVC) / 4 = (3 × 68% + 72%) / 4 = (204 + 72) / 4 = 276 / 4 = 69%.\n2. Step-up localisation: Saturation jumps by +15% from mixed venous (69%) to Right Atrium (84%) (far exceeding the ≥7–8% atrial step-up threshold), with no further step-up in RV (84%) or PA (84%) -> Atrial-level shunt (ASD, or anomalous pulmonary venous drainage).\n3. Shunt ratio: Qp/Qs = (SaO2 − MVO2) / (SpvO2 − SpaO2) = (99 − 69) / (99 − 84) = 30 / 15 = 2.0 : 1!\nBecause Qp/Qs is ≥1.5:1 with RV volume overload and low PVR (<3 WU), closure (transcatheter device for suitable secundum ASD, or surgical for primum/sinus venosus/unroofed CS) is Class I indicated.',
    incorrectOptionExplanations: {
      '0': 'The step-up occurs at the RA (69% -> 84%), not between RA and RV (84% -> 84%), and Qp/Qs is 2.0:1, not 1.2:1.',
      '1': 'A PDA produces a step-up between RV and PA (≥5%), whereas RV and PA saturations are identical here (84%).',
      '3': 'Qp/Qs is 30/15 = 2.0:1 (not 3.5:1), and PVR is normal (1.4 WU), far from Eisenmenger physiology.',
      '4': 'A 15% oxygen step-up from 69% to 84% into the RA is definitively pathological (threshold ≥7–8%).',
    },
    pathophysiology:
      'Oxygenated left atrial blood shunts across the atrial septum into the right atrium during diastole, raising RA, RV, and PA oxygen saturations equally and volume-overloading the right heart.',
    clinicalReasoning:
      'Flamm MVO2 = (3×68 + 72)/4 = 69%. Step-up 69% -> 84% at RA (+15%) = Atrial shunt. Qp/Qs = (99−69)/(99−84) = 30/15 = 2.0:1 -> Closure indicated!',
    clinicalManagementImplications:
      'Always verify pulmonary venous drainage (sinus venosus ASD + PAPVR) by TEE/CMR/CT before assuming an atrial step-up is a simple device-closable secundum ASD.',
    examinationPearl:
      'Oximetry Run Formulas: Flamm MVO2 = (3×SVC + 1×IVC) / 4! Qp/Qs = (SaO2 − MVO2) / (SpvO2 − SpaO2)! Step-up thresholds: SVC->RA ≥7–8% (ASD/PAPVR), RA->RV ≥5% (VSD), RV->PA ≥5% (PDA)!',
    commonExaminationTrap:
      'Using simple average (SVC+IVC)/2 instead of the 3:1 Flamm formula, or inverting the Qp/Qs numerator and denominator.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),
];
