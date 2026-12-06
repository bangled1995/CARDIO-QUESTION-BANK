import type { CardiologyEchoQuestionRecord } from '../../../src/types/echoQuestions.ts';
import { buildEchoExpansionQuestion } from './echoExpansionHelpers.ts';

/**
 * Phase 7C Echocardiography Masterclass Expansion — Batch 03 (14 questions: ECHO-EXP-029 to ECHO-EXP-042)
 * Categories: LV systolic function and wall motion (5 -> 15/15 = 25/25!) & Diastolic function (9/15)
 */
export const ECHO_EXPANSION_BATCH_03: CardiologyEchoQuestionRecord[] = [
  buildEchoExpansionQuestion({
    num: 29,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    linkedEchoCaseId: 'echo_case_pilot_006',
    title: 'Severe Functional (Secondary) Mitral Regurgitation in HFrEF — Disproportionate vs Proportionate MR & COAPT vs MITRA-FR Criteria',
    category: 'Heart failure',
    subcategory: 'Secondary MR in HFrEF (COAPT criteria)',
    difficulty: 'Specialist',
    questionType: 'Clinical trial evidence',
    guidelineFramework: 'ESC',
    patientDemographics: '68-year-old male with HFrEF (LVEF 30%), dilated LA, and severe secondary MR despite maximal quadruple GDMT',
    medicalHistory: 'Dilated cardiomyopathy, NYHA III despite maximal ARNI, carvedilol, eplerenone, dapagliflozin, and CRT; EROA 0.38 cm², LVEDV 190 mL (LVESD 58 mm), sPAP 52 mmHg.',
    clinicalExamination: 'BP 108/68 mmHg, HR 66 bpm, apical holosystolic murmur, mild basal crackles.',
    investigations: [{ parameter: 'A4C TTE (linked severe HF + MR case)', siValue: 'LVEF 30%, LVEDV 190 mL (LVESD 58 mm <=70 mm), severe secondary MR (EROA 0.38 cm²), sPAP 52 mmHg (<70 mmHg), preserved RV' }],
    clinicalVignette:
      'A 68-year-old man with severe HFrEF and secondary MR (compare linked A4C severe HF/MR case) remains NYHA Class III despite **maximally tolerated quadruple GDMT + CRT**. His TTE shows **LVEF 30%**, **LVESD 58 mm (<=70 mm)**, **severe secondary MR (EROA 0.38 cm²)**, **sPAP 52 mmHg (<70 mmHg)**, and no severe RV dysfunction. Based on **COAPT, RESHAPE-HF2, and 2025 ESC/EACTS VHD Guidelines**, what is the **Class I** Heart Team recommendation?',
    options: [
      'Isolated surgical mechanical mitral valve replacement as first-line therapy over TEER',
      '**Transcatheter Edge-to-Edge Mitral Repair (M-TEER / MitraClip — Class I in 2025 ESC/EACTS VHD for COAPT-eligible patients!)** — because he meets **COAPT criteria** (persistent NYHA II–IV on maximal GDMT + CRT, **LVEF 20–50%**, **LVESD <=70 mm**, **sPAP <=70 mmHg**, no severe RV dysfunction, **disproportionately severe MR** relative to LV dilation!), where M-TEER reduced **HF hospitalisations by 47% AND all-cause mortality by 38% (NNT = 6 at 2 years!)**, reinforced by **RESHAPE-HF2**!',
      'Withhold M-TEER because MITRA-FR proved M-TEER never works in any secondary MR patient',
      'Discontinue GDMT and implant a durable LVAD immediately despite NYHA III',
      'Perform balloon mitral valvuloplasty',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Isolated surgical MV replacement/repair for secondary MR carries high perioperative risk with NO proven survival gain over M-TEER in COAPT-like HFrEF!',
      'Correct: Maximally optimised GDMT/CRT + LVEF 20–50% + LVESD <=70 mm + sPAP <=70 mmHg + severe disproportionate SMR = textbook **COAPT** profile -> **Class I M-TEER (2025 ESC/EACTS VHD)**!',
      'Incorrect: MITRA-FR enrolled patients with MASSIVELY dilated LVs (mean LVEDVi 135 mL/m²), smaller MR (EROA 0.31 cm² — "proportionate" MR), and suboptimally titrated GDMT!',
      'Incorrect: LVAD is reserved for end-stage INTERMACS 1–4 refractory shock/inotrope-dependent HF failing GDMT/CRT/TEER.',
      'Incorrect: Balloon valvuloplasty treats rheumatic mitral STENOSIS — it would destroy a regurgitant valve!',
    ],
    correctAnswerExplanation:
      'Understanding **COAPT vs MITRA-FR** (and **RESHAPE-HF2**, NEJM 2024 -> now **Class I** in **2025 ESC/EACTS VHD Guidelines**!) is mandatory:\n• **COAPT-Like ("Disproportionate" SMR — M-TEER WINS BIG!)**: Maximised GDMT + CRT first, **LVEF 20–50%**, **LVESD <=70 mm** (NOT severely end-stage dilated!), **severe MR (EROA >=0.30–0.40 cm²)**, **sPAP <=70 mmHg**, no severe RV failure/severe TR -> **M-TEER reduces HF hospitalisations AND all-cause mortality (NNT = 6)!**\n• **MITRA-FR-Like ("Proportionate" SMR — M-TEER NEUTRAL)**: Massively dilated burnt-out LV (**LVESD >70 mm / LVEDVi >135 mL/m²**) with relatively modest MR -> problem is the failing LV muscle itself (consider **LVAD / transplant**, NOT TEER!).',
    pathophysiology:
      'Apical/posterior papillary muscle tethering in LV remodelling prevents leaflet coaptation; when MR severity is disproportionate to LV dilation, clipping the leaflets breaks the volume-overload vicious cycle.',
    diagnosticReasoningPathway:
      'Confirm maximal quadruple GDMT + CRT -> verify COAPT echo gates (LVEF 20–50%, LVESD <=70 mm, sPAP <=70 mmHg, preserved RV, suitable leaflet anatomy) -> Heart Team Class I M-TEER!',
    clinicalManagementImplications:
      'Always optimise quadruple GDMT and CRT FIRST (30–40% of SMR regresses on ARNI/SGLT2i/CRT alone!), then evaluate promptly for M-TEER before LVESD exceeds 70 mm.',
    examinationPearl:
      '**COAPT Criteria for Class I M-TEER (ESC 2025 VHD)**: Maximal **GDMT + CRT first**, **LVEF 20–50%**, **LVESD <=70 mm**, **sPAP <=70 mmHg**, **Severe MR**, **No severe RV failure** -> Cuts **HFH (-47%) & Mortality (-38%)**!',
    commonExaminationTrap:
      'Referring a patient for M-TEER BEFORE optimising quadruple GDMT/CRT, or clipping an end-stage dilated LV with LVESD 78 mm and severe RV failure.',
    guidelineComparisonNotes:
      '2025 ESC/EACTS VHD Guidelines upgraded M-TEER to Class I (Level A) in haemodynamically stable symptomatic COAPT-eligible ventricular SMR.',
    limitationsOfSingleViewOrData:
      'Secondary MR severity is highly dynamic (preload/afterload-dependent) — always assess at euvolaemia, normal BP, and confirm anatomical clip suitability by 3D TOE.',
    guidelineIds: ['esc-eacts-2025-vhd', 'esc-2023-hf-update'],
    trialReferenceIds: ['coapt', 'mitra-fr'],
  }),

  buildEchoExpansionQuestion({
    num: 30,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'LV End-Systolic Volume Index (LVESVi) & Reverse Remodelling — Strongest Echocardiographic Predictor of Post-MI & HFrEF Survival',
    category: 'Heart failure',
    subcategory: 'LVESVi prognostic remodelling',
    difficulty: 'Advanced',
    questionType: 'Diagnostic interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '62-year-old male 6 months after CRT-D + quadruple GDMT initiation for HFrEF',
    medicalHistory: 'Non-ischaemic HFrEF (baseline LVEDV 230 mL, LVESV 165 mL, LVEF 28%); repeat TTE at 6 months shows LVESV 122 mL.',
    clinicalExamination: 'Improved from NYHA III to NYHA I–II, BP 118/72 mmHg, euvolaemic.',
    investigations: [{ parameter: 'Serial 3D/Biplane LV volumes', siValue: 'LVESV fell from 165 mL -> 122 mL (−26% reduction! Standard CRT volumetric response cutoff = >=15% LVESV reduction)' }],
    clinicalVignette:
      'Six months after CRT-D implantation and quadruple GDMT optimisation, a patient’s **LV end-systolic volume (LVESV)** falls from **165 mL to 122 mL (−26% relative reduction)**. In clinical trials and guidelines, what is the standard **volumetric echocardiographic definition of a "CRT Responder"** (reverse LV remodelling), and why is **LVESVi** a stronger survival predictor than LVEDV or LVEF alone post-MI?',
    options: [
      'A >=5% increase in LVEDV defines a positive CRT responder',
      '**>=15% reduction in LV End-Systolic Volume (LVESV)** defines a **volumetric CRT responder** (and >=30% reduction or LVEF >=50% defines a "super-responder"!) — because **LVESVi** integrates BOTH LV dilation AND contractile impairment (whereas LVEF can be artificially propped up by low-impedance MR or shrink in concentric LVH!), making LVESVi the **single strongest echocardiographic predictor of post-MI and HFrEF mortality** (White et al. Circulation)!',
      'CRT response is defined solely by a 2 mm decrease in LA diameter',
      'LVESV reduction has zero correlation with long-term heart failure hospitalisation or mortality',
      'LVESV must fall by at least 75% to count as reverse remodelling',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: An increase in LVEDV indicates adverse remodelling/disease progression, the exact opposite of CRT response!',
      'Correct: **>=15% reduction in LVESV** is the universal echocardiographic definition of CRT volumetric reverse remodelling, and LVESVi is the single strongest volumetric predictor of survival post-MI and in HFrEF!',
      'Incorrect: LA diameter is not the definition of LV reverse remodelling.',
      'Incorrect: Each 10% drop in LVESV after CRT/GDMT strongly correlates with lower all-cause mortality and ventricular arrhythmias!',
      'Incorrect: >=15% LVESV reduction is the established trial cutoff (>=30% = super-responder).',
    ],
    correctAnswerExplanation:
      'Landmark work (White et al., MADIT-CRT, REVERSE, PROVE-HF) established **LV End-Systolic Volume (LVESV / LVESVi)** as the gold-standard echocardiographic surrogate of myocardial remodelling and survival:\n• **CRT Volumetric Responder**: **>=15% reduction in LVESV** at 6–12 months.\n• **CRT Super-Responder**: **>=30% reduction in LVESV** (or LVEF normalisation >=50% — associated with dramatically lower VT/ICD shocks and near-normal survival!).\n• **ASE 2015 Normal Biplane LVESVi Cutoffs**: **Men <=31 mL/m²**, **Women <=24 mL/m²** (Normal LVEDVi: Men <=74 mL/m², Women <=61 mL/m²!).',
    pathophysiology:
      'Resynchronised electrical activation and neurohormonal unloading lower systolic wall stress, shrinking chamber radius and restoring spherical-to-ellipsoidal LV geometry (reverse remodelling).',
    diagnosticReasoningPathway:
      'Compare baseline vs 6-month biplane/3D LVESV using identical imaging protocol -> compute % reduction (`(165 − 122)/165 = 26% >= 15%`) -> classify as positive CRT volumetric responder.',
    clinicalManagementImplications:
      'If a CRT patient shows <15% LVESV reduction ("non-responder"), systematically audit **% biventricular pacing (target >=98%!)**, **lead position**, **AV/VV timing**, **AF with rapid rates**, **anaemia/iron**, and **GDMT optimisation**!',
    examinationPearl:
      '**CRT Volumetric Responder** = **>=15% Reduction in LVESV** at 6 months (**>=30% = Super-Responder**)! ASE 2015 Normal LVESVi: **<=31 mL/m² (M), <=24 mL/m² (F)**!',
    commonExaminationTrap:
      'Calling a CRT patient a "non-responder" after only 4 weeks or using uncalibrated Teichholz linear dimensions instead of biplane/3D LVESV.',
    guidelineComparisonNotes:
      '2015 ASE/EACVI Chamber Quantification and 2021 ESC Pacing & CRT Guidelines adopt >=15% LVESV reduction as the benchmark reverse-remodelling metric.',
    limitationsOfSingleViewOrData:
      'Inter-study foreshortening can mimic or mask a 15% LVESV shift — use 3D TTE or contrast-enhanced biplane Simpson side-by-side.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-2021-pacing-crt'],
  }),

  buildEchoExpansionQuestion({
    num: 31,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'LV Non-Compaction (Excessive Trabeculation — 2023 ESC Cardiomyopathies Guidelines) — Jenni Criteria & Why Isolated Hypertrabeculation Is Now Classified as a Phenotypic Trait',
    category: 'Cardiomyopathies',
    subcategory: 'Excessive LV trabeculation (LVNC)',
    difficulty: 'Specialist',
    questionType: 'Diagnostic interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '28-year-old healthy pregnant woman with incidental apical LV trabeculations and normal LVEF 62%',
    medicalHistory: 'Third-trimester pregnancy; routine echo for innocent flow murmur shows prominent apical trabeculations, normal LVEF 62%, normal GLS −21%, no arrhythmias or family history.',
    clinicalExamination: 'BP 112/68 mmHg, HR 82 bpm, grade 2/6 flow murmur.',
    investigations: [{ parameter: 'PSAX End-Systolic TTE', siValue: 'Apical non-compacted-to-compacted (NC/C) ratio = 2.1 in end-systole with colour flow in deep intertrabecular recesses; completely NORMAL LVEF 62%, normal GLS −21%, normal CMR without LGE' }],
    clinicalVignette:
      'A healthy 28-year-old woman in her third trimester has incidental apical LV hypertrabeculation meeting **Jenni TTE criteria (end-systolic NC/C ratio >2.0 in PSAX)** yet has **completely normal LVEF (62%), normal GLS (−21%), no LGE on CMR, no arrhythmias, and no family history of cardiomyopathy**. How do the **2023 ESC Cardiomyopathies Guidelines** classify isolated excessive LV trabeculation with normal LV function?',
    options: [
      'Definitely lethal LV non-compaction cardiomyopathy requiring immediate primary prevention ICD and lifelong warfarin',
      'Mandatory termination of pregnancy due to mWHO Class IV risk',
      '**The 2023 ESC Cardiomyopathies Guidelines DO NOT classify "LVNC" as a standalone distinct cardiomyopathy — instead terming it "Excessive LV Trabeculation" (a morphological trait!)** that frequently occurs **physiologically and reversibly in pregnancy (~25%!), athletes (~8–18%), and sickle cell anaemia** due to increased preload! When **LVEF, LV volumes, GLS, ECG, and CMR LGE are completely NORMAL** with no family history, prognosis is **EXCELLENT** (NO ICD, NO routine anticoagulation — treat/anticoagulate ONLY if actual LV systolic dysfunction, AF, or mural thrombus is present, and confirm whether trabeculations regress postpartum!)!',
      'Jenni echo criteria are measured in end-DIASTOLE using a ratio >4.0',
      'Every patient with NC/C >2.0 requires prophylactic systemic anticoagulation regardless of LVEF or sinus rhythm',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Over-diagnosing physiological pregnancy/athletic hypertrabeculation as a lethal cardiomyopathy leads to catastrophic unnecessary ICDs and anticoagulation!',
      'Incorrect: Isolated excessive trabeculation with normal LVEF 62% is NOT a contraindication to pregnancy!',
      'Correct: Per **2023 ESC Cardiomyopathies Guidelines**, "LVNC" is reclassified as **"Excessive LV Trabeculation"** — common physiologically in pregnancy & athletes; with normal LVEF/GLS/CMR/ECG and no thrombus/AF, NO ICD and NO anticoagulation!',
      'Incorrect: Classic **Jenni TTE criteria** measure **NC/C >2.0 in END-SYSTOLE (PSAX)** (whereas **Petersen CMR criteria** measure **NC/C >2.3 in END-DIASTOLE**!).',
      'Incorrect: Anticoagulation is indicated ONLY if **LV thrombus**, **atrial fibrillation**, or **prior cardioembolic event** occurs (or considered in severe LV dysfunction LVEF <35–40%), NEVER for isolated normal-EF hypertrabeculation!',
    ],
    correctAnswerExplanation:
      'A major paradigm shift in the **2023 ESC Cardiomyopathies Guidelines** (guaranteed modern board question!):\n1. **Terminology Update**: "LV non-compaction (LVNC)" is **NO LONGER classified as a distinct primary cardiomyopathy** — it is renamed **"Excessive LV Trabeculation"** (a morphological trait that can accompany DCM/HCM/genetic sarcomere mutations OR occur completely **physiologically & reversibly in pregnancy [up to 25%!] and endurance athletes**!).\n2. **Diagnostic Criteria Comparison**:\n   • **Jenni TTE Criterion**: Two-layered myocardium in **PSAX END-SYSTOLE** with **NC/C >2.0** + colour Doppler flow deep inside intertrabecular recesses.\n   • **Petersen CMR Criterion**: **NC/C >2.3 in END-DIASTOLE** (very low specificity in healthy adults/athletes!).\n3. **Management**: Governed strictly by the **underlying phenotype (LVEF, CMR LGE, arrhythmias, family history)** — **isolated hypertrabeculation with normal LVEF & no LGE requires NO ICD and NO anticoagulation!**',
    pathophysiology:
      'Reversible haemodynamic volume loading (pregnancy, high-volume endurance sport) expands apical trabecular visibility without underlying myocardial fibrosis or contractile dysfunction.',
    diagnosticReasoningPathway:
      'Distinguish physiological preload-driven hypertrabeculation (normal LVEF, normal GLS, no LGE, no arrhythmias, no family history) from pathological cardiomyopathy -> avoid overtreatment -> repeat TTE postpartum.',
    clinicalManagementImplications:
      'Prevents iatrogenic harm (unnecessary ICDs, sports disqualification, bleeding on unneeded warfarin) in pregnant women and athletes with incidental apical trabeculations.',
    examinationPearl:
      '**2023 ESC Cardiomyopathies Update**: "LVNC" -> **"Excessive LV Trabeculation"** (NOT a distinct cardiomyopathy!). **Jenni Echo = NC/C >2.0 END-SYSTOLE**; **Petersen CMR = NC/C >2.3 END-DIASTOLE**! Normal LVEF + No LGE + No AF/Thrombus = **NO ICD & NO Anticoagulation**!',
    commonExaminationTrap:
      'Confusing Jenni TTE timing (END-SYSTOLE >2.0) with Petersen CMR timing (END-DIASTOLE >2.3), or anticoagulating a healthy pregnant woman with normal LVEF 62%.',
    guidelineComparisonNotes:
      '2023 ESC Cardiomyopathies Guidelines explicitly retired LVNC as a separate cardiomyopathy category in favour of "hypertrabeculation" linked to DCM/NDLVC/HCM or physiological adaptation.',
    limitationsOfSingleViewOrData:
      'Use ultrasound contrast (UEA) or CMR if apical trabeculations obscure an underlying apical mural thrombus or apical HCM.',
    guidelineIds: ['esc-2023-cardiomyopathies', 'esc-2025-pregnancy'],
  }),

  buildEchoExpansionQuestion({
    num: 32,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'Mitral Regurgitation Complicating Acute MI — Papillary Muscle Rupture vs Ischaemic Papillary Muscle Tethering (Acute vs Chronic Echo Clues)',
    category: 'Acute coronary syndromes',
    subcategory: 'Acute ischaemic MR echocardiography',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '70-year-old female Day 3 post-inferior STEMI with sudden flash pulmonary oedema and BP 80/48 mmHg',
    medicalHistory: 'Late-presenting inferior STEMI; abrupt respiratory failure and shock.',
    clinicalExamination: 'BP 80/48 mmHg, HR 124 bpm, bilateral crackles, soft grade 1–2/6 systolic murmur.',
    investigations: [{ parameter: 'Bedside TTE & TOE', siValue: 'NORMAL-SIZED LA (LAVI 28 mL/m²), HYPERDYNAMIC LV (LVEF 66%), flail PML with erratic echogenic mass (ruptured posteromedial papillary head) whipping into LA, eccentric anterior wall-hugging MR jet (Coanda effect), low-velocity triangular CW MR jet' }],
    clinicalVignette:
      'On Day 3 after an inferior STEMI, a patient develops flash pulmonary oedema and shock. Bedside TTE shows a **NORMAL-SIZED left atrium (LAVI 28 mL/m²)**, a **HYPERDYNAMIC LV (LVEF 66%)**, a **mobile mass whipping into the LA in systole**, and a **deceptively small-appearing eccentric wall-hugging colour Doppler jet** with a **triangular, low-velocity CW MR envelope**. Why does colour Doppler **UNDERESTIMATE** acute severe MR here?',
    options: [
      'A small eccentric wall-hugging colour jet proves the MR is mild and clinically irrelevant',
      '**Coanda Wall-Impingement Effect + Rapid LA–LV Systolic Pressure Equalisation (in a small non-compliant LA!)**: eccentric wall-hugging jets stick to the LA wall and look **~40% SMALLER** on colour jet area (Coanda effect!), while abrupt severe volume dumping into a **small stiff normal-sized LA** causes massive **giant V waves** that equalise LA–LV pressure rapidly (producing a **low-velocity triangular "V-wave cut-off" CW envelope** and a **soft/silent murmur**)! Perform urgent **TOE** if TTE is suboptimal and refer for **EMERGENT SURGERY** with afterload unloading / IABP!',
      'A hyperdynamic LVEF of 66% rules out severe acute mitral regurgitation',
      'A normal-sized LA rules out severe acute mitral regurgitation',
      'Triangular CW MR signal indicates mild benign physiological MR',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: NEVER grade an eccentric wall-hugging MR jet by colour area — the Coanda effect shrinks apparent colour area by up to 40%!',
      'Correct: **Coanda wall-hugging effect** + **small non-compliant LA** (giant V-wave equalisation -> triangular low-velocity CW jet + soft murmur!) + **hyperdynamic LVEF 66%** = textbook **ACUTE SEVERE MR from ruptured posteromedial papillary muscle** -> emergent surgery!',
      'Incorrect: A HYPERDYNAMIC LV (unloading explosively into the LA) with flash pulmonary oedema is a CLASSIC red flag for acute severe MR!',
      'Incorrect: Normal LA size is EXPECTED in ACUTE severe MR (the LA has had zero time to dilate — causing sky-high LA pressure and flash pulmonary oedema!).',
      'Incorrect: A dense **triangular ("V-wave cut-off")** early-peaking CW MR envelope is a specific hallmark of **SEVERE acute MR** with giant LA V waves!',
    ],
    correctAnswerExplanation:
      'Recognising **Acute Severe MR** on bedside ICU/CCU echo prevents fatal missed diagnoses:\n1. **Normal-sized LA + Hyperdynamic LV (LVEF 65–75%) + Flash Pulmonary Oedema** = Red alert for acute severe MR!\n2. **Coanda Effect**: Eccentric jets (e.g. flail posterior leaflet directs jet **ANTERIORLY** along the interatrial septum!) lose momentum against the LA wall, making colour jet area **severely UNDERESTIMATE** MR severity!\n3. **Triangular "V-Wave Cut-Off" CW Envelope**: Massive regurgitation into a small stiff LA spikes late-systolic LA pressure -> driving gradient (`LV − LA`) collapses early -> dense triangular low-velocity CW envelope (and soft/absent murmur!).\n4. **Pulmonary Vein Systolic Flow Reversal** (seen cleanly on TOE!) confirms severe MR immediately!',
    pathophysiology:
      'Sudden loss of posteromedial papillary support creates torrential systolic regurgitation into a non-compliant normal-sized LA, spiking LA V-wave pressure and abolishing late-systolic driving pressure.',
    diagnosticReasoningPathway:
      'Spot hyperdynamic LV + normal LA + flail leaflet/mobile papillary head -> ignore small Coanda jet area -> look for triangular CW V-wave cut-off + systolic PV reversal -> immediate TOE + emergent surgical consult!',
    clinicalManagementImplications:
      'Stabilise with cautious vasodilators (if BP permits) / IABP/Impella (avoid pure vasoconstrictors alone!) and proceed immediately to emergent surgical MV replacement/repair.',
    examinationPearl:
      '**Acute Severe MR Echo Clues**: **Normal-sized LA** + **Hyperdynamic LV** + **Eccentric Coanda Jet (looks falsely small!)** + **Triangular "V-Wave Cut-Off" CW MR** + **Systolic PV Flow Reversal**! Flail Posterior Leaflet -> Jet shoots **ANTERIORLY**!',
    commonExaminationTrap:
      'Calling a wall-hugging eccentric MR jet "mild" because the colour jet area fills <20% of the LA (Coanda effect!).',
    guidelineComparisonNotes:
      'ASE 2017 Native Regurgitation and 2023 ESC ACS Guidelines mandate TOE whenever acute severe MR/PMR is suspected on inconclusive TTE.',
    limitationsOfSingleViewOrData:
      'Because acute MR is heavily dependent on systemic afterload, sedation/anaesthesia during TOE can temporarily reduce MR severity — elevate BP with phenylephrine during TOE only when grading chronic/functional MR, never delaying emergency PMR surgery.',
    guidelineIds: ['ase-2017-native-regurgitation', 'esc-2023-acs'],
  }),

  buildEchoExpansionQuestion({
    num: 33,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'Myocardial Work (Pressure–Strain Loops) — Overcoming Afterload Sensitivity of Global Longitudinal Strain (GLS)',
    category: 'Echocardiography principles',
    subcategory: 'Non-invasive myocardial work',
    difficulty: 'Specialist',
    questionType: 'Pathophysiology and mechanism',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '66-year-old male with hypertensive crisis (BP 194/106 mmHg) whose GLS transiently drops from −19% to −14.5%',
    medicalHistory: 'Hypertension; GLS was −19.0% at BP 124/76 mmHg last month, now −14.5% during acute BP spike 194/106 mmHg.',
    clinicalExamination: 'BP 194/106 mmHg, HR 78 bpm, no chest pain or pulmonary oedema.',
    investigations: [{ parameter: 'Speckle-tracking Myocardial Work', siValue: 'GLS fell −19% -> −14.5% during BP 194/106 mmHg, YET Global Work Index (GWI) = 2,180 mmHg% & Global Work Efficiency (GWE) = 96% (completely preserved!)' }],
    clinicalVignette:
      'A hypertensive patient’s **Global Longitudinal Strain (GLS)** appears to drop acutely from **−19.0% to −14.5%** during a visit where his brachial blood pressure is **194/106 mmHg** (vs 124/76 mmHg previously). Why does **non-invasive Echocardiographic Myocardial Work** (combining speckle-tracking strain with cuff systolic blood pressure into **pressure–strain loops**) resolve this clinical dilemma?',
    options: [
      'GLS is 100% load-independent so any GLS drop proves permanent myocardial necrosis',
      '**Standard GLS is highly AFTERLOAD-DEPENDENT** (acute hypertension directly opposes longitudinal shortening, falsely lowering |GLS| even when intrinsic myocardial contractility is completely intact!) — **Non-Invasive Myocardial Work (Global Work Index [GWI], Global Constructive Work [GCW], Global Wasted Work [GWW], Global Work Efficiency [GWE])** incorporates **brachial cuff systolic blood pressure** to construct LV pressure–strain loops, proving preserved intrinsic myocardial work during acute afterload surges (Note: invalid in **aortic stenosis** or **LVOT obstruction**, where cuff BP != LV systolic pressure!)',
      'Myocardial work requires invasive left heart catheterisation in every patient',
      'Global Wasted Work is always 0% in complete left bundle branch block',
      'Myocardial work is most accurate in severe calcific aortic stenosis using brachial cuff BP alone',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: GLS is SIGNIFICANTLY afterload-dependent — a +40–60 mmHg systolic BP spike can reduce |GLS| by 3–5% purely from increased wall stress!',
      'Correct: Non-invasive Myocardial Work integrates cuff SBP with longitudinal strain into pressure–strain loops to separate true contractile failure from acute afterload-induced GLS blunting (invalid in AS/LVOTO where LV systolic pressure > brachial BP)!',
      'Incorrect: Russell’s non-invasive method estimates the LV pressure curve using brachial cuff BP + valvular event timings (MVC, AVO, AVC, MVO) without invasive catheterisation!',
      'Incorrect: Complete LBBB causes MASSIVE **Global Wasted Work (GWW)** (septum shortening early while lateral wall stretches, then septum stretching late) — and high baseline septal wasted work strongly predicts **CRT response**!',
      'Incorrect: Classic trap! In **aortic stenosis** or **HCM LVOTO**, LV peak systolic pressure vastly exceeds brachial cuff BP (`LVSP = SBP + mean/peak gradient`), invalidating standard cuff-based myocardial work unless corrected!',
    ],
    correctAnswerExplanation:
      '**Non-Invasive Myocardial Work** (validated against invasive LV pressure–volume loops and FDG-PET myocardial glucose metabolism!) solves the #1 limitation of **GLS**: **afterload dependence**!\n• **4 Key Indices**:\n  1. **Global Work Index (GWI)**: Total area of the pressure–strain loop from MVC to MVO (~1,300–2,200 mmHg%).\n  2. **Global Constructive Work (GCW)**: Positive work contributing to LV ejection (shortening in systole + lengthening in IVR).\n  3. **Global Wasted Work (GWW)**: Negative counterproductive work (lengthening in systole + post-systolic shortening in IVR — huge in **LBBB** and ischaemia!).\n  4. **Global Work Efficiency (GWE)**: `GCW / (GCW + GWW)` (Normal **>=94–96%**).\n• **Major Caveat**: Cuff systolic BP ONLY approximates LV systolic pressure when there is **NO outflow tract gradient** — standard cuff-based Myocardial Work is **INVALID in aortic stenosis, LVOT obstruction, or coarctation** (unless the aortic gradient is added)!',
    pathophysiology:
      'Elevated systemic arterial afterload increases LV systolic wall stress, reducing fibre shortening velocity and magnitude (lower |GLS|) while total mechanical work (`pressure × strain`) remains normal.',
    diagnosticReasoningPathway:
      'Always record cuff BP during every GLS scan -> if |GLS| drops during acute hypertension, inspect GWI/GWE -> rule out AS/LVOTO before trusting cuff-derived LV pressure.',
    clinicalManagementImplications:
      'Prevents false diagnosis of chemotherapy cardiotoxicity (CTRCD) or myocardial injury purely from an uncontrolled BP spike on the day of the echocardiogram!',
    examinationPearl:
      '**Myocardial Work** = **Pressure–Strain Loop (GLS + Cuff BP)** -> Corrects for **Afterload Dependence of GLS**! **Major Contraindication**: **Aortic Stenosis / LVOTO** (brachial cuff BP != LV systolic pressure)!',
    commonExaminationTrap:
      'Diagnosing anthracycline CTRCD from a >15% relative GLS drop measured during an acute BP spike of 190/105 mmHg without checking blood pressure or myocardial work.',
    guidelineComparisonNotes:
      'EACVI/ASE Strain Standardisation and 2022 ESC Cardio-Oncology Guidelines emphasise recording BP at every serial GLS exam and recognise myocardial work as an emerging afterload-adjusted metric.',
    limitationsOfSingleViewOrData:
      'Requires accurate aortic and mitral valve opening/closing timing and absence of significant LVOTO/aortic stenosis.',
    guidelineIds: ['eacvi-ase-2015-strain-standardization', 'esc-2022-cardio-oncology'],
  }),

  buildEchoExpansionQuestion({
    num: 34,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: '2025 ASE Diastolic Function Guidelines Update — Core Parameters, Left Atrial Reservoir Strain (LASr) & Unified LV Filling Pressure Algorithm',
    category: 'Heart failure',
    subcategory: 'ASE 2025 diastolic function algorithm',
    difficulty: 'Advanced',
    questionType: 'Diagnostic interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '69-year-old female with hypertension, exertional dyspnoea, LVEF 60%, and equivocal resting E/e′',
    medicalHistory: 'Suspected HFpEF; LVEF 60%, E/A = 1.1, average E/e′ = 11.5, septal e′ = 6.0 cm/s, lateral e′ = 8.0 cm/s, LAVI = 38 mL/m², inadequate TR jet.',
    clinicalExamination: 'BP 138/82 mmHg, HR 68 bpm, mild dyspnoea on stairs.',
    investigations: [{ parameter: 'ASE 2025 Diastology Panel', siValue: 'Septal e′ 6.0 cm/s (<7), lateral e′ 8.0 cm/s (<10), average E/e′ 11.5 (indeterminate 8–14), LAVI 38 mL/m² (>34), TRV unmeasurable; LA Reservoir Strain (LASr) = 15% (<18%!)' }],
    clinicalVignette:
      'A 69-year-old woman with suspected HFpEF (LVEF 60%) has reduced mitral annular e′ velocities (septal 6.0, lateral 8.0 cm/s), elevated LAVI (38 mL/m²), an **indeterminate average E/e′ of 11.5**, and an **unmeasurable TR Doppler jet** (missing 1 of the classic variables!). Under the **updated 2025 ASE Guidelines for Evaluation of LV Diastolic Function**, what newly elevated **second-tier echocardiographic parameter** resolves indeterminate filling pressure cleanly when TR velocity is absent?',
    options: [
      'Aortic valve peak velocity (Vmax)',
      '**Left Atrial Reservoir Strain (LASr <18% strongly indicates elevated LV filling pressure / LAP >12–15 mmHg!)** — alongside **pulmonary vein S/D ratio (<1 in reduced EF or Ar−A duration >30 ms)**, **isovolumic relaxation time (IVRT <=70 ms)**, and **mid-diastolic L-wave (>20 cm/s)**! Under the **2025 ASE Diastolic Function Guidelines**, integrating **LASr (<18%)** with core variables (e′, E/e′, TRV/sPAP, LAVI) dramatically slashes "indeterminate" diastology classifications!',
      'Isolated M-mode aortic root diameter',
      'Right ventricular fractional area change alone',
      'Mitral valve leaflet thickening score',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Aortic valve Vmax assesses aortic stenosis, not indeterminate LV diastolic filling pressure.',
      'Correct: The **2025 ASE Diastolic Function Guidelines** prominently elevate **Left Atrial Reservoir Strain (LASr <18% = elevated LAP!)**, **PV S/D & Ar−A >30 ms**, and **IVRT <=70 ms** to definitively resolve indeterminate cases (especially when TRV is missing)!',
      'Incorrect: Aortic root diameter has no role in grading LV diastolic filling pressure.',
      'Incorrect: RV FAC measures RV systolic contraction, not LV filling pressure.',
      'Incorrect: Valve thickening does not quantify instantaneous left atrial pressure.',
    ],
    correctAnswerExplanation:
      'The **2025 ASE Guidelines for Evaluation of Left Ventricular Diastolic Function** (superseding the 2016 ASE/EACVI document!) introduced major practice-changing updates:\n1. **Core Markers of Impaired Relaxation & Elevated LAP**:\n   • **Reduced e′**: Septal **<7 cm/s** or Lateral **<10 cm/s** (or average **<9 cm/s**)\n   • **Elevated E/e′**: Average **>14** (septal >15, lateral >13)\n   • **Elevated PA Pressure**: **TRV >2.8 m/s** (sPAP >35 mmHg)\n   • **Enlarged LA**: **LAVI >34 mL/m²**.\n2. **NEW 2025 Tie-Breakers for Indeterminate / Missing TRV Cases**:\n   • **Left Atrial Reservoir Strain (LASr)**: **<18%** strongly confirms **ELEVATED LAP** (while >24–35% favours normal LAP!) — huge accuracy boost in HFpEF!\n   • **Pulmonary Vein Doppler**: **Ar − A duration >30 ms** (specific for elevated LVEDP even when mean LAP is still normal!), and **S/D <1** (in reduced EF / myocardial disease; caveat: young healthy adults can have S/D <1 physiologically!).\n   • **IVRT <=70 ms** (shortened because high LA pressure pops the mitral valve open prematurely!).',
    pathophysiology:
      'Chronically elevated left atrial pressure stretches and stiffens the LA wall, directly reducing LA longitudinal reservoir compliance (LASr <18%) during ventricular systole.',
    diagnosticReasoningPathway:
      'Assess core metrics (e′, E/e′, TRV, LAVI) -> if indeterminate or TRV missing, apply **2025 ASE tie-breakers**: **LASr (<18%)**, **PV Ar−A (>30 ms) / S/D (<1)**, **IVRT (<=70 ms)** -> if resting LAP still normal with exertional dyspnoea, perform **Diastolic Stress Echo**!',
    clinicalManagementImplications:
      'Resolves indeterminate HFpEF workups non-invasively, enabling prompt SGLT2 inhibitor (EMPEROR-Preserved / DELIVER Class I!) and MRA/GLP-1RA therapy without routine invasive RHC.',
    examinationPearl:
      '**2025 ASE Diastolic Guidelines Update**: When TRV is missing or E/e′ is grey-zone (8–14), use **Left Atrial Reservoir Strain (LASr <18% = Elevated LAP!)**, **PV Ar−A >30 ms**, and **IVRT <=70 ms**!',
    commonExaminationTrap:
      'Quoting outdated 2016 diastology rules that leave 25% of patients "indeterminate" without integrating 2025 ASE LA reservoir strain (LASr <18%) and pulmonary vein Ar−A duration!',
    guidelineComparisonNotes:
      '2025 ASE Diastolic Function Guidelines supersede ASE/EACVI 2016 by integrating LA reservoir strain (LASr <18%) and refining special-population algorithms (AF, HCM, MAC, PH).',
    limitationsOfSingleViewOrData:
      'LA reservoir strain requires dedicated non-foreshortened LA-focused A4C/A2C views and is also reduced in chronic AF and severe primary mitral regurgitation.',
    guidelineIds: ['ase-2025-diastolic-function', 'esc-2023-hf-update'],
  }),

  buildEchoExpansionQuestion({
    num: 35,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Grades I, II (Pseudonormal) & III (Restrictive) Diastolic Dysfunction — Separating Normal from Pseudonormal (Grade II) via TDI e′, Valsalva & PV Doppler',
    category: 'Heart failure',
    subcategory: 'Diastolic dysfunction grading',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '64-year-old male with ischaemic cardiomyopathy (LVEF 38%) and transmitral E/A ratio of 1.4',
    medicalHistory: 'HFrEF NYHA II–III; transmitral PW Doppler looks "normal" with E = 98 cm/s, A = 70 cm/s (E/A = 1.4), deceleration time 180 ms.',
    clinicalExamination: 'BP 120/74 mmHg, HR 72 bpm, mild jugular venous distension.',
    investigations: [{ parameter: 'Comprehensive Diastology', siValue: 'E/A 1.4 (0.8–2.0); septal e′ 4.5 cm/s, lateral e′ 6.0 cm/s (average E/e′ = 18.7 > 14!); LAVI 44 mL/m²; TRV 3.1 m/s; Valsalva E/A drops from 1.4 -> 0.7 (delta >=0.5!)' }],
    clinicalVignette:
      'A 64-year-old man with HFrEF (LVEF 38%) has a transmitral **E/A ratio of 1.4** (superficially resembling a healthy young adult!). However, his mitral annular **e′ is severely depressed (average 5.25 cm/s -> E/e′ = 18.7)**, **LAVI is 44 mL/m²**, **TRV is 3.1 m/s**, and during a **Valsalva manoeuvre his E/A ratio flips from 1.4 down to 0.7 (decrease >=0.5)**. What exact **diastolic dysfunction grade** is this?',
    options: [
      'Completely normal diastolic function because E/A is between 0.8 and 2.0',
      'Grade I diastolic dysfunction (impaired relaxation with NORMAL resting LA pressure)',
      '**Grade II Diastolic Dysfunction ("Pseudonormal" Filling = Impaired Relaxation + ELEVATED Resting Left Atrial Pressure!)** — depressed **e′** exposes the underlying impaired relaxation, while **E/e′ >14, LAVI >34 mL/m², TRV >2.8 m/s, LASr <18%, and Valsalva ΔE/A >=0.5** unmask the elevated LA pressure driving the falsely tall E wave!',
      'Grade III restrictive diastolic dysfunction (which requires E/A >=2.0!)',
      'Isolated mitral stenosis',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Classic trap! A healthy young adult with E/A 1.4 has BRISK e′ (>10–12 cm/s), normal LAVI (<=34), normal E/e′ (<8), and normal TRV — here E/e′ is 18.7 and e′ is 5.25 cm/s!',
      'Incorrect: Grade I has E/A <=0.8 with E <=50 cm/s and NORMAL resting LA pressure; here LA pressure is markedly ELEVATED!',
      'Correct: Impaired relaxation (low e′) + E/A 0.8–2.0 + elevated LAP markers (E/e′ >14, TRV >2.8, LAVI >34, Valsalva ΔE/A >=0.5) = **Grade II (Pseudonormal) Diastolic Dysfunction**!',
      'Incorrect: Grade III (Restrictive filling) requires **E/A >=2.0** (usually with very short deceleration time <150–160 ms and markedly elevated LAP).',
      'Incorrect: Mitral stenosis shows diastolic leaflet doming, elevated mean gradient, and prolonged pressure half-time (not simple E/A 1.4 HFrEF pseudonormalisation).',
    ],
    correctAnswerExplanation:
      'Master the **3 Grades of LV Diastolic Dysfunction** (in depressed LVEF or established myocardial disease, **2025 ASE Diastolic Function Guidelines**):\n• **Grade I (Impaired Relaxation — NORMAL Resting LAP)**: **E/A <=0.8 AND E <=50 cm/s** (or E/A 0.8–2.0 with <2/3 elevated LAP criteria).\n• **Grade II (Pseudonormal — ELEVATED LAP)**: **E/A 0.8–2.0** (or E/A <=0.8 with E >50 cm/s) **PLUS elevated LAP markers** (**average E/e′ >14, TRV >2.8 m/s, LAVI >34 mL/m², LASr <18%, PV S/D <1, or Valsalva ΔE/A >=0.5**!).\n• **Grade III (Restrictive — MARKEDLY ELEVATED LAP)**: **E/A >=2.0** (typically short DT <150 ms, very high E/e′, short IVRT <=70 ms; check if **REVERSIBLE** on Valsalva/diuresis vs **IRREVERSIBLE** = grim prognosis!).\n*Why Valsalva works*: Straining reduces pulmonary venous preload into the LA -> dropping LA pressure transiently unmasks the hidden impaired relaxation (**E shrinks, A rises -> E/A drops by >=0.5**)!',
    pathophysiology:
      'As LV relaxation worsens and LA pressure climbs to compensate, the elevated LA–LV early diastolic gradient restores a tall E wave that masquerades as normal until preload reduction (Valsalva) or tissue Doppler (low e′) exposes the stiffness.',
    diagnosticReasoningPathway:
      'Check E/A ratio (1.4 -> middle zone 0.8–2.0) -> check LA pressure criteria (E/e′ 18.7 >14, TRV 3.1 >2.8, LAVI 44 >34 -> 3/3 positive!) -> confirm Grade II (pseudonormal) diastolic dysfunction.',
    clinicalManagementImplications:
      'Grade II–III diastolic dysfunction signals elevated LV filling pressure (congestion!) requiring diuretic/GDMT optimisation — serial fall from Grade III/II down to Grade I predicts major mortality reduction!',
    examinationPearl:
      'Diastolic Grades: **Grade I** = E/A <=0.8 + E <=50 (Normal LAP); **Grade II (Pseudonormal)** = E/A 0.8–2.0 + **Elevated LAP** (low e′, E/e′ >14, Valsalva **ΔE/A >=0.5**); **Grade III (Restrictive)** = **E/A >=2.0** (DT <150 ms)!',
    commonExaminationTrap:
      'Calling an E/A ratio of 1.4 "normal diastolic function" without looking at mitral annular tissue Doppler e′ (5.25 cm/s) and E/e′ (18.7)!',
    guidelineComparisonNotes:
      '2025 ASE Diastolic Function Guidelines preserve the Grade I / II / III filling-pressure hierarchy while adding LASr (<18%) as a direct tie-breaker.',
    limitationsOfSingleViewOrData:
      'Valsalva manoeuvre requires active patient cooperation (sustained 40 mmHg strain for 10 seconds with >=10% drop in E velocity) and fails if poorly performed.',
    guidelineIds: ['ase-2025-diastolic-function', 'esc-2023-hf-update'],
  }),

  buildEchoExpansionQuestion({
    num: 36,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Diastolic Stress Echocardiography (Bicycle Exercise Echo) — Unmasking Occult HFpEF When Resting Filling Pressures Are Normal',
    category: 'Heart failure',
    subcategory: 'Diastolic stress echocardiography',
    difficulty: 'Advanced',
    questionType: 'Most appropriate diagnostic test',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '66-year-old obese female with exertional dyspnoea, LVEF 62%, normal resting E/e′ (9.5), and normal resting TRV (2.4 m/s)',
    medicalHistory: 'Hypertension, BMI 33 kg/m², H2FPEF intermediate probability; resting TTE shows Grade I diastolic dysfunction with NORMAL resting LAP.',
    clinicalExamination: 'BP 134/80 mmHg, HR 68 bpm, clear lungs at rest.',
    investigations: [{ parameter: 'Supine Bicycle Diastolic Stress Echo', siValue: 'Rest: E/e′ 9.5, TRV 2.4 m/s -> Peak exercise (75 W): average E/e′ surges to 17.2 (>14!), TRV surges to 3.6 m/s (>3.4 m/s!), septal e′ stays blunted at 6.5 cm/s (<7 cm/s)' }],
    clinicalVignette:
      'Many patients with early **HFpEF** feel fine at rest (normal resting E/e′ and TRV) and develop severe pulmonary venous hypertension **ONLY during exercise**. During supine bicycle **Diastolic Stress Echocardiography**, which combination of exercise Doppler changes defines a **DEFINITELY POSITIVE diastolic stress test for occult HFpEF** per **ASE 2025 Diastolic Function & 2020 Stress Echo Guidelines**?',
    options: [
      'Exercise E/e′ remains <8 while septal e′ doubles from 8 to 16 cm/s',
      '**Peak exercise average E/e′ >14 (or septal E/e′ >15) + peak exercise TRV >2.8 m/s (or >3.1–3.4 m/s per ESC/HFA-PEFF!) + blunted resting/exercise septal e′ (<7 cm/s)** — whereas in **healthy individuals**, exercise accelerates LV relaxation briskly (e′ increases proportionally with E!) so **E/e′ stays FLAT (<10)** despite high exercise cardiac output!',
      'Dobutamine infusion is strictly preferred over physiological bicycle exercise for diastolic stress testing',
      'Any isolated rise in heart rate >110 bpm confirms HFpEF',
      'Exercise TRV >2.8 m/s alone without E/e′ elevation proves HFpEF in an elite marathon runner',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Brisk doubling of e′ with flat E/e′ <8 is a completely NORMAL physiological exercise response!',
      'Correct: In occult HFpEF, stiff myocardium cannot augment e′ during exercise -> LA pressure spikes -> **average exercise E/e′ >14 (septal >15) + elevated exercise TRV (>2.8–3.4 m/s) + blunted e′ (<7 cm/s)** = POSITIVE diastolic stress echo!',
      'Incorrect: **Physiological supine bicycle exercise** (NOT dobutamine!) is the modality of choice — dobutamine drops preload and fails to mimic physiological venous return!',
      'Incorrect: Heart rate elevation alone does not diagnose elevated LV filling pressure.',
      'Incorrect: Elite athletes generate massive cardiac output during peak exercise, physiologically raising TRV >3.0 m/s while **E/e′ stays LOW (<8–10)**!',
    ],
    correctAnswerExplanation:
      'Up to **30–40% of true HFpEF patients have normal resting filling pressures (Grade I at rest)** and only spike PCWP >25 mmHg during exertion! **Supine Bicycle Diastolic Stress Echo** (NEVER dobutamine, which artificially lowers preload!) is the non-invasive alternative to invasive exercise RHC (**2025 ASE Diastolic Function & 2020 ASE Stress Echo Guidelines**):\n• **Normal Exercise Response**: Both **E AND e′ rise proportionally** -> **E/e′ stays unchanged (<10)**!\n• **DEFINITELY POSITIVE Diastolic Stress Echo (HFpEF)**:\n  1. **Exercise average E/e′ >14** (or septal E/e′ >15) — HFA-PEFF gives **+2 points** for average E/e′ >=15, **+3 points** if ALSO TRV >3.4 m/s!\n  2. **Exercise TRV >2.8 m/s** (or >3.4 m/s strongly specific)\n  3. **Blunted baseline septal e′ <7 cm/s** (or lateral <10 cm/s).\n*Practical tip*: Measure E and e′ during **early recovery** (HR ~100–110 bpm) if E and A waves fuse at peak tachycardia!',
    pathophysiology:
      'During exercise, venous return increases sharply; a stiff non-compliant HFpEF ventricle cannot enhance active relaxation (blunted e′), forcing left atrial and pulmonary venous pressure up dramatically (high E/e′ + high TRV).',
    diagnosticReasoningPathway:
      'Suspected HFpEF with normal resting LAP (Grade I) -> perform supine bicycle diastolic stress echo (record E, e′, TRV at rest, low load, peak, and early recovery) -> confirm exercise E/e′ >14 + TRV >2.8–3.4 m/s.',
    clinicalManagementImplications:
      'Establishes a firm diagnosis of HFpEF without invasive exercise RHC, qualifying the patient for Class I SGLT2i therapy, diuretics, exercise training, and weight/BP optimisation.',
    examinationPearl:
      '**Diastolic Stress Echo**: Use **Supine Bicycle** (NEVER dobutamine!)! **Normal** = E & e′ BOTH rise -> **E/e′ stays flat**! **Positive HFpEF** = **Exercise Average E/e′ >14 (Septal >15) + Exercise TRV >2.8–3.4 m/s + Blunted e′ (<7)**!',
    commonExaminationTrap:
      'Ordering a dobutamine stress echo instead of bicycle exercise to evaluate diastolic dysfunction, or calling isolated high exercise TRV in a fit athlete "HFpEF" when E/e′ is 7!',
    guidelineComparisonNotes:
      'Both ASE 2025 Diastolic Function / 2020 Stress Echo and ESC HFA-PEFF algorithms endorse supine bicycle diastolic stress echo for indeterminate resting HFpEF.',
    limitationsOfSingleViewOrData:
      'E–A wave fusion above HR 110–120 bpm complicates measurement — capture Doppler immediately at low workload (25–50 W) and early recovery once E and A separate.',
    guidelineIds: ['ase-2025-diastolic-function', 'ase-2020-stress-echo'],
  }),

  buildEchoExpansionQuestion({
    num: 37,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Assessing LV Filling Pressure in Atrial Fibrillation — Why E/A & LAVI Fail & Which Exact Cutoffs Apply (Septal E/e′ >=11, IVRT <=65 ms, DT <=160 ms)',
    category: 'Arrhythmias',
    subcategory: 'Diastology in atrial fibrillation',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '73-year-old male with permanent atrial fibrillation, LVEF 55%, and worsening dyspnoea',
    medicalHistory: 'Permanent AF (ventricular rate 78 bpm); evaluated for elevated LV filling pressure (HFpEF).',
    clinicalExamination: 'BP 132/80 mmHg, HR 78 bpm irregularly irregular, mild ankle oedema.',
    investigations: [{ parameter: 'AF Diastology (averaged over 5–10 beats or index beat)', siValue: 'No A wave (AF); septal E/e′ = 13.5 (>=11!), mitral E deceleration time = 142 ms (<=160 ms!), IVRT = 58 ms (<=65 ms!), TRV = 3.2 m/s (>2.8 m/s), LA reservoir strain 12% (<18%)' }],
    clinicalVignette:
      'In **atrial fibrillation**, there is NO atrial contraction (**no mitral A wave** and **no pulmonary vein Ar wave**), and **LAVI is enlarged from AF itself** regardless of filling pressure! Under the **2025 ASE Diastolic Function Guidelines**, which validated **AF-specific thresholds** accurately identify **elevated LV filling pressure** (and how should irregular beats be sampled)?',
    options: [
      'Use E/A ratio >2.0 and LAVI >34 mL/m² identically to sinus rhythm',
      '**Sample an "index beat" (a beat whose two preceding RR intervals are nearly equal!) or average 5–10 consecutive beats** — elevated LAP in AF is indicated by **Septal E/e′ >=11** (or average E/e′ >13–14), **TRV >2.8 m/s**, **Mitral E Deceleration Time <=160 ms** (especially in reduced EF!), **IVRT <=65 ms**, **peak acceleration rate of mitral E >=1,900 cm/s²**, **reduced beat-to-beat E-velocity variability**, and **depressed LA reservoir strain (LASr <16–18%)**!',
      'It is completely impossible to estimate LV filling pressure in atrial fibrillation by echocardiography',
      'Measure only the shortest RR interval beat (fastest cycle) for E/e′',
      'LAVI >34 mL/m² alone proves elevated LV filling pressure in chronic permanent AF',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: There IS NO A wave in atrial fibrillation, and chronic AF dilates the left atrium independently of LV filling pressure!',
      'Correct: In AF, use an **index beat** (equal preceding two RR intervals) or average 5–10 beats -> **Septal E/e′ >=11**, **TRV >2.8 m/s**, **IVRT <=65 ms**, **E-wave DT <=160 ms** (in depressed EF), and **LASr <16–18%** identify elevated LAP!',
      'Incorrect: Validated AF-specific Doppler cutoffs (ASE 2025) estimate elevated LAP reliably in AF when sampled properly!',
      'Incorrect: Measuring the shortest RR beat yields falsely truncated filling and inaccurate velocity ratios — use matched RR cycles or an index beat!',
      'Incorrect: Chronic AF causes primary atrial electrical/structural remodelling and LA enlargement even when LV filling pressures are completely normal!',
    ],
    correctAnswerExplanation:
      'Assessing diastology in **Atrial Fibrillation** is a notorious board & echo-lab challenge addressed explicitly by the **2025 ASE Diastolic Function Guidelines**:\n• **What CANNOT be used in AF**: E/A ratio (no A wave!), PV Ar−A (no Ar!), and **LAVI alone** (AF dilates the LA independently!).\n• **Sampling Technique**: Average **>=5–10 beats** OR use a **dual-Doppler / matched-RR index beat** (where the two preceding RR intervals are nearly equal, RR1 ≈ RR2!).\n• **Validated Elevated LAP Cutoffs in AF**:\n  - **Septal E/e′ >=11** (or average E/e′ >13–14)\n  - **TRV >2.8 m/s** (sPAP >35 mmHg)\n  - **IVRT <=65 ms** (high LAP forces early mitral opening!)\n  - **Mitral E Deceleration Time <=160 ms** (strongest when LVEF is reduced)\n  - **Pulmonary Vein D-wave Deceleration Time <=220 ms** (and blunted S wave — note S/D <1 alone is expected in AF due to loss of atrial relaxation!)\n  - **Low Beat-to-Beat E-Wave Variability** (stiff high-LAP LV stays topped-up at high pressure regardless of RR cycle length!).',
    pathophysiology:
      'Loss of organised atrial contraction eliminates mitral A and PV Ar waves and blunts PV S-wave filling, while chronically high LA pressure stiffens the mitral inflow slope (short DT <=160 ms, short IVRT <=65 ms, high septal E/e′ >=11).',
    diagnosticReasoningPathway:
      'Match RR cycles / average 5–10 beats -> measure septal E/e′ (>=11?), TRV (>2.8?), IVRT (<=65 ms?), DT (<=160 ms?), LASr (<16–18%) -> integrate with BMI/BNP to diagnose AF-HFpEF congestion.',
    clinicalManagementImplications:
      'Distinguishes true congested HFpEF in AF (needing diuretics + SGLT2i) from well-compensated AF with isolated atrial dilation.',
    examinationPearl:
      '**AF Diastology Cutoffs (ASE 2025)**: Ignore E/A & LAVI alone! Use **Index Beat (RR1 ≈ RR2)** -> Elevated LAP = **Septal E/e′ >=11**, **IVRT <=65 ms**, **DT <=160 ms**, **TRV >2.8 m/s**, **Low E-velocity variability**, **LASr <16–18%**!',
    commonExaminationTrap:
      'Using LAVI >34 mL/m² or PV S/D <1 in chronic AF as proof of elevated LV filling pressure (both occur routinely in normotensive AF without elevated LAP!).',
    guidelineComparisonNotes:
      '2025 ASE Diastolic Function Guidelines provide a dedicated AF algorithm prioritising E/e′, TRV, IVRT, DT, and LASr over LAVI.',
    limitationsOfSingleViewOrData:
      'Rapid ventricular rates (>100–110 bpm) shorten diastole and reduce Doppler accuracy — re-evaluate once ventricular rate is controlled (<90 bpm).',
    guidelineIds: ['ase-2025-diastolic-function', 'esc-2024-af'],
  }),

  buildEchoExpansionQuestion({
    num: 38,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'When E/e′ Is UNRELIABLE — Severe Mitral Annular Calcification (MAC), Prosthetic Mitral Valve, Constrictive Pericarditis, LBBB & Severe Primary MR',
    category: 'Valvular heart disease',
    subcategory: 'Pitfalls of E/e′ ratio',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '81-year-old female with severe circumferential mitral annular calcification (MAC) and LVEF 62%',
    medicalHistory: 'CKD, hypertension, severe posterior & anterior MAC causing calcific mitral stenosis (mean gradient 6 mmHg); E = 135 cm/s, lateral e′ = 4.0 cm/s -> E/e′ = 33.',
    clinicalExamination: 'BP 142/78 mmHg, HR 66 bpm, no peripheral oedema, normal NT-proBNP.',
    investigations: [{ parameter: 'MAC Doppler pitfall', siValue: 'Severe MAC artificially lowers annular e′ (4.0 cm/s) AND elevates mitral E (135 cm/s) -> spuriously huge E/e′ = 33 despite normal LV relaxation!' }],
    clinicalVignette:
      'An 81-year-old woman with **severe circumferential mitral annular calcification (MAC)** has an apparent **E/e′ ratio of 33** (`E = 135 cm/s`, `lateral e′ = 4.0 cm/s`). Why is **E/e′ STRICTLY INVALID** in severe MAC — and what are the other classic clinical settings where **E/e′ MUST NOT be used** to estimate LV filling pressure (per **ASE 2025 Diastolic Function Guidelines**)?',
    options: [
      'E/e′ is 100% accurate in severe MAC, prosthetic mitral valves, and constrictive pericarditis',
      '**Severe MAC physically restricts mitral annular motion (falsely CRUSHING e′!) while narrowing the mitral orifice (falsely RAISING E!) -> massively inflating E/e′!** Likewise, **E/e′ is UNRELIABLE/INVALID** in: (1) **Mitral stenosis / prosthetic MV / MV surgical ring**, (2) **Severe primary MR with normal LVEF**, (3) **Constrictive pericarditis** (annulus paradoxus: **INVERSE** relationship where high septal e′ makes E/e′ look falsely LOW!), and (4) **Complete LBBB / RV pacing / focal basal septal MI** (affecting septal e′)! In MAC, use **E/A ratio**, **IVRT**, and **TRV** instead!',
      'In constrictive pericarditis, E/e′ is always >30 because septal e′ is zero',
      'Only severe aortic regurgitation invalidates E/e′',
      'In severe MAC, simply double the lateral e′ value to recover true E/e′',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: All three — severe MAC, prosthetic MV, and constrictive pericarditis — are textbook EXCLUSIONS to the standard E/e′ filling pressure formula!',
      'Correct: MAC mechanically tethers e′ DOWN and accelerates E UP -> falsely astronomical E/e′! Always exclude **MAC, MS, Prosthetic/Repaired MV, Severe Primary MR (normal EF), Constrictive Pericarditis (annulus paradoxus!), and LBBB/pacing** before trusting E/e′!',
      'Incorrect: Exact opposite! In constrictive pericarditis, septal e′ is preserved/exaggerated (**>8–10 cm/s**, **annulus reversus**), making E/e′ appear **FALSELY LOW/NORMAL ("annulus paradoxus")** despite high filling pressures!',
      'Incorrect: Mitral annular pathology (MAC, MS, MVR, MV repair, severe primary MR) and constrictive pericarditis are the primary invalidators of E/e′.',
      'Incorrect: There is no valid mathematical multiplier for MAC — use the **ASE MAC algorithm (E/A ratio + IVRT + TRV)** instead!',
    ],
    correctAnswerExplanation:
      'Knowing **WHEN NOT TO USE E/e′** separates fellowship-level echocardiographers from beginners (**2025 ASE Diastolic Function Guidelines**):\n1. **Severe Mitral Annular Calcification (MAC)**: Calcified ring tethers annular excursion (**low e′**) + reduces mitral orifice (**high E**) -> falsely sky-high E/e′! Use **E/A (<0.8 = normal LAP; >1.8 = high LAP; 0.8–1.8 -> check IVRT <80 ms vs >=80 ms!)**.\n2. **Mitral Stenosis & Prosthetic MV / Annuloplasty Ring**: High E is driven by valve gradient, NOT LV diastolic pressure -> use **IVRT**, **TRV**, and **TE−e′**!\n3. **Severe Primary MR (with NORMAL LVEF)**: Regurgitant volume inflates mitral E regardless of LAP -> use **PV Ar−A >30 ms**, **IVRT (<60 ms)**, **TRV** (note: in **reduced LVEF** with secondary MR, E/e′ remains valid!).\n4. **Constrictive Pericarditis ("Annulus Paradoxus")**: High septal e′ (>8 cm/s) makes E/e′ look **falsely LOW** despite high filling pressures!\n5. **LBBB / RV Pacing / Focal Basal MI**: Distorts septal e′ (prefer lateral e′ if basal septum is infarcted!).',
    pathophysiology:
      'Circumferential annular calcium mechanically immobilises the mitral annulus (lowering TDI e′) while narrowing the inflow orifice (raising PW E velocity), completely uncoupling E/e′ from true LV diastolic pressure.',
    diagnosticReasoningPathway:
      'Always inspect the mitral annulus and pericardium FIRST -> if severe MAC, MS, MVR, constriction, or severe primary MR is present, bypass standard E/e′ and apply the disease-specific ASE 2025 pathway (IVRT, Ar−A, E/A, TRV).',
    clinicalManagementImplications:
      'Prevents misdiagnosing severe decompensated HFpEF (and over-diuresing an elderly patient into AKI!) based purely on a spurious MAC-inflated E/e′ of 33.',
    examinationPearl:
      '**When E/e′ LIES (ASE 2025)**: **M**AC, **M**itral Stenosis/Prosthesis/Ring, Severe Primary **M**R (normal EF), **C**onstrictive Pericarditis (**Annulus Paradoxus** -> falsely LOW!), and **L**BBB/Basal MI! In **MAC**: use **E/A & IVRT (<80 ms = High LAP)**!',
    commonExaminationTrap:
      'Reporting "Grade III diastolic dysfunction with markedly elevated LAP" purely from an E/e′ of 33 in a patient with severe calcific MAC.',
    guidelineComparisonNotes:
      '2025 ASE Diastolic Function Guidelines include dedicated special-population tables for MAC, MS, MR, HCM, AF, cardiac transplantation, and constrictive pericarditis.',
    limitationsOfSingleViewOrData:
      'Mild focal posterior MAC may still allow septal e′ interrogation if the septum is completely uncalcified — severe circumferential MAC invalidates both sites.',
    guidelineIds: ['ase-2025-diastolic-function', 'esc-eacts-2025-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 39,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Pulmonary Venous Doppler Signatures — Systolic (S) vs Diastolic (D) Blunting & Atrial Reversal (Ar − A >30 ms) as Specific Marker of Elevated LVEDP',
    category: 'Heart failure',
    subcategory: 'Pulmonary venous Doppler interpretation',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '61-year-old male with concentric LVH, normal mean LAP, but elevated LV end-diastolic pressure (LVEDP 22 mmHg)',
    medicalHistory: 'Hypertensive heart disease; E/A = 0.75, normal LAVI 31 mL/m², normal TRV 2.3 m/s.',
    clinicalExamination: 'BP 152/90 mmHg, HR 66 bpm, prominent S4 gallop.',
    investigations: [{ parameter: 'Right Upper Pulmonary Vein PW Doppler', siValue: 'Pulmonary vein Ar duration = 165 ms vs mitral A-wave duration = 115 ms (Ar − A = +50 ms > 30 ms!), Ar peak velocity = 42 cm/s (>35 cm/s)' }],
    clinicalVignette:
      'A 61-year-old hypertensive man with a loud S4 gallop has a Grade I mitral inflow pattern (E/A 0.75, normal LAVI 31 mL/m²), YET right upper pulmonary vein PW Doppler shows a **prominent atrial reversal wave (Ar peak velocity 42 cm/s)** whose duration exceeds the transmitral A-wave duration by **+50 ms (Ar − A = +50 ms, cutoff >30 ms)**! What specific invasive pressure is elevated here — even when mean left atrial pressure is still normal?',
    options: [
      'Isolated right atrial pressure only',
      '**LV End-Diastolic Pressure (LVEDP >15–16 mmHg)** — when the left atrium contracts forcefully against a stiff, non-compliant LV at end-diastole, blood is forced **retrogradely back up the pulmonary veins**, prolonging **PV Ar duration > Mitral A duration by >30 ms** (the **MOST SPECIFIC Doppler marker of isolated elevated LVEDP**, remaining valid EVEN in severe primary MR and HCM where E/e′ is less reliable!)!',
      'Mean pulmonary artery systolic pressure >70 mmHg exclusively',
      'Normal athletic physiology seen in teenagers',
      'Acute severe mitral regurgitation systolic flow reversal',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Pulmonary venous Ar reflects LEFT atrial contraction against LEFT ventricular end-diastolic stiffness, not right atrial pressure.',
      'Correct: **PV Ar − Mitral A duration >30 ms** (and Ar velocity >35 cm/s) specifically detects **elevated LVEDP** — often the EARLIEST filling pressure elevation before mean LA pressure or LAVI rises!',
      'Incorrect: Ar−A >30 ms reflects elevated LVEDP directly, not severe PAH.',
      'Incorrect: In healthy young adults, mitral A duration EXCEEDS PV Ar duration (Ar−A is NEGATIVE) and Ar velocity is <35 cm/s (note: young healthy adults can have S < D physiologically, NOT Ar−A >30 ms!).',
      'Incorrect: Severe MR produces **SYSTOLIC (S-wave) flow reversal** in the pulmonary veins, whereas elevated LVEDP produces prolonged **END-DIASTOLIC (Ar-wave)** reversal!',
    ],
    correctAnswerExplanation:
      'Mastering the **4 Waves of Pulmonary Venous PW Doppler** (typically right upper pulmonary vein in A4C) unlocks deep haemodynamic insight:\n• **S1**: Early systolic forward flow driven by **LA relaxation**.\n• **S2**: Mid-to-late systolic forward flow driven by **mitral annular systolic descent (LV contraction)** + RV stroke volume push (**S < D** indicates elevated LAP in older/HFrEF patients — **TRAP**: S < D is **NORMAL in young healthy adults <40 yrs** due to vigorous early diastolic suction!).\n• **SYSTOLIC FLOW REVERSAL (Negative S wave)**: Specific (~85–95%) sign of **SEVERE Mitral Regurgitation**!\n• **D wave**: Early diastolic forward conduit flow (mirrors mitral E wave!).\n• **Ar (Atrial Reversal) wave**: End-diastolic retrograde flow during LA systole -> **Ar − Mitral A duration >30 ms** (and Ar velocity >35 cm/s) is the **#1 age-independent, specific marker of elevated LVEDP** (stays valid in **HCM** and **severe MR**)!',
    pathophysiology:
      'High LV end-diastolic stiffness resists late-diastolic atrial emptying across the mitral valve, diverting atrial systole retrogradely into the low-resistance valveless pulmonary veins (prolonging Ar relative to mitral A).',
    diagnosticReasoningPathway:
      'Place PW sample 1–2 cm inside right upper pulmonary vein (A4C) -> measure Ar duration -> compare against mitral A duration at leaflet tips -> Ar − A >30 ms confirms elevated LVEDP!',
    clinicalManagementImplications:
      'Detects early elevated LVEDP ("pre-HFpEF" / loud S4 gallop) before mean LAP or pulmonary hypertension develops, and resolves filling pressure in HCM and MR!',
    examinationPearl:
      'Pulmonary Vein Doppler Pearls: **Ar − A >30 ms** = **Elevated LVEDP** (age-independent! Works in HCM & MR!); **Systolic (S) Flow Reversal** = **Severe MR**; **S < D** = Elevated LAP in older/HFrEF (**NORMAL in young <40 yrs!**)!',
    commonExaminationTrap:
      'Calling PV S/D <1 "elevated LA pressure" in a healthy 24-year-old athlete with vigorous diastolic suction!',
    guidelineComparisonNotes:
      '2025 ASE Diastolic Function Guidelines highlight PV Ar−A >30 ms as a high-specificity parameter for elevated LVEDP, particularly in HCM and indeterminate cases.',
    limitationsOfSingleViewOrData:
      'Obtaining a clean crisp Ar onset/offset on TTE can be technically challenging (~60–75% feasibility; far easier on TOE) — ensure high sweep speed and clear wall-filter settings.',
    guidelineIds: ['ase-2025-diastolic-function'],
  }),

  buildEchoExpansionQuestion({
    num: 40,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Mid-Diastolic Mitral Inflow "L-Wave" (>20 cm/s) & Short Isovolumic Relaxation Time (IVRT <=70 ms) — High-Specificity Signs of Markedly Elevated LAP',
    category: 'Heart failure',
    subcategory: 'Mid-diastolic L-wave and IVRT',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '71-year-old male with hypertensive HFpEF, bradycardia (HR 54 bpm), and triphasic mitral inflow',
    medicalHistory: 'Hypertension, severe concentric LVH, dyspnoea; PW mitral inflow shows THREE forward waves (E, mid-diastolic L, and A).',
    clinicalExamination: 'BP 146/84 mmHg, HR 54 bpm, mild bibasal crackles.',
    investigations: [{ parameter: 'Mitral Inflow PW Doppler', siValue: 'Triphasic mitral inflow: E (105 cm/s), prominent mid-diastolic L-wave (38 cm/s > 20 cm/s), A (82 cm/s); IVRT = 58 ms (<=70 ms); average E/e′ = 17' }],
    clinicalVignette:
      'In a bradycardic 71-year-old man with severe concentric LVH and dyspnoea, mitral inflow PW Doppler shows a **triphasic pattern** with a distinct **third forward mid-diastolic wave ("L-wave") measuring 38 cm/s** sitting right between the E and A waves, paired with a shortened **IVRT of 58 ms**. What is the physiological meaning of a prominent **mid-diastolic L-wave (>20 cm/s)** in an older patient with LVH?',
    options: [
      'Purely a motion artefact caused by mitral valve prolapse',
      '**Markedly impaired active LV relaxation combined with ELEVATED left atrial pressure (advanced diastolic dysfunction!)** — sluggish prolonged relaxation continues pulling blood across the mitral valve in mid-diastole under high LA driving pressure (creating a **>20 cm/s L-wave** between E and A!), independently predicting **HF hospitalisations and adverse outcomes** (caveat: a small low-velocity L-wave can occasionally occur physiologically in young healthy bradycardic athletes with brisk e′ >12 cm/s!)',
      'Pathognomonic for complete heart block with extra P waves',
      'Indicates normal low left atrial pressure (<5 mmHg)',
      'Diagnostic of acute pericardial tamponade',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: The L-wave is true mid-diastolic transvalvular blood flow (also visible on colour M-mode and sometimes tissue Doppler L′!), not a prolapse artefact.',
      'Correct: A prominent **mid-diastolic L-wave (>20 cm/s)** paired with reduced e′/LVH signifies **markedly delayed LV relaxation + elevated LAP** (advanced diastolic dysfunction & high HF event risk)!',
      'Incorrect: Complete heart block shows non-conducted P waves on the ECG trace; the L-wave occurs cleanly in mid-diastole with NO corresponding P wave on ECG!',
      'Incorrect: High LA driving pressure (not low LAP!) combined with slow prolonged LV relaxation drives pathological L-wave flow (>20 cm/s) and shortens IVRT (<=70 ms).',
      'Incorrect: Tamponade causes >25–30% inspiratory drop in mitral E velocity, not a prominent mid-diastolic L-wave.',
    ],
    correctAnswerExplanation:
      'The **Mid-Diastolic L-Wave** (triphasic **E – L – A** mitral inflow, best revealed at slower heart rates <65–70 bpm when diastasis widens) and **Short IVRT (<=70 ms)** are classic specialist diastolic clues emphasised in **2025 ASE Diastolic Function Guidelines**:\n• **Pathological L-Wave (>20 cm/s + depressed e′)**: Occurs when **severely delayed LV relaxation** continues deep into mid-diastole while **elevated LA pressure** keeps pushing blood forward through the mitral orifice! Strongly predicts **elevated PCWP, future HF hospitalisation, and mortality**.\n• **Physiological L-Wave Exception**: Young bradycardic athletes can show a brief low-velocity L-wave purely from brisk suction — separated instantly by **normal/high e′ (>10–12 cm/s) and normal LAVI**!\n• **IVRT (Aortic Valve Closure to Mitral Valve Opening)**: Normally **70–90 ms**; **PROLONGED (>100 ms)** in Grade I impaired relaxation (low LAP), then **SHORTENS (<=65–70 ms)** in Grade II/III because high LA pressure forces the mitral valve open prematurely!',
    pathophysiology:
      'Severely protracted active myocardial relaxation extending into mid-diastole meets sustained elevated LA driving pressure, generating continued forward transmitral flow (L-wave >20 cm/s) while forcing early mitral opening (short IVRT).',
    diagnosticReasoningPathway:
      'Spot triphasic E–L–A inflow -> verify NO extra P wave on simultaneous ECG -> confirm L-wave velocity >20 cm/s + reduced e′ + short IVRT (<=70 ms) -> classify as elevated LAP / advanced diastolic dysfunction.',
    clinicalManagementImplications:
      'Identifies high-risk congested HFpEF/LVH patients needing diuretic optimisation and intensive blood pressure/GDMT control.',
    examinationPearl:
      '**Triphasic Mitral Inflow (E–L–A)**: **L-Wave >20 cm/s + Low e′** = **Delayed Relaxation + HIGH LAP** (bad prognosis)! **IVRT** = Long (>100 ms) in Grade I -> **SHORT (<=70 ms)** when **LAP is HIGH** (high LAP pops MV open early!)!',
    commonExaminationTrap:
      'Confusing a prominent mid-diastolic L-wave for a second atrial A wave (blocked PAC) without checking the simultaneous ECG trace.',
    guidelineComparisonNotes:
      '2025 ASE Diastolic Function Guidelines list L-wave (>20 cm/s) and IVRT (<=70 ms) among validated supplemental markers of elevated LV filling pressure.',
    limitationsOfSingleViewOrData:
      'At heart rates >75–80 bpm, shortening of diastasis merges the L-wave into the E or A wave — absence of an L-wave never excludes elevated LAP.',
    guidelineIds: ['ase-2025-diastolic-function'],
  }),

  buildEchoExpansionQuestion({
    num: 41,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Diastolic Dysfunction in Hypertrophic Cardiomyopathy (HCM) — Why Standard E/e′ Is Less Specific & Which Multi-Parameter Algorithm Applies',
    category: 'Cardiomyopathies',
    subcategory: 'Diastology in HCM',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '44-year-old male with non-obstructive asymmetric septal HCM (IVS 22 mm) and exertional dyspnoea',
    medicalHistory: 'MYBPC3-positive non-obstructive HCM (resting & Valsalva LVOT gradient <15 mmHg), LVEF 68%, NYHA II–III.',
    clinicalExamination: 'BP 118/74 mmHg, HR 62 bpm, loud S4 gallop, no systolic murmur.',
    investigations: [{ parameter: 'HCM Diastology Panel', siValue: 'Average E/e′ 16 (>14), LAVI 44 mL/m² (>34), PV Ar − A = +42 ms (>30 ms), TRV 3.1 m/s (>2.8 m/s), LASr 14%' }],
    clinicalVignette:
      'In **hypertrophic cardiomyopathy (HCM)**, marked myocyte disarray, asymmetric septal thickening, and dynamic MR weaken the correlation of **isolated E/e′** with invasive PCWP. Per the **2025 ASE Diastolic Function Guidelines**, which **4-variable HCM-specific algorithm** (requiring **>50% abnormal variables** to diagnose elevated LAP!) is recommended?',
    options: [
      'Use septal e′ <7 cm/s alone — if low, LAP is always >25 mmHg in HCM',
      '**Integrate FOUR specific variables in HCM**: **(1) Average E/e′ >14**, **(2) LAVI >34 mL/m²**, **(3) Pulmonary Vein Ar − Mitral A duration >30 ms**, and **(4) TRV >2.8 m/s** (supplemented by **LA reservoir strain LASr <18%**!) — elevated LAP is diagnosed when **>50% of available variables are positive** (AND remember: in **obstructive HCM with severe SAM-related MR**, exclude E/e′ and rely primarily on **PV Ar−A >30 ms and TRV >2.8 m/s**)!',
      'Use E/A ratio >1.0 alone to diagnose restrictive filling in HCM',
      'LVEF >65% rules out elevated LV filling pressures in HCM',
      'Cardiac catheterisation is the only way to assess diastology in HCM because echo cannot measure TRV or Ar−A',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Virtually EVERY HCM patient has reduced septal e′ (<7 cm/s) due to massive septal hypertrophy — low e′ alone NEVER proves elevated LA pressure in HCM!',
      'Correct: ASE 2025 HCM diastology integrates **Average E/e′ >14 + LAVI >34 mL/m² + PV Ar−A >30 ms + TRV >2.8 m/s** (plus LASr <18%); when >50% are abnormal -> elevated LAP (and if severe SAM-MR is present, drop E/e′ and rely on Ar−A & TRV)!',
      'Incorrect: E/A ratio alone correlates poorly with LAP in HCM.',
      'Incorrect: Hyperdynamic LVEF (65–75%) is standard in HCM even in severe disabling diastolic heart failure!',
      'Incorrect: Multiparametric echo (including Ar−A, LAVI, TRV, E/e′, LASr) accurately guides non-invasive HCM management.',
    ],
    correctAnswerExplanation:
      'In **HCM**, resting LVEF is almost always normal/hyperdynamic (65–75%) and septal e′ is almost always depressed due to asymmetric septal disarray — so symptoms in non-obstructive HCM are driven primarily by **severe diastolic dysfunction**! Per **2025 ASE Diastolic Function Guidelines**:\n• **HCM 4-Variable Filling Pressure Panel** (elevated LAP if **>50% positive**):\n  1. **Average E/e′ >14** (ONLY if NO moderate-to-severe SAM-related MR!)\n  2. **LAVI >34 mL/m²**\n  3. **Pulmonary Vein Ar − A >30 ms** (key HCM anchor!)\n  4. **TRV >2.8 m/s** (plus **LASr <18%**).\n• **Management (2024 AHA/ACC & 2023 ESC HCM Guidelines)**: In symptomatic **non-obstructive HCM** with diastolic HF, treat with **beta-blockers or verapamil/diltiazem** (to slow HR and prolong diastolic filling time!) + cautious **low-dose diuretics** (avoid aggressive diuresis that collapses preload in a small stiff cavity!), and note **cardiac myosin inhibitors (mavacamten)** are currently indicated for **OBSTRUCTIVE HCM (LVOT gradient >=50 mmHg)** (non-obstructive trials like ODYSSEY-HCM were neutral/ongoing)!',
    pathophysiology:
      'Sarcomeric hypercontractility, asymmetric myocardial fibrosis, and microvascular ischaemia severely impair active relaxation and passive chamber compliance in HCM, elevating LVEDP and LA pressure despite supranormal LVEF.',
    diagnosticReasoningPathway:
      'First exclude latent dynamic LVOT obstruction (Valsalva + exercise echo!) -> apply 4-variable HCM diastology panel (E/e′ >14, LAVI >34, Ar−A >30 ms, TRV >2.8; drop E/e′ if >=moderate MR) -> slow heart rate to lengthen diastole!',
    clinicalManagementImplications:
      'Always perform Valsalva and exercise echo to exclude latent obstructive HCM BEFORE labelling a symptomatic HCM patient "non-obstructive diastolic HF" (since obstructive HCM qualifies for mavacamten or septal reduction!).',
    examinationPearl:
      '**HCM Diastology (ASE 2025)**: Never rely on isolated E/e′! Use **>50% of 4 criteria**: **Avg E/e′ >14 + LAVI >34 + PV Ar−A >30 ms + TRV >2.8 m/s** (drop E/e′ if >=moderate SAM-MR -> rely on **Ar−A & TRV**)!',
    commonExaminationTrap:
      'Prescribing aggressive loop diuretics or vasodilators in a small stiff HCM ventricle (collapsing LV filling and provoking latent LVOT obstruction!).',
    guidelineComparisonNotes:
      '2025 ASE Diastolic Function Guidelines and 2024 AHA/ACC HCM Guidelines both mandate multiparametric diastolic assessment and provocative LVOTO testing.',
    limitationsOfSingleViewOrData:
      'Resting TTE misses ~30–40% of obstructive HCM — always perform Valsalva and standing/exercise provocation.',
    guidelineIds: ['ase-2025-diastolic-function', 'aha-acc-2024-hcm'],
  }),

  buildEchoExpansionQuestion({
    num: 42,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Restrictive Cardiomyopathy vs Constrictive Pericarditis — Classic Diastolic Doppler & Tissue Doppler ("Annulus Reversus") Differentiation',
    category: 'Pericardial disease',
    subcategory: 'Restriction vs constriction diastology',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '64-year-old male with prior chest radiotherapy presenting with refractory ascites, oedema, and elevated JVP',
    medicalHistory: 'Mantle radiation for Hodgkin lymphoma 18 years ago; Grade III restrictive mitral inflow (E/A 2.3, DT 135 ms); differentiating constrictive pericarditis from radiation restrictive cardiomyopathy.',
    clinicalExamination: 'Elevated JVP with positive Kussmaul sign, pericardial knock, hepatomegaly, ascites.',
    investigations: [{ parameter: 'Mayo Clinic Constriction Criteria on TTE', siValue: 'Inspiratory ventricular septal shift ("septal bounce"), MEDIAL/septal e′ = 12.5 cm/s (>9 cm/s) EXCEEDING lateral e′ = 7.5 cm/s ("annulus reversus"!), and EXPIRATORY hepatic vein diastolic flow reversal (ratio >=0.8)' }],
    clinicalVignette:
      'A 64-year-old man with prior chest radiation presents with right heart failure and a restrictive mitral inflow pattern (E/A 2.3). Echocardiography reveals **respiratory-related ventricular septal shift (leftward on inspiration)**, **medial (septal) e′ of 12.5 cm/s EXCEEDING lateral e′ of 7.5 cm/s**, and **prominent EXPIRATORY diastolic flow reversal in the hepatic veins** (ratio >=0.8). Which diagnosis is confirmed with **~97% specificity** by these **Mayo Clinic Criteria**?',
    options: [
      'Pure restrictive cardiomyopathy (e.g. cardiac amyloidosis) — pericardial surgery is futile',
      '**Constrictive Pericarditis** — meeting ALL THREE **Mayo Clinic Echocardiographic Criteria** (**87% sensitivity, 97% specificity**): (1) **Respiration-related ventricular septal shift** (leftward on inspiration!), (2) **Preserved/elevated medial (septal) e′ >=9 cm/s** with **medial e′ > lateral e′ ("Annulus Reversus"**, because the scarred pericardium tethers the lateral wall while the septum remains free to move vigorously!), and (3) **Hepatic vein EXPIRATORY diastolic flow reversal ratio >=0.8** (unlike restrictive cardiomyopathy, which shows **severely depressed medial & lateral e′ <6–7 cm/s**, NO septal shift, and INSPIRATORY hepatic vein reversal)!',
      'Isolated severe pulmonary arterial hypertension',
      'Normal physiological diastolic filling',
      'Isolated right ventricular myocardial infarction',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Restrictive cardiomyopathy (amyloidosis/fibrosis) has SEVERELY DEPRESSED medial AND lateral e′ (<6–7 cm/s), NO respiratory septal bounce, and INSPIRATORY (not expiratory) hepatic vein reversal!',
      'Correct: Septal shift + preserved medial e′ (>=9 cm/s) exceeding lateral e′ (**annulus reversus!**) + **EXPIRATORY** hepatic vein diastolic flow reversal = classic **Mayo Clinic Criteria for Constrictive Pericarditis** (97% specificity)!',
      'Incorrect: PAH causes systolic RV D-shaping and high TRV without annulus reversus or expiratory hepatic vein diastolic reversal.',
      'Incorrect: Normal adults have LATERAL e′ > MEDIAL e′ without septal bounce or expiratory hepatic vein reversal.',
      'Incorrect: Acute RV MI does not produce chronic annulus reversus and expiratory hepatic vein reversal after chest radiation.',
    ],
    correctAnswerExplanation:
      'One of the #1 highest-yield cardiology board tables — **Constrictive Pericarditis vs Restrictive Cardiomyopathy (Mayo Clinic Criteria & 2025 ESC Myopericardial Guidelines)**:\n• **Constrictive Pericarditis (Potentially CURABLE with anti-inflammatories [if transient] or pericardiectomy!)**:\n  1. **Respiration-related Ventricular Septal Shift ("Septal Bounce")**: Septum shifts **LEFTWARD on INSPIRATION**.\n  2. **Medial (Septal) e′ >=9 cm/s** AND **Medial e′ > Lateral e′ ("Annulus Reversus"!)** (rigid pericardium tethers lateral free wall while free septum compensates vertically -> also causes **"Annulus Paradoxus"** where E/e′ looks falsely low!).\n  3. **Hepatic Vein EXPIRATORY Diastolic Flow Reversal** (ratio >=0.8; on expiration LV fills more -> pushes septum rightward -> blocks RV filling -> blood shoots backward into hepatic veins!).\n  4. **Mitral E Inspiratory Variation >=25%** (tricuspid E >=40% — though absent in ~20–30% if markedly volume overloaded or dehydrated!).\n• **Restrictive Cardiomyopathy (e.g. Amyloidosis)**: **Medial & Lateral e′ BOTH severely reduced (<6–7 cm/s)**, NO respiratory septal bounce, NO >25% mitral E respiratory variation, **INSPIRATORY** hepatic vein reversal, and high sPAP (>50 mmHg)!',
    pathophysiology:
      'A rigid non-compliant pericardial shell isolates intracardiac chambers from intrathoracic respiratory pressure swings and tethers the lateral LV wall, generating ventricular interdependence (septal bounce, expiratory hepatic reversal) and compensatory vigorous septal excursion (annulus reversus).',
    diagnosticReasoningPathway:
      'Record simultaneous respirometer tracing -> check septal bounce + medial e′ (>=9 cm/s & > lateral e′) + expiratory hepatic vein diastolic reversal -> obtain Cardiac MRI (LGE/T2 pericardial inflammation) to check for **transient inflammatory constriction** (treatable with NSAIDs/colchicine/steroids!) vs chronic calcific constriction (pericardiectomy)!',
    clinicalManagementImplications:
      'Always perform **CMR with T2-STIR & LGE** in newly diagnosed constriction — if active pericardial inflammation is present ("transient constriction"), a 2–3 month trial of **colchicine + NSAIDs (or steroids/anakinra)** can CURE it without sternotomy!',
    examinationPearl:
      '**Mayo Clinic Constriction Triad** (97% spec!): **(1) Respiratory Septal Bounce + (2) Medial e′ >=9 cm/s & > Lateral e′ ("Annulus Reversus") + (3) EXPIRATORY Hepatic Vein Diastolic Reversal (>=0.8)**! Always check **CMR** to rule out **Transient Inflammatory Constriction** before pericardiectomy!',
    commonExaminationTrap:
      'Remembering hepatic vein reversal as "inspiratory" in constriction — in **CONSTRICTION** it is **EXPIRATORY** diastolic flow reversal (whereas in tamponade/restriction it occurs in inspiration)!',
    guidelineComparisonNotes:
      'Both 2025 ASE Diastolic Function and 2025 ESC Myopericardial Disease Guidelines adopt the Mayo Clinic echocardiographic triad as the diagnostic cornerstone for constriction.',
    limitationsOfSingleViewOrData:
      'Radiation heart disease frequently causes **mixed constrictive–restrictive** physiology (depressing septal e′ somewhat while retaining septal bounce/expiratory hepatic reversal) — corroborate with simultaneous LV–RV invasive catheterisation if surgical risk is high.',
    guidelineIds: ['ase-2025-diastolic-function', 'esc-2025-myo-peri'],
  }),
];
