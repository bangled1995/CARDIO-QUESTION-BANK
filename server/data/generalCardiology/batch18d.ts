/**
 * Phase 7A General Cardiology Question Bank — Batch 18D (GC-0889 to GC-0900)
 * Categories: Cardio-oncology (1), Infective endocarditis (3),
 * Cardiac emergencies and critical care (3), Cardiovascular pharmacology (1),
 * Haemodynamics and cardiac catheterisation (4).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_18D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0889',
    batchId: 'phase-7a-batch-18',
    title: '5-Fluorouracil (5-FU) & capecitabine coronary vasospasm vs Bruton tyrosine kinase inhibitor (ibrutinib) AF/bleeding management (2022 ESC Cardio-Oncology)',
    category: 'Cardio-oncology',
    subcategory: 'Fluoropyrimidine coronary vasospasm and BTKi atrial fibrillation',
    learningObjective: 'Manage fluoropyrimidine (5-FU / capecitabine) acute coronary vasospasm (immediate infusion cessation, CCB/nitrates, exclude CAD, and avoid re-challenge unless strictly necessary with switch to bolus regimen + prophylactic CCB/nitrate under telemetry — 2022 ESC Cardio-Oncology) AND manage BTK inhibitor (ibrutinib) atrial fibrillation safely (prefer apixaban/DOAC over warfarin, avoid P-gp/CYP3A4-interacting verapamil/diltiazem/amiodarone/digoxin -> prefer beta-blocker rate control and consider switching to 2nd-generation acalabrutinib/zanubrutinib!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '69-year-old man with chronic lymphocytic leukaemia (CLL) taking ibrutinib 420 mg daily who develops new symptomatic atrial fibrillation (HR 118 bpm, CHA2DS2-VA = 3, platelets 142 × 10^9/L, normal LVEF 58%).',
    medicalHistory: 'Hypertension, age 69, prior TIA; normal renal function; mild bruising on ibrutinib (known antiplatelet GPVI inhibition).',
    clinicalExamination: 'BP 134/78 mmHg, HR 118 bpm irregularly irregular, no bleeding today, clear lungs.',
    clinicalVignette:
      'A 69-year-old man receiving ibrutinib (first-generation Bruton tyrosine kinase inhibitor) for chronic lymphocytic leukaemia develops new symptomatic atrial fibrillation (ventricular rate 118 bpm, CHA2DS2-VA = 3, normal LVEF 58%, platelets 142 × 10^9/L, normal eGFR). Under the **2022 ESC Cardio-Oncology Guidelines**, which rate-control and anticoagulation combination is MOST appropriate — and which rate-control drugs MUST BE AVOIDED due to severe CYP3A4 / P-gp drug interactions with ibrutinib?',
    investigations: [
      { label: 'ECG & Haematology', value: 'New AF HR 118 bpm on ibrutinib; CHA2DS2-VA = 3; Plt 142 × 10^9/L; LVEF 58%', abnormal: true },
    ],
    options: [
      'Use a BETA-BLOCKER (e.g., bisoprolol or metoprolol — Class IIa first-line rate control!) AND anticoagulate preferentially with a DOAC (e.g., apixaban/edoxaban — Class IIa over VKA, monitoring bleeding closely since ibrutinib impairs platelet aggregation, avoiding concomitant aspirin!), strictly AVOIDING diltiazem, verapamil, amiodarone, dronedarone, and digoxin (strong CYP3A4 inhibitors spike toxic ibrutinib levels; ibrutinib inhibits P-gp spiking digoxin toxicity!), AND discuss switching to a more selective 2nd-generation BTKi (acalabrutinib or zanubrutinib — much lower AF risk!) if AF is difficult to control!',
      'Initiate oral diltiazem 240 mg daily plus digoxin 250 µg daily and warfarin plus aspirin 75 mg daily',
      'Initiate oral verapamil 240 mg daily plus amiodarone 200 mg daily as first-line rate/rhythm control with ibrutinib',
      'Withhold all anticoagulation because cancer-associated AF on BTK inhibitors carries zero ischaemic stroke risk',
      'Permanently stop all CLL therapy immediately without consulting haematology because AF is an absolute contraindication to any BTK inhibitor',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      '**Ibrutinib** (1st-generation BTK inhibitor) causes new-onset **atrial fibrillation in ~10–16%** of patients (off-target C-terminal Src kinase [CSK] inhibition in atrial myocytes!), hypertension (~30–50%), ventricular arrhythmias, AND **platelet dysfunction (impaired GPVI collagen aggregation -> bleeding)**!\n**2022 ESC Cardio-Oncology Guidelines Rules for BTKi-Associated AF**:\n1. **Rate Control Drug of Choice**: **BETA-BLOCKERS** (bisoprolol/metoprolol — **NO CYP3A4/P-gp interaction!**).\n2. **STRICTLY AVOID**:\n   - **Verapamil, Diltiazem, Amiodarone, Dronedarone** -> Inhibit **CYP3A4**, causing massive **6–9× spikes in ibrutinib plasma concentrations** and severe bleeding/toxicity!\n   - **Digoxin** -> Ibrutinib inhibits **P-glycoprotein (P-gp)**, causing **digoxin toxicity**!\n3. **Anticoagulation**: When **CHA2DS2-VA ≥2** (here 3!) and platelets >50 × 10^9/L, **DOACs** (apixaban/edoxaban) are preferred over warfarin (lower ICH risk; avoid dabigatran if high P-gp concern, and STOP unnecessary aspirin/NSAIDs to minimize bleeding!).\n4. **Multidisciplinary Oncology Switch**: Discuss switching to a **2nd-generation selective BTKi** (**acalabrutinib** [ELEVATE-RR] or **zanubrutinib** [ALPINE]) which have **~50–70% LOWER AF incidence** than ibrutinib!',
    incorrectOptionExplanations: {
      '1': 'Diltiazem (CYP3A4 inhibitor -> toxic ibrutinib levels!), digoxin (P-gp toxicity!), AND warfarin + aspirin (massive bleeding with ibrutinib antiplatelet effect!) break EVERY 2022 ESC Cardio-Oncology safety rule!',
      '2': 'Both verapamil and amiodarone strongly inhibit CYP3A4 and P-gp, dramatically escalating ibrutinib toxicity and bleeding.',
      '3': 'AF with CHA2DS2-VA = 3 carries high thromboembolic stroke risk and requires anticoagulation (DOAC preferred) once platelets >50 × 10^9/L.',
      '4': 'Do NOT unilaterally stop life-saving CLL therapy without haematology MDT — beta-blocker rate control + DOAC (or switching to acalabrutinib/zanubrutinib) manages BTKi-AF safely!',
    },
    pathophysiology:
      'Ibrutinib off-target inhibition of atrial C-terminal Src kinase (CSK) promotes atrial fibrosis and AF while inhibiting platelet GPVI signalling; it is metabolized almost exclusively by CYP3A4 and inhibits intestinal P-gp.',
    clinicalReasoning:
      'CLL on ibrutinib + new AF HR 118 + CHA2DS2-VA 3 + Plt 142k -> Beta-blocker first-line (NO diltiazem/verapamil/amiodarone [CYP3A4!] & NO digoxin [P-gp!]) + DOAC (stop unnecessary aspirin!) + discuss switch to acalabrutinib/zanubrutinib!',
    clinicalManagementImplications:
      'Also remember **5-FU / Capecitabine cardiotoxicity**: presents typically within cycles 1–2 as **coronary vasospasm** (chest pain, transient ST elevation, even VF arrest!) -> IMMEDIATELY stop 5-FU infusion, give nitrates/CCB, rule out obstructive CAD, and NEVER casually re-challenge without oncology MDT + switch to bolus 5-FU/raltitrexed + prophylactic CCB/nitrate under inpatient telemetry!',
    examinationPearl:
      'Ibrutinib (BTKi) AF Rules (2022 ESC Cardio-Oncology): Rate control = BETA-BLOCKER ONLY! STRICTLY AVOID Diltiazem, Verapamil, Amiodarone (CYP3A4 -> spikes ibrutinib!) & Digoxin (P-gp toxicity!)! Anticoagulate = DOAC (if Plt >50k; stop extra aspirin!) + Consider switching to 2nd-gen BTKi (acalabrutinib/zanubrutinib)!',
    commonExaminationTrap:
      'Prescribing diltiazem, verapamil, digoxin, or amiodarone for rate/rhythm control in a patient taking ibrutinib.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0890',
    batchId: 'phase-7a-batch-18',
    title: 'Blood culture-negative infective endocarditis (BCNIE) — Coxiella burnetii (Q fever), Bartonella, Brucella, and prior antibiotic exposure diagnostic work-up',
    category: 'Infective endocarditis',
    subcategory: 'Blood culture-negative infective endocarditis (BCNIE)',
    learningObjective: 'Evaluate Blood Culture-Negative Infective Endocarditis (BCNIE) systematically: recognize PRIOR ANTIBIOTIC ADMINISTRATION as the #1 overall cause, and screen specifically for fastidious zoonotic/intracellular pathogens — Coxiella burnetii (Q fever: phase I IgG ≥1:800 = Major Duke-ISCVID criterion, sheep/cattle exposure -> doxycycline + hydroxychloroquine ≥18–24 mo!) and Bartonella quintana/henselae (homelessness/body lice or cat scratch!) — alongside non-bacterial thrombotic/Libman-Sacks endocarditis.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '54-year-old sheep farmer with a bioprosthetic aortic valve presenting with 3 months of low-grade fever, weight loss, splenomegaly, a 9 mm prosthetic aortic vegetation on TOE, and SIX completely sterile blood culture sets (no prior antibiotics taken!).',
    medicalHistory: 'Bioprosthetic AVR 5 years ago; works daily assisting lambing ewes; zero antibiotic exposure in the past year.',
    clinicalExamination: 'Temp 37.8°C, BP 124/66 mmHg, mild splenomegaly, new early diastolic murmur.',
    clinicalVignette:
      'A 54-year-old sheep farmer with a bioprosthetic aortic valve presents with 3 months of low-grade fever, night sweats, weight loss, and splenomegaly. He has received NO antibiotics in the past year. Transoesophageal echocardiography confirms a 9 mm mobile vegetation on the bioprosthetic aortic valve, yet six sets of aerobic and anaerobic blood cultures remain completely sterile at 7 days. Under the 2023 ESC Endocarditis Guidelines and 2023 Duke-ISCVID Criteria, which targeted serological/PCR work-up is MOST high-yield — and what confirms the #1 zoonotic culprit as a MAJOR criterion?',
    investigations: [
      { label: 'BCNIE Work-Up', value: 'Bioprosthetic AV 9 mm vegetation, 6 sterile blood cultures (NO prior antibiotics!), daily sheep/lambing exposure', abnormal: true },
    ],
    options: [
      'Assume sterile healed Lambl excrescences and discharge without further testing because six blood cultures are negative',
      'Send routine antistreptolysin O (ASO) titres alone to diagnose rheumatic fever',
      'Treat empirically with 7 days of oral amoxicillin without serology or PCR testing',
      'Perform targeted BCNIE serology and blood PCR specifically for **Coxiella burnetii** (Q fever — #1 cause of true fastidious BCNIE, classic in livestock/sheep farmers with prosthetic/abnormal valves! **Anti-phase I IgG titre ≥1:800** or positive PCR/culture is a **MAJOR** Duke-ISCVID/ESC criterion, treated with **doxycycline + hydroxychloroquine for ≥18–24 months**!), alongside **Bartonella** (henselae/quintana), **Brucella**, **Tropheryma whipplei**, **Mycoplasma/Legionella**, and autoimmune (ANA/antiphospholipid) testing!',
      'Start 2 weeks of IV vancomycin monotherapy because Coxiella burnetii is universally vancomycin-susceptible',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      '**Blood Culture-Negative Infective Endocarditis (BCNIE)** represents ~10–30% of IE cases:\n- **#1 Overall Cause**: Prior empirical antibiotic administration before blood cultures were drawn!\n- **#1 True Intracellular/Fastidious Pathogen (when NO prior antibiotics!)**: **Coxiella burnetii (Q fever)** — classically acquired via birth products/aerosols from **sheep, goats, or cattle** in patients with pre-existing valvulopathy or **prosthetic valves**!\n  - **2023 ESC & Duke-ISCVID MAJOR Microbiologic Criterion**: **Anti-phase I IgG antibody titre >1:800** (or positive blood/valve PCR or indirect immunofluorescence!).\n  - **Definitive Treatment**: **Doxycycline 100 mg BD + Hydroxychloroquine 200 mg TDS** (alkalinizes phagolysosomes to make doxycycline bactericidal!) for **≥18 months (native) to ≥24 months (prosthetic valve!)**.\n- **#2 Intracellular Pathogen**: **Bartonella spp.** (*B. quintana* = homelessness/alcohol/body lice; *B. henselae* = cats -> serology IgG ≥1:800 / PCR -> doxycycline + gentamicin!).\n- **Other BCNIE causes**: *Brucella* (unpasteurized dairy), *Tropheryma whipplei* (arthralgia/GI), *Candida/Aspergillus* (fungi), and **non-infective** marantic (NBTE — cancer) or **Libman-Sacks** (SLE/APS) endocarditis!',
    incorrectOptionExplanations: {
      '0': 'A 9 mm mobile vegetation with 3 months of fever and splenomegaly in a prosthetic valve is active BCNIE, never benign Lambl excrescences!',
      '1': 'ASO titres evaluate acute post-streptococcal rheumatic fever, not zoonotic prosthetic valve BCNIE.',
      '2': 'Amoxicillin has ZERO activity against intracellular Coxiella burnetii or Bartonella!',
      '4': 'Vancomycin cannot penetrate intracellular phagolysosomes and has ZERO activity against Coxiella burnetii!',
    },
    pathophysiology:
      'Obligate intracellular Coxiella burnetii survives inside acidic macrophage phagolysosomes on damaged/prosthetic valves without growing on standard blood culture agar; hydroxychloroquine raises phagolysosomal pH to unlock doxycycline bactericidal killing.',
    clinicalReasoning:
      'Sheep farmer + prosthetic AV 9 mm vegetation + 6 sterile cultures (no prior Abx) -> #1 fastidious BCNIE = Coxiella burnetii (Q fever)! Confirm with Phase I IgG ≥1:800 (MAJOR criterion) / PCR + screen Bartonella/Brucella/autoimmune -> Treat Doxycycline + Hydroxychloroquine ≥24 mo!',
    clinicalManagementImplications:
      'Note a **2023 Duke-ISCVID Criteria update**: **16S/18S rRNA broad-range PCR (amplicon sequencing)** of excised cardiac valve tissue (or blood PCR for *Coxiella/Bartonella/T. whipplei*) is now formally incorporated as a **MAJOR microbiologic criterion**!',
    examinationPearl:
      'BCNIE Board Map: #1 overall = Prior Antibiotics | #1 true fastidious = Coxiella burnetii (sheep/cattle; Phase I IgG ≥1:800 = MAJOR criterion -> Doxycycline + Hydroxychloroquine × 18–24 mo!) | #2 = Bartonella (cats/body lice -> Doxy + Gentamicin) | Non-infective = Marantic (cancer) & Libman-Sacks (SLE/APS)!',
    commonExaminationTrap:
      'Treating suspected Q fever BCNIE empirically with vancomycin/beta-lactams (totally ineffective!) or forgetting hydroxychloroquine alongside doxycycline.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'duke-iscvid-2023-ie-criteria', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0891',
    batchId: 'phase-7a-batch-18',
    title: 'Right-sided tricuspid valve infective endocarditis in PWID — MSSA predominance, medical cure (~85–90%), and high surgical thresholds (>20 mm persistent + recurrent septic PE)',
    category: 'Infective endocarditis',
    subcategory: 'Right-sided infective endocarditis management and surgical indications',
    learningObjective: 'Manage right-sided tricuspid valve infective endocarditis (classically S. aureus in people who inject drugs [PWID]): initiate targeted IV anti-staphylococcal therapy (medical cure achieves >85–90%!), recognize septic pulmonary emboli/cavitary lung nodules as expected embolic manifestations (NOT an automatic surgical indication!), and apply the strict higher surgical thresholds for right-sided IE (persistent bacteraemia >7 days despite therapy, persistent large vegetation >20 mm AFTER recurrent septic pulmonary emboli, or refractory right heart failure from severe TR — preferring valve repair/vegetectomy over prosthetic replacement!).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '31-year-old man who injects drugs presenting with 4 days of fever, pleuritic chest pain, multiple bilateral peripheral cavitary pulmonary nodules on CT chest, blood cultures growing MSSA, and TTE showing a 14 mm tricuspid valve vegetation with moderate TR and preserved RV function.',
    medicalHistory: 'No left-sided valve involvement on TOE; started on IV flucloxacillin 24 hours ago; haemodynamically stable without right heart failure.',
    clinicalExamination: 'Temp 38.4°C, BP 116/70 mmHg, HR 96 bpm, SpO2 96% on room air, no peripheral oedema.',
    clinicalVignette:
      'A 31-year-old man who injects drugs presents with fever and pleuritic chest pain. Chest CT reveals multiple bilateral peripheral cavitary septic pulmonary emboli, blood cultures grow methicillin-susceptible Staphylococcus aureus (MSSA), and echocardiography shows an isolated 14 mm mobile tricuspid valve vegetation with moderate tricuspid regurgitation, preserved RV function, and completely normal left-sided valves. He started IV flucloxacillin 24 hours ago and is haemodynamically stable without right heart failure. Under the 2023 ESC Infective Endocarditis Guidelines, what is the MOST appropriate management?',
    investigations: [
      { label: 'Echo & Chest CT', value: 'Isolated 14 mm TV vegetation (<20 mm), moderate TR, normal left valves; bilateral septic pulmonary emboli; MSSA Day 1 IV flucloxacillin', abnormal: true },
    ],
    options: [
      'Perform emergency open-heart mechanical tricuspid valve replacement today because the vegetation exceeds 10 mm with pulmonary emboli',
      'Start therapeutic IV unfractionated heparin infusion to dissolve septic pulmonary emboli',
      'Switch IV flucloxacillin to oral ciprofloxacin alone for 5 days',
      'Perform immediate total tricuspid valvectomy without replacement on Day 1',
      'Continue targeted intravenous anti-staphylococcal therapy (IV flucloxacillin/cefazolin; plus addiction medicine support & HIV/HCV/HBV screening) and monitor blood culture clearance clinically — right-sided MSSA IE has >85–90% medical cure and uses HIGHER surgical thresholds than left-sided IE (reserve surgery ONLY for refractory RHF from severe TR, persistent bacteraemia >7 days despite appropriate antibiotics, or persistent large vegetation >20 mm after recurrent septic pulmonary emboli — and favour valve REPAIR over replacement if surgery is ever required!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Right-sided infective endocarditis (90% tricuspid valve; ~70% *Staphylococcus aureus*, predominantly in PWID, CIEDs, or central catheters) follows **DRAMATICALLY DIFFERENT** surgical rules from left-sided IE (2023 ESC Infective Endocarditis Guidelines):\n1. **Medical Therapy First (>85–90% Cure!)**: Targeted IV anti-staphylococcal beta-lactam (flucloxacillin/oxacillin/cefazolin — superior to vancomycin for MSSA!). Septic pulmonary emboli are a **diagnostic hallmark** of right-sided IE (NOT an automatic surgical trigger on Day 1!).\n2. **Strict Higher Surgical Thresholds in Right-Sided IE (Class I / IIa — avoid early surgery if possible due to high reinfection risk in active PWID!)**:\n   - **Persistent tricuspid vegetation >20 mm** AFTER **recurrent septic pulmonary emboli** (contrast with left-sided ≥10 mm! Here vegetation is only **14 mm** on Day 1 of antibiotics!)\n   - **Persistent bacteraemia >7 days** (despite appropriate antimicrobials) or difficult organisms (fungi / MDR)\n   - **Right heart failure secondary to severe TR** with poor response to diuretics.\n3. **Surgical Principle if Needed**: **Tricuspid valve REPAIR (vegetectomy/annuloplasty)** is strongly preferred over valve replacement (Class I) — and **NEVER implant a mechanical tricuspid valve** in active PWID (prohibitive thrombosis/reinfection)! Also consider percutaneous mechanical aspiration (AngioVac) as Class IIb debulking in high-risk refractory cases!',
    incorrectOptionExplanations: {
      '0': '≥10 mm is the LEFT-SIDED aortic/mitral vegetation cut-off — RIGHT-SIDED tricuspid surgery requires persistent >20 mm vegetations with recurrent emboli, >7 d persistent bacteraemia, or refractory RHF! Plus mechanical TV replacement in PWID is disastrous!',
      '1': 'Anticoagulation is NOT indicated for septic pulmonary emboli in IE and increases risk of pulmonary haemorrhage/mycotic aneurysm rupture!',
      '2': 'Fluoroquinolones alone are inadequate for acute MSSA bacteraemia/endocarditis.',
      '3': 'Early surgery/valvectomy on Day 1 is completely unnecessary when >85–90% of uncomplicated MSSA tricuspid IE cures medically!',
    },
    pathophysiology:
      'Low right-sided chamber pressures allow patients to tolerate moderate tricuspid regurgitation well while high-dose bactericidal beta-lactams sterilize tricuspid vegetations without risking systemic/cerebral stroke (unlike left-sided IE).',
    clinicalReasoning:
      'PWID + Day 1 IV flucloxacillin for MSSA + isolated 14 mm TV vegetation (<20 mm!) + septic pulmonary emboli + no RHF -> Continue IV flucloxacillin + addiction care -> Monitor culture clearance! (Right-sided surgery thresholds: >20 mm persistent + recurrent PE, >7 d bacteraemia, or refractory RHF!)',
    clinicalManagementImplications:
      'Always integrate **addiction medicine / opioid agonist therapy** (buprenorphine/methadone) and blood-borne virus screening (HIV, HCV, HBV) during the index admission — treating substance use disorder is the #1 intervention preventing recurrent fatal IE!',
    examinationPearl:
      'Right-Sided Tricuspid IE vs Left-Sided IE (2023 ESC): Left-sided embolism cut-off = ≥10 mm | Right-sided cut-off = >20 mm persistent + recurrent septic PE (or >7 d bacteraemia or refractory RHF)! Right-sided MSSA cures medically >85–90%! NEVER anticoagulate septic PE! If surgery needed -> Valve REPAIR preferred over replacement!',
    commonExaminationTrap:
      'Applying the left-sided ≥10 mm surgical threshold to a 14 mm tricuspid vegetation on Day 1, or anticoagulating septic pulmonary emboli.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0892',
    batchId: 'phase-7a-batch-18',
    title: 'Streptococcus gallolyticus (S. bovis) & Enterococcus faecalis endocarditis — mandatory colonoscopy screening for occult colorectal carcinoma',
    category: 'Infective endocarditis',
    subcategory: 'Portal of entry work-up in infective endocarditis (2023 ESC)',
    learningObjective: 'Mandate complete colonoscopy (Class I, Level B in 2023 ESC Endocarditis Guidelines) in ALL patients diagnosed with Streptococcus gallolyticus (formerly S. bovis biotype I) infective endocarditis — AND perform bowel evaluation/colonoscopy in Enterococcus faecalis IE (especially older adults without an obvious urinary/biliary source!) — because occult colorectal carcinoma or advanced colonic adenomas are detected in up to 50–65% of S. gallolyticus IE cases!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '72-year-old man recovering well on IV ceftriaxone for native aortic valve Streptococcus gallolyticus subsp. gallolyticus (formerly S. bovis biotype I) endocarditis with mild iron-deficiency anaemia (Hb 106 g/L, MCV 76 fL) and no gastrointestinal symptoms.',
    medicalHistory: 'Blood cultures cleared on Day 2; TTE shows small 6 mm aortic vegetation with mild AR; never had a colonoscopy.',
    clinicalExamination: 'Afebrile, BP 126/74 mmHg, HR 68 bpm, soft non-tender abdomen.',
    clinicalVignette:
      'A 72-year-old man with mild microcytic anaemia (Hb 106 g/L, MCV 76 fL) is clinically stable on Day 7 of IV ceftriaxone for native aortic valve infective endocarditis caused by **Streptococcus gallolyticus subsp. gallolyticus** (formerly *Streptococcus bovis* biotype I). He has no abdominal pain or overt rectal bleeding and has never undergone colorectal screening. Under the 2023 ESC Infective Endocarditis Guidelines, which additional investigation is **CLASS I** mandatory once he is clinically stable?',
    investigations: [
      { label: 'Microbiology & FBC', value: 'Streptococcus gallolyticus subsp. gallolyticus IE + microcytic anaemia (Hb 106 g/L, MCV 76 fL)', abnormal: true },
    ],
    options: [
      'No gastrointestinal work-up is indicated unless frank haematochezia develops',
      'Order a single faecal occult blood test; if negative, omit endoscopic evaluation permanently',
      'Perform complete COLONOSCOPY (Class I, Level B in 2023 ESC Endocarditis Guidelines) to exclude occult colorectal carcinoma or advanced adenomatous polyps (present in ~50–65% of S. gallolyticus IE patients, even when completely asymptomatic — and note colonoscopy is also strongly recommended in Enterococcus faecalis IE of unclear source!)',
      'Perform routine bone marrow biopsy because S. gallolyticus is pathognomonic for multiple myeloma',
      'Perform diagnostic bronchoscopy because S. gallolyticus enters exclusively via aspiration pneumonia',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      '**Streptococcus gallolyticus subsp. gallolyticus** (formerly *S. bovis* biotype I) possesses specialized Pil1/Pil3 collagen-binding adhesins that selectively colonize malignant and premalignant colonic mucosa (creating both a portal of entry into the portal/systemic circulation AND promoting tumour progression!).\n- Up to **50–65% of patients with S. gallolyticus infective endocarditis** harbour an occult **colorectal carcinoma or advanced colonic adenoma** — frequently completely asymptomatic!\n- Therefore, the **2023 ESC Infective Endocarditis Guidelines** assign a **CLASS I, LEVEL B** recommendation for **complete COLONOSCOPY** in ALL patients with *S. gallolyticus* IE (and also recommend bowel evaluation / colonoscopy in **Enterococcus faecalis** IE in patients ≥50 years or without an obvious genitourinary portal of entry, as ~30–50% have underlying colonic neoplasia!) — plus remember **18F-FDG PET/CT** often simultaneously uncovers hypermetabolic colonic tumours!',
    incorrectOptionExplanations: {
      '0': 'Most colorectal cancers uncovered in S. gallolyticus IE are completely asymptomatic initially — waiting for frank haematochezia misses curable early-stage malignancy!',
      '1': 'A negative stool occult blood test has inadequate sensitivity and NEVER substitutes for full colonoscopy in S. gallolyticus IE!',
      '3': 'S. gallolyticus is uniquely linked to colorectal neoplasia (and hepatobiliary disease), not multiple myeloma.',
      '4': 'S. gallolyticus is a colonic commensal/pathogen entering via disrupted colonic mucosa, not the bronchial tree.',
    },
    pathophysiology:
      'Colonic neoplastic epithelial breakdown permits selective bacterial translocation of S. gallolyticus into the bloodstream, where its collagen-binding pili adhere avidly to heart valves.',
    clinicalReasoning:
      '72-yr man + S. gallolyticus (S. bovis biotype I) IE + microcytic anaemia -> Mandatory complete COLONOSCOPY (2023 ESC Class I, Level B) to detect occult colorectal carcinoma/adenoma!',
    clinicalManagementImplications:
      'Also remember **E. faecalis IE antibiotic synergy (2023 ESC)**: **Ampicillin + Ceftriaxone** (double beta-lactam synergy for 6 weeks!) is now preferred over **Ampicillin + Gentamicin** in older/CKD/high-nephrotoxicity patients — equal efficacy with ZERO aminoglycoside nephrotoxicity/ototoxicity!',
    examinationPearl:
      'Endocarditis Portal-of-Entry Rules (2023 ESC): S. gallolyticus (S. bovis I) -> Mandatory COLONOSCOPY (Class I, B — ~50–65% colonic neoplasia!) | E. faecalis (unclear source) -> Colonoscopy recommended + treat with Ampicillin + Ceftriaxone (avoids gentamicin nephrotoxicity)! Viridans Strep -> Full dental panoramic evaluation!',
    commonExaminationTrap:
      'Relying on absence of GI symptoms or a negative stool occult blood test instead of performing full colonoscopy in S. gallolyticus IE.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0893',
    batchId: 'phase-7a-batch-18',
    title: 'Severe hyperkalaemia (K+ 7.4 mmol/L) with sine-wave/widened QRS ECG — immediate IV calcium gluconate membrane stabilization FIRST before shifting/eliminating potassium',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Life-threatening electrolyte cardiac emergencies — severe hyperkalaemia',
    learningObjective: 'Manage life-threatening hyperkalaemia with ECG conduction toxicity (peaked T waves -> PR prolongation/lost P waves -> widened QRS -> sine wave -> VF/asystole) in strict priority order: (1) IMMEDIATE IV Calcium Gluconate/Chloride (stabilizes cardiac membrane within 1–3 minutes WITHOUT lowering serum K+!), (2) Intracellular K+ shift (IV insulin + dextrose + nebulized salbutamol ± NaHCO3 if acidotic), and (3) Definitive K+ elimination (loop diuretic, modern potassium binder SZC/patiromer, or urgent haemodialysis).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 65,
    patientDemographics: '68-year-old man with CKD stage 4 on ramipril and spironolactone presenting with profound weakness, HR 44 bpm, and an ECG showing absent P waves, markedly widened bizarre QRS complexes (184 ms) merging into tall tented T waves ("pre-sine-wave pattern"), with point-of-care serum potassium 7.6 mmol/L.',
    medicalHistory: 'Recent gastroenteritis with volume depletion and acute-on-chronic kidney injury (eGFR dropped to 11 mL/min/1.73 m²); BP 94/56 mmHg.',
    clinicalExamination: 'BP 94/56 mmHg, HR 44 bpm, pale, weak, alert.',
    clinicalVignette:
      'A 68-year-old man with CKD stage 4 taking ramipril and spironolactone presents after 3 days of vomiting with profound weakness and bradycardia (HR 44 bpm, BP 94/56 mmHg). His 12-lead ECG reveals absent P waves and bizarrely widened QRS complexes (184 ms) merging into peaked T waves, and venous blood gas shows potassium **7.6 mmol/L**. What is the **SINGLE MOST URGENT FIRST-SECOND** intravenous medication to prevent imminent ventricular fibrillation or asystole?',
    investigations: [
      { label: 'ECG & Blood Gas', value: 'K+ 7.6 mmol/L; absent P waves + widened QRS 184 ms merging into peaked T waves (imminent sine-wave arrest!)', abnormal: true },
    ],
    options: [
      'Oral sodium zirconium cyclosilicate (Lokelma) 10 g alone and wait 4 hours for repeat potassium',
      'IV atropine 3 mg followed by immediate permanent dual-chamber pacemaker insertion',
      'IV regular insulin 10 units WITHOUT dextrose and without cardiac membrane stabilization',
      'IMMEDIATE intravenous CALCIUM GLUCONATE 10% (10–30 mL over 2–5 minutes, or IV calcium chloride 10% 10 mL via central line) — antagonizes potassium-induced myocardial membrane excitability within 1–3 MINUTES (narrowing the QRS immediately without altering serum K+!), IMMEDIATELY followed by IV insulin + dextrose + nebulized salbutamol to shift K+ intracellularly, and definitive K+ elimination (IV fluids/loop diuretic, potassium binder, and urgent haemodialysis)!',
      'IV amiodarone 300 mg bolus to narrow the widened QRS complex',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'ECG toxicity progression in hyperkalaemia: **Peaked T waves -> PR prolongation & flattened/absent P waves -> Widened QRS -> Sine wave -> VF / Asystole**! Once QRS widening (184 ms) or loss of P waves occurs, cardiac arrest is IMMINENT within minutes!\nStrict 3-Step Emergency Order:\n1. **STEP 1 (SECOND ZERO — MEMBRANE STABILIZATION)**: **IV Calcium Gluconate 10%** (10–30 mL IV over 2–5 min; repeat in 5–10 min if QRS remains wide!) or **IV Calcium Chloride 10%** (10 mL via central line/arrest). Calcium raises the cardiomyocyte threshold potential back away from the depolarized resting membrane potential within **1–3 minutes** (effect lasts ~30–60 min; does NOT lower serum K+!).\n2. **STEP 2 (REDISTRIBUTION — 15–30 min)**: **IV Regular Insulin (5–10 U) + Dextrose** (25–50 g IV to prevent severe hypoglycaemia, especially in CKD!) + **nebulized salbutamol** (10–20 mg) ± IV sodium bicarbonate if severe metabolic acidosis.\n3. **STEP 3 (ELIMINATION)**: Stop ramipril/spironolactone, give **modern K+ binder** (sodium zirconium cyclosilicate [SZC] / patiromer), IV loop diuretic if urine output intact, and **urgent haemodialysis** (most definitive elimination in oliguric AKI/CKD)!',
    incorrectOptionExplanations: {
      '0': 'Oral potassium binders take 1–4+ hours to reduce potassium — waiting without IV calcium risks fatal sine-wave cardiac arrest within minutes!',
      '1': 'Atropine and transvenous pacing frequently FAIL to capture hyperkalaemic myocardium (elevated capture threshold!) — reversing membrane toxicity with IV calcium and lowering K+ is the true cure!',
      '2': 'Insulin alone takes 15–30 minutes (leaving the patient unprotected against imminent VF/asystole without IV calcium!) AND omitting dextrose causes severe hypoglycaemia in CKD!',
      '4': 'Amiodarone worsens bradycardia/conduction block and has zero role in hyperkalaemic QRS widening!',
    },
    pathophysiology:
      'Severe extracellular hyperkalaemia depolarizes resting membrane potential (less negative), inactivating fast voltage-gated Na+ channels and slowing intraventricular conduction (widening QRS); IV calcium restores the difference between resting and threshold potentials immediately.',
    clinicalReasoning:
      'K+ 7.6 + absent P waves + QRS 184 ms -> Imminent sine-wave arrest! STEP 1 = IMMEDIATE IV Calcium Gluconate/Chloride (1–3 min membrane rescue!) -> STEP 2 = IV Insulin + Dextrose + Salbutamol -> STEP 3 = K+ binder / urgent haemodialysis!',
    clinicalManagementImplications:
      'Note on modern chronic HFrEF/CKD care (ESC 2021/2023 HF Guidelines): After acute recovery, **patiromer** or **sodium zirconium cyclosilicate (SZC)** (DIAMOND trial) can enable safe continuation/re-initiation of life-saving RAASi/MRA therapy in chronic mild-to-moderate hyperkalaemia!',
    examinationPearl:
      'Hyperkalaemia with QRS Widening / Lost P Waves: #1 FIRST-SECOND DRUG = IV CALCIUM GLUCONATE 10% (stabilizes myocardium in 1–3 min without lowering K+; repeat if QRS stays wide!) -> #2 Shift (IV Insulin + Dextrose + Neb Salbutamol) -> #3 Eliminate (Dialysis / SZC / Loop diuretic)! Pacing often fails to capture until K+ is treated!',
    commonExaminationTrap:
      'Giving insulin without dextrose or delaying IV calcium while waiting for oral binders, dialysis setup, or atropine/pacing.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0894',
    batchId: 'phase-7a-batch-18',
    title: 'Acquired Torsades de Pointes (drug-induced QTc >500 ms + pause-dependent) — IV magnesium sulfate 2 g FIRST even if serum Mg2+ is normal, plus overdrive pacing/isoproterenol',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Acquired Long QT and Torsades de Pointes emergency management',
    learningObjective: 'Manage pause-dependent acquired Torsades de Pointes (QTc >500 ms, short-long-short initiation): administer immediate IV Magnesium Sulfate 2 g FIRST (Class I — suppresses early afterdepolarizations EVEN WHEN SERUM MAGNESIUM IS COMPLETELY NORMAL!), correct potassium to >4.0–4.5 mmol/L, stop all QT-prolonging drugs, and raise heart rate (temporary transvenous overdrive pacing 90–110 bpm or IV isoproterenol — Class I/IIa!) to shorten QT and abolish pauses (NEVER give amiodarone or sotalol!).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '74-year-old woman taking oral sotalol and newly prescribed clarithromycin + furosemide presenting with recurrent syncope and repetitive 10-second self-terminating runs of polymorphic VT twisting around the isoelectric baseline following post-PVC pauses; baseline HR 48 bpm, QTc 568 ms, K+ 3.1 mmol/L, serum Mg2+ 0.88 mmol/L (normal!).',
    medicalHistory: 'Paroxysmal AF on sotalol 160 mg BD; recently started clarithromycin for bronchitis.',
    clinicalExamination: 'BP 110/68 mmHg between runs, HR 48 bpm, alert between episodes.',
    clinicalVignette:
      'A 74-year-old woman taking sotalol for AF who was recently prescribed clarithromycin and furosemide presents with recurrent self-terminating runs of polymorphic ventricular tachycardia twisting around the baseline (Torsades de Pointes), triggered every time a PVC creates a compensatory pause. Between episodes she is alert (BP 110/68 mmHg), bradycardic at 48 bpm, with **QTc 568 ms**, **serum K+ 3.1 mmol/L**, and a **NORMAL serum magnesium of 0.88 mmol/L**. Under the 2022 ESC VA/SCD Guidelines, what is the MOST appropriate immediate management?',
    investigations: [
      { label: 'Telemetry & Labs', value: 'HR 48 bpm, QTc 568 ms, pause-dependent Torsades de Pointes; K+ 3.1 mmol/L; serum Mg2+ 0.88 mmol/L (NORMAL!)', abnormal: true },
    ],
    options: [
      'Administer intravenous amiodarone 300 mg bolus and infusion to suppress recurrent polymorphic VT',
      'Withhold IV magnesium sulfate because her serum magnesium concentration is already normal (0.88 mmol/L)',
      'Administer intravenous metoprolol 5 mg to slow heart rate below 40 bpm and suppress PVCs',
      'Administer intravenous procainamide infusion to terminate pause-dependent polymorphic VT',
      'Administer IMMEDIATE **IV MAGNESIUM SULFATE 2 g** bolus (Class I — suppresses early afterdepolarizations and terminates TdP EVEN WHEN SERUM Mg2+ IS NORMAL!), aggressively replete **serum potassium to >4.0–4.5 mmol/L**, STOP sotalol and clarithromycin immediately, AND increase heart rate to abolish long pauses via **IV ISOPROTERENOL** or **temporary transvenous OVERDRIVE PACING (90–110 bpm)** (Class I/IIa in acquired bradycardia/pause-dependent TdP — NEVER give amiodarone, sotalol, or beta-blockers!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Pause-dependent ("short-long-short") **Acquired Torsades de Pointes** (here triggered by the triple hit of **sotalol + clarithromycin + hypokalaemia [K+ 3.1] + bradycardia [HR 48]** -> QTc 568 ms!) requires immediate targeted management under the **2022 ESC VA/SCD Guidelines**:\n1. **IV MAGNESIUM SULFATE 2 g** over 1–2 min (repeat if needed; followed by infusion) — **CLASS I FIRST-LINE REGARDLESS OF NORMAL SERUM MAGNESIUM!** Mg2+ directly inhibits L-type Ca2+ influx responsible for early afterdepolarizations (EADs) without shortening QT.\n2. **Replete K+ aggressively to 4.5–5.0 mmol/L** (enhances IKr potassium current and shortens QT!) + **STOP all offending QT-prolonging drugs** (sotalol, clarithromycin).\n3. **Eliminate Bradycardia & Pauses (Shorten QT!)**: **Temporary transvenous OVERDRIVE PACING (90–110 bpm)** OR **IV ISOPROTERENOL** (in ACQUIRED pause-dependent TdP WITHOUT congenital LQTS or acute coronary ischaemia — **Class I/IIa**!).\n4. **STRICTLY CONTRAINDICATED**: **Amiodarone, sotalol, procainamide, quinidine** (further prolong QTc -> lethal incessant TdP!) and **beta-blockers** (worsen bradycardia & pauses in acquired TdP! Contrast: beta-blockers ARE indicated in *congenital* adrenergic LQT1/LQT2, NEVER acquired bradycardic TdP!).',
    incorrectOptionExplanations: {
      '0': 'Amiodarone PROLONGS the QT interval and worsens Torsades de Pointes — strictly contraindicated!',
      '1': 'IV magnesium sulfate 2 g is Class I FIRST-LINE for Torsades de Pointes EVEN WHEN SERUM MAGNESIUM IS COMPLETELY NORMAL!',
      '2': 'Slowing heart rate further (<40 bpm) with metoprolol lengthens diastole/QT and triggers incessant pause-dependent Torsades de Pointes!',
      '3': 'Procainamide (Class IA) prolongs action-potential duration/QTc and precipitates lethal Torsades!',
    },
    pathophysiology:
      'Blockade of IKr potassium channels (sotalol + clarithromycin) plus hypokalaemia and bradycardia prolongs repolarization, allowing reactivation of L-type Ca2+ channels (early afterdepolarizations) after pauses that trigger swirling polymorphic VT.',
    clinicalReasoning:
      'Sotalol + clarithromycin + K+ 3.1 + HR 48 + QTc 568 + pause-dependent TdP (normal Mg2+) -> IMMEDIATE IV MgSO4 2 g (regardless of normal Mg2+!) + IV K+ (>4.5) + stop drugs + raise HR (Overdrive Pacing 90–110 bpm or IV Isoproterenol)! NEVER amiodarone/procainamide/beta-blockers!',
    clinicalManagementImplications:
      'Immediate **unsynchronized DC defibrillation** is of course performed first if TdP becomes sustained and haemodynamically unstable/pulseless, followed immediately by IV MgSO4 + K+ + overdrive pacing to prevent instant recurrence!',
    examinationPearl:
      'Acquired Pause-Dependent Torsades de Pointes (QTc >500 ms): (1) IV MgSO4 2 g IMMEDIATELY (Class I EVEN IF SERUM Mg2+ IS NORMAL!) | (2) IV K+ to 4.5–5.0 | (3) Stop QT drugs | (4) Shorten QT via Overdrive Pacing (90–110 bpm) or IV Isoproterenol (in acquired TdP)! NEVER give Amiodarone, Procainamide, or Beta-Blockers!',
    commonExaminationTrap:
      'Withholding IV magnesium because serum magnesium is normal, or giving IV amiodarone for polymorphic VT without noticing the 568 ms QTc.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0895',
    batchId: 'phase-7a-batch-18',
    title: 'Severe beta-blocker & calcium channel blocker overdose cardiogenic shock — High-Dose Insulin Euglycaemic Therapy (HIET), IV calcium, glucagon, and VA-ECMO',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Toxicologic cardiogenic shock (beta-blocker and CCB poisoning)',
    learningObjective: 'Manage refractory vasodilatory/cardiogenic shock from severe calcium channel blocker (verapamil/diltiazem/amlodipine) or beta-blocker overdose: initiate High-Dose Insulin Euglycaemic Therapy (HIET: 1 U/kg IV bolus -> 0.5–10 U/kg/h + dextrose infusion + K+ monitoring!) as a potent positive inotrope/myocardial fuel switcher alongside IV calcium (CCB), IV glucagon (beta-blocker), vasopressors (noradrenaline/epinephrine), and early VA-ECMO for refractory arrest/shock!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '49-year-old woman 3 hours after an intentional overdose of 4,800 mg sustained-release verapamil presenting with junctional bradycardia (HR 36 bpm), refractory shock (BP 68/38 mmHg despite 2 L saline, IV atropine, IV calcium gluconate, and escalating noradrenaline), and hyperglycaemia (blood glucose 19.4 mmol/L [350 mg/dL]).',
    medicalHistory: 'No diabetes (classic verapamil-induced pancreatic β-cell L-type calcium-channel blockade -> hypoinsulinaemia & hyperglycaemia!); bedside TTE shows severely depressed global LVEF 22%.',
    clinicalExamination: 'BP 68/38 mmHg on high-dose noradrenaline, HR 36 bpm junctional escape, cool extremities, somnolent.',
    clinicalVignette:
      'A 49-year-old non-diabetic woman presents 3 hours after ingesting 4,800 mg of sustained-release verapamil. Despite IV fluids, atropine, IV calcium boluses, and high-dose noradrenaline, she remains in severe cardiogenic shock (BP 68/38 mmHg, junctional HR 36 bpm, bedside LVEF 22%) with marked hyperglycaemia (blood glucose 19.4 mmol/L / 350 mg/dL — reflecting pancreatic β-cell L-type Ca2+ channel blockade). What is the MOST effective targeted first-line metabolic/inotropic antidote to initiate immediately alongside preparation for VA-ECMO if refractory?',
    investigations: [
      { label: 'Toxicology & Haemodynamics', value: 'SR Verapamil 4.8 g overdose -> BP 68/38, HR 36, LVEF 22%, glucose 19.4 mmol/L (classic CCB hypoinsulinaemia!)', abnormal: true },
    ],
    options: [
      'High-Dose Insulin Euglycaemic Therapy (HIET: IV regular insulin 1 unit/kg bolus followed by 0.5–1.0+ units/kg/hour titrated up to 10 units/kg/h with continuous dextrose infusion and close glucose/potassium monitoring!) — overcomes CCB-induced hypoinsulinaemia, forces myocardial glucose uptake, increases intracellular Ca2+ handling and inotropy without raising myocardial O2 demand, and is first-line therapy alongside IV calcium, catecholamines (epinephrine/noradrenaline), and early VA-ECMO bridge if refractory!',
      'Administer intravenous atropine 10 mg repeated every minute because atropine reverses direct L-type Ca2+ channel myocardial depression',
      'Withhold insulin strictly because blood glucose is 19.4 mmol/L only from stress, and give IV metoprolol instead',
      'Administer IV flumazenil and naloxone as specific antagonists of L-type calcium channels',
      'Administer high-dose IV furosemide and nitroprusside to reduce myocardial afterload',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Severe **Calcium Channel Blocker (verapamil/diltiazem/amlodipine)** and **Beta-Blocker** overdoses cause refractory shock by blocking myocardial calcium influx AND (uniquely in CCB overdose!) blocking pancreatic islet L-type Ca2+ channels -> causing **hypoinsulinaemia & marked hyperglycaemia** (blood glucose 19.4 mmol/L in a non-diabetic is a pathognomonic diagnostic clue to severe CCB toxicity!). Starved of insulin, stressed myocardium cannot utilize carbohydrate fuel and collapses!\nTargeted Antidote & Rescue Ladder:\n1. **IV Calcium** (chloride/gluconate boluses + infusion — partially overcomes competitive CCB blockade).\n2. **HIGH-DOSE INSULIN EUGLYCAEMIC THERAPY (HIET)** (**1 unit/kg IV regular insulin bolus -> 0.5–1.0 units/kg/h, titratable up to 10 units/kg/h!** — 10× higher than DKA doses! Paired with IV dextrose infusion to maintain euglycaemia and monitoring serum K+, keeping K+ ~3.0–3.5 mmol/L without over-replacing!). HIET acts as a powerful **positive inotrope**, restores myocardial glucose metabolism, and improves microvascular perfusion (onset 15–60 min — START EARLY!).\n3. **Catecholamines**: **Noradrenaline / Epinephrine** (plus **IV glucagon** especially for **beta-blocker** overdose, activating cAMP bypassing β1 receptors!).\n4. **Refractory Shock / Arrest**: **Early VA-ECMO** (bridge to full drug clearance -> high intact neurological survival!) ± **IV lipid emulsion (Intralipid)** rescue for lipophilic agents (verapamil/propranolol) in peri-arrest!',
    incorrectOptionExplanations: {
      '1': 'Atropine blocks vagal muscarinic tone only and rarely restores rate or contractility in massive direct verapamil toxicity.',
      '2': 'Metoprolol would be instantly fatal in verapamil shock; hyperglycaemia in CCB poisoning is direct proof of pancreatic β-cell blockade screaming for HIET!',
      '3': 'Flumazenil reverses benzodiazepines and naloxone reverses opioids — neither touches L-type Ca2+ channels.',
      '4': 'Furosemide and nitroprusside at BP 68/38 cause instant cardiac arrest.',
    },
    pathophysiology:
      'Verapamil blocks both cardiac L-type Ca2+ channels (negative inotropy/chronotropy/AV block) and pancreatic β-cell Ca2+ channels (blocking insulin release), depriving stressed cardiomyocytes of glucose uptake; high-dose insulin restores PI3K-mediated glucose utilization and calcium cycling.',
    clinicalReasoning:
      'Massive SR verapamil overdose + BP 68/38 + HR 36 + LVEF 22% + glucose 19.4 mmol/L (non-diabetic!) -> Start HIGH-DOSE INSULIN EUGLYCAEMIC THERAPY (HIET: 1 U/kg bolus -> 0.5–10 U/kg/h + dextrose/K+ checks) + IV calcium + pressors + early VA-ECMO standby!',
    clinicalManagementImplications:
      'Note the key clinical discriminator between **severe CCB overdose** vs **severe beta-blocker overdose**: CCB overdose classically causes **HYPERGLYCAEMIA** (pancreatic Ca2+ blockade), whereas beta-blocker overdose classically causes **HYPOGLYCAEMIA** (blocked hepatic glycogenolysis — treat BB shock with IV **glucagon** + **HIET** + pressors/VA-ECMO)!',
    examinationPearl:
      'CCB vs Beta-Blocker Overdose Shock: CCB -> HYPERGLYCAEMIA (pancreatic Ca2+ block) -> IV Calcium + HIGH-DOSE INSULIN (HIET: 1 U/kg -> 0.5–10 U/kg/h + dextrose!) + Pressors + Early VA-ECMO! Beta-Blocker -> HYPOGLYCAEMIA -> IV Glucagon + HIET + Pressors + Early VA-ECMO!',
    commonExaminationTrap:
      'Using DKA-scale low insulin doses (0.1 U/kg/h) instead of High-Dose Insulin Euglycaemic Therapy (1 U/kg bolus -> 1–10 U/kg/h), or failing to recognize hyperglycaemia as a hallmark of severe CCB poisoning.',
    guidelineIds: [
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0896',
    batchId: 'phase-7a-batch-18',
    title: 'Digoxin toxicity — visual xanthopsia, classic arrhythmias (PAT with block, bidirectional VT, regularized AF), hypokalaemia/amiodarone/verapamil interactions, and DigiFab indications',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Digoxin pharmacokinetics, drug interactions, and Fab antidote therapy',
    learningObjective: 'Recognize digoxin toxicity triggered by AKI, hypokalaemia, or P-gp inhibitors (amiodarone, verapamil, clarithromycin — cut digoxin dose by 50% when starting amiodarone/verapamil!), identify pathognomonic ECG manifestations (paroxysmal atrial tachycardia with 2:1 AV block, regularized junctional rhythm in AF, bidirectional VT), and administer Digoxin-Specific Antibody Fragments (DigiFab) immediately for life-threatening arrhythmias, K+ >5.0–5.5 mmol/L, or haemodynamic instability!',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 75,
    patientDemographics: '79-year-old woman with permanent AF taking digoxin 250 µg daily who was started on amiodarone 2 weeks ago without reducing her digoxin dose, presenting with nausea, yellow-green visual halos, BP 82/50 mmHg, serum K+ 5.9 mmol/L, serum digoxin 4.4 ng/mL, and ECG showing regular wide-complex bidirectional ventricular tachycardia.',
    medicalHistory: 'Baseline eGFR 42 mL/min/1.73 m²; amiodarone started 14 days ago (P-gp inhibition doubled digoxin levels!).',
    clinicalExamination: 'BP 82/50 mmHg, HR 148 bpm alternating QRS polarity, confused, nauseated.',
    clinicalVignette:
      'A 79-year-old woman with CKD and permanent AF on digoxin 250 µg daily was started on oral amiodarone 2 weeks ago without reducing her digoxin dose. She presents with nausea, yellow-green visual halos, hypotension (BP 82/50 mmHg), serum potassium **5.9 mmol/L** (acute Na+/K+-ATPase poisoning!), serum digoxin **4.4 ng/mL**, and an ECG demonstrating **bidirectional ventricular tachycardia**. What is the SINGLE MOST CRITICAL definitive life-saving antidote — and why is hyperkalaemia (K+ 5.9 mmol/L) an ominous marker in digoxin toxicity?',
    investigations: [
      { label: 'ECG & Toxicology', value: 'Bidirectional VT, BP 82/50 mmHg, serum digoxin 4.4 ng/mL, serum K+ 5.9 mmol/L (post-amiodarone P-gp interaction)', abnormal: true },
    ],
    options: [
      'Perform urgent haemodialysis immediately because digoxin has a tiny volume of distribution and dialyzes out within 30 minutes',
      'Administer intravenous calcium chloride 3 g bolus immediately as first-line antidote for bidirectional VT in digoxin toxicity',
      'Perform repeated high-energy 360 J DC cardioversions before giving any pharmacological antidote',
      'Administer **DIGOXIN-SPECIFIC ANTIBODY FRAGMENTS (DigiFab / Digibind)** IMMEDIATELY (definitive life-saving antidote for digoxin-induced ventricular arrhythmias, haemodynamic instability, severe bradyarrhythmia, or K+ >5.0–5.5 mmol/L!) — recognizing that **hyperkalaemia (>5.0–5.5 mmol/L)** directly reflects catastrophic systemic Na+/K+-ATPase pump poisoning and predicts high mortality without DigiFab (and remember: ALWAYS halve digoxin dose when initiating amiodarone, verapamil, dronedarone, or clarithromycin!)',
      'Administer IV potassium chloride 40 mmol/h because digoxin toxicity always requires potassium loading regardless of serum K+',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      '**Digoxin toxicity** inhibits the membrane **Na+/K+-ATPase pump**, raising intracellular Na+ -> inhibiting Na+/Ca2+ exchange -> causing intracellular **Ca2+ overload** (delayed afterdepolarizations -> **PAT with 2:1 block**, **bidirectional VT**, accelerated junctional rhythm "regularizing" AF!) AND blocking cellular K+ uptake -> **HYPERKALAEMIA (K+ >5.0–5.5 mmol/L)** in acute/severe toxicity (a direct marker of lethal Na+/K+-ATPase poisoning!).\n**Mandatory Indications for DIGOXIN-SPECIFIC ANTIBODY FRAGMENTS (DigiFab)**:\n1. Life-threatening ventricular arrhythmias (VT/VF/bidirectional VT) or symptomatic severe bradycardia/high-grade AV block.\n2. **Hyperkalaemia >5.0–5.5 mmol/L** in acute/severe digoxin toxicity.\n3. Haemodynamic instability / end-organ hypoperfusion or massive ingestion (>10 mg adult / serum level >10–15 ng/mL).\n**Three Classic Exam Traps**:\n- **Dialysis FAILS**: Digoxin has a massive volume of distribution (~5–7 L/kg bound to skeletal muscle) -> **NOT dialyzable!**\n- **P-gp Drug Interactions**: Starting **amiodarone, verapamil, dronedarone, quinidine, or clarithromycin** DOUBLES digoxin levels -> **REDUCE digoxin dose by 50% upfront!**\n- **Avoid routine DC cardioversion** (except pulseless VF/VT) & **caution with IV calcium** ("stone heart" concern / DigiFab lowers K+ directly by reactivating Na+/K+-ATPase!).',
    incorrectOptionExplanations: {
      '0': 'Digoxin has an enormous volume of distribution (~5–7 L/kg, extensively tissue-bound) — haemodialysis removes <5% and is COMPLETELY INEFFECTIVE!',
      '1': 'In digoxin toxicity, DigiFab (NOT IV calcium!) is the definitive antidote for BOTH bidirectional VT and hyperkalaemia (and bolus IV calcium has historically been avoided in digoxin toxicity due to risk of worsening intracellular Ca2+ overload / arrhythmias!).',
      '2': 'DC cardioversion in digoxin toxicity frequently precipitates refractory ventricular fibrillation or asystole — administer DigiFab immediately (and lidocaine/phenytoin/Mg2+ as adjuncts if needed)!',
      '4': 'While HYPOkalaemia predisposes to digoxin toxicity (competes at the K+ binding site) and should be corrected if K+ <4.0, this patient already has **HYPERkalaemia (K+ 5.9 mmol/L)** — giving IV KCl would cause instant cardiac arrest!',
    },
    pathophysiology:
      'Amiodarone inhibits renal and intestinal P-glycoprotein efflux transporters, doubling serum digoxin; poisoned Na+/K+-ATPase causes extracellular hyperkalaemia and intracellular Ca2+-driven delayed afterdepolarizations (bidirectional VT).',
    clinicalReasoning:
      'Digoxin + newly started amiodarone (no 50% dose cut!) + xanthopsia + K+ 5.9 + bidirectional VT + BP 82/50 -> Life-threatening Digoxin Toxicity -> IMMEDIATE DigiFab! (NOT dialyzable; K+ >5.0–5.5 is a direct DigiFab indication!)',
    clinicalManagementImplications:
      'Remember **post-DigiFab lab trap**: Standard serum digoxin immunoassays measure BOTH free AND Fab-bound inactive digoxin -> measured serum digoxin will skyrocket artificially after DigiFab (monitor clinical rhythm/ECG & serum K+, NOT total serum digoxin!).',
    examinationPearl:
      'Digoxin Toxicity Essentials: Classic ECGs = Bidirectional VT, PAT with 2:1 block, Regularized AF (junctional)! Antidote = DigiFab (indicated for VA, severe brady/AVB, shock, OR K+ >5.0–5.5 mmol/L)! NOT dialyzable (huge Vd)! ALWAYS cut digoxin dose by 50% when starting Amiodarone, Verapamil, Dronedarone, or Clarithromycin!',
    commonExaminationTrap:
      'Ordering haemodialysis (digoxin is NOT dialyzable!), forgetting to halve digoxin when starting amiodarone, or giving KCl when serum K+ is already 5.9 mmol/L.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0897',
    batchId: 'phase-7a-batch-18',
    title: 'Fick cardiac output calculation [CO = VO2 / (13.4 × Hb × (SaO2 − MvO2))] and thermodilution pitfalls in severe tricuspid regurgitation and intracardiac shunts',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Cardiac output measurement — Fick vs thermodilution pitfalls',
    learningObjective: 'Calculate Fick cardiac output accurately [CO = VO2 / (1.34 × Hb [g/dL] × 10 × (SaO2 − MvO2))], and recognize when THERMODILUTION fails and Fick MUST be preferred: (1) Severe tricuspid regurgitation (cold injectate regurgitates/recirculates -> typically UNDERESTIMATES forward CO and falsely inflates PVR!) and (2) Intracardiac shunts (early recirculation invalidates the thermodilution curve)!',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man with severe tricuspid regurgitation undergoing right heart catheterisation: measured oxygen consumption (VO2) = 240 mL/min, haemoglobin = 15.0 g/dL, systemic arterial saturation (SaO2) = 0.96 (96%), pulmonary artery mixed venous saturation (MvO2) = 0.66 (66%).',
    medicalHistory: 'Thermodilution cardiac output read 2.4 L/min (markedly lower than Fick due to severe tricuspid regurgitation!).',
    clinicalExamination: 'BP 118/72 mmHg, HR 72 bpm, giant c-v waves in JVP, warm extremities.',
    clinicalVignette:
      'A 62-year-old man with severe tricuspid regurgitation undergoes right heart catheterisation. Measured oxygen consumption (VO2) is **240 mL/min**, haemoglobin is **15.0 g/dL**, systemic arterial oxygen saturation (SaO2) is **96% (0.96)**, and mixed venous PA saturation (MvO2) is **66% (0.66)**. (Use oxygen-carrying capacity 1.34 mL O2/g Hb -> 13.4 mL O2/L per g/dL Hb; disregard dissolved O2.) What is his calculated **Fick cardiac output**, and why is Fick preferred over thermodilution in severe tricuspid regurgitation?',
    investigations: [
      { label: 'Fick Inputs', value: 'VO2 = 240 mL/min, Hb = 15.0 g/dL, SaO2 = 96%, MvO2 = 66% (severe TR present)', abnormal: true },
    ],
    options: [
      'Fick CO = 2.0 L/min — thermodilution is strictly superior to Fick in severe tricuspid regurgitation and VSD shunts',
      'Fick CO = 8.0 L/min — severe tricuspid regurgitation has zero effect on thermodilution injectate curves',
      'Fick CO = 1.2 L/min — thermodilution always overestimates cardiac output by 300% in severe tricuspid regurgitation',
      'Fick CO = 6.5 L/min — arterial-venous O2 difference is calculated by adding SaO2 + MvO2',
      'Fick CO = **4.0 L/min** [CaO2 − CvO2 = 13.4 × 15.0 × (0.96 − 0.66) = 201 × 0.30 ≈ 60.3 mL O2/L; CO = 240 / 60.3 ≈ 3.98 ≈ **4.0 L/min**!] — and Fick is strongly preferred in **severe tricuspid regurgitation** (and intracardiac shunts) because cold saline recirculates back and forth across the incompetent tricuspid valve, widening/prolonging the temperature-time area under the curve and **inaccurately UNDERESTIMATING** forward cardiac output (which falsely inflates calculated PVR!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Step-by-Step **Fick Cardiac Output Calculation**:\n1. **O2 Carrying Capacity of Blood** = 1.34 mL O2/g Hb × 15.0 g/dL × 10 dL/L = **201 mL O2/L** (note: 1.36 is also commonly used, giving 204 mL/L -> CO = 3.92 ≈ 4.0 L/min!).\n2. **Arteriovenous O2 Difference (CaO2 − CvO2)** = 201 × (0.96 − 0.66) = 201 × 0.30 = **60.3 mL O2/L**.\n3. **Fick CO** = VO2 / (CaO2 − CvO2) = 240 mL/min / 60.3 mL/L = **3.98 ≈ 4.0 L/min**!\n**Thermodilution vs Fick Pitfalls (Board Essentials)**:\n- **Thermodilution fails in**: (1) **SEVERE TRICUSPID REGURGITATION** (cold saline sloshes across the regurgitant valve, prolonging the washout curve -> **UNDERESTIMATES CO** and falsely overestimates PVR!), (2) **Intracardiac shunts** (early recirculation distorts the curve!), and (3) **Very low cardiac output states** (<2.5 L/min, thermal loss through catheter/cardiac walls -> **OVERESTIMATES CO**!).\n- **Indirect (Assumed) Fick pitfall**: Estimating VO2 (e.g., 125 mL/min/m²) instead of directly measuring VO2 can err by up to 20–25% in obesity, elderly, or critical illness — use **DIRECT Fick** (measured VO2) when precision is critical!',
    incorrectOptionExplanations: {
      '0': 'Arithmetic error (240 / 60.3 = 4.0 L/min, not 2.0 L/min), and thermodilution is notoriously inaccurate in severe TR and intracardiac shunts.',
      '1': '240 / 60.3 = 4.0 L/min (not 8.0 L/min), and severe TR severely distorts thermodilution curves via indicator regurgitation.',
      '2': 'Arithmetic error; severe TR typically UNDERESTIMATES thermodilution CO (flattening/prolonging the washout curve, inflating AUC in the Stewart-Hamilton denominator!).',
      '3': 'Arteriovenous O2 difference SUBTRACTS mixed venous from arterial saturation (SaO2 − MvO2 = 0.30), never adds them!',
    },
    pathophysiology:
      'Stewart-Hamilton thermodilution computes CO inversely proportional to the area under the temperature-time curve; backward regurgitation across severe TR delays and spreads thermal washout, enlarging the denominator and underestimating true forward flow.',
    clinicalReasoning:
      'CaO2 − CvO2 = 13.4 × 15 × (0.96 − 0.66) = 60.3 mL/L -> CO = 240 / 60.3 ≈ 4.0 L/min! Severe TR invalidates thermodilution (underestimates CO, inflates PVR) -> Use Fick!',
    clinicalManagementImplications:
      'Notice the 2022 ESC/ERS PH Guideline nuance: In patients WITHOUT severe TR or intracardiac shunts, **thermodilution** is actually preferred over *indirect (assumed-VO2)* Fick (because assumed VO2 errors are large!), whereas in **severe TR or shunts**, **direct Fick** (or CMR phase-contrast) is the gold standard!',
    examinationPearl:
      'Fick CO = VO2 / [13.4 × Hb (g/dL) × (SaO2 − MvO2)]! Thermodilution fails in: (1) Severe TR (usually UNDERESTIMATES CO -> falsely HIGH PVR!), (2) Intracardiac shunts (recirculation!), (3) Very low CO <2.5 L/min (thermal warming loss -> OVERESTIMATES CO)! Remember: Direct Fick > Thermodilution in severe TR/shunts!',
    commonExaminationTrap:
      'Forgetting the factor of 10 converting dL to L (1.34 × 10 = 13.4) or relying on thermodilution CO in severe tricuspid regurgitation/ASD.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0898',
    batchId: 'phase-7a-batch-18',
    title: 'Right atrial / JVP waveform abnormalities — cannon a-waves (AV dissociation), giant v-waves (severe TR), blunted y-descent (tamponade), and prominent y-descent / Kussmaul (constriction)',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Right atrial pressure waveform interpretation',
    learningObjective: 'Correlate every pathological right atrial pressure waveform abnormality with its exact mechanism: (1) Irregular cannon a-waves = AV dissociation (complete AV block, VT); (2) Giant systolic c-v wave ("ventricularization" of RA) = Severe tricuspid regurgitation; (3) Absent a-wave = Atrial fibrillation; (4) Preserved x-descent + BLUNTED/ABSENT y-descent = Cardiac tamponade; (5) Steep x AND steep y ("M"/"W" pattern) + Kussmaul sign = Constrictive pericarditis!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 75,
    patientDemographics: '64-year-old man admitted to CCU after pacemaker lead trauma with progressive hypotension, elevated mean RA pressure (18 mmHg), and an RA tracing showing a tall giant monophasic systolic wave fused from the c-wave through the v-wave (peak 32 mmHg) completely obliterating the x-descent, followed by a steep rapid y-descent.',
    medicalHistory: 'Sinus rhythm; mean RA pressure 18 mmHg; systolic RA wave coincides precisely with the RV systolic pressure tracing.',
    clinicalExamination: 'BP 108/68 mmHg, HR 82 bpm, pulsatile enlarged liver, prominent systolic neck pulsation oscillating earlobes (Lancisi sign).',
    clinicalVignette:
      'A 64-year-old man in the CCU develops hypotension, a pulsatile liver, and marked systolic neck pulsations moving his earlobes. Right atrial pressure catheterisation demonstrates a markedly elevated mean RA pressure (18 mmHg) with a **broad, giant systolic c-v wave reaching 32 mmHg that completely obliterates the x-descent** (making the RA tracing look like a right ventricular pressure curve — "ventricularization" of the RA!), followed by a steep y-descent. Which diagnosis explains this exact RA waveform?',
    investigations: [
      { label: 'Right Atrial Waveform', value: 'Mean RAP 18 mmHg, giant broad systolic c-v wave to 32 mmHg obliterating the x-descent ("RA ventricularization"), steep y-descent', abnormal: true },
    ],
    options: [
      'Acute severe cardiac tamponade',
      'Pure tricuspid valve stenosis with intact tricuspid leaflet coaptation',
      'Complete heart block with normal tricuspid valve function',
      'Severe TRICUSPID REGURGITATION (causing systolic backflow from the RV into the RA that merges the c and v waves into a giant monophasic c-v wave — "ventricularization" of the RA tracing, obliterating the normal systolic x-descent and producing a pulsatile liver and steep diastolic y-descent!)',
      'Pure constrictive pericarditis with preserved steep x-descent and steep y-descent',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Mastering the **Right Atrial Pressure Waveform** unlocks dozens of haemodynamic board questions:\n- **Severe TRICUSPID REGURGITATION (THIS PATIENT!)**: Unrestrained systolic regurgitation from the RV straight into the RA **OBLITERATES the normal systolic x-descent** and fuses the c-wave and v-wave into a **giant broad systolic c-v wave** ("ventricularization" of the RA!), followed by a steep y-descent (rapid diastolic emptying of the overfilled RA) + systolic hepatic pulsation (**Lancisi sign**)!\n- **Cardiac Tamponade**: **Preserved x-descent** + **BLUNTED/ABSENT y-descent** (high intrapericardial pressure halts passive early diastolic ventricular filling once the tricuspid valve opens!).\n- **Constrictive Pericarditis**: **Steep x-descent AND steep y-descent** (**"M" or "W" waveform** — rapid early diastolic emptying suddenly halted by the rigid pericardium!) + **Kussmaul sign** (inspiratory rise in RAP).\n- **Tricuspid Stenosis / Pulmonary Hypertension / RVH**: **Prominent tall a-wave** (vigorous atrial contraction against stiff/stenotic RV; plus **blunted/slow y-descent** in TS!).\n- **Complete AV Block / VT (AV dissociation)**: **Irregular CANNON a-waves** (RA contracts against a CLOSED tricuspid valve during ventricular systole!).\n- **Atrial Fibrillation**: **ABSENT a-wave**!',
    incorrectOptionExplanations: {
      '0': 'Cardiac tamponade preserves the systolic x-descent and BLUNTS/ABOLISHES the diastolic y-descent — the exact opposite of this waveform (obliterated x-descent + giant c-v wave + steep y-descent)!',
      '1': 'Tricuspid stenosis causes a giant presystolic **a-wave** and a **slow, blunted y-descent** (impeded diastolic emptying), NOT a giant systolic c-v wave with steep y-descent!',
      '2': 'Complete AV block produces intermittent tall sharp **cannon a-waves** (irregular timing when P wave hits systole), NOT a uniform beat-to-beat systolic c-v wave obliterating every x-descent with a pulsatile liver.',
      '4': 'Constrictive pericarditis preserves a sharp **x-descent** alongside a steep **y-descent** ("M"/"W" waveform).',
    },
    pathophysiology:
      'Loss of tricuspid coaptation equalizes RA and RV pressures during ventricular systole, transmitting RV systolic pressure directly into the RA, venae cavae, and hepatic veins.',
    clinicalReasoning:
      'Pulsatile liver + earlobe bobbing + giant broad systolic c-v wave obliterating x-descent ("RA ventricularization") + steep y-descent -> Severe Tricuspid Regurgitation!',
    clinicalManagementImplications:
      'Remember the exact left-sided analogue: **Severe acute/chronic Mitral Regurgitation** produces a **giant PAWP v-wave** (often >2× mean PAWP, peaking right after the T wave — though remember giant PAWP v-waves also occur in VSR or a very stiff non-compliant LA without severe MR!).',
    examinationPearl:
      'RA Waveform Master Table: Giant c-v wave + NO x-descent + steep y = Severe TR | Preserved x + ABSENT y = Tamponade | Steep x + Steep y ("M"/"W") + Kussmaul = Constriction | Giant a-wave + slow y = Tricuspid Stenosis | Irregular Cannon a-waves = Complete AV block / VT | Absent a-wave = AF!',
    commonExaminationTrap:
      'Confusing cardiac tamponade (preserved x, blunted y) with severe TR (absent x, giant c-v wave, steep y) or tricuspid stenosis (giant a-wave, slow y).',
    guidelineIds: [
      { id: 'ase-2025-right-heart-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0899',
    batchId: 'phase-7a-batch-18',
    title: 'LV pressure-volume (P-V) loop physiology — end-systolic elastance (Ees) vs arterial elastance (Ea), acute vs chronic MR/AR, and Impella unloading shift',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Left ventricular pressure-volume (P-V) loop mechanics and MCS unloading',
    learningObjective: 'Interpret left ventricular pressure-volume (P-V) loop mechanics: End-Systolic Pressure-Volume Relationship (ESPVR) slope = Ees (load-independent contractility!), End-Diastolic PVR (EDPVR) = diastolic stiffness, loop area = Stroke Work, Potential Energy + Stroke Work = PVA (proportional to myocardial O2 consumption!), recognize loss of isovolumic contraction in acute severe MR (and loss of isovolumic relaxation in severe AR!), and identify the leftward-downward triangular shift caused by transvalvular LV unloading (Impella) versus rightward-upward afterload shift from un-vented VA-ECMO!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '61-year-old man in anterior STEMI cardiogenic shock whose LV haemodynamics are monitored before and immediately after initiating peripheral veno-arterial ECMO (VA-ECMO) WITHOUT an LV venting device.',
    medicalHistory: 'LVEF 18%; peripheral femoral VA-ECMO flow increased to 4.5 L/min delivering retrograde oxygenated blood up the descending aorta against the closed aortic valve.',
    clinicalExamination: 'BP 96/74 mmHg (narrowed pulse pressure 22 mmHg), rising PAWP from 18 to 31 mmHg, new pulmonary oedema on CXR.',
    clinicalVignette:
      'A 61-year-old man in severe anterior STEMI cardiogenic shock (LVEF 18%) is placed on peripheral femoral veno-arterial ECMO (VA-ECMO) at 4.5 L/min WITHOUT an LV vent. Immediately afterward, his arterial pulse pressure narrows sharply, PAWP climbs from 18 to 31 mmHg, and pulmonary oedema worsens. How does **un-vented peripheral VA-ECMO** alter the **LV Pressure-Volume (P-V) loop** — and how does adding a transvalvular **Impella ("ECMELLA / ECPELLA")** correct it?',
    investigations: [
      { label: 'Post-VA-ECMO Haemodynamics', value: 'Retrograde femoral VA-ECMO 4.5 L/min -> PAWP jumped 18 -> 31 mmHg, narrowed pulse pressure, acute pulmonary oedema', abnormal: true },
    ],
    options: [
      'Un-vented peripheral VA-ECMO drives retrograde aortic flow that INCREASES LV AFTERLOAD (raising arterial elastance Ea!), shifting the LV P-V loop **UPWARD AND RIGHTWARD** (increasing LVEDV, LVEDP/PAWP, wall stress, and myocardial O2 consumption [PVA] while narrowing stroke volume — risking aortic valve closure, LV stasis/thrombosis, and flash pulmonary oedema!), whereas adding a transvalvular **Impella ("ECPELLA")** actively decompresses the LV, shifting the P-V loop **DOWNWARD AND LEFTWARD** into a smaller triangular loop (slashing LVEDP/PAWP, wall tension, and myocardial O2 consumption!)',
      'Un-vented peripheral VA-ECMO shifts the LV P-V loop sharply downward and leftward, immediately abolishing LVEDP and myocardial oxygen demand',
      'Peripheral VA-ECMO directly increases intrinsic LV end-systolic elastance (Ees / contractility) by 200%',
      'Adding an Impella shifts the LV P-V loop further rightward and increases LVEDP above 40 mmHg',
      'Loss of pulse pressure on VA-ECMO proves normal complete recovery of native left ventricular ejection',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Understanding **P-V Loop Mechanics of Mechanical Circulatory Support** is a premier modern cardiology board topic (ISHLT 2023 MCS & SCAI Shock):\n- **UN-VENTED PERIPHERAL VA-ECMO**: Pumps blood retrogradely up the femoral artery/aorta directly against the aortic valve -> **MARKEDLY INCREASES LV AFTERLOAD (Ea)**! In a severely weakened heart (low Ees, LVEF 18%), the LV cannot eject against this high afterload -> the **P-V loop shifts UPWARD AND RIGHTWARD** (soaring LVEDV, soaring LVEDP/PAWP -> **flash pulmonary oedema**, narrowing stroke volume/pulse pressure, soaring Pressure-Volume Area [myocardial O2 demand], and risking **closed aortic valve -> stagnant LV/aortic root thrombus!**).\n- **TRANSVALVULAR LV UNLOADING (Impella / "ECPELLA" or IABP / atrial septostomy)**: Continuously pumps blood from the LV directly into the ascending aorta across the aortic valve (eliminating true isovolumic phases!) -> shifts the **P-V loop DOWNWARD AND LEFTWARD** (into a small triangular loop!), slashing LVEDV, LVEDP/PAWP, wall stress, and myocardial O2 consumption while resolving pulmonary oedema and preventing LV thrombus!',
    incorrectOptionExplanations: {
      '1': 'Downward-and-leftward unloading is the effect of **Impella**, NOT un-vented retrograde peripheral VA-ECMO (which shifts the P-V loop UPWARD AND RIGHTWARD)!',
      '2': 'VA-ECMO supports systemic perfusion but does NOT directly raise intrinsic myocardial contractility (Ees) — indeed high afterload distends and strains the failing LV!',
      '3': 'Impella actively unloads/shrinks the LV (leftward-downward P-V shift, dropping LVEDP), never increasing LVEDP!',
      '4': 'Flat/narrow pulse pressure (<10–15 mmHg) on VA-ECMO warns that the aortic valve is barely or NOT opening at all — an urgent red flag for LV distension, pulmonary oedema, and fatal LV/aortic root thrombosis!',
    },
    pathophysiology:
      'Retrograde peripheral VA-ECMO elevates mean aortic pressure and Ea; because failing myocardium has a flat ESPVR (low Ees), rising afterload severely reduces stroke volume and forces blood to back up into the LV, LA, and pulmonary capillaries.',
    clinicalReasoning:
      'Un-vented peripheral VA-ECMO + rising PAWP (18 -> 31) + narrowing pulse pressure + pulmonary oedema -> Retrograde ↑afterload shifts LV P-V loop UP & RIGHT -> Vent LV with Impella ("ECPELLA") -> Shifts P-V loop DOWN & LEFT (triangular unloading loop)!',
    clinicalManagementImplications:
      'Also remember two classic valvular P-V loop shapes: **Acute Severe MR** = loss of true isovolumic CONTRACTION (blood leaks into LA immediately as systole starts!) | **Acute Severe AR** = loss of true isovolumic RELAXATION (blood pours back into LV immediately as diastole starts!)!',
    examinationPearl:
      'MCS P-V Loop Contrast: Un-vented Peripheral VA-ECMO = ↑Afterload -> P-V loop shifts UP & RIGHT (↑LVEDP/PAWP, pulmonary oedema, risk of closed AV/LV thrombus!) | Impella / ECPELLA Venting = Direct LV unloading -> P-V loop shifts DOWN & LEFT (triangular, ↓LVEDP, ↓MVO2)! Classic Valvular P-V Loops: Acute MR loses isovolumic CONTRACTION; Acute AR loses isovolumic RELAXATION!',
    commonExaminationTrap:
      'Thinking VA-ECMO unloads the left ventricle (it actually LOADS/distends the LV via retrograde afterload unless vented!).',
    guidelineIds: [
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0900',
    batchId: 'phase-7a-batch-18',
    title: 'LVEDP vs PAWP discrepancy — atrial fibrillation, severe aortic regurgitation (premature mitral valve closure), and mitral stenosis (PAWP >> LVEDP)',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Left ventricular end-diastolic pressure vs pulmonary arterial wedge pressure',
    learningObjective: 'Distinguish exact clinical states where PAWP and LVEDP diverge markedly: (1) PAWP >> LVEDP in mitral stenosis, pulmonary veno-occlusive disease (PVOD), cor triatriatum, LA myxoma, or massive MR v-waves; (2) LVEDP >> PAWP in ACUTE SEVERE AORTIC REGURGITATION (rapid LV filling spikes LVEDP to 40+ mmHg and slams the mitral valve shut prematurely in mid-diastole, shielding the LA/PAWP!), OR severe stiff-LV tachycardia/marked a-wave!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '52-year-old man with acute native aortic valve endocarditis causing acute severe aortic regurgitation undergoing emergency catheterisation: LV end-diastolic pressure (LVEDP) is 44 mmHg while mean pulmonary arterial wedge pressure (PAWP) is only 22 mmHg (LVEDP exceeds PAWP by 22 mmHg!), and M-mode echo shows premature mitral valve closure before the QRS complex.',
    medicalHistory: 'Tachycardic at 118 bpm, BP 92/48 mmHg (narrowing pulse pressure as LV diastolic pressure approaches aortic diastolic pressure — diastasis equalization!).',
    clinicalExamination: 'BP 92/48 mmHg, HR 118 bpm, soft short early diastolic murmur, S1 nearly absent (premature mitral closure!).',
    clinicalVignette:
      'A 52-year-old man with acute native aortic valve endocarditis causing acute severe aortic regurgitation undergoes urgent haemodynamic assessment before emergency surgery. Simultaneous tracings show an **LV end-diastolic pressure (LVEDP) of 44 mmHg**, an **aortic diastolic pressure of 48 mmHg** (near-equalization in late diastole!), and a **mean PAWP of 22 mmHg** (LVEDP exceeds PAWP by 22 mmHg!). Bedside M-mode echo confirms **premature mitral valve closure** occurring well before the QRS complex (and auscultation reveals an almost absent S1!). What physiological mechanism explains **LVEDP >> PAWP** here, and what is the clinical urgency?',
    investigations: [
      { label: 'Acute Severe AR Haemodynamics', value: 'LVEDP 44 mmHg >> Mean PAWP 22 mmHg; Ao diastolic 48 mmHg (~equalization!); M-mode premature mitral valve closure', abnormal: true },
    ],
    options: [
      'Concomitant severe rheumatic mitral stenosis causing LVEDP to exceed PAWP',
      'Pulmonary veno-occlusive disease (PVOD) raising LVEDP above PAWP',
      'Transducer zeroing error only — LVEDP can never physiologically exceed mean PAWP',
      'Chronic well-compensated mild aortic regurgitation permitting safe deferral of surgery for 6 months',
      'Massive regurgitant backflow into a normal-sized, non-compliant left ventricle spikes LVEDP precipitously above LA pressure in mid-diastole, **SLAMMING THE MITRAL VALVE SHUT PREMATURELY** before atrial systole/QRS (abolishing S1 and briefly shielding the LA/PAWP so **LVEDP >> PAWP**!) — a classic **pre-terminal surgical emergency sign** (indicating imminent cardiogenic shock and myocardial ischaemia as Ao diastolic − LVEDP coronary perfusion gradient collapses to just 4 mmHg -> EMERGENCY SURGICAL AVR IMMEDIATELY, NEVER insert an IABP!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Understanding when **PAWP ≠ LVEDP** is pure postgraduate haemodynamic mastery:\n- **LVEDP >> PAWP (THIS PATIENT — ACUTE SEVERE AR!)**: When massive acute aortic regurgitation floods an un-dilated, stiff normal-sized LV, LV diastolic pressure skyrockets (here **44 mmHg!**) above LA pressure mid-diastole -> **PREMATURE MITRAL VALVE CLOSURE** (visible on M-mode BEFORE the QRS; causes a **soft/absent S1** and diastolic mitral regurgitation!) -> isolates the LA briefly so **LVEDP >> PAWP (44 vs 22 mmHg)**! Simultaneously, LV diastolic pressure nearly equals aortic diastolic pressure (**44 vs 48 mmHg** -> collapsing coronary perfusion pressure to 4 mmHg and causing **short/soft AR murmur** & subendocardial ischaemia!) -> **PRE-TERMINAL SURGICAL EMERGENCY -> IMMEDIATE AVR** (and remember: **IABP & beta-blockers are CONTRAINDICATED** in acute severe AR!).\n- **PAWP >> LVEDP (Opposite Discrepancy!)**: **Mitral stenosis**, **LA myxoma**, **cor triatriatum**, **pulmonary vein stenosis / PVOD**, **prosthetic mitral obstruction**, or **high PEEP** (West Zone 1–2 compression)!',
    incorrectOptionExplanations: {
      '0': 'Mitral stenosis causes the EXACT OPPOSITE discrepancy: **PAWP >> LVEDP** (elevated LA/wedge pressure behind the obstructed mitral valve with a low/normal LVEDP)!',
      '1': 'PVOD obstructs pulmonary venules, elevating **PAWP** (or PA pressure) above LVEDP — NEVER LVEDP >> PAWP!',
      '2': 'LVEDP genuinely exceeds mean PAWP in acute severe AR (premature MV closure) AND in very stiff ventricles with a giant LA a-wave (where peak LVEDP exceeds *mean* PAWP, though matching peak a-wave)!',
      '3': 'Premature mitral valve closure with LVEDP 44 mmHg vs AoDP 48 mmHg is a classic **pre-terminal emergency** in acute severe AR requiring immediate surgery (not mild chronic AR)!',
    },
    pathophysiology:
      'An acutely regurgitant aortic jet fills an un-remodelled stiff LV along the steep portion of its EDPVR curve, driving LV diastolic pressure past LA pressure mid-diastole (closing the mitral valve early) and up to aortic diastolic pressure (abolishing coronary perfusion).',
    clinicalReasoning:
      'Acute IE AR + LVEDP 44 >> PAWP 22 + AoDP 48 (4 mmHg coronary perfusion gradient!) + premature MV closure + soft S1 -> Classic pre-terminal acute severe AR -> EMERGENCY Surgical AVR (NO IABP, NO beta-blockers)!',
    clinicalManagementImplications:
      'Contrast **Acute vs Chronic Severe AR physical exam**: Chronic AR = wide pulse pressure, loud long diastolic murmur, bounding pulses | **Acute Severe AR** = **NARROW/normal pulse pressure**, **SHORT/SOFT diastolic murmur** (rapid Ao-LV diastolic equalization!), **soft/absent S1** (premature MV closure!), and tachycardia/shock!',
    examinationPearl:
      'PAWP vs LVEDP Discrepancy: PAWP >> LVEDP = Mitral Stenosis, LA Myxoma, Cor Triatriatum, PVOD, High PEEP | LVEDP >> PAWP = ACUTE SEVERE AR (Premature Mitral Valve Closure -> soft S1, short AR murmur, AoDP ≈ LVEDP -> Pre-terminal EMERGENCY Surgery; NO IABP & NO beta-blockers)!',
    commonExaminationTrap:
      'Assuming PAWP always exceeds LVEDP, or being fooled by a short/soft murmur and narrow pulse pressure into underestimating lethal acute severe AR.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),
];
