/**
 * Phase 7A General Cardiology Question Bank — Batch 15D (GC-0739 to GC-0750)
 * Categories: Cardiovascular disease in pregnancy (1), Cardio-oncology (1),
 * Infective endocarditis (2), Cardiac emergencies and critical care (3),
 * Cardiovascular pharmacology (1), Haemodynamics and cardiac catheterisation (4).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_15D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0739',
    batchId: 'phase-7a-batch-15',
    title: 'Modified WHO (mWHO) Class IV pregnancy contraindications: Marfan >45 mm, PAH, severe MS, and LVEF <30%',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Pre-pregnancy risk stratification (mWHO IV classification)',
    learningObjective: 'Identify modified WHO (mWHO) Class IV maternal cardiovascular conditions carrying an extremely high risk of maternal mortality/severe morbidity (pregnancy contraindicated / strong counselling against pregnancy): pulmonary arterial hypertension of any cause, severe LV dysfunction (LVEF <30% / NYHA III–IV), prior PPCM with any residual LV dysfunction, severe symptomatic AS or severe MS, Marfan aorta >45 mm (or BAV >50 mm / vascular EDS), and severe native coarctation.',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '28-year-old woman with Marfan syndrome and a 47 mm aortic root seeking pre-conception counselling.',
    medicalHistory: 'Confirmed pathogenic FBN1 variant (Marfan syndrome); aortic root diameter 47 mm at sinuses of Valsalva on gated CMR/echo; trivial aortic regurgitation, LVEF 62%.',
    clinicalExamination: 'BP 114/68 mmHg, HR 64 bpm, Marfanoid habitus, normal heart sounds.',
    clinicalVignette:
      'A 28-year-old woman with genetically confirmed Marfan syndrome (FBN1 variant) attends pre-conception cardiology clinic wishing to become pregnant. Cardiac MRI and echocardiography confirm an aortic root diameter of 47 mm at the sinuses of Valsalva with trivial aortic regurgitation and normal LVEF (62%). Under the 2025 ESC Pregnancy and Cardiovascular Disease Guidelines, what is her modified WHO (mWHO) risk class and pre-conception management recommendation?',
    investigations: [
      { label: 'Pre-Conception Aortic Imaging', value: 'Marfan syndrome (FBN1+); aortic root diameter 47 mm (>45 mm cutoff); trivial AR, LVEF 62%', abnormal: true },
    ],
    options: [
      'mWHO Class IV (extremely high risk of fatal Type A aortic dissection during late pregnancy/postpartum — pregnancy is strongly advised AGAINST while root >45 mm!); recommend prophylactic valve-sparing aortic root replacement (David procedure) BEFORE attempting pregnancy (noting residual distal descending aorta still carries dissection risk requiring strict beta-blocker therapy and close pregnancy surveillance even post-root repair!)',
      'mWHO Class I; pregnancy carries no elevated risk until the Marfan aortic root exceeds 55 mm',
      'mWHO Class II; simply switch from beta-blocker to losartan throughout pregnancy',
      'mWHO Class II–III; proceed with pregnancy now and perform elective vaginal delivery with prolonged pushing',
      'mWHO Class I after stopping beta-blockers prior to conception',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'During the 3rd trimester and early postpartum period, oestrogen/progesterone-mediated aortic medial softening PLUS a 40–50% surge in cardiac output and blood volume dramatically increases Type A aortic dissection risk in Marfan syndrome! Under the 2025 ESC Pregnancy Guidelines, an aortic root >45 mm in Marfan syndrome (or >50 mm in bicuspid aortic valve, or >40–45 mm in Loeys-Dietz, or ANY vascular Ehlers-Danlos COL3A1!) is classified as mWHO CLASS IV (pregnancy contraindicated / strongly discouraged without prior surgery!). Prophylactic valve-sparing aortic root replacement BEFORE pregnancy is Class I recommended when the Marfan aortic root exceeds 45 mm (consider ≥40–45 mm in patients planning pregnancy). Beta-blockers (metoprolol/bisoprolol) MUST be continued throughout pregnancy (NEVER losartan/ARBs — teratogenic!), and even after root replacement, surveillance continues because Type B descending aortic dissection can still occur!',
    incorrectOptionExplanations: {
      '1': '55 mm is for sporadic aneurysms in non-pregnant adults — in Marfan pregnancy, >45 mm is mWHO Class IV with prohibitive Type A dissection risk!',
      '2': 'ARBs (losartan) are strictly Class III TERATOGENIC in pregnancy and must be switched to pregnancy-safe beta-blockers (metoprolol/bisoprolol) BEFORE conception!',
      '3': 'Proceeding without root repair at 47 mm risks fatal Type A dissection, and prolonged Valsalva pushing spikes aortic wall stress (Caesarean delivery is recommended if Marfan aorta >45 mm!).',
      '4': 'Beta-blockers must be CONTINUED throughout pregnancy in Marfan syndrome (Class I) to blunt aortic wall shear stress.',
    },
    pathophysiology:
      'Pregnancy hormones inhibit aortic collagen/elastin cross-linking while hypervolaemia and labour catecholamines amplify systolic wall tension across the fibrillin-1-deficient aortic root.',
    clinicalReasoning:
      'Marfan syndrome + Aortic root 47 mm (>45 mm) -> mWHO Class IV -> Advise prophylactic valve-sparing aortic root replacement BEFORE pregnancy + continue beta-blocker (stop losartan before conception)!',
    clinicalManagementImplications:
      'Memorize ALL mWHO Class IV pregnancy contraindications: (1) PAH of any cause, (2) LVEF <30% or NYHA III–IV, (3) Prior PPCM with residual LV dysfunction, (4) Severe MS or symptomatic severe AS, (5) Marfan aorta >45 mm / BAV >50 mm / vascular EDS, (6) Severe native coarctation, (7) Fontan with any complication!',
    examinationPearl:
      'mWHO Class IV Pregnancy Contraindications (2025 ESC): PAH | LVEF <30% / NYHA III–IV | Prior PPCM w/ residual ↓LVEF | Severe MS / Symptomatic severe AS | Marfan aorta >45 mm (BAV >50 mm, vEDS any size!) | Severe CoA! In Marfan: STOP Losartan before pregnancy, CONTINUE Beta-blocker, and do pre-pregnancy root repair if >45 mm!',
    commonExaminationTrap:
      'Continuing losartan during pregnancy in Marfan syndrome or applying the 50–55 mm non-pregnant threshold to a woman planning pregnancy.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0740',
    batchId: 'phase-7a-batch-15',
    title: 'HER2-targeted therapy (trastuzumab) vs anthracycline cancer therapy–related cardiac dysfunction (CTRCD) under 2022 ESC Cardio-Oncology',
    category: 'Cardio-oncology',
    subcategory: 'CTRCD definitions, GLS monitoring, and permissive cardiotoxicity',
    learningObjective: 'Apply the 2022 ESC Cardio-Oncology CTRCD definitions (mild asymptomatic = LVEF ≥50% with >15% relative GLS drop or troponin rise; moderate = LVEF 40–49% with ≥10% drop; severe = LVEF <40%) and recognize that mild-to-moderate asymptomatic HER2-targeted (trastuzumab) CTRCD (LVEF 40–49%) is managed with cardioprotective ACEi/ARB + beta-blocker while CONTINUING trastuzumab ("permissive cardiotoxicity" — SAFE-HEaRt), reserving interruption for LVEF <40% or symptomatic HF!',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '51-year-old woman receiving adjuvant trastuzumab for HER2+ breast cancer with an asymptomatic LVEF drop from 62% to 45%.',
    medicalHistory: 'Completed 4 cycles of non-anthracycline chemotherapy; currently on Month 6 of adjuvant trastuzumab; completely asymptomatic (NYHA I); baseline LVEF 62% (GLS −21%), current LVEF 45% (GLS −15%), troponin mildly elevated.',
    clinicalExamination: 'BP 124/74 mmHg, HR 74 bpm, completely asymptomatic, clear lungs, no oedema.',
    clinicalVignette:
      'A 51-year-old woman with early-stage HER2-positive breast cancer is completing Month 6 of adjuvant trastuzumab therapy. Routine 3-month surveillance echocardiography reveals an asymptomatic decline in LVEF from 62% at baseline to 45% (GLS dropped from −21% to −15%). She is completely asymptomatic (NYHA class I) with BP 124/74 mmHg and HR 74 bpm. Under the 2022 ESC Cardio-Oncology Guidelines, how is this CTRCD graded and how should trastuzumab and cardioprotective therapy be managed?',
    investigations: [
      { label: 'Surveillance Echo', value: 'Asymptomatic LVEF fell 62% -> 45% (≥10% drop to 40–49% = Moderate asymptomatic CTRCD); GLS −21% -> −15%', abnormal: true },
    ],
    options: [
      'Permanently discontinue trastuzumab immediately and forever because any LVEF <50% carries fatal irreversible anthracycline-like necrosis',
      'Continue trastuzumab without starting any cardiac medications and repeat echocardiography in 12 months',
      'Moderate asymptomatic CTRCD (LVEF 40–49% with ≥10% absolute decline); initiate cardioprotective HF therapy (ACEi/ARB AND beta-blocker — Class I!) and CONTINUE HER2-targeted trastuzumab uninterrupted under close multidisciplinary cardio-oncology & frequent echo surveillance (Class IIa — "permissive cardiotoxicity" supported by SAFE-HEaRt & SCHOLAR!), reserving trastuzumab interruption for LVEF <40% or symptomatic HF',
      'Administer urgent intravenous methylprednisolone 1,000 mg/day for 3 days',
      'Start dexrazoxane immediately to reverse trastuzumab cardiotoxicity',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A signature modern paradigm shift in the 2022 ESC Cardio-Oncology Guidelines is "PERMISSIVE CARDIOTOXICITY" for HER2-targeted therapy (trastuzumab/pertuzumab), which causes largely REVERSIBLE, dose-independent functional cardiomyocyte stunning rather than irreversible anthracycline myocyte necrosis:\n- Mild Asymptomatic CTRCD (LVEF ≥50% + >15% relative GLS drop and/or biomarker rise): CONTINUE trastuzumab + consider ACEi/ARB/beta-blocker (Class IIa).\n- MODERATE Asymptomatic CTRCD (LVEF 40–49% with ≥10% drop — THIS PATIENT, 62% -> 45%!): Start Class I cardioprotective ACEi/ARB + beta-blocker AND CONTINUE HER2-targeted therapy with frequent multidisciplinary echo/clinical monitoring (Class IIa, backed by SAFE-HEaRt & SCHOLAR showing ~90% safely finish curative cancer therapy without HF!) — avoiding unnecessary cancer therapy interruptions that worsen breast cancer mortality!\n- SEVERE Asymptomatic CTRCD (LVEF <40%) or Moderate/Severe SYMPTOMATIC HF: TEMPORARILY INTERRUPT trastuzumab (Class I), treat full HFrEF GDMT, and discuss rechallenge with MDT once LVEF recovers!',
    incorrectOptionExplanations: {
      '0': 'Permanently stopping curative HER2 therapy at asymptomatic LVEF 45% significantly worsens breast cancer recurrence/survival; unlike anthracyclines, trastuzumab cardiotoxicity is generally reversible and safe to continue with ACEi/BB at LVEF 40–49%!',
      '1': 'Initiating cardioprotective ACEi/ARB + beta-blocker and close repeat echo (not waiting 12 months!) is essential to prevent decline below 40%.',
      '3': 'Pulse IV methylprednisolone treats immune checkpoint inhibitor (ICI) myocarditis, NOT HER2-targeted CTRCD.',
      '4': 'Dexrazoxane prevents ANTHRACYCLINE-induced topoisomerase-IIbeta/iron free-radical injury, not trastuzumab CTRCD.',
    },
    pathophysiology:
      'Trastuzumab blocks neuregulin-1/ErbB2 cardiomyocyte survival signalling, impairing sarcomeric repair without wholesale myocyte apoptosis; neurohormonal blockade (ACEi/ARB + beta-blocker) stabilizes LVEF while curative oncology therapy finishes.',
    clinicalReasoning:
      'Adjuvant Trastuzumab + Asymptomatic LVEF 62% -> 45% (40–49%, ≥10% drop) = Moderate Asymptomatic CTRCD -> Start ACEi/ARB + Beta-blocker (Class I) + CONTINUE Trastuzumab with close MDT echo surveillance (Class IIa, SAFE-HEaRt)! Interrupt ONLY if LVEF <40% or symptomatic!',
    clinicalManagementImplications:
      'Contrast sharply with ANTHRACYCLINE (doxorubicin) CTRCD: in anthracycline therapy, even asymptomatic moderate CTRCD (LVEF 40–49%) mandates TEMPORARY INTERRUPTION of anthracyclines (Class I) due to cumulative irreversible myocyte destruction!',
    examinationPearl:
      '2022 ESC Cardio-Oncology CTRCD Contrast (LVEF 40–49% Asymptomatic): HER2 / Trastuzumab -> Start ACEi/ARB + BB AND CONTINUE Trastuzumab (Class IIa, SAFE-HEaRt)! Anthracycline (Doxorubicin) -> INTERRUPT chemotherapy (Class I)! ANY drug with LVEF <40% or Symptomatic HF -> INTERRUPT + Full GDMT! GLS Alert = >15% relative drop!',
    commonExaminationTrap:
      'Permanently stopping curative trastuzumab at an asymptomatic LVEF of 45% instead of starting ACEi/beta-blocker and continuing under close cardio-oncology surveillance.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0741',
    batchId: 'phase-7a-batch-15',
    title: 'Blood culture-negative infective endocarditis (BCNIE): Coxiella burnetii (Q fever), Bartonella, and Tropheryma whipplei serologic/PCR workup',
    category: 'Infective endocarditis',
    subcategory: 'Blood culture-negative infective endocarditis (BCNIE)',
    learningObjective: 'Evaluate blood culture-negative infective endocarditis (BCNIE) systematically: first exclude prior antibiotic exposure (most common cause!), then perform targeted serology and blood/valve PCR for fastidious zoonotic/intracellular pathogens — Coxiella burnetii (Q fever: Phase I IgG >1:800 = MAJOR Duke-ISCVID criterion; farm/animal exposure; treat with doxycycline + hydroxychloroquine ≥18–24 mo!), Bartonella (cats/lice/homelessness), Brucella, and Tropheryma whipplei — plus non-bacterial thrombotic (Libman-Sacks/marantic) endocarditis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '56-year-old sheep farmer with a bioprosthetic aortic valve presenting with 3 months of low-grade fever, a 9 mm aortic vegetation, and 6 sterile blood cultures (no prior antibiotics).',
    medicalHistory: 'Sheep and goat farmer; bioprosthetic AVR 5 years ago; no antibiotics taken in the past 6 months; 6 sets of aerobic/anaerobic blood cultures remain negative at 14 days; TEE shows a 9 mm vegetation on the aortic bioprosthesis.',
    clinicalExamination: 'Temp 37.9°C, BP 124/72 mmHg, HR 86 bpm, mild splenomegaly, new grade 2/6 diastolic decrescendo murmur.',
    clinicalVignette:
      'A 56-year-old sheep and goat farmer with a bioprosthetic aortic valve presents with 3 months of low-grade fever, weight loss, splenomegaly, and a 9 mm aortic prosthetic vegetation with mild paravalvular regurgitation on TEE. He has received NO antibiotics in the preceding 6 months, yet 6 sets of blood cultures remain completely sterile at 14 days. Under the 2023 ESC Infective Endocarditis Guidelines and 2023 Duke-ISCVID criteria, which targeted diagnostic assay and pathogen-specific therapy are MOST appropriate?',
    investigations: [
      { label: 'Blood Cultures & Exposure', value: '6/6 sterile blood cultures (no prior antibiotics!); sheep/goat farmer with bioprosthetic AVR + 9 mm vegetation', abnormal: true },
    ],
    options: [
      'Order Coxiella burnetii (Q fever) serology (anti-Phase I IgG titre >1:800 is a MAJOR Duke-ISCVID criterion!) alongside Bartonella/Brucella serologies and blood PCR — if Q fever endocarditis is confirmed, treat with DOXYCYCLINE plus HYDROXYCHLOROQUINE for at least 18–24 months (to alkalinise phagolysosomes and render doxycycline bactericidal!)',
      'Rule out infective endocarditis permanently because 6 sets of blood cultures are negative',
      'Treat empirically with 2 weeks of oral amoxicillin monotherapy',
      'Order antinuclear antibodies alone because all culture-negative prosthetic endocarditis is Libman-Sacks lupus endocarditis',
      'Wait for standard blood cultures to incubate for 90 days because Coxiella burnetii grows readily in routine hospital blood culture bottles',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'While the #1 cause of blood culture-negative endocarditis (BCNIE) overall is PRIOR ANTIBIOTIC ADMINISTRATION before cultures, when antibiotics have NOT been given, BCNIE is caused by fastidious intracellular/zoonotic bacteria that DO NOT grow in routine blood culture media — led by COXIELLA BURNETII (Q fever, ~40–50% of true zoonotic BCNIE; farm animals/sheep/goats/unpasteurised milk!) and BARTONELLA species (B. henselae [cats] / B. quintana [body lice/homelessness/alcohol]!), plus Brucella, Legionella, Mycoplasma, Tropheryma whipplei, and fungi (Candida/Aspergillus)!\nUnder BOTH the 2023 Duke-ISCVID criteria and 2023 ESC IE Guidelines:\n- Coxiella burnetii anti-PHASE I IgG >1:800 (or single positive PCR/culture) is a MAJOR MICROBIOLOGIC CRITERION!\n- Definitive treatment of Q fever endocarditis is DOXYCYCLINE (100 mg BID) PLUS HYDROXYCHLOROQUINE (200 mg TID — alkalinises acidic macrophage phagolysosomes so doxycycline becomes bactericidal!) for ≥18 months (native valve) or ≥24 months (prosthetic valve!), monitoring Phase I IgG titres and retinal/QT safety!',
    incorrectOptionExplanations: {
      '1': 'True BCNIE accounts for ~10–20% of all IE; negative routine cultures NEVER exclude endocarditis when a 9 mm prosthetic vegetation and fever are present.',
      '2': 'Beta-lactams (amoxicillin) have zero activity against intracellular Coxiella burnetii.',
      '3': 'A febrile sheep farmer with a bioprosthetic valve and splenomegaly has classic Q fever endocarditis until proven otherwise (though antiphospholipid/SLE serologies are part of the broader BCNIE workup once infections are tested).',
      '4': 'Coxiella burnetii is an obligate intracellular pathogen (biosafety level 3) that NEVER grows in standard automated blood culture bottles — diagnosis requires serology (Phase I IgG >1:800) and PCR!',
    },
    pathophysiology:
      'Obligate intracellular Coxiella burnetii survives inside acidic macrophage phagolysosomes on damaged/prosthetic heart valves; hydroxychloroquine raises phagolysosomal pH, restoring doxycycline bactericidal activity.',
    clinicalReasoning:
      'Sheep/goat farmer + Prosthetic AVR + 6 negative cultures (no prior antibiotics) + 9 mm vegetation -> Q Fever (Coxiella burnetii) BCNIE -> Order Coxiella serology (Phase I IgG >1:800 = MAJOR Duke-ISCVID criterion!) + Bartonella/PCR -> Treat with Doxycycline + Hydroxychloroquine × 18–24 months!',
    clinicalManagementImplications:
      'Also remember the 2023 Duke-ISCVID update: Bartonella species IFA IgG ≥1:800 (or PCR) was also elevated to a MAJOR microbiologic criterion alongside Coxiella burnetii Phase I IgG >1:800!',
    examinationPearl:
      'Blood Culture-Negative IE (BCNIE) Board Map: #1 Cause overall = Prior Antibiotics! True Zoonotic/Fastidious: Sheep/Goats -> Coxiella burnetii (Phase I IgG >1:800 = MAJOR criterion -> Doxycycline + Hydroxychloroquine × 18–24 mo)! Cats/Homelessness/Lice -> Bartonella (IgG ≥1:800 = MAJOR -> Doxy + Gentamicin)! Always test valve tissue by 16S rRNA PCR if resected!',
    commonExaminationTrap:
      'Expecting Coxiella burnetii to grow on prolonged routine blood culture incubation, or forgetting hydroxychloroquine alongside doxycycline for Q fever endocarditis.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'duke-iscvid-2023-ie-criteria', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0742',
    batchId: 'phase-7a-batch-15',
    title: 'POET trial oral step-down antibiotic criteria in stabilized left-sided infective endocarditis (2023 ESC IE Guidelines)',
    category: 'Infective endocarditis',
    subcategory: 'Partial oral antibiotic therapy (POET) in left-sided IE',
    learningObjective: 'Apply the 2023 ESC Infective Endocarditis Guidelines Class IIa/I incorporation of the POET trial: clinically stable patients with left-sided IE caused by Streptococcus, Enterococcus faecalis, MSSA, or coagulase-negative staphylococci who have completed ≥10 days of IV therapy (≥7 days post-surgery), are afebrile >2 days, have falling CRP/WBC, and have NO abscess or surgical indication on repeat TEE may safely switch to combination TWO-DRUG oral step-down antibiotics to finish their 4–6 week course.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old man with native aortic valve Streptococcus mitis endocarditis, clinically stable on Day 14 of IV benzylpenicillin with clean repeat TEE.',
    medicalHistory: 'Native aortic valve S. mitis IE; completed 14 days of IV penicillin; afebrile for 9 days, blood cultures sterile ×10 days, CRP dropped from 140 to 14 mg/L; repeat TEE confirms shrinking 4 mm residual vegetation, mild AR, and NO perivalvular abscess; normal GI absorption and reliable home support.',
    clinicalExamination: 'Afebrile (36.7°C), BP 124/72 mmHg, HR 68 bpm, feeling completely well.',
    clinicalVignette:
      'A 64-year-old man with native aortic valve Streptococcus mitis infective endocarditis has completed 14 days of inpatient intravenous benzylpenicillin. He has been afebrile for 9 days, repeat blood cultures are sterile, CRP has fallen from 140 to 14 mg/L, and a repeat TEE confirms mild AR, a shrinking 4 mm vegetation, and NO perivalvular abscess or surgical indication. He has normal gastrointestinal absorption and reliable family support. Under the 2023 ESC Infective Endocarditis Guidelines (incorporating the POET trial), what is the most appropriate next management option?',
    investigations: [
      { label: 'Day 14 Stability Check', value: 'Afebrile 9 d, sterile cultures, CRP 14 mg/L (<25% of peak), repeat TEE shows NO abscess/no surgical indication, S. mitis susceptible', abnormal: false },
    ],
    options: [
      'Stop all antibiotics completely at Day 14 because CRP has fallen below 20 mg/L',
      'Mandatory inpatient intravenous hospitalisation for the entire 4–6 weeks because oral antibiotics are strictly contraindicated in left-sided endocarditis',
      'Switch to a single oral monotherapy antibiotic (amoxicillin alone) without repeat TEE',
      'Transition to outpatient partial ORAL step-down therapy using a validated TWO-DRUG oral antibiotic combination (e.g., amoxicillin + rifampin or linezolid/moxifloxacin per POET protocol) to complete the full 4-week antimicrobial course with close outpatient clinical/laboratory follow-up (Class IIa/I in 2023 ESC IE Guidelines!)',
      'Perform prophylactic surgical aortic valve replacement before discharge',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The landmark Danish POET randomized trial (and 5-year follow-up showing even lower long-term all-cause mortality!) revolutionized left-sided IE care and was formally integrated into the 2023 ESC Infective Endocarditis Guidelines! Patients with left-sided IE (native OR prosthetic!) caused by Streptococcus spp., Enterococcus faecalis, MSSA (NOT MRSA!), or coagulase-negative staphylococci can safely transition from IV therapy to OUTPATIENT ORAL ANTIBIOTICS when ALL stability criteria are satisfied:\n1. Completed ≥10 days of appropriate IV therapy (and ≥7 days after valve surgery if operated).\n2. Clinically stable, afebrile for >2 days, sterile blood cultures, CRP <25% of peak (or <20 mg/L), WBC <15.\n3. Mandatory REPEAT TEE right before switching confirming NO abscess, NO new severe valve dysfunction, and NO surgical indication!\n4. Reliable GI absorption, adherence, and TWO-DRUG oral combination regimen from different classes (NEVER single-drug oral monotherapy, to protect against variable oral bioavailability and resistance!).',
    incorrectOptionExplanations: {
      '0': 'Stopping antibiotics at 14 days for S. mitis IE (unless meeting strict short-course 2-week penicillin + gentamicin criteria for uncomplicated penicillin-highly-susceptible native streptococcal IE, which he was NOT on!) risks relapse.',
      '1': 'POET proved non-inferiority (and favourable 5-year outcomes) of partial oral step-down vs prolonged inpatient IV therapy in strictly stabilized left-sided IE.',
      '2': 'POET ALWAYS used TWO oral antimicrobials from different classes (never monotherapy!) AND required a clean repeat TEE prior to switching!',
      '4': 'Mild AR with a shrinking 4 mm vegetation and rapid cure has zero surgical indication.',
    },
    pathophysiology:
      'Once initial 10–14 days of IV bactericidal therapy sterilize the bloodstream and drastically shrink bacterial load inside the vegetation, dual high-bioavailability oral antimicrobials maintain bactericidal tissue concentrations through completion of healing.',
    clinicalReasoning:
      'Stabilized left-sided S. mitis IE + ≥10 days IV + afebrile + falling CRP + clean repeat TEE (no abscess/no surgery) -> Meets ALL POET criteria -> Outpatient TWO-DRUG oral step-down to finish course (2023 ESC)!',
    clinicalManagementImplications:
      'Note which pathogens are NOT eligible for POET oral step-down: MRSA, Gram-negative bacilli/Pseudomonas, fungi (Candida/Aspergillus), and patients with impaired GI absorption, IV drug use/poor adherence, or any perivalvular abscess!',
    examinationPearl:
      'POET Oral Step-Down Checklist (2023 ESC IE): Eligible organisms = Strep, E. faecalis, MSSA, CoNS (NOT MRSA/fungi)! Must have: ≥10 d IV + Afebrile >2 d + Falling CRP + CLEAN REPEAT TEE (no abscess!) + Normal GI absorption -> Finish with TWO-DRUG oral combination (NEVER monotherapy)!',
    commonExaminationTrap:
      'Switching to single-agent oral monotherapy, skipping the mandatory pre-switch repeat TEE, or applying POET to MRSA/abscess endocarditis.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-poet'],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0743',
    batchId: 'phase-7a-batch-15',
    title: 'Severe hyperkalaemia cardiac emergency (peaked T waves -> sine wave): immediate IV calcium gluconate membrane stabilisation FIRST',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Life-threatening electrolyte emergencies and ECG progression',
    learningObjective: 'Manage life-threatening hyperkalaemia with ECG conduction toxicity (widened QRS >140 ms, loss of P waves, sine-wave pattern): administer IMMEDIATE IV CALCIUM GLUCONATE (or calcium chloride) FIRST within seconds to antagonize myocardial sodium-channel inactivation (does NOT lower serum K+!), followed immediately by intracellular K+ shift (IV regular insulin + dextrose, nebulised albuterol, IV bicarbonate if acidotic) and definitive K+ elimination (loop diuretic/patiromer/SZC/emergent haemodialysis).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 70,
    patientDemographics: '71-year-old man with oliguric acute-on-chronic kidney disease presenting with K+ 7.9 mmol/L and a wide bizarre sine-wave QRS on ECG.',
    medicalHistory: 'Diabetic nephropathy, missed 2 dialysis sessions; telemetry shows absent P waves, QRS duration 190 ms merging into peaked T waves ("sine-wave" pattern), HR 46 bpm.',
    clinicalExamination: 'BP 92/54 mmHg, HR 46 bpm, lethargic, severe muscle weakness.',
    clinicalVignette:
      'A 71-year-old man who missed two haemodialysis sessions arrives lethargic with BP 92/54 mmHg and HR 46 bpm. The cardiac monitor and 12-lead ECG reveal absent P waves and a severely widened 190 ms QRS complex merging into broad peaked T waves (an impending sine-wave pattern). Point-of-care venous blood gas reports serum potassium of 7.9 mmol/L and pH 7.26. What is the SINGLE MOST URGENT FIRST medication to administer within the next 60 seconds?',
    investigations: [
      { label: 'ECG & VBG', value: 'K+ 7.9 mmol/L, pH 7.26; Absent P waves, QRS 190 ms (sine-wave pattern), HR 46 bpm', abnormal: true },
    ],
    options: [
      'Oral sodium zirconium cyclosilicate (SZC) 10 g alone and repeat K+ in 4 hours',
      'Intravenous calcium gluconate 10% (10–30 mL over 2–5 minutes; or 10% calcium chloride 10 mL via central line) IMMEDIATELY to stabilize the cardiomyocyte membrane threshold potential and prevent imminent VF/asystole within 1–3 minutes — followed immediately by IV regular insulin + dextrose (plus nebulised salbutamol) to shift K+ intracellularly and urgent haemodialysis for definitive K+ removal!',
      'Intravenous atropine 1 mg followed by immediate temporary transvenous pacing without giving calcium',
      'Intravenous furosemide 40 mg alone despite oliguric end-stage renal disease',
      'Intravenous amiodarone 300 mg bolus for wide-complex bradycardia',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Severe hyperkalaemia (7.9 mmol/L) depolarizes resting cardiomyocyte membrane potential (from −90 mV toward −65 mV), steadily inactivating voltage-gated fast Na+ channels and progressing predictably on ECG: Peaked tented T waves -> PR prolongation & flattened/absent P waves -> Widened QRS -> SINE-WAVE PATTERN -> Imminent VF or Asystole within minutes! The SINGLE MOST URGENT FIRST STEP (onset 1–3 minutes, lasting 30–60 minutes — repeat if QRS stays wide!) is INTRAVENOUS CALCIUM (10% calcium gluconate 10–30 mL IV, or 10% calcium chloride centrally), which raises the threshold potential to restore the resting-to-threshold voltage gap and instantly narrows the QRS (WITHOUT lowering serum K+!). Immediately after IV calcium, shift K+ intracellularly (IV regular insulin 10 units + 25–50 g dextrose [onset 15–30 min], nebulised beta-2 agonist albuterol 10–20 mg, ± IV NaHCO3 if acidotic) and arrange EMERGENT HAEMODIALYSIS for definitive total-body potassium elimination!',
    incorrectOptionExplanations: {
      '0': 'Oral potassium binders (SZC, patiromer) take ≥1–6 hours to act and NEVER stabilize an acute sine-wave cardiac membrane!',
      '2': 'Hyperkalaemic myocardium is frequently REFRACTORY to atropine and transvenous pacing capture until IV calcium and potassium lowering restore sodium channel excitability!',
      '3': 'Anuric/oliguric dialysis patients cannot excrete significant K+ with furosemide alone, and furosemide does not protect the myocardium acutely.',
      '4': 'Amiodarone worsens bradycardia/conduction block and causes immediate asystole in a hyperkalaemic sine wave!',
    },
    pathophysiology:
      'High extracellular K+ shifts resting membrane potential less negative (Nernst equation), inactivating fast Na+ channels and slowing phase 0 upstroke (wide QRS); IV Ca²⁺ raises threshold potential less negative, restoring Na+ channel availability and impulse propagation.',
    clinicalReasoning:
      'K+ 7.9 + Absent P waves + QRS 190 ms (sine wave) = Imminent Cardiac Arrest -> Step 1 (seconds): IV Calcium Gluconate/Chloride! Step 2 (minutes): IV Insulin+Dextrose + Nebulised Albuterol! Step 3 (definitive): Emergent Haemodialysis!',
    clinicalManagementImplications:
      'Note that even if a patient with severe hyperkalaemic sine wave is taking digoxin, modern clinical evidence/guidelines confirm slow IV calcium gluconate is safe and life-saving rather than withholding calcium out of the historical "stone heart" myth (and give digoxin Fab fragments if true digoxin toxicity!).',
    examinationPearl:
      'Hyperkalaemia ECG Progression: Peaked T -> Long PR / Flat P -> Wide QRS -> Sine Wave -> VF/Asystole! 3-Step Emergency Order: (1) PROTECT Membrane (1–3 min) = IV Calcium Gluconate! (2) SHIFT K+ (15–30 min) = IV Insulin+Dextrose + Albuterol! (3) REMOVE K+ = Emergent Haemodialysis (or Loop diuretic/SZC if non-anuric)!',
    commonExaminationTrap:
      'Giving IV insulin/dextrose or oral binders BEFORE IV calcium in a patient with a wide QRS / sine-wave ECG.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0744',
    batchId: 'phase-7a-batch-15',
    title: 'Beta-blocker and calcium channel blocker overdose cardiogenic shock: high-dose insulin euglycaemia (HIET) and glucagon/vasopressors',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Cardiotoxic overdose resuscitation (beta-blocker / CCB toxicity)',
    learningObjective: 'Manage refractory vasodilatory/cardiogenic shock from massive calcium channel blocker (amlodipine/verapamil/diltiazem) or beta-blocker overdose: initiate norepinephrine + IV calcium (especially for CCB) + HIGH-DOSE INSULIN EUGLYCAEMIC THERAPY (HIET: 1 U/kg IV bolus -> 1–10 U/kg/h infusion with dextrose/K+ monitoring — potent inotrope!), IV glucagon (for beta-blocker cAMP bypass), and early VA-ECMO for refractory shock.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '38-year-old woman presenting 3 hours after an intentional overdose of sustained-release verapamil 4,800 mg with refractory shock, junctional bradycardia, and hyperglycaemia.',
    medicalHistory: 'Ingested 20 tablets of verapamil SR 240 mg 3 hours ago; BP 64/38 mmHg, junctional rhythm 38 bpm despite IV atropine, IV fluids, IV calcium chloride, and escalating norepinephrine + epinephrine; blood glucose 16.8 mmol/L (302 mg/dL — classic CCB beta-cell insulin blockade!).',
    clinicalExamination: 'BP 64/38 mmHg, HR 38 bpm (junctional), drowsy, cool extremities, lactate 6.2 mmol/L.',
    clinicalVignette:
      'A 38-year-old woman presents 3 hours after ingesting 4,800 mg of sustained-release verapamil. Despite IV fluids, atropine, IV calcium chloride, and high-dose norepinephrine plus epinephrine infusions, she remains in refractory cardiogenic shock (BP 64/38 mmHg, junctional escape 38 bpm, lactate 6.2 mmol/L, LVEF 25%). Notably, her blood glucose is elevated at 16.8 mmol/L (302 mg/dL) despite no history of diabetes. Which targeted antidote therapy is FIRST-LINE for refractory CCB/beta-blocker myocardial depression alongside preparing VA-ECMO?',
    investigations: [
      { label: 'Toxicology & Shock', value: 'Verapamil SR 4,800 mg overdose; BP 64/38 mmHg, HR 38 bpm, LVEF 25%, lactate 6.2 mmol/L, Glucose 16.8 mmol/L (302 mg/dL)', abnormal: true },
    ],
    options: [
      'High-Dose Insulin Euglycaemic Therapy (HIET: regular insulin 1 unit/kg IV bolus followed by 1–10 units/kg/hour continuous infusion with dextrose supplementation and K+/glucose monitoring) — overcoming CCB-induced pancreatic hypoinsulinaemia and switching stressed myocardium to efficient glucose oxidation with potent positive inotropy — escalating rapidly to VA-ECMO (and IV lipid emulsion for lipophilic rescue) if refractory!',
      'Administer intravenous flumazenil and naloxone',
      'Administer intravenous dantrolene 2.5 mg/kg',
      'Withhold insulin strictly because blood glucose is only 16.8 mmol/L and insulin worsens myocardial contractility',
      'Administer intravenous amiodarone 300 mg to restore sinus rhythm',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Notice the classic toxicology diagnostic clue built right into the vignette: HYPERGLYCAEMIA (16.8 mmol/L / 302 mg/dL) in a non-diabetic patient with refractory shock and junctional bradycardia is the signature biochemical hallmark of CALCIUM CHANNEL BLOCKER (CCB) OVERDOSE (L-type calcium channel blockade on pancreatic beta-cells prevents endogenous insulin secretion — whereas beta-blocker overdose tends to cause HYPOGLYCAEMIA!). Under shock, the poisoned heart switches from free fatty acids to GLUCOSE as its primary fuel, yet cannot import glucose without insulin! HIGH-DOSE INSULIN EUGLYCAEMIC THERAPY (HIET: 1 U/kg IV bolus -> 1–10 U/kg/h infusion — 10× higher than DKA doses! — paired with IV dextrose and K+ replacement) restores myocardial carbohydrate uptake, acts as a potent positive inotrope without increasing myocardial O2 demand, improves microvascular perfusion, and dramatically boosts survival in severe CCB and beta-blocker shock! Add IV calcium (especially CCB), norepinephrine/epinephrine, methylene blue (for refractory amlodipine vasoplegia), IV lipid emulsion (lipophilic rescue), and EARLY VA-ECMO if refractory!',
    incorrectOptionExplanations: {
      '1': 'Flumazenil (benzodiazepines) and naloxone (opioids) have no role in verapamil cardiogenic shock.',
      '2': 'Dantrolene treats malignant hyperthermia, not CCB overdose.',
      '3': 'HIET is a cornerstone LIFE-SAVING inotrope in CCB/BB overdose (1–10 U/kg/h!), regardless of initial hyperglycaemia — in fact hyperglycaemia proves severe CCB pancreatic insulin suppression!',
      '4': 'Amiodarone depresses AV/SA node automaticity and myocardial contractility, causing instant asystole in verapamil toxicity.',
    },
    pathophysiology:
      'Verapamil blocks myocardial, vascular smooth muscle, and pancreatic beta-cell L-type Ca²⁺ channels, causing severe bradycardia, negative inotropy, vasoplegia, and hypoinsulinaemic myocardial starvation; high-dose insulin restores PI3K/GLUT4 glucose transport and intracellular Ca²⁺ handling.',
    clinicalReasoning:
      'Verapamil SR overdose + refractory bradycardic shock + HYPERGLYCAEMIA (302 mg/dL -> classic CCB!) -> IV Calcium + Norepinephrine/Epi + HIGH-DOSE INSULIN EUGLYCAEMIC THERAPY (HIET: 1 U/kg bolus -> 1–10 U/kg/h!) + Early VA-ECMO!',
    clinicalManagementImplications:
      'Remember that for BETA-BLOCKER overdose (especially propranolol), add IV GLUCAGON (5–10 mg bolus -> 2–5 mg/h infusion: bypasses blocked beta-1 receptors to activate Gs/adenylyl cyclase directly and boost cAMP — plus IV sodium bicarbonate if propranolol widens QRS via Na+ channel blockade!).',
    examinationPearl:
      'CCB vs Beta-Blocker Overdose Pearls: CCB -> HYPERGLYCAEMIA (pancreatic Ca²⁺ channel block!) -> IV Calcium + HIET (1 U/kg bolus -> 1–10 U/kg/h!) + Norepi/Epi + Early VA-ECMO! Beta-Blocker -> HYPOGLYCAEMIA -> IV GLUCAGON (bypasses beta-1 receptor!) + HIET (+ NaHCO3 if propranolol widens QRS)!',
    commonExaminationTrap:
      'Using standard DKA insulin doses (0.1 U/kg/h) instead of High-Dose Insulin Euglycaemic Therapy (1–10 U/kg/h), or missing hyperglycaemia as the biochemical hallmark of CCB toxicity.',
    guidelineIds: [
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0745',
    batchId: 'phase-7a-batch-15',
    title: 'Acute severe aortic regurgitation (type A dissection / endocarditis): contraindication to IABP and urgent surgical intervention',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Acute severe valvular emergencies',
    learningObjective: 'Recognize acute severe aortic regurgitation (e.g., from infective endocarditis or Type A dissection: flash pulmonary oedema, tachycardia, NARROW pulse pressure [unlike chronic AR!], soft/short diastolic murmur, premature mitral valve closure on echo), STRICTLY AVOID intra-aortic balloon pump (IABP — Class III! Diastolic balloon inflation forces massive retrograde flow into the LV!), avoid beta-blockers (in non-dissection acute AR), and proceed to EMERGENCY SURGERY.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '54-year-old man with acute aortic valve cusp perforation from Streptococcus pneumoniae endocarditis presenting in flash pulmonary oedema and shock.',
    medicalHistory: 'Sudden severe dyspnoea on Day 3 of bacterial meningitis/pneumonia (Austrian syndrome); BP 88/64 mmHg (narrow pulse pressure 24 mmHg!), HR 128 bpm; bedside TTE shows flail perforated non-coronary aortic cusp, severe acute AR (pressure half-time 160 ms), and premature diastolic mitral valve closure.',
    clinicalExamination: 'BP 88/64 mmHg, HR 128 bpm, soft brief early diastolic murmur (barely audible!), diffuse bilateral crackles, cool extremities.',
    clinicalVignette:
      'A 54-year-old man with pneumococcal pneumonia develops sudden flash pulmonary oedema and cardiogenic shock (BP 88/64 mmHg — narrow pulse pressure — HR 128 bpm). Bedside echocardiography reveals an acutely perforated aortic valve cusp with torrential acute aortic regurgitation (PHT 160 ms), normal LV cavity size, and premature diastolic mitral valve closure (LVEDP exceeding LA pressure in mid-diastole). As the cardiothoracic team prepares the operating theatre for emergency AVR, which haemodynamic intervention is STRICTLY CONTRAINDICATED?',
    investigations: [
      { label: 'Bedside Echo', value: 'Flail perforated aortic cusp, torrential acute AR (PHT 160 ms), normal LV size, premature diastolic mitral valve closure', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 88/64 mmHg (narrow pulse pressure!), HR 128 bpm, flash pulmonary oedema', abnormal: true },
    ],
    options: [
      'Intravenous dobutamine plus cautious intravenous nitroprusside (if BP tolerates) as a brief bridge to emergency surgery',
      'Endotracheal intubation with positive-pressure ventilation for severe hypoxaemic pulmonary oedema',
      'Urgent intravenous broad-spectrum antibiotics directed at Streptococcus pneumoniae',
      'Emergent surgical aortic valve replacement within hours (Class I emergency surgery)',
      'Intra-aortic balloon pump (IABP) insertion (STRICTLY CONTRAINDICATED — Class III! Diastolic balloon inflation dramatically increases diastolic aortic root pressure and forces massive regurgitant blood backward across the incompetent aortic valve, causing instant catastrophic LV overdistension and cardiac arrest!) — and likewise AVOID beta-blockers (which blunt compensatory tachycardia and lengthen diastole!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Acute severe aortic regurgitation strikes a small, non-compliant left ventricle that has had NO time to dilate eccentrically: torrential diastolic backflow immediately rockets LVEDP above left atrial pressure (causing PREMATURE MITRAL VALVE CLOSURE on M-mode echo — a hallmark sign of extreme acute AR severity and imminent arrest!), collapsing forward stroke volume and producing a NARROW pulse pressure and a short/soft barely audible diastolic murmur (unlike chronic AR\'s wide pulse pressure and loud murmur!).\nTWO CLASSIC BOARD-EXAM CONTRAINDICATIONS in acute severe AR:\n1. INTRA-AORTIC BALLOON PUMP (IABP) = STRICTLY CONTRAINDICATED (Class III)! IABP inflates during DIASTOLE to raise aortic root diastolic pressure — which blasts massive extra blood backward through the destroyed aortic valve into the LV, triggering instant catastrophic pulmonary oedema and arrest! (VA-ECMO is likewise hazardous without LV venting!)\n2. BETA-BLOCKERS = AVOIDED in non-dissection acute AR (like IE cusp perforation) because slowing heart rate lengthens diastole and increases regurgitant volume per beat while abolishing vital compensatory tachycardia! Bridge briefly with afterload reduction (nitroprusside) + inotropy (dobutamine) straight to EMERGENCY SURGICAL AVR (Class I)!',
    incorrectOptionExplanations: {
      '0': 'Gentle afterload reduction (nitroprusside) + inotropy (dobutamine — raising HR and forward flow) is the accepted temporary bridge while wheeling the patient immediately to surgery.',
      '1': 'Positive-pressure ventilation is appropriate for severe hypoxaemic flash pulmonary oedema.',
      '2': 'Targeted IV antibiotics (Austrian syndrome = S. pneumoniae pneumonia + meningitis + aortic IE!) are essential alongside emergency surgery.',
      '3': 'Emergency surgical AVR is the ONLY definitive life-saving Class I intervention for acute severe AR with cardiogenic shock/refractory pulmonary oedema.',
    },
    pathophysiology:
      'Diastolic inflation of an IABP raises ascending aortic diastolic pressure; without a competent aortic valve to hold that pressure back, the balloon pumps blood directly backward into the non-compliant left ventricle.',
    clinicalReasoning:
      'Acute severe AR (perforated cusp, narrow BP 88/64, PHT 160 ms, premature MV closure) -> EMERGENCY AVR (Class I)! STRICTLY CONTRAINDICATED = IABP (diastolic inflation worsens AR -> arrest!) and Beta-blockers (slowing HR worsens AR)!',
    clinicalManagementImplications:
      'Remember also the clinical eponym hidden in this vignette: AUSTRIAN SYNDROME = Streptococcus pneumoniae triad of Pneumonia + Meningitis + Acute Aortic Valve Endocarditis (rapid cusp perforation)!',
    examinationPearl:
      'Acute Severe AR Classic Traps: (1) NARROW pulse pressure & SOFT short murmur (unlike chronic AR!). (2) Echo red flag = PREMATURE MITRAL VALVE CLOSURE & PHT <200 ms -> EMERGENCY SURGERY! (3) STRICTLY CONTRAINDICATED = IABP (Class III — diastolic inflation floods the LV!) & Beta-blockers (longer diastole = more AR)!',
    commonExaminationTrap:
      'Inserting an IABP for cardiogenic shock due to acute severe aortic regurgitation.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0746',
    batchId: 'phase-7a-batch-15',
    title: 'Digoxin toxicity: hypokalaemia/renal precipitants, classic bidirectional VT & PAT with block, and DigiFab indications',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Cardiac glycoside toxicity and specific Fab reversal',
    learningObjective: 'Recognize digoxin toxicity (nausea/xanthopsia, precipitated by AKI, hypokalaemia, hypomagnesaemia, or P-gp inhibitors [amiodarone, verapamil, clarithromycin]; signature arrhythmias = atrial tachycardia with 2:1 AV block, regularized AF [CHB + junctional escape], and bidirectional VT) and administer digoxin-specific antibody fragments (DigiFab) for life-threatening arrhythmias, haemodynamic instability, or K+ >5.0–5.5 mmol/L in acute overdose.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 75,
    patientDemographics: '79-year-old woman with chronic AF on digoxin who recently started clarithromycin and escalated furosemide, presenting with nausea, yellow-green halos, and regularized bradycardia at 44 bpm.',
    medicalHistory: 'Chronic AF on digoxin 250 mcg daily; started clarithromycin 5 days ago for pneumonia and doubled furosemide; now has nausea, xanthopsia, eGFR fell to 24 mL/min, K+ 3.0 mmol/L, digoxin level 4.4 ng/mL.',
    clinicalExamination: 'BP 86/52 mmHg, HR 44 bpm (suddenly COMPLETELY REGULAR despite chronic AF!), lethargic.',
    clinicalVignette:
      'A 79-year-old woman with chronic permanent atrial fibrillation taking digoxin 250 mcg daily recently completed 5 days of clarithromycin and increased her furosemide dose. She presents with nausea, vomiting, yellow-green visual halos, lethargy, and hypotension (BP 86/52 mmHg). Her telemetry shows a sudden COMPLETELY REGULAR narrow-complex rhythm at 44 bpm (regularized AF: complete AV block with a junctional escape) interrupted by frequent polymorphic PVCs and runs of bidirectional VT. Labs show serum K+ 3.0 mmol/L, Mg2+ 1.3 mg/dL, eGFR 24 mL/min/1.73m², and serum digoxin 4.4 ng/mL. What is the definitive immediate management?',
    investigations: [
      { label: 'ECG & Labs', value: 'Regularized AF (CHB + junctional escape 44 bpm) + runs of bidirectional VT; digoxin 4.4 ng/mL, K+ 3.0 mmol/L, Mg2+ 1.3 mg/dL, eGFR 24', abnormal: true },
    ],
    options: [
      'Perform immediate high-energy synchronized DC cardioversion to restore irregular AF',
      'Administer digoxin-specific antibody fragments (DigiFab) intravenously IMMEDIATELY (first-line definitive antidote for life-threatening digoxin-induced arrhythmias/haemodynamic instability!), alongside stopping digoxin/clarithromycin and carefully repleting potassium (target 4.0–4.5 mmol/L) and magnesium — AVOIDING routine electrical cardioversion (which provokes refractory VF/asystole in digoxin toxicity!)',
      'Perform emergency haemodialysis because digoxin is rapidly cleared across dialysis membranes',
      'Administer intravenous amiodarone 300 mg to suppress the bidirectional VT',
      'Increase digoxin dose because her AF has regularized',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'This vignette bundles ALL the highest-yield pharmacology hallmarks of DIGOXIN TOXICITY:\n1. Classic Precipitants: (a) HYPOKALAEMIA (K+ 3.0 from furosemide — K+ competes with digoxin at the Na+/K+-ATPase binding site, so low K+ massively increases digoxin binding/toxicity!), (b) AKI (digoxin is renally cleared!), and (c) P-glycoprotein inhibitors (CLARITHROMYCIN, amiodarone, verapamil, quinidine, dronedarone — double serum digoxin levels!).\n2. Classic ECG Signatures: Increased automaticity + AV nodal block -> (a) "REGULARIZED AF" (complete AV block + accelerated junctional escape!), (b) Paroxysmal atrial tachycardia (PAT) with 2:1 AV block, and (c) BIDIRECTIONAL VT!\n3. Definitive Treatment: INTRAVENOUS DIGOXIN-SPECIFIC ANTIBODY FRAGMENTS (DigiFab) immediately for life-threatening ventricular arrhythmias, symptomatic bradyarrhythmia/high-grade AV block, shock, or K+ >5.0–5.5 mmol/L in acute overdose! Replete K+ and Mg2+ when hypokalaemic. AVOID DC cardioversion (triggers lethal refractory VF/asystole in digoxin-toxic myocardium!), AVOID amiodarone (raises digoxin further & worsens block!), and remember DIGOXIN IS NOT DIALYSABLE (massive volume of distribution ~500 L bound to skeletal muscle)!',
    incorrectOptionExplanations: {
      '0': 'Synchronized DC cardioversion in digitalis toxicity frequently precipitates irreversible ventricular fibrillation or asystole and is strictly avoided unless in pulseless VT/VF arrest.',
      '2': 'Digoxin has an enormous volume of distribution (~5–7 L/kg bound in tissues) and CANNOT be cleared by haemodialysis — DigiFab is the definitive antidote!',
      '3': 'Amiodarone inhibits P-gp (further elevating digoxin levels) and worsens AV block/bradycardia.',
      '4': 'Sudden regularization of chronic AF at 44 bpm indicates complete AV block with junctional escape from severe digoxin toxicity — NEVER give more digoxin!',
    },
    pathophysiology:
      'Digoxin inhibits sarcolemmal Na+/K+-ATPase, raising intracellular Na+ and Ca²⁺ (triggering DADs and bidirectional VT) while enhancing vagal AV nodal blockade; hypokalaemia removes K+ competition at the ATPase binding pocket, amplifying toxicity.',
    clinicalReasoning:
      'Chronic AF on digoxin + clarithromycin (P-gp!) + low K+ (3.0) + AKI + xanthopsia + Regularized AF & Bidirectional VT -> Digoxin Toxicity -> Immediate DigiFab IV + Replete K+/Mg2+! NEVER DC cardiovert, NEVER dialyse (huge Vd)!',
    clinicalManagementImplications:
      'After giving DigiFab, standard serum digoxin immunoassays measure BOTH bound (inactive) and free digoxin and read falsely sky-high for days — follow clinical rhythm/potassium resolution rather than repeating total digoxin levels!',
    examinationPearl:
      'Digoxin Toxicity Board Checklist: Precipitants = Low K+/Mg2+, AKI, P-gp inhibitors (Amiodarone, Verapamil, Clarithromycin, Quinidine)! ECGs = Regularized AF (CHB + junctional), PAT w/ 2:1 block, Bidirectional VT! Antidote = DigiFab IV (NOT dialysable — huge Vd!)! NEVER DC cardiovert unless VF/pulseless VT! Note: Acute massive overdose causes HYPERkalaemia (Na+/K+-ATPase shutdown -> K+ >5.0 = DigiFab indication)!',
    commonExaminationTrap:
      'Attempting haemodialysis (ineffective due to huge Vd) or synchronized DC cardioversion (provokes lethal VF/asystole) in digoxin toxicity.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0747',
    batchId: 'phase-7a-batch-15',
    title: 'Severe tricuspid regurgitation invasive RA waveform ("ventricularisation" / prominent c-v wave) and thermodilution CO underestimation',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Right atrial pressure waveforms and cardiac output measurement pitfalls',
    learningObjective: 'Recognize "ventricularisation" of the right atrial pressure tracing in severe tricuspid regurgitation (loss of x descent replaced by a giant fused holosystolic c-v wave mirroring the RV systolic waveform) and know that THERMODILUTION cardiac output is UNRELIABLE (typically underestimates forward CO due to cold saline recirculation across the regurgitant valve) — mandating the FICK method instead!',
    difficulty: 'Foundation',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 75,
    patientDemographics: '74-year-old woman with permanent AF and torrential tricuspid regurgitation undergoing right heart catheterisation.',
    medicalHistory: 'Chronic AF, torrential TR on TTE; right atrial tracing shows mean RAP 18 mmHg, absent x descent, and a giant broad systolic c-v wave peaking at 34 mmHg.',
    clinicalExamination: 'BP 118/72 mmHg, HR 76 bpm (AF), massive systolic pulsatile JVP ("Lancisi sign") with pulsatile hepatomegaly.',
    clinicalVignette:
      'A 74-year-old woman with permanent atrial fibrillation and torrential tricuspid regurgitation undergoes diagnostic right heart catheterisation. Her right atrial pressure tracing reveals a mean pressure of 18 mmHg with complete obliteration of the normal systolic x descent, replaced by a broad, giant holosystolic c-v wave peaking at 34 mmHg ("ventricularisation" of the RA tracing). Which method MUST be used to accurately measure her forward cardiac output during this catheterisation, and why?',
    investigations: [
      { label: 'RA Pressure Tracing', value: 'Mean RAP 18 mmHg, absent x descent, giant broad holosystolic c-v wave peaking at 34 mmHg ("ventricularisation")', abnormal: true },
    ],
    options: [
      'Bolus thermodilution is the most accurate method in torrential TR because cold saline mixing improves signal strength',
      'Use the FICK method (VO2 / [CaO2 − CvO2]) because bolus thermodilution is UNRELIABLE in severe tricuspid regurgitation — regurgitant back-and-forth sloshing of the cold saline indicator between RV and RA prolongs and blunts the temperature curve (typically UNDERESTIMATING true forward cardiac output and falsely inflating calculated PVR!)',
      'Use left ventriculography alone to calculate PVR',
      'Thermodilution is invalid ONLY in atrial septal defects and completely accurate in torrential TR',
      'The giant c-v wave indicates cardiac tamponade rather than severe tricuspid regurgitation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In severe/torrential tricuspid regurgitation, systolic backflow from the RV directly into the RA obliterates the normal systolic x descent and fuses the c and v waves into a single broad systolic "c-v wave" peaking at 30–40 mmHg ("VENTRICULARISATION" of the RA waveform — clinically visible as the bounding systolic jugular Lancisi sign and pulsatile liver!).\nCrucial Cath-Lab Cardiac Output Rule:\n- THERMODILUTION (Stewart-Hamilton) injects cold saline into the RA and measures temperature drop in the PA. It fails badly in THREE classic conditions: (1) SEVERE TRICUSPID REGURGITATION (cold saline sloshes back and forth between RV and RA, warming up and prolonging the tail of the curve -> typically UNDERESTIMATES forward CO and falsely OVERESTIMATES PVR!), (2) Intracardiac shunts (ASD/VSD), and (3) Very low cardiac output (<2.0 L/min, excessive indicator warming -> overestimates CO).\n- Therefore, in severe TR or intracardiac shunts, use the FICK METHOD (ideally direct Fick with measured VO2, or indirect Fick if VO2 unavailable; note 2022 ESC/ERS PH guidelines still prefer thermodilution in general PH EXCEPT when severe TR or shunts exist, where direct Fick is mandatory)!',
    incorrectOptionExplanations: {
      '0': 'Severe TR causes indicator recirculation and loss of sharp thermal bolus propagation, making thermodilution unreliable.',
      '2': 'Left ventriculography cannot measure pulmonary vascular resistance.',
      '3': 'Both intracardiac shunts AND severe tricuspid regurgitation invalidate bolus thermodilution.',
      '4': 'Cardiac tamponade produces a prominent x descent with an ABSENT y descent (exactly the opposite of severe TR, which obliterates the x descent with a giant c-v wave and rapid y descent!).',
    },
    pathophysiology:
      'Free systolic communication between RV and RA transmits RV systolic pressure directly into the atrium (ventricularisation) and causes bidirectional mixing of cold thermodilution injectate across the incompetent tricuspid orifice.',
    clinicalReasoning:
      'Torrential TR + Absent x descent + Giant 34 mmHg c-v wave ("ventricularisation") -> Thermodilution is unreliable (recirculation across TR!) -> Use FICK method for accurate forward CO and PVR!',
    clinicalManagementImplications:
      'Always compare RA waveform morphology cleanly on boards: Severe TR = absent x descent + giant c-v wave; Tamponade = prominent x + absent y; Constriction = steep x AND steep y ("M" or "W" shape); Tricuspid Stenosis = giant a wave + slow y descent!',
    examinationPearl:
      'RA Waveform Quick Reference: Giant a wave = TS / Severe PH / RVH / Cannon a (AV dissociation)! Giant c-v wave (absent x, "ventricularisation") = SEVERE TR (use FICK, NOT thermodilution!)! Prominent x + ABSENT y = Tamponade! Steep x + Steep y ("W/M") = Constriction!',
    commonExaminationTrap:
      'Trusting a low thermodilution cardiac output (and falsely high PVR) in a patient with torrential tricuspid regurgitation instead of measuring Fick CO.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'ase-2025-right-heart-ph', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0748',
    batchId: 'phase-7a-batch-15',
    title: 'Direct Fick cardiac output calculation and systemic vascular resistance (SVR) in vasodilatory vs cardiogenic shock',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Fick cardiac output and vascular resistance calculations',
    learningObjective: 'Calculate cardiac output using the Fick equation (CO = VO2 / [1.34 × Hb × 10 × (SaO2 − SvO2)]) and systemic vascular resistance in dyn·s·cm⁻⁵ (SVR = 80 × [MAP − RAP] / CO) to differentiate low-SVR vasodilatory/septic shock from high-SVR cardiogenic shock.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '66-year-old man in the CCU with hypotension, warm extremities, and pulmonary artery catheterisation data.',
    medicalHistory: 'Admitted with post-MI pneumonia and shock; Hb 10.0 g/dL, measured oxygen consumption VO2 = 268 mL/min, SaO2 = 1.00 (100%), mixed venous PA SvO2 = 0.80 (80%), MAP = 55 mmHg, RAP = 5 mmHg.',
    clinicalExamination: 'BP 82/42 mmHg (MAP 55), HR 108 bpm, warm flushed peripheries, bounding pulses.',
    clinicalVignette:
      'A 66-year-old man in the cardiac ICU develops hypotension (MAP 55 mmHg, RAP 5 mmHg, PAWP 10 mmHg) with warm extremities and fever. Direct Fick catheterisation measurements are: oxygen consumption (VO2) = 268 mL/min, haemoglobin = 10.0 g/dL, arterial oxygen saturation (SaO2) = 100% (1.00), and mixed venous pulmonary artery saturation (SvO2) = 80% (0.80). Using Fick CO = VO2 / [1.34 × Hb × 10 × (SaO2 − SvO2)] (ignoring negligible dissolved O2) and SVR = 80 × (MAP − RAP) / CO, calculate his cardiac output, SVR, and shock phenotype.',
    investigations: [
      { label: 'Fick & Pressure Data', value: 'VO2 268 mL/min, Hb 10.0 g/dL, SaO2 100%, SvO2 80%, MAP 55 mmHg, RAP 5 mmHg, PAWP 10 mmHg', abnormal: true },
    ],
    options: [
      'CO = 3.0 L/min, SVR = 1,333 dyn·s·cm⁻⁵; classic cardiogenic shock',
      'CO = 5.0 L/min, SVR = 800 dyn·s·cm⁻⁵; hypovolaemic shock',
      'CO = 10.0 L/min, SVR = 400 dyn·s·cm⁻⁵ (severely reduced vs normal 800–1,200 dyn·s·cm⁻⁵!) with high SvO2 (80%) — diagnostic of hyperdynamic VASODILATORY / DISTRIBUTIVE (septic) shock!',
      'CO = 2.0 L/min, SVR = 2,000 dyn·s·cm⁻⁵; obstructive shock from massive PE',
      'CO = 6.7 L/min, SVR = 1,100 dyn·s·cm⁻⁵; normal haemodynamics',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Step-by-step exact Fick & SVR calculation:\n1. Arteriovenous O2 content difference (CaO2 − CvO2) = 1.34 × Hb × 10 × (SaO2 − SvO2)\n   = 1.34 × 10.0 × 10 × (1.00 − 0.80)\n   = 134 × 0.20 = 26.8 mL O2 per LITRE of blood!\n2. Fick Cardiac Output (CO) = VO2 / (CaO2 − CvO2)\n   = 268 mL/min / 26.8 mL/L = 10.0 L/min! (Markedly elevated high-output state!)\n3. Systemic Vascular Resistance (SVR) = 80 × (MAP − RAP) / CO\n   = 80 × (55 − 5) / 10.0 = 80 × 50 / 10.0 = 4,000 / 10 = 400 dyn·s·cm⁻⁵! (or 5.0 Wood Units — severely collapsed compared to normal 800–1,200 dyn·s·cm⁻⁵!)\n4. Shock Phenotype: High CO (10.0 L/min) + High SvO2 (80%, impaired peripheral O2 extraction/shunting) + Severely LOW SVR (400 dyn·s·cm⁻⁵) + Normal/low PAWP (10 mmHg) = Classic HYPERDYNAMIC DISTRIBUTIVE / VASODILATORY (SEPTIC) SHOCK (contrasting sharply with Cardiogenic Shock: LOW CO, LOW SvO2 <55%, HIGH SVR >1,400, HIGH PAWP >18)!',
    incorrectOptionExplanations: {
      '0': 'Cardiogenic shock features LOW CO, LOW SvO2 (<55–60%), and HIGH SVR (>1,400) — here SvO2 is 80% and CO is 10.0 L/min!',
      '1': '268 / 26.8 = 10.0 L/min (not 5.0 L/min), and hypovolaemic shock has low CO and high compensatory SVR.',
      '3': 'Obstructive shock (PE/tamponade) produces low CO, low SvO2, and high SVR.',
      '4': 'MAP 55 mmHg with SVR 400 dyn·s·cm⁻⁵ and CO 10.0 L/min is severe vasodilatory shock, not normal haemodynamics.',
    },
    pathophysiology:
      'Inflammatory cytokines and inducible nitric oxide synthase (iNOS) induce profound systemic arteriolar vasoplegia (SVR 400) and capillary micro-shunting (elevated SvO2 80%), driving compensatory high cardiac output.',
    clinicalReasoning:
      'CaO2 − CvO2 = 1.34 × 10 × 10 × 0.20 = 26.8 mL/L -> CO = 268 / 26.8 = 10.0 L/min! SVR = 80 × (55 − 5) / 10 = 400 dyn·s·cm⁻⁵ -> Hyperdynamic Vasodilatory (Septic) Shock!',
    clinicalManagementImplications:
      'Remember that up to 15–20% of post-MI/post-arrest cardiogenic shock patients develop "MIXED SHOCK" (low CO PLUS inappropriately low SVR from systemic inflammation!), making invasive PA catheter SVR measurement invaluable for balancing norepinephrine/vasopressin vs inotropes!',
    examinationPearl:
      'Fick & SVR Formulas: CO = VO2 / [13.4 × Hb × (SaO2 − SvO2)]! SVR (dyn·s·cm⁻⁵) = 80 × (MAP − RAP) / CO (Normal 800–1,200)! Shock Profiles: Cardiogenic = ↓CO, ↓SvO2, ↑SVR, ↑PAWP | Distributive/Septic = ↑CO, ↑SvO2, ↓↓SVR | Hypovolaemic = ↓CO, ↓SvO2, ↑SVR, ↓PAWP!',
    commonExaminationTrap:
      'Forgetting the ×10 factor (converting dL to L in 1.34 × Hb × 10) or forgetting to multiply Wood Units by 80 to obtain dyn·s·cm⁻⁵.',
    guidelineIds: [
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'scai-2022-shock-classification', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0749',
    batchId: 'phase-7a-batch-15',
    title: 'LV pressure-volume (P-V) loop shifts: acute afterload elevation vs positive inotropy (ESPVR) vs preload expansion (EDPVR)',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Ventricular pressure-volume (P-V) loop physiology',
    learningObjective: 'Interpret left ventricular Pressure-Volume (P-V) loops accurately: increased INOTROPY (dobutamine) shifts ESPVR steeper upward-left (higher Ees, smaller ESV, larger SV); increased AFTERLOAD (phenylephrine/AS) widens vertical height while shrinking SV (larger ESV, unchanged ESPVR slope!); increased PRELOAD widens the loop rightward along EDPVR (larger EDV and larger SV via Frank-Starling).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: 'Physiological assessment of acute left ventricular Pressure-Volume (P-V) loop changes during vasoactive drug infusion.',
    medicalHistory: 'Patient with acute systolic heart failure undergoing P-V loop conductance catheterisation before and after initiating an intravenous vasodilator (sodium nitroprusside) vs a pure alpha-1 vasoconstrictor (phenylephrine).',
    clinicalExamination: 'Baseline LVEDV 180 mL, LVESV 120 mL (SV 60 mL, LVEF 33%), ESPVR slope (Ees) unchanged.',
    clinicalVignette:
      'During conductance catheter Pressure-Volume (P-V) loop monitoring in a patient with HFrEF (baseline LVEDV 180 mL, LVESV 120 mL, stroke volume 60 mL), an intravenous infusion of pure alpha-1 agonist PHENYLEPHRINE is started, sharply increasing systemic arterial afterload (effective arterial elastance, Ea) while intrinsic myocardial contractility (ESPVR slope, Ees) and preload remain unchanged. How does the acute LV P-V loop immediately change?',
    investigations: [
      { label: 'Acute Perturbation', value: 'Isolated acute increase in AFTERLOAD (Ea) via phenylephrine; contractility (ESPVR slope Ees) unchanged', abnormal: true },
    ],
    options: [
      'The P-V loop becomes TALLER (higher peak LV systolic pressure) and NARROWER (INCREASED end-systolic volume [LVESV shifts rightward along the SAME ESPVR line], REDUCED stroke volume, and unchanged ESPVR slope!)',
      'The P-V loop shifts upward and leftward with a STEEPER ESPVR slope and markedly increased stroke volume',
      'The P-V loop becomes SHORTER (lower peak pressure) and WIDER (higher stroke volume and smaller LVESV)',
      'The P-V loop shifts purely downward along the EDPVR curve with zero change in LVESV',
      'End-systolic volume drops to 60 mL while aortic valve opening pressure falls',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Mastering the 3 pure LV Pressure-Volume (P-V) loop perturbations is classic postgraduate cardiology:\n1. PURE AFTERLOAD INCREASE (Phenylephrine / Acute HTN — THIS QUESTION!): The LV must generate higher isovolumic pressure to open the aortic valve -> Loop becomes TALLER! Because intrinsic contractility (ESPVR slope, Ees) did NOT change, ejection hits the SAME ESPVR line higher up and further to the RIGHT -> LVESV INCREASES -> Loop becomes NARROWER (STROKE VOLUME FALLS!)!\n2. PURE INOTROPY INCREASE (Dobutamine / Epinephrine): Intrinsic contractility rises -> ESPVR slope (Ees) rotates UPWARD & LEFTWARD (steeper!) -> LV empties much further -> LVESV DECREASES -> Loop becomes WIDER (STROKE VOLUME & LVEF RISE!)!\n3. PURE PRELOAD INCREASE (Fluid bolus): Filling extends rightward along the SAME EDPVR curve -> LVEDV INCREASES -> Frank-Starling widens the loop rightward -> STROKE VOLUME RISES!\n4. PURE AFTERLOAD REDUCTION (Nitroprusside / Hydralazine in HFrEF): Opposite of phenylephrine -> Loop becomes SHORTER and WIDER (LVESV drops, STROKE VOLUME RISES!).',
    incorrectOptionExplanations: {
      '1': 'Steeper upward-leftward rotation of the ESPVR slope with larger stroke volume represents increased INOTROPY (e.g., dobutamine), NOT pure afterload increase.',
      '2': 'A shorter and wider loop (smaller LVESV, bigger SV) represents AFTERLOAD REDUCTION (e.g., nitroprusside), the exact opposite of phenylephrine!',
      '3': 'Increasing afterload always increases LVESV along the ESPVR line and reduces stroke volume.',
      '4': 'Raising systemic arterial pressure RAISES (not lowers) aortic valve opening pressure and INCREASES (not decreases) end-systolic volume.',
    },
    pathophysiology:
      'With fixed end-systolic elastance (Ees), higher arterial elastance (Ea) forces the ventricle to expend more energy on pressure generation rather than ejection, terminating systole at a higher end-systolic pressure and larger residual end-systolic volume.',
    clinicalReasoning:
      'Pure Afterload ↑ (Phenylephrine, unchanged Ees) -> Higher aortic opening pressure (TALLER loop) + Ejection hits SAME ESPVR higher & further right (↑LVESV) -> NARROWER loop (↓Stroke Volume)!',
    clinicalManagementImplications:
      'Also remember P-V loop mechanical circulatory support pearls: Impella (continuous LV-to-aorta unloading) shifts the P-V loop DOWNWARD AND LEFTWARD (shrinking LV volume, LVEDP, and myocardial oxygen demand [PVA] into a triangle!), whereas peripheral VA-ECMO WITHOUT venting increases afterload and shifts the loop TALLER AND RIGHTWARD (↑LVESV, ↑LVEDP, ↑PVA)!',
    examinationPearl:
      'LV P-V Loop Cheat Sheet: ↑Afterload (Phenylephrine / VA-ECMO) = TALLER & NARROWER (↑LVESV, ↓SV, same ESPVR)! ↓Afterload (Nitroprusside) = SHORTER & WIDER (↓LVESV, ↑SV)! ↑Inotropy (Dobutamine) = STEEPER ESPVR (↓LVESV, ↑SV)! ↑Preload (Fluids) = WIDER rightward along EDPVR (↑LVEDV, ↑SV)! Impella = Shifts loop DOWN & LEFT (↓PVA/MVO2)!',
    commonExaminationTrap:
      'Confusing an afterload rise (same ESPVR slope, taller & narrower loop) with increased contractility (steeper ESPVR slope, wider loop).',
    guidelineIds: [
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0750',
    batchId: 'phase-7a-batch-15',
    title: 'Carabello sign in critical aortic stenosis and ventricularisation/damping of coronary guide catheter pressure',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Catheterisation pressure artifacts and critical AS / ostial LM safety',
    learningObjective: 'Recognize two classic life-threatening catheterisation pressure-tracing warnings: (1) CORONARY PRESSURE DAMPING / VENTRICULARISATION upon engaging the left main or RCA ostium (signals critical ostial stenosis, catheter spasm, or subselective conus engagement — IMMEDIATELY disengage catheter to prevent lethal LM dissection/VF!), and (2) CARABELLO SIGN (≥5 mmHg rise in peripheral arterial systolic pressure when pulling a pigtail catheter back out of a critically stenotic aortic valve!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '73-year-old man undergoing coronary angiography in whom left main engagement immediately converts the aortic pressure tracing into a ventricularised low-diastolic waveform.',
    medicalHistory: 'Presented with NSTEMI and diffuse ST depression in 8 leads + ST elevation in aVR; upon seating a 6 Fr JL4 diagnostic catheter in the left main ostium, aortic pressure suddenly drops from 136/78 mmHg to 94/24 mmHg with loss of the dicrotic notch and a steep diastolic fall ("ventricularisation").',
    clinicalExamination: 'BP on radial sheath 136/78 mmHg, pressure at JL4 catheter tip abruptly 94/24 mmHg ("ventricularised"); patient begins feeling chest tightness.',
    clinicalVignette:
      'A 73-year-old man presenting with high-risk NSTEMI (diffuse ST depression with 2 mm ST elevation in aVR) undergoes radial coronary angiography. The moment the 6 Fr JL4 catheter engages the left main coronary ostium, the catheter-tip pressure tracing abruptly changes from 136/78 mmHg to 94/24 mmHg with loss of the dicrotic notch and a deep diastolic drop resembling a ventricular tracing ("ventricularisation"). What does this tracing signify and what is the MANDATORY IMMEDIATE action?',
    investigations: [
      { label: 'Catheter-Tip Pressure', value: 'Sudden drop from 136/78 to 94/24 mmHg with loss of dicrotic notch ("ventricularisation") immediately on LM engagement', abnormal: true },
    ],
    options: [
      'Perform a rapid high-pressure 12 mL contrast power injection immediately to visualize the left main artery clearly',
      'Catheter-tip ventricularisation (or damping) indicates critical OSTIAL LEFT MAIN STENOSIS (the 6 Fr catheter is physically occluding the severely narrowed ostium, starving the entire left coronary tree and transmitting LV diastolic compression backward!) — IMMEDIATELY DISENGAGE the catheter from the ostium without injecting contrast (which risks catastrophic hydraulic left main dissection or instant VF!), and perform a gentle non-selective cusp injection or use a smaller catheter with side holes if needed!',
      'Flush the catheter forcefully with 20 mL saline while keeping it deeply seated in the left main',
      'Re-zero the pressure transducer while leaving the catheter wedged in the ostium for 5 minutes',
      'Ventricularisation indicates benign normal aortic root anatomy and requires no precaution',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Ventricularisation (abrupt drop in diastolic pressure toward LVEDP with loss of dicrotic notch and rising end-diastolic slope — mimicking an LV tracing!) or pressure DAMPING (drop in BOTH systolic and diastolic pressure into a flat line) immediately upon engaging the left main or RCA ostium is an ABSOLUTE RED-ALERT CATH LAB EMERGENCY! It means the catheter tip is physically wedging/occluding a CRITICAL OSTIAL STENOSIS (or pressed hard against the arterial wall / causing severe catheter-induced ostial spasm). Injecting contrast forcefully into a damped or ventricularised catheter causes HYDRAULIC SPIRAL LEFT MAIN DISSECTION and instant LETHAL VENTRICULAR FIBRILLATION! The mandatory immediate rule is: DO NOT INJECT — IMMEDIATELY PULL BACK / DISENGAGE the catheter to restore normal aortic waveform, then obtain a non-selective aortic cusp injection (or careful brief single-puff small-catheter angiogram) to safely define the critical ostial left main stenosis! (And remember the related aortic valve cath sign: CARABELLO SIGN = ≥5 mmHg rise in systemic arterial SBP when pulling a pigtail catheter OUT of a critically narrowed <0.6–0.7 cm² aortic valve because the catheter shaft itself was partially plugging the tiny orifice!)',
    incorrectOptionExplanations: {
      '0': 'High-pressure contrast injection into a wedged/ventricularised critical ostial left main causes catastrophic hydraulic left main dissection and cardiac arrest!',
      '2': 'Forceful saline flushing while wedged in a critical ostial left main induces massive ischaemia, air/thrombus embolism, or hydraulic dissection.',
      '3': 'Leaving a catheter plugging a critical ostial left main for 5 minutes causes fatal global LV ischaemia and cardiogenic shock/VF.',
      '4': 'Ventricularisation is an immediate life-threatening warning of critical ostial stenosis or wall impingement, never benign.',
    },
    pathophysiology:
      'When a 2 mm (6 Fr) catheter plugs a tightly stenosed left main ostium, aortic diastolic driving pressure cannot enter the left coronary bed, so the catheter tip senses intramyocardial systolic/diastolic compressive pressures transmitted from the left ventricle.',
    clinicalReasoning:
      'ST elevation in aVR + diffuse STD -> Engage LM -> Sudden 136/78 to 94/24 mmHg "ventricularisation" -> Critical Ostial Left Main Stenosis! NEVER inject -> IMMEDIATELY DISENGAGE catheter -> Non-selective cusp shot!',
    clinicalManagementImplications:
      'Note that while side-hole guide catheters mask pressure damping (making the tracing look normal!), they do NOT eliminate ischaemia from an occluded ostium — so operators must remain vigilant for ECG shifts, pain, and slow contrast clearance!',
    examinationPearl:
      '2 Classic Cath-Lab Pressure Warnings: (1) Coronary Ventricularisation/Damping on LM/RCA engagement = Critical OSTIAL stenosis/wall wedging -> DO NOT INJECT! IMMEDIATELY DISENGAGE (prevent hydraulic dissection/VF)! (2) CARABELLO SIGN = Peripheral SBP jumps ≥5 mmHg when pulling pigtail OUT of aortic valve -> Critical AS (<0.6–0.7 cm²)!',
    commonExaminationTrap:
      'Injecting contrast into a ventricularised or damped left main catheter instead of disengaging immediately.',
    guidelineIds: [
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['angio', 'haemodynamics'],
  }),
];
