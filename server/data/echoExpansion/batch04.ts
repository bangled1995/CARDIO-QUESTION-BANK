import type { CardiologyEchoQuestionRecord } from '../../../src/types/echoQuestions.ts';
import { buildEchoExpansionQuestion } from './echoExpansionHelpers.ts';

/**
 * Phase 7C Echocardiography Masterclass Expansion — Batch 04 (14 questions: ECHO-EXP-043 to ECHO-EXP-056)
 * Categories: Diastolic function (6 -> 15/15 = 20/20!) & Valvular heart disease (8/30)
 */
export const ECHO_EXPANSION_BATCH_04: CardiologyEchoQuestionRecord[] = [
  buildEchoExpansionQuestion({
    num: 43,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Cardiac Transplant Allograft Diastology — Why Donor-Recipient Atrial Asynchrony, Sinus Tachycardia & Biatrial Remnant Alter Filling Metrics',
    category: 'Heart failure',
    subcategory: 'Post-transplant diastolic evaluation',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '54-year-old male 18 months post-orthotopic heart transplantation with resting HR 96 bpm and mild dyspnoea',
    medicalHistory: 'Bicaval orthotopic heart transplant 18 months ago; baseline mild concentric LVH; undergoing surveillance TTE.',
    clinicalExamination: 'BP 134/82 mmHg, HR 96 bpm (denervated allograft), mild ankle oedema.',
    investigations: [{ parameter: 'Allograft TTE Diastology', siValue: 'E/A = 2.1 (tall E, small A), resting HR 96 bpm; serial comparison shows NEW drop in lateral e′ from 11 -> 6 cm/s, NEW shortening of IVRT from 82 -> 55 ms, and NEW fall in GLS from −19% -> −14%' }],
    clinicalVignette:
      'A 54-year-old man 18 months after orthotopic heart transplantation has a resting **E/A ratio of 2.1** (often seen even in normal young donor hearts with elevated resting HR 95–100 bpm and biatrial/bicaval anastomosis!). However, compared against his **6-month post-transplant baseline study**, his **e′ dropped sharply (11 -> 6 cm/s)**, **IVRT shortened (82 -> 55 ms)**, and **GLS fell (−19% -> −14%)**. What is the cardinal rule of **post-transplant diastolic surveillance** per **2025 ASE Diastolic Function Guidelines**?',
    options: [
      'An E/A ratio >2.0 on a single isolated post-transplant echo proves irreversible Grade III rejection regardless of baseline',
      '**Single absolute diastolic values (especially E/A >2.0 and enlarged biatrial LAVI) have LOW specificity after heart transplant** because young donor hearts, resting vagal denervation tachycardia, and surgical atrial cuffs distort E/A and LAVI! Therefore, **SERIAL CHANGE FROM THE PATIENT’S OWN POST-TRANSPLANT BASELINE** (new drop in **e′**, new shortening of **IVRT/DT**, new rise in **E/e′** or **TRV**, and **new decline in GLS**!) is the key red flag triggering urgent evaluation for **Acute Cellular/Antibody-Mediated Rejection** or **Cardiac Allograft Vasculopathy (CAV)**!',
      'Denervated transplant hearts cannot develop diastolic dysfunction or restrictive physiology',
      'LAVI >34 mL/m² is always pathological even after biatrial anastomosis',
      'Always use Valsalva manoeuvre alone to exclude acute cellular rejection',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Normal young donor hearts routinely exhibit tall E waves and E/A >=2.0 even with completely normal filling pressures and zero rejection!',
      'Correct: Per **ASE 2025**, absolute E/A and LAVI have poor specificity post-transplant -> **SERIAL COMPARISON AGAINST THE PATIENT’S OWN BASELINE** (falling e′, shortening IVRT/DT, rising E/e′/TRV, dropping GLS!) triggers workup for **acute rejection or CAV**!',
      'Incorrect: Acute rejection (oedema/infiltrate) and CAV (microvascular ischaemia/fibrosis) classically present FIRST with acute diastolic stiffening and falling GLS before LVEF declines!',
      'Incorrect: Biatrial anastomosis inherently creates a large "snowman" LA cuff (LAVI >34 mL/m² is expected chronically without elevated LAP!).',
      'Incorrect: Echo cannot replace endomyocardial biopsy / donor-derived cell-free DNA / coronary angiography for confirming rejection or CAV.',
    ],
    correctAnswerExplanation:
      'Post-heart transplant echocardiography has unique physiological rules (**2025 ASE Diastolic Function Guidelines**):\n1. **Why Isolated Values Mislead**: Resting denervated sinus tachycardia (90–105 bpm), youthful donor supranormal suction (tall E -> E/A >2.0!), and surgical atrial cuffs (dilated LAVI, blunted A wave) make single-snapshot diastology non-specific.\n2. **The Golden Rule = SERIAL BASELINE COMPARISON**: Every patient establishes their own post-transplant "normal baseline" at 3–6 months. **New serial worsening** — **new drop in TDI e′/s′**, **new shortening of IVRT/DT (>15–20%)**, **new rise in E/e′ or TRV**, **new pericardial effusion**, or **new drop in GLS (>10–15% relative)** — demands urgent evaluation for **Acute Rejection** (biopsy/dd-cfDNA) or **Cardiac Allograft Vasculopathy (CAV)** (coronary angiography/IVUS/dobutamine stress echo)!',
    pathophysiology:
      'Lymphocytic/antibody-mediated rejection causes acute myocardial interstitial oedema that stiffens LV compliance and blunts longitudinal excursion (falling e′ & GLS, shortening IVRT) well before LVEF drops.',
    diagnosticReasoningPathway:
      'Compare today’s e′, IVRT, DT, E/e′, TRV, and GLS directly against the patient’s own stable post-transplant baseline -> if acute deterioration, notify transplant team immediately for rejection/CAV workup.',
    clinicalManagementImplications:
      'Enables early detection of potentially fatal acute rejection or silent cardiac allograft vasculopathy (denervated patients rarely feel typical angina!).',
    examinationPearl:
      '**Heart Transplant Diastology**: Isolated E/A >2.0 & big LAVI are often NORMAL! Always track **SERIAL CHANGE FROM BASELINE** (new drop in **e′ / GLS**, new shortening of **IVRT / DT**, new pericardial effusion -> suspect **Rejection or CAV**)!',
    commonExaminationTrap:
      'Reporting "Grade III restrictive failure" in a completely healthy young donor allograft purely from an isolated E/A ratio of 2.1.',
    guidelineComparisonNotes:
      '2025 ASE Diastolic Function Guidelines dedicate a specific section to cardiac transplant diastology emphasising serial baseline comparison and GLS.',
    limitationsOfSingleViewOrData:
      'Normal resting echo never excludes mild-to-moderate acute rejection or early CAV — routine biopsy/biomarker/angiographic surveillance protocols remain essential.',
    guidelineIds: ['ase-2025-diastolic-function', 'eacvi-ase-2015-strain-standardization'],
  }),

  buildEchoExpansionQuestion({
    num: 44,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Mitral E-Wave Deceleration Time (DT) & Colour M-Mode Flow Propagation Velocity (Vp) — Physiological Interpretation Across Diastolic Grades',
    category: 'Heart failure',
    subcategory: 'Deceleration time and flow propagation',
    difficulty: 'Advanced',
    questionType: 'Pathophysiology and mechanism',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '66-year-old male 4 days post-large anterior STEMI with LVEF 32% and short mitral DT of 118 ms',
    medicalHistory: 'Large anterior STEMI post-PCI; resting E/A = 2.4, mitral E deceleration time (DT) = 118 ms (<140 ms).',
    clinicalExamination: 'BP 106/66 mmHg, HR 88 bpm, S3 gallop, mild basal crackles.',
    investigations: [{ parameter: 'Mitral Inflow DT', siValue: 'E/A = 2.4, E-wave Deceleration Time = 118 ms (<140 ms — markedly shortened restrictive filling!)' }],
    clinicalVignette:
      'Four days after a large anterior STEMI (LVEF 32%), a patient’s transmitral **E-wave Deceleration Time (DT)** measures **118 ms** (<140 ms) with an E/A ratio of 2.4. What physiological property of the left ventricle directly determines a **very short deceleration time (<140 ms)**, and what is its prognostic significance post-MI?',
    options: [
      'A very short DT (<140 ms) reflects an ultra-compliant, soft, healthy LV with low filling pressure',
      '**Markedly increased LV chamber stiffness (reduced operating compliance) and high LA pressure!** Because blood rushing into a stiff, non-compliant infarcted LV spikes LV diastolic pressure almost instantaneously, the LA–LV pressure gradient collapses abruptly — producing a **steep, needle-sharp E wave with DT <140 ms (Grade III restrictive filling)**! Post-MI, **DT <140 ms** (especially if persistent after unloading!) is a powerful independent predictor of **adverse LV remodelling, refractory heart failure, and mortality**!',
      'A prolonged DT (>260 ms) indicates Grade III restrictive filling with sky-high LAP',
      'Mitral DT is equally reliable for predicting elevated LAP in patients with preserved LVEF (>60%) as in reduced LVEF (<40%)',
      'DT is measured from the onset of the P wave to the peak of the A wave',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Exact opposite — a very short DT (<140 ms) in reduced EF signifies a STIFF, high-pressure restrictive ventricle!',
      'Correct: Steeply truncated **DT <140–150 ms** in depressed LVEF reflects **high LV chamber stiffness + elevated LAP (Grade III restrictive)** and strongly predicts adverse remodelling, HF, and post-MI mortality!',
      'Incorrect: Prolonged DT (>220–240 ms) occurs in **Grade I impaired relaxation** (slow gentle pressure equalisation at normal LAP!), NOT Grade III restrictive filling!',
      'Incorrect: Classic board caveat — DT correlates tightly with PCWP in **REDUCED LVEF (<40–45%)**, whereas in **PRESERVED LVEF (>50%)** normal elastic recoil can also produce a crisp short DT (~150 ms) with completely normal LAP!',
      'Incorrect: DT is measured from the **PEAK of the E wave** extrapolated linearly down to the **zero-velocity baseline**!',
    ],
    correctAnswerExplanation:
      'Understanding the **U-shaped behaviour of Mitral E-Wave Deceleration Time (DT)** across diastolic grades prevents confusion:\n• **Normal**: **160–200 ms** (young healthy hearts can be 140–160 ms due to rapid recoil!).\n• **Grade I (Impaired Relaxation)**: **PROLONGED (>220–240 ms)** — slow relaxation sustains a gentle LA–LV gradient longer.\n• **Grade II (Pseudonormal)**: Returns to **"normal" range (160–200 ms)** as rising LAP counteracts slow relaxation.\n• **Grade III (Restrictive — High Chamber Stiffness!)**: **MARKEDLY SHORTENED (<140–150 ms)** — stiff LV hits its steep pressure–volume wall instantaneously! In **post-MI / HFrEF**, **DT <140 ms** is one of the strongest predictors of **remodelling and mortality** (MeRGE meta-analysis)!\n*Key Caveat*: **DT <140–150 ms is specific for elevated LAP in DEPRESSED LVEF**, NOT in healthy young adults with normal LVEF!',
    pathophysiology:
      'Mathematically, `DT` is inversely proportional to the square root of LV operating chamber stiffness (`dP/dV`) — as a large infarct stiffens the LV, early filling spikes LV pressure instantly and truncates E-wave deceleration.',
    diagnosticReasoningPathway:
      'Measure DT from E-wave peak down slope to baseline -> interpret strictly alongside LVEF (if HFrEF/post-MI + DT <140 ms = severe restrictive filling & high risk!) -> intensify unloading/GDMT and track serial lengthening of DT.',
    clinicalManagementImplications:
      'Identifies high-risk post-MI patients needing aggressive neurohormonal GDMT (ARNI/ACEi, MRA, SGLT2i, beta-blocker) and close HF surveillance.',
    examinationPearl:
      '**Mitral Deceleration Time (DT)**: **Prolonged (>220 ms) = Grade I**; **Short (<140 ms) in HFrEF / Post-MI = Grade III Restrictive (Stiff LV -> High Remodelling & Mortality Risk!)**! Caveat: Short DT only proves high LAP when **LVEF is reduced**!',
    commonExaminationTrap:
      'Calling a crisp 145 ms mitral DT in a healthy 22-year-old athlete (LVEF 65%, e′ 15 cm/s) "Grade III restrictive diastolic dysfunction"!',
    guidelineComparisonNotes:
      '2025 ASE Diastolic Function Guidelines reaffirm DT <=150–160 ms as an accurate filling-pressure marker specifically in reduced-LVEF patients (including AF).',
    limitationsOfSingleViewOrData:
      'Tachycardia causing E–A wave fusion makes accurate extrapolation of DT to baseline unreliable.',
    guidelineIds: ['ase-2025-diastolic-function', 'esc-2023-hf-update'],
  }),

  buildEchoExpansionQuestion({
    num: 45,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Age-Related Physiological Diastolic Changes vs Pathological Diastolic Dysfunction — Avoiding Over-Diagnosis in Healthy 75-Year-Olds',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Normal ageing vs diastolic dysfunction',
    difficulty: 'Foundation',
    questionType: 'Diagnostic interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '78-year-old completely asymptomatic active male undergoing routine pre-cataract TTE',
    medicalHistory: 'No hypertension, no diabetes, walks 5 km daily without dyspnoea; normal LVEF 62%, normal LV wall thickness 9 mm.',
    clinicalExamination: 'BP 122/74 mmHg, HR 66 bpm, completely normal exam.',
    investigations: [{ parameter: 'Resting TTE Diastology', siValue: 'E/A = 0.72, DT = 238 ms, septal e′ = 7.2 cm/s, lateral e′ = 10.2 cm/s, average E/e′ = 8.4, LAVI = 28 mL/m², TRV = 2.2 m/s, LASr = 32%' }],
    clinicalVignette:
      'A fit, asymptomatic 78-year-old man with normal LV mass, normal LVEF (62%), normal LAVI (28 mL/m²), normal E/e′ (8.4), normal TRV (2.2 m/s), and normal LASr (32%) has a resting transmitral **E/A ratio of 0.72** and **DT of 238 ms**. How should his diastolic function be reported under the **2025 ASE Diastolic Function Guidelines**?',
    options: [
      'Stage C HFpEF requiring immediate furosemide and spironolactone',
      '**Normal age-expected physiological relaxation pattern (NORMAL LV filling pressures!)** — myocardial elastic recoil slows modestly with healthy ageing (causing E/A <0.8 and longer DT >220 ms in most healthy adults >65–70 years!) WITHOUT structural heart disease or elevated filling pressure; when **e′, E/e′ (8.4), LAVI (28 mL/m²), TRV (2.2 m/s), and LASr (32%) are ALL NORMAL**, **DO NOT label an asymptomatic healthy elder with "heart failure" or start diuretics**!',
      'Grade II pseudonormal diastolic dysfunction',
      'Grade III restrictive cardiomyopathy requiring cardiac amyloidosis biopsy',
      'Mandatory urgent supine bicycle stress echo and right heart catheterisation',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Starting furosemide in an asymptomatic 78-year-old with normal filling pressures (E/e′ 8.4, LAVI 28, TRV 2.2) causes orthostasis, falls, and AKI!',
      'Correct: Mildly reversed E/A (<0.8) with completely normal E/e′, LAVI, TRV, LASr, and normal LV mass/LVEF is a normal age-expected relaxation pattern with normal filling pressures — reassure without HF drugs!',
      'Incorrect: Grade II requires E/A 0.8–2.0 WITH elevated filling pressures.',
      'Incorrect: Grade III requires E/A >=2.0 and severely elevated LAP.',
      'Incorrect: An asymptomatic patient walking 5 km daily with completely normal filling-pressure parameters needs zero further testing.',
    ],
    correctAnswerExplanation:
      'A major practical contribution of modern ASE guidelines (**2025 ASE Diastolic Function Guidelines**) is preventing **over-diagnosis of "diastolic dysfunction" in healthy older adults**!\n• **Normal Ageing Physiology (>60–70 years)**: Active relaxation slows mildly -> E velocity falls, atrial kick (A) increases (**E/A naturally drops to 0.7–0.8**!), DT lengthens to ~220–240 ms, and normal e′ thresholds decline mildly with age — YET **E/e′ stays <10–14, LAVI stays <=34 mL/m², TRV stays <=2.8 m/s, LASr stays normal, and LV mass/LVEF are normal**!\n• **Clinical Consequence**: Never tell a healthy asymptomatic 78-year-old they have "diastolic heart failure" based on E/A 0.72 alone — true HFpEF requires **clinical HF symptoms/signs + objective congestion/elevated filling pressures or natriuretic peptides**!',
    pathophysiology:
      'Physiological age-related collagen cross-linking slightly slows early diastolic LV untwisting (E/A <0.8) while atrial contraction easily preserves normal end-diastolic filling pressures without LA enlargement or pulmonary venous congestion.',
    diagnosticReasoningPathway:
      'Confirm asymptomatic status + normal LV structure/mass/LVEF -> check ALL filling-pressure markers (E/e′, LAVI, TRV, LASr all normal!) -> report normal age-expected relaxation with normal LV filling pressure.',
    clinicalManagementImplications:
      'Avoids unnecessary anxiety, inappropriate HFpEF mislabelling, and harmful diuretic-induced hypovolaemia/falls in healthy older adults.',
    examinationPearl:
      'Healthy 75-year-old with **E/A 0.72** + **Normal E/e′, Normal LAVI, Normal TRV, Normal LASr** = **Normal Age-Expected Relaxation (Normal LAP)** -> **NO Diuretics & NOT HFpEF!**',
    commonExaminationTrap:
      'Diagnosing HFpEF or prescribing loop diuretics purely because an asymptomatic 78-year-old’s echo report says "E/A <0.8 / impaired relaxation".',
    guidelineComparisonNotes:
      '2025 ASE Diastolic Function Guidelines explicitly highlight age-stratified e′ reference ranges to prevent false-positive diastolic dysfunction diagnoses in healthy older adults.',
    limitationsOfSingleViewOrData:
      'If an older patient DOES have unexplained exertional dyspnoea despite normal resting filling pressures, diastolic stress echo or H2FPEF/HFA-PEFF workup is still warranted.',
    guidelineIds: ['ase-2025-diastolic-function'],
  }),

  buildEchoExpansionQuestion({
    num: 46,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'H2FPEF & HFA-PEFF Diagnostic Scores Integrating Echocardiography for HFpEF — Exact Echocardiographic Cutoffs',
    category: 'Heart failure',
    subcategory: 'HFpEF echocardiographic scoring (H2FPEF / HFA-PEFF)',
    difficulty: 'Advanced',
    questionType: 'Diagnostic interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '71-year-old female with exertional dyspnoea, BMI 34 kg/m², paroxysmal AF, hypertension, LVEF 62%',
    medicalHistory: 'Hypertension on 2 drugs, BMI 34 kg/m², paroxysmal AF; LVEF 62%, E/e′ = 12, estimated sPAP = 42 mmHg (TRV 3.0 m/s), NT-proBNP 180 ng/L (lowered by obesity!).',
    clinicalExamination: 'BP 138/82 mmHg, HR 72 bpm, mild bilateral ankle oedema.',
    investigations: [{ parameter: 'H2FPEF Score Components', siValue: 'Heavy (BMI >30: +2 pts), Hypertensive (>=2 meds: +1 pt), AF (+3 pts!), PH (sPAP >35 mmHg: +1 pt), Elder (>60 yrs: +1 pt), Filling pressure (E/e′ >9: +1 pt) -> Total H2FPEF = 9/9 (>98% HFpEF probability!)' }],
    clinicalVignette:
      'A 71-year-old obese woman (BMI 34 kg/m²) with hypertension and paroxysmal AF has exertional dyspnoea, LVEF 62%, **E/e′ = 12**, **sPAP = 42 mmHg**, and a deceptively modest **NT-proBNP of 180 ng/L**. Calculating her **H2FPEF score**, what are the **two echocardiographic cutoffs** inside H2FPEF (and why is her NT-proBNP deceptively low)?',
    options: [
      'E/e′ >20 and sPAP >60 mmHg; low NT-proBNP of 180 ng/L completely rules out HFpEF in obesity',
      '**E/e′ >9 (+1 point) and Echo sPAP >35 mmHg (+1 point)** — combining with Heavy BMI >30 (+2), Hypertensive >=2 meds (+1), AF (+3!), and Elder >60 (+1) gives **H2FPEF = 9/9 (scores >=6 = >90% probability of HFpEF!)** — AND crucially, **OBESITY suppresses NT-proBNP levels by ~30–50%** (increased adipose clearance + pericardial constraint), so a modest/normal NT-proBNP **NEVER excludes HFpEF in an obese patient**! Initiate **Class I SGLT2 inhibitor (dapagliflozin/empagliflozin)** + diuretics + weight/BP/AF management (plus **finerenone** [FINEARTS-HF] / **semaglutide-tirzepatide** [STEP-HFpEF/SUMMIT] in obesity-HFpEF!)!',
      'LAVI >50 mL/m² and LVEF <45% are the two H2FPEF echo variables',
      'AF gives 0 points in H2FPEF and excludes HFpEF',
      'H2FPEF score >=6 still requires mandatory invasive exercise right heart catheterisation before starting an SGLT2 inhibitor',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: H2FPEF uses sensitive screening cutoffs (**E/e′ >9** and **sPAP >35 mmHg**), and obesity famously causes FALSE-NEGATIVE low NT-proBNP in ~20–30% of true HFpEF!',
      'Correct: H2FPEF echo criteria are **sPAP >35 mmHg (+1)** and **E/e′ >9 (+1)** -> total 9/9 (>=6 = high probability HFpEF!) even with obesity-suppressed NT-proBNP -> **Class I SGLT2i** + targeted obesity-HFpEF therapy!',
      'Incorrect: LAVI is in **HFA-PEFF** (ESC), NOT in **H2FPEF** (Mayo/ACC), and HFpEF requires LVEF >=50%!',
      'Incorrect: **Atrial Fibrillation is the SINGLE BIGGEST point item (+3 points!)** in H2FPEF!',
      'Incorrect: H2FPEF score >=6 (or HFA-PEFF >=5) establishes high-probability HFpEF non-invasively without requiring invasive RHC (RHC/stress echo is reserved for intermediate scores: H2FPEF 2–5 or HFA-PEFF 2–4)!',
    ],
    correctAnswerExplanation:
      'Compare the two gold-standard **HFpEF Diagnostic Scores** (**2022 AHA/ACC/HFSA** & **2023 ESC HF Update**):\n• **H2FPEF Score (0–9 points — Mayo Clinic / AHA-ACC)**:\n  - **H**eavy (BMI >30): **+2** | **H**ypertensive (>=2 meds): **+1** | **F**ibrillation (AF): **+3** | **P**ulmonary HTN (**sPAP >35 mmHg**): **+1** | **E**lder (>60 yrs): **+1** | **F**illing Pressure (**E/e′ >9**): **+1**.\n  - **0–1 = Low (rule out)**; **2–5 = Intermediate (diastolic stress echo / exercise RHC)**; **6–9 = High Probability (>90% HFpEF!)**.\n• **HFA-PEFF Score (ESC, 0–6 points across Functional [e′, E/e′, TRV, GLS] + Morphological [LAVI, LVMI/RWT] + Biomarker [NT-proBNP] domains)**: **>=5 = Definite HFpEF**; **2–4 = Stress Echo / RHC**.\n• **Obesity NT-proBNP Trap**: Up to **20–30% of obese HFpEF patients have normal NT-proBNP (<125 ng/L)** — NEVER rule out HFpEF in obesity on a normal BNP alone!',
    pathophysiology:
      'Visceral adiposity increases natriuretic peptide clearance (NPR-C receptors) and reduces transmural wall stress via epicardial fat constraint, suppressing plasma NT-proBNP despite markedly elevated exercise PCWP.',
    diagnosticReasoningPathway:
      'Calculate H2FPEF (score 9/9 >=6 -> confirmed HFpEF) -> recognise obesity-suppressed NT-proBNP -> exclude HFpEF mimics (amyloidosis, HCM, constriction, VHD) -> start Class I SGLT2i + diuretics + obesity/AF/BP therapy!',
    clinicalManagementImplications:
      'Unlocks Class I SGLT2 inhibitors (EMPEROR-Preserved, DELIVER), non-steroidal MRA (finerenone — FINEARTS-HF), and incretin weight-loss therapy (STEP-HFpEF / SUMMIT) in obesity-related HFpEF.',
    examinationPearl:
      '**H2FPEF (0–9)**: **H**eavy >30 (**+2**), **H**TN >=2 meds (**+1**), **F**ib/AF (**+3!**), **P**H **sPAP >35** (**+1**), **E**lder >60 (**+1**), **F**illing **E/e′ >9** (**+1**)! **>=6 = HFpEF**! **Obesity suppresses NT-proBNP** — NEVER rule out HFpEF in obesity on normal BNP!',
    commonExaminationTrap:
      'Excluding HFpEF in a breathless patient with BMI 34 kg/m² and AF solely because NT-proBNP is mildly elevated/normal (180 ng/L).',
    guidelineComparisonNotes:
      'Both 2023 ESC HF Update (Class I SGLT2i in HFpEF) and 2022 AHA/ACC/HFSA HF Guidelines endorse H2FPEF and HFA-PEFF alongside SGLT2i therapy.',
    limitationsOfSingleViewOrData:
      'Always exclude specific HFpEF phenocopies (cardiac amyloidosis, HCM, constrictive pericarditis, coronary artery disease, high-output failure) before labelling primary HFpEF.',
    guidelineIds: ['esc-2023-hf-update', 'aha-acc-hfsa-2022-hf', 'ase-2025-diastolic-function'],
    trialReferenceIds: ['emperor-preserved', 'deliver'],
  }),

  buildEchoExpansionQuestion({
    num: 47,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Mitral Inflow E/A Fusion & Sinus Tachycardia — Technical Acquisition Rules to Prevent False Diastolic Misclassification',
    category: 'Echocardiography principles',
    subcategory: 'Diastolic Doppler technical pitfalls',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '58-year-old female with LVEF 58%, resting sinus tachycardia at 114 bpm (fever/anxiety), and fused E/A wave',
    medicalHistory: 'Admitted with pneumonia; TTE shows complete fusion of mitral E and A waves into a single tall monophasic wave at 120 cm/s.',
    clinicalExamination: 'BP 118/72 mmHg, HR 114 bpm regular, febrile 38.2°C.',
    investigations: [{ parameter: 'PW Mitral Inflow at HR 114 bpm', siValue: 'Complete E–A fusion (single peak 120 cm/s; pre-A velocity 55 cm/s > 20 cm/s)' }],
    clinicalVignette:
      'During a bedside TTE in a febrile patient with **sinus tachycardia at 114 bpm**, the mitral inflow E and A waves merge into a single fused waveform (velocity at onset of A wave is >20 cm/s, and E/A ratio cannot be separated cleanly). Under the **2025 ASE Diastolic Function Guidelines**, how should **E–A fusion in sinus tachycardia** be handled?',
    options: [
      'Report Grade III restrictive diastolic dysfunction because the single fused wave is tall (120 cm/s)',
      '**Do NOT calculate E/A ratio or deceleration time when E and A waves are fused (or when velocity at onset of A >20 cm/s, which artificially inflates the A peak!)** — instead rely on **TRV (>2.8 m/s)**, **LAVI (>34 mL/m²)**, **IVRT (<=70 ms)**, **ratio of E/e′ ONLY if e′ and a′ are similarly fused or matched**, and **repeat diastolic grading once the acute tachycardia/fever resolves**!',
      'Divide the fused peak velocity by 2 to estimate the separate E and A waves',
      'Administer intravenous adenosine 12 mg solely to separate E and A waves on TTE',
      'First-degree AV block (PR 280 ms) separates E and A waves and never causes fusion',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Calling a tall fused E+A summation wave in sinus tachycardia "Grade III restrictive" is a classic echo-lab blunder!',
      'Correct: When sinus tachycardia (or marked 1st-degree AV block!) fuses E and A waves (E velocity >20 cm/s at A onset), **E/A ratio and DT are INVALID** -> use TRV, LAVI, IVRT, and re-assess when HR normalises!',
      'Incorrect: There is no arithmetic split of a fused E+A summation wave.',
      'Incorrect: Never give adenosine merely to measure transmitral diastolic velocities.',
      'Incorrect: **Marked 1st-degree AV block (long PR >240–280 ms)** ALSO causes E–A fusion (pulling atrial systole back onto the tail of early filling!) and diastolic MR!',
    ],
    correctAnswerExplanation:
      'Both **sinus tachycardia (>100–110 bpm)** and **marked first-degree AV block (PR >240–280 ms)** cause **E–A fusion** (when transmitral velocity at the onset of the A wave exceeds **20 cm/s**, the A wave rides atop the unresolved E wave -> artificially inflating A and shrinking E/A — or merging them into one tall "summation" peak!). Per **2025 ASE Diastolic Function Guidelines**:\n• Do **NOT** report E/A ratio or DT during complete E–A fusion.\n• **E/e′** remains usable ONLY when **both E/A AND e′/a′ are equally fused** (using the fused peak ratio) OR when velocity at A onset is <20 cm/s.\n• Rely on **LAVI, TRV, IVRT (<=70 ms), and clinical context**, and re-evaluate once tachycardia resolves!',
    pathophysiology:
      'Shortened diastole at high heart rates (or early atrial contraction in long PR interval) initiates atrial systole before passive early ventricular filling has finished, summing the two velocity envelopes.',
    diagnosticReasoningPathway:
      'Check ECG heart rate and PR interval -> verify velocity at A-wave onset (<20 cm/s?) -> if fused, omit E/A & DT and report filling pressure via TRV, LAVI, IVRT, and repeat at normal HR.',
    clinicalManagementImplications:
      'Prevents false Grade III restrictive diagnoses during acute fever, sepsis, anaemia, or anxiety-induced sinus tachycardia.',
    examinationPearl:
      '**E–A Fusion Rule (Sinus Tachycardia or Long PR)**: If velocity at A onset **>20 cm/s**, **E/A & DT are INVALID!** Never call a fused summation peak "Grade III restrictive" -> use **TRV, LAVI, IVRT**, and recheck once HR slows!',
    commonExaminationTrap:
      'Reporting "Grade I" from a partially fused tall A wave (riding >20 cm/s on the tail of E) or "Grade III" from a single tall fused E+A peak during sinus tachycardia.',
    guidelineComparisonNotes:
      '2025 ASE Diastolic Function Guidelines explicitly specify the >20 cm/s pre-A cutoff for E–A fusion.',
    limitationsOfSingleViewOrData:
      'Acute hyperadrenergic states (fever, pain, sepsis) transiently alter preload/afterload and TRV — always interpret inpatient diastology in clinical context.',
    guidelineIds: ['ase-2025-diastolic-function'],
  }),

  buildEchoExpansionQuestion({
    num: 48,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Diastolic Mitral Regurgitation in Severe Acute Aortic Regurgitation & Complete AV Block — Mechanism of Premature Mitral Valve Closure',
    category: 'Valvular heart disease',
    subcategory: 'Diastolic mitral regurgitation & premature MV closure',
    difficulty: 'Specialist',
    questionType: 'Pathophysiology and mechanism',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '52-year-old male with Staphylococcus aureus aortic valve endocarditis and sudden acute severe AR',
    medicalHistory: 'Acute native aortic valve endocarditis with torn right coronary cusp; tachycardic, hypotensive, flash pulmonary oedema.',
    clinicalExamination: 'BP 96/52 mmHg (narrow pulse pressure in acute AR!), soft short early diastolic murmur, quiet S1.',
    investigations: [{ parameter: 'PLAX M-mode & Colour Doppler', siValue: 'Premature mitral valve closure BEFORE QRS onset on M-mode, low-velocity DIASTOLIC mitral regurgitation jet on colour/CW Doppler, and very short AR pressure half-time (PHT = 145 ms < 200 ms!)' }],
    clinicalVignette:
      'A 52-year-old man with **acute aortic valve endocarditis** develops torrential **acute aortic regurgitation** and flash pulmonary oedema. M-mode and Doppler reveal **premature closure of the mitral valve BEFORE QRS onset**, **diastolic mitral regurgitation**, and an **AR pressure half-time (PHT) of 145 ms (<200 ms)**. What life-threatening haemodynamic event causes premature mitral valve closure and diastolic MR in acute severe AR?',
    options: [
      'Chronic adaptive eccentric LV dilatation with low LVEDP (<10 mmHg)',
      '**Catastrophic, skyrocketing LV End-Diastolic Pressure (LVEDP >35–45 mmHg!) EXCEEDING left atrial pressure in mid-to-late diastole** — massive regurgitant AR dumping into a small, stiff, unprepared LV rapidly equilibrates aortic and LV diastolic pressures (short AR PHT <200 ms!), slams the mitral valve shut **prematurely before the QRS** (causing a soft/absent S1!), and drives **diastolic mitral regurgitation** back into the LA -> an **EMERGENT CLASS I INDICATION FOR URGENT AORTIC VALVE SURGERY** (and **IABP is STRICTLY CONTRAINDICATED [Class III]** because diastolic balloon inflation worsens AR!)!',
      'Severe rheumatic mitral stenosis preventing mitral valve opening',
      'Benign athletic bradycardia',
      'IABP insertion is the Class I first-line bridge to surgery in acute severe AR',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: In ACUTE severe AR, the LV is NON-dilated and stiff (zero time for eccentric remodelling!), causing astronomical LVEDP!',
      'Correct: Torrential acute AR into a small stiff LV spikes LVEDP ABOVE LA pressure in diastole -> **premature MV closure (before QRS)** + **diastolic MR** + **AR PHT <200 ms** -> **EMERGENT SURGERY (Class I)** & **IABP STRICTLY CONTRAINDICATED (Class III)**!',
      'Incorrect: Mitral stenosis holds leaflets tethered open in diastole, never causing premature mitral closure and diastolic MR.',
      'Incorrect: Acute severe AR with premature MV closure is a surgical catastrophe with high mortality if delayed.',
      'Incorrect: **IABP is Class III LETHAL in severe AR** — inflating the aortic balloon in diastole forces massive regurgitant blood BACK into the LV and worsens shock instantly!',
    ],
    correctAnswerExplanation:
      'Recognising the echocardiographic signature of **Acute Severe Aortic Regurgitation** (endocarditis, Type A aortic dissection, traumatic cusp rupture) is a life-saving emergency skill (**2025 ESC/EACTS VHD Guidelines**):\n1. **Non-dilated LV** + **Short AR Pressure Half-Time (<200 ms)** (rapid aortic–LV diastolic pressure equalisation!).\n2. **Premature Mitral Valve Closure (before the QRS on M-mode!)** -> explains the classic **soft/absent S1** on auscultation!\n3. **Diastolic Mitral Regurgitation** (also seen in **complete AV block / marked 1st-degree AV block** when atrial relaxation leaves LVEDP transiently above LAP before ventricular systole!).\n4. **Management Rules**: **EMERGENT Aortic Valve Surgery (Class I)**; **IV nitroprusside/inotropes** as brief bridge; **AVOID beta-blockers** (slowing HR lengthens diastole -> MORE AR!) AND **NEVER insert an IABP (Class III CONTRAINDICATED!)**!',
    pathophysiology:
      'Massive acute aortic regurgitant volume entering a non-compliant normal-sized LV rapidly raises LVEDP above LA pressure in mid-diastole, prematurely closing the mitral leaflets and reversing transmitral diastolic flow.',
    diagnosticReasoningPathway:
      'Spot acute AR + non-dilated LV + AR PHT <200 ms + premature MV closure + diastolic MR -> rule out Type A dissection (TOE/CT) -> urgent cardiothoracic surgery -> strictly avoid beta-blockers and IABP!',
    clinicalManagementImplications:
      'Premature mitral valve closure in acute severe AR is a direct red-alert trigger for emergent surgical aortic valve replacement.',
    examinationPearl:
      '**Acute Severe AR Surgical Emergency Signs**: **Normal-sized LV + AR PHT <200 ms + Premature MV Closure (before QRS -> soft S1!) + Diastolic MR**! **NEVER give Beta-Blockers** (longer diastole = worse AR) & **NEVER insert IABP (Class III!)**!',
    commonExaminationTrap:
      'Inserting an intra-aortic balloon pump (IABP) or giving beta-blockers to a hypotensive patient with acute severe aortic regurgitation.',
    guidelineComparisonNotes:
      '2025 ESC/EACTS VHD and 2020 ACC/AHA VHD Guidelines both designate acute severe AR with premature MV closure/HF as a Class I surgical emergency and IABP as Class III contraindicated.',
    limitationsOfSingleViewOrData:
      'Always perform TOE or ECG-gated CT aortogram immediately to rule out Type A aortic dissection as the cause of acute severe AR.',
    guidelineIds: ['esc-eacts-2025-vhd', 'esc-2023-endocarditis'],
  }),

  buildEchoExpansionQuestion({
    num: 49,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Continuity Equation Aortic Valve Area (AVA) — Why LVOT Diameter Measurement Error Is SQUARED & Dimensionless Velocity Index (DVI <0.25)',
    category: 'Valvular heart disease',
    subcategory: 'Aortic stenosis continuity equation',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '76-year-old male with calcific aortic stenosis (Vmax 4.2 m/s, mean gradient 44 mmHg, poor PLAX LVOT calcification)',
    medicalHistory: 'Severe calcific AS with heavy basal septal bulge and calcified LVOT making PLAX diameter uncertain (1.9 vs 2.2 cm).',
    clinicalExamination: 'Harsh late-peaking ejection systolic murmur, diminished A2.',
    investigations: [{ parameter: 'A5C Doppler Ratios', siValue: 'LVOT VTI = 19 cm, Aortic Valve VTI = 86 cm -> Dimensionless Velocity Index (DVI = VTI_LVOT / VTI_AV) = 19 / 86 = 0.22 (<0.25 severe AS!)' }],
    clinicalVignette:
      'In a patient with calcific aortic stenosis and heavy basal septal calcification making PLAX LVOT diameter uncertain, PW Doppler measures **LVOT VTI = 19 cm** and CW Doppler measures **AV VTI = 86 cm**. Why is **LVOT diameter** the #1 source of error in Continuity Equation AVA, and what does a **Dimensionless Velocity Index (DVI = VTI_LVOT / VTI_AV) of 0.22** prove?',
    options: [
      'LVOT diameter enters linearly so a 10% error causes only a 5% AVA error; DVI <0.50 defines severe AS',
      '**LVOT diameter is SQUARED in `CSA = 0.785 × D²`** — so a tiny **10% (2 mm) error in LVOT diameter produces a massive ~21% error in calculated AVA**! Because the **Dimensionless Velocity Index (`DVI = VTI_LVOT / VTI_AV` or `V_LVOT / V_AV`) completely ELIMINATES LVOT diameter** from the equation, **`DVI <0.25`** (here **0.22!**) independently confirms **SEVERE Aortic Stenosis** (meaning the aortic valve orifice is <25% of the LVOT area)!',
      'DVI >0.50 confirms critical severe aortic stenosis',
      'Always measure LVOT diameter in end-diastole outer-to-outer to maximise accuracy',
      'Using a single apical 5-chamber CW window alone guarantees you captured the true peak AS velocity in 100% of patients',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: LVOT diameter is SQUARED (`π(D/2)²`), so a 10% diameter error produces a ~21% AVA error! And the severe AS DVI cutoff is **<0.25** (NOT 0.50)!',
      'Correct: Squaring LVOT diameter makes it the #1 error source in Continuity AVA -> **DVI (`VTI_LVOT / VTI_AV`) <0.25** bypasses LVOT diameter cleanly to confirm **SEVERE AS**!',
      'Incorrect: Normal aortic valve has DVI ≈ 0.8–1.0; **<0.25 = SEVERE AS**!',
      'Incorrect: Measure LVOT diameter in **MID-SYSTOLE, INNER-EDGE-TO-INNER-EDGE** in zoomed PLAX at the annulus (or 3–5 mm below) — NOT end-diastole outer-to-outer!',
      'Incorrect: In up to **20–30% of AS patients**, peak Vmax is HIGHER from the **Right Parasternal Border (RUSB)** using a non-imaging Pedoff probe than from the apex — skipping RUSB systematically underestimates AS severity!',
    ],
    correctAnswerExplanation:
      'Every cardiology fellow must nail the **ASE/EACVI 2017 & 2025 ESC/EACTS Severe Aortic Stenosis Criteria** and Continuity Equation pitfalls:\n• **Severe High-Gradient AS**: **Vmax >=4.0 m/s**, **Mean Gradient >=40 mmHg**, **AVA <=1.0 cm²** (AVAi <=0.6 cm²/m²), **DVI <0.25**.\n• **Continuity Equation**: `AVA = (0.785 × D_LVOT² × VTI_LVOT) / VTI_AV` — because `D_LVOT` is **SQUARED** (and anatomical LVOT is actually **elliptical**, not circular — causing 2D TTE to underestimate true 3D/CT LVOT area by ~10–15%!), **DVI (`VTI_LVOT / VTI_AV <0.25`)** is an indispensable diameter-free check!\n• **Multi-Window Mandate**: ALWAYS interrogate **Apical (A5C/A3C) + Right Parasternal Border (RUSB Pedoff probe!) + Suprasternal Notch** and take the **HIGHEST** velocity recorded!',
    pathophysiology:
      'By conservation of mass, stroke volume exiting the LVOT equals stroke volume traversing the stenotic aortic orifice; a >4-fold velocity acceleration (`DVI <0.25`) signifies >=75% orifice narrowing.',
    diagnosticReasoningPathway:
      'Acquire multi-window CW Doppler (include RUSB Pedoff!) -> measure zoomed mid-systolic inner-to-inner LVOT diameter -> compute AVA AND cross-check with **DVI (<0.25)** -> if discordant, check SVi (<35 mL/m²) & CT aortic valve calcium score!',
    clinicalManagementImplications:
      'Prevents misclassifying severe AS as "moderate" due to a 2 mm LVOT diameter error or omitting the right parasternal CW window.',
    examinationPearl:
      '**Aortic Stenosis Continuity Traps**: (1) **LVOT Diameter is SQUARED** (measure zoomed **mid-systole inner-to-inner**!); (2) **DVI (`VTI_LVOT / VTI_AV`) <0.25** bypasses LVOT diameter to confirm **Severe AS**; (3) **ALWAYS check Right Sternal Border (Pedoff)**!',
    commonExaminationTrap:
      'Forgetting to check the Right Parasternal Border CW window and underestimating a 4.4 m/s severe AS as 3.5 m/s moderate AS.',
    guidelineComparisonNotes:
      'ASE/EACVI 2017 AS Guidelines and 2025 ESC/EACTS VHD Guidelines both mandate multi-window CW interrogation and DVI <0.25 verification.',
    limitationsOfSingleViewOrData:
      'In severe hypertension (BP >160–180 mmHg), high systemic afterload can transiently lower transvalvular gradient — always record BP alongside every AS Doppler study!',
    guidelineIds: ['ase-eacvi-2017-aortic-stenosis', 'esc-eacts-2025-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 50,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Classical Low-Flow, Low-Gradient Severe Aortic Stenosis (LVEF <50%) — Low-Dose Dobutamine Stress Echo (True-Severe vs Pseudo-Severe vs No Flow Reserve)',
    category: 'Valvular heart disease',
    subcategory: 'Classical LF-LG aortic stenosis',
    difficulty: 'Advanced',
    questionType: 'Most appropriate diagnostic test',
    guidelineFramework: 'ESC',
    patientDemographics: '74-year-old male with HFrEF (LVEF 32%), calcified aortic valve, AVA 0.78 cm², mean gradient 26 mmHg, SVi 27 mL/m²',
    medicalHistory: 'NYHA III dyspnoea, ischaemic HFrEF (LVEF 32%), discordant small AVA (0.78 cm²) with low mean gradient (26 mmHg) and low flow (SVi 27 mL/m²).',
    clinicalExamination: 'BP 110/70 mmHg, HR 72 bpm, soft grade 2/6 systolic murmur, bibasal crackles.',
    investigations: [{ parameter: 'Low-Dose Dobutamine Stress Echo (up to 20 mcg/kg/min)', siValue: 'SV rises +28% (>20% = flow reserve present!); Peak Vmax rises 3.2 -> 4.3 m/s, Mean Gradient rises 26 -> 44 mmHg (>=40 mmHg!), while AVA remains FIXED at 0.80 cm² (<=1.0 cm²!)' }],
    clinicalVignette:
      'A 74-year-old man has **Classical Low-Flow, Low-Gradient Aortic Stenosis** (LVEF 32%, AVA 0.78 cm², mean gradient 26 mmHg, SVi 27 mL/m²). During **Low-Dose Dobutamine Stress Echocardiography (5 -> 20 mcg/kg/min)**, his stroke volume rises by **+28% (>20%)**, his mean gradient surges from **26 to 44 mmHg (Vmax 4.3 m/s)**, and his **AVA stays fixed at 0.80 cm²**. What is the exact diagnosis, and what test is required if **flow reserve had been ABSENT (SV increase <20%)**?',
    options: [
      'Pseudo-severe aortic stenosis — treat strictly medically with no valve intervention',
      '**TRUE-SEVERE Classical LF-LG Aortic Stenosis WITH preserved flow reserve** (**Class I indication for TAVI/SAVR in 2025 ESC/EACTS VHD!**) — whereas if AVA had opened up to **>1.0 cm²** with gradient staying <40 mmHg, that would be **Pseudo-Severe AS** (manage as HFrEF medically!), and if **flow reserve had been ABSENT (SV rise <20%)**, perform **Non-Contrast Cardiac CT Aortic Valve Calcium (AVC) Scoring** (severe AS likely if **>=2,000 Agatston units in MEN, >=1,200 AU in WOMEN** — very likely if >=3,000 M / >=1,600 F!)!',
      'Dobutamine stress echo is strictly Class III contraindicated in low-gradient AS with LVEF 32%',
      'Lack of flow reserve (<20% SV rise) means TAVI is strictly contraindicated and futile',
      'CT aortic valve calcium scoring uses the identical cutoff of 500 Agatston units in both men and women',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: In pseudo-severe AS, rising flow pushes pliable leaflets wider open so **AVA increases to >1.0 cm²** while mean gradient stays <40 mmHg — here AVA stayed FIXED at 0.80 cm² and gradient jumped to 44 mmHg!',
      'Correct: Fixed AVA <=1.0 cm² + gradient rising to >=40 mmHg (Vmax >=4.0 m/s) = **True-Severe Classical LF-LG AS (Class I TAVI/SAVR!)**; if NO flow reserve (<20% SV rise), confirm via **sex-specific CT AVC score (>=2,000 M / >=1,200 F AU)**!',
      'Incorrect: **Low-dose DSE (max 20 mcg/kg/min)** is **Class I** in Classical LF-LG AS (LVEF <50%) — it is only contraindicated in symptomatic HIGH-gradient AS (>=40 mmHg)!',
      'Incorrect: Modern TAVI registries (TOPAS-TAVI!) proved that true-severe LF-LG AS patients **WITHOUT flow reserve STILL benefit strongly in survival and LVEF recovery from TAVI** (Class IIa once confirmed by CT calcium score)!',
      'Incorrect: CT AVC cutoffs are **SEX-SPECIFIC**: **>=2,000 AU in MEN**, **>=1,200 AU in WOMEN** (women have smaller annuli and more fibrotic leaflets, so severe AS occurs at lower calcium loads!).',
    ],
    correctAnswerExplanation:
      'Master the **3 Outcomes of Low-Dose Dobutamine Stress Echo (5 -> 20 mcg/kg/min)** in **Classical LF-LG AS (LVEF <50%, AVA <=1.0, MG <40, SVi <35)** (**2025 ESC/EACTS VHD Guidelines**):\n1. **True-Severe AS (Flow Reserve Present: SV rise >=20%)**: Gradient rises to **>=40 mmHg** (Vmax >=4.0 m/s) while **AVA stays <=1.0 cm²** -> **Class I TAVI/SAVR**!\n2. **Pseudo-Severe AS (Flow Reserve Present)**: **AVA opens to >1.0 cm²** while gradient stays <40 mmHg -> Weak LV muscle simply couldn’t push a moderately stiff valve open -> **Optimise HFrEF GDMT (NO AVR!)**.\n3. **Indeterminate (NO Flow Reserve: SV rise <20%)**: Perform **Non-Contrast Cardiac CT Aortic Valve Calcium Score**! Sex-specific thresholds for Severe AS: **Men >=2,000 AU** (very likely >=3,000), **Women >=1,200 AU** (very likely >=1,600) -> If confirmed true-severe, **TAVI/SAVR (Class IIa — TOPAS-TAVI shows robust survival gain even without flow reserve!)**!',
    pathophysiology:
      'Depressed LV contractility generates insufficient transvalvular flow to produce a 40 mmHg gradient across even a critically narrowed orifice; low-dose dobutamine restores flow to unmask fixed valvular rigidity vs flow-dependent incomplete leaflet opening.',
    diagnosticReasoningPathway:
      'Confirm classical LF-LG AS (LVEF <50%, AVA <=1.0, MG <40) -> run low-dose DSE (up to 20 mcg/kg/min) -> SV rise >=20% + MG >=40 + AVA <=1.0 = True-Severe (Class I AVR!) -> if SV rise <20%, get sex-specific CT AVC score.',
    clinicalManagementImplications:
      'Identifies life-saving Class I TAVI/SAVR candidates among HFrEF patients whose severe AS would otherwise be missed because mean gradient is only 26 mmHg.',
    examinationPearl:
      '**Classical LF-LG AS (LVEF <50%)**: **Low-Dose DSE (max 20 mcg/kg/min)** -> **Fixed AVA <=1.0 + MG >=40 = True-Severe (Class I AVR!)**; **AVA >1.0 = Pseudo-Severe (GDMT)**; **No Flow Reserve (<20% SV rise) -> CT AVC Score (>=2,000 M / >=1,200 F AU)**!',
    commonExaminationTrap:
      'Denying TAVI to a patient with severe CT calcium (2,800 AU) solely because dobutamine stress echo showed absence of contractile flow reserve (<20% SV rise).',
    guidelineComparisonNotes:
      '2025 ESC/EACTS VHD and 2020 ACC/AHA VHD Guidelines both endorse low-dose DSE (Class I) and sex-specific CT AVC scoring (2,000 M / 1,200 F AU) in LF-LG AS.',
    limitationsOfSingleViewOrData:
      'Always verify resting blood pressure is controlled (<140 mmHg) and LVOT diameter was not underestimated before ordering DSE.',
    guidelineIds: ['esc-eacts-2025-vhd', 'ase-eacvi-2017-aortic-stenosis'],
  }),

  buildEchoExpansionQuestion({
    num: 51,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Paradoxical Low-Flow, Low-Gradient Severe Aortic Stenosis (Preserved LVEF >=50%, SVi <35 mL/m²) — Role of CT Calcium Scoring & Screening for Coexistent ATTR Cardiac Amyloidosis!',
    category: 'Valvular heart disease',
    subcategory: 'Paradoxical LF-LG AS & ATTR amyloidosis overlap',
    difficulty: 'Specialist',
    questionType: 'Most appropriate diagnostic test',
    guidelineFramework: 'ESC',
    patientDemographics: '81-year-old female with small thick concentric LV (LVEF 58%), AVA 0.72 cm², mean gradient 29 mmHg, SVi 28 mL/m²',
    medicalHistory: 'Hypertension, NYHA III dyspnoea, bilateral carpal tunnel history; small concentric LV cavity (LVEDD 41 mm, wall thickness 15 mm), LVEF 58%, GLS −11% with apical sparing, AVA 0.72 cm², MG 29 mmHg, SVi 28 mL/m².',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, grade 2/6 systolic murmur.',
    investigations: [{ parameter: 'Paradoxical LF-LG AS Evaluation', siValue: 'LVEF 58% (>=50%), AVA 0.72 cm², MG 29 mmHg (<40), SVi 28 mL/m² (<35), DVI 0.22; CT AVC = 1,850 AU (woman >=1,200 AU -> true severe AS!) + apical-sparing GLS' }],
    clinicalVignette:
      'An 81-year-old woman with **Paradoxical Low-Flow, Low-Gradient AS** (LVEF 58%, small thick concentric LV, **AVA 0.72 cm²**, **mean gradient 29 mmHg**, **SVi 28 mL/m²**) undergoes **non-contrast Cardiac CT Aortic Valve Calcium Scoring** showing **1,850 Agatston units** (well above the female >=1,200 AU cutoff!). Why is **Cardiac CT Calcium Scoring** preferred over Dobutamine Stress Echo in Paradoxical LF-LG AS, AND what **coexistent infiltrative cardiomyopathy** is found in **~12–16% of elderly LF-LG TAVI patients** (highlighted here by carpal tunnel + thick walls + apical-sparing strain)?',
    options: [
      'Perform high-dose dobutamine stress echo first in small thick concentric ventricles; amyloidosis never coexists with aortic stenosis',
      '**Non-Contrast CT Aortic Valve Calcium Scoring** (>=1,200 AU in women; >=2,000 AU in men) is preferred in **Paradoxical LF-LG AS** (small concentric stiff LV cavities respond poorly to dobutamine and risk dynamic cavity obliteration/LVOTO!) AFTER ruling out measurement error and controlling hypertension — AND screen immediately for **Coexistent Wild-Type ATTR Cardiac Amyloidosis** (present in **~12–16% of elderly LF-LG AS/TAVI patients!** Clues: **RAISE score** — carpal tunnel, RBBB, low voltage-to-mass, apical-sparing GLS, E/A >1.8 -> check **SFLC/SIFE/UIFE + 99mTc-PYP/DPD**!), noting that **coexistent ATTR-CM is NOT a contraindication to TAVI** (TAVI still improves survival & symptoms alongside tafamidis!)!',
      'Normal-flow low-gradient AS (SVi >=35 mL/m²) carries the exact same diagnostic likelihood of severe AS as paradoxical LF-LG AS',
      'Coexistent ATTR cardiac amyloidosis is an absolute contraindication to TAVI',
      'Always diagnose severe AS purely on AVA <=1.0 cm² in Paradoxical LF-LG AS without checking BP, LVOT measurement, or CT calcium',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Dobutamine in a small thick hypercontractile concentric LV frequently triggers dynamic mid-cavitary obliteration/hypotension — **CT AVC scoring** is the Class IIa/I confirmatory tool in Paradoxical LF-LG AS!',
      'Correct: In Paradoxical LF-LG AS (LVEF >=50%, SVi <35 mL/m²), first rule out measurement error & uncontrolled HTN -> confirm severity with **sex-specific CT AVC score (>=1,200 F / >=2,000 M)** -> AND screen elderly LF-LG AS with red flags for **coexistent ATTR-CM (~12–16%)** (treat BOTH with TAVI + tafamidis)!',
      'Incorrect: Normal-flow low-gradient AS (LVEF >=50%, SVi >=35 mL/m², AVA <=1.0, MG <40) is MOST OFTEN **moderate AS** or measurement/small-body-size discordance (check CT AVC before ever intervening!).',
      'Incorrect: Landmark multicenter registries (Scully/Nitsche JACC) proved that **TAVI markedly improves survival in AS + ATTR-CM** compared with medical therapy alone — ATTR-CM is NOT a contraindication to TAVI!',
      'Incorrect: Measurement error (small LVOT diameter) and severe hypertension must ALWAYS be excluded first, followed by CT AVC confirmation.',
    ],
    correctAnswerExplanation:
      'Two cutting-edge structural heart pearls (**2025 ESC/EACTS VHD Guidelines**):\n1. **Paradoxical LF-LG AS (LVEF >=50%, AVA <=1.0, MG <40, SVi <35 mL/m²)**: Typically older hypertensive women with small thick concentric LVs (low stroke volume despite normal LVEF!). Workup: (a) Verify LVOT measurement + RUSB CW window, (b) Control BP (<140 mmHg) and re-scan, (c) **Non-Contrast CT AVC Score** (**>=1,200 AU Women / >=2,000 AU Men** = true severe AS -> **Class IIa TAVI/SAVR** when symptomatic!).\n2. **Dual Pathology — Severe AS + Wild-Type ATTR Cardiac Amyloidosis (~12–16% of elderly LF-LG TAVI patients!)**: Suspect via **RAISE score** (carpal tunnel, RBBB, thick walls + low/normal voltage, severely low mitral s′ <6 cm/s, apical-sparing GLS, discordant LF-LG AS). Screen with **SFLC/SIFE/UIFE + 99mTc-PYP/DPD** — and **DO NOT withhold TAVI** (TAVI + ATTR disease-modifying therapy yields optimal survival)!',
    pathophysiology:
      'Concentric LV remodelling (from chronic HTN/AS and/or amyloid infiltration) shrinks cavity volume, reducing forward stroke volume index (<35 mL/m²) and blunting transvalvular gradients despite severe leaflet calcification.',
    diagnosticReasoningPathway:
      'Verify LVOT & RUSB CW + BP -> confirm SVi <35 mL/m² -> obtain CT AVC score (1,850 AU > 1,200 F -> true severe AS!) -> check SFLC/SIFE/UIFE + 99mTc-PYP for coexistent ATTR-CM -> proceed to Heart Team TAVI!',
    clinicalManagementImplications:
      'Prevents missed severe AS in small-cavity HFpEF patients AND uncovers coexistent treatable ATTR amyloidosis in ~1 in 7 elderly LF-LG TAVI patients.',
    examinationPearl:
      '**Paradoxical LF-LG AS** (LVEF >=50%, SVi <35, MG <40): Confirm via **CT AVC Score (>=1,200 F / >=2,000 M AU)** (NOT DSE!)! Screen for **Coexistent ATTR-CM (~12–16%)** — **ATTR-CM is NOT a contraindication to TAVI**!',
    commonExaminationTrap:
      'Running a dobutamine stress echo in a tiny 41 mm thick-walled paradoxical LF-LG AS ventricle instead of ordering a 2-minute non-contrast CT aortic valve calcium score.',
    guidelineComparisonNotes:
      '2025 ESC/EACTS VHD Guidelines emphasise CT AVC scoring for paradoxical LF-LG AS and explicitly highlight screening for coexistent ATTR cardiac amyloidosis in elderly LF-LG AS.',
    limitationsOfSingleViewOrData:
      'In young rheumatic or pure fibrotic bicuspid AS (minimal calcium), CT AVC can underestimate anatomical stenosis severity — correlate with 3D TOE planimetry.',
    guidelineIds: ['esc-eacts-2025-vhd', 'esc-2023-cardiomyopathies'],
  }),

  buildEchoExpansionQuestion({
    num: 52,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Pressure Recovery Phenomenon in Aortic Stenosis — Small Sinotubular Junction (<30 mm) Causing Doppler Overestimation of True Severity & Energy Loss Index (ELI)',
    category: 'Valvular heart disease',
    subcategory: 'Pressure recovery and Energy Loss Index',
    difficulty: 'Specialist',
    questionType: 'Pathophysiology and mechanism',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '64-year-old small-statured female with congenital/calcific AS, small tubular ascending aorta (STJ diameter 24 mm), and AVA 0.88 cm²',
    medicalHistory: 'Asymptomatic; TTE Continuity AVA = 0.88 cm², mean gradient 42 mmHg; STJ diameter = 24 mm (<30 mm!), BSA 1.52 m².',
    clinicalExamination: 'BP 120/74 mmHg, HR 68 bpm, comfortable at rest and walking briskly.',
    investigations: [{ parameter: 'Energy Loss Index (ELI) Adjustment', siValue: 'STJ = 2.4 cm (AA = 4.52 cm²); AVA = 0.88 cm² -> Energy Loss Coefficient = (0.88 × 4.52) / (4.52 − 0.88) = 1.09 cm²; ELI = 1.09 / 1.52 = 0.72 cm²/m² (>0.60 cm²/m² -> only MODERATE net haemodynamic load!)' }],
    clinicalVignette:
      'A small-framed woman with a **narrow sinotubular junction (STJ diameter 24 mm, <30 mm)** has a Doppler Continuity AVA of **0.88 cm²** (mean gradient 42 mmHg), YET cardiac catheterisation measures a **peak-to-peak / net mean gradient of only 28 mmHg (moderate AS)**! What fluid-dynamic phenomenon explains why **Doppler gradients exceed invasive catheter gradients** specifically when the **ascending aorta / STJ is SMALL (<30 mm)**?',
    options: [
      'A giant dilated ascending aorta (>50 mm) maximises pressure recovery',
      '**Pressure Recovery Phenomenon** — as high-velocity blood exits the vena contracta into a **NARROW ascending aorta / STJ (<30 mm)**, minimal turbulent eddy dissipation occurs and kinetic energy smoothly converts BACK into **static pressure** downstream (so invasive cath in the ascending aorta measures a LOWER net gradient than Doppler at the vena contracta!) — accounted for non-invasively by the **Energy Loss Index (`ELI = [AVA × A_A] / [(A_A − AVA) × BSA]`, severe AS <0.60 cm²/m²)**!',
      'Doppler always underestimates true catheter gradient in a narrow ascending aorta',
      'Pressure recovery only occurs in mitral regurgitation, never in aortic stenosis or prosthetic aortic valves',
      'Pressure recovery eliminates the need to measure LVOT diameter',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Exact opposite! A LARGE dilated aorta (>40–50 mm) creates massive turbulent eddies that lose kinetic energy as heat (ZERO pressure recovery!), whereas a **SMALL STJ (<30 mm)** maximises pressure recovery!',
      'Correct: In a **small STJ (<30 mm)** (or inside a **bileaflet mechanical aortic prosthesis**!), kinetic energy converts back to static pressure downstream (**Pressure Recovery**) -> Doppler overestimates net LV energy loss vs invasive cath -> calculate **Energy Loss Index (`ELI <=0.60 cm²/m² = severe`)**!',
      'Incorrect: Pressure recovery causes Doppler (which sees the peak vena contracta velocity) to **OVERESTIMATE** net catheter gradient!',
      'Incorrect: Pressure recovery is classically prominent in **small native STJ (<30 mm)** AND **small bileaflet mechanical aortic valves (St. Jude / On-X central slit jet)**!',
      'Incorrect: Continuity AVA (requiring LVOT diameter) is still an input into the Energy Loss Index formula.',
    ],
    correctAnswerExplanation:
      '**Pressure Recovery** explains one of the classic Doppler-vs-Catheterisation discrepancies tested on cardiology boards (**ASE/EACVI 2017 AS Guidelines**):\n• **Mechanism**: CW Doppler measures peak velocity at the narrowest point (**vena contracta**), where static pressure is lowest. Downstream in the ascending aorta, if the **sinotubular junction (STJ) is SMALL (<30 mm)**, the jet decelerates smoothly with little turbulence, converting kinetic energy back into static pressure (**pressure recovery**) -> the **actual net pressure drop** experienced by the LV (and measured by invasive cath!) is **LOWER** than the CW Doppler gradient!\n• **Energy Loss Index (ELI)**: `ELI = [(AVA × A_A) / (A_A − AVA)] / BSA`, where `A_A` = aortic cross-sectional area at the STJ (**Severe AS = ELI <=0.60 cm²/m²**!).\n• Also crucial in **bileaflet mechanical AVR (e.g. St. Jude)**, where the tiny high-velocity central slit produces marked localised pressure recovery -> misleadingly high CW gradients on a completely normal mechanical AVR!',
    pathophysiology:
      'By Bernoulli conservation of energy, laminar deceleration into a narrow sinotubular junction (<30 mm) converts jet kinetic energy back into downstream static pressure rather than dissipating it as turbulent heat.',
    diagnosticReasoningPathway:
      'Spot discordant Doppler severe AS in a small-statured patient or prosthetic valve -> measure STJ diameter (if <30 mm, pressure recovery is significant!) -> calculate ELI (<=0.60 cm²/m² = severe).',
    clinicalManagementImplications:
      'Prevents premature valve replacement in asymptomatic small-aorta patients whose true net haemodynamic load (ELI >0.60 cm²/m²) is still moderate, and prevents false diagnosis of prosthetic AVR obstruction!',
    examinationPearl:
      '**Pressure Recovery**: Happens when **STJ <30 mm** (or **bileaflet mechanical AVR central slit**!) -> **Doppler OVERESTIMATES true net cath gradient**! Correct with **Energy Loss Index (ELI <=0.60 cm²/m² = Severe)**!',
    commonExaminationTrap:
      'Thinking pressure recovery happens in a DILATED aorta — the exact opposite is true (**SMALL STJ <30 mm = HIGH pressure recovery**; dilated aorta = turbulent energy loss = NO recovery)!',
    guidelineComparisonNotes:
      'ASE/EACVI 2017 AS Guidelines and ASE 2024 Prosthetic Valve Guidelines recommend computing ELI whenever STJ <30 mm or evaluating bileaflet mechanical AVR gradients.',
    limitationsOfSingleViewOrData:
      'Verify exact STJ diameter on high-PLAX (or CT) because `A_A` is sensitive to STJ measurement.',
    guidelineIds: ['ase-eacvi-2017-aortic-stenosis', 'ase-2024-prosthetic-valves'],
  }),

  buildEchoExpansionQuestion({
    num: 53,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Mitral Stenosis Planimetry vs Pressure Half-Time (PHT = 220 / MVA) — Exact Situations Where PHT Fails (Severe AR, Post-PMBV, Stiff LV, ASD)',
    category: 'Valvular heart disease',
    subcategory: 'Mitral stenosis quantification & PHT traps',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '54-year-old female with rheumatic mitral stenosis AND concomitant moderate-to-severe aortic regurgitation',
    medicalHistory: 'Rheumatic heart disease; direct 3D/PSAX mitral leaflet-tip planimetry = 1.15 cm² (severe MS <=1.5 cm²), mean transmitral gradient 11 mmHg, YET PHT = 125 ms (yielding PHT MVA = 220/125 = 1.76 cm²!).',
    clinicalExamination: 'Opening snap + diastolic rumble + early diastolic AR decrescendo murmur.',
    investigations: [{ parameter: 'Rheumatic MS Quantification', siValue: '3D/2D PSAX leaflet-tip planimetry = 1.15 cm² (SEVERE MS <=1.5 cm²); PHT = 125 ms -> PHT MVA = 1.76 cm² (falsely UNDERESTIMATES MS severity due to concurrent AR!)' }],
    clinicalVignette:
      'In a 54-year-old woman with **rheumatic mitral stenosis AND concomitant moderate-to-severe aortic regurgitation**, direct 2D/3D **PSAX leaflet-tip planimetry** measures **MVA = 1.15 cm²** (severe MS <=1.5 cm²!) and mean gradient is 11 mmHg, YET the **Pressure Half-Time (PHT)** formula (`MVA = 220 / PHT`) reads **1.76 cm²** (falsely mild/moderate!). Why does **concurrent Aortic Regurgitation invalidate PHT** — and what is the **GOLD-STANDARD** reference measurement for rheumatic MS?',
    options: [
      'Aortic regurgitation prolongs PHT and falsely makes mild MS look critical',
      '**Direct 2D/3D PSAX Leaflet-Tip Planimetry (at the narrowest funnel orifice!) is the GOLD STANDARD for rheumatic MS (Severe MS <=1.5 cm²)** — **PHT (`220 / PHT`) is INVALID** in: (1) **Significant Aortic Regurgitation** (regurgitant AR fills the LV rapidly in diastole -> **SHORTENS PHT -> falsely OVERESTIMATES MVA / underestimates MS severity!**), (2) **Immediately (<48–72h) after Balloon Mitral Valvuloplasty (PMBV)** (abrupt LA/LV compliance shift invalidates PHT -> use planimetry!), (3) **Stiff elderly LV / calcific MAC-MS** (high LVEDP shortens PHT!), and (4) **Large ASD (Lutembacher syndrome)** (LA decompresses across ASD -> shortens PHT)!',
      'Severe mitral stenosis is defined as MVA <=1.0 cm² only, never <=1.5 cm²',
      'PHT is the gold standard immediately on the cath table 5 minutes after percutaneous mitral balloon valvuloplasty',
      'Always perform mitral planimetry at the mid-ventricular papillary muscle level',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Exact opposite! Significant AR rapidly fills the LV in diastole, raising LV pressure faster -> **SHORTENS PHT** -> `220 / small PHT` = **falsely LARGE MVA (underestimates MS severity!)**.',
      'Correct: **2D/3D PSAX leaflet-tip planimetry** is the **gold standard** (Severe MS **<=1.5 cm²**); **PHT fails** in **significant AR, immediately post-PMBV (<72h), stiff LV/MAC-MS, and large ASD (Lutembacher)**!',
      'Incorrect: Under **2025 ESC/EACTS & 2020 ACC/AHA VHD Guidelines**, **Clinically Significant / Severe MS is defined as MVA <=1.5 cm²** (very severe <=1.0 cm²)!',
      'Incorrect: Classic board trap! Immediately after PMBV, acute changes in LA/LV compliance make PHT completely unreliable for 48–72 hours -> **MUST use 2D/3D planimetry** to verify procedural success!',
      'Incorrect: Planimetry MUST be acquired precisely at the **narrowest leaflet tips** in PSAX (not at the base or papillary muscles!).',
    ],
    correctAnswerExplanation:
      'Master every **Rheumatic Mitral Stenosis Echo Rule** (**2025 ESC/EACTS VHD Guidelines**):\n1. **Severe (Clinically Significant) MS Cutoff**: **MVA <=1.5 cm²** (Very Severe <=1.0 cm²; mean gradient typically >10 mmHg at normal HR 60–80 bpm — always report HR with MS gradient!).\n2. **Gold Standard Measurement**: **Direct 2D/3D PSAX Planimetry at the exact mitral leaflet tips** (3D multiplanar reconstruction ensures true perpendicular cut at the narrowest funnel!).\n3. **4 Classic PHT (`220 / PHT`) Failure Traps**:\n   • **Moderate-to-Severe AR**: Rapid LV filling shortens PHT -> **falsely OVERESTIMATES MVA** (underestimates MS!).\n   • **Immediately Post-PMBV (<48–72 hours)**: Acute LA/LV compliance changes invalidate PHT -> **use Planimetry**!\n   • **Stiff LV / Calcific Degenerative MAC-MS**: High LV stiffness shortens PHT -> use Continuity Equation or 3D planimetry!\n   • **Large ASD (Lutembacher Syndrome)**: LA unloads into RA -> lowers gradient & shortens PHT!\n4. **Wilkins Score (<=8 favourable for PMBV)** assesses 4 features (1–4 pts each): **Leaflet Mobility, Thickness, Calcification, Subvalvular Thickening** (always do **TOE** pre-PMBV to exclude **LA/LAA thrombus** and **>moderate MR** — both contraindicate PMBV!).',
    pathophysiology:
      'Aortic regurgitant volume simultaneously fills the LV alongside transmitral flow, accelerating LV diastolic pressure rise and shortening LA–LV pressure half-time independently of the true stenotic mitral orifice area.',
    diagnosticReasoningPathway:
      'Acquire 3D/2D PSAX planimetry at exact leaflet tips (1.15 cm² <=1.5 cm² = Severe MS) -> recognise concurrent AR invalidates PHT -> evaluate Wilkins score & TOE (exclude LAA clot / >=moderate MR) for PMBV vs surgical MVR!',
    clinicalManagementImplications:
      'Prevents under-calling severe rheumatic MS in patients with concomitant rheumatic AR or misjudging balloon valvuloplasty results on the cath table.',
    examinationPearl:
      '**Severe MS = MVA <=1.5 cm²** (**3D/2D Leaflet-Tip Planimetry = Gold Standard!**). **PHT (`220/PHT`) FAILS** in: **(1) Moderate/Severe AR**, **(2) Immediately Post-PMBV (<72h)**, **(3) Calcific MAC-MS / Stiff LV**, **(4) ASD (Lutembacher)** — all **SHORTEN PHT -> falsely BIG MVA**!',
    commonExaminationTrap:
      'Using PHT 10 minutes after percutaneous mitral balloon commissurotomy to declare procedural success instead of 2D/3D leaflet-tip planimetry.',
    guidelineComparisonNotes:
      'Both 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines define clinically significant MS as MVA <=1.5 cm² and designate 2D/3D planimetry as the reference standard.',
    limitationsOfSingleViewOrData:
      'Heavy calcific shadowing or oblique 2D PSAX slicing can distort planimetry — 3D multiplanar reconstruction (MPR) aligns the exact narrowest leaflet-tip plane.',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 54,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Primary Mitral Regurgitation Quantification (PISA EROA >=0.40 cm², Vena Contracta >=0.7 cm) & Class I Asymptomatic Surgical Triggers (LVEF <=60%, LVESD >=40 mm)',
    category: 'Valvular heart disease',
    subcategory: 'Primary MR quantification & surgical timing',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    patientDemographics: '59-year-old asymptomatic male with flail P2 scallop, severe primary MR, LVEF 58%, LVESD 42 mm',
    medicalHistory: 'Completely asymptomatic (runs 5 km effortlessly); P2 flail leaflet, PISA EROA 0.52 cm², Regurgitant Volume 74 mL, Vena Contracta 0.8 cm, LVEF 58%, LVESD 42 mm.',
    clinicalExamination: 'BP 124/76 mmHg, HR 64 bpm, loud holosystolic apical murmur radiating to axilla.',
    investigations: [{ parameter: 'Primary MR Quantification', siValue: 'Flail P2; Vena Contracta 0.8 cm (>=0.7), PISA EROA 0.52 cm² (>=0.40), RVol 74 mL (>=60), LVEF 58% (<=60%!), LVESD 42 mm (>=40 mm!)' }],
    clinicalVignette:
      'A completely asymptomatic 59-year-old man has **severe degenerative primary MR (flail P2 scallop)** with **Vena Contracta 0.8 cm**, **PISA EROA 0.52 cm²**, **Regurgitant Volume 74 mL**, **LVEF 58%**, and **LVESD 42 mm**. Under the **2025 ESC/EACTS & 2020 ACC/AHA VHD Guidelines**, what is the **Class I** management recommendation — and why is **LVEF 58% ALREADY ABNORMAL** in severe primary MR?',
    options: [
      'Watchful waiting until LVEF falls below 45% or NYHA Class III symptoms appear',
      '**Prompt Surgical Mitral Valve REPAIR (Class I!)** — in **severe primary MR**, low-impedance unloading into the left atrium masks systolic decline, so **LVEF <=60% AND/OR LVESD >=40 mm** ALREADY indicate **early LV systolic dysfunction** constituting a **Class I indication for surgical MV repair** even when completely asymptomatic (and even with LVEF >60% & LVESD <40 mm, **new-onset AF**, **resting sPAP >50 mmHg**, **marked LA dilation LAVI >=60 mL/m²**, or **low-risk durable repair at a Heart Valve Centre** support early repair per 2025 ESC/EACTS VHD)!',
      'Transcatheter M-TEER is Class I first-line over surgical MV repair in a healthy 59-year-old',
      'Start high-dose ACE inhibitor therapy to cure degenerative flail P2 MR medically',
      'Surgical mechanical mitral valve replacement is preferred over surgical repair for isolated P2 flail',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Waiting until LVEF drops <45% causes irreversible postoperative myocardial dysfunction and dramatically worse long-term survival!',
      'Correct: **LVEF <=60%** OR **LVESD >=40 mm** in asymptomatic severe primary MR is a **Class I indication for Surgical Mitral Valve REPAIR** (which restores normal life expectancy when performed early at a skilled repair centre)!',
      'Incorrect: In a low-risk 59-year-old with isolated P2 flail, **surgical MV repair** (>95% durable freedom from MR!) is Class I; M-TEER in primary MR is reserved for **high/prohibitive surgical risk** (Class IIa/IIb)!',
      'Incorrect: Vasodilators/ACE inhibitors do NOT slow progression or cure degenerative primary organic MR in normotensive patients!',
      'Incorrect: Surgical **REPAIR** is vastly superior to replacement in degenerative P2 flail (lower operative mortality, preserved subvalvular apparatus/LVEF, no anticoagulation!).',
    ],
    correctAnswerExplanation:
      'Memorise **Severe Primary MR Quantitative Cutoffs (ASE 2017)** AND **Surgical Triggers (2025 ESC/EACTS VHD)**:\n• **Severe Primary MR**: **Vena Contracta >=0.7 cm** (biplane >=0.8 cm), **PISA EROA >=0.40 cm²**, **Regurgitant Volume >=60 mL**, **Regurgitant Fraction >=50%**, **Systolic PV Flow Reversal** (PISA tip: shift colour baseline **TOWARD** the jet to **30–40 cm/s**; beware **late-systolic MVP jets**, where single-frame PISA overestimates total RVol!).\n• **Class I Surgical MV REPAIR Triggers**:\n  1. **Any symptoms** (NYHA II–IV, LVEF >30%)\n  2. **Asymptomatic + LVEF <=60% OR LVESD >=40 mm**!\n• **Class IIa Early Repair Triggers** (even if LVEF >60% & LVESD <40 mm!): **New-onset AF**, **Resting sPAP >50 mmHg**, **LAVI >=60 mL/m² (or LA diameter >=55 mm)**, OR **flail leaflet / low-risk repairable valve (>95% repair likelihood) at a Heart Valve Centre**!',
    pathophysiology:
      'Systolic unloading into the low-pressure LA artificially boosts LVEF by ~10%; thus an LVEF of 58% or LVESD >=40 mm reflects established intrinsic myocardial contractile damage.',
    diagnosticReasoningPathway:
      'Confirm severe primary MR (flail P2, VC >=0.7, EROA >=0.40, RVol >=60) -> check Class I LV triggers (LVEF <=60% or LVESD >=40 mm -> BOTH met!) -> refer for Class I surgical MV repair at a Heart Valve Centre!',
    clinicalManagementImplications:
      'Timely surgical repair before LVEF <60% or LVESD >40 mm restores survival identical to the age-matched general population.',
    examinationPearl:
      '**Severe Primary MR**: **VC >=0.7 cm, EROA >=0.40 cm², RVol >=60 mL, RF >=50%**! **Class I Asymptomatic Surgical Repair Cutoffs**: **LVEF <=60% OR LVESD >=40 mm**! (Class IIa: **AF, sPAP >50, LAVI >=60, Flail / High-Success Repair Centre**)!',
    commonExaminationTrap:
      'Wait-and-watch management for an asymptomatic flail P2 patient with LVEF 58% thinking "LVEF 58% is normal!"',
    guidelineComparisonNotes:
      '2025 ESC/EACTS VHD and 2020 ACC/AHA VHD Guidelines align tightly on LVEF <=60% and LVESD >=40 mm as Class I surgical triggers for asymptomatic severe primary MR.',
    limitationsOfSingleViewOrData:
      'In late-systolic mitral valve prolapse (holosystolic jet absent in early systole!), single-frame PISA EROA overestimates severity — check Regurgitant Volume and LV/LA remodelling.',
    guidelineIds: ['esc-eacts-2025-vhd', 'ase-2017-native-regurgitation'],
  }),

  buildEchoExpansionQuestion({
    num: 55,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Chronic Severe Aortic Regurgitation — Quantitative Severity Cutoffs & Exact Class I Asymptomatic Surgical Thresholds (LVEF <=50–55%, LVESD >50 mm / >25 mm/m²)',
    category: 'Valvular heart disease',
    subcategory: 'Chronic severe AR surgical thresholds',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '48-year-old asymptomatic male with bicuspid aortic valve, severe chronic AR, LVEF 52%, LVESD 51 mm (26.5 mm/m²)',
    medicalHistory: 'Asymptomatic chronic severe AR; Vena Contracta 0.72 cm, EROA 0.36 cm², RVol 68 mL, holodiastolic descending aortic flow reversal, LVEF 52%, LVESD 51 mm (LVESDi 26.5 mm/m²).',
    clinicalExamination: 'BP 146/56 mmHg (wide pulse pressure), bounding water-hammer pulse, early diastolic decrescendo murmur.',
    investigations: [{ parameter: 'Chronic Severe AR TTE', siValue: 'VC 0.72 cm (>0.6), EROA 0.36 cm² (>=0.30), RVol 68 mL (>=60), PHT 185 ms (<200), LVEF 52%, LVESD 51 mm (LVESDi 26.5 mm/m² > 25 mm/m²!)' }],
    clinicalVignette:
      'An asymptomatic 48-year-old man with a bicuspid aortic valve has **severe chronic aortic regurgitation** (VC 0.72 cm, EROA 0.36 cm², RVol 68 mL, holodiastolic aortic reversal) with **LVEF 52%** and **LVESD 51 mm (indexed LVESDi 26.5 mm/m²)**. Under **2025 ESC/EACTS** and **2020 ACC/AHA VHD Guidelines**, what is the exact management — and how do the **asymptomatic LVEF & LVESDi surgical cutoffs** compare between ESC and ACC/AHA?',
    options: [
      'Continue nifedipine vasodilator therapy and defer surgery until LVEF falls below 40%',
      '**Class I Surgical Aortic Valve Intervention (Repair/Replacement)!** Both guidelines agree on **Class I surgery** for **LVESD >50 mm OR LVESDi >25 mm/m²** (here 51 mm & 26.5 mm/m²!) AND for **LVEF <=50%** (ESC 2025 Class I; **ACC/AHA 2020 Class I already starts at LVEF <=55%**, and **ESC 2025 also supports Class IIa/early surgery at LVEF <=55% or LVESDi >20–22 mm/m²** in low-risk patients — reflecting newer evidence that waiting until LVEF <=50% or LVESDi >25 mm/m² worsens long-term survival!)!',
      'Transcatheter TAVI is Class I first-line for a 48-year-old with pure native bicuspid AR',
      'Only LVEDD >80 mm triggers surgery in asymptomatic severe AR',
      'Severe AR requires EROA >=0.50 cm² before being classified as severe',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Vasodilators do NOT delay the need for surgery in normotensive severe AR, and waiting until LVEF <40% causes irreversible LV failure!',
      'Correct: **LVESD >50 mm / LVESDi >25 mm/m²** (and **LVEF <=50% ESC / <=55% ACC-AHA**, with ESC 2025 also endorsing early surgery at LVEF <=55% / LVESDi >20–22 mm/m² in low-risk!) = **Class I Surgical AV Intervention**!',
      'Incorrect: Pure non-calcified native AR in a 48-year-old has NO calcific anchor for standard TAVI (risk of valve embolisation/PVL!) — **Surgery (SAVR / valve-sparing repair / Ross)** is Class I!',
      'Incorrect: **End-SYSTOLIC diameter (LVESD >50 mm / LVESDi >25 mm/m²)** is the primary Class I trigger (LVEDD >65–70 mm is only a secondary/older marker).',
      'Incorrect: Severe AR EROA cutoff is **>=0.30 cm²** (NOT 0.50 — contrast Primary MR **>=0.40 cm²** and Severe TR **>=0.40 cm²**!).',
    ],
    correctAnswerExplanation:
      'High-yield **Severe Chronic AR Cutoffs & Surgical Triggers** (**ASE 2017**, **2025 ESC/EACTS**, **2020 ACC/AHA**):\n• **Severe AR Echo Criteria**: **Vena Contracta >0.6 cm**, **PISA EROA >=0.30 cm²** (note: LOWER than MR’s 0.40!), **RVol >=60 mL**, **RF >=50%**, **Jet width / LVOT >=65%**, **PHT <200 ms**, **Holodiastolic Descending/Abdominal Aortic Flow Reversal** (end-diastolic >20 cm/s).\n• **Asymptomatic Surgical Triggers (Notice the Critical ESC vs ACC/AHA Nuance!)**:\n  - **Symptomatic severe AR**: **Class I Surgery**.\n  - **Asymptomatic + LVEF <=50% (ESC Class I) / LVEF <=55% (ACC/AHA Class I; ESC 2025 Class IIa for low-risk <=55%!)**.\n  - **Asymptomatic + LVESD >50 mm OR LVESDi >25 mm/m² (Class I both!)** — and **LVESDi >20–22 mm/m²** (Class IIa low-risk in ESC 2025 / emerging data showing survival penalty above 20 mm/m²!).\n  - Remember: **Body-size indexing (LVESDi >25 mm/m²)** is CRITICAL in women and small adults whose LVESD may never reach 50 mm before irreversible damage!',
    pathophysiology:
      'Chronic severe AR imposes combined volume AND pressure overload; once LVESD exceeds 50 mm (25 mm/m²) or LVEF dips to 50–55%, myocardial fibrosis accelerates and postoperative survival declines.',
    diagnosticReasoningPathway:
      'Confirm severe AR (VC >0.6, EROA >=0.30, RVol >=60, holodiastolic aortic reversal) -> check LVESD (>50 mm), LVESDi (>25 mm/m²), LVEF (<=50–55%), and ascending aorta size (BAV >=50–55 mm) -> refer for surgical repair/SAVR!',
    clinicalManagementImplications:
      'Always index LVESD to BSA (`LVESDi`) in every chronic AR report so small-framed patients are not missed before irreversible LV failure.',
    examinationPearl:
      '**Severe AR Cutoffs**: **VC >0.6 cm, EROA >=0.30 cm², RVol >=60 mL, PHT <200 ms, Holodiastolic Aortic Reversal**! **Asymptomatic Surgery**: **LVEF <=50% (ESC) / <=55% (ACC/AHA)** OR **LVESD >50 mm / LVESDi >25 mm/m²** (low-risk >20–22 mm/m²)!',
    commonExaminationTrap:
      'Using MR’s EROA cutoff (>=0.40 cm²) for AR (AR is >=0.30 cm²!) or forgetting to index LVESD to BSA in a small-statured woman.',
    guidelineComparisonNotes:
      '2020 ACC/AHA VHD sets Class I asymptomatic AR LVEF at <=55%, whereas 2025 ESC/EACTS VHD sets Class I at <=50% (and Class IIa at <=55% / LVESDi >20–22 mm/m² in low surgical risk).',
    limitationsOfSingleViewOrData:
      'When TTE AR quantification is discordant or eccentric, **Cardiac MRI phase-contrast regurgitant fraction (>=33–40%) and LV volumes** provide the gold-standard tie-breaker!',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd', 'ase-2017-native-regurgitation'],
  }),

  buildEchoExpansionQuestion({
    num: 56,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Valvular heart disease',
    linkedEchoCaseId: 'echo_case_pilot_014',
    title: 'Prosthetic Aortic Valve Haemodynamics (ASE 2024 Guidelines) — Separating Normal Function, Patient–Prosthesis Mismatch (PPM) & True Structural Valve Degeneration / Thrombosis',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic aortic valve evaluation (ASE 2024)',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '73-year-old obese male (BSA 2.18 m²) 4 years after Size 21 aortic bioprosthesis with mean gradient 28 mmHg',
    medicalHistory: 'Size 21 stented aortic bioprosthesis (compare Size 23 bioprosthesis in linked PLAX case); mean gradient 28 mmHg (was ALREADY 26 mmHg at 30-day post-op baseline!).',
    clinicalExamination: 'BP 132/78 mmHg, HR 68 bpm, crisp valve sounds, mild exertional dyspnoea.',
    investigations: [{ parameter: 'Prosthetic AVR Doppler (ASE 2024)', siValue: 'Vmax 3.4 m/s, Mean Gradient 28 mmHg (unchanged from 26 mmHg post-op!), EOA 1.32 cm², Indexed EOAi = 1.32 / 2.18 = 0.61 cm²/m², DVI = 0.34 (>0.25!), Acceleration Time (AT) = 74 ms (<100 ms!), rounded triangular jet contour, thin mobile leaflets' }],
    clinicalVignette:
      'A 73-year-old man (BSA 2.18 m²) with a Size 21 aortic bioprosthesis has a **mean gradient of 28 mmHg** — almost identical to his **30-day postoperative baseline (26 mmHg)**. His leaflets appear thin and mobile, **DVI = 0.34 (>0.25)**, **Acceleration Time (AT) = 74 ms (<100 ms)** with an early-peaking triangular CW contour, and **indexed EOA (EOAi) = 0.61 cm²/m²**. Under the **2024 ASE Prosthetic Valve Guidelines**, what is the exact diagnosis?',
    options: [
      'Acute obstructive prosthetic valve thrombosis requiring emergent fibrinolysis',
      'Severe calcific structural valve degeneration (SVD) requiring immediate redo SAVR',
      '**Severe Patient–Prosthesis Mismatch (PPM) with a NORMALLY FUNCTIONING prosthesis** — distinguished from intrinsic **prosthetic stenosis/thrombosis/SVD** by: (1) **Baseline gradient was ALREADY elevated post-op (no serial jump >=10 mmHg!)**, (2) **Normal thin mobile leaflets**, (3) **Preserved DVI (>0.25–0.30)**, and (4) **SHORT Acceleration Time (AT <100 ms, early-peaking triangular jet!)** — whereas **true intrinsic prosthetic obstruction (SVD / thrombus / pannus)** shows **serial mean gradient jump >=10–20 mmHg**, **DVI <0.25**, **prolonged rounded late-peaking AT >=100 ms**, **AT/ET ratio >=0.37**, and abnormal leaflet thickening/immobility on **4D Cardiac CT / TOE**!',
      'Normal prosthetic valve with zero PPM because EOAi is 0.61 cm²/m²',
      'Severe paravalvular aortic regurgitation',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Prosthetic valve thrombosis causes a NEW acute jump in gradient (>=10 mmHg), thickened/immobile leaflets (HALT on 4D CT), DVI <0.25, and prolonged rounded AT >=100 ms!',
      'Incorrect: SVD causes progressive serial gradient increase (>=10–20 mmHg from post-op baseline!) with calcified/thickened leaflets and prolonged AT >=100 ms.',
      'Correct: High gradient PRESENT SINCE DAY 30 + normal thin leaflets + **DVI >0.25 (0.34)** + **SHORT AT <100 ms (74 ms)** + low **EOAi <=0.65 cm²/m²** (or <=0.55 in BMI >=30!) = **Patient–Prosthesis Mismatch (PPM)** on a normally functioning valve!',
      'Incorrect: Severe PPM is defined as **EOAi <=0.65 cm²/m²** (or **<=0.55 cm²/m²** if BMI >=30 kg/m² per VARC-3 / ASE 2024!).',
      'Incorrect: Severe AR causes elevated high-flow gradient with diastolic regurgitant jet, not isolated chronically stable low EOAi.',
    ],
    correctAnswerExplanation:
      'The **2024 ASE Prosthetic Valve Guidelines** provide a crystal-clear algorithm separating **PPM** from **True Intrinsic Prosthetic Obstruction (SVD / Thrombosis / Pannus)**:\n• **Normal Prosthetic AVR**: Vmax <3 m/s, MG <20 mmHg, **DVI >=0.30**, **AT <80–100 ms** (triangular early peak).\n• **Patient–Prosthesis Mismatch (PPM — valve too small for patient’s BSA, NOT broken!)**:\n  - Elevated gradient **ALREADY PRESENT on the 30-day post-op baseline echo**!\n  - **Thin, normally moving leaflets** + **Measured EOA matches manufacturer reference EOA**!\n  - **DVI >0.25–0.30** + **SHORT AT (<100 ms, AT/ET <0.37)** + **Low Indexed EOAi** (Moderate PPM: 0.66–0.85 [0.56–0.70 if BMI >=30]; **Severe PPM: <=0.65 cm²/m² [<=0.55 if BMI >=30]**!).\n• **True Intrinsic Prosthetic Obstruction (Thrombus / Pannus / SVD)**:\n  - **NEW serial rise in mean gradient >=10 mmHg** (severe SVD: >=20 mmHg rise to >=30 mmHg!) from baseline!\n  - **DVI <0.25** + **Prolonged Acceleration Time (AT >=100 ms, rounded symmetric jet, AT/ET >=0.37!)**\n  - **Next Test**: **4D ECG-gated Cardiac CT** (gold standard to detect **HALT [hypoattenuated leaflet thickening] / thrombosis**, which responds to **oral anticoagulation** — vs **pannus** [high-attenuation subvalvular fibrotic ring] or calcific SVD)!',
    pathophysiology:
      'A structurally normal small prosthesis presents a fixed orifice area that is inadequate for a large patient’s BSA/cardiac output (PPM), preserving rapid early-peaking acceleration (AT <100 ms) and matching reference EOA.',
    diagnosticReasoningPathway:
      'ALWAYS compare against the **30-day post-op baseline fingerprint echo** -> check **DVI** (<0.25 vs >0.25) + **Acceleration Time** (>=100 ms vs <100 ms) + **EOAi** -> if NEW gradient rise or AT >=100 ms -> order **4D Cardiac CT / TOE** for HALT/thrombosis/pannus!',
    clinicalManagementImplications:
      'Prevents inappropriate anticoagulation or redo surgery for stable PPM, while catching reversible **bioprosthetic valve thrombosis (HALT)** early via 4D CT when gradient jumps >=10 mmHg!',
    examinationPearl:
      '**Prosthetic AVR (ASE 2024)**: **PPM** = Elevated **since Day 30**, **AT <100 ms**, **DVI >0.25**, **EOAi <=0.65** (<=0.55 if BMI >=30)! **True Obstruction (Thrombus/SVD/Pannus)** = **NEW MG rise >=10 mmHg**, **DVI <0.25**, **AT >=100 ms (AT/ET >=0.37)** -> Order **4D Cardiac CT (HALT)**!',
    commonExaminationTrap:
      'Diagnosing "bioprosthetic valve stenosis" without checking the 30-day post-op baseline echo, Acceleration Time (<100 ms), and DVI (>0.25) — mistaking stable PPM for valve failure.',
    guidelineComparisonNotes:
      'ASE 2024 Prosthetic Valve Guidelines updated AT cutoff (>=100 ms, AT/ET >=0.37) and VARC-3 BMI-adjusted PPM cutoffs (<=0.55 if BMI >=30) alongside 4D CT for HALT.',
    limitationsOfSingleViewOrData:
      'Always obtain a 30-day postoperative "fingerprint" TTE in every surgical AVR and TAVI patient — without a baseline, serial gradient progression cannot be tracked.',
    guidelineIds: ['ase-2024-prosthetic-valves', 'esc-eacts-2025-vhd'],
  }),
];
