/**
 * Phase 7A General Cardiology Question Bank — Batch 17D (GC-0839 to GC-0850)
 * Categories: Cardio-oncology (1), Infective endocarditis (3),
 * Cardiac emergencies and critical care (3), Cardiovascular pharmacology (1),
 * Haemodynamics and cardiac catheterisation (4).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_17D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0839',
    batchId: 'phase-7a-batch-17',
    title: 'Anthracycline & HER2-targeted (trastuzumab) CTRCD — 2022 ESC Cardio-Oncology GLS >15% relative drop definition, permissive cardiotoxicity, and dexrazoxane/liposomal doxorubicin',
    category: 'Cardio-oncology',
    subcategory: 'Cancer therapy-related cardiac dysfunction (CTRCD) monitoring and management',
    learningObjective: 'Apply the 2022 ESC Cardio-Oncology Guidelines CTRCD definitions: Asymptomatic MILD CTRCD = preserved LVEF ≥50% WITH a new relative decline in GLS >15% from baseline and/or new rise in troponin/BNP (start ACEi/ARB + beta-blocker [Class IIa] WITHOUT interrupting life-saving HER2 therapy!); Asymptomatic MODERATE CTRCD = LVEF drop ≥10% to 40–49% (start GDMT, interrupt anthracyclines, consider permissive continuation of trastuzumab under close monitoring!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '52-year-old woman receiving adjuvant trastuzumab (HER2-targeted monoclonal antibody) for early HER2-positive breast cancer whose 3-month surveillance echo shows LVEF 54% (baseline 60%) with Global Longitudinal Strain (GLS) worsening from −21.0% to −17.0% (19% relative decline!).',
    medicalHistory: 'Completely asymptomatic (NYHA I); mild troponin I rise from <5 to 34 ng/L; normal BP 124/76 mmHg, HR 72 bpm.',
    clinicalExamination: 'BP 124/76 mmHg, HR 72 bpm, euvolaemic, normal heart sounds.',
    clinicalVignette:
      'A 52-year-old asymptomatic woman receiving curative-intent adjuvant trastuzumab for early HER2-positive breast cancer undergoes 3-month surveillance echocardiography. Her LVEF is preserved at 54% (down mildly from 60% at baseline), but her Global Longitudinal Strain (GLS) has declined from −21.0% to −17.0% (a 19% relative reduction) and hs-cTnI has risen modestly to 34 ng/L. Under the 2022 ESC Cardio-Oncology Guidelines, how is this classified and what is the MOST appropriate action regarding trastuzumab and cardioprotective therapy?',
    investigations: [
      { label: 'Surveillance Echo & Biomarker', value: 'LVEF 54% (≥50%), GLS −21.0% -> −17.0% (19% relative drop >15%!), hs-cTnI 34 ng/L (Asymptomatic MILD CTRCD)', abnormal: true },
    ],
    options: [
      'Asymptomatic MILD CTRCD (LVEF ≥50% with >15% relative GLS drop and biomarker rise) — CONTINUE curative-intent trastuzumab WITHOUT interruption (Class I!) while initiating cardioprotective ACEi/ARB and/or beta-blocker (Class IIa) and performing closer echocardiographic/biomarker surveillance!',
      'Asymptomatic SEVERE CTRCD — permanently discontinue trastuzumab immediately and never re-challenge',
      'Normal echocardiogram — reassure and stop all further cardiac surveillance for the remainder of trastuzumab therapy',
      'Implant a prophylactic CRT-D before the next cycle of trastuzumab',
      'Switch trastuzumab immediately to high-dose anthracycline (doxorubicin) to protect the myocardium',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The 2022 ESC Cardio-Oncology Guidelines harmonized **CTRCD (Cancer Therapy-Related Cardiac Dysfunction)** grading to protect BOTH the heart AND curative cancer survival ("permissive cardiotoxicity" — avoiding unnecessary interruption of life-saving cancer therapy!):\n- **Asymptomatic MILD CTRCD** (THIS PATIENT!): Preserved **LVEF ≥50%** PLUS **>15% relative drop in GLS** from baseline (here |21−17|/21 = **19% relative decline!**) AND/OR new cardiac biomarker rise -> **CONTINUE trastuzumab uninterrupted (Class I!)**, start **ACEi/ARB and/or beta-blocker** (Class IIa), and repeat echo/biomarkers closely!\n- **Asymptomatic MODERATE CTRCD**: LVEF falls ≥10 percentage points to **40–49%** (or <10% drop to 40–49% with GLS >15% drop/biomarker rise) -> Start HF GDMT (Class I); for **HER2 therapy**, multidisciplinary discussion can even **CONTINUE trastuzumab with close monitoring** (Class IIa, SAFE-HEaRt / SCHOLAR), whereas **anthracyclines** should be interrupted!\n- **Asymptomatic SEVERE CTRCD (LVEF <40%) or Symptomatic Severe HF**: **INTERRUPT** HER2 therapy/anthracycline (Class I) + full HFrEF GDMT!',
    incorrectOptionExplanations: {
      '1': 'Stopping curative trastuzumab prematurely for mild asymptomatic GLS decline (LVEF 54%) worsens breast cancer mortality unnecessarily — ESC 2022 explicitly recommends CONTINUING HER2 therapy in mild CTRCD!',
      '2': 'A 19% relative drop in GLS (>15% threshold) plus rising troponin is a validated early subclinical CTRCD marker predicting overt LVEF drop if ignored.',
      '3': 'CRT-D is completely unindicated with LVEF 54% and no symptoms/LBBB.',
      '4': 'Anthracyclines (doxorubicin) cause irreversible dose-dependent Type I myocyte necrosis and are FAR more cardiotoxic than reversible trastuzumab!',
    },
    pathophysiology:
      'Trastuzumab blocks cardiomyocyte ErbB2/neuregulin-1 survival signalling, causing reversible contractile impairment detected first as >15% relative reduction in myocardial longitudinal strain (GLS) before global LVEF falls below 50%.',
    clinicalReasoning:
      'Adjuvant trastuzumab + asymptomatic + LVEF 54% (≥50%) + GLS −21% -> −17% (19% relative drop >15%) + cTnI rise -> Asymptomatic MILD CTRCD -> CONTINUE trastuzumab (Class I) + start ACEi/ARB &/or beta-blocker (Class IIa) + close echo monitoring!',
    clinicalManagementImplications:
      'For high-risk patients needing high cumulative anthracycline doses (>250–300 mg/m² doxorubicin equivalent), remember primary prevention options in 2022 ESC Cardio-Oncology: **dexrazoxane** (iron chelator reducing topoisomerase-2β ROS damage — Class IIa) and **liposomal doxorubicin** (Class IIa)!',
    examinationPearl:
      '2022 ESC Cardio-Oncology CTRCD Grading: Mild = LVEF ≥50% + (>15% relative GLS drop and/or ↑cTn/BNP) -> CONTINUE trastuzumab (Class I) + start ACEi/BB (Class IIa)! Moderate = LVEF 40–49% (GDMT; may continue trastuzumab closely, hold anthracycline)! Severe = LVEF <40% -> Interrupt!',
    commonExaminationTrap:
      'Interrupting curative trastuzumab prematurely for mild asymptomatic CTRCD (LVEF 54%, GLS drop 19%), or calculating absolute GLS change (4%) instead of relative change (4/21 = 19% >15%!).',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'eacvi-ase-2015-strain-standardization', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0840',
    batchId: 'phase-7a-batch-17',
    title: '2023 ESC Endocarditis Antibiotic Prophylaxis — ONLY highest-risk cardiac conditions undergoing high-risk dental procedures (NOT GI/GU endoscopy!)',
    category: 'Infective endocarditis',
    subcategory: 'Infective endocarditis antibiotic prophylaxis',
    learningObjective: 'Apply the 2023 ESC Infective Endocarditis Guidelines prophylaxis rules: antibiotic prophylaxis (single dose amoxicillin 2 g PO 30–60 min before; or azithromycin/clarithromycin/doxycycline if penicillin-allergic — note clindamycin was DROPPED in ESC 2023 due to C. difficile risk!) is Class I ONLY for HIGHEST-RISK patients (prosthetic valve/TAVI/repair material, prior IE, unrepaired cyanotic CHD or palliative shunts/conduits, or ventricular assist device) undergoing HIGH-RISK DENTAL procedures — NOT routine colonoscopy/bronchoscopy and NOT native bicuspid AV or MVP!',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: 'Four patients scheduled for routine dental tooth extraction (gingival manipulation): (1) mechanical aortic valve, (2) native bicuspid aortic valve with moderate AS, (3) repaired VSD with no residual shunt 10 years ago, (4) mitral valve prolapse with moderate MR.',
    medicalHistory: 'No penicillin allergies; evaluating strict 2023 ESC IE prophylaxis eligibility.',
    clinicalExamination: 'All four are afebrile outpatients.',
    clinicalVignette:
      'Four adult patients without penicillin allergy are scheduled for dental tooth extraction involving gingival manipulation. Under the 2023 ESC Infective Endocarditis Guidelines, WHICH patient has a **CLASS I** indication for single-dose oral amoxicillin 2 g prophylaxis 30–60 minutes prior to the procedure — AND what notable change did the 2023 ESC guidelines make for penicillin-allergic patients?',
    investigations: [
      { label: 'Dental Procedure Risk', value: 'Tooth extraction with gingival/periapical manipulation (high-risk dental procedure)', abnormal: false },
    ],
    options: [
      'Patient 2 (native bicuspid aortic valve with moderate AS) — and clindamycin 600 mg remains the first-choice alternative in penicillin allergy',
      'Patient 3 (repaired VSD 10 years ago with zero residual shunt) — and prophylaxis is also Class I for screening colonoscopy',
      'Patient 4 (native mitral valve prolapse with moderate MR) — and prophylaxis must be given for 7 full days post-extraction',
      'Patient 1 ONLY (prosthetic mechanical aortic valve — highest-risk cardiac condition, Class I, Level B in 2023 ESC IE Guidelines; along with TAVI/valve repair material, prior IE, unrepaired cyanotic CHD/shunts, and LVADs) — AND note that in 2023 ESC IE Guidelines, CLINDAMYCIN is NO LONGER RECOMMENDED (Class III due to C. difficile risk!), replaced by cephalexin/cefazolin (non-anaphylactic) or azithromycin/clarithromycin/doxycycline!',
      'All four patients require Class I amoxicillin prophylaxis before dental extraction AND before routine upper GI endoscopy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under the 2023 ESC Infective Endocarditis Guidelines, antibiotic prophylaxis is restricted strictly to **HIGHEST-RISK CARDIAC CONDITIONS** (Class I, Level B) undergoing **HIGH-RISK ORO-DENTAL PROCEDURES** (manipulating gingival/periapical region or perforating oral mucosa):\n1. **Highest-Risk Group (Class I)**:\n   - Previous infective endocarditis\n   - Prosthetic heart valve (surgical, TAVI, or transcatheter valve) or prosthetic material used for valve repair (annuloplasty ring, TEER clip)\n   - Unrepaired cyanotic CHD, or CHD repaired with prosthetic material (first 6 months post-procedure, or lifelong if residual shunt/valvular regurgitation)\n   - Ventricular assist devices (LVAD — newly added in ESC 2023!).\n2. **NOT Indicated (Intermediate/Low Risk — NO routine prophylaxis)**: Native bicuspid AV (Patient 2), native MVP/MR (Patient 4), healed repaired VSD >6 months ago with no residual shunt (Patient 3) — emphasize daily oral hygiene instead!\n3. **NOT Indicated Procedures**: Routine GI endoscopy/colonoscopy, bronchoscopy, cystoscopy, TEE, or dermatologic procedures (Class III unless active infection present).\n4. **CRITICAL 2023 ESC DRUG CHANGE**: **CLINDAMYCIN IS NO LONGER RECOMMENDED (Class III)** for penicillin-allergic IE prophylaxis because of high Clostridioides difficile infection rates -> use **azithromycin/clarithromycin (500 mg)** or **doxycycline (100 mg)** (or cephalexin/cefazolin if non-anaphylactic allergy)!',
    incorrectOptionExplanations: {
      '0': 'Native bicuspid aortic valve is intermediate risk (no routine prophylaxis), AND ESC 2023 specifically REMOVED clindamycin (Class III) due to C. difficile colitis!',
      '1': 'Repaired VSD >6 months ago with zero residual shunt needs NO prophylaxis, and screening colonoscopy never requires IE prophylaxis.',
      '2': 'Native MVP/MR does not qualify for prophylaxis, and prophylaxis is a SINGLE pre-procedure dose (never 7 days).',
      '4': 'Routine GI endoscopy and intermediate-risk native valve lesions do NOT receive antibiotic prophylaxis.',
    },
    pathophysiology:
      'Transient viridans streptococcal bacteraemia from invasive dental gingival manipulation adheres readily to non-endothelialized prosthetic surfaces and scarred endocardium in highest-risk hosts.',
    clinicalReasoning:
      'Tooth extraction -> Highest-risk ONLY = Mechanical AV (Patient 1) -> Single dose amoxicillin 2 g PO 30–60 min pre-op (Class I)! Penicillin-allergic update in 2023 ESC -> NO clindamycin (Class III — C. diff!) -> use azithromycin/clarithromycin/doxycycline!',
    clinicalManagementImplications:
      'Emphasize that meticulous twice-daily oral hygiene, regular 6-month dental check-ups, and strict skin/wound hygiene prevent far more IE episodes than procedural prophylaxis alone.',
    examinationPearl:
      '2023 ESC IE Prophylaxis: ONLY Highest-Risk (prosthetic/TAVI/repair material, prior IE, cyanotic/residual-shunt CHD, LVAD) + High-Risk Dental ONLY (NOT BAV/MVP, NOT colonoscopy!). Single dose Amoxicillin 2 g PO. BIG 2023 UPDATE: CLINDAMYCIN DROPPED (Class III — C. diff!) -> Azithromycin/Clarithromycin/Doxycycline!',
    commonExaminationTrap:
      'Prescribing clindamycin for penicillin-allergic IE prophylaxis (now Class III in 2023 ESC!) or giving prophylaxis for native BAV/MVP or routine colonoscopy.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0841',
    batchId: 'phase-7a-batch-17',
    title: 'POET trial & 2023 ESC Endocarditis oral step-down antibiotic criteria — strict stability checklist after ≥10 days IV therapy',
    category: 'Infective endocarditis',
    subcategory: 'Partial oral antibiotic step-down therapy (POET)',
    learningObjective: 'Apply the POET trial and 2023 ESC Endocarditis Guidelines (Class IIa, Level A) eligibility checklist for partial oral step-down therapy in left-sided IE: susceptible Streptococcus, E. faecalis, MSSA, or coagulase-negative Staphylococcus; ≥10 days of appropriate IV therapy (and ≥7 days post-valve surgery if operated); afebrile ≥2 days; falling CRP/WBC; negative repeat blood cultures; TOE excluding abscess or new surgical indication; and reliable GI absorption + adherence.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old man on Day 14 of targeted IV penicillin G + gentamicin for native aortic valve Streptococcus mitis endocarditis who is completely afebrile for 9 days, CRP fell from 140 to 12 mg/L, negative follow-up blood cultures, and Day 13 TOE shows shrinking 5 mm vegetation with mild AR and NO paravalvular abscess.',
    medicalHistory: 'Normal GI absorption, BMI 26 kg/m², strong family support, keen to complete his remaining 14 days via outpatient dual-oral combination therapy.',
    clinicalExamination: 'Temp 36.6°C, BP 124/72 mmHg, HR 66 bpm, well.',
    clinicalVignette:
      'A 64-year-old man is on Day 14 of appropriate IV antibiotics for native aortic valve Streptococcus mitis infective endocarditis. He has been afebrile for 9 days, his CRP has fallen from 140 mg/L to 12 mg/L, repeat blood cultures are sterile, and a repeat TOE on Day 13 confirms a shrinking 5 mm vegetation, mild aortic regurgitation, normal LV function, and NO perivalvular abscess or surgical indication. He has intact GI absorption and reliable adherence. Based on the POET trial and 2023 ESC Endocarditis Guidelines, what is the MOST appropriate antibiotic step-down plan?',
    investigations: [
      { label: 'POET Stability Checklist', value: 'Day 14 IV (≥10 d), S. mitis, afebrile 9 d, CRP 140 -> 12, sterile repeat cultures, Day 13 TOE: no abscess/no surgery need', abnormal: false },
    ],
    options: [
      'Oral step-down is strictly Class III contraindicated in ALL left-sided endocarditis regardless of clinical stability',
      'Discharge today on single-agent oral amoxicillin 500 mg daily without outpatient clinical follow-up',
      'Require 6 additional weeks of inpatient IV vancomycin plus rifampicin',
      'Oral step-down is permitted ONLY for MRSA prosthetic valve endocarditis with aortic root abscess',
      'He meets ALL POET / 2023 ESC Endocarditis criteria (Class IIa, Level A) for partial oral antibiotic step-down therapy using a validated TWO-DRUG oral combination regimen from different antimicrobial classes (e.g., amoxicillin + rifampicin or linezolid/moxifloxacin per POET protocol) with scheduled close outpatient clinical/lab monitoring until completion of the 4-week total course!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The landmark **POET (Partial Oral Treatment of Endocarditis)** randomized trial (400 clinically stable patients with left-sided IE, with 5-year follow-up confirming sustained benefit!) demonstrated that switching to a **TWO-DRUG ORAL ANTIBIOTIC REGIMEN** after initial IV stabilization was non-inferior (and had numerically lower long-term all-cause mortality!) to continuing inpatient IV therapy — earning a **CLASS IIa, LEVEL A** recommendation in the **2023 ESC Infective Endocarditis Guidelines**!\nMandatory POET / 2023 ESC Eligibility Checklist (ALL MUST BE MET):\n1. Pathogen = **Streptococcus spp., Enterococcus faecalis, MSSA, or coagulase-negative Staphylococcus** (NOT MRSA, NOT Candida/fungi, NOT Gram-negative/HACEK/difficult-to-treat pathogens!).\n2. **≥10 days of appropriate IV therapy** (and ≥7 days after cardiac surgery if operated).\n3. **Clinically stable**: afebrile ≥2 days, CRP dropped to <25% of peak (or <20 mg/L), WBC <15×10^9/L, sterile follow-up blood cultures.\n4. **Repeat TOE before switch** confirming NO abscess, NO severe/progressive valve destruction, and NO surgical indication!\n5. **Always a TWO-DRUG oral combination** (two different classes with high oral bioavailability to prevent resistance/treatment failure) + intact GI absorption + close outpatient follow-up (2–3×/week)!',
    incorrectOptionExplanations: {
      '0': 'POET proved partial oral step-down is safe and non-inferior (Class IIa, Level A in 2023 ESC Guidelines) in strictly selected stable patients!',
      '1': 'POET ALWAYS used a validated TWO-DRUG oral regimen (NEVER low-dose single-agent oral monotherapy) PLUS close outpatient review 2–3 times weekly!',
      '2': 'Uncomplicated penicillin-susceptible viridans streptococcal native IE requires 2–4 weeks total therapy, not 8 weeks of IV vancomycin/rifampicin.',
      '3': 'Exact opposite! MRSA and paravalvular abscess were STRICT EXCLUSIONS from POET and require prolonged IV therapy / urgent surgery!',
    },
    pathophysiology:
      'After ≥10 days of high-peak bactericidal IV therapy sterilizing the bloodstream and debulking vegetative bacterial density, high-bioavailability dual oral antibiotics achieve sustained bactericidal tissue concentrations with zero IV-catheter infection/thrombosis morbidity.',
    clinicalReasoning:
      'Day 14 IV + S. mitis + afebrile 9 d + CRP 12 + Day 13 TOE negative for abscess/surgery -> Passes EVERY POET/2023 ESC criterion -> Dual-drug oral step-down (Class IIa, Level A) + close outpatient review!',
    clinicalManagementImplications:
      'Always double-check the two key POET exclusions tested on boards: (1) NO repeat TOE performed prior to switch (must exclude silent root abscess first!), and (2) MRSA / active IV drug use / malabsorption / BMI >40 without PK reliability!',
    examinationPearl:
      'POET Oral Step-Down (2023 ESC Class IIa, A): Eligible = Strep, E. faecalis, MSSA, CoNS (NO MRSA!) + ≥10 d IV + afebrile + CRP <25% peak/<20 + Repeat TOE excluding abscess/surgery need + Intact GI absorption -> TWO-DRUG oral combination + close outpatient follow-up!',
    commonExaminationTrap:
      'Switching to oral monotherapy (instead of a validated two-drug POET combination), skipping the pre-switch repeat TOE, or applying POET to MRSA/abscess IE.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-poet'],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0842',
    batchId: 'phase-7a-batch-17',
    title: 'Cardiac implantable electronic device (CIED) pocket infection and lead endocarditis — mandatory complete system extraction (Class I) vs antibiotic failure',
    category: 'Infective endocarditis',
    subcategory: 'CIED-related infective endocarditis and complete lead extraction',
    learningObjective: 'Apply 2023 ESC Endocarditis Guidelines for CIED infection: BOTH definite CIED-related infective endocarditis AND isolated generator pocket infection (erythema, purulence, erosion, or wound dehiscence) require COMPLETE TRANSVENOUS EXTRACTION of the entire generator AND all leads (Class I, Level B) alongside targeted IV antibiotics — antibiotics alone or generator-only debridement leads to near-100% relapse and high mortality!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '73-year-old man with a 6-year-old dual-chamber pacemaker (NOT pacing-dependent) presenting with a warm, fluctuant, draining sinus tract over the left prepectoral pacemaker pocket; blood cultures are negative and TOE shows no lead vegetations.',
    medicalHistory: 'Generator box change performed 5 months ago; wound swab grows Staphylococcus epidermidis; afebrile, normal CRP 18 mg/L.',
    clinicalExamination: 'Afebrile 36.8°C, BP 132/76 mmHg, HR 64 bpm intrinsic sinus rhythm, 8 mm purulent erosion exposing the metallic pacemaker generator edge.',
    clinicalVignette:
      'A 73-year-old man (not pacemaker-dependent; intrinsic sinus rhythm 64 bpm) who underwent a dual-chamber pacemaker generator replacement 5 months ago presents with a draining sinus tract and hardware erosion exposing the metallic corner of the pulse generator. Blood cultures are negative and TOE reveals no visible lead vegetations. Under the 2023 ESC Infective Endocarditis Guidelines, what is the MOST appropriate definitive management?',
    investigations: [
      { label: 'Pocket & Imaging', value: 'Purulent sinus tract with exposed generator edge (definite pocket infection); neg blood cultures; no visible TOE lead vegetations', abnormal: true },
    ],
    options: [
      'Give 2 weeks of oral flucloxacillin and close the skin erosion surgically over the existing generator without removing hardware',
      'Remove the pulse generator ONLY, cap and abandon the 6-year-old transvenous leads in the pocket, and implant a new pacemaker on the right side',
      'Administer targeted intravenous antibiotics PLUS perform COMPLETE SYSTEM EXTRACTION (removal of the pulse generator AND ALL transvenous leads — Class I, Level B in 2023 ESC IE Guidelines!), even though blood cultures and TOE are negative, because bacterial biofilm tracks along the leads and partial removal/antibiotics alone fail in >70–90% of cases!',
      'Perform immediate open median sternotomy on cardiopulmonary bypass as first-line extraction for a non-vegetative pocket erosion',
      'Reimplant a new permanent transvenous pacemaker immediately in the same left pocket during the extraction procedure',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the 2023 ESC Infective Endocarditis Guidelines, **DEFINITE CIED POCKET INFECTION** (including generator erosion/exteriorization, purulent drainage, abscess, or sinus tract — EVEN WITH NEGATIVE BLOOD CULTURES AND ZERO VEGETATIONS ON TOE!) mandates **COMPLETE HARDWARE EXTRACTION (generator + ALL leads — Class I, Level B)** plus targeted antibiotics (~2 weeks for isolated pocket infection; 4–6 weeks if bacteraemia/lead IE)!\nWhy? Bacterial biofilm rapidly colonizes the entire intravascular lead insulation from the infected pocket — leaving leads behind ("capping/burying") or attempting antibiotic salvage alone results in **>70–100% infection relapse** and markedly higher 1-year mortality!\n- **Extraction route**: **Percutaneous transvenous lead extraction (TLE)** is first-line (Class I — reserving open surgical extraction for very large lead vegetations >20 mm or concomitant valve surgery).\n- **Reimplantation**: First reassess whether a device is still genuinely needed (~15–30% no longer need one!); if needed, implant on the **CONTRALATERAL side** (or leadless/epicardial) ONLY AFTER infection control (≥72 hours of negative blood cultures; ≥2 weeks if valvular vegetations)!',
    incorrectOptionExplanations: {
      '0': 'Closing skin over an exposed/eroded generator fails virtually 100% of the time due to established biofilm on the titanium can and leads.',
      '1': 'Abandoning infected leads inside the pocket guarantees persistent biofilm infection, sepsis, and eventual lead endocarditis — ALL hardware must come out!',
      '3': 'Percutaneous transvenous lead extraction (laser/mechanical sheath at an experienced centre) is Class I first-line, not open sternotomy, when there are no massive (>20 mm) vegetations.',
      '4': 'NEVER reimplant a new device inside an infected pocket or before infection clearance — always wait until cleared and implant on the CONTRALATERAL side (or leadless)!',
    },
    pathophysiology:
      'Coagulase-negative staphylococci form an antibiotic-impermeable glycocalyx biofilm along synthetic lead insulation migrating from the subcutaneous pocket into the central veins and right heart.',
    clinicalReasoning:
      'Exposed pacemaker generator + draining sinus tract = Definite CIED Pocket Infection (even with neg blood cultures & neg TOE!) -> Antibiotics + COMPLETE Transvenous Extraction of generator AND all leads (Class I, Level B) -> Reassess pacing need -> Contralateral reimplant after clearance!',
    clinicalManagementImplications:
      'Remember also: In a **pacemaker-dependent** patient with CIED infection requiring extraction, bridge safely with an **active-fixation externalized temporary pacemaker** (screw-in lead connected to an externalized generator taped to the chest wall) until contralateral permanent reimplantation!',
    examinationPearl:
      'CIED Pocket Infection / Hardware Erosion (even with negative blood cultures & negative TOE!): ALWAYS requires COMPLETE EXTRACTION of generator + ALL leads (Class I, Level B — transvenous first-line!) + antibiotics! NEVER cap/abandon infected leads or close skin over exposed hardware! Reimplant contralaterally ONLY after clearance!',
    commonExaminationTrap:
      'Attempting oral/IV antibiotics alone or removing only the generator while leaving the transvenous leads behind because TOE showed no vegetations.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0843',
    batchId: 'phase-7a-batch-17',
    title: 'DanGer Shock (microaxial flow pump Impella CP in STEMI cardiogenic shock) vs IABP-SHOCK II & ECLS-SHOCK (VA-ECMO)',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Mechanical circulatory support trials in AMI cardiogenic shock',
    learningObjective: 'Compare the three landmark AMI-cardiogenic shock MCS randomized trials: IABP-SHOCK II (IABP = neutral -> Class III routine use), ECLS-SHOCK (routine immediate VA-ECMO in all-comer AMI shock = neutral 30-day mortality with more bleeding/limb ischaemia), and DanGer Shock (Impella CP microaxial flow pump in strictly selected NON-comatose STEMI-CS patients = significantly REDUCED 180-day all-cause mortality [45.8% vs 58.5%, NNT ~8], though with higher bleeding, limb ischaemia, and RRT!).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old awake (non-comatose, NO out-of-hospital cardiac arrest) man presenting with anterior STEMI and classic LV-predominant cardiogenic shock (SBP 82 mmHg, lactate 4.8 mmol/L, LVEF 25%) undergoing primary PCI.',
    medicalHistory: 'No prior cardiac arrest/hypoxic brain injury, no mechanical complication (VSR/PMR excluded), normal RV function, adequate iliofemoral arteries (8 mm).',
    clinicalExamination: 'BP 82/52 mmHg on noradrenaline, HR 116 bpm, cool mottled skin, alert and oriented (GCS 15).',
    clinicalVignette:
      'A 64-year-old awake, alert (GCS 15, NO cardiac arrest) man presents with an acute anterior STEMI and LV-predominant cardiogenic shock (BP 82/52 mmHg, arterial lactate 4.8 mmol/L, LVEF 25%, normal RV function, no mechanical complication). Comparing the IABP-SHOCK II, ECLS-SHOCK, and DanGer Shock randomized trials, which statement accurately summarizes the trial evidence for mechanical circulatory support (MCS) in this specific patient?',
    investigations: [
      { label: 'AMI-CS Phenotype', value: 'Anterior STEMI + LV shock (LVEF 25%, lactate 4.8, GCS 15 / NO OHCA, normal RV, no VSR/PMR)', abnormal: true },
    ],
    options: [
      'Routine intra-aortic balloon pump (IABP) insertion is Class I, Level A recommended based on IABP-SHOCK II',
      'ECLS-SHOCK proved that routine immediate VA-ECMO in all-comer AMI cardiogenic shock cuts 30-day mortality in half with zero bleeding risk',
      'In the DanGer Shock trial (enrolling strictly selected NON-comatose STEMI cardiogenic shock patients with LVEF <45% and lactate ≥2.5 mmol/L, excluding OHCA coma and RV failure — matching this patient!), routine microaxial flow pump (Impella CP) support significantly REDUCED 180-day all-cause mortality (45.8% vs 58.5%, HR 0.74, NNT ~8) at the expense of higher moderate-to-severe bleeding, limb ischaemia, and renal replacement therapy — whereas routine IABP (IABP-SHOCK II) and routine all-comer VA-ECMO (ECLS-SHOCK) showed NO mortality benefit!',
      'DanGer Shock proved that Impella CP improves survival specifically in comatose post-OHCA patients and isolated RV infarction',
      'All mechanical circulatory support devices are strictly Class III contraindicated in every form of cardiogenic shock',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Mastering the triad of landmark AMI-Cardiogenic Shock RCTs is essential for postgraduate cardiology boards:\n1. **IABP-SHOCK II** (n=600): Routine IABP in AMI-CS produced **ZERO mortality benefit** at 30 days, 1 year, and 6 years -> **Class III** against routine IABP in uncomplicated AMI-CS (IABP remains useful ONLY in **mechanical complications** like acute MR/VSR as a bridge to surgery!).\n2. **ECLS-SHOCK** (n=420, 78% post-CPR!): Routine immediate VA-ECMO in unselected AMI-CS produced **ZERO 30-day mortality reduction** (47.8% vs 49.0%) while significantly increasing moderate-to-severe bleeding (23.4% vs 9.6%) and peripheral limb ischaemia (11.0% vs 3.8%) -> **Class III** against routine unselected VA-ECMO (reserve VA-ECMO selectively for refractory SCAI D/E shock, biventricular failure, or arrest!).\n3. **DanGer Shock** (n=360, strictly selected **STEMI-CS, LVEF <45%, lactate ≥2.5, EXCLUDING comatose OHCA & overt RV failure!**): **Impella CP microaxial flow pump** became the **FIRST MCS device in history to prove a statistically significant all-cause mortality reduction in an RCT** (**45.8% vs 58.5% at 180 days**, HR 0.74, p=0.04, NNT ~8!), though with markedly higher bleeding (21.8% vs 11.9%), limb ischaemia (5.6% vs 1.1%), and RRT (41.9% vs 26.7%) — earning a **Class IIa upgrade in 2025 ACC/AHA ACS Guidelines** for carefully selected STEMI-CS patients!',
    incorrectOptionExplanations: {
      '0': 'IABP-SHOCK II was completely NEUTRAL -> routine IABP in AMI-CS is Class III (not Class I)!',
      '1': 'ECLS-SHOCK was completely NEUTRAL for 30-day mortality (47.8% vs 49.0%) and MORE than doubled major bleeding and limb ischaemia!',
      '3': 'DanGer Shock specifically EXCLUDED comatose OHCA patients and overt RV failure — careful patient selection (awake STEMI-CS with predominant LV failure) was the key reason DanGer Shock succeeded where ECLS-SHOCK failed!',
      '4': 'Targeted MCS in selected refractory/STEMI-CS patients (DanGer Shock / 2025 ACC-AHA Class IIa) is life-saving when properly selected.',
    },
    pathophysiology:
      'A transvalvular microaxial flow pump (Impella CP) directly unloads the left ventricle (reducing LVEDP, wall stress, and myocardial O2 consumption while boosting systemic/coronary perfusion) without increasing LV afterload (unlike retrograde VA-ECMO).',
    clinicalReasoning:
      'Awake (GCS 15, NO OHCA) anterior STEMI + LV shock (LVEF 25%, lactate 4.8, normal RV) -> Textbook DanGer Shock phenotype! Compare: IABP-SHOCK II (neutral) | ECLS-SHOCK (neutral, 78% post-CPR) | DanGer Shock (Impella CP -> −12.7% absolute 180-d mortality, ↑bleeding/limb/RRT)!',
    clinicalManagementImplications:
      'Notice the critical complication vigilance required whenever Impella CP is deployed: strict ultrasound/fluoroscopy-guided femoral access, anticoagulation monitoring, haemolysis/haemoglobinuria checks (plasma-free Hb, LDH, positioning), and distal limb perfusion monitoring!',
    examinationPearl:
      'AMI-CS MCS Trial Triad: IABP-SHOCK II = NEUTRAL (Class III routine IABP!) | ECLS-SHOCK = NEUTRAL (↑bleeding/limb ischaemia!) | DanGer Shock (Impella CP in selected NON-comatose STEMI-CS, LVEF <45%, normal RV) = SIGNIFICANT 180-d MORTALITY REDUCTION (45.8% vs 58.5%, NNT ~8; ↑bleeding/limb/RRT; Class IIa ACC/AHA 2025)!',
    commonExaminationTrap:
      'Conflating ECLS-SHOCK (neutral, 78% post-OHCA) with DanGer Shock (positive in selected non-comatose STEMI-CS) or forgetting IABP is Class III for routine AMI-CS.',
    guidelineIds: [
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-danger-shock', 'study-iabp-shock-ii-2012'],
    relatedModuleLinks: ['haemodynamics', 'angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0844',
    batchId: 'phase-7a-batch-17',
    title: 'Acute Type A aortic dissection — immediate impulse-control (IV beta-blocker BEFORE vasodilator to HR <60 & SBP 100–120) and emergency surgical repair',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Acute aortic syndromes — Type A dissection emergency stabilization',
    learningObjective: 'Stabilize acute Stanford Type A aortic dissection immediately with IV beta-blocker FIRST (esmolol/labetalol) to drop HR <60 bpm and reduce dP/dt BEFORE adding a vasodilator (nicardipine/clevidipine) to target SBP 100–120 mmHg, strictly avoid anticoagulants/fibrinolysis, and transfer IMMEDIATELY for emergency open ascending aortic repair (Class I — ~1–2% hourly mortality untreated!).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 70,
    patientDemographics: '59-year-old man presenting with sudden maximal-onset tearing interscapular chest pain, right arm BP 196/104 mmHg, left arm BP 154/86 mmHg, HR 108 bpm, early diastolic aortic regurgitation murmur, and CT aortogram confirming Stanford Type A aortic dissection.',
    medicalHistory: 'Long-standing poorly controlled hypertension; ECG shows mild inferior ST depression (no fibrinolysis given).',
    clinicalExamination: 'BP 196/104 mmHg (right arm), HR 108 bpm, severe tearing chest/back pain, soft early diastolic decrescendo murmur.',
    clinicalVignette:
      'A 59-year-old man presents with sudden tearing chest pain radiating to the interscapular back, a 42 mmHg inter-arm systolic blood pressure differential (right arm 196/104 mmHg, left arm 154/86 mmHg), HR 108 bpm, and a new early diastolic murmur. Emergency CT aortography confirms an acute Stanford Type A aortic dissection extending from the aortic root to the iliac bifurcation. What is the MOST appropriate immediate medical stabilization sequence while activating the cardiac surgical team for emergency repair?',
    investigations: [
      { label: 'CT Aortography', value: 'Acute Stanford Type A (DeBakey I) aortic dissection from aortic root to iliacs', abnormal: true },
      { label: 'Vitals', value: 'Right arm BP 196/104 mmHg, HR 108 bpm, severe pain', abnormal: true },
    ],
    options: [
      'Administer IV sodium nitroprusside FIRST before beta-blockade to crash SBP to 90 mmHg immediately',
      'Give loading aspirin 300 mg, ticagrelor 180 mg, and IV unfractionated heparin while awaiting cardiac surgery',
      'Manage uncomplicated acute Type A dissection medically in ICU for 2 weeks before considering elective surgery',
      'Perform emergency transcatheter endovascular stent-grafting (TEVAR) across the aortic root',
      'Administer IV opioid analgesia AND initiate an IV BETA-BLOCKER FIRST (esmolol or labetalol) to reduce heart rate to <60 bpm and blunt ventricular dP/dt shear stress BEFORE adding an IV vasodilator (nicardipine/clevidipine) if SBP remains >120 mmHg (target SBP 100–120 mmHg), withhold all antithrombotics, and proceed IMMEDIATELY to emergency open cardiac surgical repair (Class I)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Acute Stanford Type A aortic dissection carries ~1–2% mortality PER HOUR if untreated (nearly 50% at 48 hours from free rupture/tamponade, coronary ostial occlusion, stroke, or acute severe AR!).\nImmediate Class I Sequence (2024 ESC PAAD & 2022 ACC/AHA Aortic Disease Guidelines):\n1. **IV opioid analgesia** (morphine/fentanyl — pain drives sympathetic surge!).\n2. **ANTI-IMPULSE THERAPY — IV BETA-BLOCKER FIRST!** (esmolol [ultrashort-acting, easily titratable] or labetalol — target **HR ≤60 bpm** to cut LV ejection velocity dP/dt!). **NEVER give a pure vasodilator (nitroprusside/nicardipine) BEFORE beta-blockade** — vasodilators trigger reflex tachycardia and increased dP/dt that RIPS THE INTIMAL FLAP FURTHER!\n3. **Add IV vasodilator SECOND** (nicardipine or clevidipine) ONLY if SBP stays >120 mmHg despite HR <60 (target **SBP 100–120 mmHg** — measure in the HIGHER-BP arm!).\n4. **EMERGENCY OPEN SURGERY (Class I, Level B)** immediately (NO anticoagulation/antiplatelets; if cardiac tamponade is present, avoid aggressive pericardiocentesis which spikes BP and causes fatal aortic rupture — go straight to the operating room!).',
    incorrectOptionExplanations: {
      '0': 'Giving a pure vasodilator (nitroprusside) BEFORE beta-blockade triggers reflex sympathetic tachycardia and increases aortic wall dP/dt shear stress, propagating the dissection catastrophically!',
      '1': 'Anticoagulants and potent antiplatelets cause fatal haemorrhage/tamponade in acute aortic dissection and worsen surgical bleeding.',
      '2': 'Medical management applies ONLY to UNCOMPLICATED Stanford Type B (descending) dissection; ALL acute Type A dissections require EMERGENCY SURGERY (Class I)!',
      '3': 'TEVAR is used for COMPLICATED Type B descending dissections, NOT standard ascending Type A dissections involving the aortic root/coronaries.',
    },
    pathophysiology:
      'Aortic dissection propagation is governed by the rate of systolic pressure rise (dP/dt) and peak systolic wall tension; blocking β1-mediated contractility and heart rate BEFORE lowering resistance minimizes intimal shear.',
    clinicalReasoning:
      'Acute Type A aortic dissection + BP 196/104 + HR 108 -> IV opioid + IV BETA-BLOCKER FIRST (esmolol/labetalol -> HR <60!) -> THEN IV vasodilator if needed (SBP 100–120) -> EMERGENCY OPEN SURGERY (Class I)!',
    clinicalManagementImplications:
      'Remember to measure and control blood pressure using the **HIGHER-PRESSURE ARM** (here the right arm at 196/104; the left subclavian is partially malperfused at 154/86 — controlling BP to the lower arm risks severe unrecognized aortic hypertension!).',
    examinationPearl:
      'Acute Type A Aortic Dissection: (1) IV Opioid + IV BETA-BLOCKER FIRST (HR <60, reduce dP/dt!) -> THEN IV nicardipine/clevidipine (SBP 100–120 in HIGHER-BP arm)! (2) NEVER vasodilator before beta-blocker! (3) EMERGENCY OPEN SURGERY (Class I)! (Uncomplicated Type B = medical; Complicated Type B = TEVAR!)',
    commonExaminationTrap:
      'Administering nitroprusside before beta-blockade (reflex tachycardia rips the flap!) or targeting blood pressure to the lower-reading malperfused arm.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0845',
    batchId: 'phase-7a-batch-17',
    title: 'Electrical storm (≥3 sustained VT/VF episodes in 24 h) — autonomic modulation (non-selective beta-blocker propranolol > metoprolol, deep sedation/stellate ganglion block) and urgent ablation',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Ventricular tachycardia electrical storm management',
    learningObjective: 'Manage VT/VF electrical storm (≥3 distinct sustained VA episodes in 24 h or incessant VT) using the 2022 ESC VA/SCD Guidelines: correct reversible triggers (ischaemia, K+/Mg2+), administer NON-SELECTIVE beta-blocker (propranolol proved superior to metoprolol in Chatzidou RCT!) plus IV amiodarone (Class I), apply deep sedation/intubation or left stellate ganglion block (Class IIb/IIa) to break sympathetic surge, reprogram ICD to prevent unnecessary shocks, and perform urgent catheter ablation for incessant/refractory scar VT (Class I).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '68-year-old man with ischaemic cardiomyopathy (LVEF 26%) and a dual-chamber ICD presenting with 9 appropriate ICD shocks in 6 hours for recurrent monomorphic VT (cycle length 340 ms) despite IV amiodarone and IV metoprolol.',
    medicalHistory: 'Prior anterior MI 8 years ago; acute ischaemia excluded (stable troponin, no ST elevation); serum K+ 4.4 mmol/L, Mg2+ 1.0 mmol/L; intensely anxious and diaphoretic after repeated shocks.',
    clinicalExamination: 'BP 108/68 mmHg between VT episodes, HR 96 bpm sinus, severe agitation/sympathetic surge.',
    clinicalVignette:
      'A 68-year-old man with old anterior MI (LVEF 26%) and an ICD presents with electrical storm (9 appropriate shocks over 6 hours for monomorphic VT at 176 bpm). Acute coronary occlusion and electrolyte abnormalities (K+ 4.4, Mg2+ 1.0 mmol/L) have been excluded. Despite IV amiodarone and IV metoprolol, he remains intensely agitated and continues having recurrent monomorphic VT bursts. Under the 2022 ESC VA/SCD Guidelines, which comprehensive escalation strategy is MOST effective?',
    investigations: [
      { label: 'ICD Interrogation', value: '9 appropriate shocks in 6 h for recurrent scar-related monomorphic VT (176 bpm) despite IV amiodarone + metoprolol', abnormal: true },
    ],
    options: [
      'Switch from β1-selective metoprolol to a NON-SELECTIVE beta-blocker (propranolol — proven superior to metoprolol in electrical storm!), provide deep sedation/anxiolysis (or general anaesthesia/intubation and percutaneous left stellate ganglion block for autonomic sympathetic denervation!), optimize ICD programming (extend detection time/maximize ATP) to halt shock-driven catecholamine surges, and perform URGENT catheter ablation of the scar-related monomorphic VT (Class I)!',
      'Administer intravenous flecainide 2 mg/kg bolus to suppress scar-related monomorphic VT',
      'Deactivate the ICD permanently without antiarrhythmic escalation or sedation',
      'Administer intravenous isoproterenol infusion to overdrive-suppress ischaemic scar monomorphic VT',
      'Perform immediate thrombolysis with tenecteplase because all electrical storms are caused by acute coronary thrombosis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Electrical storm (≥3 separate sustained VT/VF episodes within 24 hours, or incessant VT) becomes self-perpetuating via a vicious **shock -> pain/terror -> massive catecholamine surge -> more VT -> more shocks** cycle!\nEvidence-based escalation under the **2022 ESC VA/SCD Guidelines**:\n1. **Non-selective beta-blocker (PROPRANOLOL) + IV Amiodarone (Class I, Level B)**: In the randomized Chatzidou trial, oral propranolol (blocking BOTH β1 and presynaptic β2 myocardial norepinephrine release!) terminated VT storm **2.7× faster** and reduced recurrent shocks significantly more than β1-selective metoprolol!\n2. **Autonomic Sympathetic Blockade**: Immediate anxiolysis/deep sedation (midazolam/propofol/intubation — **Class I/IIa**) and **ultrasound-guided percutaneous Left Stellate Ganglion Block (LSGB)** or thoracic epidural anaesthesia (Class IIb/IIa) rapidly break refractory adrenergic VT storms!\n3. **ICD Reprogramming**: Maximize painless ATP bursts and prolong detection intervals (or temporarily suspend shock therapy ONLY under continuous bedside monitoring + external pads ready) to abort the catecholamine shock spiral!\n4. **Urgent Catheter Ablation**: **CLASS I, LEVEL B** for incessant VT or electrical storm due to scar-related monomorphic VT refractory to AADs!',
    incorrectOptionExplanations: {
      '1': 'Class IC agents (flecainide/propafenone) are strictly CLASS III HARM in ischaemic scar cardiomyopathy (CAST trial — proarrhythmic mortality)!',
      '2': 'Turning off the ICD without breaking the sympathetic storm and treating the VT substrate risks fatal un-terminated VT/VF.',
      '3': 'Isoproterenol is for BRUGADA storm or bradycardia-dependent Torsades de Pointes — NEVER ischaemic scar monomorphic VT (where β-stimulation catastrophically worsens storm)!',
      '4': 'Ischaemic scar-related monomorphic VT years after old MI is macro-reentry around chronic fibrotic scar, not acute coronary occlusion; fibrinolysis causes lethal bleeding.',
    },
    pathophysiology:
      'Repeated painful ICD shocks trigger massive sympathetic norepinephrine release via presynaptic β2 receptors, shortening refractory periods and promoting continuous macro-reentry around old infarct scar borders.',
    clinicalReasoning:
      'Old MI scar MMVT storm (9 shocks) refractory to amiodarone + metoprolol -> Switch metoprolol -> NON-SELECTIVE PROPRANOLOL + Deep sedation / Left Stellate Ganglion Block + optimize ICD ATP + URGENT Catheter Ablation (Class I)!',
    clinicalManagementImplications:
      'Always distinguish MONOMORPHIC scar VT storm (treat with propranolol + amiodarone + deep sedation/LSGB + urgent catheter ablation) from POLYMORPHIC VT/VF storm (hunt down acute coronary ischaemia, long-QT/hypokalaemia, or Brugada!).',
    examinationPearl:
      'Scar-Related Monomorphic VT Storm (2022 ESC): (1) NON-SELECTIVE beta-blocker (Propranolol > Metoprolol!) + IV Amiodarone (Class I)! (2) Deep sedation / Intubation / Left Stellate Ganglion Block (breaks adrenergic surge)! (3) Reprogram ICD to maximize ATP! (4) Urgent Catheter Ablation (Class I)! NEVER Class IC (flecainide)!',
    commonExaminationTrap:
      'Giving IV flecainide in ischaemic scar VT (CAST harm!), using isoproterenol (for Brugada/TdP, not scar VT!), or keeping β1-selective metoprolol instead of non-selective propranolol.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0846',
    batchId: 'phase-7a-batch-17',
    title: 'DOAC reversal agents & renal dosing (EHRA 2021) — idarucizumab (dabigatran), andexanet alfa / 4F-PCC (FXa inhibitors), and CrCl cut-offs',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Direct oral anticoagulant (DOAC) emergency reversal and pharmacokinetics',
    learningObjective: 'Match each DOAC with its specific emergency reversal agent for life-threatening bleeding (dabigatran -> idarucizumab 5 g IV [RE-VERSE AD]; apixaban/rivaroxaban -> andexanet alfa [ANNEXA-4 / ANNEXA-I] or 4-factor PCC when unavailable) and recall renal elimination hierarchy (dabigatran ~80% renal [contraindicated CrCl <30] vs apixaban ~27% renal [lowest renal clearance!]).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '76-year-old man on dabigatran 150 mg twice daily for AF who suffers an acute spontaneous intracerebral haemorrhage (GCS 11, last dabigatran dose 3 hours ago, thrombin time >150 s, diluted thrombin time markedly prolonged).',
    medicalHistory: 'Hypertension, CrCl 48 mL/min; no mechanical valve; CT brain shows 25 mL basal ganglia haemorrhage.',
    clinicalExamination: 'BP 168/94 mmHg, HR 82 bpm, GCS 11, left hemiparesis.',
    clinicalVignette:
      'A 76-year-old man taking dabigatran 150 mg twice daily for atrial fibrillation presents with an acute 25 mL basal ganglia intracerebral haemorrhage 3 hours after his morning dose. Coagulation studies show markedly prolonged aPTT and unmeasurably prolonged thrombin time (>150 s). Which emergency reversal agent is SPECIFICALLY indicated to immediately neutralize dabigatran?',
    investigations: [
      { label: 'Coagulation & Imaging', value: 'Acute ICH 3 h post-dabigatran; Thrombin Time >150 s (exquisitely sensitive to dabigatran!)', abnormal: true },
    ],
    options: [
      'Intravenous vitamin K 10 mg plus fresh frozen plasma (FFP)',
      'Intravenous andexanet alfa bolus and 2-hour infusion',
      'Intravenous protamine sulfate 50 mg slow bolus',
      'Intravenous IDARUCIZUMAB 5 g (two consecutive 2.5 g boluses — humanized monoclonal antibody fragment binding dabigatran with ~350× higher affinity than thrombin, achieving immediate complete reversal within minutes in RE-VERSE AD; plus strict systolic BP control <140 mmHg!)',
      'Oral activated charcoal alone without parenteral reversal because dabigatran cannot be reversed',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Each anticoagulant class has a specific pharmacology-matched reversal protocol (2021 EHRA Practical Guide on NOACs):\n- **Dabigatran (direct thrombin [IIa] inhibitor)**: **IDARUCIZUMAB 5 g IV** (2 × 2.5 g vials; RE-VERSE AD) — binds free and thrombin-bound dabigatran immediately (within minutes!) with zero prothrombotic effect! (Also note: **Thrombin Time [TT]** is exquisitely sensitive — a completely NORMAL TT rules out clinically relevant dabigatran levels! And dabigatran is dialyzable [~50–60% cleared] if idarucizumab is unavailable.)\n- **Apixaban / Rivaroxaban (direct Factor Xa inhibitors)**: **ANDEXANET ALFA** (recombinant modified Factor Xa decoy — ANNEXA-4 / ANNEXA-I; note ~10% thrombotic risk!) OR **4-factor Prothrombin Complex Concentrate (4F-PCC, 25–50 IU/kg)** when andexanet alfa is unavailable (also used for edoxaban!).\n- **Warfarin (VKA)**: **4F-PCC + IV Vitamin K 10 mg** (FFP is slower/inferior!).\n- **Unfractionated Heparin**: **Protamine sulfate** (1 mg per 100 IU UFH).',
    incorrectOptionExplanations: {
      '0': 'Vitamin K and FFP reverse warfarin (vitamin K-dependent factors), NOT dabigatran (a direct thrombin inhibitor).',
      '1': 'Andexanet alfa reverses Factor Xa inhibitors (apixaban/rivaroxaban) ONLY — it has ZERO activity against direct thrombin inhibitor dabigatran!',
      '2': 'Protamine reverses unfractionated heparin (and partially LMWH), NOT dabigatran.',
      '4': 'Activated charcoal helps only if ingestion was within ~2 hours (as an adjunct) and never replaces immediate IV idarucizumab for life-threatening ICH.',
    },
    pathophysiology:
      'Idarucizumab is a humanized Fab fragment structurally mimicking thrombin that binds dabigatran 1:1 with ~350-fold higher affinity than endogenous thrombin, instantly freeing thrombin to restore fibrin clot formation.',
    clinicalReasoning:
      'Life-threatening ICH on DABIGATRAN (3 h ago, TT >150 s) -> Specific reversal agent = IV IDARUCIZUMAB 5 g (2 × 2.5 g)! (Andexanet alfa / 4F-PCC = Factor Xa inhibitors!)',
    clinicalManagementImplications:
      'Also memorize EHRA 2021 renal clearance hierarchy: Dabigatran ~80% renal (contraindicated CrCl <30 mL/min!) > Edoxaban ~50% (also caution if CrCl >95 mL/min — reduced efficacy!) > Rivaroxaban ~35% > **Apixaban ~27%** (lowest renal clearance!).',
    examinationPearl:
      'DOAC Reversal Matrix (EHRA 2021): Dabigatran -> IDARUCIZUMAB 5 g IV (normal Thrombin Time rules out dabigatran; dialyzable!) | Apixaban/Rivaroxaban -> ANDEXANET ALFA (or 4F-PCC)! | Warfarin -> 4F-PCC + IV Vit K! | UFH -> Protamine! Renal clearance: Dabigatran 80% (stop CrCl <30) > Edoxaban 50% > Rivaroxaban 35% > Apixaban 27%!',
    commonExaminationTrap:
      'Giving andexanet alfa for dabigatran bleeding (wrong target — FXa vs IIa!) or giving vitamin K/FFP for a DOAC bleed.',
    guidelineIds: [
      { id: 'ehra-2021-noac-guide', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0847',
    batchId: 'phase-7a-batch-17',
    title: 'Left-to-right intracardiac shunt calculation (Qp:Qs oximetry formula) and step-up localization (SVC/RA -> RV -> PA)',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Oximetry shunt run and Qp:Qs calculation',
    learningObjective: 'Calculate Qp:Qs accurately using the Fick oximetry ratio [Qp:Qs = (SaO2 − MvO2) / (SpvO2 − SpaO2)], using Flamm formula for mixed venous saturation [MvO2 = (3 × SVC + 1 × IVC) / 4], localize shunt level from oxygen saturation step-ups (≥7% SVC->RA = ASD; ≥5% RA->RV = VSD; ≥5% RV->PA = PDA), and apply the Qp:Qs ≥1.5 threshold for haemodynamically significant shunting.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '36-year-old woman undergoing right heart catheterisation oximetry shunt run for unexplained right ventricular dilatation: SVC 70%, IVC 74%, RA 83%, RV 84%, PA 84%, systemic arterial SaO2 98%, assumed pulmonary venous SpvO2 98%.',
    medicalHistory: 'Normal resting PA pressure (mPAP 19 mmHg, PAWP 8 mmHg, PVR 1.3 WU).',
    clinicalExamination: 'Fixed wide splitting of S2, soft pulmonary ejection murmur.',
    clinicalVignette:
      'A 36-year-old woman with unexplained right ventricular enlargement and fixed splitting of S2 undergoes a diagnostic oximetry shunt run during right heart catheterisation: SVC saturation = 70%, IVC = 74%, RA = 83%, RV = 84%, PA = 84%, systemic arterial (SaO2) = 98%, and assumed pulmonary venous (SpvO2) = 98%. Using the Flamm mixed-venous formula [MvO2 = (3 × SVC + IVC) / 4], what are the shunt level and calculated Qp:Qs ratio?',
    investigations: [
      { label: 'Oximetry Shunt Run', value: 'SVC 70%, IVC 74% -> RA 83% -> RV 84% -> PA 84%; SaO2 98%, SpvO2 98%', abnormal: true },
    ],
    options: [
      'Ventricular-level shunt (VSD) with Qp:Qs = 1.2 (haemodynamically insignificant)',
      'Ductal-level shunt (PDA) with Qp:Qs = 3.5',
      'No intracardiac shunt (normal physiological streaming) with Qp:Qs = 1.0',
      'Atrial-level shunt (ASD) with Qp:Qs = 0.52 (predominantly right-to-left Eisenmenger shunt)',
      'Atrial-level left-to-right shunt (ASD / PAPVR — marked +12% step-up from mixed venous MvO2 71% to RA 83%!) with calculated Qp:Qs = (98 − 71) / (98 − 84) = 27 / 14 = 1.93 (≥1.5 -> haemodynamically significant shunt warranting closure!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Step 1 — Calculate Mixed Venous Saturation (Flamm Formula):\nMvO2 = (3 × SVC + 1 × IVC) / 4 = (3 × 70% + 74%) / 4 = (210 + 74) / 4 = 284 / 4 = **71%**!\nStep 2 — Localize the Step-Up:\nComparing MvO2 (71%) -> RA (83%) reveals a massive **+12% oxygen saturation step-up** at the **RIGHT ATRIAL LEVEL** (threshold ≥7% from SVC/MvO2 to RA -> **ASD or partial anomalous pulmonary venous return [PAPVR] / ruptured sinus of Valsalva to RA**!). Saturation stays flat thereafter (RA 83% -> RV 84% -> PA 84%), ruling out an additional VSD or PDA.\nStep 3 — Calculate Qp:Qs (Fick Shunt Equation — Hb and VO2 cancel out!):\nQp:Qs = (SaO2 − MvO2) / (SpvO2 − SpaO2)\n= (98 − 71) / (98 − 84) = **27 / 14 = 1.93**!\nBecause Qp:Qs ≥1.5 (1.93) with RV volume overload and low PVR (1.3 WU <3 WU), ASD closure is **CLASS I** indicated!',
    incorrectOptionExplanations: {
      '0': 'There is NO step-up from RA (83%) to RV (84%) — the step-up occurred from SVC/MvO2 (71%) into the RA (83%), localizing the shunt to the ATRIAL level (not VSD), and Qp:Qs is 1.93 (not 1.2).',
      '1': 'There is NO step-up from RV (84%) to PA (84%), excluding a PDA, and 27/14 = 1.93 (not 3.5).',
      '2': 'A +12% jump from MvO2 (71%) to RA (83%) far exceeds the ≥7% diagnostic threshold for an atrial-level shunt.',
      '3': 'Inverting the numerator and denominator [(98−84)/(98−71) = 14/27 = 0.52] is a classic formula reversal error — remember pulmonary flow Qp has the SMALLER O2 difference (denominator!) because oxygenated blood dilutes the PA!',
    },
    pathophysiology:
      'Oxygenated left atrial blood (~98%) shunts across an atrial septal defect into deoxygenated right atrial blood (~71%), raising RA/RV/PA saturation to 84% and nearly doubling pulmonary blood flow relative to systemic flow.',
    clinicalReasoning:
      'Flamm MvO2 = (3×70 + 74)/4 = 71%. Step-up 71% -> RA 83% (+12% ≥7%) = Atrial shunt (ASD/PAPVR)! Qp:Qs = (98−71)/(98−84) = 27/14 = 1.93 (≥1.5 significant)!',
    clinicalManagementImplications:
      'Remember the three step-up cut-offs for boards: **≥7%** SVC/MvO2 -> RA (ASD/PAPVR) | **≥5%** RA -> RV (VSD) | **≥5%** RV -> PA (PDA)! Always look for PAPVR (sinus venosus ASD!) on CMR/CT when RA step-up occurs without a clear secundum ASD on TTE!',
    examinationPearl:
      'Oximetry Shunt Formulas: Flamm MvO2 = (3×SVC + IVC)/4 | Qp:Qs = (SaO2 − MvO2) / (SpvO2 − SpaO2) (remember: Left-to-Right shunt makes Qp:Qs >1 -> BIG difference on top, SMALL difference on bottom!). Step-ups: ≥7% RA (ASD) | ≥5% RV (VSD) | ≥5% PA (PDA)!',
    commonExaminationTrap:
      'Inverting the Qp:Qs fraction (putting PA difference on top instead of bottom) or taking a simple average of SVC and IVC instead of weighting SVC 3:1 (Flamm formula).',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0848',
    batchId: 'phase-7a-batch-17',
    title: 'Mitral stenosis invasive haemodynamics — LV-PAWP transmitral gradient pitfalls (phase delay & over-damping) and Wilkins score for percutaneous mitral commissurotomy (PMC)',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive mitral stenosis assessment and PAWP pitfalls',
    learningObjective: 'Recognize that substituting PAWP for true left atrial pressure systematically OVERESTIMATES the transmitral diastolic gradient in mitral stenosis unless corrected for pulmonary-capillary phase delay (~50–100 ms shift aligning PAWP v-wave peak with LV downslope) and verified for non-damped wedge tracing, and recall Gorlin mitral valve constant (37.7 vs 44.3 for aortic valve).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old woman with rheumatic mitral stenosis (echo mean gradient 8 mmHg, MVA 1.4 cm²) undergoing cardiac catheterisation where uncorrected simultaneous LV and PAWP tracings show an apparent mean transmitral gradient of 15 mmHg.',
    medicalHistory: 'Sinus rhythm HR 72 bpm; PAWP waveform peak v-wave is visibly shifted 80 ms to the RIGHT of the descending limb of the LV pressure curve.',
    clinicalExamination: 'BP 120/74 mmHg, HR 72 bpm, opening snap and mid-diastolic rumble.',
    clinicalVignette:
      'A 58-year-old woman with rheumatic mitral stenosis (transthoracic echo mean gradient 8 mmHg, MVA 1.4 cm²) undergoes simultaneous LV and pulmonary arterial wedge pressure (PAWP) catheterisation. Without waveform alignment, the computer reports a mean diastolic transmitral gradient of 15 mmHg, and visual inspection shows the peak of the PAWP v-wave sits 80 ms to the RIGHT of the descending limb of the LV pressure curve (instead of bisected by it). What explains this discrepancy and how should it be corrected?',
    investigations: [
      { label: 'Simultaneous LV–PAWP Tracing', value: 'Echo mean gradient 8 mmHg vs uncorrected LV–PAWP gradient 15 mmHg; PAWP v-wave delayed 80 ms right of LV downslope', abnormal: true },
    ],
    options: [
      'Echo Doppler always underestimates mitral stenosis gradients by 50%; the true transmitral gradient is 15 mmHg',
      'PAWP phase delay artificially UNDERESTIMATES the transmitral gradient, meaning true stenosis is even more severe than 15 mmHg',
      'Zero-leveling the PAWP transducer 10 cm higher than the mid-thorax fixes phase delay automatically',
      'Transmission of left atrial pressure retrograde through the pulmonary veins and capillaries introduces a ~50–100 ms PHASE DELAY (shifting the PAWP v-wave rightward of the LV downslope), which artificially widens the diastolic shaded area and OVERESTIMATES the true transmitral gradient! Shift the PAWP tracing leftward until the LV descending limb bisects the peak of the PAWP v-wave (or measure direct transseptal LA pressure if doubt persists!)',
      'Administer IV atropine to raise heart rate to 130 bpm to eliminate pulmonary capillary phase delay',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'When using **PAWP as a surrogate for true Left Atrial pressure** during simultaneous LV–PAWP mitral stenosis catheterisation, two classic technical artefacts systematically **OVERESTIMATE** the transmitral gradient:\n1. **PHASE DELAY (~50–100 ms)**: Pressure waves travelling backward from the LA through compliant pulmonary veins/capillaries and a fluid-filled catheter arrive LATE — shifting the PAWP v-wave **rightward** of the LV descending limb and artificially enlarging the diastolic pressure-difference area (here inflating 8 mmHg -> 15 mmHg!). **Correction**: Properly align (shift leftward) the PAWP curve so that the descending limb of the LV tracing **bisects the peak of the PAWP v-wave** (and verify true wedging via wedge oximetry >95% if doubtful — or obtain direct **transseptal LA pressure** when exact surgical/PMC decision hinges on it!).\n2. **OVER-DAMPED PAWP TRACING**: Blunts the early diastolic y-descent, also falsely elevating apparent transmitral gradient!\n(Note: Tachycardia [option 4] increases REAL transmitral gradient by shortening diastolic filling period — it worsens gradient, never fixes phase delay!)',
    incorrectOptionExplanations: {
      '0': 'Uncorrected PAWP–LV tracings systematically OVERESTIMATE (not echo underestimating) the transmitral gradient by ~3–7 mmHg due to phase delay and damping.',
      '1': 'Exact opposite! Rightward phase delay of PAWP artificially OVERESTIMATES the transmitral gradient (making moderate MS look falsely severe!).',
      '2': 'Transducer height alters hydrostatic pressure offset, NOT temporal phase delay.',
      '4': 'Raising heart rate with atropine shortens diastole and quadruples the flow-dependent gradient — worsening haemodynamics without correcting phase delay.',
    },
    pathophysiology:
      'Retrograde transmission of left atrial pressure waves through the pulmonary venous-capillary bed delays arrival at the wedged PA catheter tip by ~50–100 ms relative to direct LV pressure transduction.',
    clinicalReasoning:
      'Echo MV gradient 8 mmHg vs uncorrected LV-PAWP 15 mmHg + PAWP v-wave shifted 80 ms right of LV downslope -> Classic PAWP phase-delay artefact OVERESTIMATING transmitral gradient -> Shift PAWP leftward so LV downslope bisects v-wave peak (or direct transseptal LA pressure)!',
    clinicalManagementImplications:
      'Also remember percutaneous mitral commissurotomy (PMC) contraindications: **LA appendage thrombus**, **>mild (>1+/2+) mitral regurgitation**, **severe bicommissural calcification**, or concomitant severe aortic/tricuspid/CAD requiring open surgery!',
    examinationPearl:
      'Invasive Mitral Stenosis Trap: Uncorrected PAWP phase delay (~50–100 ms rightward shift of v-wave) & over-damping artificially OVERESTIMATE the transmitral gradient! Fix: Shift PAWP leftward so LV downslope bisects the PAWP v-wave peak (or direct transseptal LA pressure)! Gorlin constant: Mitral = 37.7 (Aortic = 44.3)!',
    commonExaminationTrap:
      'Thinking PAWP phase delay underestimates mitral stenosis gradient, or accepting an unaligned LV-PAWP gradient of 15 mmHg as proof of severe MS.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0849',
    batchId: 'phase-7a-batch-17',
    title: 'Coronary pressure-wire haemodynamics — ventricularization vs catheter damping, drift check, and FFR vs resting non-hyperaemic indices (iFR/RFR/dPR)',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive coronary physiology (FFR and NHPR technical pitfalls)',
    learningObjective: 'Identify and correct invasive coronary pressure-wire artefacts: aortic pressure waveform damping/ventricularization from deep ostial catheter engagement (causes falsely HIGH FFR -> misses true ischaemia; disengage guide catheter and flush/use IV adenosine!), verify zero signal drift on pullback (≤0.02), and know cut-offs (FFR ≤0.80; resting NHPR iFR/RFR/dPR ≤0.89).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '65-year-old man undergoing FFR assessment of an angiographically tight 70% ostial RCA stenosis using a 6 Fr guiding catheter with side holes; upon engaging the RCA ostium, the aortic pressure (Pa) waveform loses its dicrotic notch and falls sharply in diastole ("ventricularization").',
    medicalHistory: 'Typical CCS class III angina; measured FFR with engaged catheter reads 0.86.',
    clinicalExamination: 'BP 130/74 mmHg, HR 66 bpm, stable in cath lab.',
    clinicalVignette:
      'A 65-year-old man with typical exertional angina undergoes FFR assessment of a 70% ostial RCA stenosis using a guiding catheter with side holes. Upon deep engagement of the RCA ostium, the aortic pressure tracing (Pa) drops sharply in diastole and loses its dicrotic notch ("ventricularization"), and the calculated FFR during intracoronary adenosine reads 0.86. How does ostial catheter ventricularization/damping affect measured FFR, and what is the MANDATORY technical correction?',
    investigations: [
      { label: 'Coronary Pressure Tracing', value: 'Pa tracing shows diastolic pressure drop + loss of dicrotic notch ("ventricularization"); side-hole guide engaged in ostial RCA; apparent FFR 0.86', abnormal: true },
    ],
    options: [
      'Catheter damping/ventricularization artificially LOWERS Pa (denominator of Pd/Pa) AND side holes leak intracoronary adenosine into the aorta — BOTH errors cause a FALSELY ELEVATED FFR (0.86 -> risking FALSE NEGATIVE deferral of true ischaemia!); disengage the guide catheter completely out of the ostium into the aortic sinus, avoid side-hole guides (or use INTRAVENOUS adenosine infusion!), re-measure FFR, and always verify zero drift (±0.02) on wire pullback!',
      'Catheter ventricularization artificially LOWERS measured FFR (false positive), so 0.86 definitively excludes ischaemia',
      'Side-hole guiding catheters are mandatory for intracoronary adenosine FFR because they double intracoronary drug delivery',
      'Equalize Pd to Pa while the pressure sensor is positioned distal to the ostial RCA stenosis',
      'Switch from FFR to resting iFR while keeping the ventricularized catheter wedged tightly in the RCA ostium',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Remember the basic fraction **FFR = Pd / Pa** during maximal hyperaemia:\n1. **OSTIAL CATHETER DAMPING / VENTRICULARIZATION**: When the guide catheter wedges into an ostial lesion (ostial RCA or ostial LM), **aortic pressure (Pa — the DENOMINATOR!) drops artificially**, while obstructive guide presence may also alter flow — lowering the denominator **Pa** produces a **FALSELY ELEVATED (FALSE-NEGATIVE) FFR** (making a truly ischaemic lesion read 0.86 and get wrongly deferred!).\n2. **SIDE-HOLE GUIDE CATHETER TRAP**: Side holes mask ostial ischaemia/damping on Pa AND allow **intracoronary adenosine** boluses to leak straight out into the aorta, preventing maximal hyperaemia -> ALSO produces a **FALSELY ELEVATED FFR**!\n3. **MANDATORY TECHNICAL CORRECTIONS**:\n   - Use a non-side-hole guide (or switch to **INTRAVENOUS adenosine infusion** 140 µg/kg/min when assessing ostial lesions!)\n   - **DISENGAGE the guide catheter** from the coronary ostium into the aortic sinus during hyperaemic measurement so true undamped aortic Pa is recorded and the ostial lesion is not obstructed by the catheter!\n   - Equalize Pd/Pa strictly at the **catheter tip in the aorta** (NEVER distal to a stenosis!) and perform a **pullback drift check** at the end (acceptable drift ≤0.02; if >0.02, re-equalize and repeat!).',
    incorrectOptionExplanations: {
      '1': 'Lowering the denominator Pa (Pd/Pa) raises — NOT lowers — the ratio, creating a dangerous FALSE-NEGATIVE FFR!',
      '2': 'Side-hole catheters LEAK intracoronary adenosine into the aorta, causing submaximal hyperaemia and FALSE-NEGATIVE FFR; use IV adenosine for ostial lesions!',
      '3': 'Equalizing distal to the stenosis sets the pressure gradient to zero, invalidating the entire measurement! Always equalize in the undamped proximal vessel/aorta at the guide tip.',
      '4': 'A wedged/ventricularized guide catheter invalidates resting NHPR (iFR/RFR) just as severely as FFR — you MUST disengage the guide catheter!',
    },
    pathophysiology:
      'Wedge engagement of a guiding catheter into an ostial stenosis creates a closed-end chamber whose diastolic pressure mimics LV diastolic collapse ("ventricularization"), distorting the Pa denominator and impairing myocardial perfusion.',
    clinicalReasoning:
      'Ostial RCA + Pa ventricularization + side-hole guide + IC adenosine -> Pa artificially LOW + submaximal hyperaemia -> FALSELY HIGH (false-negative!) FFR -> Disengage guide into aortic sinus + use IV adenosine + verify zero drift on pullback!',
    clinicalManagementImplications:
      'Also remember **caffeine intake** (<12–24 h) antagonizes adenosine A2A receptors -> submaximal hyperaemia -> **falsely HIGH (false-negative) FFR** (switch to papaverine or resting NHPR [iFR/RFR ≤0.89] if recent caffeine)!',
    examinationPearl:
      'FFR Pitfalls Giving FALSE-NEGATIVE (Falsely HIGH) FFR: (1) Damped/ventricularized Pa (disengage guide!) | (2) Side-hole guide with IC adenosine (use IV adenosine!) | (3) Recent caffeine / submaximal hyperaemia | (4) Elevated central venous pressure (RA pressure ignored) | (5) Acute culprit MI microvascular stunning! Cut-offs: FFR ≤0.80 | iFR/RFR/dPR ≤0.89!',
    commonExaminationTrap:
      'Believing Pa damping causes a falsely low FFR (when lowering the denominator Pa actually causes a falsely HIGH/false-negative FFR!) or using IC adenosine through a side-hole guide.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0850',
    batchId: 'phase-7a-batch-17',
    title: 'Exercise right heart catheterisation for occult HFpEF — diagnostic PAWP ≥25 mmHg and ΔPAWP/ΔCO slope >2.0 mmHg/L/min (ERS 2017 / HFA-ESC 2019)',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive exercise haemodynamics for occult HFpEF and exercise PH',
    learningObjective: 'Diagnose occult (early-stage) HFpEF on supine bicycle exercise right heart catheterisation when resting PAWP is normal (≤15 mmHg) using validated invasive exercise thresholds: peak exercise PAWP ≥25 mmHg AND/OR ΔPAWP/ΔCO slope >2.0 mmHg/L/min (and recognize Exercise PH as ΔmPAP/ΔCO slope >3.0 mmHg/L/min under 2022 ESC/ERS PH Guidelines!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old woman with unexplained exertional dyspnoea, BMI 33 kg/m², normal resting NT-proBNP (110 pg/mL), normal resting echocardiogram (LVEF 64%, E/e′ 9), undergoing supine bicycle exercise right heart catheterisation.',
    medicalHistory: 'Resting RHC: mPAP 17 mmHg, PAWP 11 mmHg, CO 5.0 L/min. At peak exercise (60 W): mPAP 44 mmHg, PAWP 31 mmHg, CO 10.0 L/min.',
    clinicalExamination: 'BP 136/80 mmHg at rest, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 64-year-old woman with obesity (BMI 33 kg/m²) and limiting exertional dyspnoea has normal resting NT-proBNP (110 pg/mL) and an indeterminate resting echocardiogram (LVEF 64%, E/e′ 9). She undergoes supine bicycle exercise right heart catheterisation:\n- Rest: mPAP 17 mmHg, PAWP 11 mmHg, CO 5.0 L/min.\n- Peak exercise (60 W): mPAP 44 mmHg, PAWP 31 mmHg, CO 10.0 L/min.\nCalculate her ΔPAWP/ΔCO and ΔmPAP/ΔCO slopes and determine the definitive diagnosis under the 2022 ESC/ERS PH and HFA-ESC HFpEF guidelines.',
    investigations: [
      { label: 'Exercise RHC Rest -> Peak', value: 'Rest: mPAP 17, PAWP 11, CO 5.0 -> Peak: mPAP 44, PAWP 31, CO 10.0 (ΔCO = +5.0 L/min)', abnormal: true },
    ],
    options: [
      'Normal physiological exercise response because resting PAWP is ≤15 mmHg and NT-proBNP is <125 pg/mL',
      'Pre-capillary exercise pulmonary arterial hypertension (Group 1 PAH) because mPAP rose to 44 mmHg',
      'Deconditioning without cardiac limitation because cardiac output doubled from 5.0 to 10.0 L/min',
      'Inadequate exercise effort requiring saline fluid bolus of 3 litres before diagnosing HFpEF',
      'Definitive OCCULT HFpEF (with post-capillary exercise PH!) — confirmed by BOTH peak exercise PAWP 31 mmHg (≥25 mmHg!) AND ΔPAWP/ΔCO slope = (31 − 11) / (10 − 5) = 4.0 mmHg/L/min (>2.0 mmHg/L/min!), driving the elevated ΔmPAP/ΔCO slope = (44 − 17) / 5 = 5.4 mmHg/L/min (>3.0 mmHg/L/min; exercise PVR remained low at [44−31]/10 = 1.3 WU)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Up to 30–40% of early-stage / obesity-phenotype **HFpEF** patients have completely NORMAL resting PAWP (≤15 mmHg) and normal resting NT-proBNP (adipose clearance suppresses NT-proBNP!) — making **INVASIVE EXERCISE RIGHT HEART CATHETERISATION** the gold-standard diagnostic test when non-invasive testing is equivocal!\nExact Calculations & Guideline Thresholds:\n1. **Peak Exercise PAWP**: **31 mmHg** (**≥25 mmHg** = GOLD-STANDARD diagnostic cut-off for occult HFpEF!)\n2. **ΔPAWP / ΔCO slope**: (31 − 11) / (10.0 − 5.0) = 20 / 5.0 = **4.0 mmHg/L/min** (threshold **>2.0 mmHg/L/min** confirms abnormal LV diastolic reserve / post-capillary HFpEF!)\n3. **ΔmPAP / ΔCO slope**: (44 − 17) / (10.0 − 5.0) = 27 / 5.0 = **5.4 mmHg/L/min** (2022 ESC/ERS PH Guidelines reintroduced **Exercise PH = ΔmPAP/ΔCO >3.0 mmHg/L/min**!)\n4. **Pre- vs Post-capillary differentiation during exercise**: Because **ΔPAWP/ΔCO is 4.0 (>2.0)** and peak exercise PVR is normal at **(44 − 31) / 10.0 = 1.3 WU**, the exercise PH is driven purely by **POST-CAPILLARY OCCULT HFpEF** (NOT pre-capillary PAH)!',
    incorrectOptionExplanations: {
      '0': 'Normal resting PAWP (11 mmHg) and normal NT-proBNP (110 pg/mL in obesity BMI 33!) do NOT rule out HFpEF — peak exercise PAWP 31 mmHg (≥25) and ΔPAWP/ΔCO 4.0 (>2.0) are definitively diagnostic!',
      '1': 'Although mPAP jumped to 44 mmHg (ΔmPAP/ΔCO = 5.4 > 3.0), PAWP surged to 31 mmHg (ΔPAWP/ΔCO = 4.0 > 2.0) with low peak PVR (1.3 WU) — proving POST-CAPILLARY occult HFpEF, NOT pre-capillary PAH!',
      '2': 'Doubling cardiac output to 10 L/min proves adequate exercise effort — normal hearts achieve CO 10 L/min with PAWP staying <20–25 mmHg (ΔPAWP/ΔCO <2.0)!',
      '3': 'Fluid challenge (500 mL saline over 5 min -> PAWP ≥18 mmHg) is only an alternative when bicycle exercise is impossible (and never 3 litres!).',
    },
    pathophysiology:
      'Stiff, non-compliant HFpEF myocardium accommodates normal resting venous return at normal PAWP, but when exercise doubles venous return and heart rate shortens diastole, LVEDP and PAWP skyrocket ≥25 mmHg, causing acute exertional dyspnoea and pulmonary congestion.',
    clinicalReasoning:
      'Rest -> Peak: PAWP 11 -> 31 (≥25!), ΔPAWP/ΔCO = 20/5 = 4.0 (>2.0!), ΔmPAP/ΔCO = 27/5 = 5.4 (>3.0!), Peak PVR = 13/10 = 1.3 WU -> Definitive Occult HFpEF with Post-Capillary Exercise PH!',
    clinicalManagementImplications:
      'Always remember the two diagnostic numbers for boards: **Occult HFpEF** = Exercise PAWP ≥25 mmHg OR ΔPAWP/ΔCO >2.0 mmHg/L/min (or 500 mL fluid challenge PAWP ≥18 mmHg) | **2022 ESC/ERS Exercise PH** = ΔmPAP/ΔCO >3.0 mmHg/L/min!',
    examinationPearl:
      'Exercise RHC Thresholds (2022 ESC/ERS & HFA-ESC): Occult HFpEF = Peak PAWP ≥25 mmHg AND/OR ΔPAWP/ΔCO >2.0 mmHg/L/min (Saline bolus 500 mL/5 min -> PAWP ≥18 mmHg)! Exercise PH = ΔmPAP/ΔCO >3.0 mmHg/L/min! Always check obesity-suppressed NT-proBNP trap!',
    commonExaminationTrap:
      'Misdiagnosing post-capillary exercise PH (PAWP 31, ΔPAWP/ΔCO 4.0) as pre-capillary PAH because mPAP reached 44 mmHg, or ruling out HFpEF based on normal resting PAWP and NT-proBNP in obesity.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ers-2017-exercise-haemodynamics', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),
];
