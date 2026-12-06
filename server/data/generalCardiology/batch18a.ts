/**
 * Phase 7A General Cardiology Question Bank — Batch 18A (GC-0851 to GC-0863)
 * Categories: Acute coronary syndromes (3), Chronic coronary syndromes (2),
 * Heart failure (2), Cardiomyopathies (3), Arrhythmias (3).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_18A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0851',
    batchId: 'phase-7a-batch-18',
    title: 'Post-STEMI left ventricular thrombus — cardiac MRI sensitivity, vitamin K antagonist vs DOAC anticoagulation, and 3–6 month reassessment',
    category: 'Acute coronary syndromes',
    subcategory: 'Left ventricular thrombus after anterior STEMI',
    learningObjective: 'Diagnose apical LV thrombus following anterior STEMI (CMR with early/late gadolinium enhancement is the gold-standard detection modality; contrast TTE improves sensitivity over non-contrast TTE), initiate therapeutic oral anticoagulation for 3–6 months (Class IIa — VKA or DOAC per 2023 ESC ACS & 2025 ACC/AHA ACS Guidelines) alongside carefully de-escalated antiplatelet therapy to limit bleeding, and confirm resolution on repeat imaging before discontinuation.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '61-year-old man on Day 4 after late-presenting anterior STEMI (primary PCI to proximal LAD with 1 DES; LVEF 32% with apical akinesia) whose contrast TTE and cardiac MRI reveal a 16 mm mobile mural thrombus in the LV apex.',
    medicalHistory: 'Currently on aspirin 75 mg, ticagrelor 90 mg BD, atorvastatin 80 mg, ramipril, bisoprolol, and empagliflozin; sinus rhythm; no bleeding history.',
    clinicalExamination: 'BP 118/72 mmHg, HR 68 bpm, normal neurological examination, clear lungs.',
    clinicalVignette:
      'A 61-year-old man is on Day 4 after proximal LAD drug-eluting stent implantation for a late-presenting anterior STEMI (LVEF 32%, apical akinesia). Contrast echocardiography and cardiac MRI confirm a 16 mm protruding mural thrombus in the left ventricular apex. He is in sinus rhythm and currently on aspirin plus ticagrelor. Under the 2023 ESC ACS and 2025 ACC/AHA ACS Guidelines, what is the MOST appropriate antithrombotic management?',
    investigations: [
      { label: 'Contrast Echo & CMR', value: 'Anterior STEMI (LVEF 32%, apical akinesia) with 16 mm protruding apical LV thrombus', abnormal: true },
    ],
    options: [
      'Continue aspirin plus ticagrelor alone because potent DAPT reliably dissolves LV mural thrombi',
      'Administer urgent systemic alteplase 100 mg IV to lyse the apical LV thrombus immediately',
      'Discontinue ALL antiplatelet drugs permanently on Day 4 post-LAD DES and give warfarin alone',
      'Perform immediate open surgical LV thrombectomy for every uncomplicated apical post-MI thrombus',
      'Initiate therapeutic oral anticoagulation (VKA targeting INR 2.0–3.0 OR a DOAC — both reasonable in 2023 ESC ACS [Class IIa] & 2025 ACC/AHA ACS!) for 3–6 months with repeat imaging (contrast echo/CMR) to confirm thrombus resolution, switching P2Y12 inhibitor from ticagrelor to CLOPIDOGREL (avoiding triple therapy with potent ticagrelor/prasugrel!), limiting aspirin duration (short 1–4 weeks), and adding a PPI!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Apical LV thrombus complicates ~5–10% of anterior STEMIs (especially late-presenting proximal LAD occlusions with LVEF <35–40% — Virchow triad: apical stasis + endocardial injury + hypercoagulability). Cardiac MRI (long-TI LGE) has the highest sensitivity, and contrast TTE doubles sensitivity over unenhanced TTE!\nManagement (2023 ESC ACS & 2025 ACC/AHA ACS Guidelines):\n1. **Therapeutic Oral Anticoagulation for 3–6 months (Class IIa)**: Either VKA (INR 2.0–3.0) OR a DOAC (apixaban/rivaroxaban — increasingly supported by meta-analyses and 2023 ESC / 2025 ACC-AHA guidelines as reasonable alternatives!).\n2. **Antiplatelet Safety Adjustment**: NEVER combine full-dose OAC + aspirin + ticagrelor/prasugrel (Class III severe bleeding!). Switch ticagrelor to **CLOPIDOGREL** (short aspirin × 1–4 weeks -> dual OAC + clopidogrel) + mandatory **PPI gastroprotection**!\n3. **Repeat imaging at 3–6 months** before stopping anticoagulation (continue if thrombus persists or severe persistent apical aneurysm/stasis remains!).',
    incorrectOptionExplanations: {
      '0': 'Antiplatelet therapy alone (even aspirin + ticagrelor) fails to resolve fibrin-rich stasis LV thrombi and carries ~10–15% systemic stroke/embolism risk!',
      '1': 'Systemic thrombolysis fragments mural thrombus, risking catastrophic ischaemic/haemorrhagic stroke and myocardial rupture.',
      '2': 'Stopping ALL antiplatelets on Day 4 after a proximal LAD DES causes lethal acute stent thrombosis!',
      '3': 'Surgical thrombectomy is reserved only for failed anticoagulation with recurrent embolism or concomitant cardiac surgery.',
    },
    pathophysiology:
      'Anterior apical akinesis produces stagnant recirculating blood over acutely necrotic subendocardium, activating the coagulation cascade to form fibrin-rich mural thrombus requiring anticoagulation rather than antiplatelets alone.',
    clinicalReasoning:
      'Day 4 anterior STEMI + LAD DES + 16 mm apical LV thrombus -> Therapeutic OAC (VKA or DOAC × 3–6 mo + repeat imaging) + switch ticagrelor -> clopidogrel (brief aspirin + PPI; NEVER OAC + ticagrelor/prasugrel)!',
    clinicalManagementImplications:
      'When cardiac MRI is performed using a **long inversion time (TI ~600 ms)** LGE sequence, avascular LV thrombus remains jet-black against bright infarcted subendocardium — the gold-standard diagnostic signature!',
    examinationPearl:
      'Post-Anterior STEMI LV Thrombus: Best test = CMR (long-TI 600 ms LGE) or Contrast TTE! Treatment = Therapeutic OAC (VKA or DOAC — 2023 ESC / 2025 ACC-AHA Class IIa) for 3–6 months + repeat imaging! Switch ticagrelor/prasugrel -> CLOPIDOGREL + short aspirin + PPI (NEVER triple therapy with ticagrelor/prasugrel)!',
    commonExaminationTrap:
      'Continuing ticagrelor + aspirin + warfarin triple therapy (massive bleeding risk!) or relying on DAPT alone without anticoagulation.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0852',
    batchId: 'phase-7a-batch-18',
    title: 'Post-MI acute pericarditis (early epistenocardiac vs late Dressler) — high-dose aspirin preference and avoiding non-aspirin NSAIDs/steroids',
    category: 'Acute coronary syndromes',
    subcategory: 'Early post-myocardial infarction pericarditis',
    learningObjective: 'Manage early post-MI pericarditis (occurring Days 1–4 after large transmural STEMI) with high-dose aspirin (e.g., 500–1,000 mg every 8 hours with PPI) plus colchicine (Class IIa/I), while strictly avoiding non-aspirin NSAIDs (ibuprofen, indomethacin, ketorolac) and corticosteroids that impair infarct scar healing and risk LV aneurysm/free-wall rupture.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '58-year-old man on Day 3 after a late-presenting anterior STEMI who develops sharp pleuritic positional chest pain relieved by leaning forward, a triphasic friction rub, and diffuse concave PR-segment depression without new regional ST-segment re-elevation.',
    medicalHistory: 'Successful PCI to proximal LAD 48 hours ago; serial troponin trending smoothly downward; bedside echo shows tiny 4 mm pericardial effusion without tamponade.',
    clinicalExamination: 'BP 122/74 mmHg, HR 82 bpm, scratchy pericardial rub at left lower sternal border.',
    clinicalVignette:
      'A 58-year-old man on Day 3 after a large anterior STEMI (proximal LAD DES) develops sharp pleuritic chest pain worse on lying flat and relieved by leaning forward, accompanied by a loud pericardial friction rub. ECG shows diffuse PR depression without new focal ST re-elevation, troponin is trending smoothly down, and bedside TTE shows a trace 4 mm pericardial effusion without tamponade. Which anti-inflammatory therapy is MOST appropriate — and which agents are STRICTLY CONTRAINDICATED in early post-MI pericarditis?',
    investigations: [
      { label: 'ECG & Echo (Day 3 Post-STEMI)', value: 'Diffuse PR depression, falling troponin, pericardial rub, trace 4 mm effusion (no tamponade)', abnormal: true },
    ],
    options: [
      'Treat with high-dose ASPIRIN (e.g., 500–750 mg every 8 hours with PPI gastroprotection, tapering over 1–2 weeks; plus colchicine if persistent) — and STRICTLY AVOID non-aspirin NSAIDs (ibuprofen, indomethacin, naproxen, COX-2 inhibitors — Class III HARM!) and systemic corticosteroids because they thin the healing infarct scar and increase free-wall rupture, reinfarction, and mortality!',
      'Treat with oral indomethacin 50 mg three times daily plus oral prednisolone 40 mg daily for 4 weeks',
      'Treat with IV ketorolac 30 mg every 6 hours as first-line post-MI pericarditis analgesia',
      'Perform emergency repeat coronary angiography and stop all aspirin immediately',
      'Administer immediate IV unfractionated heparin infusion to prevent pericardial constriction',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Early post-MI (epistenocardiac) pericarditis occurs 1–4 days after large transmural myocardial infarction from localized epicardial inflammation over necrotic myocardium.\n- **Drug of Choice**: **High-dose ASPIRIN** (500–750/1,000 mg every 8 hours with PPI) tapered once pain/CRP resolve (plus colchicine if recurrent/persistent), while continuing P2Y12 inhibitor for the fresh LAD stent (note: when combining high-dose aspirin with ticagrelor, keep maintenance aspirin ≤100 mg if possible or temporarily use acetaminophen/opioids/colchicine, as aspirin >100 mg attenuates ticagrelor efficacy in PLATO!).\n- **STRICTLY CONTRAINDICATED (CLASS III HARM)**: **Non-aspirin NSAIDs** (ibuprofen, indomethacin, diclofenac, naproxen, celecoxib/ketorolac — also note ibuprofen competitively blocks aspirin COX-1 binding!) AND **corticosteroids** -> BOTH impair collagen deposition/scar healing in acutely infarcted myocardium, causing infarct expansion, LV aneurysm, **fatal LV free-wall rupture**, and excess mortality!',
    incorrectOptionExplanations: {
      '1': 'BOTH indomethacin (non-aspirin NSAID) and prednisolone (corticosteroid) impair acute infarct scar healing and carry Class III HARM in early post-MI pericarditis!',
      '2': 'IV ketorolac is a potent non-aspirin NSAID — strictly Class III contraindicated post-MI (risk of free-wall rupture, AKI, and GI bleed on DAPT).',
      '3': 'Falling troponin, classic pleuritic rub, and diffuse PR depression without focal ST re-elevation diagnose post-MI pericarditis (not stent thrombosis); stopping aspirin on Day 3 post-LAD DES would cause lethal stent thrombosis!',
      '4': 'Full-dose anticoagulation in post-MI pericarditis risks haemorrhagic pericardial effusion and cardiac tamponade — avoid unless separately mandated!',
    },
    pathophysiology:
      'Transmural myocardial necrosis triggers focal fibrinous epicardial inflammation; COX-2 inhibition by non-aspirin NSAIDs and fibroblast suppression by corticosteroids weaken infarct scar tensile strength during the vulnerable Days 3–7 remodelling phase.',
    clinicalReasoning:
      'Day 3 post-anterior STEMI + positional pleuritic pain + rub + PR depression + falling troponin -> Early post-MI pericarditis -> High-dose ASPIRIN (or acetaminophen/colchicine; watch ticagrelor >100 mg interaction!) and STRICTLY AVOID non-aspirin NSAIDs & steroids (Class III HARM — rupture risk)!',
    clinicalManagementImplications:
      'Remember the two distinct post-MI pericarditis syndromes: **Early epistenocardiac** (Days 1–4; direct necrotic epicardial irritation) vs **Late Dressler syndrome** (Weeks 2–8; immune-mediated fever, pleuropericardial effusions, high CRP) — both avoid non-aspirin NSAIDs early post-MI!',
    examinationPearl:
      'Early Post-MI Pericarditis (Days 1–4): Prefer ASPIRIN (plus colchicine if persistent) + PPI! STRICTLY AVOID non-aspirin NSAIDs (ibuprofen, indomethacin, ketorolac) & corticosteroids (Class III HARM -> impaired infarct scar healing & LV free-wall rupture)! Also avoid unnecessary anticoagulation (haemopericardium)!',
    commonExaminationTrap:
      'Prescribing standard idiopathic-pericarditis ibuprofen/indomethacin or prednisolone on Day 3 after acute STEMI.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0853',
    batchId: 'phase-7a-batch-18',
    title: 'High-sensitivity troponin 0 h / 1 h ESC algorithm (rule-out / observe / rule-in) and Type 2 MI vs acute non-ischaemic myocardial injury',
    category: 'Acute coronary syndromes',
    subcategory: '4th Universal Definition of MI and ESC 0 h / 1 h hs-cTn algorithm',
    learningObjective: 'Distinguish Type 1 MI (atherothrombotic plaque rupture/erosion), Type 2 MI (supply-demand oxygen mismatch WITH clinical evidence of acute myocardial ischaemia), and Acute Non-Ischaemic Myocardial Injury (dynamic rise/fall >99th percentile WITHOUT ischaemic symptoms, ECG changes, or new wall-motion abnormality), and apply the 2023 ESC ACS Class I 0 h / 1 h hs-cTn algorithm.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '74-year-old woman admitted with acute gram-negative urosepsis (BP 88/54 mmHg, HR 128 bpm, Hb 118 g/L), NO chest pain, NO new ECG ischaemic changes, NO new regional wall-motion abnormality on echo, and dynamic hs-cTnT rising from 28 -> 94 -> 142 ng/L.',
    medicalHistory: 'Mild hypertension; no prior CAD; bedside echo shows normal global hyperdynamic LV (LVEF 68%) with ZERO regional wall-motion abnormalities.',
    clinicalExamination: 'Temp 39.1°C, BP 88/54 mmHg, HR 128 bpm, rigors, flank tenderness, NO chest pain.',
    clinicalVignette:
      'A 74-year-old woman is admitted with Escherichia coli urosepsis (temp 39.1°C, BP 88/54 mmHg, HR 128 bpm). She has NO chest pain or ischaemic equivalents, serial 12-lead ECGs show sinus tachycardia WITHOUT ST-T changes or pathological Q waves, and bedside echocardiography shows a hyperdynamic left ventricle (LVEF 68%) with NO regional wall-motion abnormalities. High-sensitivity troponin T rises dynamically from 28 -> 94 -> 142 ng/L (99th percentile URL 14 ng/L). Under the Fourth Universal Definition of Myocardial Infarction and 2023 ESC ACS Guidelines, how is this presentation classified?',
    investigations: [
      { label: 'Troponin & Clinical Criteria', value: 'Dynamic hs-cTnT 28 -> 94 -> 142 ng/L (>99th URL), BUT ZERO chest pain, ZERO ECG ischaemia, ZERO new echo RWMA', abnormal: true },
    ],
    options: [
      'Type 1 NSTEMI — load immediately with prasugrel 60 mg, IV UFH, and perform emergency coronary angiography within 2 hours',
      'Type 2 Myocardial Infarction — because ANY rise and fall of troponin during sepsis automatically defines Type 2 MI even without ischaemia',
      'Chronic myocardial injury — because troponin rose acutely from 28 to 142 ng/L over 6 hours',
      'Acute Non-Ischaemic Myocardial Injury (NOT myocardial infarction!) — because diagnosing ANY myocardial infarction (Type 1 OR Type 2!) strictly requires troponin >99th percentile with dynamic rise/fall PLUS at least ONE clinical feature of acute myocardial ischaemia (symptoms, new ischaemic ECG changes/Q waves, new imaging RWMA/viability loss, or intracoronary thrombus); manage the underlying sepsis/haemodynamics without empirical ACS antithrombotics!',
      'Type 4a Myocardial Infarction secondary to sepsis',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under the **Fourth Universal Definition of Myocardial Infarction** (endorsed by 2023 ESC ACS & 2025 ACC/AHA ACS Guidelines), diagnosing **ANY Myocardial Infarction (Type 1 OR Type 2)** requires BOTH:\n1. **Acute myocardial injury**: cTn >99th percentile URL WITH an acute rise and/or fall (>20% change), **AND**\n2. **Clinical evidence of ACUTE MYOCARDIAL ISCHAEMIA** (≥1 of: ischaemic symptoms, new ischaemic ECG changes, new pathological Q waves, new loss of viable myocardium/new RWMA on imaging, or intracoronary thrombus on angio/autopsy!).\nWhen dynamic troponin elevation (>20% rise/fall) occurs **WITHOUT ANY clinical, ECG, or imaging evidence of myocardial ischaemia** (as in urosepsis with normal ECG, no pain, and hyperdynamic LVEF 68% with zero RWMA!), the exact diagnosis is **ACUTE NON-ISCHAEMIC MYOCARDIAL INJURY** (NOT Type 2 MI and NOT Type 1 MI!) -> Treat the underlying cause (antibiotics, fluids/vasopressors for sepsis) and **DO NOT** administer empiric DAPT/anticoagulation or rush to emergency angiography!',
    incorrectOptionExplanations: {
      '0': 'Loading prasugrel + UFH in sepsis-induced acute myocardial injury without ACS causes unnecessary major bleeding and zero benefit.',
      '1': 'Classic board trap! Even **Type 2 MI** (oxygen supply-demand mismatch, e.g., severe tachyarrhythmia/anaemia/hypotension) STILL strictly requires ≥1 objective clinical/ECG/imaging sign of acute ischaemia — without ischaemia, it is Acute Myocardial Injury!',
      '2': 'Chronic myocardial injury exhibits STABLE (≤20% variation) persistently elevated troponin (e.g., CKD, chronic HF), whereas a jump from 28 -> 94 -> 142 ng/L (>20% rise) is ACUTE myocardial injury!',
      '4': 'Type 4a MI is strictly PCI-related periprocedural MI (cTn >5× 99th URL + ischaemia/angiographic complication).',
    },
    pathophysiology:
      'Sepsis-induced cytokines, endotoxins, catecholamine surge, and microvascular dysfunction trigger direct cardiomyocyte membrane permeability and non-ischaemic troponin release without epicardial plaque rupture or focal ischaemic necrosis.',
    clinicalReasoning:
      'Urosepsis + dynamic hs-cTnT rise (28 -> 94 -> 142) + ZERO pain + ZERO ECG ischaemia + ZERO RWMA -> Fails ischaemia requirement for Type 1 & Type 2 MI -> Acute Non-Ischaemic Myocardial Injury! Treat sepsis, avoid empirical ACS DAPT/heparin!',
    clinicalManagementImplications:
      'Note that although acute non-ischaemic myocardial injury is NOT an ACS, it still carries high short- and long-term all-cause mortality (identifying high-risk septic/critically ill patients who merit close ICU haemodynamic care and outpatient CV risk evaluation after recovery).',
    examinationPearl:
      '4th Universal Definition Rule: Dynamic cTn rise/fall + NO ischaemia (no pain, no ECG changes, no RWMA) = ACUTE MYOCARDIAL INJURY (NOT Type 2 MI!) | Dynamic cTn + Ischaemia + Supply/Demand mismatch = Type 2 MI | Dynamic cTn + Ischaemia + Plaque rupture/thrombus = Type 1 MI | Stable elevated cTn (≤20% change) = CHRONIC Myocardial Injury!',
    commonExaminationTrap:
      'Labeling dynamic troponin elevation in sepsis with no pain, no ECG changes, and no RWMA as "Type 2 MI" instead of Acute Non-Ischaemic Myocardial Injury.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0854',
    batchId: 'phase-7a-batch-18',
    title: 'Colchicine 0.5 mg daily for secondary atherosclerotic prevention in CCS (LoDoCo2 / COLCOT) — 2024 ESC CCS Class IIa, Level A upgrade and CYP3A4/P-gp safety',
    category: 'Chronic coronary syndromes',
    subcategory: 'Anti-inflammatory secondary prevention in chronic coronary syndromes',
    learningObjective: 'Apply the 2024 ESC CCS Guidelines Class IIa, Level A recommendation for low-dose colchicine (0.5 mg daily — LoDoCo2 & COLCOT) to reduce MI, stroke, and ischaemia-driven revascularisation in atherosclerotic CCS patients, while screening for contraindications (severe CKD eGFR <30 mL/min/1.73 m², severe hepatic impairment, or strong CYP3A4/P-gp inhibitors such as clarithromycin/ciclosporin).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '64-year-old man with chronic coronary syndrome (prior multivessel PCI 2 years ago) already at LDL-C 1.2 mmol/L on rosuvastatin 40 mg + ezetimibe 10 mg, BP 122/74 mmHg, HbA1c 5.6%, eGFR 78 mL/min/1.73 m², who takes no CYP3A4 inhibitors.',
    medicalHistory: 'Ex-smoker, normal CBC and LFTs; hs-CRP remains mildly elevated at 3.8 mg/L.',
    clinicalExamination: 'BP 122/74 mmHg, HR 62 bpm, stable.',
    clinicalVignette:
      'A 64-year-old man with established chronic coronary syndrome (prior multivessel PCI 2 years ago) has achieved optimal lipid (LDL-C 1.2 mmol/L on rosuvastatin + ezetimibe), blood pressure (122/74 mmHg), and lifestyle control, yet his hs-CRP remains elevated at 3.8 mg/L. His eGFR is 78 mL/min/1.73 m² and he takes no strong CYP3A4 or P-gp inhibitors. Based on LoDoCo2 and the 2024 ESC Chronic Coronary Syndromes Guidelines, which targeted anti-inflammatory therapy carries a CLASS IIa, LEVEL A recommendation to further reduce MI, ischaemic stroke, and need for revascularisation?',
    investigations: [
      { label: 'Residual Inflammatory Risk', value: 'LDL-C 1.2 mmol/L (at target), BP 122/74, hs-CRP 3.8 mg/L, eGFR 78 mL/min/1.73 m²', abnormal: true },
    ],
    options: [
      'Low-dose oral methotrexate 15 mg weekly (proven effective in CIRT)',
      'Oral prednisolone 10 mg daily lifelong',
      'Oral celecoxib 200 mg twice daily to suppress vascular COX-2 inflammation',
      'High-dose colchicine 1.5 mg three times daily regardless of renal function',
      'Low-dose COLCHICINE 0.5 mg once daily (Class IIa, Level A in 2024 ESC CCS Guidelines — proven in LoDoCo2 [31% MACE RRR] and COLCOT [23% MACE RRR] to reduce MI, stroke, and urgent revascularisation; avoiding use in severe CKD eGFR <30 mL/min/1.73 m² or concomitant strong CYP3A4/P-gp inhibitors such as clarithromycin, ketoconazole, or ciclosporin!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Residual vascular inflammation drives recurrent atherothrombosis even when LDL-C is <1.4 mmol/L!\n- **Low-dose COLCHICINE 0.5 mg once daily** was upgraded to **CLASS IIa, LEVEL A** in the **2024 ESC Chronic Coronary Syndromes Guidelines** (and Class IIb in 2023 AHA/ACC CCD) based on **LoDoCo2** (5,522 CCS patients -> **31% reduction** in CV death, MI, ischaemic stroke, or ischaemia-driven revascularisation!) and **COLCOT** (post-MI -> **23% MACE reduction**!).\n- **Mechanism**: Inhibits microtubule polymerization and NLRP3 inflammasome assembly inside neutrophils/macrophages, lowering IL-1β/IL-6/hs-CRP.\n- **Critical Safety Exclusions**: Avoid in **severe CKD (eGFR <30 mL/min/1.73 m²)**, severe hepatic disease, blood dyscrasias, or concomitant **strong CYP3A4/P-gp inhibitors** (clarithromycin, erythromycin, ritonavir, ketoconazole, ciclosporin -> fatal colchicine neuromyopathy/pancytopenia!).\n- Contrast with **CIRT** (low-dose methotrexate): completely NEUTRAL for MACE (did NOT lower IL-1β/IL-6/CRP)!',
    incorrectOptionExplanations: {
      '0': 'The CIRT randomized trial proved low-dose methotrexate had ZERO effect on MACE or IL-1β/CRP in CAD.',
      '1': 'Chronic systemic corticosteroids increase hypertension, diabetes, dyslipidaemia, and cardiovascular events.',
      '2': 'COX-2 inhibitors (celecoxib/NSAIDs) increase atherothrombotic MACE and heart failure in CAD.',
      '3': 'The cardioprotective dose is LOW-DOSE 0.5 mg ONCE daily (not 1.5 mg TDS, which causes severe GI toxicity/myelosuppression!), and colchicine MUST be avoided in eGFR <30 mL/min/1.73 m²!',
    },
    pathophysiology:
      'Cholesterol crystals inside atherosclerotic plaques activate the macrophage NLRP3 inflammasome; low-dose colchicine disrupts microtubule-mediated inflammasome assembly, attenuating plaque rupture and thrombosis.',
    clinicalReasoning:
      'Established CCS + LDL 1.2 + hs-CRP 3.8 + eGFR 78 + no CYP3A4 inhibitors -> 2024 ESC CCS Class IIa, Level A -> Low-dose Colchicine 0.5 mg OD (LoDoCo2 / COLCOT)!',
    clinicalManagementImplications:
      'Note that CLEAR-SYNERGY (OASIS 9, 2024) was neutral when colchicine was started acutely after primary PCI for STEMI, underscoring why its strongest evidence base remains stable CCS (LoDoCo2 — 2024 ESC CCS Class IIa, Level A)!',
    examinationPearl:
      'Anti-Inflammatory Secondary Prevention in CCS: Low-dose COLCHICINE 0.5 mg OD = 2024 ESC CCS Class IIa, Level A (LoDoCo2 -31% MACE; COLCOT -23% MACE)! Avoid if eGFR <30 or strong CYP3A4/P-gp inhibitors (clarithromycin/ciclosporin)! Methotrexate (CIRT) = NEUTRAL!',
    commonExaminationTrap:
      'Choosing methotrexate (failed in CIRT) or forgetting severe CKD (eGFR <30) and strong CYP3A4/P-gp inhibitors (clarithromycin) as dangerous colchicine contraindications.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class IIb', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-lodoco2'],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0855',
    batchId: 'phase-7a-batch-18',
    title: 'STICH / STICHES vs REVIVED-BCIS2 — CABG vs PCI in ischaemic cardiomyopathy (LVEF ≤35%) with multivessel CAD',
    category: 'Chronic coronary syndromes',
    subcategory: 'Revascularisation in ischaemic cardiomyopathy (HFrEF LVEF ≤35%)',
    learningObjective: 'Compare STICHES (CABG + OMT vs OMT alone in LVEF ≤35% multivessel CAD -> significant 10-year all-cause mortality reduction, Class I CABG!) against REVIVED-BCIS2 (PCI + OMT vs OMT alone in LVEF ≤35% viable multivessel CAD -> ZERO reduction in death/HF hospitalization and ZERO LVEF improvement at 3.4 years -> GDMT first, surgical CABG preferred if surgically eligible!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '63-year-old man with ischaemic cardiomyopathy (LVEF 28%, NYHA class II, NO limiting angina) and severe three-vessel CAD (proximal LAD, LCx, RCA; normal left main; diffuse viability on CMR) who is a good surgical candidate on optimal quadruple HFrEF GDMT.',
    medicalHistory: 'Type 2 diabetes, eGFR 68 mL/min/1.73 m², EuroSCORE II 2.1%, STS mortality risk 1.4%.',
    clinicalExamination: 'BP 114/68 mmHg, HR 62 bpm, euvolaemic, no angina.',
    clinicalVignette:
      'A 63-year-old man with type 2 diabetes and ischaemic HFrEF (LVEF 28%, NYHA class II, NO angina) on optimal quadruple GDMT is found to have severe three-vessel coronary artery disease (proximal LAD, LCx, RCA; left main spared) with extensive viable myocardium on cardiac MRI. He is a low-to-moderate risk surgical candidate (STS 1.4%). Comparing the STICH/STICHES and REVIVED-BCIS2 trials under the 2024 ESC CCS Guidelines, what is the MOST evidence-based revascularisation recommendation?',
    investigations: [
      { label: 'Anatomy & Function', value: 'Ischaemic HFrEF (LVEF 28%, NO angina, diabetes), severe 3-vessel CAD, good surgical candidate (STS 1.4%)', abnormal: true },
    ],
    options: [
      'Perform multivessel PCI immediately because REVIVED-BCIS2 proved PCI cuts mortality in half and improves LVEF by 15% in ischaemic HFrEF',
      'Perform routine viability-guided PCI rather than CABG because STICHES showed CABG increased 10-year mortality',
      'Recommend surgical CABG (plus continued quadruple GDMT — Class I, Level B in 2024 ESC CCS Guidelines based on STICHES 10-year survival benefit in LVEF ≤35% multivessel CAD, reinforced by diabetes!), whereas routine multivessel PCI failed to reduce all-cause death, HF hospitalization, or improve LVEF over OMT alone in REVIVED-BCIS2!',
      'Withhold quadruple GDMT indefinitely until after surgical revascularisation is completed',
      'Perform isolated surgical mitral valve replacement without coronary revascularisation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Two landmark trials define revascularisation in **Ischaemic HFrEF (LVEF ≤35%) with Multivessel CAD**:\n1. **STICH / STICHES (CABG + OMT vs OMT alone, n=1,212)**: Although 5-year all-cause death was borderline (p=0.12), **10-year follow-up (STICHES)** proved a highly significant **16% relative (7.2% absolute) reduction in ALL-CAUSE MORTALITY** (58.9% vs 66.1%, NNT 14!) and 21% reduction in CV death! Therefore, **CABG + OMT carries a CLASS I, LEVEL B** recommendation in surgically eligible patients with LVEF ≤35% and multivessel CAD (even stronger here with diabetes — FREEDOM!).\n2. **REVIVED-BCIS2 (Multivessel PCI + OMT vs OMT alone in LVEF ≤35% with proven viability, n=700)**: **COMPLETELY NEUTRAL!** Over 3.4 years, PCI produced **ZERO reduction in all-cause death or HF hospitalization** (37.2% vs 38.0%, HR 0.99) and **ZERO improvement in LVEF** over modern quadruple GDMT alone! (Hence in 2024 ESC CCS Guidelines, PCI in HFrEF LVEF ≤35% is only Class IIb as an alternative when CABG is NOT feasible/high surgical risk, or for refractory angina / acute coronary syndromes!)',
    incorrectOptionExplanations: {
      '0': 'Exact opposite! REVIVED-BCIS2 showed ZERO benefit of multivessel PCI over OMT for death, HF hospitalization, OR LVEF recovery in ischaemic HFrEF!',
      '1': 'STICHES proved CABG SIGNIFICANTLY REDUCED 10-year all-cause mortality (58.9% vs 66.1%, NNT 14) despite early 30-day surgical hazard.',
      '3': 'Quadruple HFrEF GDMT is mandatory BEFORE, DURING (as tolerated), and AFTER revascularisation.',
      '4': 'There is no severe mitral regurgitation here; the primary Class I survival intervention is CABG + GDMT.',
    },
    pathophysiology:
      'CABG bypasses long proximal atherosclerotic segments (especially LIMA-to-LAD), conferring durable protection against future fatal proximal plaque ruptures across the entire vessel — whereas focal PCI treats only stenotic spots without protecting non-obstructive vulnerable plaques.',
    clinicalReasoning:
      'Ischaemic HFrEF LVEF 28% + 3VD + diabetes + low surgical risk (STS 1.4%) -> STICHES (CABG reduces 10-yr mortality, Class I!) vs REVIVED-BCIS2 (PCI completely neutral over GDMT!) -> Recommend CABG + GDMT!',
    clinicalManagementImplications:
      'Note also from BOTH STICH viability substudy AND REVIVED-BCIS2: myocardial viability testing did NOT reliably predict survival benefit from revascularisation (though scar burden predicts overall prognosis and LVEF recovery!).',
    examinationPearl:
      'Ischaemic HFrEF (LVEF ≤35%) + Multivessel CAD: Surgically eligible -> CABG + GDMT = Class I, Level B (STICHES 10-yr all-cause mortality ↓7.2%, NNT 14)! Multivessel PCI = NEUTRAL in REVIVED-BCIS2 (0% death/HF/LVEF gain over GDMT -> Class IIb ONLY if inoperable/refractory angina)!',
    commonExaminationTrap:
      'Assuming viability-guided multivessel PCI achieves the same mortality benefit as CABG in ischaemic HFrEF (disproved by REVIVED-BCIS2!).',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angio', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0856',
    batchId: 'phase-7a-batch-18',
    title: 'Acute decompensated heart failure diuretic strategy — ADVOR (acetazolamide), CLOROTIC (thiazide), urine spot sodium >50–70 mEq/L, and NOT stopping GDMT for mild eGFR dip',
    category: 'Heart failure',
    subcategory: 'Acute decompensated heart failure decongestion and diuretic resistance',
    learningObjective: 'Assess early loop diuretic response in acute decompensated heart failure using 2-hour spot urine sodium (<50–70 mmol/L) or 6-hour urine output (<100–150 mL/h), double IV loop diuretic dose or add sequential nephron blockade (IV acetazolamide [ADVOR] or oral thiazide/metolazone [CLOROTIC]), and avoid prematurely withdrawing HFrEF GDMT for mild asymptomatic creatinine/eGFR dips during decongestion.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '71-year-old man admitted with acute decompensated HFrEF (LVEF 29%, +8 kg fluid overload, JVP +10 cm, bibasal crackles) who received IV furosemide 80 mg (double his home oral dose) 2 hours ago, producing only 110 mL of urine over 2 hours with a 2-hour spot urine sodium of 34 mmol/L.',
    medicalHistory: 'Home furosemide 40 mg BD, sacubitril/valsartan, bisoprolol, spironolactone, dapagliflozin; BP 124/74 mmHg, baseline creatinine 128 µmol/L (now 138 µmol/L), K+ 4.1 mmol/L.',
    clinicalExamination: 'BP 124/74 mmHg, HR 78 bpm, warm extremities, persistent JVP +10 cm, marked bilateral leg oedema.',
    clinicalVignette:
      'A 71-year-old man is admitted with warm-and-wet acute decompensated HFrEF (LVEF 29%, +8 kg fluid overload, BP 124/74 mmHg). Two hours after receiving IV furosemide 80 mg, his urine output is only 110 mL (55 mL/h) and a 2-hour spot urine sodium is 34 mmol/L (poor natriuretic response <50–70 mmol/L). His serum creatinine has edged from 128 to 138 µmol/L with normal potassium (4.1 mmol/L). Under ESC Heart Failure Guidelines (incorporating ADVOR and CLOROTIC), what is the MOST appropriate immediate adjustment?',
    investigations: [
      { label: 'Early Diuretic Response (2 h)', value: 'Urine output 55 mL/h (<100–150 mL/h), 2-h spot urine Na+ 34 mmol/L (<50–70 mmol/L -> Diuretic resistance!)', abnormal: true },
      { label: 'Haemodynamics & Renal', value: 'BP 124/74 (warm & wet), Cr 128 -> 138 µmol/L (mild haemoconcentration), K+ 4.1 mmol/L', abnormal: false },
    ],
    options: [
      'Stop all diuretics and stop sacubitril/valsartan, dapagliflozin, and spironolactone immediately because creatinine rose by 10 µmol/L',
      'Escalate decongestion promptly: double the IV loop diuretic dose (e.g., to IV furosemide 160 mg) AND/OR add sequential nephron blockade (e.g., IV acetazolamide 500 mg daily [ADVOR] or thiazide/metolazone [CLOROTIC]) to achieve brisk natriuresis (spot urine Na+ >50–70 mmol/L, urine output >100–150 mL/h), while CONTINUING stable chronic HFrEF GDMT (do NOT halt GDMT for a tiny benign creatinine uptick during decongestion!)',
      'Initiate intravenous dopamine infusion at 2 µg/kg/min to improve renal blood flow and diuresis (ROSE-AHF)',
      'Perform immediate continuous venovenous ultrafiltration (CARRESS-HF) as first-line therapy before optimizing combination diuretics',
      'Switch from IV furosemide to oral furosemide 40 mg once daily to avoid nephrotoxicity',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Residual congestion at hospital discharge is the #1 driver of early heart failure readmission and mortality! Under ESC Heart Failure Guidelines (2021 / 2023 Update & HFA Position Statement):\n1. **Early Objective Diuretic Check**: Measure **2-hour spot urine sodium** (target **>50–70 mmol/L**) and **6-hour hourly urine output** (target **>100–150 mL/h**). Here urine Na+ is **34 mmol/L** and urine output is **55 mL/h** -> **INADEQUATE DIURETIC RESPONSE!**\n2. **Rapid Escalation**: Promptly **double the IV loop diuretic dose** (up to ceiling dose) AND add **sequential nephron blockade**:\n   - **IV Acetazolamide 500 mg OD × 3 days** (proximal tubule — **ADVOR trial** proved 46% higher successful decongestion at 3 days without worsening hypokalaemia/renal injury!), OR\n   - **Thiazide / thiazide-like diuretic** (hydrochlorothiazide — **CLOROTIC trial**, or metolazone — distal tubule; watch carefully for hypokalaemia & hyponatraemia!).\n3. **Preserve HFrEF GDMT**: A small rise in creatinine (128 -> 138 µmol/L) during vigorous decongestion in a warm-and-wet patient (BP 124/74) reflects benign haemoconcentration / renal venous decompression ("pseudo-worsening renal function") — **DO NOT prematurely stop ARNI, SGLT2i, beta-blocker, or MRA!**',
    incorrectOptionExplanations: {
      '0': 'Stopping diuretics and GDMT for a trivial 10 µmol/L creatinine rise leaves the patient severely congested (+8 kg) and worsens survival dramatically!',
      '2': 'ROSE-AHF proved low-dose "renal-dose" dopamine (2 µg/kg/min) provides ZERO improvement in urine output, decongestion, or renal function (and causes arrhythmias!).',
      '3': 'CARRESS-HF proved ultrafiltration was INFERIOR to stepped pharmacologic diuretic therapy (higher creatinine rise and more adverse events) — reserve ultrafiltration only for truly refractory diuretic failure!',
      '4': 'Gut wall oedema in ADHF impairs oral furosemide bioavailability unpredictably; IV escalation + combination nephron blockade is required.',
    },
    pathophysiology:
      'Chronic loop diuretic exposure induces compensatory proximal and distal tubular sodium hyper-reabsorption ("braking phenomenon"); blocking proximal (acetazolamide/SGLT2i) or distal (thiazide) sodium channels restores massive natriuresis.',
    clinicalReasoning:
      'Warm-and-wet ADHF + 2-h spot urine Na+ 34 (<50–70) + UOP 55 mL/h (<100–150) -> Diuretic resistance -> Double IV loop diuretic + sequential nephron blockade (ADVOR acetazolamide / CLOROTIC thiazide) + CONTINUE HFrEF GDMT!',
    clinicalManagementImplications:
      'Also remember **STRONG-HF** (2023 ESC HF Update **Class I, Level B**!): High-intensity rapid initiation and up-titration of quadruple GDMT **before discharge and within the first 6 weeks post-ADHF** reduced 180-day death or HF readmission by **34%**!',
    examinationPearl:
      'ADHF Diuretic Algorithm (ESC): Check 2-h spot urine Na+ (target >50–70 mmol/L) & UOP (>100–150 mL/h)! Inadequate -> Double IV loop diuretic + sequential blockade (IV acetazolamide [ADVOR] or thiazide [CLOROTIC])! Do NOT stop GDMT for mild creatinine rise! Low-dose dopamine (ROSE-AHF) & upfront ultrafiltration (CARRESS-HF) FAILED!',
    commonExaminationTrap:
      'Stopping loop diuretics and GDMT for a tiny 10 µmol/L creatinine bump during decongestion, or ordering "renal-dose" dopamine.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0857',
    batchId: 'phase-7a-batch-18',
    title: 'Advanced heart failure (INTERMACS profiles 1–7, "I NEED HELP" referral acronym) and durable LVAD / heart transplant candidacy',
    category: 'Heart failure',
    subcategory: 'Advanced heart failure recognition and durable MCS/transplant timing',
    learningObjective: 'Recognize early advanced heart failure red flags using the "I NEED HELP" mnemonic (Inotropes, NYHA IIIB–IV / high BNP, End-organ dysfunction, EF ≤35%, Defibrillator shocks, Hospitalizations >1/yr, Edema refractory to escalating diuretics, Low BP <90 mmHg, Prognostic medication intolerance -> prompt referral to an Advanced HF specialist centre BEFORE irreversible multiorgan failure or INTERMACS 1–2 crash!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '57-year-old man with non-ischaemic HFrEF (LVEF 22%) who has had three HF hospitalizations in 9 months, progressive intolerance of sacubitril/valsartan and bisoprolol due to symptomatic SBP 86 mmHg, two appropriate ICD shocks, rising creatinine (184 µmol/L), and peak VO2 10.8 mL/kg/min (RER 1.14) on CPET.',
    medicalHistory: 'No active malignancy, BMI 27 kg/m², strong family/psychosocial support, PVR 2.4 WU on recent RHC.',
    clinicalExamination: 'BP 86/56 mmHg, HR 96 bpm, cool forearms, mild ankle oedema despite furosemide 160 mg BD + metolazone.',
    clinicalVignette:
      'A 57-year-old man with non-ischaemic HFrEF (LVEF 22%) has had three heart failure hospitalizations over 9 months, two appropriate ICD shocks, progressive intolerance of ARNI and beta-blocker due to symptomatic hypotension (SBP 86 mmHg), rising creatinine (184 µmol/L), and escalating diuretic requirements (furosemide 160 mg BD plus metolazone). Cardiopulmonary exercise testing shows peak VO2 of 10.8 mL/kg/min (RER 1.14) and VE/VCO2 slope 42. His RHC shows PVR 2.4 WU and he has no major non-cardiac comorbidities. What is the MOST appropriate next step?',
    investigations: [
      { label: 'Advanced HF Triggers', value: '3 HF hosp/9 mo, GDMT intolerance (SBP 86), 2 ICD shocks, Cr 184, peak VO2 10.8 mL/kg/min (<12 on BB / <14 off BB!), VE/VCO2 42', abnormal: true },
    ],
    options: [
      'Continue outpatient oral diuretic escalation alone until he develops INTERMACS Profile 1 refractory cardiogenic shock before consulting a transplant centre',
      'Declare him ineligible for heart transplantation because his PVR is 2.4 WU',
      'Force uptitration of sacubitril/valsartan to 97/103 mg BD despite symptomatic SBP 86 mmHg and rising creatinine',
      'Initiate chronic ambulatory IV dobutamine indefinitely as a curative alternative without evaluating for transplant or durable LVAD',
      'Refer IMMEDIATELY to an Advanced Heart Failure / Transplant & Durable MCS centre (Class I, Level C) — he exhibits multiple "I NEED HELP" advanced HF markers AND meets objective CPET transplant-listing criteria (peak VO2 <12 mL/kg/min on beta-blocker / <14 off beta-blocker; VE/VCO2 >35) with operable PVR (2.4 WU <3 WU), making him an ideal candidate for Heart Transplantation and/or HeartMate 3 durable LVAD BEFORE irreversible end-organ damage occurs!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Timely referral to an **Advanced Heart Failure Centre (Class I, Level C)** BEFORE irreversible renal/hepatic failure or INTERMACS Profile 1 ("crash and burn") shock is the single most impactful decision in Stage D HFrEF!\nThis patient ticks nearly every box of the **"I NEED HELP"** referral mnemonic:\n- **I**notropes (approaching need) | **N**YHA IIIB–IV / high BNP | **E**nd-organ dysfunction (Cr 184) | **E**F ≤35% (22%) | **D**efibrillator shocks (×2) | **H**ospitalizations (>1/yr — 3 in 9 mo!) | **E**dema/escalating diuretics (furosemide 160 BD + metolazone) | **L**ow BP (SBP 86) | **P**rognostic GDMT down-titration/intolerance!\nObjective **ISHLT / ESC Heart Transplant CPET Listing Thresholds** (with valid maximal effort RER >1.05–1.10):\n- **Peak VO2 ≤12 mL/kg/min** (if on beta-blocker) OR **≤14 mL/kg/min** (if intolerant of beta-blocker — here **10.8 mL/kg/min** meets BOTH!)\n- **VE/VCO2 slope >35** (here **42!**)\n- **PVR <3 WU** (here **2.4 WU** — NO irreversible pulmonary hypertension; fixed PVR >5 WU despite vasodilators/LVAD is a transplant contraindication, NOT 2.4 WU!).',
    incorrectOptionExplanations: {
      '0': 'Waiting until INTERMACS Profile 1 ("crash and burn" shock) dramatically increases perioperative LVAD/transplant mortality and irreversible multiorgan failure — optimal elective LVAD/transplant referral occurs at INTERMACS 3–4!',
      '1': 'PVR 2.4 WU is well below the >3–5 WU threshold (fixed PVR >5 WU or TPG >15 mmHg refractory to vasodilators is a contraindication to isolated heart transplant — and even then, a bridge LVAD can often unload LA pressure and normalize PVR!).',
      '2': 'Forcing full-dose ARNI at symptomatic SBP 86 mmHg with cool extremities and worsening renal function risks cardiogenic shock and acute renal failure.',
      '3': 'Chronic palliative inotropes carry ~50–70% 1-year mortality and are reserved strictly as bridge-to-transplant/LVAD or palliative comfort care in transplant/LVAD-ineligible patients, NOT a fit 57-year-old transplant candidate!',
    },
    pathophysiology:
      'Progressive neurohormonal exhaustion and low cardiac output cause renal hypoperfusion, diuretic resistance, hypotension preventing GDMT, and severe ventilatory inefficiency (high VE/VCO2 >35, low peak VO2 <12).',
    clinicalReasoning:
      '57 yr + LVEF 22% + 3 HF hosp + 2 ICD shocks + SBP 86 GDMT intolerance + Cr 184 + Peak VO2 10.8 (<12/14) + VE/VCO2 42 + PVR 2.4 -> Textbook "I NEED HELP" Advanced HF -> Immediate referral to Transplant / Durable LVAD (HeartMate 3) centre (Class I)!',
    clinicalManagementImplications:
      'Remember **MOMENTUM 3**: The fully magnetically levitated centrifugal-flow **HeartMate 3 LVAD** virtually eliminated pump thrombosis (<2%) and achieved ~80% 2-year and ~58% 5-year survival, dramatically outperforming older axial-flow HeartMate II!',
    examinationPearl:
      'Advanced HF Referral ("I NEED HELP" -> Class I Early Referral!): CPET Heart Transplant Thresholds (RER >1.05): Peak VO2 ≤12 mL/kg/min (on BB) or ≤14 (off BB), OR VE/VCO2 slope >35! Fixed PVR >5 WU (unresponsive to vasodilator/LVAD) = Transplant contraindication! HeartMate 3 = Current durable LVAD standard (MOMENTUM 3)!',
    commonExaminationTrap:
      'Delaying transplant/LVAD referral until INTERMACS 1 cardiogenic shock, or falsely excluding transplantation for a normal/operable PVR of 2.4 WU.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0858',
    batchId: 'phase-7a-batch-18',
    title: 'Cardiac amyloidosis diagnostic pathway — ALWAYS exclude AL amyloidosis FIRST (monoclonal protein screen) BEFORE bone scintigraphy (99mTc-DPD/PYP) for ATTR!',
    category: 'Cardiomyopathies',
    subcategory: 'Cardiac amyloidosis — AL vs ATTR diagnostic algorithm',
    learningObjective: 'Apply the mandatory non-biopsy diagnostic algorithm for cardiac amyloidosis (2023 ESC Cardiomyopathies & ASNC/SCMR): ALWAYS perform ALL THREE monoclonal protein tests FIRST (serum free light chains [κ/λ ratio], serum immunofixation, AND urine immunofixation — NOT just SPEP!) BEFORE interpreting Perugini Grade 2–3 bone scintigraphy (99mTc-PYP/DPD/HMDP) as ATTR, because ~20–40% of AL amyloidosis patients also show cardiac tracer uptake and misdiagnosing AL as ATTR is rapidly fatal!',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '73-year-old man with bilateral carpal tunnel syndrome, low-voltage ECG despite 17 mm concentric LV wall thickness, apical-sparing "cherry-on-top" GLS pattern, and Perugini Grade 2 cardiac uptake on 99mTc-DPD bone scintigraphy — monoclonal protein testing has NOT yet been performed!',
    medicalHistory: 'No prior haematologic work-up; a colleague proposes starting tafamidis immediately based on the positive DPD scan alone.',
    clinicalExamination: 'BP 112/70 mmHg, HR 78 bpm, mild ankle oedema, macroglossia absent.',
    clinicalVignette:
      'A 73-year-old man with bilateral carpal tunnel syndrome, concentric LV wall thickness 17 mm, apical-sparing longitudinal strain ("cherry-on-top"), and low-normal QRS voltage undergoes 99mTc-DPD bone scintigraphy, which reveals Perugini Grade 2 myocardial uptake. NO haematological monoclonal protein tests have been sent yet, and a colleague suggests diagnosing wild-type ATTR amyloidosis and starting tafamidis immediately. What is the SINGLE MOST CRITICAL mandatory step BEFORE diagnosing ATTR amyloidosis?',
    investigations: [
      { label: 'Echo & 99mTc-DPD Scan', value: '17 mm LVH, apical-sparing GLS, Perugini Grade 2 DPD uptake — NO monoclonal protein screen sent yet!', abnormal: true },
    ],
    options: [
      'Immediately exclude AL amyloidosis using ALL THREE mandatory monoclonal protein assays — serum free light chains (sFLC κ/λ ratio), serum protein immunofixation electrophoresis (SPIE), AND urine protein immunofixation electrophoresis (UPIE) — because ~20–40% of AL amyloidosis patients exhibit false-positive Grade 2–3 bone-tracer uptake, and missing rapidly fatal AL amyloidosis is catastrophic! Only if ALL THREE are negative can Grade 2–3 uptake diagnose ATTR non-invasively (followed by TTR genotyping)!',
      'Start tafamidis immediately because Perugini Grade 2 cardiac uptake on 99mTc-DPD has 100% specificity for ATTR amyloidosis even without blood/urine light-chain testing',
      'Order a routine serum protein electrophoresis (SPEP) alone — if normal, AL amyloidosis is 100% excluded',
      'Perform TTR gene sequencing first; if wild-type TTR is found, AL amyloidosis is completely ruled out',
      'Start oral digoxin 250 µg daily and verapamil 240 mg daily for rate control before any haematology labs',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The #1 deadly trap in cardiac amyloidosis is diagnosing **ATTR amyloidosis** from a positive **Perugini Grade 2–3 bone scintigraphy (99mTc-PYP/DPD/HMDP)** scan **WITHOUT FIRST EXCLUDING AL (LIGHT-CHAIN) AMYLOIDOSIS!**\n- Why? Up to **20–40% of AL amyloidosis patients** show Grade 2 (and ~10% Grade 3!) cardiac bone-tracer uptake!\n- **Mandatory 3-Test Monoclonal Screen (99% sensitivity for AL — Class I!)**:\n  1. **Serum Free Light Chains (sFLC κ/λ ratio)**\n  2. **Serum Immunofixation Electrophoresis (SPIE)**\n  3. **Urine Immunofixation Electrophoresis (UPIE)**.\n  *(NEVER rely on standard SPEP alone — SPEP misses ~25–30% of AL cases!)*\n- **Decision Tree**:\n  - **ALL 3 NEGATIVE + Perugini Grade 2–3** -> **100% specificity for ATTR amyloidosis** (no biopsy needed!) -> Perform **TTR gene sequencing** (mandatory in ALL ATTR patients regardless of age to distinguish hereditary ATTRv from wild-type ATTRwt!) -> Treat with **tafamidis** (or acoramidis/vutrisiran)!\n  - **ANY MONOCLONAL PROTEIN POSITIVE** -> **BIOPSY MANDATORY** (bone marrow + fat pad / endomyocardial biopsy with mass spectrometry typing — cannot use bone scan alone, as MGUS + ATTRwt also co-exist in ~20% of older adults!)',
    incorrectOptionExplanations: {
      '1': 'Grade 2–3 bone scintigraphy has ~100% specificity for ATTR **ONLY AFTER** a negative 3-test monoclonal protein screen; without it, up to 20–40% of AL cases produce false-positive uptake!',
      '2': 'Standard SPEP alone misses ~25–30% of light-chain AL amyloidosis; you MUST send sFLC + serum immunofixation + urine immunofixation!',
      '3': 'Wild-type TTR gene sequence simply means no hereditary TTR mutation — it NEVER excludes plasma-cell AL amyloidosis!',
      '4': 'Digoxin and non-DHP CCBs (verapamil/diltiazem) bind amyloid fibrils and cause severe toxicity/heart block/shock in cardiac amyloidosis — classically AVOIDED!',
    },
    pathophysiology:
      'AL amyloid fibrils derived from clonal plasma-cell immunoglobulin light chains exert direct cardiotoxic effects with median survival <6 months if untreated (requiring urgent daratumumab-CyBorD chemotherapy), whereas ATTR causes slower progressive fibril infiltration.',
    clinicalReasoning:
      'Perugini Grade 2 DPD scan + NO monoclonal protein labs yet -> STOP! NEVER diagnose ATTR without ALL THREE AL tests first (sFLC + Serum IFE + Urine IFE)! If all 3 negative -> Non-biopsy ATTR + mandatory TTR genotyping! If any positive -> Tissue biopsy mandatory!',
    clinicalManagementImplications:
      'Also remember **anticoagulation in cardiac amyloidosis + AF**: **CLASS I anticoagulation REGARDLESS of CHA2DS2-VA score** (extreme LA appendage stasis/thrombus even in sinus rhythm — always do TOE before cardioversion even if on therapeutic OAC!).',
    examinationPearl:
      'Cardiac Amyloidosis Golden Rule: Grade 2–3 Bone Scan (PYP/DPD) diagnoses ATTR non-invasively ONLY IF ALL 3 Monoclonal Tests are NEGATIVE: (1) Serum Free Light Chains, (2) Serum Immunofixation, (3) Urine Immunofixation (NOT SPEP alone!). If ANY positive -> BIOPSY! If ATTR confirmed -> ALWAYS do TTR genotyping! Avoid verapamil/diltiazem/digoxin!',
    commonExaminationTrap:
      'Starting tafamidis from a positive DPD/PYP scan without sending sFLC + serum/urine immunofixation, or ordering SPEP alone.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'asnc-scmr-2019-amyloidosis-imaging', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0859',
    batchId: 'phase-7a-batch-18',
    title: 'Cardiac sarcoidosis — FDG-PET inflammatory activity + CMR LGE diagnostic work-up, corticosteroid/methotrexate immunosuppression, and ICD indications',
    category: 'Cardiomyopathies',
    subcategory: 'Inflammatory cardiomyopathies — cardiac sarcoidosis',
    learningObjective: 'Recognize cardiac sarcoidosis in young/middle-aged adults (<60 years) presenting with unexplained Mobitz II/complete AV block, sustained VT, or basal septal thinning/aneurysm; confirm with CMR (patchy non-ischaemic/basal-septal LGE) PLUS fasting high-fat/low-carb 18F-FDG PET (active granulomatous inflammation); treat active inflammation with corticosteroids (± steroid-sparing methotrexate), and implant an ICD whenever pacing is required for AV block or LGE/VT risk is high!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '46-year-old woman with biopsy-proven pulmonary sarcoidosis (mediastinal lymphadenopathy) presenting with syncope from new complete AV block, basal interventricular septal thinning (5 mm), LVEF 46%, extensive basal septal/RV LGE on CMR, and intense focal myocardial 18F-FDG PET uptake with resting perfusion mismatch.',
    medicalHistory: 'No coronary artery disease on angiography; frequent NSVT on telemetry.',
    clinicalExamination: 'BP 118/72 mmHg, HR 42 bpm (escape rhythm in complete AV block), clear lungs.',
    clinicalVignette:
      'A 46-year-old woman with biopsy-proven mediastinal sarcoidosis presents with syncope from new complete heart block. Echocardiography reveals characteristic basal interventricular septal thinning (5 mm) and LVEF 46%. Cardiac MRI confirms patchy mid-wall/subepicardial LGE across the basal septum and RV free wall, and dedicated myocardial-suppression 18F-FDG PET demonstrates intense focal inflammatory myocardial uptake with matching resting perfusion defect. What is the MOST appropriate combined medical and device management?',
    investigations: [
      { label: 'CMR & 18F-FDG PET', value: 'Basal septal thinning, LVEF 46%, extensive septal/RV LGE + intense focal FDG-PET inflammation + complete AV block', abnormal: true },
    ],
    options: [
      'Implant a simple dual-chamber pacemaker ONLY without corticosteroids because AV block in sarcoidosis never requires defibrillator protection',
      'Start oral prednisolone alone and avoid any device implantation because AV block always resolves permanently within 24 hours',
      'Start high-dose flecainide to suppress NSVT and repeat FDG-PET in 2 years',
      'Initiate systemic immunosuppression (corticosteroids e.g. prednisolone 30–40 mg/day ± steroid-sparing methotrexate) to suppress active FDG-PET-positive granulomatous inflammation AND implant a transvenous ICD (or CRT-D if high RV pacing burden expected — Class IIa/I in 2022 ESC VA/SCD & 2023 ESC Cardiomyopathies whenever a cardiac sarcoidosis patient requires permanent pacing for AV block OR has extensive LGE/VT risk even with LVEF >35%!)',
      'Perform urgent surgical septal myectomy of the thinned basal septum',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Cardiac sarcoidosis is the textbook cause of **unexplained high-grade AV block (Mobitz II or complete heart block) or sustained VT in adults aged <60 years** (always look for the classic echo sign: **BASAL INTERVENTRICULAR SEPTAL THINNING!**).\nTwo complementary imaging modalities guide care:\n- **Cardiac MRI (LGE)**: Detects fibrotic scar/granulomas (highest negative predictive value and strongest SCD risk predictor!).\n- **Dedicated 18F-FDG PET** (after prolonged high-fat, zero-carbohydrate fast + optional heparin to suppress normal myocyte glucose uptake): Detects **ACTIVE inflammatory granulomas** and monitors response to immunosuppression!\nCombined Management (2022 ESC VA/SCD & 2023 ESC Cardiomyopathies):\n1. **Immunosuppression**: Oral **corticosteroids** (prednisolone ~30–40 mg/day tapered over months, often paired with **methotrexate** or azathioprine/infliximab if refractory/steroid-sparing) to halt active inflammation, preserve LVEF, and potentially restore AV conduction.\n2. **ICD (or CRT-D) — NOT A SIMPLE PACEMAKER!**: In cardiac sarcoidosis, ANY patient who has an **indication for permanent pacing (high-grade AV block — THIS PATIENT!)** should receive an **ICD (or CRT-D given LVEF 46% + anticipated near-100% ventricular pacing!)** (Class IIa/I) — EVEN WHEN LVEF IS >35% — because extensive septal/RV scar carries high risk of sudden VT/VF!',
    incorrectOptionExplanations: {
      '0': 'Implanting a pacemaker WITHOUT defibrillator capability in cardiac sarcoidosis with complete AV block and extensive LGE leaves the patient exposed to fatal ventricular arrhythmias!',
      '1': 'Although AV block recovers in ~30–40% on steroids, relapse is unpredictable and sudden death from VT/VF remains high with extensive septal/RV LGE — device protection (ICD/CRT-D) is essential!',
      '2': 'Class IC antiarrhythmics (flecainide) are strictly Class III contraindicated in myocardial scar/sarcoidosis!',
      '4': 'The basal septum is THINNED (5 mm, fibrotic/aneurysmal), not hypertrophied — septal myectomy is for obstructive HCM!',
    },
    pathophysiology:
      'Non-caseating epithelioid granulomas preferentially infiltrate the basal interventricular septum, AV node/His bundle, and LV/RV free walls, creating simultaneous conduction block and macro-reentrant VT scar.',
    clinicalReasoning:
      'Age 46 + pulmonary sarcoidosis + complete AV block + basal septal thinning + LVEF 46% + extensive LGE + active FDG-PET -> Corticosteroids (± methotrexate) for active inflammation + ICD/CRT-D (NEVER simple pacemaker alone when pacing is needed in cardiac sarcoidosis)!',
    clinicalManagementImplications:
      'Repeat 18F-FDG PET after 3–6 months of immunosuppression to verify resolution of active cardiac inflammation before tapering corticosteroids — AND remember to suppress active inflammation BEFORE attempting VT catheter ablation whenever possible!',
    examinationPearl:
      'Cardiac Sarcoidosis Classic Triad: Adult <60 yr + Unexplained High-Grade AV Block + Basal Septal Thinning! Imaging: CMR (scar/LGE) + High-Fat/Low-Carb FDG-PET (active inflammation -> Steroids ± Methotrexate)! Device Rule: If pacing is needed for AV block (OR extensive LGE / inducible VT with LVEF >35%) -> Implant ICD / CRT-D (NEVER a simple pacemaker)!',
    commonExaminationTrap:
      'Implanting a regular pacemaker instead of an ICD/CRT-D in cardiac sarcoidosis with complete AV block, or forgetting to screen young adults (<60 yr) with unexplained AV block for sarcoidosis/Lyme/LMNA.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0860',
    batchId: 'phase-7a-batch-18',
    title: 'Takotsubo (stress) cardiomyopathy — dynamic LVOT obstruction trap (avoid inotropes/diuretics!), QTc prolongation/Torsades risk, and reversibility',
    category: 'Cardiomyopathies',
    subcategory: 'Takotsubo syndrome acute complications and haemodynamic management',
    learningObjective: 'Manage cardiogenic shock in Takotsubo syndrome by performing immediate bedside echocardiography to exclude dynamic LVOT obstruction (present in ~15–25% due to basal hyperkinesia + SAM!), strictly avoiding catecholamine inotropes (dobutamine/adrenaline) and diuretics when LVOTO is present, and treating instead with cautious IV fluids, short-acting IV beta-blocker (esmolol), pure α-agonist vasopressor (phenylephrine), or non-catecholamine MCS!',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '68-year-old postmenopausal woman admitted with acute apical-ballooning Takotsubo syndrome after sudden bereavement (normal coronaries on angiography) who develops worsening hypotension (BP 78/48 mmHg, HR 124 bpm) and a loud new harsh systolic murmur after starting IV dobutamine and furosemide.',
    medicalHistory: 'Bedside TTE shows akinetic ballooning apex, vigorously hypercontractile basal segments, systolic anterior motion (SAM) of the anterior mitral leaflet, dynamic LVOT peak gradient 88 mmHg, and severe eccentric MR.',
    clinicalExamination: 'BP 78/48 mmHg, HR 124 bpm, new grade 4/6 harsh mid-to-late systolic murmur, mild pulmonary crackles.',
    clinicalVignette:
      'A 68-year-old postmenopausal woman with apical-ballooning Takotsubo cardiomyopathy (unobstructed coronary arteries confirmed on angiography) develops worsening shock (BP 78/48 mmHg, HR 124 bpm) and a loud new systolic murmur shortly after a junior doctor started IV dobutamine and IV furosemide. Emergency bedside echocardiography demonstrates apical akinesia, hyperdynamic basal LV segments, systolic anterior motion (SAM) of the mitral valve, severe eccentric MR, and a dynamic LVOT peak gradient of 88 mmHg. What is the MOST appropriate immediate action?',
    investigations: [
      { label: 'Emergency Bedside Echo', value: 'Apical ballooning + hyperdynamic base + SAM + dynamic LVOT gradient 88 mmHg + severe MR (worsened by dobutamine/furosemide!)', abnormal: true },
    ],
    options: [
      'Double the IV dobutamine infusion and add IV adrenaline to boost cardiac output',
      'Administer IV furosemide 120 mg and IV nitroglycerin infusion to unload the left ventricle',
      'Insert an intra-aortic balloon pump (IABP) immediately to reduce systolic afterload',
      'Perform immediate percutaneous alcohol septal ablation in the acute phase of Takotsubo syndrome',
      'STOP IV dobutamine and furosemide IMMEDIATELY (catecholamines and hypovolaemia catastrophically worsen dynamic LVOT obstruction/SAM!), administer cautious IV fluid boluses (if pulmonary oedema permits), initiate a short-acting IV beta-blocker (esmolol) to slow HR and blunt basal hypercontractility, and use a pure α-agonist vasopressor (phenylephrine) to increase afterload and push open the LVOT (or VA-ECMO/Impella if refractory)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Approximately **15–25% of acute Takotsubo cardiomyopathy** patients develop severe **DYNAMIC LVOT OBSTRUCTION + SAM** because the hypercontractile basal segments rapidly narrow the outflow tract while the apex balloons! Shock in Takotsubo MUST ALWAYS trigger **immediate bedside echocardiography** BEFORE starting inotropes!\n- **IF DYNAMIC LVOTO IS PRESENT (gradient ≥40 mmHg, here 88 mmHg!)**:\n  1. **STOP ALL CATECHOLAMINE INOTROPES (dobutamine, adrenaline, noradrenaline if worsening!) AND STOP DIURETICS/VASODILATORS (nitroglycerin, IABP!) IMMEDIATELY** — catecholamines drive further basal hypercontractility and IABP/nitrates lower systolic afterload, slamming the LVOT shut!\n  2. **Increase preload** (cautious IV isotonic fluid), **increase afterload** (pure α1-agonist **phenylephrine**), and **reduce basal hypercontractility/HR** (ultrashort-acting **IV esmolol** — paradoxical but life-saving in LVOTO shock!)!\n  3. If refractory despite non-catecholamine stabilization -> consider early **VA-ECMO** (avoiding catecholamine toxicity!).\n- *(Only if LVOTO is ABSENT and shock is pure pump failure should levosimendan or MCS be considered — avoiding excessive catecholamines even then!)*',
    incorrectOptionExplanations: {
      '0': 'Dobutamine and adrenaline directly drive Takotsubo pathophysiology AND worsen basal hypercontractility/SAM/LVOTO — causing lethal shock spiral!',
      '1': 'Furosemide (lowers preload) and nitroglycerin (lowers afterload) BOTH catastrophically worsen dynamic LVOT obstruction and SAM!',
      '2': 'IABP reduces systolic afterload, which paradoxically WORSENS dynamic LVOT obstruction and SAM — contraindicated in Takotsubo with LVOTO!',
      '3': 'Takotsubo LVOTO is completely transient/reversible within days to weeks once the apex recovers; alcohol septal ablation is strictly contraindicated!',
    },
    pathophysiology:
      'Catecholamine-mediated apical β2-receptor Gi switching stuns the apex while the β1-dense basal myocardium contracts hyperdynamically, sucking the anterior mitral leaflet into the LVOT (SAM), exacerbated by tachycardia, hypovolaemia, inotropes, and low afterload.',
    clinicalReasoning:
      'Takotsubo shock + worsening on dobutamine/furosemide + new harsh murmur + echo SAM & LVOT gradient 88 mmHg -> Dynamic LVOTO shock! STOP dobutamine & furosemide -> Cautious fluids + IV esmolol + Phenylephrine (pure α-agonist)! NO IABP/nitrates!',
    clinicalManagementImplications:
      'Also watch for **QTc prolongation (>500 ms) and Torsades de Pointes** (Days 2–4 as deep global T-wave inversions emerge — keep K+ >4.0, Mg2+ >1.0, avoid QT-prolonging drugs!) and **apical LV thrombus** (anticoagulate if present or severe apical akinesia!).',
    examinationPearl:
      'Takotsubo Shock Rule: ALWAYS echo first to check for Dynamic LVOT Obstruction (~20%)! If LVOTO present -> STOP inotropes (dobutamine/adrenaline), STOP diuretics/nitrates, NO IABP! Treat with cautious fluids + IV Esmolol + Phenylephrine! Also monitor QTc for Torsades de Pointes & echo for apical thrombus!',
    commonExaminationTrap:
      'Escalating dobutamine, giving furosemide/nitroglycerin, or inserting an IABP in Takotsubo cardiogenic shock caused by dynamic LVOT obstruction.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2021-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0861',
    batchId: 'phase-7a-batch-18',
    title: 'Long QT syndrome (LQTS) — genotype-specific triggers (LQT1 swimming, LQT2 auditory/postpartum, LQT3 sleep), nadolol/propranolol superiority, and mexiletine in LQT3',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — Long QT syndrome (LQT1, LQT2, LQT3)',
    learningObjective: 'Distinguish the three major LQTS genotypes by trigger and ECG morphology (LQT1 [KCNQ1]: broad-based T wave, exercise/swimming; LQT2 [KCNH2]: notched bifid T wave, sudden acoustic startle/alarm clocks & postpartum; LQT3 [SCN5A gain-of-function]: long flat ST segment + late-onset peaked T wave, sleep/rest -> mexiletine!), and prescribe NON-SELECTIVE beta-blockers (NADOLOL or PROPRANOLOL — Class I, superior to metoprolol/atenolol!) for all LQTS patients.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '19-year-old woman with confirmed LQT2 (KCNH2 mutation, QTc 498 ms, notched bifid T waves in V2–V4) who experienced syncope triggered by her morning alarm clock ringing and is currently taking metoprolol succinate 25 mg daily.',
    medicalHistory: 'No aborted cardiac arrest; normal echocardiogram; potassium 4.2 mmol/L; wishes to optimize therapy.',
    clinicalExamination: 'BP 112/68 mmHg, HR 64 bpm, normal exam.',
    clinicalVignette:
      'A 19-year-old woman with genetically confirmed Long QT Syndrome Type 2 (KCNH2 mutation, baseline QTc 498 ms with bifid notched T waves) suffered a syncopal episode when jolted awake by a loud alarm clock while taking metoprolol succinate 25 mg daily. Under the 2022 ESC VA/SCD Guidelines, which pharmacological adjustment and counselling strategy is MOST strongly recommended?',
    investigations: [
      { label: 'ECG & Genetics', value: 'LQT2 (KCNH2), QTc 498 ms, notched bifid T waves; syncope triggered by acoustic startle on metoprolol', abnormal: true },
    ],
    options: [
      'Discontinue all beta-blockers because beta-blockers are ineffective in LQT2 and cause bradycardia-induced Torsades',
      'Switch metoprolol to oral amiodarone 200 mg daily to suppress ventricular arrhythmias',
      'Switch from β1-selective metoprolol to a NON-SELECTIVE beta-blocker — specifically NADOLOL (preferred!) or PROPRANOLOL (Class I, Level B in 2022 ESC VA/SCD Guidelines — proven markedly superior to metoprolol/atenolol in preventing breakthrough cardiac events, especially in LQT2!), eliminate loud auditory triggers (alarm clocks/doorbells), strictly avoid QT-prolonging drugs (crediblemeds.org) and hypokalaemia, counsel on high POSTPARTUM LQT2 arrhythmic risk, and evaluate for ICD/left cardiac sympathetic denervation if syncope recurs on full-dose nadolol!',
      'Start oral flecainide 100 mg twice daily as genotype-specific therapy for KCNH2 mutations',
      'Reassure that syncope on beta-blockers in LQT2 is benign vasovagal fainting requiring no therapy change',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the **2022 ESC VA/SCD Guidelines**, **NON-SELECTIVE BETA-BLOCKERS — specifically NADOLOL (preferred!) or PROPRANOLOL** — carry a **CLASS I, LEVEL B** recommendation in LQTS because cohort/meta-analysis data prove they reduce breakthrough cardiac events FAR more effectively than β1-selective **metoprolol** (which has high breakthrough event rates, particularly in LQT2, and is NOT recommended in LQTS!)!\nGenotype-Specific LQTS Board Map:\n- **LQT1 (KCNQ1 — IKs loss)**: Broad-based T wave | Triggers = **Exercise & SWIMMING** | Exceptional response to nadolol/propranolol.\n- **LQT2 (KCNH2 — IKr loss — THIS PATIENT!)**: Low-amplitude **bifid/notched T wave** | Triggers = **SUDDEN AUDITORY STARTLE** (alarm clocks, telephones) AND **THE FIRST 9 MONTHS POSTPARTUM** (never stop nadolol/propranolol during pregnancy or postpartum!) | **Nadolol** clearly outperforms metoprolol!\n- **LQT3 (SCN5A — INa GAIN-of-function)**: Long isoelectric ST segment + late-onset peaked T wave | Triggers = **REST / SLEEP** | Add **MEXILETINE** (sodium-channel blocker — **Class I, Level C** in 2022 ESC Guidelines to shorten QTc in LQT3!) alongside nadolol/propranolol!\n- Breakthrough arrhythmic syncope on full-dose nadolol -> **ICD (Class I)** and/or **Left Cardiac Sympathetic Denervation (LCSD)**!',
    incorrectOptionExplanations: {
      '0': 'Beta-blockers (specifically nadolol/propranolol) are lifelong Class I cornerstone therapy in LQT1, LQT2, AND LQT3; stopping them drastically elevates sudden death risk!',
      '1': 'Amiodarone markedly PROLONGS the QT interval (Class III contraindicated in congenital LQTS — precipitates lethal Torsades de Pointes!).',
      '3': 'Mexiletine (Class IB — NOT flecainide) is genotype-specific therapy for LQT3 (SCN5A late sodium current), NOT LQT2 (KCNH2).',
      '4': 'Syncope triggered by an alarm clock in a patient with LQT2 (QTc 498 ms) is classic arrhythmic self-terminating Torsades de Pointes until proven otherwise!',
    },
    pathophysiology:
      'KCNH2 loss-of-function impairs rapid delayed rectifier potassium current (IKr), prolonging repolarization so sudden adrenergic/acoustic surges trigger early afterdepolarizations (EADs) and Torsades de Pointes; nadolol blocks myocardial β1/β2 receptors with long stable pharmacokinetics.',
    clinicalReasoning:
      'LQT2 (KCNH2, QTc 498, notched T waves) + alarm-clock syncope on metoprolol -> Switch metoprolol -> NADOLOL (or propranolol, Class I, Level B!) + remove acoustic triggers + crediblemeds.org + counsel on postpartum risk + ICD/LCSD if recurrence on nadolol!',
    clinicalManagementImplications:
      'Always emphasize **LQT2 Postpartum Danger**: Maternal arrhythmic risk spikes ~3–4× during the **first 9 months postpartum** (sleep deprivation, crying infant auditory startle, hormonal shift) — continue nadolol/propranolol uninterrupted through pregnancy and postpartum!',
    examinationPearl:
      'LQTS Genotype Triad & 2022 ESC Drug Rules: LQT1 (KCNQ1) = Swimming/Exercise, broad T | LQT2 (KCNH2) = Alarm clock & POSTPARTUM, notched T | LQT3 (SCN5A) = Sleep/Rest, long flat ST + late T -> Add MEXILETINE (Class I)! Beta-blocker of choice = NADOLOL or PROPRANOLOL (Class I — AVOID metoprolol!)!',
    commonExaminationTrap:
      'Leaving an LQT2 patient on metoprolol (inferior efficacy!), prescribing amiodarone, or stopping beta-blockers postpartum.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0862',
    batchId: 'phase-7a-batch-18',
    title: 'Catheter ablation vs antiarrhythmic drugs in AF with HFrEF (CASTLE-AF / CASTLE-HTx) and paroxysmal AF first-line (EARLY-AF)',
    category: 'Arrhythmias',
    subcategory: 'Catheter ablation of atrial fibrillation (2024 ESC & 2023 ACC/AHA)',
    learningObjective: 'Apply the 2024 ESC AF & 2023 ACC/AHA AF Guidelines Class I upgrades for AF catheter ablation: (1) Class I, Level A as FIRST-LINE rhythm control in symptomatic PAROXYSMAL AF (EARLY-AF / STOP-AF First) to reduce recurrence and progression, and (2) Class I in AF with HFrEF (particularly tachycardia-induced cardiomyopathy — CASTLE-AF / CASTLE-HTx) to reverse LV dysfunction and reduce HF hospitalizations and mortality!',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '59-year-old man with newly diagnosed HFrEF (LVEF 28%, non-ischaemic unobstructed coronaries, minimal CMR LGE) and persistent symptomatic atrial fibrillation (resting HR 108 bpm despite bisoprolol 10 mg and digoxin) remaining NYHA class III.',
    medicalHistory: 'Taking quadruple HFrEF GDMT plus apixaban 5 mg BD; normal LA size (LAVI 38 mL/m²); strong suspicion of AF-mediated / tachycardia-induced cardiomyopathy.',
    clinicalExamination: 'BP 116/72 mmHg, HR 108 bpm irregularly irregular, mild ankle oedema.',
    clinicalVignette:
      'A 59-year-old man with non-ischaemic HFrEF (LVEF 28%, unobstructed coronaries, ZERO myocardial LGE scar on CMR, LAVI 38 mL/m²) has persistent symptomatic atrial fibrillation with poorly controlled ventricular rates (108 bpm) despite bisoprolol and digoxin, alongside optimal quadruple GDMT and apixaban. Under the 2024 ESC AF Guidelines and 2023 ACC/AHA AF Guidelines (informed by CASTLE-AF and CASTLE-HTx), what is the MOST strongly recommended rhythm-control intervention?',
    investigations: [
      { label: 'Cardiac MRI & Rhythm', value: 'LVEF 28%, ZERO CMR LGE scar, persistent AF HR 108 bpm (high likelihood of AF-mediated cardiomyopathy)', abnormal: true },
    ],
    options: [
      'Start oral flecainide 150 mg twice daily because Class IC drugs are safe in non-ischaemic HFrEF',
      'Refer for AF CATHETER ABLATION (pulmonary vein isolation — CLASS I in BOTH 2024 ESC AF Guidelines [for suspected tachycardia-induced cardiomyopathy / Class IIa selected HFrEF] and 2023 ACC/AHA AF Guidelines [Class I, Level A for AF + HFrEF on GDMT]!) — proven in CASTLE-AF, CAMERA-MRI, and CASTLE-HTx to markedly improve LVEF, reduce HF hospitalizations, and reduce all-cause mortality — AND continue lifelong apixaban based on CHA2DS2-VA regardless of sinus rhythm restoration!',
      'Start oral dronedarone 400 mg twice daily because dronedarone reduces mortality in NYHA III HFrEF with persistent AF',
      'Perform immediate surgical AV node ablation and single-chamber VVI pacemaker without attempting rhythm restoration',
      'Discontinue apixaban permanently 3 months after successful catheter ablation regardless of his CHA2DS2-VA score',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'This patient (non-ischaemic LVEF 28%, ZERO CMR LGE scar — **CAMERA-MRI** proved absence of CMR LGE predicts massive +18% LVEF normalization after AF ablation! — persistent rapid AF) has textbook **AF-mediated / tachycardia-induced HFrEF**!\nUnder BOTH the **2024 ESC AF Guidelines** and **2023 ACC/AHA AF Guidelines**:\n- **AF Catheter Ablation (PVI)**: **CLASS I** in AF with HFrEF when tachycardia-induced cardiomyopathy is highly likely (2024 ESC Class I, Level B; Class IIa for selected HFrEF to cut mortality/HF hosp — **CASTLE-AF & CASTLE-HTx**!) AND **CLASS I, LEVEL A** across selected AF + HFrEF on GDMT in 2023 ACC/AHA AF Guidelines! (Note also: first-line catheter ablation is now **CLASS I, LEVEL A** in symptomatic **PAROXYSMAL AF** even before failing AADs — **EARLY-AF**!)\n- **Anticoagulation Rule After Ablation (Class I)**: Continue oral anticoagulation long-term strictly according to **CHA2DS2-VA / CHA2DS2-VASc stroke risk score** (NOT perceived rhythm success — asymptomatic AF recurrence is common!).\n- **STRICTLY CONTRAINDICATED DRUGS IN HFrEF (Class III HARM)**: **Flecainide/propafenone** (CAST), **dronedarone** (ANDROMEDA / PALLAS — doubled mortality in HFrEF/permanent AF!), and **sotalol** (avoid in HFrEF!).',
    incorrectOptionExplanations: {
      '0': 'Flecainide (Class IC) is strictly CLASS III HARM in ANY HFrEF/structural heart disease (both ischaemic AND non-ischaemic LVEF 28%)!',
      '2': 'Dronedarone DOUBLED mortality in symptomatic HFrEF (ANDROMEDA) and permanent AF (PALLAS) — strictly CLASS III HARM in HFrEF!',
      '3': 'AV node ablation + pacing ("pace and ablate", ideally CRT — APAF-CRT!) is a salvage option ONLY when rhythm control and rate control fail, NOT before offering curative PVI in a young LGE-negative patient!',
      '4': 'Stopping OAC after AF ablation based on apparent sinus rhythm violates Class I guidelines — long-term OAC decision ALWAYS follows CHA2DS2-VA score!',
    },
    pathophysiology:
      'Persistent irregular rapid ventricular activation causes calcium-handling dysfunction and reversible myocardial stunning (especially in CMR LGE-negative hearts); restoring stable sinus rhythm via PVI reverses adverse remodelling.',
    clinicalReasoning:
      'Non-ischaemic HFrEF (LVEF 28%) + ZERO CMR LGE + persistent AF HR 108 -> AF-mediated CM (CAMERA-MRI / CASTLE-AF / CASTLE-HTx) -> Class I AF Catheter Ablation + CONTINUE OAC per CHA2DS2-VA! NEVER flecainide or dronedarone!',
    clinicalManagementImplications:
      'Remember the two AADs safe in HFrEF if pharmacological rhythm control is needed: **amiodarone** (and **dofetilide** in the US) ONLY — never Class IC, never dronedarone!',
    examinationPearl:
      'AF Catheter Ablation Class I Indications (2024 ESC / 2023 ACC-AHA): (1) First-line in symptomatic PAROXYSMAL AF (Class I, A — EARLY-AF!) | (2) AF + HFrEF / Tachycardia-induced CM (Class I — CASTLE-AF / CAMERA-MRI / CASTLE-HTx!) | ALWAYS continue OAC long-term by CHA2DS2-VA score! NEVER give flecainide or dronedarone in HFrEF (Class III)!',
    commonExaminationTrap:
      'Prescribing dronedarone or flecainide in HFrEF (Class III HARM) or stopping anticoagulation after successful AF ablation.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'ehra-hrs-2024-af-ablation', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0863',
    batchId: 'phase-7a-batch-18',
    title: 'Catecholaminergic polymorphic ventricular tachycardia (CPVT) — bidirectional VT on exercise, nadolol + flecainide combination, and avoiding unnecessary ICD shocks',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — CPVT (RYR2 / CASQ2)',
    learningObjective: 'Diagnose CPVT (normal resting ECG/QTc, reproducible stress/exercise-induced polymorphic or classic BIDIRECTIONAL VT at HR >110–130 bpm due to RYR2/CASQ2 Ca2+ leak), treat with NON-SELECTIVE beta-blocker (NADOLOL — Class I!) PLUS FLECAINIDE (Class IIa/I — uniquely blocks RYR2 open state!) and LCSD if refractory, and understand why ICD shocks in CPVT are uniquely perilous (shock-induced adrenaline surge triggers fatal VT storm!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '16-year-old girl with a completely normal resting 12-lead ECG (QTc 412 ms) and structurally normal echocardiogram who collapsed while sprinting; exercise treadmill testing reproduces frequent polymorphic PVCs progressing to classic alternating-axis BIDIRECTIONAL VT at HR 138 bpm.',
    medicalHistory: 'Genetic testing confirms a de novo pathogenic RYR2 (ryanodine receptor-2) mutation; already started on maximally tolerated nadolol 80 mg daily, yet repeat exercise testing still demonstrates couplets and brief runs of bidirectional VT.',
    clinicalExamination: 'BP 108/66 mmHg, HR 56 bpm on nadolol, completely normal cardiac exam.',
    clinicalVignette:
      'A 16-year-old girl with a completely normal resting ECG (QTc 412 ms) and normal echocardiogram collapsed during a school sprint. Exercise testing provoked classic alternating-axis bidirectional ventricular tachycardia at heart rate 138 bpm, and genetic testing confirmed a pathogenic RYR2 mutation (catecholaminergic polymorphic ventricular tachycardia — CPVT). Despite maximally tolerated nadolol 80 mg daily, repeat exercise testing still shows ventricular couplets and brief non-sustained polymorphic VT. Under the 2022 ESC VA/SCD Guidelines, what is the MOST appropriate next medical addition — and why must ICD programming/indication be approached with extreme caution in CPVT?',
    investigations: [
      { label: 'Exercise ECG & Genetics', value: 'Normal resting ECG (QTc 412 ms); exercise HR 138 bpm -> BIDIRECTIONAL VT; pathogenic RYR2 variant (CPVT)', abnormal: true },
    ],
    options: [
      'Stop nadolol and start oral digoxin to suppress bidirectional VT',
      'Clear her for competitive sprinting after implanting an ICD programmed with low-rate fast-detection shocks at 150 bpm',
      'Start oral sotalol and verapamil while discontinuing nadolol',
      'Start oral amiodarone 400 mg daily as first-line RYR2 channel blocker',
      'ADD ORAL FLECAINIDE (Class IIa/I in 2022 ESC VA/SCD Guidelines!) ON TOP OF NADOLOL — because flecainide directly inhibits diastolic sarcoplasmic-reticulum Ca2+ release through RYR2 channels (and if arrhythmias still persist, perform Left Cardiac Sympathetic Denervation [LCSD]!) — while strictly prohibiting competitive/vigorous sports AND restricting/carefully programming ICDs (high VF-only zone >220–240 bpm, long detection) because painful ICD shocks trigger massive adrenaline surges that provoke FATAL CPVT electrical storm!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      '**Catecholaminergic Polymorphic Ventricular Tachycardia (CPVT)** (autosomal dominant **RYR2** or autosomal recessive **CASQ2**) presents in children/adolescents with adrenergic syncope, a **COMPLETELY NORMAL resting ECG and QTc**, and reproducible **exercise-induced polymorphic or pathognomonic BIDIRECTIONAL VT** (180° beat-to-beat QRS axis alternation — the only other classic cause of bidirectional VT is **digitalis toxicity**!).\nManagement under the **2022 ESC VA/SCD Guidelines**:\n1. **First-line**: **NON-SELECTIVE BETA-BLOCKER (NADOLOL preferred — Class I, Level C)** + strict avoidance of competitive/strenuous exercise and emotional stress (Class I).\n2. **Second-line addition (THIS PATIENT!)**: **ADD FLECAINIDE** on top of nadolol (**Class IIa, Level C**)! Uniquely in CPVT (structurally normal heart!), flecainide directly blocks open-state RYR2 channels and sodium-calcium exchanger-mediated delayed afterdepolarizations (DADs), dramatically suppressing bidirectional/polymorphic VT!\n3. **Third-line**: **Left Cardiac Sympathetic Denervation (LCSD — Class IIa)** if refractory or beta-blocker intolerant.\n4. **CRITICAL ICD WARNING IN CPVT**: ICDs are reserved ONLY for aborted cardiac arrest or refractory syncope/VT despite nadolol + flecainide + LCSD — AND MUST be programmed to **VF-ONLY high-rate zones (>220–240 bpm)** with maximal detection delay because **ICD shocks are often ineffective for polymorphic/bidirectional VT and trigger an adrenaline surge causing lethal electrical storm!**',
    incorrectOptionExplanations: {
      '0': 'Digoxin CAUSES intracellular Ca2+ overload and bidirectional VT — strictly harmful in CPVT!',
      '1': 'Competitive/vigorous sports are Class III contraindicated in CPVT, and low-rate/short-detection ICD shocks (150 bpm) are frequently FATAL in CPVT by igniting catecholamine VT storms!',
      '2': 'Never stop nadolol in CPVT — nadolol + flecainide is the gold-standard pharmacological combination.',
      '3': 'Amiodarone has poor efficacy in CPVT and severe lifelong organ toxicity in a 16-year-old; flecainide is the specific RYR2-blocking add-on!',
    },
    pathophysiology:
      'Gain-of-function RYR2 mutations cause spontaneous diastolic Ca2+ leak from the sarcoplasmic reticulum during β-adrenergic phosphorylation, driving Na+/Ca2+ exchanger inward current and delayed afterdepolarizations (DADs) that manifest as bidirectional/polymorphic VT.',
    clinicalReasoning:
      '16-yr girl + normal resting ECG/QTc + exercise bidirectional VT + RYR2 -> CPVT! Persistent exercise VA on nadolol -> ADD FLECAINIDE (blocks RYR2 Ca2+ leak!) ± LCSD! Caution with ICDs (shocks trigger fatal adrenaline storm -> VF-only zone >220–240 bpm)!',
    clinicalManagementImplications:
      'Notice the beautiful pharmacology contrast: **Flecainide** is Class III HARM in structural scar/ischaemic cardiomyopathy, yet it is a **life-saving targeted RYR2 blocker** in structurally normal-heart **CPVT**!',
    examinationPearl:
      'CPVT (RYR2 / CASQ2): Normal resting ECG + Exercise BIDIRECTIONAL VT! Treatment Ladder (2022 ESC): (1) NADOLOL (Class I) + no competitive sports | (2) ADD FLECAINIDE (direct RYR2 blocker!) | (3) Left Cardiac Sympathetic Denervation (LCSD) | ICD = Caution (shocks trigger fatal catecholamine storm -> program VF-only >220–240 bpm)!',
    commonExaminationTrap:
      'Forgetting flecainide as the targeted add-on to nadolol in CPVT, or rushing to implant a low-threshold ICD (which can kill a CPVT patient via shock-induced adrenaline storm!).',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),
];
