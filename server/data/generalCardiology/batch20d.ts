import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_20D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    "id": "GC-0988",
    "batchId": "phase-7a-batch-20",
    "title": "Safe versus contraindicated antihypertensive agents in pregnancy",
    "category": "Cardiovascular disease in pregnancy",
    "subcategory": "Safe versus contraindicated antihypertensive agents in pregnancy",
    "learningObjective": "Discontinue teratogenic/fetotoxic RAAS blockers in pregnancy and substitute labetalol, extended-release nifedipine, or methyldopa.",
    "difficulty": "Foundation",
    "questionType": "Treatment contraindication",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 75,
    "patientDemographics": "A 34-year-old woman with chronic essential hypertension presents at 7 weeks gestation for antenatal medication review.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 34-year-old woman with chronic essential hypertension presents at 7 weeks gestation for antenatal medication review. Prior to conception she was taking lisinopril 20 mg daily, spironolactone 25 mg daily, and amlodipine 5 mg daily. Her current clinic BP is 148/92 mmHg without proteinuria. Which medication change is immediately required to prevent fetal renal dysgenesis, oligohydramnios, and skull hypoplasia?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Safe versus contraindicated antihypertensive agents in pregnancy (2025 ESC Pregnancy Guidelines; 2024 ESC Hypertension Guidelines; CHAP Trial)",
        "abnormal": true
      }
    ],
    "options": [
      "Immediately discontinue lisinopril (and spironolactone) and transition to pregnancy-safe antihypertensives such as labetalol, extended-release nifedipine, or methyldopa",
      "Continue lisinopril throughout pregnancy because fetal renal toxicity only occurs in the postpartum period",
      "Replace lisinopril with losartan because ARBs do not cross the placenta",
      "Replace lisinopril with atenolol 100 mg daily as first-line pregnancy beta-blocker",
      "Discontinue all blood pressure medications and allow BP to exceed 170/110 mmHg to maximise placental flow"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "ACE inhibitors, angiotensin receptor blockers (ARBs), direct renin inhibitors, and ARNI are strictly contraindicated throughout pregnancy (Class III Harm) due to fetal fetopathy — causing fetal hypotension, renal tubular dysgenesis, anuria, oligohydramnios (Potter sequence), pulmonary hypoplasia, and calvarial hypoplasia — and spironolactone is avoided due to anti-androgenic fetal effects. First-line pregnancy-safe oral antihypertensives are labetalol, extended-release nifedipine, and methyldopa (with CHAP trial supporting treatment for BP >=140/90 mmHg in chronic hypertension during pregnancy).",
    "incorrectOptionExplanations": {
      "1": "ACE inhibitor fetopathy occurs directly in utero (particularly second/third trimester, with contraindication throughout pregnancy).",
      "2": "ARBs carry the exact same Class III fetotoxic contraindication as ACE inhibitors.",
      "3": "Atenolol is specifically avoided in pregnancy due to association with intrauterine growth restriction (IUGR); labetalol is the preferred beta-blocker.",
      "4": "Severe uncontrolled hypertension (>=160/110 mmHg) causes maternal haemorrhagic stroke and placental abruption; CHAP proved treating >=140/90 mmHg improves maternal and fetal outcomes."
    },
    "pathophysiology": "ACE inhibitors, angiotensin receptor blockers (ARBs), direct renin inhibitors, and ARNI are strictly contraindicated throughout pregnancy (Class III Harm) due to fetal fetopathy — causing fetal hypotension, renal tubular dysgenesis, anuria, oligohydramnios (Potter sequence), pulmonary hypoplasia, and calvarial hypoplasia — and spironolactone is avoided due to anti-androgenic fetal effects. First-line pregnancy-safe oral antihypertensives are labetalol, extended-release nifedipine, and methyldopa (with CHAP trial supporting treatment for BP >=140/90 mmHg in chronic hypertension during pregnancy).",
    "clinicalReasoning": "Discontinue teratogenic/fetotoxic RAAS blockers in pregnancy and substitute labetalol, extended-release nifedipine, or methyldopa. Pregnancy-safe BP trio: Labetalol, extended-release Nifedipine, Methyldopa — NEVER ACEi/ARB/ARNI/MRA (fetal renal dysgenesis/anti-androgen) and AVOID atenolol (fetal growth restriction).",
    "clinicalManagementImplications": "Pregnancy-safe BP trio: Labetalol, extended-release Nifedipine, Methyldopa — NEVER ACEi/ARB/ARNI/MRA (fetal renal dysgenesis/anti-androgen) and AVOID atenolol (fetal growth restriction). (2025 ESC Pregnancy Guidelines; 2024 ESC Hypertension Guidelines; CHAP Trial).",
    "examinationPearl": "Pregnancy-safe BP trio: Labetalol, extended-release Nifedipine, Methyldopa — NEVER ACEi/ARB/ARNI/MRA (fetal renal dysgenesis/anti-androgen) and AVOID atenolol (fetal growth restriction).",
    "commonExaminationTrap": "ACE inhibitor fetopathy occurs directly in utero (particularly second/third trimester, with contraindication throughout pregnancy).",
    "guidelineIds": [
      {
        "id": "esc-2025-pregnancy"
      },
      {
        "id": "aha-2020-pregnancy-statement"
      },
      {
        "id": "esc-2024-htn"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0989",
    "batchId": "phase-7a-batch-20",
    "title": "Asymptomatic HER2-targeted (trastuzumab) cancer therapy-related cardiac dysfunction management",
    "category": "Cardio-oncology",
    "subcategory": "Asymptomatic HER2-targeted (trastuzumab) cancer therapy-related cardiac dysfunction management",
    "learningObjective": "Apply permissive cardio-oncology management (GDMT + close monitoring while continuing trastuzumab) for asymptomatic moderate HER2-related CTRCD (LVEF 40–49%).",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 53-year-old woman receiving adjuvant trastuzumab for HER2-positive early breast cancer undergoes routine 3-monthly surveillance echocardiography.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 53-year-old woman receiving adjuvant trastuzumab for HER2-positive early breast cancer undergoes routine 3-monthly surveillance echocardiography. She is completely asymptomatic (NYHA class I) with normal troponin and NT-proBNP. Her LVEF has fallen from a baseline of 62% to 47% (a 15-percentage-point absolute drop to the 40–49% range), with global longitudinal strain worsening from -21.0% to -16.2%. Under the 2022 ESC Cardio-Oncology Guidelines, how should her trastuzumab therapy and cardioprotective medications be managed?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Asymptomatic HER2-targeted (trastuzumab) cancer therapy-related cardiac dysfunction management (2022 ESC Guidelines on cardio-oncology)",
        "abnormal": true
      }
    ],
    "options": [
      "Permanently discontinue trastuzumab immediately and start no cardiac medications",
      "Continue trastuzumab without starting any cardioprotective therapy and repeat echo in 12 months",
      "Administer high-dose intravenous methylprednisolone for suspected immune checkpoint myocarditis",
      "Refer immediately for implantable cardioverter-defibrillator insertion",
      "Initiate cardioprotective heart failure therapy (ACE inhibitor/ARB and beta-blocker) AND continue trastuzumab cautiously under close multidisciplinary cardio-oncology surveillance with frequent repeat LVEF monitoring (mild-to-moderate asymptomatic CTRCD with LVEF 40–49%)"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Under the 2022 ESC Cardio-Oncology Guidelines (informed by SAFE-HEaRt and SCHOLAR), asymptomatic moderate CTRCD (LVEF 40–49% with >=10% drop) during HER2-targeted therapy (trastuzumab) does NOT require automatic cessation of life-saving cancer therapy. Instead, guidelines endorse initiating cardioprotective GDMT (ACE inhibitor/ARB + beta-blocker, Class I/IIa) and continuing HER2-targeted therapy with frequent multidisciplinary clinical and echocardiographic monitoring (e.g., every 1–2 cycles), reserving temporary interruption for symptomatic HF or LVEF <40%.",
    "incorrectOptionExplanations": {
      "0": "Premature permanent discontinuation of adjuvant trastuzumab compromises breast cancer cure rates when asymptomatic LVEF 40–49% can be safely supported with ACEi/ARB + beta-blocker.",
      "1": "Ignoring a 15-point LVEF decline to 47% without cardioprotective therapy risks progression to severe symptomatic heart failure.",
      "2": "Trastuzumab is a HER2 monoclonal antibody, not an immune checkpoint inhibitor; corticosteroids have no role.",
      "3": "ICD implantation is not indicated for asymptomatic LVEF 47% during trastuzumab therapy."
    },
    "pathophysiology": "Under the 2022 ESC Cardio-Oncology Guidelines (informed by SAFE-HEaRt and SCHOLAR), asymptomatic moderate CTRCD (LVEF 40–49% with >=10% drop) during HER2-targeted therapy (trastuzumab) does NOT require automatic cessation of life-saving cancer therapy. Instead, guidelines endorse initiating cardioprotective GDMT (ACE inhibitor/ARB + beta-blocker, Class I/IIa) and continuing HER2-targeted therapy with frequent multidisciplinary clinical and echocardiographic monitoring (e.g., every 1–2 cycles), reserving temporary interruption for symptomatic HF or LVEF <40%.",
    "clinicalReasoning": "Apply permissive cardio-oncology management (GDMT + close monitoring while continuing trastuzumab) for asymptomatic moderate HER2-related CTRCD (LVEF 40–49%). In asymptomatic HER2-therapy CTRCD with LVEF 40–49%: do NOT reflexively halt curative trastuzumab — start ACEi/ARB + beta-blocker and monitor LVEF closely (\"permissive cardiotoxicity\"); hold trastuzumab if symptomatic or LVEF <40%.",
    "clinicalManagementImplications": "In asymptomatic HER2-therapy CTRCD with LVEF 40–49%: do NOT reflexively halt curative trastuzumab — start ACEi/ARB + beta-blocker and monitor LVEF closely (\"permissive cardiotoxicity\"); hold trastuzumab if symptomatic or LVEF <40%. (2022 ESC Guidelines on cardio-oncology).",
    "examinationPearl": "In asymptomatic HER2-therapy CTRCD with LVEF 40–49%: do NOT reflexively halt curative trastuzumab — start ACEi/ARB + beta-blocker and monitor LVEF closely (\"permissive cardiotoxicity\"); hold trastuzumab if symptomatic or LVEF <40%.",
    "commonExaminationTrap": "Premature permanent discontinuation of adjuvant trastuzumab compromises breast cancer cure rates when asymptomatic LVEF 40–49% can be safely supported with ACEi/ARB + beta-blocker.",
    "guidelineIds": [
      {
        "id": "esc-2022-cardio-oncology"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0990",
    "batchId": "phase-7a-batch-20",
    "title": "Streptococcus gallolyticus (bovis) infective endocarditis mandatory colonoscopy",
    "category": "Infective endocarditis",
    "subcategory": "Streptococcus gallolyticus (bovis) infective endocarditis mandatory colonoscopy",
    "learningObjective": "Order mandatory complete colonoscopy in all patients diagnosed with Streptococcus gallolyticus (bovis) infective endocarditis.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate next investigation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 69-year-old man is diagnosed with native mitral valve infective endocarditis.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 69-year-old man is diagnosed with native mitral valve infective endocarditis. Three sets of blood cultures grow Streptococcus gallolyticus subsp. gallolyticus (formerly Streptococcus bovis biotype I). He has no gastrointestinal symptoms, no weight loss, and mild iron-deficiency anaemia (Hb 10.9 g/dL). Intravenous penicillin G is initiated with clinical improvement. Which non-cardiac investigation is mandatory (Class I) during or shortly after hospitalisation because of this specific causative organism?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Streptococcus gallolyticus (bovis) infective endocarditis mandatory colonoscopy (2023 ESC Guidelines for the management of endocarditis)",
        "abnormal": true
      }
    ],
    "options": [
      "Bronchoscopy with bronchoalveolar lavage",
      "Bone marrow trephine biopsy",
      "Upper airway nasendoscopy only",
      "Complete colonoscopy to screen for occult colorectal carcinoma or advanced premalignant colonic adenomas",
      "Renal parenchymal biopsy"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Infective endocarditis or bacteraemia caused by Streptococcus gallolyticus (formerly S. bovis biotype I) — as well as Enterococcus faecalis in older adults — has a very strong epidemiological association (up to 40–65%) with occult colorectal neoplasia (carcinoma or advanced villous adenomas), which serve as the portal of entry into the portal/systemic circulation. Both the 2023 ESC Endocarditis Guidelines and AHA guidelines assign a Class I recommendation for complete colonoscopy in all patients with S. gallolyticus IE.",
    "incorrectOptionExplanations": {
      "0": "S. gallolyticus is a colonic commensal, not a pulmonary pathogen.",
      "1": "Iron-deficiency anaemia with S. gallolyticus points to occult GI mucosal neoplasia rather than primary marrow malignancy.",
      "2": "Nasendoscopy evaluates upper aerodigestive lesions, not colorectal tumours.",
      "4": "Renal biopsy is only considered for unexplained progressive glomerulonephritis, not as portal-of-entry screening."
    },
    "pathophysiology": "Infective endocarditis or bacteraemia caused by Streptococcus gallolyticus (formerly S. bovis biotype I) — as well as Enterococcus faecalis in older adults — has a very strong epidemiological association (up to 40–65%) with occult colorectal neoplasia (carcinoma or advanced villous adenomas), which serve as the portal of entry into the portal/systemic circulation. Both the 2023 ESC Endocarditis Guidelines and AHA guidelines assign a Class I recommendation for complete colonoscopy in all patients with S. gallolyticus IE.",
    "clinicalReasoning": "Order mandatory complete colonoscopy in all patients diagnosed with Streptococcus gallolyticus (bovis) infective endocarditis. Streptococcus gallolyticus (S. bovis) endocarditis = mandatory colonoscopy (Class I) to rule out occult colorectal cancer or advanced polyps — and consider colonoscopy in unexplained E. faecalis IE too.",
    "clinicalManagementImplications": "Streptococcus gallolyticus (S. bovis) endocarditis = mandatory colonoscopy (Class I) to rule out occult colorectal cancer or advanced polyps — and consider colonoscopy in unexplained E. faecalis IE too. (2023 ESC Guidelines for the management of endocarditis).",
    "examinationPearl": "Streptococcus gallolyticus (S. bovis) endocarditis = mandatory colonoscopy (Class I) to rule out occult colorectal cancer or advanced polyps — and consider colonoscopy in unexplained E. faecalis IE too.",
    "commonExaminationTrap": "S. gallolyticus is a colonic commensal, not a pulmonary pathogen.",
    "guidelineIds": [
      {
        "id": "esc-2023-endocarditis"
      },
      {
        "id": "aha-2015-endocarditis-statement"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0991",
    "batchId": "phase-7a-batch-20",
    "title": "Infective endocarditis antibiotic prophylaxis high-risk cardiac conditions",
    "category": "Infective endocarditis",
    "subcategory": "Infective endocarditis antibiotic prophylaxis high-risk cardiac conditions",
    "learningObjective": "Identify high-risk cardiac conditions requiring infective endocarditis antibiotic prophylaxis before invasive dental procedures.",
    "difficulty": "Advanced",
    "questionType": "Guideline indication",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "Four adult patients present to their dentist for an invasive dental root canal extraction involving manipulation of the gingival mucosa and periapical tissue.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "Four adult patients present to their dentist for an invasive dental root canal extraction involving manipulation of the gingival mucosa and periapical tissue. None has a penicillin allergy. Which patient has a Class I indication for single-dose oral amoxicillin 2 g antibiotic prophylaxis 30–60 minutes before the invasive dental procedure under BOTH ESC (2023) and ACC/AHA guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Infective endocarditis antibiotic prophylaxis high-risk cardiac conditions (2023 ESC Endocarditis Guidelines; 2020 ACC/AHA VHD Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "A 40-year-old man with an isolated, unrepaired bicuspid aortic valve causing mild aortic regurgitation and no prior endocarditis",
      "A 68-year-old woman who underwent transcatheter aortic valve implantation (TAVI) 2 years ago",
      "A 32-year-old woman with mitral valve prolapse and moderate mitral regurgitation with no prior valve repair or endocarditis",
      "A 55-year-old man with a dual-chamber permanent pacemaker implanted 4 years ago",
      "A 28-year-old woman who had complete percutaneous closure of a secundum ASD 3 years ago with no residual shunt"
    ],
    "correctIndex": 1,
    "correctAnswerExplanation": "Antibiotic prophylaxis prior to high-risk oro-dental procedures is restricted strictly to patients at HIGHEST risk of adverse outcome from infective endocarditis (Class I in 2023 ESC and ACC/AHA): (1) any prosthetic heart valve — including surgical bioprosthetic, mechanical, transcatheter TAVI/TMVR, homograft, or prosthetic material used for valve repair (annuloplasty rings/clips), (2) prior history of infective endocarditis, (3) unrepaired cyanotic CHD, or CHD repaired with prosthetic material during the first 6 months (or lifelong if residual shunt/valvular regurgitation persists), and (4) ventricular assist devices (ESC 2023) / cardiac transplant recipients with valvulopathy (ACC/AHA).",
    "incorrectOptionExplanations": {
      "0": "Native bicuspid aortic valve without prior IE or prosthetic material is intermediate risk and does NOT warrant routine dental antibiotic prophylaxis.",
      "2": "Native mitral valve prolapse without prior IE or prosthetic repair material does not require antibiotic prophylaxis.",
      "3": "Pacemakers and ICDs alone do not carry an indication for dental IE antibiotic prophylaxis.",
      "4": "Completed ASD device closure >6 months ago with full endothelialisation and no residual shunt no longer requires prophylaxis."
    },
    "pathophysiology": "Antibiotic prophylaxis prior to high-risk oro-dental procedures is restricted strictly to patients at HIGHEST risk of adverse outcome from infective endocarditis (Class I in 2023 ESC and ACC/AHA): (1) any prosthetic heart valve — including surgical bioprosthetic, mechanical, transcatheter TAVI/TMVR, homograft, or prosthetic material used for valve repair (annuloplasty rings/clips), (2) prior history of infective endocarditis, (3) unrepaired cyanotic CHD, or CHD repaired with prosthetic material during the first 6 months (or lifelong if residual shunt/valvular regurgitation persists), and (4) ventricular assist devices (ESC 2023) / cardiac transplant recipients with valvulopathy (ACC/AHA).",
    "clinicalReasoning": "Identify high-risk cardiac conditions requiring infective endocarditis antibiotic prophylaxis before invasive dental procedures. High-risk IE dental prophylaxis = Prosthetic valves (including TAVI & repair rings), Previous IE, Unrepaired cyanotic CHD (or <6 months post-prosthetic repair / residual shunt), and VADs (ESC 2023).",
    "clinicalManagementImplications": "High-risk IE dental prophylaxis = Prosthetic valves (including TAVI & repair rings), Previous IE, Unrepaired cyanotic CHD (or <6 months post-prosthetic repair / residual shunt), and VADs (ESC 2023). (2023 ESC Endocarditis Guidelines; 2020 ACC/AHA VHD Guideline).",
    "examinationPearl": "High-risk IE dental prophylaxis = Prosthetic valves (including TAVI & repair rings), Previous IE, Unrepaired cyanotic CHD (or <6 months post-prosthetic repair / residual shunt), and VADs (ESC 2023).",
    "commonExaminationTrap": "Native bicuspid aortic valve without prior IE or prosthetic material is intermediate risk and does NOT warrant routine dental antibiotic prophylaxis.",
    "guidelineIds": [
      {
        "id": "esc-2023-endocarditis"
      },
      {
        "id": "acc-aha-2020-vhd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0992",
    "batchId": "phase-7a-batch-20",
    "title": "Blood-culture-negative infective endocarditis (Coxiella burnetii / Bartonella) serology and PCR",
    "category": "Infective endocarditis",
    "subcategory": "Blood-culture-negative infective endocarditis (Coxiella burnetii / Bartonella) serology and PCR",
    "learningObjective": "Investigate antibiotic-naive blood-culture-negative endocarditis using Coxiella burnetii and Bartonella serology and PCR.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate next investigation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 61-year-old sheep farmer with a bioprosthetic aortic valve presents with 4 months of low-grade fever, hepatosplenomegaly, weight loss, and a new perivalvular leak with an 8-mm vegetation on TEE.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 61-year-old sheep farmer with a bioprosthetic aortic valve presents with 4 months of low-grade fever, hepatosplenomegaly, weight loss, and a new perivalvular leak with an 8-mm vegetation on TEE. He has received NO prior antibiotics. Five sets of standard aerobic and anaerobic blood cultures remain completely sterile at 10 days. Which targeted diagnostic test panel is specifically indicated for antibiotic-naive blood-culture-negative infective endocarditis (BCNIE) in a patient with livestock exposure?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Blood-culture-negative infective endocarditis (Coxiella burnetii / Bartonella) serology and PCR (2023 ESC Endocarditis Guidelines; 2023 Duke-ISCVID IE Criteria)",
        "abnormal": true
      }
    ],
    "options": [
      "Repeat 10 more standard blood culture bottles without serological or molecular testing",
      "Empirical oral fluconazole monotherapy without further diagnostics",
      "Serum anti-streptolysin O (ASO) titre alone",
      "Chest radiograph and sputum microscopy alone",
      "Targeted serology and blood PCR for fastidious zoonotic organisms — specifically Coxiella burnetii (Phase I IgG titre >=1:800) and Bartonella species (plus Brucella/Tropheryma whipplei as indicated)"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "When blood-culture-negative infective endocarditis (BCNIE) occurs without prior antibiotic exposure, fastidious intracellular pathogens are the leading causes — classically Coxiella burnetii (Q fever, strongly associated with sheep/goat/cattle exposure and prosthetic valves; Phase I IgG >=1:800 is a Major Duke-ISCVID criterion!) and Bartonella quintana/henselae (homelessness, body lice, cats), as well as Brucella, Legionella, Mycoplasma, and Tropheryma whipplei. Targeted serology + specific blood PCR (and valve 16S rRNA PCR if surgery is performed) are Class I diagnostic steps under the 2023 ESC Endocarditis Guidelines.",
    "incorrectOptionExplanations": {
      "0": "Obligate intracellular organisms like Coxiella burnetii will never grow in routine blood culture bottles regardless of how many sets are drawn.",
      "1": "Fungal endocarditis typically occurs in immunocompromised hosts or IV drug use and does not treat Q fever endocarditis (which requires prolonged doxycycline + hydroxychloroquine for >=18–24 months).",
      "2": "ASO titre detects prior Group A streptococcal infection (rheumatic fever), not zoonotic BCNIE.",
      "3": "Chest radiography and sputum testing cannot identify Coxiella or Bartonella endocarditis."
    },
    "pathophysiology": "When blood-culture-negative infective endocarditis (BCNIE) occurs without prior antibiotic exposure, fastidious intracellular pathogens are the leading causes — classically Coxiella burnetii (Q fever, strongly associated with sheep/goat/cattle exposure and prosthetic valves; Phase I IgG >=1:800 is a Major Duke-ISCVID criterion!) and Bartonella quintana/henselae (homelessness, body lice, cats), as well as Brucella, Legionella, Mycoplasma, and Tropheryma whipplei. Targeted serology + specific blood PCR (and valve 16S rRNA PCR if surgery is performed) are Class I diagnostic steps under the 2023 ESC Endocarditis Guidelines.",
    "clinicalReasoning": "Investigate antibiotic-naive blood-culture-negative endocarditis using Coxiella burnetii and Bartonella serology and PCR. Sheep/cattle exposure + prosthetic valve + culture-negative IE = Q fever (Coxiella burnetii)! Phase I IgG >=1:800 is a Major Duke-ISCVID criterion, treated with doxycycline + hydroxychloroquine for 18–24 months.",
    "clinicalManagementImplications": "Sheep/cattle exposure + prosthetic valve + culture-negative IE = Q fever (Coxiella burnetii)! Phase I IgG >=1:800 is a Major Duke-ISCVID criterion, treated with doxycycline + hydroxychloroquine for 18–24 months. (2023 ESC Endocarditis Guidelines; 2023 Duke-ISCVID IE Criteria).",
    "examinationPearl": "Sheep/cattle exposure + prosthetic valve + culture-negative IE = Q fever (Coxiella burnetii)! Phase I IgG >=1:800 is a Major Duke-ISCVID criterion, treated with doxycycline + hydroxychloroquine for 18–24 months.",
    "commonExaminationTrap": "Obligate intracellular organisms like Coxiella burnetii will never grow in routine blood culture bottles regardless of how many sets are drawn.",
    "guidelineIds": [
      {
        "id": "esc-2023-endocarditis"
      },
      {
        "id": "duke-iscvid-2023-ie-criteria"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0993",
    "batchId": "phase-7a-batch-20",
    "title": "Electrical storm (recurrent ICD shocks) autonomic and antiarrhythmic management",
    "category": "Cardiac emergencies and critical care",
    "subcategory": "Electrical storm (recurrent ICD shocks) autonomic and antiarrhythmic management",
    "learningObjective": "Treat ischaemic monomorphic VT electrical storm using non-selective beta-blockade (propranolol), amiodarone, sedation, and early catheter ablation/stellate block.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate immediate management",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 67-year-old man with ischaemic cardiomyopathy (LVEF 26%) and a dual-chamber ICD presents to the emergency department after receiving 6 appropriate ICD shocks for recurrent monomorphic ventricular tachycardia over the past 4 hours.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 67-year-old man with ischaemic cardiomyopathy (LVEF 26%) and a dual-chamber ICD presents to the emergency department after receiving 6 appropriate ICD shocks for recurrent monomorphic ventricular tachycardia over the past 4 hours. He is anxious, diaphoretic, BP 102/64 mmHg, HR 96/min, potassium 3.6 mmol/L, magnesium 0.7 mmol/L. Initial IV amiodarone bolus has been administered, yet another episode of monomorphic VT occurs. Alongside electrolyte repletion (K+ >4.5 mmol/L, Mg2+ >1.0 mmol/L) and ICD reprogramming to reduce inappropriate/painful shocks, which pharmacological strategy is the cornerstone for suppressing sympathetic-driven electrical storm?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Electrical storm (recurrent ICD shocks) autonomic and antiarrhythmic management (2022 ESC Guidelines for the management of patients with ventricular arrhythmias and prevention of SCD)",
        "abnormal": true
      }
    ],
    "options": [
      "Administer a non-selective beta-blocker (e.g., propranolol, superior to selective metoprolol) combined with deep sedation/anxiolysis (and urgent catheter ablation or stellate ganglion blockade if refractory)",
      "Administer intravenous isoproterenol to accelerate sinus rhythm",
      "Administer intravenous flecainide 2 mg/kg bolus",
      "Administer intravenous dopamine infusion to maintain systolic BP >150 mmHg",
      "Disable all ICD tachycardia therapies permanently and discharge the patient home"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Electrical storm (>=3 distinct sustained VT/VF episodes within 24 hours) creates a vicious sympathetic surge cycle driven by pain and anxiety from recurrent shocks. Under the 2022 ESC VA/SCD Guidelines, Class I acute therapy combines: (1) beta-blockade — with non-selective beta-blockers (propranolol) proven superior to beta-1-selective metoprolol in reducing recurrent VT/VF in electrical storm by blocking beta-2-mediated presynaptic norepinephrine release and hypokalaemia — plus IV amiodarone, (2) mild-to-deep sedation/intubation to blunt sympathetic tone, (3) electrolyte optimisation and reversible trigger correction, (4) device reprogramming (preferring ATP over shocks), and (5) urgent catheter ablation or percutaneous left stellate ganglion block for refractory storm.",
    "incorrectOptionExplanations": {
      "1": "Isoproterenol is a beta-agonist that fuels ischaemic scar-related monomorphic VT storm (used only in pause-dependent torsades or Brugada/early repolarisation VF storm).",
      "2": "Flecainide is Class III Harm in ischaemic structural heart disease and worsens lethal VT/VF.",
      "3": "Dopamine is strongly proarrhythmic and exacerbates catecholamine-driven VT storm.",
      "4": "Discharging a patient during active electrical storm is fatal."
    },
    "pathophysiology": "Electrical storm (>=3 distinct sustained VT/VF episodes within 24 hours) creates a vicious sympathetic surge cycle driven by pain and anxiety from recurrent shocks. Under the 2022 ESC VA/SCD Guidelines, Class I acute therapy combines: (1) beta-blockade — with non-selective beta-blockers (propranolol) proven superior to beta-1-selective metoprolol in reducing recurrent VT/VF in electrical storm by blocking beta-2-mediated presynaptic norepinephrine release and hypokalaemia — plus IV amiodarone, (2) mild-to-deep sedation/intubation to blunt sympathetic tone, (3) electrolyte optimisation and reversible trigger correction, (4) device reprogramming (preferring ATP over shocks), and (5) urgent catheter ablation or percutaneous left stellate ganglion block for refractory storm.",
    "clinicalReasoning": "Treat ischaemic monomorphic VT electrical storm using non-selective beta-blockade (propranolol), amiodarone, sedation, and early catheter ablation/stellate block. In VT electrical storm, non-selective propranolol outperforms metoprolol! Combine propranolol + IV amiodarone + sedation (to break the shock-adrenaline feedback loop) + K+/Mg2+ repletion, and escalate early to stellate ganglion block or VT ablation.",
    "clinicalManagementImplications": "In VT electrical storm, non-selective propranolol outperforms metoprolol! Combine propranolol + IV amiodarone + sedation (to break the shock-adrenaline feedback loop) + K+/Mg2+ repletion, and escalate early to stellate ganglion block or VT ablation. (2022 ESC Guidelines for the management of patients with ventricular arrhythmias and prevention of SCD).",
    "examinationPearl": "In VT electrical storm, non-selective propranolol outperforms metoprolol! Combine propranolol + IV amiodarone + sedation (to break the shock-adrenaline feedback loop) + K+/Mg2+ repletion, and escalate early to stellate ganglion block or VT ablation.",
    "commonExaminationTrap": "Isoproterenol is a beta-agonist that fuels ischaemic scar-related monomorphic VT storm (used only in pause-dependent torsades or Brugada/early repolarisation VF storm).",
    "guidelineIds": [
      {
        "id": "esc-2022-va-scd"
      },
      {
        "id": "aha-acc-hrs-2017-va-scd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0994",
    "batchId": "phase-7a-batch-20",
    "title": "Targeted temperature management and fever prevention post-OHCA (TTM2 trial)",
    "category": "Cardiac emergencies and critical care",
    "subcategory": "Targeted temperature management and fever prevention post-OHCA (TTM2 trial)",
    "learningObjective": "Apply TTM2 evidence emphasising strict active fever prevention (<=37.5–37.8 C) in comatose post-cardiac arrest patients.",
    "difficulty": "Advanced",
    "questionType": "Landmark trial interpretation",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 58-year-old man achieves return of spontaneous circulation (ROSC) 18 minutes after a witnessed out-of-hospital VF cardiac arrest.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 58-year-old man achieves return of spontaneous circulation (ROSC) 18 minutes after a witnessed out-of-hospital VF cardiac arrest. He remains comatose (GCS 5) upon ICU admission. His initial ECG shows no ST-segment elevation, BP is 114/70 mmHg, and core temperature is 36.6 C. Based on the TTM2 randomised trial and updated post-resuscitation guidelines, which temperature management strategy is recommended for comatose post-cardiac arrest survivors?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Targeted temperature management and fever prevention post-OHCA (TTM2 trial) (TTM2 Trial; 2022 ESC VA/SCD Guidelines; Post-Resuscitation Care Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Mandatory deep hypothermia to 30 C for 72 hours in all survivors",
      "Allow permissive hyperthermia up to 39.5 C to combat post-arrest aspiration pneumonia",
      "Routine rapid infusion of 2 litres of 4 C iced saline in the ambulance before hospital arrival",
      "Active continuous temperature monitoring with strict prevention of fever (actively maintaining core temperature <=37.5–37.8 C for at least 72 hours), as targeted hypothermia at 33 C did not reduce 6-month mortality or poor neurological outcome compared with targeted normothermia with early fever treatment",
      "Immediate cessation of all temperature monitoring after 6 hours"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "In the landmark TTM2 trial (1,900 comatose OHCA survivors), targeted hypothermia at 33 C did NOT reduce 6-month all-cause mortality or poor functional neurological outcome compared with targeted normothermia featuring strict continuous temperature control and early active treatment of fever (>=37.8 C), while 33 C hypothermia increased haemodynamically significant arrhythmias. Consequently, modern ERC/ESICM and AHA post-cardiac arrest guidelines emphasise continuous core temperature monitoring and active fever prevention (maintaining temperature <=37.5–37.7 C for >=72 hours).",
    "incorrectOptionExplanations": {
      "0": "Deep hypothermia (30 C) causes severe coagulopathy, arrhythmias, and immunosuppression without neurological benefit.",
      "1": "Post-arrest fever strongly worsens hypoxic-ischaemic neuronal injury and must be actively prevented.",
      "2": "Prehospital cold saline infusion increased pulmonary oedema and rearrest without improving survival (Kim et al.).",
      "4": "Fever frequently peaks 24–72 hours post-ROSC, requiring continuous control for at least 72 hours."
    },
    "pathophysiology": "In the landmark TTM2 trial (1,900 comatose OHCA survivors), targeted hypothermia at 33 C did NOT reduce 6-month all-cause mortality or poor functional neurological outcome compared with targeted normothermia featuring strict continuous temperature control and early active treatment of fever (>=37.8 C), while 33 C hypothermia increased haemodynamically significant arrhythmias. Consequently, modern ERC/ESICM and AHA post-cardiac arrest guidelines emphasise continuous core temperature monitoring and active fever prevention (maintaining temperature <=37.5–37.7 C for >=72 hours).",
    "clinicalReasoning": "Apply TTM2 evidence emphasising strict active fever prevention (<=37.5–37.8 C) in comatose post-cardiac arrest patients. TTM2 shifted post-arrest temperature care from routine 33 C hypothermia to relentless, active fever prevention (<=37.5–37.8 C for >=72 h) — fever, not normothermia, is the enemy!",
    "clinicalManagementImplications": "TTM2 shifted post-arrest temperature care from routine 33 C hypothermia to relentless, active fever prevention (<=37.5–37.8 C for >=72 h) — fever, not normothermia, is the enemy! (TTM2 Trial; 2022 ESC VA/SCD Guidelines; Post-Resuscitation Care Guidelines).",
    "examinationPearl": "TTM2 shifted post-arrest temperature care from routine 33 C hypothermia to relentless, active fever prevention (<=37.5–37.8 C for >=72 h) — fever, not normothermia, is the enemy!",
    "commonExaminationTrap": "Deep hypothermia (30 C) causes severe coagulopathy, arrhythmias, and immunosuppression without neurological benefit.",
    "guidelineIds": [
      {
        "id": "esc-2022-va-scd"
      },
      {
        "id": "esc-2023-acs"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0995",
    "batchId": "phase-7a-batch-20",
    "title": "Immediate versus delayed coronary angiography in non-STEMI out-of-hospital cardiac arrest (COACT / TOMAHAWK)",
    "category": "Cardiac emergencies and critical care",
    "subcategory": "Immediate versus delayed coronary angiography in non-STEMI out-of-hospital cardiac arrest (COACT / TOMAHAWK)",
    "learningObjective": "Distinguish immediate angiography indications (post-ROSC STEMI/shock/instability) from delayed selective angiography in stable non-ST-elevation OHCA (COACT/TOMAHAWK).",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Landmark trial interpretation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 65-year-old man is resuscitated from an out-of-hospital ventricular fibrillation arrest.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 65-year-old man is resuscitated from an out-of-hospital ventricular fibrillation arrest. Following ROSC, he is haemodynamically stable (BP 118/74 mmHg without vasopressors, no recurrent ventricular arrhythmias, no cardiogenic shock). His post-ROSC 12-lead ECG shows normal sinus rhythm with left bundle branch block unchanged from a prior clinic ECG 2 years ago and NO ST-segment elevation. Bedside echo shows mild global hypokinesis without focal akinesis. Based on the COACT and TOMAHAWK trials and the 2023 ESC ACS Guidelines, what is the recommended timing of coronary angiography?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Immediate versus delayed coronary angiography in non-STEMI out-of-hospital cardiac arrest (COACT / TOMAHAWK) (2023 ESC ACS Guidelines; COACT & TOMAHAWK Trials)",
        "abnormal": true
      }
    ],
    "options": [
      "Routine immediate emergent coronary angiography (<2 hours) is Class I mandatory for every comatose OHCA survivor regardless of ECG",
      "Coronary angiography is permanently contraindicated after cardiac arrest",
      "Routine immediate angiography is NOT recommended over a delayed/selective strategy (Class III for routine immediate angiography in haemodynamically stable patients without ST-elevation); prioritise ICU stabilisation, neurological/non-coronary workup, and delayed angiography when clinically indicated",
      "Administer empirical systemic tenecteplase immediately without angiography",
      "Perform immediate surgical CABG before awakening the patient"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "Both COACT (shockable rhythms) and TOMAHAWK (all rhythms) randomised haemodynamically stable resuscitated OHCA patients WITHOUT ST-segment elevation on post-ROSC ECG to immediate versus delayed/selective coronary angiography. Neither trial showed any 30-day or 90-day survival benefit from immediate angiography (TOMAHAWK even showed a slightly higher composite of death/severe neurological deficit with immediate angiography). Accordingly, the 2023 ESC ACS Guidelines assign Class III (Not Recommended) to routine immediate angiography in haemodynamically stable OHCA without ST elevation, reserving immediate angiography for STEMI, cardiogenic shock, electrical instability, or ongoing severe ischaemia.",
    "incorrectOptionExplanations": {
      "0": "Immediate angiography is Class I for post-ROSC ST-segment elevation, NOT for stable patients without ST-elevation (COACT/TOMAHAWK).",
      "1": "Delayed angiography remains appropriate once stabilised if CAD/ischaemia is suspected.",
      "3": "Empirical fibrinolysis without STEMI or confirmed massive PE causes dangerous post-CPR haemorrhage.",
      "4": "Immediate blind CABG without angiography or neurological prognostication is inappropriate."
    },
    "pathophysiology": "Both COACT (shockable rhythms) and TOMAHAWK (all rhythms) randomised haemodynamically stable resuscitated OHCA patients WITHOUT ST-segment elevation on post-ROSC ECG to immediate versus delayed/selective coronary angiography. Neither trial showed any 30-day or 90-day survival benefit from immediate angiography (TOMAHAWK even showed a slightly higher composite of death/severe neurological deficit with immediate angiography). Accordingly, the 2023 ESC ACS Guidelines assign Class III (Not Recommended) to routine immediate angiography in haemodynamically stable OHCA without ST elevation, reserving immediate angiography for STEMI, cardiogenic shock, electrical instability, or ongoing severe ischaemia.",
    "clinicalReasoning": "Distinguish immediate angiography indications (post-ROSC STEMI/shock/instability) from delayed selective angiography in stable non-ST-elevation OHCA (COACT/TOMAHAWK). Post-OHCA angiography rule: ST-elevation or shock/electrical storm -> immediate cath lab; stable with NO ST-elevation -> delayed/selective strategy (COACT & TOMAHAWK).",
    "clinicalManagementImplications": "Post-OHCA angiography rule: ST-elevation or shock/electrical storm -> immediate cath lab; stable with NO ST-elevation -> delayed/selective strategy (COACT & TOMAHAWK). (2023 ESC ACS Guidelines; COACT & TOMAHAWK Trials).",
    "examinationPearl": "Post-OHCA angiography rule: ST-elevation or shock/electrical storm -> immediate cath lab; stable with NO ST-elevation -> delayed/selective strategy (COACT & TOMAHAWK).",
    "commonExaminationTrap": "Immediate angiography is Class I for post-ROSC ST-segment elevation, NOT for stable patients without ST-elevation (COACT/TOMAHAWK).",
    "guidelineIds": [
      {
        "id": "esc-2023-acs"
      },
      {
        "id": "esc-2022-va-scd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0996",
    "batchId": "phase-7a-batch-20",
    "title": "Amiodarone-induced thyrotoxicosis Type 1 versus Type 2 differentiation",
    "category": "Cardiovascular pharmacology",
    "subcategory": "Amiodarone-induced thyrotoxicosis Type 1 versus Type 2 differentiation",
    "learningObjective": "Differentiate AIT Type 1 (increased vascularity -> thionamides) from AIT Type 2 (absent vascularity -> glucocorticoids) using thyroid colour-flow Doppler.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Investigation interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 64-year-old man who has taken oral amiodarone 200 mg daily for 22 months for recurrent ventricular tachycardia develops weight loss, tremor, and worsening tachycardia.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 64-year-old man who has taken oral amiodarone 200 mg daily for 22 months for recurrent ventricular tachycardia develops weight loss, tremor, and worsening tachycardia. Thyroid function tests confirm overt hyperthyroidism (TSH <0.01 mIU/L, markedly elevated free T4 and free T3). Anti-TSH receptor antibodies and anti-TPO antibodies are negative. Thyroid colour-flow Doppler ultrasonography reveals a normal-sized, homogeneous, non-nodular gland with ABSENT/markedly reduced intrathyroidal vascularity. Which subtype of amiodarone-induced thyrotoxicosis (AIT) is present, and what is its specific first-line pharmacological treatment?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Amiodarone-induced thyrotoxicosis Type 1 versus Type 2 differentiation (ESC Arrhythmia Guidelines; European Thyroid Association AIT Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "AIT Type 1 (iodine-induced hyperproduction in an autonomous nodular gland); treat with potassium iodide drops",
      "AIT Type 2 (destructive thyroiditis); treat with radioiodine ablation immediately",
      "Factitious levothyroxine ingestion; observe without treatment",
      "Subacute hypothyroidism; start levothyroxine 100 mcg daily",
      "AIT Type 2 (drug-induced destructive thyroiditis in a previously normal thyroid with absent Doppler vascularity); treat first-line with oral glucocorticoids (e.g., prednisolone 30–40 mg daily)"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Amiodarone-induced thyrotoxicosis comprises two distinct mechanisms: AIT Type 1 is iodine-induced hormone overproduction (Jod-Basedow phenomenon) occurring in underlying multinodular goitre or latent Graves disease, showing INCREASED vascularity on colour-flow Doppler and treated with thionamides (carbimazole/methimazole +/- potassium perchlorate). AIT Type 2 is a direct cytotoxic destructive thyroiditis in a previously normal thyroid releasing preformed hormone, showing ABSENT/reduced vascularity on colour-flow Doppler, negative thyroid autoantibodies, and treated first-line with oral glucocorticoids (prednisolone). (In mixed/indeterminate severe cases, combine both thionamides and steroids.)",
    "incorrectOptionExplanations": {
      "0": "AIT Type 1 exhibits increased vascularity and underlying thyroid nodularity/autoimmunity — and potassium iodide worsens iodine load.",
      "1": "Radioiodine uptake is near-zero in AIT Type 2 because the gland is saturated with amiodarone iodine and inflamed, rendering radioiodine ineffective.",
      "2": "Overt hyperthyroidism after 22 months of amiodarone with absent gland vascularity is textbook AIT Type 2.",
      "3": "Suppressed TSH with elevated free T4/T3 is overt hyperthyroidism, not hypothyroidism."
    },
    "pathophysiology": "Amiodarone-induced thyrotoxicosis comprises two distinct mechanisms: AIT Type 1 is iodine-induced hormone overproduction (Jod-Basedow phenomenon) occurring in underlying multinodular goitre or latent Graves disease, showing INCREASED vascularity on colour-flow Doppler and treated with thionamides (carbimazole/methimazole +/- potassium perchlorate). AIT Type 2 is a direct cytotoxic destructive thyroiditis in a previously normal thyroid releasing preformed hormone, showing ABSENT/reduced vascularity on colour-flow Doppler, negative thyroid autoantibodies, and treated first-line with oral glucocorticoids (prednisolone). (In mixed/indeterminate severe cases, combine both thionamides and steroids.)",
    "clinicalReasoning": "Differentiate AIT Type 1 (increased vascularity -> thionamides) from AIT Type 2 (absent vascularity -> glucocorticoids) using thyroid colour-flow Doppler. AIT colour-flow Doppler shortcut: High flow = Type 1 (making too much hormone -> carbimazole/methimazole); Zero flow = Type 2 (destructive thyroiditis leaking stored hormone -> prednisolone).",
    "clinicalManagementImplications": "AIT colour-flow Doppler shortcut: High flow = Type 1 (making too much hormone -> carbimazole/methimazole); Zero flow = Type 2 (destructive thyroiditis leaking stored hormone -> prednisolone). (ESC Arrhythmia Guidelines; European Thyroid Association AIT Guidelines).",
    "examinationPearl": "AIT colour-flow Doppler shortcut: High flow = Type 1 (making too much hormone -> carbimazole/methimazole); Zero flow = Type 2 (destructive thyroiditis leaking stored hormone -> prednisolone).",
    "commonExaminationTrap": "AIT Type 1 exhibits increased vascularity and underlying thyroid nodularity/autoimmunity — and potassium iodide worsens iodine load.",
    "guidelineIds": [
      {
        "id": "esc-2024-af"
      },
      {
        "id": "esc-2022-va-scd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0997",
    "batchId": "phase-7a-batch-20",
    "title": "Large v-wave on pulmonary capillary wedge pressure tracing differential diagnosis",
    "category": "Haemodynamics and cardiac catheterisation",
    "subcategory": "Large v-wave on pulmonary capillary wedge pressure tracing differential diagnosis",
    "learningObjective": "Recognise the full differential diagnosis of giant v-waves on PAWP tracings (acute severe MR, acute VSD, and stiff left atrium).",
    "difficulty": "Advanced",
    "questionType": "Haemodynamic waveform interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 68-year-old woman with acute myocardial infarction undergoes right heart catheterisation for pulmonary oedema.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 68-year-old woman with acute myocardial infarction undergoes right heart catheterisation for pulmonary oedema. The pulmonary artery wedge pressure (PAWP) tracing reveals a mean PAWP of 24 mmHg with giant peaked systolic v-waves reaching 56 mmHg occurring immediately after the T wave on ECG, accompanied by a sharp y descent. Urgent echocardiography shows mild-to-moderate mitral regurgitation only, but a newly ruptured apical ventricular septum with a large left-to-right shunt. Which physiological principle explains giant v-waves on a PAWP tracing even in the absence of severe mitral regurgitation?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Large v-wave on pulmonary capillary wedge pressure tracing differential diagnosis (AHA Cardiogenic Shock Statement; Invasive Haemodynamics Principles)",
        "abnormal": true
      }
    ],
    "options": [
      "Giant v-waves are 100% pathognomonic exclusively for severe mitral regurgitation",
      "Giant v-waves reflect rapid excessive late-systolic inflow into a non-compliant left atrium (such as acute severe MR, acute VSD with massive pulmonary venous return, or severe LV/LA stiffness in acute ischaemia/HFpEF)",
      "Giant v-waves occur solely from tricuspid regurgitation transmitted forward into the pulmonary wedge tracing",
      "Giant v-waves represent atrial contraction against a stenotic mitral valve in late diastole",
      "Giant v-waves are caused exclusively by right atrial pressure exceeding 30 mmHg"
    ],
    "correctIndex": 1,
    "correctAnswerExplanation": "Although acute severe mitral regurgitation is the most famous cause of giant v-waves on the PAWP tracing (because a large regurgitant volume enters a small, non-compliant left atrium during ventricular systole), giant v-waves are NOT specific to MR. Any condition causing high volume inflow into a stiff, non-compliant left atrium during ventricular systole generates a tall v-wave — most notably acute post-MI ventricular septal defect (massive left-to-right shunt returning torrential pulmonary venous flow into the LA), severe diastolic dysfunction/LA stiffness, or tachycardia/hypervolaemia.",
    "incorrectOptionExplanations": {
      "0": "Giant v-waves are sensitive for acute severe MR but NOT 100% specific — acute VSD and stiff non-compliant LA also generate giant v-waves.",
      "2": "Tricuspid regurgitation produces prominent systolic c-v waves in the RIGHT atrial tracing, not the left-sided PAWP tracing.",
      "3": "Atrial contraction in late diastole generates the a-wave (prominent in mitral stenosis), not the systolic v-wave.",
      "4": "Elevated right atrial pressure does not generate giant left-atrial v-waves on a properly wedged PAWP tracing."
    },
    "pathophysiology": "Although acute severe mitral regurgitation is the most famous cause of giant v-waves on the PAWP tracing (because a large regurgitant volume enters a small, non-compliant left atrium during ventricular systole), giant v-waves are NOT specific to MR. Any condition causing high volume inflow into a stiff, non-compliant left atrium during ventricular systole generates a tall v-wave — most notably acute post-MI ventricular septal defect (massive left-to-right shunt returning torrential pulmonary venous flow into the LA), severe diastolic dysfunction/LA stiffness, or tachycardia/hypervolaemia.",
    "clinicalReasoning": "Recognise the full differential diagnosis of giant v-waves on PAWP tracings (acute severe MR, acute VSD, and stiff left atrium). Giant v-waves on PAWP are NOT exclusive to acute severe MR — always also think of acute post-MI VSD (torrential pulmonary venous return) and a stiff, non-compliant left atrium!",
    "clinicalManagementImplications": "Giant v-waves on PAWP are NOT exclusive to acute severe MR — always also think of acute post-MI VSD (torrential pulmonary venous return) and a stiff, non-compliant left atrium! (AHA Cardiogenic Shock Statement; Invasive Haemodynamics Principles).",
    "examinationPearl": "Giant v-waves on PAWP are NOT exclusive to acute severe MR — always also think of acute post-MI VSD (torrential pulmonary venous return) and a stiff, non-compliant left atrium!",
    "commonExaminationTrap": "Giant v-waves are sensitive for acute severe MR but NOT 100% specific — acute VSD and stiff non-compliant LA also generate giant v-waves.",
    "guidelineIds": [
      {
        "id": "scai-2022-shock-classification"
      },
      {
        "id": "aha-2017-cardiogenic-shock-statement"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0998",
    "batchId": "phase-7a-batch-20",
    "title": "Left ventricular end-diastolic pressure measurement timing and pre-a wave versus post-a wave",
    "category": "Haemodynamics and cardiac catheterisation",
    "subcategory": "Left ventricular end-diastolic pressure measurement timing and pre-a wave versus post-a wave",
    "learningObjective": "Identify true LVEDP at the post-a-wave z-point and apply end-expiratory measurement standardisation.",
    "difficulty": "Advanced",
    "questionType": "Haemodynamic waveform interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 90,
    "patientDemographics": "During left heart catheterisation in a 71-year-old man with severe aortic stenosis and concentric LV hypertrophy, the fluid-filled pigtail LV pressure tracing at end-expiration shows a pre-a-wave LV diastolic pressure of 14 mmHg, followed by a prominent atrial kick raising pressure to 28 mmHg immediately after the a-wave (at the z-point / onset of QRS complex).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "During left heart catheterisation in a 71-year-old man with severe aortic stenosis and concentric LV hypertrophy, the fluid-filled pigtail LV pressure tracing at end-expiration shows a pre-a-wave LV diastolic pressure of 14 mmHg, followed by a prominent atrial kick raising pressure to 28 mmHg immediately after the a-wave (at the z-point / onset of QRS complex). Which measurement represents the true left ventricular end-diastolic pressure (LVEDP), and why is end-expiration the standard respiratory phase for measuring intracardiac pressures?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Left ventricular end-diastolic pressure measurement timing and pre-a wave versus post-a wave (2022 ESC/ERS PH Guidelines; 2019 HFA-ESC HFpEF Diagnostic Consensus)",
        "abnormal": true
      }
    ],
    "options": [
      "14 mmHg; pressures are measured at peak inspiration because intrathoracic pressure is most negative",
      "21 mmHg (mean of pre-a and post-a); respiratory phase does not affect intrathoracic pressure",
      "28 mmHg; pressures are measured at mid-inspiration to offset mitral regurgitation",
      "28 mmHg (post-a wave / z-point at onset of ventricular isovolumic contraction); end-expiration is used because intrathoracic (pleural) pressure is closest to zero (atmospheric reference), minimising respiratory swings",
      "14 mmHg; the a-wave represents passive mitral valve opening artefact"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Left ventricular end-diastolic pressure (LVEDP) is measured immediately following the atrial contraction (post-a wave) at the z-point — corresponding to the onset of the QRS complex / commencement of ventricular systolic pressure upstroke (28 mmHg here, reflecting forceful atrial booster contraction into a stiff hypertrophied LV). All intracardiac pressures (RAP, PAP, PAWP, LVEDP) are measured at END-EXPIRATION (in both spontaneously breathing and mechanically ventilated patients without severe COPD/auto-PEEP) because pleural/intrathoracic pressure approaches 0 mmHg (atmospheric), eliminating negative inspiratory or positive-pressure ventilatory offsets.",
    "incorrectOptionExplanations": {
      "0": "14 mmHg is the pre-a-wave pressure (closer to mean LA pressure), and measuring at peak inspiration falsely lowers pressures due to negative intrathoracic pressure.",
      "1": "LVEDP is specifically the post-a-wave pressure (z-point), not an average, and respiratory variation heavily alters intracardiac readings.",
      "2": "Mid-inspiration still carries negative pleural pressure; end-expiration is the haemodynamic standard.",
      "4": "The a-wave represents active atrial systole, not an artefact."
    },
    "pathophysiology": "Left ventricular end-diastolic pressure (LVEDP) is measured immediately following the atrial contraction (post-a wave) at the z-point — corresponding to the onset of the QRS complex / commencement of ventricular systolic pressure upstroke (28 mmHg here, reflecting forceful atrial booster contraction into a stiff hypertrophied LV). All intracardiac pressures (RAP, PAP, PAWP, LVEDP) are measured at END-EXPIRATION (in both spontaneously breathing and mechanically ventilated patients without severe COPD/auto-PEEP) because pleural/intrathoracic pressure approaches 0 mmHg (atmospheric), eliminating negative inspiratory or positive-pressure ventilatory offsets.",
    "clinicalReasoning": "Identify true LVEDP at the post-a-wave z-point and apply end-expiratory measurement standardisation. In stiff hypertrophied ventricles (AS, HCM), LVEDP (post-a wave) can markedly exceed mean LA pressure/PAWP — always measure at the z-point at end-expiration (when intrathoracic pressure ≈ 0).",
    "clinicalManagementImplications": "In stiff hypertrophied ventricles (AS, HCM), LVEDP (post-a wave) can markedly exceed mean LA pressure/PAWP — always measure at the z-point at end-expiration (when intrathoracic pressure ≈ 0). (2022 ESC/ERS PH Guidelines; 2019 HFA-ESC HFpEF Diagnostic Consensus).",
    "examinationPearl": "In stiff hypertrophied ventricles (AS, HCM), LVEDP (post-a wave) can markedly exceed mean LA pressure/PAWP — always measure at the z-point at end-expiration (when intrathoracic pressure ≈ 0).",
    "commonExaminationTrap": "14 mmHg is the pre-a-wave pressure (closer to mean LA pressure), and measuring at peak inspiration falsely lowers pressures due to negative intrathoracic pressure.",
    "guidelineIds": [
      {
        "id": "esc-ers-2022-ph"
      },
      {
        "id": "hfa-esc-2019-hfpef-consensus"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0999",
    "batchId": "phase-7a-batch-20",
    "title": "Overdamped versus underdamped arterial pressure waveform recognition",
    "category": "Haemodynamics and cardiac catheterisation",
    "subcategory": "Overdamped versus underdamped arterial pressure waveform recognition",
    "learningObjective": "Interpret square-wave fast-flush tests to diagnose underdamped versus overdamped arterial pressure transducers.",
    "difficulty": "Advanced",
    "questionType": "Haemodynamic waveform interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 90,
    "patientDemographics": "During femoral arterial catheterisation, a fast-flush (square-wave) test is performed on the pressure transducer system.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "During femoral arterial catheterisation, a fast-flush (square-wave) test is performed on the pressure transducer system. Upon releasing the flush valve, the tracing drops sharply below baseline and oscillates through 5 prominent high-amplitude ringing cycles before settling. The arterial waveform shows tall narrow systolic spikes (\"whip\" artefact), exaggerated pulse pressure (172/58 mmHg vs brachial cuff 142/74 mmHg), and a deeply notched dicrotic notch. What dynamic response error is demonstrated, and which single arterial pressure parameter remains least distorted?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Overdamped versus underdamped arterial pressure waveform recognition (Invasive Haemodynamics & Arterial Monitoring Standards)",
        "abnormal": true
      }
    ],
    "options": [
      "Underdamped (\"whip/ringing\") transducer system — overestimates systolic BP and underestimates diastolic BP, while mean arterial pressure (MAP) remains relatively accurate",
      "Overdamped transducer system — underestimates systolic BP and overestimates diastolic BP, caused by an air bubble in the tubing",
      "Optimal critically damped transducer system requiring no correction",
      "Severe aortic regurgitation proven solely by the 5 square-wave oscillations",
      "Zero-reference levelling error exclusively, which only shifts diastolic pressure"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "In a fast-flush (square-wave) dynamic response test, an optimally damped arterial transducer exhibits 1 to 2 oscillations before returning to the arterial waveform. Zero oscillations with a sluggish rounded upstroke and absent dicrotic notch indicates OVERDAMPING (air bubbles, clot, kinked/compliant tubing -> artificially LOW systolic BP, HIGH diastolic BP). Three or more high-amplitude ringing oscillations indicate UNDERDAMPING (excessively long stiff tubing, loose connections -> artificially HIGH systolic overshoot/\"whip\", LOW diastolic BP). Crucially, in both underdamping and overdamping, the area under the curve — Mean Arterial Pressure (MAP) — remains relatively accurate.",
    "incorrectOptionExplanations": {
      "1": "Overdamping shows NO oscillations after the square-wave flush, blunts the dicrotic notch, and underestimates SBP.",
      "2": "Optimal damping exhibits 1–2 oscillations; 5 ringing cycles clearly represent underdamping.",
      "3": "Square-wave test oscillations reflect the physical natural frequency and damping coefficient of the tubing/transducer, not aortic valve pathology.",
      "4": "Transducer height mislevelling shifts SBP, DBP, and MAP equally (~0.74 mmHg per cm of water / ~2 mmHg per inch), without causing 5 ringing oscillations."
    },
    "pathophysiology": "In a fast-flush (square-wave) dynamic response test, an optimally damped arterial transducer exhibits 1 to 2 oscillations before returning to the arterial waveform. Zero oscillations with a sluggish rounded upstroke and absent dicrotic notch indicates OVERDAMPING (air bubbles, clot, kinked/compliant tubing -> artificially LOW systolic BP, HIGH diastolic BP). Three or more high-amplitude ringing oscillations indicate UNDERDAMPING (excessively long stiff tubing, loose connections -> artificially HIGH systolic overshoot/\"whip\", LOW diastolic BP). Crucially, in both underdamping and overdamping, the area under the curve — Mean Arterial Pressure (MAP) — remains relatively accurate.",
    "clinicalReasoning": "Interpret square-wave fast-flush tests to diagnose underdamped versus overdamped arterial pressure transducers. Fast-flush test rule: 1–2 oscillations = optimal; 0 oscillations = overdamped (air/clot -> falsely low SBP); >=3 oscillations = underdamped (ringing -> falsely high SBP). In BOTH, MAP stays trustworthy!",
    "clinicalManagementImplications": "Fast-flush test rule: 1–2 oscillations = optimal; 0 oscillations = overdamped (air/clot -> falsely low SBP); >=3 oscillations = underdamped (ringing -> falsely high SBP). In BOTH, MAP stays trustworthy! (Invasive Haemodynamics & Arterial Monitoring Standards).",
    "examinationPearl": "Fast-flush test rule: 1–2 oscillations = optimal; 0 oscillations = overdamped (air/clot -> falsely low SBP); >=3 oscillations = underdamped (ringing -> falsely high SBP). In BOTH, MAP stays trustworthy!",
    "commonExaminationTrap": "Overdamping shows NO oscillations after the square-wave flush, blunts the dicrotic notch, and underestimates SBP.",
    "guidelineIds": [
      {
        "id": "scai-2022-shock-classification"
      },
      {
        "id": "aha-2017-cardiogenic-shock-statement"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1000",
    "batchId": "phase-7a-batch-20",
    "title": "Exercise right heart catheterisation haemodynamic criteria for occult HFpEF",
    "category": "Haemodynamics and cardiac catheterisation",
    "subcategory": "Exercise right heart catheterisation haemodynamic criteria for occult HFpEF",
    "learningObjective": "Diagnose occult HFpEF on invasive exercise right heart catheterisation using peak PAWP >=25 mmHg and delta-PAWP/delta-CO slope >2.0 mmHg/L/min.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Investigation interpretation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 66-year-old woman with obesity and unexplained exertional dyspnoea has normal resting LVEF (62%), borderline echocardiographic diastolic indices, and normal resting NT-proBNP (95 pg/mL).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 66-year-old woman with obesity and unexplained exertional dyspnoea has normal resting LVEF (62%), borderline echocardiographic diastolic indices, and normal resting NT-proBNP (95 pg/mL). She undergoes invasive supine bicycle exercise right heart catheterisation. At rest, PAWP is 12 mmHg, mPAP is 18 mmHg, and cardiac output (CO) is 4.8 L/min. At peak exercise (60 W), PAWP rises steeply to 28 mmHg, mPAP reaches 44 mmHg, and CO increases to 9.8 L/min. Which invasive exercise haemodynamic thresholds confirm the diagnosis of occult HFpEF?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Exercise right heart catheterisation haemodynamic criteria for occult HFpEF (2019 HFA-ESC HFpEF Consensus; 2017 ERS Exercise Haemodynamics Statement; 2022 ESC/ERS PH Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Peak exercise PAWP must exceed 45 mmHg to diagnose HFpEF; this study is normal",
      "A resting PAWP of 12 mmHg permanently rules out HFpEF regardless of exercise haemodynamics",
      "Exercise delta-mPAP / delta-CO slope of 5.2 mmHg/L/min excludes post-capillary left heart disease",
      "Isolated exercise pulmonary arterial hypertension (pre-capillary) because PAWP rose to 28 mmHg",
      "Peak supine exercise PAWP >=25 mmHg (here 28 mmHg) AND delta-PAWP / delta-CO slope >2.0 mmHg/L/min (here [28 - 12] / [9.8 - 4.8] = 3.2 mmHg/L/min) definitively confirm occult HFpEF"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Many patients with early or obesity-related HFpEF exhibit normal resting filling pressures (PAWP <=15 mmHg) and normal natriuretic peptides at rest, yet experience steep abnormal rises in left atrial pressure during physical exertion. Under the 2019 HFA-ESC HFpEF Consensus and 2017 ERS Exercise Haemodynamics Statement, the gold-standard invasive confirmation of occult HFpEF is supine exercise PAWP >=25 mmHg (or >=20 mmHg upright) and/or a delta-PAWP / delta-CO slope >2.0 mmHg/L/min. Here, peak exercise PAWP = 28 mmHg and delta-PAWP/delta-CO = (28 - 12)/(9.8 - 4.8) = 16 / 5.0 = 3.2 mmHg/L/min, unequivocally proving occult HFpEF (with secondary exercise PH: delta-mPAP/delta-CO = 26/5 = 5.2 >3.0 mmHg/L/min driven by left atrial pressure).",
    "incorrectOptionExplanations": {
      "0": "The validated supine exercise cut-off for occult HFpEF is >=25 mmHg, not 45 mmHg.",
      "1": "Normal resting PAWP occurs in ~30–40% of HFpEF patients, which is precisely why invasive exercise haemodynamics are the gold standard.",
      "2": "An elevated delta-mPAP/delta-CO slope (>3.0 mmHg/L/min) occurs in BOTH pre-capillary and post-capillary exercise PH; the steep rise in PAWP (>=25 mmHg and slope >2.0) proves a post-capillary HFpEF driver.",
      "3": "Pre-capillary exercise PH requires peak PAWP <25 mmHg (normal wedge response); PAWP 28 mmHg confirms post-capillary left heart disease."
    },
    "pathophysiology": "Many patients with early or obesity-related HFpEF exhibit normal resting filling pressures (PAWP <=15 mmHg) and normal natriuretic peptides at rest, yet experience steep abnormal rises in left atrial pressure during physical exertion. Under the 2019 HFA-ESC HFpEF Consensus and 2017 ERS Exercise Haemodynamics Statement, the gold-standard invasive confirmation of occult HFpEF is supine exercise PAWP >=25 mmHg (or >=20 mmHg upright) and/or a delta-PAWP / delta-CO slope >2.0 mmHg/L/min. Here, peak exercise PAWP = 28 mmHg and delta-PAWP/delta-CO = (28 - 12)/(9.8 - 4.8) = 16 / 5.0 = 3.2 mmHg/L/min, unequivocally proving occult HFpEF (with secondary exercise PH: delta-mPAP/delta-CO = 26/5 = 5.2 >3.0 mmHg/L/min driven by left atrial pressure).",
    "clinicalReasoning": "Diagnose occult HFpEF on invasive exercise right heart catheterisation using peak PAWP >=25 mmHg and delta-PAWP/delta-CO slope >2.0 mmHg/L/min. Invasive exercise RHC cut-offs: Supine exercise PAWP >=25 mmHg or delta-PAWP/delta-CO >2.0 mmHg/L/min = occult HFpEF; delta-mPAP/delta-CO >3.0 mmHg/L/min = exercise PH.",
    "clinicalManagementImplications": "Invasive exercise RHC cut-offs: Supine exercise PAWP >=25 mmHg or delta-PAWP/delta-CO >2.0 mmHg/L/min = occult HFpEF; delta-mPAP/delta-CO >3.0 mmHg/L/min = exercise PH. (2019 HFA-ESC HFpEF Consensus; 2017 ERS Exercise Haemodynamics Statement; 2022 ESC/ERS PH Guidelines).",
    "examinationPearl": "Invasive exercise RHC cut-offs: Supine exercise PAWP >=25 mmHg or delta-PAWP/delta-CO >2.0 mmHg/L/min = occult HFpEF; delta-mPAP/delta-CO >3.0 mmHg/L/min = exercise PH.",
    "commonExaminationTrap": "The validated supine exercise cut-off for occult HFpEF is >=25 mmHg, not 45 mmHg.",
    "guidelineIds": [
      {
        "id": "hfa-esc-2019-hfpef-consensus"
      },
      {
        "id": "ers-2017-exercise-haemodynamics"
      },
      {
        "id": "esc-ers-2022-ph"
      }
    ]
  }),
];
