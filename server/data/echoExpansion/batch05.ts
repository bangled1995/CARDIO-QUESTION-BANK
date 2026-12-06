import type { CardiologyEchoQuestionRecord } from '../../../src/types/echoQuestions.ts';
import { buildEchoExpansionQuestion } from './echoExpansionHelpers.ts';

/**
 * Phase 7C Echocardiography Masterclass Expansion — Batch 05 (14 questions: ECHO-EXP-057 to ECHO-EXP-070)
 * Category: Valvular heart disease (14 -> 22/30)
 */
export const ECHO_EXPANSION_BATCH_05: CardiologyEchoQuestionRecord[] = [
  buildEchoExpansionQuestion({
    num: 57,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Prosthetic Mitral Valve Stenosis vs Regurgitation vs High-Flow State — ASE 2024 Multiparametric Doppler Algorithm',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic mitral valve evaluation',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '68-year-old female 7 years after 27-mm Carpentier-Edwards mitral bioprosthesis with progressive exertional dyspnoea',
    medicalHistory: 'Prior mitral bioprosthetic replacement for rheumatic MS; now presenting with NYHA III dyspnoea and raised NT-proBNP.',
    clinicalExamination: 'BP 118/72 mmHg, HR 78 bpm, muffled first heart sound, soft apical diastolic rumble.',
    investigations: [{ parameter: 'Prosthetic MV Doppler', siValue: 'Peak E = 2.4 m/s, Mean gradient = 12 mmHg (at HR 78 bpm), VTI_PrMV / VTI_LVOT = 2.8, Pressure Half-Time (PHT) = 230 ms, EOA = 0.85 cm²' }],
    clinicalVignette:
      'A 68-year-old woman with a 7-year-old mitral bioprosthesis develops progressive dyspnoea. At HR 78 bpm, TTE shows **peak mitral E velocity 2.4 m/s**, **mean gradient 12 mmHg**, **VTI_PrMV / VTI_LVOT ratio 2.8**, **PHT 230 ms**, and **continuity EOA 0.85 cm²**. How does the **ASE 2024 Prosthetic Valve Guideline** distinguish **true prosthetic mitral valve obstruction (stenosis/thrombosis/pannus)** from **significant prosthetic mitral regurgitation** or a **high-flow state**?',
    options: [
      'Both prosthetic mitral obstruction and prosthetic mitral regurgitation prolong Pressure Half-Time (PHT) above 200 ms',
      '**Prolonged PHT (>200 ms) combined with elevated VTI_PrMV/VTI_LVOT (>2.5), high mean gradient (>=10 mmHg), and reduced continuity EOA (<1.0 cm²) defines SIGNIFICANT PROSTHETIC MITRAL OBSTRUCTION (bioprosthetic structural valve deterioration, thrombosis, or pannus)!** In contrast, **significant prosthetic MR** produces a high E velocity (>=1.9 m/s) and high VTI_PrMV/VTI_LVOT (>2.5) with a **NORMAL/SHORT PHT (<130 ms)** because unobstructed rapid emptying occurs across an open orifice!',
      'Continuity equation EOA is always valid even in the presence of severe prosthetic mitral regurgitation',
      'Mean transmitral gradient alone reliably distinguishes patient-prosthesis mismatch from structural valve deterioration without checking baseline post-implant echo',
      'Normal bioprosthetic mitral valves should have a PHT >220 ms',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Prosthetic MR accelerates diastolic forward flow through a NON-obstructed orifice, keeping **PHT SHORT/NORMAL (<130 ms)** — only true obstruction prolongs PHT >200 ms!',
      'Correct: Per **ASE 2024**, the **PHT >200 ms + VTI_PrMV/VTI_LVOT >2.5 + mean gradient >=10 mmHg + low EOA (<1.0 cm²)** tetrad identifies **true prosthetic mitral obstruction**, whereas **high VTI ratio with normal PHT (<130 ms)** points to **occult prosthetic MR** (requiring urgent TOE)!',
      'Incorrect: Continuity EOA (`SV_LVOT / VTI_PrMV`) underestimates orifice area in significant MR because LVOT forward stroke volume is lower than total transmitral inflow!',
      'Incorrect: Always compare serial gradients/EOA against the patient’s **post-implant baseline "fingerprint" TTE** — stable elevated gradients from day 1 indicate PPM, whereas rising gradients over time indicate SVD/thrombosis/pannus!',
      'Incorrect: Normal prosthetic mitral valves have **PHT <130 ms** and **mean gradient <=5 mmHg** at normal heart rates!',
    ],
    correctAnswerExplanation:
      'Evaluating a **mitral prosthesis** with elevated resting velocities (**peak E >=1.9 m/s**, **mean gradient >5 mmHg**) follows the **ASE 2024 Prosthetic Valve Algorithm**:\n- **VTI_PrMV / VTI_LVOT <=2.2 & PHT <130 ms**: Normal prosthesis (high gradient driven by tachycardia or high cardiac output — check HR!).\n- **VTI_PrMV / VTI_LVOT >2.2–2.5 & PHT <130 ms (SHORT/NORMAL)**: Classic **HIGH-FLOW / OCCULT PROSTHETIC MITRAL REGURGITATION** (remember acoustic shadowing hides MR jets in the LA on TTE — order **TOE**!).\n- **VTI_PrMV / VTI_LVOT >2.5 & PHT >200 ms & Mean Gradient >=10 mmHg & EOA <1.0 cm²**: **SIGNIFICANT PROSTHETIC OBSTRUCTION** (structural degeneration, leaflet thrombosis, or pannus — confirm mechanism with **3D TOE** and/or **4D cardiac CT**!).',
    pathophysiology:
      'True orifice narrowing slows diastolic LA emptying (prolonging PHT >200 ms), whereas prosthetic MR increases diastolic transmitral volume across an unobstructed orifice (raising peak E and VTI ratio while keeping PHT short <130 ms).',
    diagnosticReasoningPathway:
      'Elevated prosthetic MV gradient -> check heart rate -> inspect VTI_PrMV/VTI_LVOT and PHT -> if PHT >200 ms = true obstruction (3D TOE/CT for thrombosis vs pannus vs SVD); if PHT <130 ms + VTI ratio >2.5 = occult prosthetic MR (TOE)!',
    clinicalManagementImplications:
      'Differentiating leaflet thrombosis (often reversible with VKA anticoagulation!) from fixed pannus or calcific SVD (requiring redo surgery or transcatheter valve-in-valve) changes therapy immediately.',
    examinationPearl:
      '**Prosthetic MV Key Rule (ASE 2024)**: High E (>=1.9 m/s) + High VTI_PrMV/VTI_LVOT (>2.5) + **SHORT PHT (<130 ms)** = **OCCULT PROSTHETIC MR** (acoustic shadowing on TTE -> do TOE!); **LONG PHT (>200 ms)** = **TRUE OBSTRUCTION**!',
    commonExaminationTrap:
      'Assuming a high mitral prosthesis mean gradient (10 mmHg) with normal PHT (105 ms) and absent TTE colour jet rules out severe MR — mechanical/bioprosthetic struts cast dense posterior acoustic shadows that completely mask severe MR in the LA on TTE!',
    guidelineComparisonNotes:
      'ASE 2024 Prosthetic Valve Guidelines and ESC/EACTS 2025 VHD Guidelines align on VTI_PrMV/VTI_LVOT >2.5 and PHT >200 ms plus mandatory comparison to post-implant baseline TTE.',
    limitationsOfSingleViewOrData:
      'TTE acoustic shadowing frequently masks prosthetic mitral regurgitation and leaflet thrombosis; 3D TOE and gated cardiac CT are essential complementary tests.',
    guidelineIds: ['ase-2024-prosthetic-valves', 'esc-eacts-2025-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 58,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Post-TAVI Paravalvular Regurgitation (PVL) Grading — VARC-3 & ASE 2024 Multiparametric Echocardiographic Criteria',
    category: 'Valvular heart disease',
    subcategory: 'TAVI paravalvular leak grading',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '81-year-old male 30 days post-transfemoral self-expanding TAVI with eccentric diastolic murmur and persistent dyspnoea',
    medicalHistory: 'Heavy asymmetric annular calcification treated with 29-mm self-expanding TAVI; BP 148/52 mmHg (wide pulse pressure 96 mmHg).',
    clinicalExamination: 'Bounding radial pulses, early decrescendo diastolic murmur at left sternal edge.',
    investigations: [{ parameter: 'Post-TAVI TTE PVL Metrics', siValue: 'PSAX circumferential PVL jet extent = 34% of stent circumference; Holodiastolic flow reversal in descending thoracic aorta (end-diastolic velocity 26 cm/s); AR PHT = 185 ms; Regurgitant fraction = 52%' }],
    clinicalVignette:
      'Thirty days after TAVI for heavily calcified aortic stenosis, an 81-year-old man has wide pulse pressure (148/52 mmHg) and persistent dyspnoea. TTE shows a **crescentic paravalvular leak spanning 34% of the TAVI stent circumference in PSAX**, **holodiastolic flow reversal in the descending thoracic aorta (end-diastolic velocity 26 cm/s)**, **PHT 185 ms**, and **regurgitant fraction 52%**. Under **VARC-3 / ASE 2024 criteria**, how is this paravalvular leak graded and why is colour jet area alone unreliable?',
    options: [
      'Mild paravalvular leak because jet width in PLAX appears thin against the stent frame',
      'Moderate paravalvular leak because circumferential extent must exceed 60% for severe grading',
      '**SEVERE paravalvular aortic regurgitation!** Per **ASE 2024 / VARC-3**, **circumferential jet extent >=30% in PSAX** (just below the stent inflow), **holodiastolic flow reversal in the descending thoracic aorta (end-diastolic velocity >20 cm/s)**, **PHT <200 ms**, and **regurgitant fraction >=50%** confirm **SEVERE PVL**! Eccentric crescentic jets hugging the LVOT wall suffer Coanda-effect distortion and acoustic stent shadowing, making single-plane jet width/PISA unreliable!',
      'Circumferential extent should be measured high in the ascending aorta above the sinotubular junction',
      'Moderate-or-greater post-TAVI PVL is benign and has no effect on long-term survival',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Thin crescentic jets hugging the LV wall are severely underestimated by single-plane PLAX jet width due to wall impingement (Coanda effect) and stent-frame shadowing!',
      'Incorrect: The threshold for **SEVERE** circumferential extent in PSAX is **>=30%** (Mild <10%, Moderate 10–29%, Severe >=30%)!',
      'Correct: **Circumferential extent >=30% in PSAX**, **holodiastolic descending aortic flow reversal (EDV >20 cm/s)**, **PHT <200 ms**, and **RF >=50%** firmly establish **SEVERE post-TAVI PVL**!',
      'Incorrect: Circumferential extent must be imaged in **PSAX strictly at the level just below the ventricular end of the TAVI stent frame** (in the LVOT just beneath the sealing skirt), NOT in the ascending aorta!',
      'Incorrect: Even **moderate** post-TAVI PVL independently increases 1-year and 5-year mortality and heart failure hospitalisation!',
    ],
    correctAnswerExplanation:
      'Grading **post-TAVI paravalvular leak (PVL)** is notoriously challenging because jets are often multiple, eccentric, crescentic, and shadowed by calcium/metal struts. **ASE 2024 & VARC-3** mandate a **multiparametric approach**:\n- **PSAX Circumferential Extent (just below stent skirt)**: `<10%` = Mild, `10–29%` = Moderate, **`>=30%` = Severe**.\n- **Descending Thoracic Aorta PW Doppler (SSN view)**: **Prominent holodiastolic flow reversal (end-diastolic velocity >20 cm/s)** = high specificity for **Severe AR/PVL** (independent of stent acoustic shadowing!).\n- **CW Doppler PHT**: `<200 ms` supports severe (remember stiff hypertrophied post-AS ventricles can shorten PHT even in moderate PVL!).\n- **Quantitative RF (Echo or 4D-flow/phase-contrast CMR)**: `>=50%` = Severe. CMR is the gold standard when echo remains equivocal!',
    pathophysiology:
      'Incomplete sealing between a rigid TAVI frame and asymmetric annular calcium leaves crescentic paravalvular channels; sudden diastolic volume overload into a stiff, non-compliant hypertrophied LV rapidly elevates LVEDP and causes pulmonary oedema.',
    diagnosticReasoningPathway:
      'Suspected post-TAVI PVL -> image PSAX just below stent skirt (% circumference) + SSN descending aortic holodiastolic flow reversal + CW PHT + volumetric RF -> escalate to TOE or phase-contrast CMR if discordant.',
    clinicalManagementImplications:
      'Severe symptomatic PVL requires prompt Heart Team intervention: balloon post-dilatation, percutaneous vascular plug closure, valve-in-valve TAVI, or surgical explantation.',
    examinationPearl:
      '**Post-TAVI PVL Severity Cut-Offs (ASE 2024 / VARC-3)**: PSAX circumferential extent **<10% Mild**, **10–29% Moderate**, **>=30% SEVERE**! Always check **SSN descending aortic holodiastolic flow reversal** — it bypasses metallic stent shadowing!',
    commonExaminationTrap:
      'Relying on a single PLAX colour Doppler frame where posterior annular calcification completely shadows a severe posterior paravalvular jet.',
    guidelineComparisonNotes:
      'ASE 2024 Prosthetic Valve Guidelines, VARC-3 consensus, and ESC/EACTS 2025 VHD Guidelines endorse the 3-class/5-class integrative PVL framework and CMR adjudication when echo is inconclusive.',
    limitationsOfSingleViewOrData:
      'Stent-frame acoustic shadowing and high LVEDP in stiff post-AS ventricles can confound single views and PHT; phase-contrast CMR provides the most reproducible regurgitant fraction.',
    guidelineIds: ['ase-2024-prosthetic-valves', 'esc-eacts-2025-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 59,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Valvular heart disease',
    linkedEchoCaseId: 'echo_case_pilot_013',
    title: 'Five-Grade Tricuspid Regurgitation Severity Classification (Severe, Massive, Torrential) — Quantitative PISA & Vena Contracta Cut-Offs',
    category: 'Valvular heart disease',
    subcategory: 'Tricuspid regurgitation 5-grade scale',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '76-year-old female with long-standing permanent AF, progressive ascites, peripheral oedema, and severe tricuspid regurgitation (linked authentic case: echo_case_pilot_013)',
    medicalHistory: 'Permanent AF for 9 years, refractory right-sided heart failure on high-dose loop diuretics; referred for T-TEER evaluation.',
    clinicalExamination: 'BP 112/68 mmHg, HR 76 bpm (AF), giant c-v waves in JVP to earlobe, pulsatile hepatomegaly, pitting leg oedema.',
    investigations: [{ parameter: 'Quantitative TR Echo', siValue: 'Biplane Vena Contracta (VC) width = 16 mm; PISA EROA = 0.68 cm²; Hepatic vein systolic flow reversal; Triangular dense early-peaking CW TR jet' }],
    clinicalVignette:
      'On this authentic apical 4-chamber colour Doppler study (`echo_case_pilot_013`) showing torrential-appearing tricuspid regurgitation with right-heart dilatation, quantitative assessment reveals **biplane vena contracta width 16 mm**, **PISA EROA 0.68 cm²**, **hepatic vein systolic flow reversal**, and a **dense triangular early-peaking CW Doppler envelope**. Under the **modern 5-grade TR severity scheme (ESC/EACTS 2025 & ASE/EACVI)** used for transcatheter tricuspid intervention (T-TEER / TTVR), what grade is this and why was the 5-grade scale created?',
    options: [
      'Moderate TR because EROA must exceed 1.00 cm² to reach severe',
      'Standard Severe (Grade 3+) TR — there is no distinction above EROA 0.40 cm²',
      'Torrential (Grade 5+) TR because EROA exceeds 0.60 cm²',
      '**MASSIVE (Grade 4+) TR!** In the **5-grade TR scale** (**Mild, Moderate, Severe, Massive, Torrential**): **Severe** = VC `7–13 mm` & EROA `0.40–0.59 cm²`; **MASSIVE** = VC **`14–20 mm`** & EROA **`0.60–0.79 cm²`**; **TORRENTIAL** = VC **`>=21 mm`** & EROA **`>=0.80 cm²`**! Extending severity beyond "severe" predicts worsening mortality and allows meaningful quantification of **T-TEER procedural success** (e.g. reducing Torrential 5+ -> Moderate 2+ markedly improves quality of life even if trace/moderate TR remains)!',
      'Early-peaking triangular CW TR envelope indicates mild TR with high pulmonary artery systolic pressure',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Severe TR begins at **VC >=7 mm** and **EROA >=0.40 cm²**!',
      'Incorrect: The traditional 3-grade scheme lumped EROA 0.41 cm² together with wide-open 1.20 cm² coaptation gaps — hiding huge prognostic and T-TEER treatment-response differences!',
      'Incorrect: **Torrential (Grade 5+)** begins at **VC >=21 mm** and **EROA >=0.80 cm²**! EROA `0.68 cm²` and VC `16 mm` fall squarely in **MASSIVE (Grade 4+)**!',
      'Correct: **VC 14–20 mm** and **EROA 0.60–0.79 cm²** = **MASSIVE (Grade 4+) TR**! Remember the exact thresholds: **Severe (7–13 mm / 0.40–0.59 cm²)** -> **Massive (14–20 mm / 0.60–0.79 cm²)** -> **Torrential (>=21 mm / >=0.80 cm²)**!',
      'Incorrect: A **dense triangular early-peaking CW jet** ("V-wave cut-off sign") indicates **rapid RA–RV pressure equalisation** in severe/massive/torrential TR — and causes **peak TRV to UNDERESTIMATE true PASP**!',
    ],
    correctAnswerExplanation:
      'The **Hahn/Zamorano 5-grade TR severity scheme** (adopted by **ESC/EACTS 2025 VHD** and **ASE/EACVI**) stratifies the vast spectrum above severe:\n- **Severe (Grade 3+)**: Biplane VC `7–13 mm`, PISA EROA `0.40–0.59 cm²`, 3D VCA `0.75–0.94 cm²`.\n- **Massive (Grade 4+)**: Biplane VC **`14–20 mm`**, PISA EROA **`0.60–0.79 cm²`**, 3D VCA `0.95–1.14 cm²`.\n- **Torrential (Grade 5+)**: Biplane VC **`>=21 mm`**, PISA EROA **`>=0.80 cm²`**, 3D VCA `>=1.15 cm²`.\nAlways remember the **triangular early-peaking CW Doppler envelope ("V-wave cut-off sign")**: because huge regurgitant flow instantly raises RA pressure to RV systolic pressure, peak TR velocity drops — **falsely underestimating pulmonary artery systolic pressure**! Always verify true PASP by **right heart catheterisation** before tricuspid intervention.',
    pathophysiology:
      'Atrial functional TR (from permanent AF and RA/annular dilatation) stretches the posterior and anterior tricuspid annulus laterally, creating a large elliptical/crescentic central coaptation gap with rapid RA–RV systolic pressure equalisation.',
    diagnosticReasoningPathway:
      'Quantify TR using biplane VC (A4C + RV inflow), corrected PISA EROA (accounting for elliptical orifice/angle), hepatic vein systolic reversal, CW envelope contour, and 3D VCA -> classify on 5-grade scale -> assess RV function and RHC haemodynamics.',
    clinicalManagementImplications:
      'Defines candidacy and anatomical feasibility for T-TEER (coaptation gap <=7–8.5 mm preferred) vs transcatheter tricuspid valve replacement (TTVR) vs surgical repair, and tracks >=2-grade reduction post-procedure.',
    examinationPearl:
      '**5-Grade TR Numbers**: **Severe** (`7–13 mm` / `0.40–0.59 cm²`), **Massive** (`14–20 mm` / `0.60–0.79 cm²`), **Torrential** (`>=21 mm` / `>=0.80 cm²`)! Beware: triangular CW jet **UNDERESTIMATES PASP**!',
    commonExaminationTrap:
      'Trusting a low CW peak TR velocity (2.2 m/s) in massive/torrential TR as proof that pulmonary hypertension is absent — rapid RA–RV pressure equalisation invalidates simplified Bernoulli PASP estimation!',
    guidelineComparisonNotes:
      'ESC/EACTS 2025 VHD Guidelines and ASE/EACVI structural imaging consensus both endorse the 5-grade TR scale and pre-procedural RHC.',
    limitationsOfSingleViewOrData:
      'Single-plane 2D PISA assumes a circular flat orifice and systematically underestimates elliptical/crescentic TR orifices; biplane VC and 3D VCA improve accuracy.',
    guidelineIds: ['ase-2017-native-regurgitation', 'esc-eacts-2025-vhd', 'ase-2025-right-heart-ph'],
    trialReferenceIds: ['triluminate-pivotal-2023'],
  }),

  buildEchoExpansionQuestion({
    num: 60,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Native Tricuspid Stenosis — ASE Echocardiographic Diagnostic Thresholds & Differentiating Carcinoid vs Rheumatic Aetiology',
    category: 'Valvular heart disease',
    subcategory: 'Tricuspid stenosis',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '61-year-old male with metastatic midgut neuroendocrine tumour, facial flushing, diarrhoea, and severe peripheral oedema',
    medicalHistory: 'Ileal carcinoid tumour with hepatic metastases and elevated urinary 5-HIAA; progressive right heart failure.',
    clinicalExamination: 'BP 116/74 mmHg, HR 82 bpm, giant a-waves in JVP, hepatomegaly, diastolic rumble augmenting on inspiration (Carvallo sign).',
    investigations: [{ parameter: 'Tricuspid Valve Echo', siValue: 'Thickened, retracted, immobile tricuspid leaflets fixed in semi-open position; Mean transtricuspid gradient = 7 mmHg (HR 78 bpm); PHT = 215 ms; Continuity TVA = 0.85 cm²; Coexistent thickened pulmonary valve with PS/PR' }],
    clinicalVignette:
      'A 61-year-old man with metastatic midgut carcinoid tumour and hepatic metastases develops right heart failure. TTE shows **thickened, retracted, frozen tricuspid leaflets fixed in a semi-open position**, **mean transtricuspid gradient 7 mmHg (at HR 78 bpm)**, **PHT 215 ms**, **continuity valve area 0.85 cm²**, and coexistent thickened stenotic/regurgitant pulmonary leaflets with spared left-sided valves. What are the **ASE haemodynamic thresholds for haemodynamically significant tricuspid stenosis (TS)** and why are left-sided valves classically spared in carcinoid heart disease?',
    options: [
      'Mean transtricuspid gradient >=15 mmHg and PHT >=300 ms are required for severe TS; left-sided valves are spared because LV pressure washes away serotonin',
      'Mean transtricuspid gradient >=5 mmHg, PHT >=190 ms, VTI >60 cm, and continuity valve area <=1.0 cm² define haemodynamically SIGNIFICANT tricuspid stenosis! Left-sided valves are classically spared in carcinoid heart disease because pulmonary vascular monoamine oxidase (MAO) inactivates circulating serotonin before blood reaches the left heart (left-sided involvement implies a PFO/ASD right-to-left shunt, bronchial carcinoid, or massive serotonin overload)!',
      'Tricuspid stenosis is best diagnosed by M-mode EF slope >100 mm/s',
      'Rheumatic tricuspid stenosis almost always occurs in complete isolation with a completely normal mitral valve',
      'PHT cut-off for significant tricuspid stenosis uses the exact same constant (220/PHT) validated for mitral stenosis',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Because right-sided filling pressures are much lower than left-sided pressures, a **mean transtricuspid gradient >=5 mmHg** (NOT 15 mmHg!) already indicates **haemodynamically significant TS**!',
      'Correct: Per **ASE**, **significant TS** is defined by **mean gradient >=5 mmHg** (at normal HR), **PHT >=190 ms**, **VTI >60 cm**, and **continuity TVA <=1.0 cm²**! Pulmonary endothelial MAO clears serotonin across the lungs — sparing left valves unless an intracardiac shunt or bronchial carcinoid exists!',
      'Incorrect: M-mode EF slope is obsolete and non-specific.',
      'Incorrect: Rheumatic tricuspid disease almost NEVER occurs in isolation — it virtually always accompanies rheumatic **mitral** (and often aortic) valve disease!',
      'Incorrect: For native tricuspid stenosis, the empirical PHT constant is **190 / PHT** (so PHT >=190 ms corresponds to TVA <=1.0 cm²), NOT 220 / PHT — and continuity equation is preferred when coexistent TR is mild!',
    ],
    correctAnswerExplanation:
      'Because right atrial pressures are normally only 3–5 mmHg, even modest transtricuspid gradients produce dramatic systemic venous congestion! **ASE Haemodynamic Criteria for Significant Tricuspid Stenosis**:\n- **Mean diastolic gradient >=5 mmHg** (at normal HR 60–80 bpm)\n- **Inflow VTI >60 cm**\n- **Pressure Half-Time (PHT) >=190 ms** (`TVA ≈ 190 / PHT <=1.0 cm²`)\n- **Continuity Valve Area <=1.0 cm²** (invalid if >mild TR!)\n- **Supporting anatomy**: RA enlargement + IVC plethora.\n**Carcinoid vs Rheumatic TV Morphology**: Carcinoid causes glistening white fibrous plaques that **retract and freeze leaflets in a semi-open position** (combined severe TR + TS, often with pulmonary valve involvement; left heart spared by pulmonary MAO inactivation unless PFO/ASD shunt!), whereas rheumatic disease causes **commissural fusion and diastolic doming** alongside rheumatic MS.',
    pathophysiology:
      'Serotonin and vasoactive peptides released by hepatic carcinoid metastases stimulate 5-HT2B receptors on right-heart endocardium, depositing plaque-like myofibroblastic fibrosis that retracts leaflets and chordae.',
    diagnosticReasoningPathway:
      'Inspect TV morphology (frozen/retracted vs commissural doming) + PV involvement + measure transtricuspid mean gradient (>=5 mmHg), PHT (>=190 ms), VTI (>60 cm) -> perform agitated saline bubble study to screen for PFO if left valves are involved!',
    clinicalManagementImplications:
      'Carcinoid heart disease with severe symptomatic TV/PV dysfunction requires combined multidisciplinary oncology (somatostatin analogue control of carcinoid crisis) and cardiac surgery (usually bioprosthetic TVR/PVR).',
    examinationPearl:
      '**Significant Tricuspid Stenosis Numbers**: Mean gradient **>=5 mmHg**, PHT **>=190 ms**, VTI **>60 cm**, TVA **<=1.0 cm²**! **Carcinoid** = frozen semi-open TV + PV; left heart spared by **pulmonary MAO** (check for PFO if left valves affected!).',
    commonExaminationTrap:
      'Dismissing a mean transtricuspid gradient of 6 mmHg as "mild" by applying mitral stenosis thresholds (5–10 mmHg moderate in MS, but >=5 mmHg is ALREADY haemodynamically severe in TS!).',
    guidelineComparisonNotes:
      'ASE Valvular Stenosis and ESC/EACTS 2025 VHD Guidelines concur on >=5 mmHg mean gradient and <=1.0 cm² valve area for significant tricuspid stenosis.',
    limitationsOfSingleViewOrData:
      'Coexistent severe TR increases diastolic forward stroke volume across the TV, exaggerating mean gradient and invalidating continuity TVA.',
    guidelineIds: ['esc-eacts-2025-vhd', 'ase-2025-right-heart-ph'],
  }),

  buildEchoExpansionQuestion({
    num: 61,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Severe Pulmonary Regurgitation in Repaired Tetralogy of Fallot — Echo Doppler Signs & Timing of Pulmonary Valve Replacement',
    category: 'Congenital heart disease',
    subcategory: 'Pulmonary regurgitation assessment',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '28-year-old male 25 years post-transannular patch repair of Tetralogy of Fallot attending ACHD clinic',
    medicalHistory: 'Repaired ToF in infancy; asymptomatic on daily life, QRS duration 164 ms on 12-lead ECG.',
    clinicalExamination: 'BP 118/74 mmHg, HR 68 bpm, RV parasternal heave, soft brief low-pitched early diastolic murmur at upper left sternal edge.',
    investigations: [{ parameter: 'Pulmonary Regurgitation Echo', siValue: 'Colour jet fills 85% of RVOT width with diastolic flow reversal in main & branch PAs; CW PR PHT = 78 ms; PR index (PR duration / total diastole) = 0.56; Severe RV dilation (CMR RVEDVi 168 mL/m², RVESVi 86 mL/m²)' }],
    clinicalVignette:
      'A 28-year-old man with repaired Tetralogy of Fallot (transannular patch) has a **broad PR colour jet filling 85% of the RVOT** with **diastolic flow reversal in the branch pulmonary arteries**, **CW PR Pressure Half-Time 78 ms**, and **PR index (PR duration / total diastolic time) 0.56**. Why is the CW PR jet **brief and early-terminating**, and which **ASE/ESC echo + CMR metrics** define **SEVERE PR** and trigger **Pulmonary Valve Replacement (PVR)**?',
    options: [
      'A brief PR jet terminating in mid-diastole indicates mild regurgitation with minimal regurgitant volume',
      'Diastolic flow reversal in the branch pulmonary arteries is a normal benign finding in healthy young adults',
      '**A steep, dense, early-terminating CW PR envelope with PHT <100 ms and PR index <0.77 is the HALLMARK of FREE/SEVERE PULMONARY REGURGITATION** because massive regurgitant flow causes **rapid PA–RV diastolic pressure equalisation**! Combined with **colour jet width >65% of RVOT** and **holodiastolic flow reversal in the main/branch PAs**, this confirms severe PR! Per **ESC 2020 ACHD Guidelines**, asymptomatic severe PR warrants PVR when progressive RV dilatation reaches **CMR RVEDVi >=160 mL/m² or RVESVi >=80 mL/m²** (or progressive RV/TR dysfunction or objective exercise decline)!',
      'Only symptomatic patients with repaired ToF should ever undergo pulmonary valve replacement',
      'PHT >250 ms confirms severe pulmonary regurgitation',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Exact opposite! In **FREE/SEVERE PR**, massive regurgitation equalises PA and RV diastolic pressure so rapidly that backward flow stops in mid-diastole (**PR index <0.77**, **PHT <100 ms**)!',
      'Incorrect: Diastolic flow reversal in the **branch pulmonary arteries** is a highly specific sign of **SEVERE PR**!',
      'Correct: **CW PHT <100 ms**, **PR index <0.77**, **jet width >65% RVOT**, and **branch PA diastolic reversal** define **SEVERE PR**! On CMR, **RVEDVi >=160 mL/m² or RVESVi >=80 mL/m²** triggers PVR in asymptomatic repaired ToF (ESC 2020 ACHD)!',
      'Incorrect: Waiting for overt symptoms risks irreversible RV failure and malignant ventricular arrhythmias — proactive CMR-guided PVR before RVESVi >80–90 mL/m² preserves RV recovery!',
      'Incorrect: Long PHT (>200 ms) means slow pressure equalisation (mild PR); **SHORT PHT (<100 ms)** means rapid pressure equalisation (**SEVERE PR**)!',
    ],
    correctAnswerExplanation:
      'In repaired **Tetralogy of Fallot (ToF)** with transannular patch, **"free" pulmonary regurgitation** is often clinically subtle (a quiet, brief diastolic murmur!) yet severely volume-loads the RV. **Key Echo Signs of Severe PR (ASE 2017 / ESC 2020 ACHD)**:\n1. **CW Doppler**: Steep, dense, **early-terminating envelope** (**PHT <100 ms**, **PR index <0.77** [PR duration / total diastolic duration] = rapid PA–RV equalisation!).\n2. **Colour Doppler**: Broad jet **>65% of RVOT width** + **diastolic flow reversal in the main and branch pulmonary arteries**.\n3. **End-diastolic forward flow in PA ("a-wave")** during atrial contraction reflects restrictive RV physiology.\n4. **Timing of PVR in Asymptomatic Repaired ToF (ESC 2020 ACHD)**: **CMR RVEDVi >=160 mL/m²**, **RVESVi >=80 mL/m²**, progressive RV systolic dysfunction, progressive >=moderate TR, RVOT obstruction (RVSP >80 mmHg), or declining exercise capacity.',
    pathophysiology:
      'Absence of a competent pulmonary valve allows huge diastolic backflow into the RV, equalising PA and RV pressures by mid-diastole (short PHT <100 ms, PR index <0.77) and driving progressive eccentric RV dilatation, QRS prolongation, and ventricular arrhythmia risk.',
    diagnosticReasoningPathway:
      'Assess RVOT colour jet width (>65%) + branch PA diastolic reversal + CW PHT (<100 ms) & PR index (<0.77) -> refer for gold-standard CMR RV volumetry (RVEDVi/RVESVi) & RF quantification to time PVR.',
    clinicalManagementImplications:
      'Timely surgical or transcatheter pulmonary valve replacement (Melody/Sapien/Harmony/Venus-P) restores RV remodelling before irreversible RV dysfunction occurs.',
    examinationPearl:
      '**Severe PR Echo Triad**: **CW PHT <100 ms**, **PR index <0.77** (early-terminating jet!), **branch PA diastolic reversal** + **jet >65% RVOT**! Asymptomatic ToF PVR CMR triggers (**ESC 2020**): **RVEDVi >=160** or **RVESVi >=80 mL/m²**!',
    commonExaminationTrap:
      'Mistaking a short, truncated mid-diastolic PR Doppler jet for "trivial/mild PR" when it actually signifies torrential "free" PR with instant PA–RV diastolic equalisation!',
    guidelineComparisonNotes:
      'ESC 2020 ACHD (>=160 / >=80 mL/m²) and AHA/ACC 2018 ACHD (>=160 / >=80 mL/m² or RVEDV >=2x LVEDV) closely align on CMR-guided PVR timing.',
    limitationsOfSingleViewOrData:
      '2D TTE cannot accurately measure dilated, crescentic ToF RV volumes or PR regurgitant fraction; cardiac MRI is mandatory for serial surveillance and PVR timing.',
    guidelineIds: ['esc-2020-achd', 'aha-acc-2018-achd', 'ase-2017-native-regurgitation'],
  }),

  buildEchoExpansionQuestion({
    num: 62,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Mixed Aortic Valve Disease (Moderate AS + Moderate AR) — Why Peak Velocity (Vmax) & Mean Gradient Drive Outcomes Better Than Isolated AVA',
    category: 'Valvular heart disease',
    subcategory: 'Mixed aortic valve disease',
    difficulty: 'Specialist',
    questionType: 'Management and clinical decision-making',
    guidelineFramework: 'ESC',
    patientDemographics: '64-year-old male with bicuspid aortic valve, mixed AS + AR, and progressive NYHA II exertional dyspnoea',
    medicalHistory: 'Congenital bicuspid aortic valve followed for 10 years; now developing exertional breathlessness and chest tightness on inclines.',
    clinicalExamination: 'BP 138/64 mmHg, HR 72 bpm, harsh systolic ejection murmur plus early diastolic decrescendo murmur.',
    investigations: [{ parameter: 'Mixed AVD TTE', siValue: 'AVA = 1.15 cm² (moderate AS), AR Vena Contracta = 0.48 cm / EROA = 0.22 cm² (moderate AR), Peak aortic Vmax = 4.3 m/s, Mean gradient = 44 mmHg, LVEF = 60%, LVEDD = 57 mm' }],
    clinicalVignette:
      'A 64-year-old man with a bicuspid aortic valve has **symptomatic mixed aortic valve disease**: **AVA 1.15 cm²** (moderate AS) and **AR EROA 0.22 cm² / VC 0.48 cm** (moderate AR), yet his **peak aortic velocity is 4.3 m/s** and **mean gradient is 44 mmHg** (LVEF 60%). How do **ESC/EACTS 2025 & ACC/AHA VHD Guidelines** recommend interpreting and managing **mixed moderate AS + moderate AR** when peak velocity exceeds 4.0 m/s or mean gradient >=40 mmHg?',
    options: [
      'Defer intervention because neither isolated AVA (<1.0 cm²) nor isolated AR EROA (>=0.30 cm²) individually meets severe cut-offs',
      'Use the Pressure Half-Time (PHT) of the AR jet alone to prove AR is mild',
      'Prescribe high-dose dihydropyridine vasodilators to delay surgery indefinitely',
      'Continuity equation AVA is invalid whenever any AR is present because LVOT flow equals total transaortic forward flow',
      '**Manage according to the OVERALL HAEMODYNAMIC LOAD — peak aortic velocity (>=4.0 m/s) and mean gradient (>=40 mmHg) accurately capture the combined pressure + volume afterload burden!** Because regurgitant AR volume increases total forward stroke volume across the stenotic aortic valve, combined moderate AS + moderate AR imposes **severe LV global afterload** with outcomes **as poor as isolated severe AS**! Therefore, **ESC/EACTS 2025 & ACC/AHA** recommend **Aortic Valve Intervention (Class I/IIa)** in symptomatic mixed moderate AS + AR with **Vmax >=4.0 m/s or mean gradient >=40 mmHg**!',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: Waiting until BOTH AVA <1.0 cm² and AR EROA >=0.30 cm² subjects the LV to years of combined severe pressure + volume overload and dramatically worse survival!',
      'Incorrect: AR PHT is confounded by concentric LVH/stiff LV from coexistent AS (shortening PHT even in moderate AR)!',
      'Incorrect: Vasodilators do NOT prevent progression of combined stenotic/regurgitant valve disease and risk hypotension in significant AS!',
      'Incorrect: Actually, the **continuity equation (`AVA = CSA_LVOT × VTI_LVOT / VTI_AV`) REMAINS VALID in mixed AS + AR** because the SAME elevated total forward stroke volume (systemic + regurgitant) crosses BOTH the LVOT and the aortic valve in systole! (In contrast, Gorlin catheterisation using Fick/thermodilution forward CO underestimates AVA in AR!)',
      'Correct: In **mixed moderate AS + moderate AR**, **Vmax >=4.0 m/s or mean gradient >=40 mmHg** reflects the true combined haemodynamic burden and supports **aortic valve intervention** in symptomatic patients (and close surveillance/intervention if LVEF <50% or rapid progression)!',
    ],
    correctAnswerExplanation:
      '**Mixed Aortic Valve Disease (MAVD: moderate AS + moderate AR)** creates a unique haemodynamic synergy:\n1. **Why Vmax & Mean Gradient Rise**: AR increases total LV forward stroke volume; pushing that extra stroke volume across a moderately narrowed orifice (`AVA 1.15 cm²`) spikes **Vmax >=4.0 m/s** and **mean gradient >=40 mmHg**, imposing severe LV wall stress!\n2. **Continuity Equation Validity**: **Echo continuity AVA remains VALID in AR** (total forward flow passes through both LVOT and AV!), whereas catheter Fick/thermodilution CO ignores regurgitant volume and underestimates AVA.\n3. **Guideline Management (ESC/EACTS 2025 & ACC/AHA)**: Symptomatic MAVD with **peak Vmax >=4.0 m/s or mean gradient >=40 mmHg** (or asymptomatic with **LVEF <50%**) warrants **Aortic Valve Replacement** — outcomes mirror isolated severe AS!',
    pathophysiology:
      'Combined pressure overload (AS) and volume overload (AR) produce marked concentric-eccentric hypertrophy, elevated wall stress, reduced coronary flow reserve, and accelerated decompensation.',
    diagnosticReasoningPathway:
      'Quantify AVA (continuity remains valid!), AR severity, AND peak Vmax / mean gradient -> if symptomatic with Vmax >=4.0 m/s or mean gradient >=40 mmHg -> refer to Heart Team for AVR!',
    clinicalManagementImplications:
      'Prevents dangerous under-treatment of patients whose individual lesion numbers sit in the "moderate" range while total haemodynamic load is severe.',
    examinationPearl:
      '**Mixed Moderate AS + Moderate AR**: Track **Peak Vmax (>=4.0 m/s) & Mean Gradient (>=40 mmHg)** — prognosis equals severe AS and warrants **AVR** when symptomatic! Bonus pearl: **Echo Continuity AVA REMAINS VALID in AR**!',
    commonExaminationTrap:
      'Reassuring a symptomatic MAVD patient with Vmax 4.4 m/s and mean gradient 46 mmHg because "AVA is 1.15 cm² and AR is only moderate."',
    guidelineComparisonNotes:
      'Both ESC/EACTS 2025 VHD and ACC/AHA 2020 VHD explicitly recognise mixed moderate AS + AR with Vmax >=4.0 m/s or mean gradient >=40 mmHg as an indication for AVR.',
    limitationsOfSingleViewOrData:
      'Always evaluate ascending aortic dimensions (especially in bicuspid AV) by CT/CMR alongside valve haemodynamics when planning AVR.',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd', 'ase-eacvi-2017-aortic-stenosis'],
  }),

  buildEchoExpansionQuestion({
    num: 63,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Bicuspid Aortic Valve (BAV) Phenotypes — 2021 International Consensus Classification, Systolic Fish-Mouth Imaging & Aortopathy Screening',
    category: 'Valvular heart disease',
    subcategory: 'Bicuspid aortic valve phenotypes',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '34-year-old asymptomatic male referred after an incidental systolic ejection click heard at occupational health screen',
    medicalHistory: 'Healthy active adult; father underwent ascending aortic aneurysm repair at age 52.',
    clinicalExamination: 'BP 122/76 mmHg, HR 64 bpm, crisp systolic ejection click at apex, grade 2/6 systolic ejection murmur.',
    investigations: [{ parameter: 'TTE PSAX & PLAX Aortic Valve', siValue: 'PSAX in SYSTOLE shows oval "fish-mouth" opening with 2 commissures and fusion of Right–Left coronary cusps with a visible midline raphe; PLAX shows systolic doming of anterior leaflet; Mid-ascending aorta = 43 mm' }],
    clinicalVignette:
      'A 34-year-old man has a systolic ejection click. On TTE, **PSAX in SYSTOLE** reveals a classic oval **"fish-mouth" opening** with **Right–Left (R–L) coronary cusp fusion** and a central fibrous raphe, **PLAX** shows **systolic doming**, and the mid-ascending aorta measures **43 mm**. Which technical principle is CRITICAL when diagnosing bicuspid aortic valve (BAV) on PSAX, what is the **most common BAV phenotype**, and what **family/aortic screening** is mandatory?',
    options: [
      '**Always assess BAV leaflet opening in SYSTOLE on PSAX (NOT diastole alone!)** because a prominent fibrous raphe in diastole closely mimics a trileaflet "Mercedes-Benz" closure line! **Right–Left (R–L) cusp fusion (~70–80%)** is the most common phenotype (associated with coarctation and root/tubular aortopathy; R–NC fusion ~20% is more linked to tubular ascending dilatation and earlier stenosis)! Mandatory workup includes **imaging the ENTIRE thoracic aorta (including SSN coarctation screen + CT/CMR if aorta >=40–45 mm or poorly seen)** AND **first-degree relative echocardiographic screening**!',
      'Always diagnose BAV in mid-diastole because systole hides the raphe',
      'Left–Noncoronary (L–NC) fusion is the most common BAV phenotype (80% of cases)',
      'First-degree relatives do not require screening unless the proband has Marfan syndrome',
      'Coarctation of the aorta never coexists with bicuspid aortic valve',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: **Evaluate BAV in SYSTOLE on PSAX** (diastolic raphe mimics tricuspid closure!), **Right–Left (R–L) cusp fusion (~70–80%)** is #1, screen the **entire aorta + coarctation**, and perform **first-degree relative TTE screening**!',
      'Incorrect: Exact opposite! In diastole, a raphe mimics a third commissure ("pseudo-tricuspid"); only **SYSTOLIC opening** reveals the true 2-commissure oval "fish-mouth" orifice!',
      'Incorrect: **Right–Left (R–L)** is most common (~70–80%), followed by **Right–Noncoronary (R–NC, ~15–20%)**; **Left–Noncoronary (L–NC)** is the rarest (<2–3%)!',
      'Incorrect: BAV has strong familial clustering (~9–10% prevalence in first-degree relatives) -> **Class I recommendation** to screen all first-degree relatives with TTE!',
      'Incorrect: BAV and **aortic coarctation** strongly co-segregate (up to 50–85% of coarctation patients have BAV; always interrogate the descending aorta from the **suprasternal notch**!).',
    ],
    correctAnswerExplanation:
      'The **2021 International Consensus on Bicuspid Aortic Valve (Michelena et al.)** classifies BAV into **3 main types**:\n1. **Fused BAV (~90–95%)**: **Right–Left (R–L) fusion (~70–80%)** (#1 most common, associated with aortic root dilatation and coarctation), **Right–Noncoronary (R–NC, ~20%)** (tubular ascending dilatation, faster valve degeneration), and **Left–Noncoronary (<2%)**.\n2. **2-Sinus BAV (~5–7%)**: True bicuspid without raphe (laterolateral or anteroposterior).\n3. **Partial-Fusion (Forme Fruste) BAV**.\n**Cardinal Echo Rules**: Always diagnose in **SYSTOLE on PSAX** (never diastole alone — raphe mimics a 3rd commissure!), look for **eccentric diastolic closure & systolic doming in PLAX**, measure **annulus, sinuses of Valsalva, STJ, and mid-ascending aorta** (confirm with gated CT/CMR when >=40–45 mm), interrogate the **suprasternal notch for coarctation**, and recommend **TTE screening for all first-degree relatives**!',
    pathophysiology:
      'Abnormal valvulogenesis produces asymmetric fused cusps creating helical/eccentric systolic wall shear stress against the ascending aortic wall, compounded by intrinsic genetic medial smooth muscle vulnerability.',
    diagnosticReasoningPathway:
      'PSAX systole (2-commissure fish-mouth + fusion pattern) + PLAX systolic doming + full aortic measurements + SSN descending Doppler (rule out coarctation) + CT/CMR baseline + 1st-degree family screening.',
    clinicalManagementImplications:
      'Guides serial aortic surveillance intervals, surgical ascending aortic replacement thresholds (>=55 mm standard; >=50 mm with risk factors or family history/coarctation; >=45 mm if undergoing AVR!), and family screening.',
    examinationPearl:
      '**BAV Echo Golden Rules**: Diagnose in **SYSTOLE** on PSAX (diastolic raphe mimics tricuspid!), **R–L fusion = #1 (70–80%)**, always check **SSN for coarctation**, and **screen ALL first-degree relatives**!',
    commonExaminationTrap:
      'Calling a fused BAV "tricuspid aortic valve" by looking only at a still diastolic PSAX frame showing the raphe.',
    guidelineComparisonNotes:
      'ESC/EACTS 2025 VHD, ACC/AHA 2022 Aortic Disease, and the 2021 International BAV Consensus fully align on systolic PSAX diagnosis, aortic imaging, and first-degree relative screening.',
    limitationsOfSingleViewOrData:
      'Heavy valve calcification in older adults often obscures underlying BAV morphology on TTE; gated cardiac CT (systolic phase) is superior for pre-TAVI BAV phenotyping.',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd', 'ase-eacvi-2017-aortic-stenosis'],
  }),

  buildEchoExpansionQuestion({
    num: 64,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Degenerative Calcific Mitral Stenosis (MAC-Related MS) vs Rheumatic Mitral Stenosis — Morphological, Doppler PHT & Management Differences',
    category: 'Valvular heart disease',
    subcategory: 'Calcific vs rheumatic mitral stenosis',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '79-year-old female with CKD stage 4, hypertension, extensive mitral annular calcification (MAC), and dyspnoea',
    medicalHistory: 'No history of rheumatic fever; long-standing hypertension and CKD stage 4.',
    clinicalExamination: 'BP 154/78 mmHg, HR 72 bpm, apical diastolic rumble without opening snap.',
    investigations: [{ parameter: 'MAC-Related MS TTE', siValue: 'Heavy calcification of posterior & anterior mitral annulus extending into leaflet BASES; leaflet TIPS are thin and mobile with NO commissural fusion and NO diastolic doming; Mean gradient = 8 mmHg (HR 70 bpm); PHT = 135 ms (short!); 3D planimetry orifice = 1.25 cm²; Severe concentric LVH with impaired relaxation' }],
    clinicalVignette:
      'A 79-year-old woman with CKD and hypertension has heavy mitral annular calcification (MAC) extending into the **leaflet bases**, while the **leaflet tips remain mobile with NO commissural fusion or diastolic doming**. Mean transmitral gradient is **8 mmHg** at HR 70 bpm, yet **PHT is only 135 ms** (yielding a misleadingly large `220/135 = 1.63 cm²`!). Why does **MAC-related degenerative MS** break the **Pressure Half-Time (PHT)** method, and why is **percutaneous mitral balloon commissurotomy (PMBC)** contraindicated?',
    options: [
      'PHT is the gold-standard method for grading MAC-related MS, and PMBC is first-line therapy',
      '**In degenerative MAC-related MS, obstruction sits at the rigid calcified ANNULUS/LEAFLET BASES with NO commissural fusion!** First, **PHT is UNRELIABLE (markedly OVERESTIMATES MVA!)** because elderly hypertensive/CKD patients have **severely stiff, non-compliant left ventricles + stiff LA**, which rapidly equalise LA–LV diastolic pressure and artificially **SHORTEN PHT**! Second, **PMBC is CONTRAINDICATED** because there are **no fused commissures to split** — balloon inflation risks catastrophic **annular rupture or leaflet avulsion**! Use **mean transmitral gradient (at controlled HR), continuity MVA, and 3D planimetry** instead!',
      'MAC-related MS always shows classic hockey-stick diastolic doming of the anterior mitral leaflet tip',
      'Surgical MVR in severe circumferential MAC carries lower operative mortality than rheumatic MVR',
      'PHT underestimates MVA in stiff, hypertrophied left ventricles',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Both statements are dangerous traps — PHT fails in MAC-MS (stiff LV shortens PHT!) and PMBC is strictly CONTRAINDICATED without commissural fusion!',
      'Correct: **MAC-related MS** has **basal/annular narrowing WITHOUT commissural fusion** -> **PHT is invalidated by stiff LV/LA compliance (artificially shortened -> overestimates MVA!)**, and **PMBC is CONTRAINDICATED** (no commissures to split -> high risk of leaflet tear/annular rupture)!',
      'Incorrect: "Hockey-stick" anterior leaflet doming and commissural fusion are the classic hallmarks of **RHEUMATIC MS** (tip restriction), NOT degenerative MAC-MS (basal restriction)!',
      'Incorrect: Severe circumferential MAC carries **extremely high surgical MVR mortality/morbidity** (risk of AV groove disruption, circumflex injury, PVL) -> **medical therapy (rate control + diuretics)** is first-line, reserving intervention only for refractory severe symptoms in expert centres!',
      'Incorrect: Stiff LV compliance accelerates diastolic LV pressure rise -> **SHORTENS PHT** -> `220 / short PHT` **OVERESTIMATES** (falsely enlarges!) calculated MVA!',
    ],
    correctAnswerExplanation:
      '**Rheumatic vs Degenerative Calcific (MAC) Mitral Stenosis** is a high-yield board distinction:\n- **Rheumatic MS**: Restriction at the **LEAFLET TIPS** with **commissural fusion** + **anterior leaflet "hockey-stick" diastolic doming** -> **PMBC** splits fused commissures cleanly (if Wilkins score favourable & no LAA clot/significant MR).\n- **Degenerative MAC-Related MS**: Restriction at the **BASE/ANNULUS** ("tubular funnel") with **NO commissural fusion** -> **PMBC is CONTRAINDICATED** (no commissures to split; risks leaflet avulsion/annular tear!).\n- **Why PHT Fails in MAC-MS**: Older patients with HTN/CKD/AS have **high LV diastolic stiffness (low compliance)** -> LV pressure rises quickly in diastole -> **shortens PHT** -> `220/PHT` **falsely OVERESTIMATES MVA**! Rely on **mean transmitral gradient (at HR 60–75 bpm)**, **continuity MVA**, and **3D TOE planimetry**, with **medical therapy (diuretics + heart-rate control)** as initial mainstay!',
    pathophysiology:
      'Calcium deposition along the mitral annulus and leaflet bases narrows the inflow tunnel without fusing the commissures; coexistent LV hypertrophy/stiffness alters the pressure-decay mechanics underlying PHT.',
    diagnosticReasoningPathway:
      'Distinguish rheumatic (commissural fusion + tip doming) vs MAC-MS (annular/basal calcium + free tips) -> abandon PHT in MAC-MS -> quantify via mean gradient, continuity MVA, and 3D TOE planimetry -> prioritise medical rate/volume control first.',
    clinicalManagementImplications:
      'Avoids futile/catastrophic PMBC and premature high-risk surgery in elderly MAC patients; guides careful Heart Team selection for medical therapy vs specialised hybrid/transcatheter TMVR.',
    examinationPearl:
      '**MAC-Related Degenerative MS**: Base/annulus calcified, **NO commissural fusion** -> **PMBC CONTRAINDICATED**! Stiff LV **shortens PHT** -> **PHT OVERESTIMATES MVA**! Treat medically first (HR control + diuretics)!',
    commonExaminationTrap:
      'Referring a patient with heavy MAC and mean gradient 9 mmHg for percutaneous balloon mitral valvuloplasty (PMBC) — without fused commissures, PMBC causes lethal MR or annular rupture!',
    guidelineComparisonNotes:
      'Both ESC/EACTS 2025 VHD and ACC/AHA 2020 VHD explicitly warn against PHT reliance and PMBC in degenerative calcific MAC-related MS.',
    limitationsOfSingleViewOrData:
      'Dense acoustic shadowing from MAC makes 2D planimetry impossible; 3D TOE and gated cardiac CT (for MAC calcium distribution & neo-LVOT assessment) are essential if intervention is considered.',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 65,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Valvular heart disease',
    linkedEchoCaseId: 'echo_case_pilot_015',
    title: 'Accessory Mitral Valve Tissue & Subvalvular Anomalies (Parachute Mitral Valve) — Echo Mimics of LVOT Obstruction and Masses',
    category: 'Congenital heart disease',
    subcategory: 'Congenital mitral valve anomalies',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '24-year-old male referred for a systolic murmur and atypical mobile subaortic structure seen on routine TTE (linked authentic case: echo_case_pilot_015)',
    medicalHistory: 'Asymptomatic young adult with a grade 3/6 mid-systolic murmur along the left sternal edge; no fever or inflammatory symptoms.',
    clinicalExamination: 'BP 120/74 mmHg, HR 66 bpm, mid-systolic murmur increasing slightly with Valsalva.',
    investigations: [{ parameter: 'PLAX & LVOT Echo', siValue: 'Mobile, sail-like echo-dense leaflet tissue attached to ventricular surface of anterior mitral leaflet billowing into the LVOT in systole; Resting peak LVOT gradient = 28 mmHg; No vegetation or systemic infection' }],
    clinicalVignette:
      'On this authentic parasternal long-axis echocardiogram (`echo_case_pilot_015`) demonstrating an atypical congenital mitral valve apparatus anomaly (accessory mitral valve tissue / anomalous chordal attachment), a **thin, mobile, sail-like structure tethered to the ventricular aspect of the anterior mitral leaflet** billows into the LVOT during systole with a **resting LVOT gradient of 28 mmHg** in an afebrile young man. What is the key diagnostic distinction from **infective endocarditis**, **papillary fibroelastoma**, and **HCM SAM**, and what defines a **parachute mitral valve**?',
    options: [
      'Accessory mitral valve tissue (AMVT) is always malignant and requires immediate emergency resection regardless of LVOT gradient',
      'A parachute mitral valve has three extra papillary muscles attached to the interventricular septum',
      'Accessory mitral valve tissue originates from the pulmonary valve and causes RVOT obstruction',
      '**Accessory mitral valve tissue (AMVT) is a rare congenital developmental remnant of the endocardial cushion tethered by chordae to the anterior mitral leaflet/septum that balloons like a parachute/sail into the LVOT during systole**, mimicking subaortic membrane, SAM, vegetation, or tumour! Unlike vegetations (irregular, shaggy, destructive with clinical infection) or SAM (septal hypertrophy + systolic displacement of the mitral coaptation point), AMVT has smooth sail-like leaflet mobility with normal septal thickness! **Parachute mitral valve** means **ALL mitral chordae insert into a SINGLE solitary papillary muscle** (often part of **Shone complex**)!',
      'Shone complex consists exclusively of ASD, VSD, and patent ductus arteriosus',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Asymptomatic isolated AMVT with low/mild LVOT gradient (<50 mmHg) and no thromboembolism is managed **conservatively with serial echo surveillance** (surgery reserved for significant LVOT obstruction, progressive AR, or systemic embolism)!',
      'Incorrect: Exact opposite! **Parachute mitral valve** means **ALL chordae tendineae converge onto a SINGLE solitary papillary muscle** (usually posteromedial), restricting leaflet opening (congenital MS)!',
      'Incorrect: AMVT belongs to the **mitral apparatus / LVOT**, NOT the pulmonary valve!',
      'Correct: **AMVT** = congenital sail-like remnant tethered to the anterior mitral leaflet/subvalvular apparatus causing dynamic/fixed **LVOT obstruction**; **Parachute MV** = **all chordae inserting into a SINGLE papillary muscle** (classic component of **Shone complex**: supravalvular mitral ring, parachute MV, subaortic stenosis, and coarctation of the aorta)!',
      'Incorrect: **Shone complex** is the classic 4-level **LEFT-SIDED obstructive tetrad**: supravalvular mitral ring, parachute mitral valve, subaortic stenosis, and coarctation of the aorta!',
    ],
    correctAnswerExplanation:
      'Congenital mitral subvalvular anomalies (highlighted in authentic case `echo_case_pilot_015`) are classic board mimics:\n1. **Accessory Mitral Valve Tissue (AMVT)**: Embryologic endocardial cushion remnant presenting as a **smooth, mobile, parachute-/sail-like membrane** attached to the anterior mitral leaflet/chordae that balloons into the LVOT in systole -> can cause **LVOT obstruction**, aortic valve turbulence/AR, or cardioembolism. Differentiate from **HCM SAM** (no asymmetric septal hypertrophy), **subaortic membrane** (fixed fibromuscular shelf), and **vegetation** (no sepsis/valve destruction). **3D TOE** defines exact chordal attachments.\n2. **Parachute Mitral Valve**: All chordae insert into a **SINGLE papillary muscle** -> always screen for the full **Shone complex** (**supravalvular mitral ring + parachute MV + subaortic stenosis + coarctation of the aorta**)!',
    pathophysiology:
      'Incomplete separation of the mitral valve from the endocardial cushion leaves redundant leaflet-like tissue tethered into the LVOT; systolic ejection forces inflate it like a parachute, narrowing the outflow tract.',
    diagnosticReasoningPathway:
      'Identify sail-like mobile LVOT structure attached to anterior MV/chordae -> exclude infection/HCM/subaortic shelf -> quantify resting & exercise LVOT gradient + screen for associated congenital lesions (VSD, BAV, coarctation) -> 3D TOE if surgery contemplated.',
    clinicalManagementImplications:
      'Prevents unnecessary antibiotics for misdiagnosed endocarditis; guides serial surveillance vs surgical excision when peak LVOT gradient >=50 mmHg, symptoms develop, or cardioembolism occurs.',
    examinationPearl:
      '**AMVT** = congenital sail-like tissue tethered to anterior MV billowing into LVOT! **Parachute MV** = **all chordae to ONE solitary papillary muscle** -> always check for **Shone complex** (supravalvular mitral ring, parachute MV, subaortic stenosis, coarctation)!',
    commonExaminationTrap:
      'Misdiagnosing asymptomatic accessory mitral valve tissue in an afebrile young adult as a giant aortic/mitral vegetation or left ventricular tumour.',
    guidelineComparisonNotes:
      'ESC 2020 ACHD and AHA/ACC 2018 ACHD guidelines recommend systematic multilevel left-heart screening whenever any congenital mitral or subaortic anomaly is identified.',
    limitationsOfSingleViewOrData:
      '2D PLAX alone may miss exact chordal attachment points and associated congenital defects; multiplane TTE/3D TOE and suprasternal arch imaging are required.',
    guidelineIds: ['esc-2020-achd', 'aha-acc-2018-achd'],
  }),

  buildEchoExpansionQuestion({
    num: 66,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Primary Mitral Valve Prolapse — Barlow Disease vs Fibroelastic Deficiency (FED) & Mitral Annular Disjunction (MAD) Arrhythmic Risk',
    category: 'Valvular heart disease',
    subcategory: 'Mitral valve prolapse phenotyping',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '42-year-old female with palpitations, presyncope, biphasic T-wave inversions in inferior leads, and bileaflet mitral valve prolapse',
    medicalHistory: 'Frequent polymorphic PVCs and non-sustained VT on Holter monitor; referred for echo assessment of MVP phenotype.',
    clinicalExamination: 'BP 114/70 mmHg, HR 72 bpm, mid-systolic click and late systolic apical murmur.',
    investigations: [{ parameter: 'PLAX & TDI MVP Phenotyping', siValue: 'Thickened (>5 mm), redundant billowing bileaflet prolapse (>2 mm beyond annular plane in PLAX); Systolic separation of posterior mitral annulus from basal inferolateral LV myocardium = 9 mm (Mitral Annular Disjunction [MAD]); Lateral mitral annular TDI shows spiked late-systolic velocity of 19 cm/s ("Pickelhaube sign")' }],
    clinicalVignette:
      'A 42-year-old woman with palpitations and inferior T-wave inversions undergoes TTE, which reveals **thickened (>5 mm), redundant bileaflet mitral valve prolapse** measured in the **PLAX view**, a **9-mm systolic separation between the posterior mitral hinge point and basal LV myocardium (Mitral Annular Disjunction [MAD])**, and a **spiked late-systolic lateral mitral annular TDI velocity of 19 cm/s ("Pickelhaube sign")**. Which MVP phenotype is this, why MUST MVP be diagnosed in **PLAX (NOT A4C alone)**, and what does the **MAD + Pickelhaube sign** signify?',
    options: [
      'Fibroelastic deficiency (FED); diagnose MVP strictly in the A4C view; Pickelhaube sign confirms benign low arrhythmic risk',
      'Rheumatic mitral valve disease; MAD represents benign annular calcification',
      '**BARLOW DISEASE (myxomatous diffuse bileaflet prolapse) with ARRHYTHMIC MVP PHENOTYPE!** MVP MUST be diagnosed in **PLAX (or apical 3-chamber long-axis) as >=2 mm leaflet displacement past the annular plane in systole** — NEVER in A4C alone (the saddle-shaped mitral annulus sits lower in A4C, causing massive false-positive MVP diagnoses!). **Barlow disease** affects younger patients with diffuse thickened (>5 mm) redundant bileaflet tissue (versus **FED** in older patients with thin leaflets and isolated P2 flail chordal rupture!). **MAD (especially >=7–8.5 mm)** + **Pickelhaube sign (lateral TDI S′ >=16 cm/s)** signal curling traction on the papillary muscles/inferolateral wall and **elevated risk of malignant ventricular arrhythmias/SCD** (warranting Holter & LGE-CMR assessment)!',
      'Pickelhaube sign refers to a steep mitral E-wave deceleration time in tamponade',
      'Surgical repair of Barlow disease is simpler and requires less expertise than isolated P2 fibroelastic deficiency',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Thin leaflets + older patient + single-scallop (P2) flail = **FED**; diffuse thick redundant bileaflet prolapse in a younger adult = **Barlow disease**! And A4C produces rampant false-positive MVP!',
      'Incorrect: Rheumatic MV shows leaflet restriction/doming, NOT billowing prolapse or MAD.',
      'Correct: **PLAX >=2 mm displacement** (never A4C alone due to saddle annulus!), **Barlow** (younger, diffuse thick >5 mm bileaflet redundancy) vs **FED** (older, thin leaflets, focal P2 chordal rupture), and **MAD + Pickelhaube sign (TDI S′ >=16 cm/s)** identify **arrhythmic MVP** needing rhythm surveillance & CMR LGE screening!',
      'Incorrect: **Pickelhaube sign** (named after the spiked Prussian helmet!) is a sharp, spiked **late-systolic lateral mitral annular TDI S′ velocity >=16 cm/s** caused by systolic curling/tugging of the basal inferolateral wall!',
      'Incorrect: Isolated **P2 FED** is the most straightforward, highest-durability surgical mitral repair; **Barlow disease** with diffuse multisegment billowing and annular dilatation is technically much more complex!',
    ],
    correctAnswerExplanation:
      'Modern **Mitral Valve Prolapse (MVP)** echocardiography integrates anatomy, surgical reparability, and arrhythmic risk (**EHRA 2022 Arrhythmic MVP Consensus / ASE 2017 / ESC 2022 VA-SCD**):\n1. **Why PLAX Only**: The mitral annulus is **saddle-shaped** (high anterior/posterior peaks in PLAX; low medial/lateral nadirs in A4C). Therefore, MVP (**>=2 mm displacement into LA in systole**) MUST be diagnosed in **PLAX / A3C**, NEVER A4C alone!\n2. **Barlow vs Fibroelastic Deficiency (FED)**:\n   - **Barlow**: Younger adults, diffuse myxomatous thickening (**>=5 mm**), redundant multisegment bileaflet billowing, dilated annulus, complex surgical repair.\n   - **FED**: Older adults, thin/translucent leaflets, focal single-scallop (usually **P2**) chordal rupture/flail, straightforward high-durability repair.\n3. **Arrhythmic MVP Red Flags**: **Bileaflet MVP**, **inferior/lateral T-wave inversion**, **Mitral Annular Disjunction (MAD)** (systolic separation of posterior hinge from basal LV wall in PLAX), **Pickelhaube sign** (lateral mitral annular TDI spiked systolic velocity **>=16 cm/s**), and **papillary muscle / inferolateral fibrosis (LGE) on cardiac MRI**!',
    pathophysiology:
      'Systolic curling of a hypermobile disjunct posterior mitral annulus exerts repetitive mechanical traction on the posteromedial papillary muscle and basal inferolateral myocardium, triggering replacement fibrosis and Purkinje/papillary muscle ectopy.',
    diagnosticReasoningPathway:
      'Confirm MVP >=2 mm in PLAX -> classify Barlow vs FED -> measure MAD in end-systolic PLAX & lateral TDI S′ (Pickelhaube >=16 cm/s) -> if arrhythmic red flags present, order ambulatory ECG monitoring and LGE-CMR.',
    clinicalManagementImplications:
      'Identifies patients at risk for arrhythmic syncope or sudden cardiac death who require risk stratification, Holter surveillance, CMR LGE evaluation, and multidisciplinary EP input even when MR is only mild-to-moderate.',
    examinationPearl:
      '**MVP Echo Must-Knows**: Diagnose ONLY in **PLAX/A3C (>=2 mm)** — NEVER A4C (saddle annulus)! **Barlow** = thick (>5 mm) diffuse bileaflet; **FED** = thin focal P2 flail! **MAD + Pickelhaube sign (lateral TDI S′ >=16 cm/s)** = **Arrhythmic MVP** -> check **Holter & CMR LGE**!',
    commonExaminationTrap:
      'Diagnosing mitral valve prolapse in the apical 4-chamber view where normal leaflets naturally dip below the low medial-lateral horns of the saddle annulus.',
    guidelineComparisonNotes:
      'ESC 2022 VA-SCD, EHRA 2022 Arrhythmic MVP Consensus, and ASE 2017 Regurgitation Guidelines all emphasise PLAX diagnosis and arrhythmic risk phenotyping.',
    limitationsOfSingleViewOrData:
      'TTE cannot directly image myocardial replacement fibrosis; contrast-enhanced cardiac MRI (LGE) is required to detect papillary muscle and basal inferolateral scarring.',
    guidelineIds: ['ase-2017-native-regurgitation', 'esc-2022-va-scd', 'esc-eacts-2025-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 67,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Atrial Functional Mitral Regurgitation (aFMR) vs Ventricular Functional MR (vFMR) — Echo Differentiation & Management Strategy',
    category: 'Valvular heart disease',
    subcategory: 'Atrial vs ventricular functional MR',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '75-year-old female with 6-year persistent AF, HFpEF, preserved LVEF 62%, massive LA enlargement, and severe central MR',
    medicalHistory: 'Persistent AF, hypertension, HFpEF; no prior MI or CAD on angiography.',
    clinicalExamination: 'BP 132/78 mmHg, HR 78 bpm (AF), pansystolic apical murmur radiating to axilla, mild ankle oedema.',
    investigations: [{ parameter: 'Atrial FMR TTE', siValue: 'LVEF = 62%, Normal LV cavity size (LVEDD 46 mm, LVEDVi 54 mL/m²), Normal regional wall motion; Severely dilated LA (LAVI = 68 mL/m²), Severe mitral annular dilatation (AP diameter 41 mm); Flat/minimal leaflet tenting (tenting height 3 mm) with central non-coaptation jet (EROA 0.34 cm², RF 52%)' }],
    clinicalVignette:
      'A 75-year-old woman with long-standing persistent AF and HFpEF has **severe central MR (EROA 0.34 cm², RF 52%)** with **preserved LVEF (62%)**, **completely normal LV dimensions (LVEDD 46 mm) and wall motion**, **massive LA dilatation (LAVI 68 mL/m²)**, **dilated mitral annulus (41 mm)**, and **minimal leaflet tenting (height 3 mm)**. How is this entity classified under **ESC/EACTS 2025 VHD Guidelines**, how does its echo geometry differ from **ventricular secondary MR (vFMR)**, and what is the **first-line disease-modifying treatment strategy**?',
    options: [
      'Primary degenerative MR because LVEF is >60%',
      'Ventricular secondary MR (vFMR) requiring immediate CRT implantation',
      'Ischaemic papillary muscle rupture requiring emergency surgical replacement',
      '**ATRIAL FUNCTIONAL MITRAL REGURGITATION (aFMR)!** Unlike **vFMR** (dilated/remodelled LV, reduced LVEF, apical papillary muscle displacement, and **deep symmetric/asymmetric leaflet tenting [tenting height >10 mm]**), **aFMR** features a **NORMAL-SIZED LV with PRESERVED LVEF (>50%)**, **marked LA & annular dilatation**, and **FLAT/MINIMAL leaflet tenting (<5 mm)** (often with "atriogenic hamstringing" of the posterior leaflet)! First-line therapy targets **HFpEF GDMT (SGLT2i, diuretics) + aggressive AF RHYTHM CONTROL (catheter ablation/cardioversion)** to achieve LA reverse remodelling, reserving **surgical annuloplasty/AF ablation or M-TEER** for refractory severe symptomatic aFMR!',
      'Atrial functional MR never improves with restoration of sinus rhythm',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Normal intrinsic leaflet structure (no prolapse, flail, calcification, or rheumatic disease) means this is **SECONDARY (functional) MR** — specifically **atrial FMR**, NOT primary MR!',
      'Incorrect: CRT is indicated for HFrEF with LVEF <=35% and wide QRS/LBBB — NEVER for preserved-EF aFMR!',
      'Incorrect: Papillary muscle rupture causes acute flail leaflet and cardiogenic shock post-MI.',
      'Correct: **aFMR** = **normal LV size + preserved LVEF + huge LA/annulus + flat/minimal tenting** (vs vFMR = dilated LV + reduced EF + deep apical tenting)! **Rhythm control (AF ablation) + HFpEF GDMT** can drive dramatic LA reverse remodelling and reduce aFMR severity before structural intervention!',
      'Incorrect: Restoring durable sinus rhythm (especially via catheter ablation) shrinks LA volume and annular area and significantly reduces aFMR in a large proportion of patients!',
    ],
    correctAnswerExplanation:
      '**Atrial Functional Mitral Regurgitation (aFMR)** is now formally distinguished from **Ventricular Functional MR (vFMR)** in **ESC/EACTS 2025 VHD Guidelines**:\n- **vFMR**: Dilated/dysfunctional LV (HFrEF or ischaemic scar) -> papillary muscle tethering -> **DEEP apical leaflet tenting** (coaptation depth >10 mm, tenting area >2.5 cm²) -> treated with **HFrEF GDMT + CRT (if indicated) + COAPT-criteria M-TEER**.\n- **aFMR**: **Normal LV size & preserved LVEF (>=50%)** + **massive LA dilatation (AF / HFpEF)** -> mitral annular dilatation & **posterior leaflet hamstringing** with **FLAT/MINIMAL leaflet tenting** -> treated FIRST with **HFpEF GDMT + aggressive AF RHYTHM CONTROL (catheter ablation)**, followed by **surgical annuloplasty + surgical AF ablation** (or **M-TEER** in high surgical risk) if severe symptomatic aFMR persists!',
    pathophysiology:
      'Chronic AF and elevated LA pressure in HFpEF enlarge the LA and flatten/expand the posterior mitral annulus beyond the leaflet coaptation reserve, tethering the posterior leaflet along the enlarging LA floor ("atriogenic hamstringing").',
    diagnosticReasoningPathway:
      'Normal structurally intact leaflets + normal LV size/EF + giant LA + dilated annulus + shallow tenting = aFMR -> optimise HFpEF GDMT & AF rhythm control -> reassess MR severity -> Heart Team evaluation if refractory.',
    clinicalManagementImplications:
      'Prevents misclassification as primary MR or vFMR and prioritises sinus rhythm restoration (catheter ablation) + SGLT2i/diuretics as true causal therapy.',
    examinationPearl:
      '**aFMR vs vFMR**: **aFMR** = **Normal LV + Preserved EF + Giant LA + FLAT tenting** (AF/HFpEF -> **rhythm control / ablation + GDMT** first!); **vFMR** = **Dilated LV + Low EF + DEEP tenting** (HFrEF GDMT + CRT + COAPT M-TEER)!',
    commonExaminationTrap:
      'Calling severe MR with LVEF 62% "primary MR" without verifying whether the leaflets are structurally normal and failing to recognise LA/annular dilatation from AF as the driver.',
    guidelineComparisonNotes:
      'ESC/EACTS 2025 VHD Guidelines formally introduced dedicated diagnostic criteria and management pathways separating atrial FMR from ventricular FMR.',
    limitationsOfSingleViewOrData:
      'In AF, beat-to-beat cycle length variation alters MR jet area and PISA; average >=5 consecutive beats (or index-beat method) for accurate quantification.',
    guidelineIds: ['esc-eacts-2025-vhd', 'ase-2017-native-regurgitation', 'esc-2024-af'],
  }),

  buildEchoExpansionQuestion({
    num: 68,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Exercise Stress Echocardiography in Valvular Heart Disease — High-Risk Thresholds in Asymptomatic Mitral Stenosis & Mitral Regurgitation',
    category: 'Valvular heart disease',
    subcategory: 'Exercise stress echo in VHD',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '46-year-old female with moderate-to-severe rheumatic mitral stenosis (MVA 1.4 cm²) claiming to feel "fine" but restricting daily activity',
    medicalHistory: 'Rheumatic MS with resting MVA 1.4 cm², resting mean gradient 7 mmHg, resting sPAP 34 mmHg, favourable valve morphology.',
    clinicalExamination: 'BP 116/72 mmHg, HR 68 bpm, loud S1, opening snap, soft diastolic rumble.',
    investigations: [{ parameter: 'Semi-Supine Bicycle Stress Echo', siValue: 'At 75 Watts (HR 128 bpm): Dyspnoea reproduced; Mean transmitral gradient surges from 7 -> 18 mmHg; Estimated sPAP rises from 34 -> 66 mmHg' }],
    clinicalVignette:
      'A 46-year-old woman with rheumatic mitral stenosis (resting MVA 1.4 cm², mean gradient 7 mmHg, sPAP 34 mmHg) denies resting symptoms. On semi-supine bicycle **exercise stress echocardiography**, at 75 Watts her **mean transmitral gradient surges to 18 mmHg** and **sPAP jumps to 66 mmHg** accompanied by exertional dyspnoea. Per **ASE 2020 Stress Echo & ESC/EACTS 2025 VHD Guidelines**, what are the **haemodynamic thresholds during exercise stress echo** that unmask clinically significant **mitral stenosis** (and **asymptomatic primary MR**)?',
    options: [
      'Exercise mean transmitral gradient >15 mmHg (or >18 mmHg on dobutamine) and/or exercise sPAP >60 mmHg confirm haemodynamically significant MS unmasking an indication for PMBC (and in primary MR, exercise sPAP >60 mmHg, worsening MR >=1 grade, or absence of LV contractile reserve [ΔLVEF <4–5% / ΔGLS <2%] predicts rapid decompensation)!',
      'Exercise stress echo is strictly contraindicated in all patients with mitral stenosis',
      'A rise in sPAP to 66 mmHg during exercise is completely physiological in middle-aged women with mitral stenosis',
      'Dobutamine stress echo is preferred over physiological bicycle exercise in all ambulatory patients with mitral stenosis',
      'Exercise mean transmitral gradient must exceed 35 mmHg to be considered abnormal',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: Per **ASE 2020 & ESC/EACTS 2025**, **exercise mean transmitral gradient >15 mmHg** (or **>18 mmHg on dobutamine**) and/or **exercise sPAP >60 mmHg** unmasks haemodynamically significant MS (and **sPAP >60 mmHg** or absent contractile reserve in primary MR identifies high risk)!',
      'Incorrect: Exercise stress echo is **Class I/IIa recommended** when there is a **DISCREPANCY between symptoms and resting MS severity** (only *symptomatic severe* AS is a contraindication to exercise testing)!',
      'Incorrect: Exercise sPAP >60 mmHg in rheumatic MS reflects severe upstream pulmonary venous hypertension driven by flow-dependent transmitral obstruction!',
      'Incorrect: **Physiological exercise (semi-supine bicycle)** is ALWAYS preferred over dobutamine in ambulatory MS/MR patients because it evaluates true symptom capacity, BP response, and physiological preload/HR surges!',
      'Incorrect: The validated high-risk threshold is **exercise mean transmitral gradient >15 mmHg** (not 35 mmHg!).',
    ],
    correctAnswerExplanation:
      '**Semi-Supine Bicycle Exercise Stress Echocardiography** is uniquely valuable in **valvular heart disease** when resting findings and reported symptoms appear discordant (**ASE 2020 Stress Echo / ESC 2025 VHD**):\n- **Rheumatic Mitral Stenosis** (resting MVA >1.5 cm² with symptoms, or MVA <=1.5 cm² claiming no symptoms): **Exercise mean gradient >15 mmHg** (or **>18 mmHg on dobutamine**) and/or **exercise sPAP >60 mmHg** confirms haemodynamically significant obstruction warranting **PMBC** if anatomy is suitable!\n- **Asymptomatic Severe Primary MR**: **Exercise sPAP >60 mmHg**, dynamic worsening of MR, and **lack of LV contractile reserve** (`ΔLVEF <4–5%` or `ΔGLS <2%`) predict adverse outcomes and earlier surgical benefit.\n- **Secondary MR**: Dynamic rise in **EROA >=0.13 cm²** and **sPAP >60 mmHg** explains exertional flash pulmonary oedema!\n- **Reminder**: Exercise testing is **CONTRAINDICATED** in **SYMPTOMATIC severe AS** (but safe & helpful in truly *asymptomatic* severe AS to unmask latent symptoms or abnormal BP response!).',
    pathophysiology:
      'Tachycardia during exercise shortens diastolic filling time disproportionately; because transmitral gradient scales with the square of flow rate across a fixed stenotic orifice, even modest heart-rate elevation spikes LA and pulmonary artery pressures.',
    diagnosticReasoningPathway:
      'Discordance between resting VHD severity and symptoms -> perform semi-supine bicycle stress echo measuring transmitral gradient, MR EROA, sPAP, LVEF/GLS reserve, and symptoms at every stage.',
    clinicalManagementImplications:
      'Unmasks patients who subconsciously self-limit lifestyle activity and directs timely PMBC or mitral valve repair before irreversible pulmonary vascular disease or LV dysfunction develops.',
    examinationPearl:
      '**Exercise Stress Echo VHD Cut-Offs**: Rheumatic MS = **Mean gradient >15 mmHg** (dobutamine **>18 mmHg**) or **sPAP >60 mmHg**! Primary/Secondary MR = **sPAP >60 mmHg** or **ΔEROA >=0.13 cm²**!',
    commonExaminationTrap:
      'Using vasodilator stress (adenosine/regadenoson) instead of exercise stress echo to evaluate mitral stenosis or dynamic mitral regurgitation — vasodilators do NOT provoke physiological tachycardia/preload increases!',
    guidelineComparisonNotes:
      'ASE 2020 Stress Echo Guidelines, ACC/AHA 2020 VHD, and ESC/EACTS 2025 VHD align on >15 mmHg exercise transmitral gradient and >60 mmHg exercise sPAP.',
    limitationsOfSingleViewOrData:
      'Accurate TR Doppler alignment during peak exercise is technically demanding; semi-supine bicycle ergometry allows continuous imaging at peak effort rather than post-treadmill recovery.',
    guidelineIds: ['ase-2020-stress-echo', 'esc-eacts-2025-vhd', 'acc-aha-2020-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 69,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Wilkins Score & Contraindications for Percutaneous Mitral Balloon Commissurotomy (PMBC) in Rheumatic Mitral Stenosis',
    category: 'Valvular heart disease',
    subcategory: 'Wilkins score and PMBC selection',
    difficulty: 'Foundation',
    questionType: 'Management and clinical decision-making',
    guidelineFramework: 'ESC',
    patientDemographics: '39-year-old female with symptomatic severe rheumatic mitral stenosis (MVA 0.95 cm²) being assessed for PMBC vs surgical MVR',
    medicalHistory: 'NYHA III dyspnoea, sinus rhythm; TTE and pre-procedural TOE performed.',
    clinicalExamination: 'BP 114/70 mmHg, HR 76 bpm, loud S1, crisp opening snap, long diastolic rumble; no systolic murmur.',
    investigations: [{ parameter: 'TTE/TOE Wilkins Assessment', siValue: 'Wilkins Score = 7/16 (Mobility 2, Thickening 2, Calcification 1, Subvalvular thickening 2); Mild (1+) MR; No bicommissural calcium; TOE confirms LA appendage free of thrombus' }],
    clinicalVignette:
      'A 39-year-old woman with symptomatic severe rheumatic mitral stenosis (MVA 0.95 cm²) has a **Wilkins Score of 7/16** (Mobility 2, Thickening 2, Calcification 1, Subvalvular thickening 2), mild (1+) MR, no commissural calcification, and a **TOE confirming absence of LA/LAA thrombus**. What are the **4 components and optimal cut-off of the Wilkins Score**, and which findings constitute **ABSOLUTE CONTRAINDICATIONS to PMBC**?',
    options: [
      'Wilkins score grades LV EF, LA volume, TR velocity, and aortic stenosis; a score >=12 is ideal for PMBC',
      'Pre-procedural TOE is unnecessary if the patient is in sinus rhythm',
      '**The Wilkins Score (max 16: 1–4 points each) grades 4 mitral morphologic features: Leaflet MOBILITY, Leaflet THICKENING, Leaflet CALCIFICATION, and SUBVALVULAR THICKENING — a score <=8/16 predicts optimal PMBC success!** **Absolute contraindications to PMBC** include: **(1) Left atrial / LAA thrombus (MANDATORY pre-PMBC TOE even in sinus rhythm!), (2) >Mild (moderate-to-severe) MR, (3) Severe/bicommissural calcification, (4) Absence of commissural fusion, and (5) Severe concomitant aortic/tricuspid/CAD requiring cardiac surgery**!',
      'Moderate-to-severe (3+) mitral regurgitation is an ideal indication for PMBC because balloon dilatation improves MR',
      'Patients with Wilkins score 7/16 should undergo mechanical MVR first-line rather than PMBC',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Wilkins grades 4 anatomic valve features (**Mobility, Thickening, Calcification, Subvalvular thickening**), and a **LOW score (<=8/16)** — NOT >=12 — predicts optimal balloon splitting!',
      'Incorrect: Severe rheumatic MS causes profound LA stasis even in sinus rhythm -> **TOE is MANDATORY before EVERY PMBC** to exclude LAA thrombus!',
      'Correct: **Wilkins <=8/16** (**Mobility, Thickening, Calcification, Subvalvular thickening**, 1–4 each) + **no LAA clot on mandatory TOE** + **<=mild MR** + **no heavy commissural calcification** makes **PMBC Class I first-line therapy**!',
      'Incorrect: **More than mild (>1+ / moderate-to-severe) MR** is an **ABSOLUTE CONTRAINDICATION to PMBC** because balloon commissural splitting frequently worsens MR into catastrophic acute severe MR!',
      'Incorrect: In a young woman with favourable anatomy (Wilkins 7/16), **PMBC** is **Class I first-line** — avoiding sternotomy, lifelong prosthetic complications, and pregnancy anticoagulation hazards!',
    ],
    correctAnswerExplanation:
      'For **symptomatic severe rheumatic mitral stenosis (MVA <=1.5 cm²)**, **Percutaneous Mitral Balloon Commissurotomy (PMBC)** is **Class I first-line therapy** when valve anatomy is favourable (**ESC/EACTS 2025 & ACC/AHA 2020**):\n- **Wilkins Score (4–16 points; <=8 = Favourable)**:\n  1. **Leaflet Mobility** (1–4)\n  2. **Leaflet Thickening** (1–4)\n  3. **Leaflet Calcification** (1–4)\n  4. **Subvalvular Thickening/Fusion** (1–4)\n- **Also check Commissural Calcification (Cormier/Padial)**: Asymmetric/heavy commissural calcium predicts leaflet tear & severe post-PMBC MR even if total Wilkins is <=8!\n- **Absolute Contraindications to PMBC**: **LA/LAA thrombus (TOE mandatory before procedure!)**, **>mild (>1+) MR**, **severe/bicommissural calcium**, **absence of commissural fusion (MAC-MS)**, or **concomitant severe valve/coronary disease needing surgery**.',
    pathophysiology:
      'Pliable fused rheumatic commissures separate cleanly along their anatomical planes under Inoue balloon inflation, restoring orifice area without tearing leaflets; heavily calcified commissures resist splitting and deflect force into fragile leaflet bodies, causing severe acute MR.',
    diagnosticReasoningPathway:
      'Confirm severe rheumatic MS (planimetry MVA <=1.5 cm²) -> score 4 Wilkins criteria (<=8) + inspect commissural calcium -> confirm <=mild MR -> perform pre-PMBC TOE to rule out LAA thrombus -> proceed to PMBC.',
    clinicalManagementImplications:
      'Offers durable haemodynamic relief without sternotomy or anticoagulation — particularly critical in women of childbearing age.',
    examinationPearl:
      '**Wilkins Score (<=8/16 favourable)**: **M-T-C-S** (**Mobility, Thickening, Calcification, Subvalvular**)! **PMBC Absolute NOs**: **LAA thrombus (ALWAYS do TOE!)**, **>Mild MR**, **Bicommissural calcium**, **No commissural fusion**!',
    commonExaminationTrap:
      'Proceeding to PMBC without a pre-procedural TOE because the patient is in sinus rhythm — LAA thrombi occur frequently in rheumatic MS even in sinus rhythm and cause catastrophic procedural stroke!',
    guidelineComparisonNotes:
      'ESC/EACTS 2025 VHD and ACC/AHA 2020 VHD uniformly endorse Wilkins <=8, mandatory pre-PMBC TOE, and contraindication with >mild MR or LA thrombus.',
    limitationsOfSingleViewOrData:
      'Wilkins score does not specifically score commissural calcification or symmetry; always supplement Wilkins with 3D TOE commissural inspection.',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 70,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Bioprosthetic Structural Valve Deterioration (SVD) vs Non-Structural Dysfunction (PPM) vs Leaflet Thrombosis (HALT) — Multimodality Echo & CT Differentiation',
    category: 'Valvular heart disease',
    subcategory: 'Bioprosthetic dysfunction differentiation',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '74-year-old male 9 months post-TAVI presenting with new exertional dyspnoea and a jump in mean aortic gradient from 9 -> 28 mmHg',
    medicalHistory: 'Transfemoral TAVI 9 months ago on aspirin monotherapy; post-implant discharge TTE showed mean gradient 9 mmHg, EOA 1.85 cm², normal leaflets.',
    clinicalExamination: 'BP 126/74 mmHg, HR 72 bpm, new grade 3/6 systolic ejection murmur at upper right sternal edge.',
    investigations: [{ parameter: 'Serial TTE & 4D Cardiac CT', siValue: 'Mean aortic gradient rose from 9 -> 28 mmHg (Δ +19 mmHg) in 9 months; DVI dropped from 0.48 -> 0.24; AT prolonged from 72 -> 114 ms; 4D gated cardiac CT reveals Hypo-Attenuated Leaflet Thickening (HALT) with Reduced Leaflet Motion (RLM) on 2 cusps, NO leaflet calcification' }],
    clinicalVignette:
      'Nine months after TAVI (discharge mean gradient 9 mmHg, DVI 0.48), a 74-year-old man develops dyspnoea and his **mean aortic gradient jumps to 28 mmHg (Δ +19 mmHg)** with **DVI dropping to 0.24** and **AT prolonging to 114 ms**. Gated 4D cardiac CT reveals **Hypo-Attenuated Leaflet Thickening (HALT)** and **Reduced Leaflet Motion (RLM)** without calcification. What is the diagnosis, how does it differ from **Patient-Prosthesis Mismatch (PPM)** and **calcific SVD**, and what is the **first-line treatment**?',
    options: [
      'Patient-Prosthesis Mismatch (PPM) — no treatment is required',
      'End-stage calcific Structural Valve Deterioration — proceed immediately to urgent surgical explantation',
      'Normal expected TAVI pressure recovery — reassure and repeat echo in 5 years',
      'Infective endocarditis — start 6 weeks of intravenous vancomycin and gentamicin',
      '**CLINICAL BIOPROSTHETIC VALVE THROMBOSIS (HALT + RLM with >=10 mmHg gradient rise and symptoms)!** Unlike **PPM** (present immediately from day 1 post-implant with normal leaflet motion and STABLE serial gradients!) and **calcific SVD** (typically develops years later [5–10+ yrs] with heavily calcified/torn cusps), **subacute onset (<1–2 yrs) with acute gradient jump (>=10–20 mmHg), falling DVI, prolonged AT (>100 ms), and non-calcified HALT/RLM on 4D CT** identifies **leaflet thrombosis** — for which **FIRST-LINE therapy is ORAL ANTICOAGULATION (VKA or DOAC per Heart Team/ESC 2025)** with serial TTE/CT reassessment (usually resolving both HALT and the gradient without redo intervention)!',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: **PPM** is present on the **initial post-implant baseline TTE** and remains **STABLE** over time with normal leaflet excursion — a jump from 9 -> 28 mmHg in 9 months is NEVER PPM!',
      'Incorrect: True calcific SVD rarely causes abrupt gradient jumps within 9 months without leaflet calcification; surgery/valve-in-valve before trying anticoagulation for reversible thrombosis is inappropriate!',
      'Incorrect: A 19 mmHg serial gradient jump with DVI plummeting from 0.48 -> 0.24 and AT 114 ms proves **acquired prosthetic obstruction**, NOT pressure recovery!',
      'Incorrect: Afebrile presentation with smooth HALT/RLM on CT and no vegetations/bacteraemia points to **non-infectious leaflet thrombosis** (though IE should always be excluded clinically if febrile!).',
      'Correct: Rapid serial rise in gradient (**>=10 mmHg** from baseline), drop in **DVI (<0.25)**, prolonged **AT (>100 ms)**, and **HALT + RLM on 4D CT** = **Clinical Bioprosthetic Leaflet Thrombosis** -> **ORAL ANTICOAGULATION** first-line (reversible in >80% of cases)!',
    ],
    correctAnswerExplanation:
      'Distinguishing the **3 main causes of elevated bioprosthetic aortic gradients** is a cornerstone of **ASE 2024 & ESC/EACTS 2025**:\n1. **Patient-Prosthesis Mismatch (PPM)**: Present **from day 1** on post-implant baseline echo, **normal leaflet mobility**, normal AT (<100 ms), and **STABLE serial gradients** (`EOAi <=0.85 cm²/m²` moderate, `<=0.65 cm²/m²` severe; lower thresholds if BMI >=30 kg/m²!).\n2. **Bioprosthetic Valve Thrombosis (HALT + RLM)**: Often develops within **first 3–24 months**, acute/subacute **gradient rise (>=10 mmHg from baseline)**, falling **DVI (<0.25)**, prolonged **AT (>100 ms)**, non-calcified thickened immobile leaflets on **4D CT (HALT + RLM)** -> **FIRST-LINE = Oral Anticoagulation (VKA/DOAC)** -> re-image in 1–3 months!\n3. **Structural Valve Deterioration (SVD)**: Usually late (>5–10 years), leaflet **calcification, fibrosis, or tear** -> irreversible with anticoagulation -> requires **Valve-in-Valve TAVI or surgical redo AVR**.',
    pathophysiology:
      'Stagnant flow in neo-sinuses behind bioprosthetic cusps promotes fibrin/platelet thrombus deposition (HALT), restricting leaflet opening (RLM) and causing acute haemodynamic obstruction reversible with anticoagulation.',
    diagnosticReasoningPathway:
      'Compare current TTE to post-implant baseline -> new Δmean gradient >=10 mmHg + DVI drop + AT >100 ms -> order 4D gated cardiac CT (or TOE) -> confirm HALT/RLM -> initiate oral anticoagulation and re-verify gradient resolution.',
    clinicalManagementImplications:
      'Oral anticoagulation resolves >80% of clinical bioprosthetic thromboses, averting unnecessary high-risk redo valve surgery or premature valve-in-valve TAVI.',
    examinationPearl:
      '**Elevated Bioprosthetic Gradient (ASE 2024)**: Stable from Day 1 = **PPM**; Sudden jump (<2 yrs) + **HALT/RLM on 4D CT** = **Leaflet Thrombosis** (treat with **Anticoagulation**!); Late (>5–10 yrs) + **Calcification/Tear** = **SVD** (ViV/Redo)!',
    commonExaminationTrap:
      'Sending a patient with acute 9-month post-TAVI gradient jump directly for valve-in-valve TAVI without ordering 4D CT to detect reversible leaflet thrombosis (HALT)!',
    guidelineComparisonNotes:
      'ASE 2024 Prosthetic Valve Guidelines, VARC-3, and ESC/EACTS 2025 VHD uniformly recommend 4D CT for suspected HALT/RLM and oral anticoagulation for clinical valve thrombosis.',
    limitationsOfSingleViewOrData:
      'Standard 2D TTE frequently cannot visualise thin cusp thrombus directly due to metallic stent shadowing; 4D gated cardiac CT has far higher sensitivity for HALT.',
    guidelineIds: ['ase-2024-prosthetic-valves', 'esc-eacts-2025-vhd', 'eacvi-scct-2020-structural-ct'],
  }),
];
