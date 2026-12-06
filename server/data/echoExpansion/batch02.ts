import type { CardiologyEchoQuestionRecord } from '../../../src/types/echoQuestions.ts';
import { buildEchoExpansionQuestion } from './echoExpansionHelpers.ts';

/**
 * Phase 7C Echocardiography Masterclass Expansion — Batch 02 (14 questions: ECHO-EXP-015 to ECHO-EXP-028)
 * Categories: Standard views and anatomy (4 -> 18/18 = 20/20!) & LV systolic function and wall motion (10/15)
 */
export const ECHO_EXPANSION_BATCH_02: CardiologyEchoQuestionRecord[] = [
  buildEchoExpansionQuestion({
    num: 15,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'Modified Parasternal Right Ventricular Inflow (RVIT) & Outflow (RVOT) Views — Detecting Carcinoid Tricuspid & Pulmonary Valve Disease',
    category: 'Valvular heart disease',
    subcategory: 'Modified RV inflow and outflow views',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '62-year-old female with metastatic midgut neuroendocrine tumour and flushing/diarrhoea',
    medicalHistory: 'Elevated urinary 5-HIAA, facial flushing, pedal oedema; referred for carcinoid heart disease screening.',
    clinicalExamination: 'Elevated JVP with giant v-wave, holosystolic LLSB murmur louder on inspiration + systolic ejection murmur at LUSB.',
    investigations: [{ parameter: 'Modified RVIT & RVOT views', siValue: 'Thickened, shortened, immobile retracted tricuspid & pulmonary leaflets fixed in semi-open position ("dagger" TR + PS/PR)' }],
    clinicalVignette:
      'To interrogate **BOTH the tricuspid valve and pulmonary valve** thoroughly in a patient with **carcinoid heart disease** (where standard A4C often misses the anterior/posterior tricuspid leaflets and never shows the pulmonary valve!), which two modified parasternal TTE views are mandatory, and what is the pathognomonic valvular appearance of **carcinoid (Hedinger) heart disease**?',
    options: [
      'Suprasternal notch and apical 2-chamber views; hypermobile flail mitral leaflets',
      '**Modified Parasternal Right Ventricular Inflow View (RVIT — tilt PLAX medially/inferiorly to image RA, RV, and anterior + posterior/septal TV leaflets)** AND **Parasternal Short-Axis / Modified RV Outflow View (RVOT — tilt PLAX superiorly/laterally to image the pulmonary valve!)** — revealing **diffusely thickened, white plaque-coated, rigid, shortened, RETRACTED right-sided leaflets fixed in a semi-open position** causing **severe "dagger-shaped" TR + combined pulmonary stenosis/regurgitation** (left-sided valves are normally SPARED because pulmonary monoamine oxidase inactivates serotonin unless a **PFO** or **bronchial carcinoid** exists!)!',
      'Isolated subcostal IVC view; calcific bicuspid aortic stenosis',
      'Apical 3-chamber view; isolated mobile chordal mitral vegetations',
      'Standard A4C alone fully visualises all three pulmonary valve cusps in 100% of adults',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: SSN images the aortic arch and A2C images LA/LV — neither visualises the tricuspid or pulmonary valves.',
      'Correct: Modified RVIT (medial/inferior tilt from PLAX) + PSAX/RVOT (superior/lateral tilt) are essential to capture the classic thickened, immobile, retracted semi-open TV & PV leaflets of carcinoid heart disease (left heart spared unless PFO/bronchial carcinoid)!',
      'Incorrect: Calcific BAV is unrelated to serotonin-mediated right-sided fibrous plaques.',
      'Incorrect: Carcinoid causes rigid retracted right-sided valves, not mobile left-sided endocarditis vegetations.',
      'Incorrect: Standard A4C NEVER displays the pulmonary valve and only cuts 2 of the 3 tricuspid leaflets!',
    ],
    correctAnswerExplanation:
      'Remembering how to tilt from **PLAX** to image the two right-sided valves is an everyday echo-lab and board essential:\n• **Tilt Medially/Inferiorly -> RV Inflow View (RVIT)**: Displays RA, RV, coronary sinus, and the **anterior + posterior (or septal) tricuspid leaflets** (best angle for eccentric TR CW Doppler!).\n• **Tilt Superiorly/Laterally -> RV Outflow View (RVOT / Basal PSAX)**: Displays the **pulmonary valve, main PA, and bifurcation**!\nIn **Carcinoid Heart Disease** (serotonin -> 5-HT2B receptor myofibroblast proliferation), **BOTH the tricuspid (~95%) and pulmonary (~80%) valves** develop white fibrous plaques making leaflets **thickened, rigid, retracted, and fixed semi-open** (severe free TR with triangular **"dagger-shaped" CW envelope** + PS/PR)! Always perform an **agitated saline bubble study** to exclude a **PFO** (which allows serotonin to bypass lung inactivation and damage the mitral/aortic valves too!).',
    pathophysiology:
      'Hepatic metastases bypass first-pass liver metabolism, bathing right-sided endocardium in serotonin (5-HT2B activation) while pulmonary endothelial monoamine oxidase normally protects left-sided valves.',
    diagnosticReasoningPathway:
      'Acquire RVIT + PSAX/RVOT + A4C -> confirm rigid retracted TV & PV -> quantify TR (dagger CW) & PS/PR -> perform bubble study for PFO -> evaluate early TV + PV surgical replacement before severe RV failure.',
    clinicalManagementImplications:
      'Early dual **bioprosthetic** (often preferred over mechanical due to high right-sided thrombosis risk & liver biopsy bleeding needs) TV + PV replacement improves survival in symptomatic severe carcinoid heart disease.',
    examinationPearl:
      '**Carcinoid Heart Disease**: **RVIT + RVOT views** show **thickened, retracted, FIXED semi-open TV & PV** + **dagger-shaped TR**! Left valves spared by **pulmonary MAO** (if left valves affected -> hunt for **PFO** or **bronchial carcinoid**)!',
    commonExaminationTrap:
      'Assessing only the tricuspid valve in A4C and missing concomitant severe carcinoid pulmonary stenosis/regurgitation by skipping the RVOT/PSAX pulmonary valve view.',
    guidelineComparisonNotes:
      'ASE 2017 Native Regurgitation and 2025 ESC/EACTS VHD Guidelines mandate multi-window RVIT + RVOT/PSAX assessment for all right-sided valve diseases.',
    limitationsOfSingleViewOrData:
      'No single 2D TTE view shows all 3 tricuspid leaflets simultaneously — 3D TTE/TOE is required to display anterior, posterior, and septal TV leaflets en face.',
    guidelineIds: ['ase-2017-native-regurgitation', 'esc-eacts-2025-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 16,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'Left Ventricular Mass & Relative Wall Thickness (RWT) — Distinguishing Normal, Concentric Remodelling, Concentric Hypertrophy & Eccentric Hypertrophy',
    category: 'Hypertension',
    subcategory: 'LV geometry classification',
    difficulty: 'Foundation',
    questionType: 'Diagnostic interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '64-year-old hypertensive male undergoing TTE chamber quantification',
    medicalHistory: 'Longstanding hypertension (BP 158/94 mmHg); evaluated for LVH and cardiac geometry.',
    clinicalExamination: 'Sustained apical impulse, S4 gallop.',
    investigations: [{ parameter: 'PLAX 2D linear measurements', siValue: 'IVSd 13 mm, LVIDd 46 mm, PWTd 12 mm; calculated LVMI 128 g/m² (>115 g/m² in men), RWT = (2 × 12) / 46 = 0.52 (>0.42)' }],
    clinicalVignette:
      'In a 64-year-old hypertensive man, 2D PLAX end-diastolic measurements show **LV mass index (LVMI) = 128 g/m²** (male cutoff >115 g/m²; female >95 g/m²) and **Relative Wall Thickness (RWT = 2 × PWTd / LVIDd) = 0.52** (cutoff >0.42). Into which **ASE/EACVI LV geometric pattern** is he classified, and which pattern carries the **WORST cardiovascular prognosis**?',
    options: [
      'Normal LV geometry (normal LVMI and RWT <=0.42)',
      'Concentric remodelling (normal LVMI and RWT >0.42)',
      'Eccentric LV hypertrophy (elevated LVMI and RWT <=0.42)',
      '**Concentric LV Hypertrophy (elevated LVMI >115 g/m² in men [>95 g/m² in women] AND RWT >0.42)** — classically caused by chronic pressure overload (hypertension, aortic stenosis) and carrying the **HIGHEST risk of heart failure, arrhythmias, and cardiovascular mortality** among all four LV geometric patterns!',
      'Isolated right ventricular hypertrophy',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Normal geometry requires BOTH normal LVMI (<=115 M / <=95 F) AND RWT <=0.42.',
      'Incorrect: Concentric remodelling has NORMAL LVMI with RWT >0.42; here LVMI is elevated at 128 g/m²!',
      'Incorrect: Eccentric LVH has elevated LVMI with RWT <=0.42 (classic for chronic volume overload: AR, MR, DCM, or endurance athletes!).',
      'Correct: Elevated LVMI (>115 M / >95 F) + RWT >0.42 = **Concentric LV Hypertrophy** (classic pressure overload — worst CV prognosis of all 4 patterns!).',
      'Incorrect: LVMI and RWT exclusively classify left ventricular geometry.',
    ],
    correctAnswerExplanation:
      'Memorise the **2×2 ASE/EACVI 2015 LV Geometry Grid** (using 2D linear Devereux cube formula LVMI [>115 g/m² men; >95 g/m² women] and **RWT = 2 × PWTd / LVIDd** [cutoff **>0.42**]):\n1. **Normal Geometry**: Normal LVMI + RWT <=0.42\n2. **Concentric Remodelling**: Normal LVMI + **RWT >0.42** (early HTN/AS!)\n3. **Eccentric Hypertrophy**: **High LVMI** + RWT <=0.42 (volume overload: **AR, MR, DCM**, endurance athletes)\n4. **Concentric Hypertrophy**: **High LVMI** + **RWT >0.42** (pressure overload: **HTN, AS** -> **HIGHEST mortality & HF risk**!).\n*Measurement caveat*: Always measure IVSd, LVIDd, and PWTd perpendicular to the LV long axis at the **mitral leaflet tips** in **2D PLAX** (avoid oblique M-mode or basal septal sigmoid bulges, which wildly cube-error the mass!).',
    pathophysiology:
      'Chronic systolic pressure overload adds sarcomeres in parallel, thickening the LV wall relative to cavity radius (RWT >0.42) to normalise Laplace wall stress (σ = P·r / 2h) at the cost of increased stiffness and fibrosis.',
    diagnosticReasoningPathway:
      'Verify 2D PLAX perpendicular linear measures -> compute RWT = 2×PWTd/LVIDd (>0.42?) -> compare sex-specific LVMI (>115 M / >95 F) -> classify into 1 of 4 geometric quadrants.',
    clinicalManagementImplications:
      'Concentric LVH confirms hypertension-mediated organ damage, favouring RAS blockade + CCB/diuretic targeting SBP 120–129 mmHg (and excluding AS/HCM/amyloidosis!).',
    examinationPearl:
      'ASE 2015 LV Geometry: **RWT = 2×PWTd / LVIDd (>0.42 = Concentric)**; **LVMI >115 (M) / >95 (F) g/m² = Hypertrophy**! **Concentric LVH (High LVMI + RWT >0.42)** = Pressure overload & **Worst Prognosis**!',
    commonExaminationTrap:
      'Using linear cube-formula LV mass in asymmetric HCM or distorted post-MI ventricles (cube errors make linear LV mass invalid in asymmetric hearts -> use 3D TTE or CMR!).',
    guidelineComparisonNotes:
      '2015 ASE/EACVI Chamber Quantification Guidelines specify 2D linear cutoffs (115 M / 95 F g/m²) and note lower 2D area-length/3D cutoffs (102 M / 88 F g/m²).',
    limitationsOfSingleViewOrData:
      'Because linear dimensions are CUBED in the Devereux formula, a tiny 1 mm measurement error produces a ~10% LV mass error — use 3D TTE/CMR in asymmetric LVH or post-MI remodelling.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-2024-htn'],
  }),

  buildEchoExpansionQuestion({
    num: 17,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'Left Atrial Volume Index (LAVI) — Why Biplane Area-Length / Disk Summation (>34 mL/m²) Supersedes Linear PLAX LA Diameter',
    category: 'Echocardiography principles',
    subcategory: 'Left atrial quantification',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '67-year-old female with HFpEF and paroxysmal atrial fibrillation',
    medicalHistory: 'Hypertension, exertional dyspnoea, paroxysmal AF; normal anteroposterior PLAX LA diameter (37 mm).',
    clinicalExamination: 'BP 134/80 mmHg, HR 68 bpm, clear lungs.',
    investigations: [{ parameter: 'LA quantification', siValue: 'PLAX AP diameter 37 mm (normal) vs Biplane end-systolic LAVI 46 mL/m² (severely dilated >34 mL/m²)' }],
    clinicalVignette:
      'Why do the **2015 ASE/EACVI Chamber Quantification** and **2025 ASE Diastolic Function Guidelines** mandate **biplane Left Atrial Volume Index (LAVI)** (acquired at **ventricular END-SYSTOLE** just before mitral valve opening, excluding the LAA and pulmonary vein confluences!) over the legacy PLAX anteroposterior LA diameter, and what is the **universal upper limit of normal for LAVI** in both men and women?',
    options: [
      'Measure LAVI in ventricular end-diastole including the LAA; abnormal cutoff is >50 mL/m²',
      'Because the left atrium expands **asymmetrically** (constrained anteriorly by the aortic root and posteriorly by the spine, expanding predominantly **supero-inferiorly and medio-laterally**!), linear PLAX AP diameter frequently misses severe LA enlargement — therefore **dedicated non-foreshortened LA-focused A4C & A2C biplane volume indexed to BSA at ventricular END-SYSTOLE** (excluding LAA & pulmonary veins) is required, with **LAVI >34 mL/m²** defining abnormal LA enlargement in BOTH sexes!',
      'PLAX AP diameter has 99% correlation with true 3D LA volume in all patients',
      'Normal LAVI cutoff is >20 mL/m² in women and >48 mL/m² in men',
      'LAVI changes beat-to-beat with acute saline boluses and never reflects chronic LV filling pressure',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: LA volume is MAXIMAL at ventricular END-SYSTOLE (just before MV opening!), NOT end-diastole, and ALWAYS excludes LAA and pulmonary vein ostia; abnormal cutoff is >34 mL/m²!',
      'Correct: Asymmetric LA expansion makes AP diameter insensitive; dedicated LA-focused biplane LAVI at ventricular end-systole (>34 mL/m² in BOTH sexes!) is the chronic "HbA1c of LV diastolic filling pressure"!',
      'Incorrect: Anterior-posterior compression between the spine and aortic root causes PLAX AP diameter to severely underestimate asymmetric LA dilation.',
      'Incorrect: Unlike LV mass, BSA-indexed LAVI has the SAME universal normal cutoff (<=34 mL/m²) in both men and women!',
      'Incorrect: Exactly the opposite — LAVI is the "glycated haemoglobin (HbA1c)" of CHRONIC cumulative LV filling pressure elevation (though also elevated in athletes, AF, anaemia, and mitral valve disease!).',
    ],
    correctAnswerExplanation:
      '**Left Atrial Volume Index (LAVI)** is one of the strongest prognostic biomarkers in echocardiography ("the HbA1c of chronic LV filling pressure"!).\n• **Timing**: Measure at **ventricular END-SYSTOLE** (the frame immediately before mitral valve opening, when the LA is largest!).\n• **Views**: Dedicated **LA-focused A4C and A2C** (maximising LA long axis — standard LV-focused views often foreshorten the LA!) using biplane Simpson or area-length `0.85 × A1 × A2 / L`, **excluding** the LAA and pulmonary vein confluences, and tracing straight across the **mitral annular plane** (NOT dipping into the leaflet funnel!).\n• **Cutoffs (BOTH sexes!)**: **Normal <=34 mL/m²**, Mild 35–41, Moderate 42–48, **Severe >48 mL/m²**! Remember the 4 non-diastolic-dysfunction confounders that enlarge LAVI despite normal filling pressures: **Endurance athletes, Chronic AF/flutter, High-output states (anaemia/AV fistula), and Significant Mitral Valve Disease**!',
    pathophysiology:
      'Trapped anteroposteriorly between the sternum/aortic root and thoracic spine, the chronically pressure- or volume-loaded LA remodels asymmetrically in the longitudinal and mediolateral axes.',
    diagnosticReasoningPathway:
      'Acquire dedicated LA-focused A4C & A2C -> select ventricular end-systole -> trace straight across mitral annulus excluding LAA/PVs -> index to BSA (>34 mL/m² abnormal; check for AF/athlete/MV confounders).',
    clinicalManagementImplications:
      'Elevated LAVI (>34 mL/m²) is a core criterion for HFpEF diagnosis (HFA-PEFF score), diastolic dysfunction grading, and incident AF/stroke risk.',
    examinationPearl:
      '**LAVI Rule**: Ventricular **END-SYSTOLE**, LA-focused A4C/A2C, exclude LAA/PVs -> **>34 mL/m² Abnormal (Both Sexes!)** ("HbA1c of chronic LV filling pressure"; confounders: **Athlete, AF, High Output, MV Disease**)!',
    commonExaminationTrap:
      'Tracing LAVI in ventricular end-diastole (when the LA is smallest!) or dipping the tracing down into the mitral leaflet funnel.',
    guidelineComparisonNotes:
      'ASE/EACVI 2015 Chamber Quantification and 2025 ASE Diastolic Function Guidelines both endorse dedicated LA-focused biplane LAVI >34 mL/m² alongside LA reservoir strain (LASr <18–24%).',
    limitationsOfSingleViewOrData:
      'In severe obesity (BMI >35–40 kg/m²), BSA indexing can artificially UNDERESTIMATE true LA dilation (indexing to height² may be helpful per ESC/ASE consensus).',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'ase-2025-diastolic-function'],
  }),

  buildEchoExpansionQuestion({
    num: 18,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Standard views and anatomy',
    linkedEchoCaseId: 'echo_case_pilot_019',
    title: 'Extracardiac Posterior LA Mass Mimics — Differentiating Large Hiatal Hernia from Left Atrial Tumour Using Carbonated Beverage ("Fizzy Drink") Ingestion',
    category: 'Pericardial disease',
    subcategory: 'Extracardiac mimics of posterior LA masses',
    difficulty: 'Advanced',
    questionType: 'Most appropriate diagnostic test',
    guidelineFramework: 'International / General',
    patientDemographics: '74-year-old female with gastro-oesophageal reflux and incidental posterior LA mass on TTE',
    medicalHistory: 'Chronic reflux; routine TTE shows a large heterogeneous rounded mass indenting the posterior left atrial wall.',
    clinicalExamination: 'BP 130/78 mmHg, HR 70 bpm, normal heart sounds, no fever.',
    investigations: [{ parameter: 'PLAX & A4C TTE', siValue: 'Large heterogeneous mass posterior to LA (linked multi-view case) indenting the posterior LA wall; swirls with oral ingestion' }],
    clinicalVignette:
      'In an older woman with chronic reflux, both PLAX and A4C views (compare linked multi-view case) reveal a large, swirling, heterogeneous mass directly behind and indenting the **posterior left atrial wall** with a bright air-fluid acoustic shadow. What **simple, safe, radiation-free bedside echocardiographic manoeuvre** instantaneously confirms a **hiatal hernia** versus a true intracardiac or mediastinal tumour?',
    options: [
      'Administer intravenous adenosine 12 mg rapid bolus',
      'Have the patient drink a **carbonated ("fizzy") beverage or agitated water** while continuously imaging in PLAX/A4C — instantaneous **swirling microbubble/echogenic opacification INSIDE the posterior mass** confirms an oesophageal/gastric **hiatal hernia** communicating with the upper GI tract, avoiding unnecessary TOE (which carries perforation risk in large hernias!) or cardiac surgery!',
      'Perform immediate emergent pericardiocentesis through the posterior LA wall',
      'Give intravenous dobutamine 40 mcg/kg/min to watch the mass shrink',
      'Initiate therapeutic IV unfractionated heparin for presumed LA sarcoma',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Adenosine transiently blocks the AV node and provides zero diagnostic information about a posterior mediastinal mass.',
      'Correct: Oral ingestion of a **carbonated beverage** (or water with agitated saline) produces immediate turbulent bright microbubble swirling INSIDE the posterior mass on live TTE, confirming a **hiatal hernia** safely at the bedside!',
      'Incorrect: Never puncture a posterior LA mass/hiatal hernia — catastrophic oesophageal/gastric/cardiac perforation!',
      'Incorrect: Dobutamine does not differentiate a hiatal hernia from a left atrial tumour.',
      'Incorrect: Anticoagulating a benign hiatal hernia is completely inappropriate.',
    ],
    correctAnswerExplanation:
      'A **large hiatal hernia** sitting directly behind the left atrium is the #1 extracardiac mimic of a **left atrial tumour, thrombus, or loculated posterior pericardial effusion** (often shifting its appearance with respiration and projecting a dense "dirty" air-shadow across the LA!). The classic bedside test — **having the patient swallow a carbonated beverage (soda) or agitated saline-water while watching live PLAX/A4C** — fills the herniated gastric fundus with bright swirling bubbles within seconds, definitively confirming **hiatal hernia**! Other posterior LA mimics include a **dilated descending thoracic aorta / aneurysm**, **coronary sinus dilation (PLSVC)**, and **bronchogenic/oesophageal cysts**.',
    pathophysiology:
      'Herniation of the gastric fundus through the diaphragmatic oesophageal hiatus into the posterior mediastinum directly abuts and indents the thin posterior left atrial wall.',
    diagnosticReasoningPathway:
      'Identify extracardiac location posterior to the LA wall -> look for respiratory shift & air shadowing -> perform bedside carbonated beverage swallow test -> confirm with CT chest only if symptoms/compression warrant surgical repair.',
    clinicalManagementImplications:
      'Prevents invasive TOE (relative risk in large paraoesophageal hernia!), unnecessary anticoagulation, or surgical misadventure; rarely, huge hiatal hernias cause postprandial dyspnoea/syncope from true LA compression.',
    examinationPearl:
      'Posterior LA Mass Mimic = **Hiatal Hernia**! Bedside Confirmation = **Swallow Carbonated ("Fizzy") Drink** -> instantaneous swirling bright microbubbles INSIDE the mass on live TTE!',
    commonExaminationTrap:
      'Ordering an urgent TOE or therapeutic heparin for a swirling posterior LA hiatal hernia without first performing a 30-second carbonated beverage swallow test.',
    guidelineComparisonNotes:
      'ASE/EACVI mass differentiation guidance highlights oral carbonated-drink contrast as a simple bedside confirmation for hiatal hernia.',
    limitationsOfSingleViewOrData:
      'If a giant hiatal hernia causes haemodynamic LA inflow obstruction or pulmonary venous compression, chest CT and surgical evaluation are indicated.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoExpansionQuestion({
    num: 19,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    linkedEchoCaseId: 'echo_case_pilot_005',
    title: 'Reversible Severe LV Systolic Dysfunction — Differentiating Hypothermia/Sepsis/Tachycardia/Takotsubo Stunning from Chronic Ischaemic Dilated Cardiomyopathy',
    category: 'Heart failure',
    subcategory: 'Reversible systolic dysfunction',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    patientDemographics: '59-year-old male admitted with severe accidental hypothermia (core temp 29.5°C) and LVEF 25%',
    medicalHistory: 'Found outdoors in winter; initial PLAX TTE (compare linked case) shows severe global LV hypokinesis (LVEF 25%) with NORMAL LV end-diastolic diameter (48 mm) and preserved wall thickness.',
    clinicalExamination: 'Core temp 29.5°C, BP 94/58 mmHg, HR 46 bpm, Osborn J waves on ECG.',
    investigations: [{ parameter: 'Serial PLAX TTE', siValue: 'Admission LVEF 25% with NON-dilated LV (LVEDD 48 mm) and normal wall thickness -> recovers to LVEF 58% post-rewarming' }],
    clinicalVignette:
      'An acutely presenting patient has severe global LV systolic dysfunction (**LVEF 25%**, compare linked PLAX hypothermia case), yet echocardiography reveals a **completely NON-DILATED LV cavity (LVEDD 48 mm)** and **normal wall thickness (10 mm)** without focal thinning or scar. What crucial diagnostic inference does a **normal LV cavity size with severely depressed LVEF** indicate?',
    options: [
      'Chronic end-stage burned-out ischaemic cardiomyopathy present for >5 years',
      '**ACUTE and potentially REVERSIBLE myocardial dysfunction** (e.g. hypothermia-induced stunning, septic cardiomyopathy, acute myocarditis, Takotsubo syndrome, or tachycardia-induced cardiomyopathy!) — because chronic severe HFrEF remodels and dilates the LV cavity over months/years; therefore prioritise **treating the reversible acute trigger + supportive haemodynamics** and **DO NOT implant a permanent primary prevention ICD acutely** until LVEF is reassessed after recovery (>=3 months)!',
      'Mandatory immediate surgical left ventricular assist device (LVAD) implantation on Day 1',
      'Pathognomonic for chronic severe aortic regurgitation',
      'Proof that LVEF was calculated incorrectly because LVEF <30% is impossible with LVEDD <55 mm',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Longstanding severe ischaemic/dilated cardiomyopathy causes eccentric cavity dilation (LVEDD >60 mm) and focal wall thinning/bright scar (<6 mm).',
      'Correct: Severe LVEF depression in a NON-dilated, non-thinned LV is a classic echocardiographic hallmark of ACUTE/REVERSIBLE myocardial dysfunction (hypothermia, sepsis, myocarditis, Takotsubo, TIC) -> treat root cause & defer ICD!',
      'Incorrect: Reversible stunning recovers rapidly with active rewarming/support — durable LVAD on Day 1 is completely inappropriate.',
      'Incorrect: Chronic severe AR produces marked eccentric LV DILATION (LVEDD often >65–70 mm) with hyperdynamic/preserved early LVEF.',
      'Incorrect: Acute stunning routinely drops LVEF to 20–30% inside a completely normal-sized 48 mm LV cavity!',
    ],
    correctAnswerExplanation:
      'One of the sharpest bedside clinical reasoning clues in echocardiography is comparing **LVEF against LV Cavity Size & Wall Thickness**:\n• **Low LVEF + DILATED LV (LVEDD >60–65 mm) + Thinned Bright Akinetic Walls (<6 mm)** -> **CHRONIC remodelled/scarred cardiomyopathy** (low probability of rapid spontaneous normalisation).\n• **Low LVEF + NORMAL-SIZED LV (LVEDD <=50–52 mm) + Normal/Oedematous Wall Thickness** -> **ACUTE, potentially REVERSIBLE cardiomyopathy** (**accidental hypothermia**, **septic cardiomyopathy**, **Takotsubo**, **acute myocarditis**, **acute tachycardiomyopathy**, **peripartum/stress/toxic stunning**)!\nAlways treat the underlying insult aggressively (e.g. controlled active rewarming in hypothermia — remembering hypothermic myocardium is refractory to shocks/antiarrhythmics below 30°C!) and **NEVER implant a primary prevention ICD** until >=3 months of recovery/GDMT reassessment!',
    pathophysiology:
      'Severe hypothermia (<30°C) impairs sarcoplasmic reticulum Ca2+ handling and myofilament sensitivity, transiently stunning global LV contractility without structural remodelling or cavity dilatation.',
    diagnosticReasoningPathway:
      'Pair LVEF with LVEDD and wall thickness -> non-dilated cavity = acute/reversible process -> reverse trigger -> repeat TTE post-recovery before any permanent device decisions.',
    clinicalManagementImplications:
      'Prevents premature permanent ICD implantation and identifies acute reversible shock states where temporary bridge support (if needed) yields full myocardial recovery.',
    examinationPearl:
      '**Low LVEF + Normal-Sized Non-Dilated LV** = **ACUTE / REVERSIBLE Stunning** (Hypothermia, Sepsis, Takotsubo, Acute Myocarditis, Tachycardiomyopathy) -> **Treat Trigger & DEFER ICD!**',
    commonExaminationTrap:
      'Assuming LVEF 25% equals chronic irreversible dilated cardiomyopathy without checking LVEDD and wall thickness.',
    guidelineComparisonNotes:
      '2022 ESC VA-SCD and 2023 ESC HF Guidelines strictly require ruling out reversible causes and completing >=3 months of GDMT before primary prevention ICD implantation.',
    limitationsOfSingleViewOrData:
      'Single PLAX visual estimate must be corroborated by biplane Simpson/3D LVEF and serial repeat echocardiography once euthermic.',
    guidelineIds: ['esc-2023-hf-update', 'ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoExpansionQuestion({
    num: 20,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    linkedEchoCaseId: 'echo_case_pilot_011',
    title: 'Post-MI Myocardial Viability on Echocardiography — Diastolic Wall Thickness <5–6 mm with Bright Akinetic Scar vs Low-Dose Dobutamine Biphasic Response',
    category: 'Chronic coronary syndromes',
    subcategory: 'Echocardiographic viability assessment',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '66-year-old male 10 months post-anterior MI with akinetic distal septum and apex (LVEF 34%)',
    medicalHistory: 'Prior delayed-presentation LAD STEMI; evaluated for LAD CTO revascularisation vs medical therapy.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm, NYHA II.',
    investigations: [{ parameter: 'A4C TTE (linked case)', siValue: 'Distal septal & apical end-diastolic wall thickness = 4.2 mm (<5–6 mm), brightly echogenic (scarred) and akinetic' }],
    clinicalVignette:
      'In a 66-year-old man with a prior LAD myocardial infarction (compare linked A4C case), the distal septum and apex measure **4.2 mm in end-diastole**, appear **brightly hyperechoic (scarred)**, and are **akinetic**. What does an **end-diastolic wall thickness <5–6 mm with bright echogenicity** indicate about myocardial viability, AND what is the **most specific dobutamine stress echo (DSE) sign of viable hibernating myocardium**?',
    options: [
      'Wall thickness 4.2 mm confirms 100% transmural viability requiring urgent LAD CTO PCI',
      '**End-diastolic wall thickness <5–6 mm with bright acoustic reflectance has >90% negative predictive value for functional recovery (non-viable transmural fibrotic scar!)** — whereas when wall thickness is preserved (>=6 mm), a **BIPHASIC RESPONSE on Low-to-High Dose Dobutamine Stress Echo** (initial **improvement** in thickening at low dose 5–10 mcg/kg/min = contractile reserve, followed by **worsening/deterioration** at high dose 20–40 mcg/kg/min = flow-limiting stenosis!) is the **SINGLE MOST SPECIFIC (~85–90%) echocardiographic predictor of post-revascularisation functional recovery**!',
      'Sustained continuous improvement at peak 40 mcg/kg/min dobutamine indicates critical 99% flow-limiting coronary stenosis',
      'Worsening wall motion at 5 mcg/kg/min indicates healthy normal myocardium',
      'Echocardiographic wall thickness has zero correlation with myocardial scar on CMR',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Thinned (<5–6 mm) brightly echogenic akinetic myocardium represents dense transmural fibrotic scar with <5% chance of functional recovery!',
      'Correct: Thinned (<5–6 mm) bright scar = non-viable (>90% NPV for recovery); **Biphasic DSE response** (improves at low-dose 5–10 mcg/kg/min -> worsens at high-dose 20–40 mcg/kg/min) is the highest-specificity DSE predictor of viable hibernating myocardium!',
      'Incorrect: Sustained improvement without high-dose deterioration indicates non-ischaemic/stunned or subendocardial scar WITHOUT critical epicardial ischaemia (far lower recovery after PCI than biphasic!).',
      'Incorrect: Immediate worsening at low dose reflects severe ischaemia without contractile reserve.',
      'Incorrect: Thinned <5.5 mm bright echo walls correlate strongly with >50–75% transmural LGE on CMR (though occasional thinned non-scarred hibernating segments can be checked on LGE-CMR if uncertainty persists!).',
    ],
    correctAnswerExplanation:
      'Know all **4 Low-to-High Dose Dobutamine Stress Echo (DSE) Viability Responses** (**2020 ASE Stress Echo Guidelines**):\n1. **Biphasic Response** (**Improves at low-dose 5–10 mcg/kg/min** -> **Worsens at high-dose 20–40 mcg/kg/min**): **HIGHEST specificity (~85–90%) for viable HIBERNATING myocardium with critical stenosis** -> highest likelihood of functional recovery!\n2. **Sustained Improvement** (improves at low dose & stays improved at high dose): Stunned/remodelling myocardium or non-ischaemic cardiomyopathy (no critical stenosis!).\n3. **Worsening / Ischaemic Only** (no low-dose gain, worsens at high dose): Severe ischaemia with minimal reserve.\n4. **No Change (Fixed Akinesis)** + **End-Diastolic Wall Thickness <5–6 mm + Bright Scar**: **Non-viable transmural scar** (>90% NPV for functional recovery!).\n*Evidence Nuance*: Remember from **STICH** and **REVIVED-BCIS2** that viability testing predicts **regional functional recovery**, NOT necessarily all-cause mortality interaction with PCI!',
    pathophysiology:
      'Transmural collagen replacement thins the infarcted wall (<5–6 mm) and increases acoustic reflectivity, whereas hibernating viable myocytes retain beta-adrenergic contractile reserve at low-dose dobutamine before outstripping critical coronary flow reserve at high dose.',
    diagnosticReasoningPathway:
      'Measure end-diastolic wall thickness -> if <5–6 mm + bright akinetic -> likely non-viable transmural scar (confirm on LGE-CMR >50% transmurality if borderline) -> if >=6 mm, perform low-to-high dose DSE looking for biphasic response.',
    clinicalManagementImplications:
      'Avoids high-risk futile CTO PCI of dead scarred territory when angina is absent, while focusing therapy on quadruple HFrEF GDMT (and Heart Team CABG evaluation if multivessel surgical candidate per STICHES!).',
    examinationPearl:
      'Echo Viability: **EDWT <5–6 mm + Bright Akinetic = Non-Viable Scar (>90% NPV)**! **Biphasic DSE Response (Improves Low-Dose -> Worsens High-Dose)** = **Most Specific Predictor of Hibernating Viable Myocardium**!',
    commonExaminationTrap:
      'Thinking "sustained improvement" on DSE is more predictive of revascularisation recovery than a "biphasic response" — biphasic is far more specific for viable hibernating myocardium supplied by a critical stenosis!',
    guidelineComparisonNotes:
      'ASE 2020 Stress Echo Guidelines and 2024 ESC CCS Guidelines detail DSE biphasic viability alongside LGE-CMR (<50% transmural LGE = viable).',
    limitationsOfSingleViewOrData:
      'Rarely, severe chronic hibernation can thin the wall to ~5 mm without full transmural scar on CMR — when a surgical decision is borderline, LGE-CMR (<50% LGE) resolves viability definitively.',
    guidelineIds: ['ase-2020-stress-echo', 'esc-2024-ccs'],
  }),

  buildEchoExpansionQuestion({
    num: 21,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    linkedEchoCaseId: 'echo_case_pilot_012',
    title: 'Subtle Regional Wall Motion Abnormalities & Post-Systolic Shortening on Speckle-Tracking Strain — Detecting Missed Chronic Inferior MI',
    category: 'Chronic coronary syndromes',
    subcategory: 'Subtle wall motion & strain correlation',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '63-year-old male with normal visual LVEF (56%) and subtle inferior hypokinesis on PSAX',
    medicalHistory: 'Prior non-ST-elevation MI 1 year ago; visual LVEF 56%, yet CMR reveals 45% subendocardial inferior LGE.',
    clinicalExamination: 'BP 126/78 mmHg, HR 66 bpm, normal exam.',
    investigations: [{ parameter: '2D Speckle-Tracking Strain', siValue: 'Global GLS −16.2%; focal inferior regional strain −9% with prominent POST-SYSTOLIC SHORTENING (PSS) after aortic valve closure' }],
    clinicalVignette:
      'Visual 2D assessment of subtle subendocardial inferior myocardial infarction (compare linked PSAX echo-vs-CMR case) often misses mild hypokinesis because normal adjacent segments tether the wall inward. On **2D speckle-tracking longitudinal strain**, what timing abnormality occurring **AFTER aortic valve closure (AVC)** is a sensitive, objective hallmark of **regional myocardial ischaemia or subendocardial scar**?',
    options: [
      'Peak systolic shortening occurring strictly prior to mitral valve closure',
      '**Post-Systolic Shortening (PSS / Post-Systolic Index >20%)** — delayed active/passive inward contraction occurring **AFTER aortic valve closure (during isovolumic relaxation)** in ischaemic or subendocardially scarred segments, paired with reduced peak systolic regional strain (less negative than −12% to −14%) and increased **mechanical dispersion**!',
      'Early systolic prestretch completely normalising prior to QRS onset',
      'Supranormal hypercontractile strain of −28% confined strictly to the inferior wall',
      'Complete absence of aortic valve closure on M-mode',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Ventricular contraction occurs during systole after mitral valve closure, not before it.',
      'Correct: **Post-systolic shortening (PSS)** — delayed myocardial shortening continuing AFTER aortic valve closure — combined with blunted regional systolic strain is a classic, highly sensitive objective strain marker of regional ischaemia or subendocardial MI scar!',
      'Incorrect: Delayed contraction AFTER aortic valve closure (not before QRS) defines post-systolic shortening.',
      'Incorrect: −28% is hypercontractile normal myocardium (the opposite of ischaemic/scarred blunted strain!).',
      'Incorrect: Aortic valve closure is clearly marked via A3C/PW LVOT Doppler to time peak systolic vs post-systolic strain.',
    ],
    correctAnswerExplanation:
      'Visual wall-motion reading is notoriously subjective and frequently misses **subendocardial (<50% transmural) MI** because epicardial fibres still thicken! **2D Speckle-Tracking Strain** detects subendocardial dysfunction objectively (subendocardial longitudinal fibres are the FIRST to fail in ischaemia!) via three key signatures (**2015 EACVI/ASE Strain Standardisation**):\n1. **Reduced Regional Peak Systolic Strain** (e.g. inferior wall −9% vs normal −18% to −22%).\n2. **Post-Systolic Shortening (PSS)**: Delayed contraction peaking **AFTER aortic valve closure (AVC)** — wasted mechanical work during isovolumic relaxation that strongly signals ischaemia or non-transmural scar!\n3. **Increased Mechanical Dispersion** (standard deviation of time-to-peak strain across 16–17 segments >60–70 ms -> independently predicts post-MI **ventricular arrhythmias / SCD**!).',
    pathophysiology:
      'Longitudinal subendocardial myofibres are exquisitely sensitive to ischaemia; reduced systolic tension causes ischaemic segments to stretch slightly in early systole and recoil/contract late after aortic valve closure (PSS).',
    diagnosticReasoningPathway:
      'Mark exact aortic valve closure (AVC) timing -> inspect 17-segment bull’s-eye map for focal territorial blunting -> examine regional strain curves for delayed post-AVC peak (PSS).',
    clinicalManagementImplications:
      'Detects subtle non-transmural ischaemia/MI missed by visual 2D reading and identifies elevated post-MI arrhythmic risk via mechanical dispersion.',
    examinationPearl:
      'Subtle Ischaemia/Scar on Strain: **Subendocardial longitudinal fibres fail FIRST** -> **Blunted Regional Strain + Post-Systolic Shortening (peak AFTER Aortic Valve Closure!)** + **High Mechanical Dispersion (VT/SCD marker)**!',
    commonExaminationTrap:
      'Reporting "normal systolic function" on visual LVEF 56% without noting blunted inferior regional strain and marked post-systolic shortening.',
    guidelineComparisonNotes:
      'EACVI/ASE 2015 Strain Standardisation Task Force defines exact AVC timing and peak systolic vs post-systolic strain conventions.',
    limitationsOfSingleViewOrData:
      'Mild physiological PSS (<10–15%) can occur in normal basal/apical segments — PSS is pathological when paired with reduced systolic strain in a coronary territory.',
    guidelineIds: ['eacvi-ase-2015-strain-standardization', 'ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoExpansionQuestion({
    num: 22,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'Cardio-Oncology Surveillance (2022 ESC Guidelines) — Exact CTRCD Definition via LVEF Drop & >=15% Relative GLS Reduction',
    category: 'Cardio-oncology',
    subcategory: 'CTRCD echocardiographic criteria',
    difficulty: 'Advanced',
    questionType: 'Diagnostic interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '54-year-old female receiving doxorubicin followed by trastuzumab for HER2+ breast cancer',
    medicalHistory: 'Baseline TTE: 3D LVEF 62%, GLS −21.0%. At 3-month surveillance: asymptomatic, 3D LVEF 57%, GLS −17.4% (normal troponin).',
    clinicalExamination: 'BP 124/76 mmHg, HR 72 bpm, euvolaemic, NYHA I.',
    investigations: [{ parameter: '3-month Cardio-Oncology TTE', siValue: '3D LVEF 62% -> 57% (still >=50%); GLS −21.0% -> −17.4% (relative drop = 17.1%, i.e. >15%!)' }],
    clinicalVignette:
      'A 54-year-old woman receiving **doxorubicin + trastuzumab** for HER2+ breast cancer is completely asymptomatic at her 3-month surveillance echo. Her 3D LVEF remains normal (**62% -> 57%**), YET her **Global Longitudinal Strain (GLS)** deteriorates from **−21.0% to −17.4%** (a **17.1% RELATIVE reduction** using the same ultrasound vendor!). Under the **2022 ESC Cardio-Oncology Guidelines**, what exact **CTRCD severity grade** is this and what is the correct management?',
    options: [
      'Normal study — ignore GLS because LVEF is still >50% and wait 12 months',
      'Severe CTRCD — permanently stop all curative HER2 cancer therapy immediately',
      '**Mild Asymptomatic Cancer Therapy-Related Cardiac Dysfunction (CTRCD)** — defined by **preserved LVEF >=50% PLUS a >15% RELATIVE drop in GLS from baseline** (here 3.6/21.0 = **17.1% > 15%!**) and/or new cardiac biomarker rise! **CONTINUE curative cancer therapy (DO NOT interrupt trastuzumab for mild CTRCD!)**, initiate **cardioprotective ACEi/ARB and/or beta-blocker (Class IIa)**, optimise CV risk factors, and perform **close repeat echo/GLS monitoring** (whereas **Moderate CTRCD [LVEF 40–49% with >=10% drop or <10% + >15% GLS drop]** or **Severe CTRCD [LVEF <40%]** triggers multidisciplinary oncology-cardiology review / temporary interruption of HER2 therapy)!',
      'Absolute GLS drop of 3.6% is clinically meaningless unless GLS falls below −10%',
      'Switch vendors at each visit to compare absolute GLS values across platforms',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: A >15% RELATIVE drop in GLS (>15% from baseline!) is the hallmark early subclinical marker of Mild CTRCD — ignoring it misses the optimal window for cardioprotection!',
      'Incorrect: Prematurely stopping curative breast cancer therapy for MILD asymptomatic CTRCD (LVEF 57%) harms oncologic survival — continue therapy with cardioprotection + close monitoring!',
      'Correct: 2022 ESC Cardio-Oncology defines Mild Asymptomatic CTRCD as LVEF >=50% + **>15% RELATIVE GLS drop** (or new biomarker rise) -> **continue cancer therapy + start ACEi/ARB &/or beta-blocker + close surveillance**!',
      'Incorrect: Note the crucial math trap: the cutoff is **>15% RELATIVE drop** (`(21.0 − 17.4)/21.0 = 17.1%`), NOT a 15-percentage-point absolute drop!',
      'Incorrect: Inter-vendor GLS variability can reach 2–3% -> ALWAYS use the **SAME ultrasound vendor/software** for serial cardio-oncology GLS surveillance (Class I ESC 2022)!',
    ],
    correctAnswerExplanation:
      'Memorise the **2022 ESC Cardio-Oncology Asymptomatic CTRCD Grading Table** (one of the highest-yield modern exam tables!):\n• **MILD Asymptomatic CTRCD**: **LVEF >=50%** AND **new RELATIVE decline in GLS >15%** from baseline AND/OR new rise in cardiac biomarkers (cTn / BNP) -> **CONTINUE cancer therapy** + consider **ACEi/ARB &/or beta-blocker** + closer surveillance!\n• **MODERATE Asymptomatic CTRCD**: **LVEF drop >=10 percentage points to 40–49%** OR **LVEF drop <10 pts to 40–49% WITH >15% relative GLS drop or biomarker rise** -> start HF GDMT + multidisciplinary cardio-oncology decision (temporary interruption vs permissive cardiotoxicity for HER2!).\n• **SEVERE Asymptomatic CTRCD**: **LVEF <40%** -> **INTERRUPT cancer therapy** + start quadruple HF GDMT + multidisciplinary review!\nAlways prefer **3D LVEF** (least variability) and the **SAME vendor software** for serial GLS!',
    pathophysiology:
      'Anthracycline oxidative/topoisomerase-2β myocyte injury and HER2/ErbB2 survival-pathway blockade impair subendocardial longitudinal deformation (GLS) weeks to months before global radial/circumferential compensation fails (LVEF drop).',
    diagnosticReasoningPathway:
      'Compute relative GLS change = (|Baseline| − |Current|) / |Baseline| × 100% -> if >15% with LVEF >=50% = Mild CTRCD -> continue curative cancer therapy + initiate cardioprotection (ACEi/ARB / BB) + repeat TTE.',
    clinicalManagementImplications:
      'Allows early neurohormonal cardioprotection while avoiding unnecessary interruption of life-saving curative oncology regimens (SUCCOUR trial principles!).',
    examinationPearl:
      '2022 ESC Cardio-Oncology CTRCD: **Mild** = LVEF >=50% + **>15% RELATIVE GLS drop** (Continue chemo + cardioprotection!); **Moderate** = LVEF 40–49%; **Severe** = **LVEF <40%** (Interrupt chemo + GDMT)! Always use **3D LVEF + SAME vendor**!',
    commonExaminationTrap:
      'Calculating absolute GLS drop (3.6%) instead of RELATIVE GLS drop (3.6 / 21.0 = 17.1% > 15%), or stopping curative trastuzumab prematurely for Mild CTRCD.',
    guidelineComparisonNotes:
      '2022 ESC Cardio-Oncology Guidelines harmonised IC-OS CTRCD definitions across Europe and North America (3D LVEF Class I; GLS Class I).',
    limitationsOfSingleViewOrData:
      'Acute preload/afterload swings (hypertension, dehydration, tachycardia) alter GLS — always record BP and HR alongside every serial GLS study.',
    guidelineIds: ['esc-2022-cardio-oncology', 'eacvi-ase-2015-strain-standardization'],
  }),

  buildEchoExpansionQuestion({
    num: 23,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'Mitral Annular Plane Systolic Excursion (MAPSE) & Tissue Doppler s′ — Longitudinal LV Systolic Function When Endocardial Borders Are Poor',
    category: 'Echocardiography principles',
    subcategory: 'Longitudinal LV systolic surrogates',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '75-year-old obese ICU patient on mechanical ventilation with poor 2D endocardial visibility',
    medicalHistory: 'Post-operative hypotension; endocardial borders severely obscured by lung interference.',
    clinicalExamination: 'BP 96/58 mmHg, HR 96 bpm on low-dose noradrenaline.',
    investigations: [{ parameter: 'A4C M-mode & TDI', siValue: 'Mean lateral/septal MAPSE = 6 mm (normal >=10–12 mm); average mitral annular TDI s′ = 4.5 cm/s (normal >=7–8 cm/s)' }],
    clinicalVignette:
      'In a ventilated ICU patient with poor endocardial borders where Simpson LVEF cannot be traced reliably without contrast, **M-mode Mitral Annular Plane Systolic Excursion (MAPSE)** averages **6 mm** and **mitral annular TDI systolic velocity (s′)** averages **4.5 cm/s**. What do severely depressed MAPSE (<8 mm) and TDI s′ (<5.5 cm/s) signify?',
    options: [
      'Supranormal hyperdynamic LV systolic function (LVEF >70%)',
      '**Severely impaired longitudinal LV systolic function** (average MAPSE <8 mm strongly predicts **LVEF <50%** and MAPSE <6 mm correlates closely with severely reduced LVEF <35–40%, while mean mitral s′ <5.5–6.0 cm/s likewise signals depressed LV contractility!) — valuable angle-dependent bedside surrogates in ICU/poor windows (noting that **mitral annular calcification [MAC], mitral valve prosthesis, or LBBB** can spuriously reduce regional MAPSE/s′)!',
      'Isolated right ventricular infarction with completely normal LV function',
      'Purely normal ageing change with zero prognostic value',
      'MAPSE is completely independent of ultrasound beam alignment angle',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Normal MAPSE is >=10–12 mm (typically 12–15 mm); 6 mm indicates markedly impaired systolic descent!',
      'Correct: MAPSE (<8 mm abnormal; <6 mm severely depressed) and TDI mitral s′ (<7–8 cm/s abnormal; <5.5 cm/s severe) rapidly identify impaired longitudinal LV systolic function even with poor 2D borders — caveat: MAC, prosthetic MV, and LBBB confound annular excursion!',
      'Incorrect: MAPSE/mitral s′ measure LEFT ventricular mitral annular descent (TAPSE/tricuspid S′ measure RV!).',
      'Incorrect: Reduced MAPSE and s′ strongly predict reduced LVEF and mortality in HF and ICU shock.',
      'Incorrect: Both M-mode MAPSE and PW TDI s′ are **angle-dependent** — align the cursor strictly parallel (<20°) to longitudinal annular motion!',
    ],
    correctAnswerExplanation:
      'In technically challenging ICU/bedside echocardiograms where endocardial borders are blurred, the bright fibrotic **mitral annulus** remains visible in >95% of patients!\n• **MAPSE (M-mode in A4C/A2C, averaged across septal & lateral annulus)**: **Normal >=10–12 mm**; **<8 mm** predicts LVEF <50% (~90% sensitivity/specificity); **<6 mm** signals severe LV systolic dysfunction (and note: **preserved LVEF with low MAPSE** is a classic clue to **HFpEF / cardiac amyloidosis / severe AS** where longitudinal function fails first!).\n• **Mitral Annular TDI s′**: **Normal >=7–8 cm/s**; **<5.5 cm/s** predicts LVEF <40–50%.\n*Caveats*: Both are **angle-dependent** and can be artificially lowered by **severe mitral annular calcification (MAC)**, **mitral valve repair/replacement**, **focal basal infarction**, or **LBBB**!',
    pathophysiology:
      'Longitudinal subendocardial shortening pulls the mitral annulus toward the stationary LV apex during systole; reduced annular descent directly mirrors impaired longitudinal contractility.',
    diagnosticReasoningPathway:
      'Align M-mode/TDI cursor parallel to septal and lateral mitral annular excursion -> average both sides -> rule out MAC/prosthetic ring/focal basal scar -> confirm with contrast-enhanced biplane/3D LVEF when feasible.',
    clinicalManagementImplications:
      'Rapidly differentiates cardiogenic low-output shock from hyperdynamic vasodilatory/distributive shock in ventilated ICU patients.',
    examinationPearl:
      'ICU Longitudinal LV Surrogates: **MAPSE <8 mm** (normal >=10–12 mm) & **Mitral s′ <5.5–6 cm/s** (normal >=7–8 cm/s) -> **Impaired LV Systolic Function** (Caveats: **MAC, MV prosthesis, angle error**)!',
    commonExaminationTrap:
      'Measuring septal MAPSE alone in a patient with a basal septal MI or heavy posterior MAC without averaging septal and lateral walls.',
    guidelineComparisonNotes:
      'ASE/EACVI 2015 Chamber Quantification recognises MAPSE and TDI s′ as robust longitudinal systolic adjuncts when 2D endocardial tracking is suboptimal.',
    limitationsOfSingleViewOrData:
      'MAPSE/s′ evaluate basal longitudinal motion only and can miss isolated mid-to-apical systolic dysfunction (e.g. Takotsubo apical ballooning, where basal MAPSE is hyperdynamic!).',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoExpansionQuestion({
    num: 24,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'LV dp/dt from the Continuous-Wave Mitral Regurgitation Jet — Load-Independent Contractility Assessment',
    category: 'Heart failure',
    subcategory: 'Doppler LV contractility (dp/dt)',
    difficulty: 'Specialist',
    questionType: 'Diagnostic interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '64-year-old male with severe organic MR and borderline LVEF 58% undergoing surgical evaluation',
    medicalHistory: 'Severe chronic primary MR; LVEF appears preserved (58%) due to low-impedance unloading into the LA.',
    clinicalExamination: 'Holosystolic apical murmur, BP 122/74 mmHg.',
    investigations: [{ parameter: 'CW MR Doppler (1 m/s to 3 m/s)', siValue: 'Time interval Δt from MR velocity 1 m/s to 3 m/s = 46 ms -> LV dp/dt = 32 mmHg / 0.046 s = 696 mmHg/s (<800 mmHg/s severely impaired!)' }],
    clinicalVignette:
      'In severe chronic mitral regurgitation, LVEF frequently looks falsely preserved (58%–62%) because the LV unloads into the low-pressure left atrium. Using a **high-sweep-speed (100–200 mm/s) CW Doppler MR envelope**, the time interval (**Δt**) for the MR jet to accelerate from **1.0 m/s (4 mmHg) to 3.0 m/s (36 mmHg)** during isovolumic contraction measures **46 ms (0.046 s)**. What is the calculated **LV dp/dt**, and what does it indicate?',
    options: [
      'dp/dt = 1,600 mmHg/s — completely normal intrinsic LV contractility',
      '**dp/dt = 32 mmHg / 0.046 s = 696 mmHg/s (<800 mmHg/s -> SEVERELY IMPAIRED intrinsic LV contractility!)** — because the pressure rise from 1 m/s (`4×1² = 4 mmHg`) to 3 m/s (`4×3² = 36 mmHg`) equals **32 mmHg** (`dp/dt = 32 / Δt` in seconds; **Normal >1,200 mmHg/s**, **Severe dysfunction <800 mmHg/s**), unmasking occult contractile dysfunction hidden by MR afterload unloading!',
      'dp/dt = 320 mmHg/s because the numerator is 16 mmHg',
      'dp/dt can only be calculated when NO mitral regurgitation is present',
      'dp/dt is valid even if severe acute aortic regurgitation or very high acute LA V-waves distort early isovolumic pressure',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: 32 / 0.046 = 696 mmHg/s (normal >1,200 mmHg/s corresponds to Δt <27 ms!).',
      'Correct: ΔP between 1 m/s (4 mmHg) and 3 m/s (36 mmHg) = **32 mmHg** -> `dp/dt = 32 / 0.046 = 696 mmHg/s` (<800 mmHg/s = severely depressed LV contractility despite deceptively "normal" LVEF 58% in severe MR)!',
      'Incorrect: The Bernoulli pressure difference between 1 m/s and 3 m/s is `4(3² − 1²) = 4 × 8 = 32 mmHg` (not 16 mmHg).',
      'Incorrect: Non-invasive Doppler LV dp/dt specifically REQUIRES a clean, well-aligned CW mitral regurgitation jet!',
      'Incorrect: Severe eccentric misalignment, very acute high LA V-waves (changing LA pressure during IVCT), or poor sweep speed render dp/dt inaccurate.',
    ],
    correctAnswerExplanation:
      '**Non-Invasive Doppler LV dp/dt** measures the rate of LV pressure rise during **isovolumic contraction** (relatively independent of afterload!) from a clean, well-aligned CW **MR jet** recorded at high sweep speed (100–200 mm/s):\n• **Formula**: `ΔP = 4×(3 m/s)² − 4×(1 m/s)² = 36 − 4 = 32 mmHg` -> **`dp/dt (mmHg/s) = 32 / Δt (in seconds)`** (or `32,000 / Δt in ms`)!\n• **Cutoffs**: **Normal >1,200 mmHg/s** (Δt <27 ms); **Borderline 800–1,200 mmHg/s**; **Severely Impaired <800 mmHg/s** (Δt >40 ms)!\nIn **severe primary MR**, depressed dp/dt (<800–1,000 mmHg/s), **LVESD >=40 mm**, **LVEF <=60%**, or **GLS worse than −18% to −19%** exposes **occult LV systolic dysfunction** warning of high postoperative LVEF drop unless timely surgical repair is undertaken!',
    pathophysiology:
      'Impaired myocardial contractile force slows the rate of isovolumic LV pressure generation (longer Δt from 1 to 3 m/s -> low dp/dt), even while low-pressure LA runoff keeps ejection fraction superficially elevated.',
    diagnosticReasoningPathway:
      'Record well-aligned CW MR at 100–200 mm/s sweep -> measure Δt (s) from 1 m/s to 3 m/s on ascending limb -> divide 32 by Δt -> compare against >1,200 (normal) vs <800 (severe dysfunction).',
    clinicalManagementImplications:
      'Helps identify subclinical contractile decline in severe primary MR and tracks inotropic/CRT response in HFrEF.',
    examinationPearl:
      '**Doppler LV dp/dt** (from CW MR **1 -> 3 m/s**): **`dp/dt = 32 / Δt (sec)`**! **Normal >1,200 mmHg/s** (Δt <27 ms); **Severe Dysfunction <800 mmHg/s** (Δt >40 ms)!',
    commonExaminationTrap:
      'Forgetting the exact 32 mmHg numerator (`4×3² − 4×1² = 36 − 4 = 32`) or recording the MR jet at slow 25 mm/s sweep speed (producing huge measurement error!).',
    guidelineComparisonNotes:
      'ASE/EACVI Chamber Quantification and Native Regurgitation guidelines describe CW MR dp/dt as an adjunct contractility marker in MR and HFrEF.',
    limitationsOfSingleViewOrData:
      'Requires clean parallel MR alignment; invalid in acute severe MR with massive early LA V-wave surges or severe preload depletion.',
    guidelineIds: ['ase-2017-native-regurgitation', 'ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoExpansionQuestion({
    num: 25,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'Abnormal Interventricular Septal Motion — Differentiating LBBB ("Septal Flash"), Constrictive Pericarditis ("Septal Bounce"), RV Overload & Post-Sternotomy',
    category: 'Heart failure',
    subcategory: 'Abnormal septal motion differential',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '68-year-old male with dilated cardiomyopathy, complete LBBB (QRS 164 ms), and LVEF 28%',
    medicalHistory: 'Non-ischaemic HFrEF (LVEF 28%), NYHA III on quadruple GDMT, complete LBBB (164 ms); evaluated for CRT.',
    clinicalExamination: 'BP 110/68 mmHg, HR 64 bpm, S3 gallop.',
    investigations: [{ parameter: 'PLAX/A4C 2D & M-mode', siValue: 'Rapid brief early-systolic leftward septal "twitch" ("septal flash") immediately during pre-ejection followed by late systolic apical rocking toward lateral wall' }],
    clinicalVignette:
      'In a 68-year-old man with HFrEF (LVEF 28%) and **complete LBBB (QRS 164 ms)**, echocardiography demonstrates a rapid, brief early-systolic leftward inward motion of the interventricular septum (**"septal flash"**) immediately followed by leftward-to-rightward **"apical rocking"** as the delayed lateral wall contracts late. What does **septal flash + apical rocking** represent, and how do you distinguish **LBBB septal flash** from **post-sternotomy paradoxical septal motion** and **constrictive "septal bounce"**?',
    options: [
      'A sign of irreversible septal scar predicting zero response to CRT',
      '**Classic classic mechanical dyssynchrony of true complete LBBB ("Septal Flash" + "Apical Rocking") — which strongly predicts SUPER-RESPONSE (reverse LV remodelling!) to Cardiac Resynchronisation Therapy (CRT)**! By contrast: (1) **Constrictive pericarditis** causes a **diastolic respiratory-dependent "septal bounce/shudder"** (shifting leftward on INSPIRATION); (2) **Post-cardiac surgery (pericardiotomy)** causes **anterior/paradoxical systolic septal motion WITH PRESERVED SYSTOLIC WALL THICKENING** (benign loss of anterior pericardial restraint!); and (3) **Septal MI** shows **ABSENT wall thickening**!',
      'Diagnostic of acute RV pressure overload from pulmonary embolism',
      'Always requires immediate surgical pericardiectomy',
      'Indicates post-cardiac surgery benign pericardial loss only',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Septal flash + apical rocking reflects viable early-activated septum pulling against a delayed viable lateral wall — predicting SUPER-RESPONSE to CRT (unlike akinetic scar)!',
      'Correct: Early-systolic "septal flash" + "apical rocking" = classic true LBBB dyssynchrony (predicts CRT super-response!); distinguish from inspiratory diastolic "septal bounce" (constriction), post-sternotomy paradoxical motion (preserved thickening!), and septal MI (absent thickening)!',
      'Incorrect: RV pressure overload causes systolic D-shaping flattening in PSAX, not pre-ejection LBBB septal flash + apical rocking.',
      'Incorrect: Pericardiectomy treats constrictive pericarditis, NOT LBBB HFrEF!',
      'Incorrect: Post-sternotomy motion affects the entire systolic excursion anteriorly with normal thickening and normal narrow QRS, without LBBB apical rocking.',
    ],
    correctAnswerExplanation:
      'Every echocardiographer must cleanly separate the **5 Classic Causes of Abnormal Septal Motion**:\n1. **Complete LBBB / RV Pacing ("Septal Flash" + "Apical Rocking")**: Rapid brief early-systolic leftward septal twitch before aortic valve opening + delayed lateral wall contraction pulling the apex -> **predicts CRT super-response** (remember **EchoCRT**: NEVER use dyssynchrony to justify CRT if QRS <130 ms!).\n2. **Post-Cardiac Surgery (Pericardiotomy)**: Paradoxical anterior systolic movement of the septum because the anterior pericardium was opened — **CRITICAL CLUE: SYSTOLIC WALL THICKENING IS COMPLETELY NORMAL** (unlike septal MI!).\n3. **Constrictive Pericarditis ("Septal Bounce")**: Abrupt early **diastolic** shudder/bounce shifting **leftward on INSPIRATION** (ventricular interdependence!).\n4. **RV Overload (PSAX D-Shaping)**: **Systolic D-shaping** = RV pressure overload (PH/PE); **Diastolic-only D-shaping** = RV volume overload (ASD/TR/PR).\n5. **Anterior/Septal MI**: **LOSS of systolic wall thickening** (akinesis/thinning)!',
    pathophysiology:
      'In LBBB, unopposed early septal activation contracts against a still-relaxed lateral wall (septal flash), after which delayed lateral contraction stretches the septum rightward and rocks the apex laterally (apical rocking).',
    diagnosticReasoningPathway:
      'Check systolic wall thickening first (normal = NOT MI!) -> check timing (early systole = LBBB flash; early diastole respiratory shift = constriction; entire systole post-CABG = pericardiotomy; PSAX flattening = RV overload).',
    clinicalManagementImplications:
      'Confirms true LBBB mechanical substrate predicting strong reverse remodelling with CRT (Class I for LVEF <=35%, sinus rhythm, LBBB >=150 ms) and prevents misreading post-CABG septal motion as anterior ischaemia!',
    examinationPearl:
      '5 Abnormal Septums: **LBBB = Early-Systolic Septal Flash + Apical Rocking (CRT super-responder!)**; **Post-CABG = Paradoxical Motion WITH NORMAL THICKENING**; **Constriction = Inspiratory Diastolic Septal Bounce**; **RV Pressure = Systolic D-Shape**; **Septal MI = NO Thickening**!',
    commonExaminationTrap:
      'Reporting "septal akinesis / anterior MI" on a routine post-CABG echocardiogram when the septum actually shows normal systolic thickening despite paradoxical anterior translation.',
    guidelineComparisonNotes:
      '2021 ESC Pacing & CRT Guidelines emphasise QRS >=150 ms LBBB as Class I CRT indication while acknowledging septal flash/apical rocking as physiological markers of true LBBB activation.',
    limitationsOfSingleViewOrData:
      'Septal flash/apical rocking must NEVER be used to implant CRT in narrow-QRS (<130 ms) patients (EchoCRT Class III harm!).',
    guidelineIds: ['esc-2021-pacing-crt', 'esc-2023-hf-update'],
  }),

  buildEchoExpansionQuestion({
    num: 26,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: '3D Echocardiography vs 2D Biplane Simpson LVEF — Why 3D Eliminates Geometric Assumptions & Foreshortening (CMR Agreement)',
    category: 'Echocardiography principles',
    subcategory: '3D volumetric LVEF quantification',
    difficulty: 'Foundation',
    questionType: 'Most appropriate diagnostic test',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '58-year-old female undergoing serial LVEF checks on anthracycline/trastuzumab therapy',
    medicalHistory: 'Excellent apical acoustic window; requires highest reproducibility for serial LVEF monitoring.',
    clinicalExamination: 'Normal cardiac examination, regular sinus rhythm.',
    investigations: [{ parameter: 'Modality choice', siValue: '3D full-volume TTE vs 2D biplane Simpson vs Teichholz M-mode' }],
    clinicalVignette:
      'Under the **2015 ASE/EACVI Chamber Quantification** and **2022 ESC Cardio-Oncology Guidelines**, which echocardiographic technique has the **LOWEST test–retest variability** (highest serial reproducibility!) and closest agreement with Cardiac MRI for measuring LV volumes and LVEF in patients with good acoustic windows — and which legacy linear formula is **explicitly NO LONGER RECOMMENDED**?',
    options: [
      'Teichholz M-mode formula is the most accurate method in patients with regional wall motion abnormalities',
      '**3D Transthoracic Echocardiography (3D TTE)** achieves the highest serial reproducibility (eliminating apical foreshortening and geometric assumptions!) and closest agreement with CMR — followed by **2D Biplane Method of Disks (Modified Simpson’s rule)** (with UEA contrast if >=2 segments unclear), whereas **linear M-mode Teichholz / Quinones formulas are explicitly NO LONGER RECOMMENDED** because cubing a single basal diameter causes massive errors in distorted or regionally akinetic ventricles!',
      'Visual eyeballing alone outperforms both 3D TTE and 2D biplane Simpson for serial cardio-oncology tracking',
      '3D TTE systematically overestimates LV volumes compared with Cardiac MRI',
      '2D fractional shortening (%) from PLAX is the Class I gold standard in cardio-oncology',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Teichholz cubes a single basal LV diameter assuming a symmetric ellipsoid — catastrophic errors whenever an apical/anterior MI or aneurysm is present!',
      'Correct: 3D TTE (eliminating foreshortening & geometric assumptions!) has the lowest temporal variability (~5% vs ~10% for 2D Simpson) and is Class I preferred in cardio-oncology when windows permit; Teichholz/Quinones linear LVEF is explicitly deprecated!',
      'Incorrect: Visual eyeballing has poor inter-observer reproducibility and cannot reliably detect a 10% CTRCD LVEF decline.',
      'Incorrect: Even 3D TTE slightly UNDERESTIMATES absolute LV volumes vs CMR (due to partial inclusion of LV trabeculations in echo endocardial borders), though far closer than 2D Simpson!',
      'Incorrect: Fractional shortening only assesses two basal walls (anteroseptum and inferolateral) and misses the entire mid-to-apical ventricle.',
    ],
    correctAnswerExplanation:
      'Hierarchy of Echocardiographic LVEF Quantification (**2015 ASE/EACVI** & **2022 ESC Cardio-Oncology**):\n1. **3D TTE (First-line when acoustic window & rhythm permit)**: Captures the entire true pyramidal LV volume with **NO geometric assumptions** and **NO apical foreshortening** -> lowest serial test–retest variability (~4–6% vs ~9–11% for 2D Simpson -> critical when a 10-point LVEF drop triggers chemo interruption!).\n2. **2D Biplane Simpson (Modified Method of Disks — A4C + A2C)**: Standard workhorse (add **UEA contrast** whenever >=2 contiguous segments are poorly seen!).\n3. **DEPRECATED (DO NOT USE for LVEF!)**: **Teichholz / Quinones M-mode linear formulas** (valid only for linear cavity dimensions, NEVER for LVEF!).\n*Normal ASE 2015 2D Biplane LVEF Cutoffs*: **Men >=52% (52–72%)**, **Women >=54% (54–74%)**!',
    pathophysiology:
      'Direct 3D volumetric voxel reconstruction integrates asymmetric regional aneurysms, wall motion defects, and true apex length without relying on stacked 2D ellipsoidal approximations.',
    diagnosticReasoningPathway:
      'Check acoustic window & rhythm -> if good & regular, acquire multi-beat/single-beat 3D full-volume (>=20–25 vps) -> if suboptimal, use 2D Biplane Simpson (+/- UEA contrast) -> never use Teichholz!',
    clinicalManagementImplications:
      'Reduces false-positive LVEF drops in cardio-oncology and provides accurate LVEF cutoffs for ICD (<=35%), CRT (<=35%), and VHD surgery (50%–60%).',
    examinationPearl:
      'LVEF Hierarchy: **3D TTE (Best reproducibility, Class I Cardio-Oncology!) > 2D Biplane Simpson (+/- Contrast)**; **NEVER use Teichholz M-mode**! Normal ASE 2015 2D LVEF: **>=52% Men, >=54% Women**!',
    commonExaminationTrap:
      'Using an M-mode Teichholz LVEF of 62% from a hyperdynamic base while missing an akinetic LV apex with true biplane/3D LVEF of 32%!',
    guidelineComparisonNotes:
      '2015 ASE/EACVI Chamber Quantification and 2022 ESC Cardio-Oncology Guidelines both designate 3D TTE as preferred for serial LVEF monitoring.',
    limitationsOfSingleViewOrData:
      'Multi-beat stitched 3D datasets suffer stitch artefacts in atrial fibrillation or heavy breathing — use single-beat high-volume-rate 3D or averaged 2D biplane beats in AF.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-2022-cardio-oncology'],
  }),

  buildEchoExpansionQuestion({
    num: 27,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'Heart Failure with Improved Ejection Fraction (HFimpEF — TRED-HF Trial) — Why GDMT MUST NEVER Be Withdrawn After LVEF Recovers to >50%',
    category: 'Heart failure',
    subcategory: 'HFimpEF management post-recovery',
    difficulty: 'Advanced',
    questionType: 'Clinical trial evidence',
    guidelineFramework: 'AHA/ACC',
    patientDemographics: '52-year-old male with prior non-ischaemic DCM whose LVEF recovered from 26% to 56% on quadruple GDMT',
    medicalHistory: 'Idiopathic DCM 18 months ago (LVEF 26%, LVEDD 64 mm); on sacubitril/valsartan, carvedilol, spironolactone, empagliflozin; now NYHA I with LVEF 56%, LVEDD 51 mm, NT-proBNP 80 ng/L.',
    clinicalExamination: 'BP 118/72 mmHg, HR 62 bpm, euvolaemic, feels completely cured.',
    investigations: [{ parameter: 'Repeat TTE at 18 months', siValue: 'LVEF improved from 26% -> 56% (+30% gain, now >40%); LVEDD normalised 64 -> 51 mm; GLS −17.5%' }],
    clinicalVignette:
      'A 52-year-old man with prior non-ischaemic DCM (initial LVEF 26%) has achieved full echocardiographic reverse remodelling on quadruple GDMT (**LVEF 56%**, normal LVEDD 51 mm, NYHA I, normal NT-proBNP). He asks to stop his heart failure medications now that his heart looks "cured" on echo. Based on the **TRED-HF trial** and **2022 AHA/ACC/HFSA & 2023 ESC Heart Failure Guidelines**, what is the **Class I** recommendation?',
    options: [
      'Discontinue all four heart failure drugs immediately because LVEF >50% proves permanent biological cure',
      'Stop ARNI, MRA, and SGLT2i and keep low-dose aspirin alone',
      '**CONTINUE guideline-directed medical therapy (GDMT) INDEFINITELY (Class I!)** — he has **HF with Improved EF (HFimpEF: prior LVEF <=40% now improved to >40%)**, which represents **pharmacological REMISSION rather than biological cure**! In the landmark **TRED-HF randomised trial** (Lancet 2019), phased withdrawal of HF medications in recovered DCM patients (LVEF >50%, normal NT-proBNP!) caused **~44% relapse into HFrEF within just 6 months** (vs 0% in the continued-therapy arm)!',
      'Only loop diuretics should be continued lifelong while beta-blockers and ARNI are stopped',
      'Implant a primary prevention ICD today despite LVEF 56%',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: TRED-HF proved that stopping GDMT in recovered DCM causes a catastrophic ~44% relapse rate within just 6 months!',
      'Incorrect: Aspirin is not an HF therapy, and withdrawing ARNI/BB/MRA/SGLT2i drives rapid ventricular re-dilation and LVEF collapse.',
      'Correct: HFimpEF = remission, NOT cure! Per **TRED-HF** and **2022 AHA/ACC/HFSA (Class I)**, **CONTINUE GDMT indefinitely** even when LVEF and NT-proBNP completely normalise!',
      'Incorrect: Loop diuretics are the ONE drug class that CAN be carefully down-titrated/stopped when euvolaemic — disease-modifying GDMT (ARNI/ACEi, BB, MRA, SGLT2i) MUST continue!',
      'Incorrect: Primary prevention ICD is NOT newly implanted once LVEF has recovered to 56% (>35%).',
    ],
    correctAnswerExplanation:
      'In the landmark **TRED-HF trial** (Lancet 2019), asymptomatic "recovered" DCM patients (LVEF >=50%, normal LV volumes, normal NT-proBNP!) were randomised to phased GDMT withdrawal vs continuation: **44% relapsed within 6 months** (drop in LVEF >=10% or LV dilation/NT-proBNP rise) vs **0%** in those continuing therapy! Consequently, **2022 AHA/ACC/HFSA HF Guidelines** give a **Class I (Level B-R)** mandate: **In patients with HFimpEF (baseline LVEF <=40% improving to >40%), GDMT MUST BE CONTINUED to prevent relapse of HF and LV dysfunction, even in asymptomatic patients!** (Also note: GLS often stays mildly impaired [e.g. −15% to −17%] despite LVEF 55%, confirming persistent subtle myocardial vulnerability!).',
    pathophysiology:
      'Reverse remodelling on neurohormonal blockade represents cellular remission with persistent epigenetic/fibrotic vulnerability; removing beta-adrenergic and RAS inhibition rapidly re-triggers maladaptive dilatation.',
    diagnosticReasoningPathway:
      'Confirm HFimpEF (prior <=40% -> >40%) -> check GLS & NT-proBNP -> explain "remission vs cure" -> maintain quadruple GDMT (can taper loop diuretic if euvolaemic!).',
    clinicalManagementImplications:
      'Counsel every recovered HFrEF patient proactively at follow-up echo so neither the patient nor primary care stops GDMT after seeing a "Normal LVEF 55%" report!',
    examinationPearl:
      '**TRED-HF Trial** (**HFimpEF**): Stopping GDMT after LVEF recovers to >50% causes **~44% relapse in 6 months**! **Class I Rule**: **HFimpEF = Remission, NOT Cure -> CONTINUE GDMT Indefinitely** (only loop diuretics can be tapered)!',
    commonExaminationTrap:
      'Discontinuing beta-blocker/ARNI/MRA/SGLT2i after a follow-up echo reports "Normal LV size and systolic function (LVEF 56%)".',
    guidelineComparisonNotes:
      'Both 2022 AHA/ACC/HFSA (Class I) and 2023 ESC HF Guidelines recommend continuing neurohormonal GDMT indefinitely in recovered/improved EF.',
    limitationsOfSingleViewOrData:
      'In purely reversible toxic/tachycardia/peripartum cases, specialist individualised risk discussion may occur years later, yet persistent subtle GLS or CMR LGE strongly favours lifelong therapy.',
    guidelineIds: ['aha-acc-hfsa-2022-hf', 'esc-2023-hf-update'],
    trialReferenceIds: ['tred-hf'],
  }),

  buildEchoExpansionQuestion({
    num: 28,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'Cardiac Power Output (CPO) & Echocardiographic LVOT VTI — Bedside Non-Invasive Cardiogenic Shock & Low-Flow Assessment',
    category: 'Heart failure',
    subcategory: 'LVOT VTI and shock haemodynamics',
    difficulty: 'Advanced',
    questionType: 'Diagnostic interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '69-year-old male admitted to CCU with anterior STEMI and cool extremities (BP 88/58 mmHg)',
    medicalHistory: 'Acute anterior STEMI post-PCI; oliguric, lactate 4.2 mmol/L, cool mottled skin.',
    clinicalExamination: 'BP 88/58 mmHg (MAP 68 mmHg), HR 104 bpm, bibasal crackles, cold extremities.',
    investigations: [{ parameter: 'Bedside Echo LVOT Doppler', siValue: 'LVOT diameter 2.0 cm (CSA 3.14 cm²), LVOT VTI = 9.5 cm (severely reduced! Normal 18–22 cm); SV = 30 mL; CO = 3.1 L/min; CPO = (68 × 3.1)/451 = 0.47 W (<0.6 W)' }],
    clinicalVignette:
      'In a hypotensive post-STEMI CCU patient (MAP 68 mmHg, HR 104 bpm, LVOT diameter 2.0 cm -> CSA 3.14 cm²), bedside PW Doppler in the LVOT measures an **LVOT Velocity-Time Integral (VTI) of 9.5 cm** (normal 18–22 cm), yielding stroke volume **30 mL**, cardiac output **3.1 L/min**, and **Cardiac Power Output (CPO = [MAP × CO] / 451) = 0.47 Watts**. What does **LVOT VTI <10–12 cm** and **CPO <0.6 Watts** signify?',
    options: [
      'High-output distributive septic shock with supranormal stroke volume',
      'Normal post-MI resting cardiac output requiring beta-blocker up-titration',
      '**Severe Low-Flow Cardiogenic Shock (SCAI Stage C/D)** — **LVOT VTI** (stroke distance, normal 18–22 cm; **<15 cm = low flow**, **<10–12 cm = severe shock/high mortality**) and **Cardiac Power Output (CPO <0.6 W)** are the strongest bedside haemodynamic predictors of in-hospital mortality in cardiogenic shock, guiding urgent **inotropic/vasopressor titration (noradrenaline + dobutamine/milrinone)** and **early Shock Team evaluation for mechanical circulatory support (e.g. microaxial flow pump Impella CP in STEMI cardiogenic shock per DanGer Shock!)**!',
      'Isolated severe mitral stenosis with normal stroke volume',
      'LVOT VTI is inversely proportional to stroke volume so 9.5 cm equals a huge stroke volume',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Distributive/septic shock with high output displays a HIGH LVOT VTI (>22–25 cm), not 9.5 cm!',
      'Incorrect: Beta-blockers are strictly contraindicated in acute cardiogenic shock with CPO 0.47 W and lactate 4.2 mmol/L!',
      'Correct: LVOT VTI 9.5 cm (<10–12 cm) and CPO 0.47 W (<0.6 W) confirm severe low-flow cardiogenic shock -> urgent Shock Team management (vasopressor/inotrope + MCS evaluation per DanGer Shock)!',
      'Incorrect: Stroke volume = CSA × LVOT VTI = 3.14 × 9.5 = 30 mL (severely depressed!).',
      'Incorrect: Stroke volume is DIRECTLY proportional to LVOT VTI (`SV = π(D/2)² × VTI`) — low VTI = low stroke volume!',
    ],
    correctAnswerExplanation:
      '**LVOT VTI** (measured by PW Doppler 0.5–1.0 cm proximal to the aortic valve in A5C/A3C) is the single fastest, most reliable non-invasive **stroke volume tracker** in the CCU/ICU (`SV = LVOT_CSA × LVOT_VTI`, and because `LVOT_CSA` is roughly ~3.1–3.8 cm² in most adults and stays fixed during a shock resuscitation, serial changes in LVOT VTI directly track % changes in stroke volume — e.g. **>=12–15% VTI jump during passive leg raise = fluid responsiveness!**):\n• **Normal LVOT VTI**: **18–22 cm** (SV ~60–80 mL)\n• **Low-Flow State**: **<15 cm** (SVi <35 mL/m²)\n• **Severe Cardiogenic Shock**: **<10–12 cm** + **CPO = (MAP × CO) / 451 <0.6 Watts** (SHOCK trial strongest haemodynamic predictor of mortality!).\nIn **STEMI-related cardiogenic shock** (without severe coma/RV failure), **DanGer Shock (NEJM 2024)** demonstrated significant 180-day survival benefit from microaxial flow pump (**Impella CP**) + standard care over standard care alone (noting bleeding/limb ischaemia risks), whereas routine **IABP (IABP-SHOCK II)** and routine **VA-ECMO (ECLS-SHOCK)** showed no mortality benefit!',
    pathophysiology:
      'Extensive anterior myocardial necrosis collapses forward stroke distance (LVOT VTI 9.5 cm) and hydraulic cardiac power (CPO <0.6 W), triggering systemic hypoperfusion and lactic acidosis.',
    diagnosticReasoningPathway:
      'Measure LVOT diameter (PLAX mid-systole) + LVOT VTI (A5C PW Doppler, avoiding valve-click turbulence) -> compute SV = CSA × VTI -> compute CO & CPO = (MAP × CO)/451 -> engage Shock Team if CPO <0.6 W.',
    clinicalManagementImplications:
      'Serial bedside LVOT VTI tracks real-time response to passive leg raise, inotropes, and MCS unloading without requiring immediate invasive Swan-Ganz insertion.',
    examinationPearl:
      '**LVOT VTI** = Bedside Stroke Volume Tracker (**Normal 18–22 cm**, **Low Flow <15 cm**, **Severe Shock <10–12 cm**; **>=12–15% VTI rise on Passive Leg Raise = Fluid Responsive**)! **CPO = (MAP×CO)/451 <0.6 W** = Severe Cardiogenic Shock!',
    commonExaminationTrap:
      'Placing the PW sample volume INSIDE the stenotic aortic valve jet instead of 0.5–1.0 cm proximal in the LVOT, wildly overestimating cardiac output!',
    guidelineComparisonNotes:
      '2023 ESC ACS Guidelines and 2025 ACC/AHA ACS Guidelines integrate bedside echo LVOT VTI and shock team escalation (with DanGer Shock informing Impella CP in selected STEMI shock).',
    limitationsOfSingleViewOrData:
      'In dynamic LVOT obstruction (HCM/Takotsubo) or moderate-to-severe aortic regurgitation, LVOT VTI reflects total systolic forward flow (not net effective systemic CO in severe AR — use RVOT VTI instead!).',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
    trialReferenceIds: ['danger-shock', 'iabp-shock-ii'],
  }),
];
