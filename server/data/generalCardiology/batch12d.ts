/**
 * Phase 7A General Cardiology Question Bank — Batch 12D (GC-0589 to GC-0600)
 * Categories: Pericardial diseases and myocarditis (3), Aortic and peripheral vascular diseases (1),
 * Cardiovascular disease in pregnancy (1), Cardio-oncology (1), Infective endocarditis (2),
 * Cardiac emergencies and critical care (1), Cardiovascular pharmacology (1),
 * Haemodynamics and cardiac catheterisation (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_12D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0589',
    batchId: 'phase-7a-batch-12',
    title: 'Post-cardiac injury syndrome (Dressler syndrome / post-pericardiotomy syndrome): colchicine prophylaxis and management',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Post-cardiac injury syndromes (PCIS)',
    learningObjective: 'Diagnose post-cardiac injury syndrome (fever, pleuritic pain, pericardial/pleural effusion, elevated CRP occurring 1–6 weeks after cardiac surgery, MI, or ablation) and prescribe aspirin/NSAID + colchicine (avoiding corticosteroids first-line), recognizing perioperative colchicine prophylaxis (COPPS/COPPS-2).',
    difficulty: 'Foundation',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '64-year-old man presenting 3 weeks after uncomplicated surgical aortic valve replacement with fever, pleuritic chest pain, and left pleural effusion.',
    medicalHistory: 'Uncomplicated bioprosthetic SAVR 21 days ago; blood cultures negative × 3, TOE shows completely normal prosthesis without vegetation.',
    clinicalExamination: 'Temp 38.1°C, BP 124/76 mmHg, HR 92 bpm, audible pericardial friction rub, dullness at left lung base, no tamponade.',
    clinicalVignette:
      'Three weeks after uncomplicated surgical aortic valve replacement, a 64-year-old man develops low-grade fever (38.1°C), pleuritic retrosternal chest pain relieved by leaning forward, CRP 118 mg/L, a small-to-moderate 12 mm circumferential pericardial effusion without tamponade, and a left-sided exudative pleural effusion. Three sets of blood cultures are sterile and transoesophageal echocardiography confirms a normal functioning bioprosthesis without vegetations or root abscess. What is the most likely diagnosis and optimal first-line therapy?',
    investigations: [
      { label: 'Labs & Imaging', value: 'CRP 118 mg/L, 3/3 negative blood cultures, normal AVR on TOE, 12 mm pericardial effusion + left pleural effusion', abnormal: true },
    ],
    options: [
      'Early prosthetic valve endocarditis requiring immediate redo sternotomy',
      'Post-cardiac injury syndrome (post-pericardiotomy syndrome — immune-mediated pleuropericarditis after surgical pericardial trauma); treat first-line with high-dose aspirin (or ibuprofen) with PPI gastroprotection PLUS weight-adjusted colchicine for 3 months (tapering NSAID once symptoms and CRP normalize)',
      'Acute bypass graft occlusion requiring emergency thrombolysis',
      'Chronic calcific constrictive pericarditis requiring immediate pericardiectomy',
      'Empirical oral prednisolone 60 mg/day monotherapy for 6 weeks as first-line choice',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Post-cardiac injury syndrome (PCIS — encompassing post-pericardiotomy syndrome, Dressler post-MI syndrome, and post-catheter-ablation/device perforation pericarditis) is an immune-mediated pleuropericardial inflammation presenting 1–6 weeks after myocardial/pericardial injury with ≥2 of 5 diagnostic criteria: fever without alternative cause, pleuritic/pericarditic chest pain, friction rub, pericardial effusion, and/or pleural effusion with elevated CRP. Once infection (prosthetic endocarditis/mediastinitis) is excluded, first-line treatment is aspirin (especially preferred post-MI/post-CABG) or NSAID + PPI PLUS weight-adjusted colchicine for 3 months (Class I), avoiding first-line corticosteroids which promote recurrence! Note also that perioperative colchicine after cardiac surgery halves post-pericardiotomy syndrome (COPPS/COPPS-2, ESC Class IIa).',
    incorrectOptionExplanations: {
      '0': 'Sterile blood cultures, completely normal TOE, pleuritic rub, and concurrent left pleural effusion at week 3 point cleanly to post-pericardiotomy syndrome rather than prosthetic IE.',
      '2': 'Thrombolysis is contraindicated 3 weeks post-sternotomy and risks fatal haemopericardium.',
      '3': 'This is an acute exudative inflammatory effusion at week 3, not chronic calcific constriction.',
      '4': 'High-dose corticosteroid monotherapy increases recurrence risk and impairs sternal wound healing; reserve low-dose steroids strictly for NSAID/colchicine failure or contraindication.',
    },
    pathophysiology:
      'Surgical or ischaemic pericardial/myocardial injury releases sequestered cardiac autoantigens, triggering an autoimmune/autoinflammatory pleuropericardial response with serosal effusion and elevated CRP.',
    clinicalReasoning:
      '3 weeks post-SAVR + fever + pleuritic pain + rub + pericardial & left pleural effusion + CRP 118 + negative BC/normal TOE -> Post-cardiac injury (post-pericardiotomy) syndrome -> Aspirin/NSAID + PPI + Colchicine × 3 months!',
    clinicalManagementImplications:
      'Monitor with follow-up echocardiography because PCIS carries a ~2–3% long-term risk of progression to constrictive pericarditis if undertreated.',
    examinationPearl:
      'Post-Cardiac Injury Syndrome (Post-Pericardiotomy / Dressler): 1–6 weeks post-injury -> Fever + Pleuritic pain + Rub + Pericardial/Pleural effusion + High CRP (after ruling out infection)! Treat: Aspirin/NSAID + PPI + Colchicine (3 mo)! Post-cardiac surgery Colchicine prophylaxis = ESC Class IIa (COPPS)!',
    commonExaminationTrap:
      'Prescribing first-line high-dose corticosteroids or omitting colchicine in post-pericardiotomy syndrome.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0590',
    batchId: 'phase-7a-batch-12',
    title: 'Myopericarditis (acute pericarditis with troponin elevation): hospital admission, lower-dose anti-inflammatory therapy, and exercise restriction',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Myopericarditis risk stratification and management',
    learningObjective: 'Distinguish myopericarditis (predominant pericarditis with mild troponin rise and preserved LVEF) from perimyocarditis (LV systolic dysfunction), recognizing troponin elevation as an ESC high-risk admission criterion requiring coronary exclusion, lower-dose NSAID/aspirin strictly for symptom control (avoiding high-dose NSAIDs if significant myocardial involvement), and 3–6 month exercise restriction.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '29-year-old semi-professional footballer presenting with pleuritic positional chest pain, diffuse ST elevation, and elevated hs-cTnT (420 ng/L).',
    medicalHistory: 'Upper respiratory viral illness 4 days ago; no coronary risk factors.',
    clinicalExamination: 'Temp 37.8°C, BP 122/74 mmHg, HR 88 bpm, pericardial friction rub, normal heart sounds.',
    clinicalVignette:
      'A 29-year-old semi-professional footballer presents with pleuritic positional chest pain, pericardial friction rub, diffuse concave ST elevation with PR depression, CRP 58 mg/L, and high-sensitivity troponin T elevated at 420 ng/L. Bedside echocardiography shows preserved global LVEF (58%) with a 4 mm pericardial effusion and no regional wall-motion abnormalities. Under the 2025 ESC Myopericardial Disease guidelines, what is the correct disposition and physical activity recommendation?',
    investigations: [
      { label: 'Biomarkers & Echo', value: 'hs-cTnT 420 ng/L (elevated), CRP 58 mg/L; LVEF 58%, 4 mm pericardial effusion (myopericarditis)', abnormal: true },
    ],
    options: [
      'Discharge directly from the ED with high-dose indomethacin and allow return to competitive football matches in 1 week once pain resolves',
      'Admit to hospital for telemetry monitoring and diagnostic work-up (including cardiac MRI and excluding coronary artery disease if clinically indicated), use the lowest effective anti-inflammatory dose for symptom control (withholding aggressive high-dose NSAIDs if significant myocardial inflammation dominates), and MANDATE abstinence from competitive/strenuous exercise for at least 3–6 months (requiring normal CMR/ECG/Holter/exercise test before return to sport)',
      'Administer immediate intravenous thrombolysis for diffuse ST-segment elevation',
      'Perform immediate endomyocardial biopsy today despite preserved LVEF 58% and haemodynamic stability',
      'Start lifelong warfarin anticoagulation to prevent apical thrombus',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Elevation of cardiac troponin in acute pericarditis defines MYOPERICARDITIS (predominant pericarditis with myocardial involvement and preserved LVEF) and is an explicit ESC high-risk predictor mandating HOSPITAL ADMISSION (Class I) for telemetry monitoring, exclusion of ACS (by CCTA/angiography when indicated), and cardiac MRI confirmation! Crucially, unlike uncomplicated acute pericarditis without myocardial involvement (where non-athletes simply rest until symptoms/CRP resolve), ANY myocardial involvement (myopericarditis/myocarditis) mandates STRICT RESTRICTION FROM COMPETITIVE/STRENUOUS EXERCISE FOR 3–6 MONTHS (Class I, Level C) because exercise during active myocardial inflammation drives malignant ventricular arrhythmias and sudden cardiac death! Furthermore, use lower-dose anti-inflammatory therapy purely for pericarditic pain relief (high-dose NSAIDs can impair myocardial healing in experimental myocarditis).',
    incorrectOptionExplanations: {
      '0': 'Troponin elevation mandates inpatient admission (NEVER direct ED discharge) and 3–6 months strict competitive sports restriction (NEVER 1 week!).',
      '2': 'Thrombolysis is strictly contraindicated in myopericarditis and causes lethal haemorrhagic cardiac tamponade.',
      '3': 'Endomyocardial biopsy is reserved for fulminant, haemodynamically unstable, or refractory arrhythmic myocarditis—not stable myopericarditis with LVEF 58%.',
      '4': 'Anticoagulation is contraindicated in acute pericarditis/myopericarditis without an independent indication (risks haemorrhagic tamponade).',
    },
    pathophysiology:
      'Active epicardial myocyte inflammation creates electrical instability sensitive to exercise-induced catecholamine surges and mechanical wall stress, raising the risk of sudden arrhythmic death during strenuous athletics.',
    clinicalReasoning:
      'Acute pericarditis + elevated hs-cTnT (420 ng/L) + preserved LVEF (58%) -> Myopericarditis -> High-risk feature -> Hospital admission + telemetry + CMR + cautious lowest-dose pain anti-inflammatories + STRICT 3–6 months exercise restriction!',
    clinicalManagementImplications:
      'Before clearing return to competitive sport at 3–6 months, confirm normalization of troponin/CRP, normal LVEF, absence of active oedema/extensive LGE on CMR, and absence of exercise-induced arrhythmias on Holter and exercise ECG.',
    examinationPearl:
      'Myopericarditis High-Risk Rules (ESC): Elevated Troponin = Mandatory Hospital Admission (Class I) + Telemetry + CMR + STRICT 3–6 months abstinence from competitive/strenuous exercise (even when LVEF is preserved!) + avoid anticoagulation and aggressive high-dose NSAIDs!',
    commonExaminationTrap:
      'Treating troponin-positive myopericarditis as outpatient uncomplicated pericarditis and clearing an athlete to resume training after 2 weeks.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2020-sports-cardiology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0591',
    batchId: 'phase-7a-batch-12',
    title: 'Tuberculous pericarditis: ADA/IFN-γ diagnosis, 4-drug RIPE therapy, and corticosteroid role (IMPI trial)',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Tuberculous pericarditis and constrictive progression',
    learningObjective: 'Diagnose tuberculous pericarditis (lymphocytic exudate with elevated adenosine deaminase [ADA >40 U/L] or unstimulated IFN-γ) and apply IMPI trial evidence regarding adjunctive corticosteroids (reducing constrictive pericarditis progression by ~44%, while avoiding steroids in HIV-positive patients due to Kaposi sarcoma risk).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '36-year-old HIV-negative man who recently emigrated from an endemic region presenting with night sweats, weight loss, and a large pericardial effusion.',
    medicalHistory: 'No prior cardiac history; HIV 4th-generation serology negative; urgent pericardiocentesis drained 850 mL of straw-coloured fluid.',
    clinicalExamination: 'Temp 37.9°C, BP 114/72 mmHg post-drainage, HR 90 bpm, cachectic.',
    clinicalVignette:
      'An HIV-negative 36-year-old man from a tuberculosis-endemic region presents with night sweats, weight loss, and cardiac tamponade. Pericardiocentesis yields a lymphocyte-predominant exudate with markedly elevated adenosine deaminase (ADA 78 U/L; cut-off >40 U/L) and positive Xpert MTB/RIF PCR for rifampicin-susceptible Mycobacterium tuberculosis. Standard 6-month 4-drug antituberculous therapy (RIPE) is initiated. Based on the IMPI randomized trial and ESC Pericardial Disease guidelines, what is the role of adjunctive oral prednisolone in this HIV-NEGATIVE patient?',
    investigations: [
      { label: 'Pericardial Fluid', value: 'Lymphocytic exudate, ADA 78 U/L (>40 U/L), Xpert MTB/RIF positive; HIV-negative', abnormal: true },
    ],
    options: [
      'Adjunctive corticosteroids should be considered (Class IIb in HIV-negative TB pericarditis), because in the IMPI trial prednisolone significantly reduced progression to constrictive pericarditis (~44% relative risk reduction) and hospitalizations without affecting overall mortality—whereas steroids are avoided in HIV-positive patients due to increased HIV-associated malignancy (Kaposi sarcoma)',
      'Adjunctive corticosteroids are strictly contraindicated in all HIV-negative TB pericarditis because they double progression to constriction',
      'Corticosteroids alone cure tuberculous pericarditis without antituberculous antibiotics',
      'Four-drug RIPE therapy is stopped after 14 days once pericardial drainage ceases',
      'Pericardial fluid ADA >40 U/L rules out tuberculous pericarditis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In TB-endemic regions, tuberculosis is the leading cause of constrictive pericarditis. A lymphocytic pericardial exudate with elevated adenosine deaminase (ADA >40 U/L) or unstimulated IFN-γ strongly supports TB pericarditis alongside AFB culture/Xpert MTB/RIF. Standard treatment is 6 months of antituberculous chemotherapy (2 months RIPE + 4 months RI, Class I). In the landmark IMPI trial (1,400 patients), a 6-week tapering course of adjunctive oral prednisolone did NOT alter the primary composite of death/tamponade/constriction overall, BUT significantly reduced incident CONSTRICTIVE PERICARDITIS (4.4% vs 7.8%, HR 0.56, p=0.009) and hospitalizations—at the cost of increased HIV-associated cancers (Kaposi sarcoma) specifically in HIV-POSITIVE participants! Hence ESC guidelines state adjunctive corticosteroids may be considered in HIV-NEGATIVE TB pericarditis (Class IIb) and avoided in HIV-POSITIVE patients (Class III).',
    incorrectOptionExplanations: {
      '1': 'IMPI showed adjunctive prednisolone REDUCED (not doubled) progression to constrictive pericarditis by ~44%.',
      '2': 'Steroids without 6-month RIPE antituberculous chemotherapy cause fatal disseminated miliary tuberculosis.',
      '3': 'Full 6-month RIPE/RI therapy is mandatory (Class I) to eradicate mycobacterial infection.',
      '4': 'Elevated pericardial fluid ADA >40 U/L has ~85–90% sensitivity and specificity for tuberculous pericarditis.',
    },
    pathophysiology:
      'Cell-mediated delayed-type hypersensitivity to mycobacterial antigens drives intense granulomatous fibrin deposition and dense pericardial scarring/calcification; adjunctive steroids blunt fibrotic remodelling during bactericidal RIPE therapy.',
    clinicalReasoning:
      'HIV-NEGATIVE confirmed TB pericarditis (ADA 78, Xpert MTB+) on 6-month RIPE -> IMPI trial -> Adjunctive prednisolone lowers constrictive pericarditis (~44% RRR) -> ESC Class IIb in HIV-negative (avoid in HIV-positive due to Kaposi sarcoma)!',
    clinicalManagementImplications:
      'Monitor closely for effusive-constrictive physiology on serial echocardiography during antituberculous therapy; perform pericardiectomy if chronic constriction fails to improve after 4–8 weeks of full therapy.',
    examinationPearl:
      'TB Pericarditis (IMPI Trial & ESC Guidelines): Diagnosis = Lymphocytic exudate + ADA >40 U/L / IFN-γ / Xpert MTB! Treatment = 6-month RIPE! Adjunctive Prednisolone cuts Constrictive Pericarditis by ~44% -> Consider in HIV-NEGATIVE (Class IIb), AVOID in HIV-POSITIVE (↑Kaposi sarcoma, Class III)!',
    commonExaminationTrap:
      'Forgetting the HIV status distinction from IMPI (steroids considered in HIV-negative, avoided in HIV-positive due to malignancy).',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class IIb', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0592',
    batchId: 'phase-7a-batch-12',
    title: 'Thoracic aortic root aneurysm surgical diameter thresholds: Marfan, Loeys–Dietz, bicuspid aortic valve, and tricuspid degenerative',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Elective surgical thresholds for thoracic aortic aneurysm',
    learningObjective: 'Distinguish elective aortic root/ascending surgical diameter thresholds under 2024 ESC PAAD and 2022 ACC/AHA Aortic guidelines across genetic aortopathies (Loeys–Dietz ≥40–45 mm, Marfan ≥50 mm or ≥45 mm with risk factors, BAV ≥55 mm or ≥50 mm with risk factors, degenerative tricuspid ≥55 mm).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '33-year-old man with genetically confirmed Marfan syndrome (pathogenic FBN1 variant) undergoing annual aortic surveillance.',
    medicalHistory: 'Older brother suffered an acute Type A aortic dissection at age 36; patient is on losartan 100 mg and bisoprolol 5 mg.',
    clinicalExamination: 'BP 114/68 mmHg, HR 58 bpm, marfanoid habitus, mild pectus excavatum, no aortic regurgitation murmur.',
    clinicalVignette:
      'A 33-year-old man with genetically confirmed Marfan syndrome (pathogenic FBN1 variant) whose older brother suffered an acute Type A aortic dissection at age 36 undergoes serial ECG-gated CT aortography. His aortic root (sinuses of Valsalva) diameter has progressed from 43 mm to 46.5 mm over 12 months (growth 3.5 mm/year), with mild aortic regurgitation. Under both the 2024 ESC PAAD and 2022 ACC/AHA Aortic Disease guidelines, what is the appropriate surgical recommendation?',
    investigations: [
      { label: 'ECG-Gated CT Aortography', value: 'Aortic root 46.5 mm (grew +3.5 mm in 1 year); Marfan syndrome + family history of Type A dissection', abnormal: true },
    ],
    options: [
      'Defer elective surgery until the aortic root reaches 55 mm because his aortic valve has only mild regurgitation',
      'Defer elective surgery until the aortic root reaches 50 mm regardless of family dissection history or growth rate',
      'Refer for elective valve-sparing aortic root replacement (David procedure) NOW, because in Marfan syndrome the surgical threshold drops from ≥50 mm down to ≥45 mm when high-risk features are present (family history of aortic dissection, rapid growth ≥3 mm/year, severe AR/MR, or desire for pregnancy)',
      'Treat with transfemoral TEVAR endovascular stenting of the aortic root',
      'Switch losartan and bisoprolol to amlodipine monotherapy and re-scan in 3 years',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Elective aortic root surgical diameter thresholds scale directly with underlying genetic fragility under 2024 ESC PAAD and 2022 ACC/AHA Aortic guidelines: (1) Sporadic/degenerative tricuspid ascending aorta: ≥55 mm (or ≥50–52 mm at expert centres in selected low-risk patients); (2) Bicuspid aortic valve: ≥55 mm (or ≥50 mm with risk factors: family dissection, coarctation, growth ≥3 mm/yr, root phenotype); (3) Marfan syndrome (FBN1): ≥50 mm (Class I), dropping to ≥45 mm (Class IIa) with ANY risk factor (family history of dissection, rapid growth ≥3 mm/year, severe AR/MR, or planned pregnancy); (4) Loeys–Dietz syndrome (TGFBR1/2): ≥40–45 mm! Here he has Marfan + BOTH family dissection history AND 3.5 mm/yr rapid growth at 46.5 mm -> elective valve-sparing root replacement NOW!',
    incorrectOptionExplanations: {
      '0': '55 mm is the threshold for sporadic non-syndromic tricuspid aneurysms—waiting to 55 mm in Marfan with family dissection invites fatal Type A dissection.',
      '1': 'With family history of dissection AND rapid growth ≥3 mm/yr, the Marfan surgical threshold drops from 50 mm to 45 mm.',
      '3': 'Endovascular TEVAR is generally contraindicated in heritable connective tissue diseases (Marfan/LDS) due to fragile landing zones and retrograde dissection, and cannot replace the aortic root.',
      '4': 'Beta-blockers and ARBs (losartan/irbesartan) are foundational medical therapy in Marfan syndrome (slowing root growth), NOT amlodipine (CCBs may actually be harmful in Marfan mice/cohorts!).',
    },
    pathophysiology:
      'Fibrillin-1 deficiency weakens aortic medial elastic lamellae and dysregulates TGF-β signalling, causing cystic medial necrosis and dissection at far smaller diameters than sporadic degenerative aneurysms.',
    clinicalReasoning:
      'Marfan (FBN1) + Root 46.5 mm (≥45 mm) + Family history of dissection + Rapid growth 3.5 mm/yr (≥3 mm/yr) -> Elective Valve-Sparing Aortic Root Replacement (David) NOW!',
    clinicalManagementImplications:
      'Avoid fluoroquinolones and dihydropyridine CCBs in Marfan syndrome where alternatives exist, restrict heavy isometric weightlifting, and continue ARB + beta-blocker postoperatively for distal aortic protection.',
    examinationPearl:
      'Thoracic Aortic Root Surgical Cut-offs Ladder: Degenerative Tricuspid = 55 mm; Bicuspid AV = 55 mm (50 mm with RF/root phenotype); Marfan (FBN1) = 50 mm (45 mm with RF: family dissection, ≥3 mm/yr growth, pregnancy!); Loeys–Dietz (TGFBR1/2) = 40–45 mm! Medical Rx in Marfan: Beta-blocker + ARB (avoid fluoroquinolones & CCBs)!',
    commonExaminationTrap:
      'Using the generic 50 mm Marfan threshold and missing the 45 mm trigger when family dissection history or ≥3 mm/year rapid growth is present.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0593',
    batchId: 'phase-7a-batch-12',
    title: 'Modified WHO (mWHO) Class IV pregnancy contraindications and safe antihypertensives in pregnancy',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'mWHO maternal risk classification and pregnancy-safe pharmacotherapy',
    learningObjective: 'Identify absolute mWHO Class IV contraindications to pregnancy (PAH/Eisenmenger, severe systemic ventricular dysfunction LVEF <30% or prior PPCM with residual LV impairment, severe symptomatic MS/AS, Marfan root >45 mm / BAV >50 mm, vascular Ehlers–Danlos) and strictly avoid ACEi/ARB/ARNI/MRA/atenolol in pregnancy.',
    difficulty: 'Foundation',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '28-year-old woman with Marfan syndrome and dilated aortic root (47 mm) seeking pre-conception counselling.',
    medicalHistory: 'Taking losartan 50 mg and atenolol 50 mg; aortic root measures 47 mm on gated MRA; normal LVEF and trivial AR.',
    clinicalExamination: 'BP 116/70 mmHg, HR 62 bpm, asymptomatic.',
    clinicalVignette:
      'A 28-year-old woman with Marfan syndrome (pathogenic FBN1 variant) and an aortic root diameter of 47 mm presents for pre-conception counselling. She is currently taking losartan 50 mg daily and atenolol 50 mg daily. Under the 2025 ESC Cardiovascular Disease in Pregnancy guidelines, how is her maternal pregnancy risk classified (mWHO class) and what must be done regarding both her aortic root and medications before attempting pregnancy?',
    investigations: [
      { label: 'Pre-Conception Aortic MRA', value: 'Marfan syndrome with aortic root diameter 47 mm (>45 mm threshold)', abnormal: true },
    ],
    options: [
      'mWHO Class I (minimal risk); continue losartan and atenolol throughout pregnancy without aortic intervention',
      'mWHO Class II; simply switch atenolol to captopril before conception',
      'mWHO Class IV (extremely high risk of lethal aortic dissection — pregnancy CONTRAINDICATED while root >45 mm); advise prophylactic valve-sparing aortic root replacement PRIOR to pregnancy, stop teratogenic losartan (ARB) immediately before conception, and switch atenolol (associated with fetal growth restriction) to a safer pregnancy beta-blocker such as metoprolol or labetalol',
      'mWHO Class III; prescribe high-dose spironolactone and warfarin to protect the aortic wall during pregnancy',
      'mWHO Class IV; pregnancy is safe as long as she undergoes elective Caesarean section at 39 weeks without prior root surgery',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the ESC modified WHO (mWHO) pregnancy risk classification, Marfan syndrome with an aortic root diameter >45 mm is mWHO CLASS IV (pregnancy contraindicated due to extreme ~10% risk of fatal Type A aortic dissection during third-trimester/peripartum haemodynamic and hormonal stress)! Elective prophylactic valve-sparing aortic root replacement is recommended BEFORE pregnancy when root diameter >45 mm (and even 40–45 mm warrants careful risk-factor discussion). Pharmacologically: (1) ALL RAAS blockers (ACEi, ARB like losartan, ARNI, and MRA) are STRICTLY CONTRAINDICATED in pregnancy (fetal renal dysplasia, oligohydramnios, skull hypoplasia — stop before conception!), and (2) ATENOLOL is specifically avoided in pregnancy (causes intrauterine fetal growth restriction [IUGR]) — switch to beta-1 selective metoprolol or labetalol!',
    incorrectOptionExplanations: {
      '0': 'Marfan root >45 mm is mWHO Class IV (contraindicated), and both losartan (fetotoxic) and atenolol (IUGR) must be stopped.',
      '1': 'Captopril is an ACE inhibitor and is strictly contraindicated throughout pregnancy.',
      '3': 'Spironolactone is anti-androgenic/contraindicated in pregnancy, and warfarin is teratogenic without any indication here.',
      '4': 'Elective Caesarean section does NOT prevent third-trimester or second-trimester aortic dissection in an unrepaired 47 mm Marfan root.',
    },
    pathophysiology:
      'Pregnancy increases cardiac output by 40–50% and elevates oestrogen/progesterone-mediated matrix metalloproteinase remodelling of the aortic media, dramatically accelerating dissection risk in Marfan roots >45 mm.',
    clinicalReasoning:
      'Marfan root 47 mm (>45 mm) -> mWHO Class IV (pregnancy contraindicated!) -> Prophylactic root surgery BEFORE pregnancy + STOP losartan (ARB teratogenic) + switch atenolol (IUGR) -> metoprolol/labetalol!',
    clinicalManagementImplications:
      'Remember that even after prophylactic ascending root replacement, Marfan patients still carry a residual risk of distal descending Type B dissection during pregnancy and require close Pregnancy Heart Team monitoring.',
    examinationPearl:
      'mWHO Class IV Pregnancy Contraindications: (1) PAH/Eisenmenger, (2) LVEF <30% or prior PPCM with residual impairment, (3) Severe symptomatic MS/AS, (4) Marfan root >45 mm (or BAV >50 mm), (5) Vascular Ehlers–Danlos, (6) Severe (re)coarctation! Drugs to AVOID in Pregnancy: ACEi/ARB/ARNI, MRA, Atenolol (IUGR!), Statins (generally stopped), DOACs, Amiodarone! Safe: Labetalol, Metoprolol, Nifedipine, Methyldopa, Hydralazine!',
    commonExaminationTrap:
      'Continuing atenolol during pregnancy (causes fetal growth restriction — use metoprolol or labetalol instead!) or forgetting that Marfan >45 mm is mWHO Class IV.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0594',
    batchId: 'phase-7a-batch-12',
    title: 'Bruton tyrosine kinase inhibitor (ibrutinib) atrial fibrillation and bleeding/CYP3A4 drug interactions (2022 ESC Cardio-Oncology)',
    category: 'Cardio-oncology',
    subcategory: 'BTK inhibitor-induced arrhythmias and anticoagulation challenges',
    learningObjective: 'Manage ibrutinib-associated atrial fibrillation per 2022 ESC Cardio-Oncology guidelines: avoid verapamil/diltiazem/amiodarone (strong CYP3A4/P-gp interactions raising ibrutinib toxicity), favour beta-blockers for rate control, carefully balance high bleeding risk (antiplatelet BTK effect) with DOAC anticoagulation, and consider switching to a more selective 2nd-generation BTKi (acalabrutinib/zanubrutinib).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '71-year-old man with chronic lymphocytic leukaemia (CLL) treated with ibrutinib presenting with new symptomatic atrial fibrillation.',
    medicalHistory: 'Hypertension, diabetes (CHA2DS2-VA = 3); taking ibrutinib 420 mg daily for 9 months; normal platelet count (185 × 10⁹/L) and normal renal function.',
    clinicalExamination: 'BP 148/86 mmHg, HR 118 bpm irregularly irregular, mild fatigue, no active bleeding.',
    clinicalVignette:
      'A 71-year-old man taking ibrutinib 420 mg daily for chronic lymphocytic leukaemia develops new symptomatic atrial fibrillation (ventricular rate 118 bpm, CHA2DS2-VA = 3, BP 148/86 mmHg, platelet count 185 × 10⁹/L). Under the 2022 ESC Cardio-Oncology guidelines, which rate-control drug choice is PREFERRED and which agents should be STRICTLY AVOIDED due to dangerous pharmacokinetic CYP3A4/P-gp interactions with ibrutinib?',
    investigations: [
      { label: 'ECG & Labs', value: 'New AF rate 118 bpm; CHA2DS2-VA 3; platelets 185 × 10⁹/L; on ibrutinib (CYP3A4 substrate & P-gp inhibitor)', abnormal: true },
    ],
    options: [
      'Prefer diltiazem or verapamil first-line because they do not interact with ibrutinib',
      'Prefer digoxin plus amiodarone as first-line rate and rhythm control',
      'Prefer a beta-blocker (e.g., bisoprolol or metoprolol) for rate control, STRICTLY AVOIDING diltiazem, verapamil, and amiodarone (moderate-to-strong CYP3A4 inhibitors that dramatically spike ibrutinib plasma levels and toxicity) as well as digoxin (ibrutinib inhibits P-gp, raising digoxin toxicity); initiate cautious DOAC anticoagulation (preferred over VKA/aspirin after multidisciplinary bleeding assessment) and discuss switching to a more selective 2nd-generation BTK inhibitor (acalabrutinib or zanubrutinib) with lower AF risk',
      'Add dual antiplatelet therapy (aspirin + clopidogrel) on top of ibrutinib to prevent AF stroke',
      'Immediately and permanently stop all CLL therapy without consulting haematology',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Ibrutinib (first-generation Bruton tyrosine kinase inhibitor) causes high rates of incident atrial fibrillation (~10–16%), hypertension, ventricular arrhythmias, and mucocutaneous bleeding (via off-target Tec/BTK platelet inhibition). Crucially, ibrutinib is metabolized almost exclusively by CYP3A4 AND inhibits P-glycoprotein! Therefore, under the 2022 ESC Cardio-Oncology Guidelines: (1) BETA-BLOCKERS are the preferred first-line rate-control drugs; (2) DILTIAZEM, VERAPAMIL, DRONEDARONE, and AMIODARONE (CYP3A4 inhibitors) must be AVOIDED because they markedly increase ibrutinib concentrations and toxicity, and DIGOXIN should be avoided because ibrutinib inhibits P-gp and raises digoxin levels! (3) Avoid aspirin/antiplatelets alongside BTKi (compounded bleeding); use a DOAC (apixaban/edoxaban/rivaroxaban—avoiding dabigatran P-gp interaction) for CHA2DS2-VA ≥2 if platelets >50 × 10⁹/L; and (4) Discuss with haematology switching to a selective 2nd-generation BTKi (acalabrutinib or zanubrutinib — ELEVATE-RR / ALPINE trials showed markedly lower AF rates!).',
    incorrectOptionExplanations: {
      '0': 'Diltiazem and verapamil are moderate CYP3A4 inhibitors that elevate ibrutinib exposure several-fold, driving severe bleeding and arrhythmia toxicity.',
      '1': 'Amiodarone inhibits CYP3A4 (raising ibrutinib levels), while ibrutinib inhibits P-gp (raising digoxin toxicity).',
      '3': 'Combining antiplatelets with ibrutinib (which already impairs platelet aggregation) causes severe bleeding and is ineffective for AF stroke prevention.',
      '4': 'Do not unilaterally stop effective haematologic therapy; coordinate with haematology (e.g., switching to acalabrutinib/zanubrutinib or controlling AF while continuing therapy).',
    },
    pathophysiology:
      'Ibrutinib off-target inhibition of C-terminal Src kinase (CSK) in atrial myocardium promotes atrial fibrosis and AF, while Tec-kinase inhibition impairs collagen-mediated platelet aggregation; CYP3A4 inhibition multiplies both toxicities.',
    clinicalReasoning:
      'Ibrutinib-induced AF (HR 118, CHA2DS2-VA 3) -> Beta-blocker FIRST-LINE! AVOID Verapamil/Diltiazem/Amiodarone (CYP3A4 inhibitors) & Digoxin (P-gp) -> Cautious Xa-inhibitor DOAC (avoiding antiplatelets) + discuss switching to Acalabrutinib/Zanubrutinib with haematology!',
    clinicalManagementImplications:
      'Also monitor blood pressure closely (ibrutinib causes progressive hypertension in >50% of patients over time) and check platelets (>50 × 10⁹/L) before anticoagulation.',
    examinationPearl:
      'Ibrutinib-Induced AF (2022 ESC Cardio-Oncology): Rate Control = BETA-BLOCKER First-Line! AVOID Verapamil, Diltiazem, Amiodarone (CYP3A4 inhibitors -> ↑ibrutinib toxicity) & Digoxin (P-gp)! Anticoagulation = Factor Xa DOAC (avoid antiplatelets/dabigatran)! Consider switching to Acalabrutinib/Zanubrutinib (lower AF risk)!',
    commonExaminationTrap:
      'Starting diltiazem, verapamil, or digoxin for rapid AF in a patient taking ibrutinib.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0595',
    batchId: 'phase-7a-batch-12',
    title: 'Blood culture-negative infective endocarditis (BCNIE): Coxiella burnetii, Bartonella, and prior antibiotic exposure',
    category: 'Infective endocarditis',
    subcategory: 'Diagnostic work-up of blood culture-negative infective endocarditis',
    learningObjective: 'Systematically diagnose blood culture-negative infective endocarditis (BCNIE): first recognize prior antibiotic exposure as the most common overall cause, and perform systematic serology (Coxiella burnetii phase I IgG ≥1:800, Bartonella henselae/quintana) plus 16S/18S rRNA valve PCR when blood cultures remain sterile.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '54-year-old sheep farmer with a bicuspid aortic valve presenting with 3 months of low-grade fever, weight loss, hepatosplenomegaly, and new severe aortic regurgitation.',
    medicalHistory: 'No prior antibiotic exposure before blood cultures; three sets of aerobic/anaerobic blood cultures incubated for 14 days remain completely sterile.',
    clinicalExamination: 'Temp 37.8°C, BP 136/52 mmHg, HR 90 bpm, grade 3/4 early diastolic murmur, splenomegaly.',
    clinicalVignette:
      'A 54-year-old sheep farmer with a congenital bicuspid aortic valve presents with 3 months of insidious fever, night sweats, hepatosplenomegaly, and new severe aortic regurgitation. TOE confirms a 10 mm calcified vegetation on the aortic valve, yet three sets of blood cultures drawn BEFORE any antibiotics remain sterile after 14 days of incubation. Under the 2023 ESC Infective Endocarditis guidelines and 2023 Duke-ISCVID criteria, which specific serologic/PCR work-up is most likely to clinch the diagnosis, and what treatment duration does this pathogen require?',
    investigations: [
      { label: 'Blood Cultures & TOE', value: '3/3 sterile blood cultures (no prior antibiotics); TOE shows 10 mm aortic vegetation + severe AR', abnormal: true },
    ],
    options: [
      'Serum anti-streptolysin O (ASO) titre only; treat with 10 days of oral phenoxymethylpenicillin',
      'Systematic BCNIE serology and blood PCR targeting Coxiella burnetii (Q fever — phase I IgG titre >1:800 is a Major Microbiological Criterion, classically linked to sheep/goat/farm exposure and bicuspid/prosthetic valves; treated with prolonged doxycycline + hydroxychloroquine for ≥18–24 months) and Bartonella species (plus Brucella/Tropheryma whipplei/fungi and 16S rRNA PCR on excised valve tissue if operated)',
      'Assume sterile marantic (Libman–Sacks) endocarditis immediately and treat with lifelong high-dose prednisolone without infectious serology',
      'Repeat standard blood cultures daily for 6 weeks without serology or PCR',
      'Treat empirically with 7 days of oral ciprofloxacin monotherapy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'While prior antibiotic administration before blood drawing is the #1 cause of blood culture-negative IE (BCNIE) overall, true fastidious intracellular pathogens dominate when antibiotics were NOT given! Classic zoonotic/epidemiological clues: (1) Sheep/goat/cattle farm exposure + bicuspid/prosthetic valve + insidious fever/hepatosplenomegaly -> COXIELLA BURNETII (Q fever; Phase I IgG >1:800 is a Major Duke-ISCVID Criterion, requiring DOXYCYCLINE + HYDROXYCHLOROQUINE for ≥18 months in native valve / ≥24 months in prosthetic valve to alkalize phagolysosomes and prevent relapse!); (2) Homelessness/body lice/alcohol -> BARTONELLA QUINTANA; cat exposure -> BARTONELLA HENSELAE; (3) Chronic arthralgias/diarrhoea -> Tropheryma whipplei. Always perform systematic BCNIE serology + blood PCR (and 16S/18S rRNA PCR on surgical valve specimens)!',
    incorrectOptionExplanations: {
      '0': 'ASO titres evaluate rheumatic fever, not subacute blood culture-negative endocarditis.',
      '2': 'Always exclude fastidious infectious BCNIE (Coxiella, Bartonella, Brucella, fungi) before diagnosing non-bacterial thrombotic/Libman–Sacks endocarditis.',
      '3': 'Coxiella burnetii and Bartonella are obligate/fastidious intracellular bacteria that NEVER grow on routine blood culture bottles.',
      '4': 'Short-course fluoroquinolone monotherapy fails completely against chronic Q fever endocarditis.',
    },
    pathophysiology:
      'Coxiella burnetii replicates inside acidic host macrophage phagolysosomes on damaged valvular endothelium; hydroxychloroquine raises intralysosomal pH, rendering the organism susceptible to bactericidal doxycycline activity.',
    clinicalReasoning:
      'Sheep farmer + BAV + 3 months fever/hepatosplenomegaly + sterile blood cultures (no prior Abx) + aortic vegetation -> Q fever (Coxiella burnetii) BCNIE -> Phase I IgG (>1:800 Major Criterion) + Bartonella serology/PCR -> Doxycycline + Hydroxychloroquine (≥18–24 months)!',
    clinicalManagementImplications:
      'If valve surgery is performed for severe AR, ALWAYS send excised valve tissue for 16S/18S rRNA broad-range PCR, histology, and special stains (not just routine culture).',
    examinationPearl:
      'Blood Culture-Negative IE (BCNIE) Classics: #1 overall cause = Prior Antibiotics! True intracellular pathogens (2023 ESC / Duke-ISCVID): Sheep/farm + BAV -> Coxiella burnetii (Phase I IgG >1:800 = Major Criterion; Rx = Doxycycline + Hydroxychloroquine × 18–24 mo)! Cat/lice/homelessness -> Bartonella! Always send surgical valve for 16S rRNA PCR!',
    commonExaminationTrap:
      'Treating Q fever endocarditis with standard 4-week beta-lactam therapy instead of prolonged doxycycline + hydroxychloroquine.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'duke-iscvid-2023-ie-criteria', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0596',
    batchId: 'phase-7a-batch-12',
    title: 'Prosthetic valve Staphylococcus aureus endocarditis: triple therapy (beta-lactam/vancomycin + rifampicin + gentamicin) timing',
    category: 'Infective endocarditis',
    subcategory: 'Antimicrobial regimens for prosthetic valve endocarditis',
    learningObjective: 'Prescribe guideline-directed antimicrobial therapy for staphylococcal prosthetic valve endocarditis (antistaphylococcal beta-lactam for MSSA or vancomycin/daptomycin for MRSA PLUS gentamicin for 2 weeks PLUS rifampicin for ≥6 weeks, delaying rifampicin 3–5 days after starting bactericidal therapy to prevent rapid resistance).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '69-year-old woman with a 3-year-old mechanical aortic valve presenting with methicillin-susceptible Staphylococcus aureus (MSSA) prosthetic valve endocarditis.',
    medicalHistory: 'Mechanical AVR 3 years ago; blood cultures grow MSSA (penicillin-resistant, flucloxacillin/cloxacillin-susceptible, rifampicin-susceptible).',
    clinicalExamination: 'Temp 38.7°C, BP 120/70 mmHg, HR 98 bpm, no acute shock.',
    clinicalVignette:
      'A 69-year-old woman with a 3-year-old mechanical aortic valve grows methicillin-susceptible Staphylococcus aureus (MSSA) from 3/3 blood culture sets, with TOE demonstrating a 9 mm prosthetic leaflet vegetation. Intravenous flucloxacillin (cloxacillin) plus low-dose gentamicin is initiated immediately, and surgical evaluation is underway. Under the 2023 ESC Endocarditis guidelines and AHA IE statement, why and WHEN should oral/IV rifampicin be added to her prosthetic valve MSSA regimen?',
    investigations: [
      { label: 'Microbiology & TOE', value: '3/3 blood cultures: MSSA; mechanical AVR with 9 mm vegetation; normal renal function', abnormal: true },
    ],
    options: [
      'Rifampicin is strictly contraindicated in prosthetic valve endocarditis because it does not penetrate biofilm',
      'Start rifampicin as monotherapy on day 1 before starting flucloxacillin',
      'Add gentamicin alone for 6 weeks without rifampicin or flucloxacillin',
      'Add rifampicin (for ≥6 weeks total alongside flucloxacillin for ≥6 weeks and gentamicin for 2 weeks) to penetrate prosthetic staphylococcal biofilm—DELAYING rifampicin initiation by 3–5 days until bacteraemia is clearing on effective IV beta-lactam/gentamicin therapy, to prevent rapid emergence of rifampicin-resistant MSSA mutants (and remembering rifampicin potently induces warfarin metabolism!)',
      'Switch flucloxacillin to vancomycin because vancomycin has superior bactericidal activity against MSSA',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In staphylococcal PROSTHETIC valve endocarditis (PVE), rifampicin plays a unique role because it is one of the few bactericidal agents capable of penetrating dense staphylococcal biofilm adherent to prosthetic sewing rings and leaflets. However, starting rifampicin on day 1 when bacterial load/bacteraemia is high rapidly selects single-step rpoB-mutant rifampicin resistance (and can antagonize beta-lactams against planktonic bacteria)! Therefore, both the 2023 ESC IE Guidelines and AHA IE Statement recommend DELAYING rifampicin by 3–5 days after starting IV antistaphylococcal therapy (flucloxacillin/oxacillin/cefazolin for MSSA—which are FAR superior to vancomycin for MSSA!—plus gentamicin for 2 weeks). Also critical: rifampicin is a potent CYP2C9/CYP3A4 inducer that dramatically lowers INR on warfarin, requiring intensive INR monitoring and dose escalation in mechanical valve patients!',
    incorrectOptionExplanations: {
      '0': 'Biofilm penetration on prosthetic material is the EXACT reason rifampicin is added in staphylococcal PVE (unlike native valve IE, where routine rifampicin/gentamicin is NOT recommended!).',
      '1': 'Rifampicin monotherapy or day-1 initiation during high-grade bacteraemia triggers rapid resistance.',
      '2': 'Gentamicin is limited to 2 weeks (nephrotoxicity/ototoxicity) and is never monotherapy.',
      '4': 'Antistaphylococcal beta-lactams (flucloxacillin/cloxacillin/oxacillin/cefazolin) are markedly more bactericidal and yield significantly lower mortality than vancomycin for MSSA!',
    },
    pathophysiology:
      'Planktonic bacteraemia is rapidly cleared by beta-lactam + aminoglycoside synergy; once circulating bacterial density falls (days 3–5), rifampicin penetrates sessile biofilm bacteria without selecting resistant mutants.',
    clinicalReasoning:
      'MSSA Mechanical AVR PVE -> IV Flucloxacillin (≥6 wk, beats vancomycin!) + Gentamicin (2 wk) + DELAYED Rifampicin (start day 3–5 for ≥6 wk to prevent resistance + watch massive warfarin INR drop)!',
    clinicalManagementImplications:
      'Note that in NATIVE valve S. aureus IE (no prosthetic material), routine gentamicin and rifampicin are NOT recommended (increase nephrotoxicity/hepatotoxicity without mortality benefit!).',
    examinationPearl:
      'Staphylococcal IE Antibiotic Pearls (2023 ESC): (1) MSSA -> ALWAYS Beta-lactam (Flucloxacillin/Cefazolin), NEVER Vancomycin unless severe allergy! (2) NATIVE valve S. aureus IE -> NO routine gentamicin or rifampicin! (3) PROSTHETIC valve S. aureus IE -> Beta-lactam/Vanc (≥6 wk) + Gentamicin (2 wk) + Rifampicin (≥6 wk, DELAYED 3–5 days to prevent resistance + monitor Warfarin INR crash)!',
    commonExaminationTrap:
      'Starting rifampicin on day 1 before bacteraemia clears, or using vancomycin instead of flucloxacillin/cefazolin for MSSA endocarditis.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-2015-endocarditis-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0597',
    batchId: 'phase-7a-batch-12',
    title: 'Post-resuscitation coronary angiography after out-of-hospital cardiac arrest WITHOUT ST elevation (COACT / TOMAHAWK)',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Out-of-hospital cardiac arrest (OHCA) post-ROSC management',
    learningObjective: 'Differentiate post-ROSC STEMI (immediate emergency angiography Class I) from haemodynamically stable comatose OHCA survivors WITHOUT ST-segment elevation (routine immediate angiography is NOT recommended over delayed/selective angiography — COACT and TOMAHAWK trials, 2023 ESC ACS Class III).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '65-year-old man achieving ROSC after 18 minutes of CPR for witnessed ventricular fibrillation out-of-hospital cardiac arrest.',
    medicalHistory: 'Hypertension; comatose (GCS 5, intubated), haemodynamically stable on low-dose norepinephrine (MAP 72 mmHg), no ongoing ventricular arrhythmias.',
    clinicalExamination: 'BP 110/68 mmHg, HR 82 bpm, intubated, pupils equal and reactive, no focal ST elevation on post-ROSC ECG.',
    clinicalVignette:
      'A 65-year-old man achieves return of spontaneous circulation (ROSC) after a witnessed VF out-of-hospital cardiac arrest. He is intubated, comatose (GCS 5), and haemodynamically stable (BP 110/68 mmHg on minimal vasopressor) without recurrent electrical storm. His post-ROSC 12-lead ECG shows sinus rhythm with mild non-specific T-wave flattening and NO ST-segment elevation or new LBBB. Based on the COACT and TOMAHAWK trials and the 2023 ESC ACS guidelines, what is the correct recommendation regarding routine IMMEDIATE emergency coronary angiography?',
    investigations: [
      { label: 'Post-ROSC ECG & Status', value: 'No ST elevation, no shock, no electrical storm; comatose GCS 5 after VF OHCA', abnormal: true },
    ],
    options: [
      'Routine immediate emergency coronary angiography is Class I recommended in all OHCA survivors regardless of ECG findings',
      'Administer immediate systemic thrombolysis in the emergency department before ICU admission',
      'Routine IMMEDIATE emergency coronary angiography is NOT recommended (2023 ESC ACS Class III, Level A) over a delayed/selective strategy in haemodynamically stable resuscitated OHCA patients WITHOUT persistent ST-segment elevation (or equivalents), as COACT and TOMAHAWK showed zero survival benefit (and a signal toward worse neurological/composite outcome in TOMAHAWK); prioritize ICU stabilization, targeted temperature/fever prevention, and neurological/aetiologic evaluation first',
      'Induce deep therapeutic hypothermia to 32°C for 72 hours immediately (TTM2 proved 33°C is vastly superior to 37.5°C fever prevention)',
      'Withhold all cardiology follow-up because VF arrest without ST elevation rules out coronary disease permanently',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'While OHCA survivors WITH persistent ST-segment elevation on the post-ROSC ECG require immediate emergency primary PCI (Class I), TWO landmark randomized trials—COACT (shockable rhythm, 552 patients) and TOMAHAWK (shockable and non-shockable rhythms, 554 patients)—conclusively proved that routine IMMEDIATE coronary angiography offers ZERO survival advantage over a delayed/selective strategy in haemodynamically stable OHCA patients WITHOUT ST-segment elevation (with TOMAHAWK even showing slightly worse 30-day death/severe neurological deficit with immediate cath, HR 1.16)! Accordingly, the 2023 ESC ACS Guidelines explicitly classify routine immediate angiography in stable non-STE OHCA as Class III, Level A! Note also: in TTM2, targeted hypothermia at 33°C did NOT improve survival compared with strict normothermia / active fever prevention (<37.5–37.8°C).',
    incorrectOptionExplanations: {
      '0': 'Immediate cath is Class I ONLY when persistent ST-segment elevation (or cardiogenic shock/refractory electrical instability) is present.',
      '1': 'Systemic thrombolysis is contraindicated without STEMI or confirmed massive PE.',
      '3': 'The landmark TTM2 trial (1,900 patients) proved targeted hypothermia at 33°C was NOT superior to targeted normothermia (preventing fever ≥37.8°C) and increased arrhythmias causing haemodynamic compromise.',
      '4': 'Delayed selective coronary angiography/imaging IS appropriate once neurological recovery and ICU stability are assessed.',
    },
    pathophysiology:
      'In comatose OHCA survivors without ST elevation, acute thrombotic coronary occlusion is uncommon (~5–15%) and neurological hypoxic–ischaemic brain injury (not myocardial salvage) dominates mortality; rushing to the cath lab delays ICU neuro-resuscitation and adds procedural/contrast risk.',
    clinicalReasoning:
      'Stable comatose VF OHCA + NO ST elevation on post-ROSC ECG -> COACT & TOMAHAWK -> 2023 ESC ACS Class III AGAINST routine immediate angiography -> ICU stabilization, fever prevention (TTM2), delayed/selective cath!',
    clinicalManagementImplications:
      'Reserve emergency angiography in non-STE OHCA strictly for refractory cardiogenic shock, recurrent malignant electrical storm, or clear evidence of ongoing acute coronary occlusion.',
    examinationPearl:
      'Post-ROSC OHCA Landmark Trials: (1) Post-ROSC STEMI -> Immediate Cath (Class I); (2) Stable Non-STE OHCA -> NO Routine Immediate Cath (Class III, Level A — COACT & TOMAHAWK); (3) Temperature -> Strict Fever Prevention (<37.8°C) equals 33°C hypothermia (TTM2)!',
    commonExaminationTrap:
      'Sending every comatose VF cardiac arrest survivor straight to emergency angiography despite a non-STE ECG and haemodynamic stability.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0598',
    batchId: 'phase-7a-batch-12',
    title: 'Amiodarone-induced thyrotoxicosis (AIT Type 1 vs Type 2) and multi-organ toxicity surveillance',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Amiodarone thyroid, pulmonary, hepatic, and corneal toxicity',
    learningObjective: 'Differentiate amiodarone-induced thyrotoxicosis Type 1 (iodine-induced Jod-Basedow hyperfunction in underlying nodular/Graves thyroid -> antithyroid thionamides) from Type 2 (destructive thyroiditis in a normal gland with low vascularity on colour Doppler -> systemic corticosteroids) and apply routine baseline/6-monthly TFT/LFT surveillance.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '67-year-old man on chronic oral amiodarone 200 mg daily for 2 years for recurrent VT presenting with weight loss, tremor, and breakthrough ICD shocks.',
    medicalHistory: 'No prior thyroid disease; TSH <0.01 mU/L, free T4 52 pmol/L (markedly elevated), thyroid receptor antibodies (TRAb) negative.',
    clinicalExamination: 'BP 134/78 mmHg, HR 104 bpm, fine tremor, normal-sized non-tender thyroid gland without bruit.',
    clinicalVignette:
      'A 67-year-old man taking amiodarone 200 mg daily for 2 years for ischaemic VT presents with weight loss, tremor, and recurrent ventricular tachycardia. Laboratory testing confirms severe hyperthyroidism (TSH <0.01 mU/L, free T4 52 pmol/L) with negative TSH-receptor antibodies (TRAb) and normal-sized thyroid gland. Colour-flow Doppler thyroid ultrasound shows a homogeneous normal-sized gland with ABSENT/markedly reduced intrathyroidal vascularity (Grade 0), and 24-hour radioactive iodine uptake is <1%. How should this amiodarone-induced thyrotoxicosis (AIT) be classified and treated first-line?',
    investigations: [
      { label: 'Thyroid Profile & Doppler US', value: 'TSH <0.01, fT4 52 pmol/L, TRAb negative; Colour Doppler US shows ABSENT vascularity; RAIU <1%', abnormal: true },
    ],
    options: [
      'AIT Type 1 (Jod-Basedow excessive hormone synthesis); treat with high-dose propylthiouracil monotherapy only',
      'Amiodarone-induced hypothyroidism; start levothyroxine 100 µg daily immediately',
      'Normal physiological amiodarone thyroid adaptation (isolated elevated fT4 with normal TSH) requiring no treatment',
      'AIT Type 2 (amiodarone-induced destructive thyroiditis in a previously normal thyroid gland, characterized by absent colour-flow Doppler vascularity, negative TRAb, and very low RAIU); initiate oral glucocorticoids (e.g., prednisolone 30–40 mg/day) as first-line therapy (with combined carbimazole + prednisolone if mixed/uncertain), alongside beta-blockade and cardiology–endocrinology decision on amiodarone continuation/withdrawal',
      'Immediate radioactive iodine ablation (I-131), which is highly effective when RAIU is <1%',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Amiodarone contains ~37% iodine by weight and has a 40–60 day half-life. Differentiating AIT Type 1 vs Type 2 is a classic postgraduate cardiology board question: (1) AIT Type 1 occurs in an abnormal thyroid (nodular goitre or latent Graves, positive TRAb, INCREASED Doppler vascularity) due to excess iodine driving hormone synthesis (Jod-Basedow) -> treat with antithyroid THIONAMIDES (carbimazole/methimazole +/- potassium perchlorate); (2) AIT Type 2 is a direct drug-induced DESTRUCTIVE THYROIDITIS in a previously normal gland (negative TRAb, ABSENT/reduced Doppler vascularity, RAIU <1%) -> treat with ORAL CORTICOSTEROIDS (prednisolone 30–40 mg/day, tapering over 2–3 months)! Note: because amiodarone’s half-life is ~2 months, stopping amiodarone does NOT acutely cure thyrotoxicosis (and in severe refractory VT may destabilize rhythm), while urgent thyroidectomy is reserved for life-threatening storm/cardiac decompensation.',
    incorrectOptionExplanations: {
      '0': 'AIT Type 1 shows a nodular/hypervascular thyroid on colour Doppler (increased flow); absent Doppler flow in a normal TRAb-negative gland is classic AIT Type 2 (destructive thyroiditis, poorly responsive to thionamides alone).',
      '1': 'Suppressed TSH (<0.01) with high free T4 (52) is overt thyrotoxicosis, not hypothyroidism.',
      '2': 'Amiodarone inhibits 5\'-deiodinase causing mild isolated fT4 rise with NORMAL TSH and low/normal T3—NOT suppressed TSH <0.01 with symptomatic weight loss and VT storm!',
      '4': 'Iodine saturation from amiodarone drops RAIU <1%, making radioactive iodine ablation completely ineffective.',
    },
    pathophysiology:
      'Direct cytotoxic and iodine-mediated lysis of thyroid follicles in AIT Type 2 dumps preformed T4/T3 into the circulation without ongoing de novo synthesis or hypervascularity, explaining why glucocorticoids (not thionamides) resolve it.',
    clinicalReasoning:
      'Chronic amiodarone + overt thyrotoxicosis (TSH <0.01, fT4 52) + normal gland + TRAb negative + ABSENT Doppler vascularity + RAIU <1% -> AIT Type 2 (destructive thyroiditis) -> Oral Prednisolone 30–40 mg/day (+ beta-blocker)!',
    clinicalManagementImplications:
      'Remember amiodarone baseline & 6-monthly surveillance: TFTs + LFTs every 6 months, baseline PFTs/DLCO + CXR (pulmonary fibrosis is the most lethal toxicity!), and eye exam if visual symptoms (corneal microdeposits occur in >90% and are benign unless optic neuropathy develops).',
    examinationPearl:
      'AIT Type 1 vs Type 2 Board Table: Type 1 = Nodular/Graves + ↑Doppler Vascularity + Jod-Basedow synthesis -> Carbimazole/Methimazole! Type 2 = Normal gland + ABSENT Doppler Vascularity + Destructive thyroiditis -> Oral Prednisolone! (Mixed/uncertain -> Give BOTH!) Routine monitoring: TFTs & LFTs every 6 months!',
    commonExaminationTrap:
      'Treating destructive AIT Type 2 (absent Doppler flow) with carbimazole alone or attempting radioactive iodine when RAIU is <1%.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0599',
    batchId: 'phase-7a-batch-12',
    title: 'Giant V-wave on pulmonary capillary wedge pressure (PCWP) tracing: acute severe mitral regurgitation vs ventricular septal rupture',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Pulmonary capillary wedge pressure (PCWP) waveform abnormalities',
    learningObjective: 'Interpret giant systolic V-waves on a PCWP tracing (peak V >2× mean PCWP or >10 mmHg above mean), recognizing acute severe mitral regurgitation as the classic cause while knowing that giant V-waves are NOT 100% specific (also occurring in acute VSD, severe LA non-compliance/HFpEF, and mitral stenosis).',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '68-year-old man with acute decompensated shock 3 days after inferior MI undergoing right heart catheterisation.',
    medicalHistory: 'Sudden pulmonary oedema; bedside pulmonary artery catheter placed in CCU.',
    clinicalExamination: 'BP 84/54 mmHg, HR 118 bpm, diffuse alveolar crackles.',
    clinicalVignette:
      'A 68-year-old man develops acute pulmonary oedema and shock 3 days after an inferior myocardial infarction. Pulmonary artery catheterisation demonstrates a mean PCWP of 28 mmHg with a towering systolic V-wave peaking at 64 mmHg (occurring just after the T wave on ECG). Pulmonary artery oxygen saturation is 56%, right atrial oxygen saturation is 55% (no step-up), and cardiac index is 1.6 L/min/m². Which diagnosis is confirmed by combining the giant PCWP V-wave with the absence of an oximetric step-up, and why is the V-wave so dramatic?',
    investigations: [
      { label: 'PA Catheter Tracings & Oximetry', value: 'Mean PCWP 28 mmHg, Giant V-wave 64 mmHg; RA O2 55%, PA O2 56% (no step-up); CI 1.6 L/min/m²', abnormal: true },
    ],
    options: [
      'Acute post-MI ventricular septal rupture, proven by the absence of an RA-to-PA oxygen step-up',
      'Acute severe mitral regurgitation (e.g., posteromedial papillary muscle rupture) emptying systolic regurgitant blood into a small, non-compliant left atrium (generating a towering V-wave), whereas the absence of a ≥5% RA-to-PA oxygen saturation step-up excludes acute ventricular septal rupture',
      'Cardiac tamponade with blunted y-descent and equalization of diastolic pressures',
      'Isolated acute right ventricular infarction with normal left atrial filling pressure',
      'Normal pulmonary capillary wedge tracing caused by over-damping of the fluid-filled transducer',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'A towering systolic V-wave on PCWP (peaking immediately after the ECG T wave—often double or triple the mean PCWP, here 64 mmHg!) occurs whenever a large volume enters a non-compliant left atrium during ventricular systole. In post-MI cardiogenic shock, the TWO major mechanical mimics that both produce giant PCWP V-waves are: (1) ACUTE SEVERE MITRAL REGURGITATION (systolic regurgitant jet into a small non-compliant LA), and (2) ACUTE VENTRICULAR SEPTAL RUPTURE (massive left-to-right shunt flooding pulmonary venous return into the LA)! How do you separate them on a PA catheter? Check OXIMETRY: VSR produces a large ≥5–10% O2 saturation step-up from RA to RV/PA, whereas acute severe MR has NO step-up (here RA 55% -> PA 56%)! Also note: chronic severe MR into a hugely dilated compliant LA may have a SMALL/absent V-wave!',
    incorrectOptionExplanations: {
      '0': 'Ventricular septal rupture ALWAYS produces a substantial left-to-right oxygen saturation step-up (≥5–10%) from RA to RV/PA; here RA 55% -> PA 56% excludes VSR.',
      '2': 'Tamponade equalizes RA, RVEDP, and PCWP with blunted y-descent and does NOT produce isolated giant 64 mmHg PCWP V-waves.',
      '3': 'Isolated RV MI has low/normal PCWP with disproportionately elevated RAP (RAP ≥ PCWP).',
      '4': 'Over-damping BLUNTS (flattens) pressure peaks rather than producing a 64 mmHg V-wave.',
    },
    pathophysiology:
      'In acute severe MR, the left atrium has had no time to dilate and increase compliance; sudden systolic regurgitation from the high-pressure LV spikes LA pressure dramatically (giant V-wave transmitted retrogradely to PCWP).',
    clinicalReasoning:
      'Post-inferior-MI shock + giant PCWP V-wave (64 mmHg) + NO RA->PA O2 step-up (55% -> 56%) -> Acute Severe MR (papillary muscle rupture), excluding VSR!',
    clinicalManagementImplications:
      'Watch out for a famous cath-lab pitfall: a giant PCWP V-wave can be so large that it looks like a pulmonary artery systolic waveform ("bifid PA waveform")—always verify waveform timing relative to the ECG T wave (V-wave peaks AFTER the T wave, whereas PA systole peaks DURING the ST segment)!',
    examinationPearl:
      'Giant PCWP V-Wave Pearls: (1) Causes = Acute Severe MR, Acute VSD (floods PV return!), Stiff LA (HFpEF/MS) — NOT 100% specific for MR! (2) Post-MI Acute MR vs VSR on PA Cath = Check RA->PA O2 step-up (present in VSR, absent in MR)! (3) Chronic severe MR into a giant compliant LA can have NO giant V-wave! (4) V-wave peaks AFTER the T wave!',
    commonExaminationTrap:
      'Assuming a giant PCWP V-wave is 100% pathognomonic for MR (forgetting acute VSR and stiff LA) or expecting a giant V-wave in every chronic severe MR patient.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0600',
    batchId: 'phase-7a-batch-12',
    title: 'Cardiac Power Output (CPO) and Pulmonary Artery Pulsatility Index (PAPi) in cardiogenic shock phenotyping',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive cardiogenic shock haemodynamic indices (CPO and PAPi)',
    learningObjective: 'Calculate Cardiac Power Output [CPO = (MAP × CO) / 451, critical threshold <0.6 W] and Pulmonary Artery Pulsatility Index [PAPi = (PASP − PADP) / RAP, RV failure threshold <0.9–1.0] to guide targeted univentricular vs biventricular MCS selection.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old man in SCAI stage D cardiogenic shock after acute inferoposterior STEMI undergoing PA catheter evaluation for MCS escalation.',
    medicalHistory: 'Proximal RCA primary PCI completed 4 hours ago; persistent hypotension and rising lactate (5.4 mmol/L) on norepinephrine and dobutamine.',
    clinicalExamination: 'BP 80/52 mmHg (MAP 61 mmHg), HR 112 bpm, JVP severely elevated, oliguria.',
    clinicalVignette:
      'A 64-year-old man remains in SCAI stage D cardiogenic shock 4 hours after proximal RCA primary PCI. Pulmonary artery catheter measurements show: MAP 61 mmHg, cardiac output (CO) 3.4 L/min, PASP 29 mmHg, PADP 17 mmHg, PCWP 16 mmHg, and mean right atrial pressure (RAP) 20 mmHg. Calculate his Cardiac Power Output [CPO = (MAP × CO) / 451] and Pulmonary Artery Pulsatility Index [PAPi = (PASP − PADP) / RAP], and identify the predominant haemodynamic shock phenotype.',
    investigations: [
      { label: 'PA Catheter Profile', value: 'MAP 61 mmHg, CO 3.4 L/min, PASP 29, PADP 17, PCWP 16, RAP 20 mmHg', abnormal: true },
    ],
    options: [
      'CPO = 1.15 W (normal) and PAPi = 2.4 (normal RV); isolated distributive septic shock',
      'CPO = 0.85 W (normal) and PAPi = 1.8 (normal RV); isolated left ventricular failure requiring LV-only Impella CP',
      'CPO = 0.20 W and PAPi = 3.2; severe pulmonary arterial hypertension with hyperdynamic RV',
      'CPO = 0.65 W and PAPi = 1.5; mild compensated Stage B shock requiring oral ACE inhibitor',
      'CPO = 0.46 W [(61 × 3.4) / 451 = 0.46 W, severely reduced <0.6 W] AND PAPi = 0.60 [(29 − 17) / 20 = 0.60, severely reduced <0.9–1.0] with RAP/PCWP ratio 1.25 (>0.86) — confirming severe BIVENTRICULAR / PREDOMINANT RIGHT VENTRICULAR cardiogenic shock requiring RV-capable mechanical support (e.g., VA-ECMO or BiPella / RVAD + LV support) rather than isolated LV unloading alone',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Two invasive PA catheter indices are essential for contemporary cardiogenic shock phenotyping and MCS selection (SHOCK trial / 2022 SCAI Shock / 2023 ISHLT MCS guidelines): (1) Cardiac Power Output: CPO = (MAP × CO) / 451 = (61 × 3.4) / 451 = 207.4 / 451 = 0.46 Watts! Normal CPO is ~1.0 W; CPO <0.6 W is the single strongest haemodynamic predictor of in-hospital mortality in cardiogenic shock! (2) Pulmonary Artery Pulsatility Index: PAPi = (PASP − PADP) / RAP = (29 − 17) / 20 = 12 / 20 = 0.60! A PAPi <0.9–1.0 (in acute MI/shock; <1.85 pre-LVAD) plus RAP/PCWP >0.86 proves severe RIGHT VENTRICULAR FAILURE! Deploying an isolated LV-only Impella without RV support in a patient with PAPi 0.60 and RAP 20 > PCWP 16 will fail due to insufficient RV preload delivery ("suction events")—biventricular or VA-ECMO / RV-capable MCS is required!',
    incorrectOptionExplanations: {
      '0': '(61 × 3.4) / 451 = 0.46 W (severely depressed, not 1.15 W) and (29 − 17) / 20 = 0.60 (not 2.4).',
      '1': 'Implanting an isolated LV-only Impella in severe RV failure (PAPi 0.60, RAP > PCWP) fails to fill the LV.',
      '2': 'PAPi is (29 − 17) / 20 = 0.60 (profoundly low, indicating failing RV unable to generate PA pulse pressure against elevated RAP), not 3.2.',
      '3': 'CPO 0.46 W (<0.6 W) and PAPi 0.60 (<0.9) represent severe life-threatening SCAI Stage D biventricular/RV shock.',
    },
    pathophysiology:
      'CPO integrates both pressure generation (MAP) and flow (CO) into hydraulic cardiac wattage; PAPi normalizes RV systolic pulse-pressure generation (PASP − PADP) to RV filling preload (RAP), falling steeply when RV contractility collapses.',
    clinicalReasoning:
      'CPO = (61 × 3.4)/451 = 0.46 W (<0.6 W high mortality) + PAPi = (29 − 17)/20 = 0.60 (<0.9–1.0 severe RV failure) + RAP/PCWP = 20/16 = 1.25 (>0.86) -> Severe Biventricular/RV Cardiogenic Shock -> Needs RV-capable MCS (VA-ECMO or BiV support), NOT LV-only pump!',
    clinicalManagementImplications:
      'Early PA catheterization in SCAI Stage C–E cardiogenic shock enables accurate phenotyping (LV-dominant vs RV-dominant vs biventricular) to match the right MCS platform and avoid futile LV-only unloading in RV failure.',
    examinationPearl:
      'Cardiogenic Shock Haemodynamic Equations: (1) CPO = (MAP × CO) / 451 -> <0.6 W = Severe Shock / High Mortality! (2) PAPi = (PASP − PADP) / RAP -> <0.9–1.0 in AMI Shock (<1.85 pre-LVAD) = Severe RV Failure! (3) RAP / PCWP >0.86 = RV Failure -> Needs RV-Capable MCS (VA-ECMO / BiV), NOT LV-only Impella!',
    commonExaminationTrap:
      'Forgetting the 451 denominator in CPO, or deploying an isolated LV Impella without checking PAPi and RAP/PCWP in an inferior/RCA cardiogenic shock patient.',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),
];
