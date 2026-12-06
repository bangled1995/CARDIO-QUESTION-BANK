import type { CardiologyEchoQuestionRecord } from '../../../src/types/echoQuestions.ts';
import { buildEchoExpansionQuestion } from './echoExpansionHelpers.ts';

/**
 * Phase 7C Echocardiography Masterclass Expansion — Batch 06 (14 questions: ECHO-EXP-071 to ECHO-EXP-084)
 * Categories: Valvular heart disease (8 -> 30/30 = 45/45!) & RV function and pulmonary hypertension (6/11)
 */
export const ECHO_EXPANSION_BATCH_06: CardiologyEchoQuestionRecord[] = [
  buildEchoExpansionQuestion({
    num: 71,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Patient-Prosthesis Mismatch (PPM) — BMI-Adjusted EOAi Cut-Offs (ASE 2024 / VARC-3) & Pseudo-Severe PPM Pitfall',
    category: 'Valvular heart disease',
    subcategory: 'Patient-prosthesis mismatch',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '66-year-old obese male (BMI 36 kg/m², BSA 2.38 m²) 3 months post-23-mm surgical aortic bioprosthesis with normal discharge recovery',
    medicalHistory: 'Asymptomatic post-SAVR; routine 3-month baseline post-implant TTE.',
    clinicalExamination: 'BP 128/76 mmHg, HR 68 bpm, soft grade 2/6 systolic ejection murmur, normal S2.',
    investigations: [{ parameter: 'Post-SAVR Baseline TTE', siValue: 'Measured EOA = 1.68 cm²; BSA = 2.38 m² -> Calculated EOAi = 0.71 cm²/m²; Normal crisp leaflet opening, Mean gradient = 15 mmHg, DVI = 0.42, Acceleration Time = 76 ms' }],
    clinicalVignette:
      'Three months after surgical AVR with a 23-mm bioprosthesis, an asymptomatic **obese man (BMI 36 kg/m², BSA 2.38 m²)** has **measured EOA 1.68 cm²**, yielding **indexed EOAi 0.71 cm²/m²**, with **normal leaflet motion**, **mean gradient 15 mmHg**, **DVI 0.42**, and **AT 76 ms**. Under **ASE 2024 / VARC-3 guidelines**, how should **PPM** be classified in patients with **BMI >=30 kg/m²**?',
    options: [
      'Moderate-to-severe PPM because any EOAi <=0.85 cm²/m² proves severe obstruction regardless of BMI',
      '**NO SIGNIFICANT PPM (Normal for BMI >=30 kg/m²)!** Because indexing EOA to a huge adipose-inflated BSA artificially lowers EOAi ("pseudo-PPM"), **ASE 2024 & VARC-3** use **LOWER BMI-ADJUSTED EOAi THRESHOLDS** when **BMI >=30 kg/m²**: **Moderate PPM = 0.56–0.70 cm²/m²** and **Severe PPM = <=0.55 cm²/m²** (compared with **0.66–0.85** moderate and **<=0.65 cm²/m²** severe when **BMI <30 kg/m²**)! Thus `EOAi = 0.71 cm²/m²` with normal DVI (0.42), normal AT (76 ms), and normal leaflet motion is **NORMAL**!',
      'PPM should be diagnosed using predicted normal EOA divided by height squared without measuring Doppler EOA',
      'Obese patients require HIGHER EOAi thresholds (>1.00 cm²/m²) than lean patients',
      'Mean gradient 15 mmHg with DVI 0.42 proves urgent bioprosthetic thrombosis',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Applying standard lean cut-offs (`<=0.85 / <=0.65`) to obese patients (BMI >=30 kg/m²) massively over-diagnoses PPM because adipose tissue increases BSA disproportionately relative to resting cardiac output!',
      'Correct: Per **ASE 2024 & VARC-3**, for **BMI >=30 kg/m²**: **>0.70 cm²/m² = No/Mild**, **0.56–0.70 = Moderate PPM**, **<=0.55 = Severe PPM**! (For **BMI <30 kg/m²**: **>0.85 = No/Mild**, **0.66–0.85 = Moderate**, **<=0.65 = Severe**!).',
      'Incorrect: Predicted EOAi is used pre-operatively to prevent PPM and post-operatively alongside measured EOAi when low flow is suspected, but measured EOA + BMI-adjusted EOAi + DVI/AT form the core ASE 2024 post-implant framework!',
      'Incorrect: Exact opposite — obese patients (BMI >=30) use **LOWER** EOAi cut-offs (`<=0.70 / <=0.55`)!',
      'Incorrect: DVI 0.42 (>0.35), AT 76 ms (<100 ms), and crisp leaflet motion confirm completely normal prosthetic function!',
    ],
    correctAnswerExplanation:
      '**ASE 2024 Prosthetic Valve & VARC-3 BMI-Adjusted PPM Thresholds**:\n- **BMI <30 kg/m²**: Moderate PPM = `0.66–0.85 cm²/m²`; **Severe PPM = `<=0.65 cm²/m²`**.\n- **BMI >=30 kg/m²**: Moderate PPM = **`0.56–0.70 cm²/m²`**; **Severe PPM = `<=0.55 cm²/m²`**.\nWhy? Adipose tissue has much lower resting metabolic perfusion per m² than lean mass, so dividing EOA by a large BSA creates **"pseudo-PPM"**! Also check for **low-flow pseudo-PPM** (when SVi <35 mL/m² lowers measured EOA — compare against the manufacturer’s **predicted reference EOA** table!).',
    pathophysiology:
      'Excess adipose mass inflates BSA without a proportional rise in resting transvalvular cardiac output, artificially depressing EOAi when non-adjusted thresholds are applied.',
    diagnosticReasoningPathway:
      'Calculate measured EOA & EOAi -> check patient BMI (<30 vs >=30 kg/m²) -> verify normal leaflet motion, DVI (>0.35), and AT (<100 ms) -> compare to predicted reference EOAi if flow is low.',
    clinicalManagementImplications:
      'Prevents false alarm, unnecessary anticoagulation, and inappropriate re-intervention in obese post-AVR/TAVI patients with well-functioning prostheses.',
    examinationPearl:
      '**ASE 2024 / VARC-3 PPM Cut-Offs**: **BMI <30**: Moderate `0.66–0.85`, Severe `<=0.65 cm²/m²`; **BMI >=30**: Moderate **`0.56–0.70`**, Severe **`<=0.55 cm²/m²`**!',
    commonExaminationTrap:
      'Labelling an obese patient (BMI 36) with EOAi 0.71 cm²/m² and normal DVI/AT as "moderate PPM" by forgetting the BMI >=30 adjustment.',
    guidelineComparisonNotes:
      'ASE 2024 Prosthetic Valve Guidelines, VARC-3, and ESC/EACTS 2025 VHD all adopted the BMI >=30 adjusted EOAi cut-offs.',
    limitationsOfSingleViewOrData:
      'LVOT diameter measurement errors are squared in continuity EOA; always measure LVOT just proximal to the sewing ring/stent frame (outer-to-outer or inner-to-inner per valve type) and cross-check DVI.',
    guidelineIds: ['ase-2024-prosthetic-valves', 'esc-eacts-2025-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 72,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Mechanical Bileaflet Prosthetic Valve — Normal Washing Jets vs Pathological Paravalvular Regurgitation & Acoustic Shadowing Rules',
    category: 'Valvular heart disease',
    subcategory: 'Mechanical valve regurgitation',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '58-year-old male 4 years post-St Jude mechanical aortic valve replacement undergoing routine surveillance TTE',
    medicalHistory: 'Mechanical bileaflet AVR for bicuspid AS; therapeutic INR 2.4; completely asymptomatic.',
    clinicalExamination: 'BP 124/76 mmHg, HR 68 bpm, crisp metallic closing click, no diastolic murmur.',
    investigations: [{ parameter: 'Mechanical AV Colour Doppler', siValue: 'Two symmetric, short (<2 cm), narrow, low-velocity convergent regurgitant jets originating INSIDE the sewing ring at the pivot hinges in diastole; Mean gradient = 11 mmHg, DVI = 0.44, AT = 70 ms' }],
    clinicalVignette:
      'On routine surveillance TTE of an asymptomatic 58-year-old man with a St Jude bileaflet mechanical aortic valve, colour Doppler reveals **two symmetric, short, narrow, non-turbulent converging jets originating INSIDE the sewing ring at the disc pivot points** in diastole. Mean gradient is 11 mmHg, DVI 0.44, AT 70 ms. How should these jets be interpreted, and what distinguishes them from **pathological paravalvular regurgitation**?',
    options: [
      'Pathological mechanical leaflet fracture requiring emergency redo AVR',
      'Early prosthetic valve endocarditis requiring immediate vancomycin therapy',
      '**NORMAL PHYSIOLOGICAL "WASHING" (CLOSURE/HINGE) REGURGITANT JETS!** All mechanical bileaflet valves are deliberately engineered with **small, symmetric, low-momentum, non-aliased (homogeneous colour), short transvalvular washing jets originating INSIDE the sewing ring at the hinge/pivot points** to prevent stasis and thrombus formation! In contrast, **pathological paravalvular leaks** originate **OUTSIDE the sewing ring**, are **asymmetric, eccentric, turbulent (mosaic aliasing), broad/long**, and often accompany haemolytic anaemia (raised LDH, low haptoglobin, schistocytes)!',
      'Bioprosthetic valves also require prominent hinge washing jets to prevent thrombosis',
      'Any colour Doppler regurgitation detected on a mechanical valve requires urgent TOE',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Mechanical leaflet fracture produces catastrophic torrential transvalvular regurgitation and acute cardiogenic shock, NOT tiny symmetric hinge jets!',
      'Incorrect: Normal symmetric intra-ring hinge jets in an afebrile patient with normal gradients are 100% physiological!',
      'Correct: **Physiological mechanical washing jets** = **symmetric, short, narrow, homogeneous colour, INSIDE the sewing ring at hinge points** (designed to wash pivot recesses free of clot!); **pathological PVL** = **OUTSIDE the sewing ring, eccentric, mosaic turbulent, wider/longer**!',
      'Incorrect: Normal **bioprosthetic** tissue valves should have **NO** (or trivial tiny central) regurgitation — unlike mechanical valves, they do NOT have engineered hinge washing jets!',
      'Incorrect: Recognising normal physiological mechanical washing jets on TTE avoids unnecessary invasive TOEs!',
    ],
    correctAnswerExplanation:
      'Every cardiologist must recognise **physiological mechanical valve washing jets** (**ASE 2024**):\n- **Bileaflet mechanical valves (St Jude, On-X, Carbomedics)**: Characteristically show **2–3 small, symmetric, short, narrow, non-turbulent jets** arising **INSIDE the sewing ring** at the leaflet pivot/hinge zones (preventing pivot thrombosis).\n- **Tilting-disc valves (Medtronic-Hall)**: Often show a small central washing jet around the central guide strut.\n- **Red Flags for Pathological Regurgitation**: Jet originating **OUTSIDE the sewing ring (paravalvular)**, **eccentric wall-hugging mosaic turbulence**, progressive **increase in serial gradient** (increased transvalvular forward flow!), **new LV/LA dilatation**, **unexplained haemolytic anaemia** (elevated LDH, undetectable haptoglobin, reticulocytosis), or **rocking prosthesis (>15°)** (dehiscence -> emergency surgery!).',
    pathophysiology:
      'Engineered micro-clearances at mechanical leaflet hinges allow controlled high-shear diastolic flushing that prevents stagnation and fibrin thrombus accumulation around pivot sockets.',
    diagnosticReasoningPathway:
      'Confirm jet location (inside vs outside sewing ring), symmetry, turbulence/mosaicism, Doppler forward gradients/DVI, and clinical context (haemolysis/fever/symptoms) -> reassure if classic washing jets; order TOE if outside ring or suspicious.',
    clinicalManagementImplications:
      'Prevents false-positive endocarditis/PVL alarms while maintaining vigilance for true paravalvular dehiscence or mechanical disc sticking.',
    examinationPearl:
      '**Mechanical Valve Washing Jets**: **Symmetric, short, non-mosaic, INSIDE the sewing ring at pivot hinges** = NORMAL! **OUTSIDE sewing ring + eccentric mosaic + haemolysis/rocking** = **PATHOLOGICAL PVL / DEHISCENCE**!',
    commonExaminationTrap:
      'Reporting normal bilateral hinge washing jets on a St Jude mechanical valve as "moderate paravalvular regurgitation" and alarming the patient/surgical team.',
    guidelineComparisonNotes:
      'ASE 2024 Prosthetic Valve Guidelines illustrate exact normal washing jet signatures for every major mechanical valve model.',
    limitationsOfSingleViewOrData:
      'Because mechanical prostheses cast strong acoustic shadows (especially into the LA for mitral prostheses), normal TTE colour Doppler NEVER excludes pathological mitral PVL when clinical suspicion or high VTI ratio/haemolysis exists — order TOE!',
    guidelineIds: ['ase-2024-prosthetic-valves', 'esc-eacts-2025-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 73,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Severe Aortic Regurgitation — Asymptomatic Surgical Triggers (LVESD, LVESDi, LVEF) in ESC/EACTS 2025 vs ACC/AHA 2020',
    category: 'Valvular heart disease',
    subcategory: 'Asymptomatic aortic regurgitation surgical timing',
    difficulty: 'Advanced',
    questionType: 'Management and clinical decision-making',
    guidelineFramework: 'ESC',
    patientDemographics: '51-year-old small-framed female (BSA 1.54 m²) with asymptomatic chronic severe bicuspid aortic regurgitation',
    medicalHistory: 'Chronic severe AR followed every 6 months; denies dyspnoea or reduced exercise capacity; normal exercise tolerance test.',
    clinicalExamination: 'BP 134/52 mmHg, HR 64 bpm, bounding pulses, grade 3/4 holodiastolic decrescendo murmur.',
    investigations: [{ parameter: 'Serial AR Surveillance TTE', siValue: 'Severe AR (VC 0.72 cm, EROA 0.36 cm², holodiastolic descending aortic flow reversal); LVEF = 56%; LVESD = 41 mm -> Indexed LVESDi = 41 / 1.54 = 26.6 mm/m² (increased from 22.8 mm/m² 1 year ago)' }],
    clinicalVignette:
      'A small-framed 51-year-old woman (**BSA 1.54 m²**) with asymptomatic chronic severe AR has **LVEF 56%** and **absolute LVESD 41 mm**, which translates to an **indexed LVESDi of 26.6 mm/m²** (up from 22.8 mm/m² a year earlier). Why is **indexing LVESD to BSA (LVESDi)** critical here, and what are the **ESC/EACTS 2025 & ACC/AHA Class I/IIa surgical thresholds** for **asymptomatic severe chronic AR**?',
    options: [
      'Defer surgery until absolute LVESD exceeds 50 mm regardless of patient body size',
      'Defer surgery until LVEF falls below 40% to avoid early prosthetic exposure',
      'Prescribe lifelong ACE inhibitors as curative therapy instead of surgery',
      '**REFER FOR SURGICAL AVR/REPAIR (Class I)!** Per **ESC/EACTS 2025 VHD Guidelines**, Class I triggers for surgery in **asymptomatic severe chronic AR** are: **(1) LVEF <=50%**, OR **(2) LVESD >50 mm**, OR **(3) INDEXED LVESDi >25 mm/m²** (with **Class IIa** even at **LVESDi >20 mm/m²** or **LVEF <=55%** in low-surgical-risk patients)! Failing to index LVESD in small-statured patients (especially women!) misses severe eccentric LV dilatation (`41 mm` looks "under 50 mm", yet `26.6 mm/m²` ALREADY breaches the >25 mm/m² Class I trigger)!',
      'Only LVEDD >75 mm is used to time surgery in asymptomatic severe AR',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Waiting for unindexed LVESD >50 mm in a small woman (BSA 1.54 m²) would wait until LVESDi reaches a catastrophic 32.5 mm/m² with irreversible myocardial fibrosis!',
      'Incorrect: Waiting for LVEF <40% causes permanent post-operative LV dysfunction and markedly higher mortality — Class I trigger is **LVEF <=50%** (and Class IIa at **<=55%** in low-risk patients)!',
      'Incorrect: Vasodilators do NOT prevent LV dilatation or delay surgery in asymptomatic normotensive chronic severe AR!',
      'Correct: **LVESDi >25 mm/m²** (here `26.6 mm/m²`!) is a **Class I** surgical trigger in asymptomatic severe AR (alongside **LVESD >50 mm** and **LVEF <=50%**; **Class IIa** for **LVESDi >20 mm/m²** or **LVEF <=55%** in low surgical risk)!',
      'Incorrect: **LVESD / LVESDi** (end-SYSTOLIC dimension — reflecting contractility + afterload!) predicts post-op survival far more reliably than LVEDD!',
    ],
    correctAnswerExplanation:
      'Timing surgery in **asymptomatic chronic severe AR** prevents irreversible LV myocardial fibrosis (**ESC/EACTS 2025 & ACC/AHA 2020**):\n- **Class I Triggers**:\n  - Symptoms (any NYHA II–IV, angina, or exercise intolerance)\n  - **LVEF <=50%** (ACC/AHA: **<=55%** is already Class I!)\n  - **LVESD >50 mm** OR **Indexed LVESDi >25 mm/m²** (CRITICAL in women and small adults!)\n- **Class IIa Earlier Low-Risk Triggers (ESC 2025)**: **LVESDi >20 mm/m²** (or **LVESVi >45 mL/m²**) or **LVEF <=55%** when surgical risk is low (especially if valve-sparing repair is feasible!).\n- **Always remember**: Measure **LVESD** strictly perpendicular to the LV long axis in **PLAX at mitral leaflet tips**, and **ALWAYS divide by BSA**!',
    pathophysiology:
      'Combined volume and pressure overload in chronic AR drives eccentric hypertrophy; once end-systolic dimension rises past 25 mm/m² (or LVEF dips below 50–55%), irreversible interstitial fibrosis begins impairing post-operative recovery.',
    diagnosticReasoningPathway:
      'Confirm severe AR -> verify true asymptomatic status -> measure LVEF, LVESD, and **LVESDi (= LVESD / BSA)** -> check ascending aortic size -> refer promptly if LVEF <=50–55%, LVESD >50 mm, or LVESDi >25 mm/m² (>20 mm/m² low risk).',
    clinicalManagementImplications:
      'Correcting sex- and body-size-related under-referral by systematically indexing LVESD to BSA saves women and smaller patients from delayed surgery and irreversible heart failure.',
    examinationPearl:
      '**Asymptomatic Severe AR Surgical Triggers**: **LVEF <=50%** (ACC/AHA **<=55%** Class I; ESC **<=55%** Class IIa), **LVESD >50 mm**, OR **INDEXED LVESDi >25 mm/m²** (Class IIa **>20 mm/m²** in low risk)! ALWAYS index LVESD to BSA!',
    commonExaminationTrap:
      'Seeing LVESD 41 mm and reassuring a small-framed woman (BSA 1.54 m²) without calculating LVESDi = 26.6 mm/m² (already past the Class I surgical threshold!).',
    guidelineComparisonNotes:
      'ACC/AHA 2020 elevated LVEF <=55% to Class I, whereas ESC/EACTS 2025 uses LVEF <=50% & LVESDi >25 mm/m² (Class I) and LVEF <=55% & LVESDi >20 mm/m² (Class IIa in low risk).',
    limitationsOfSingleViewOrData:
      'Linear PLAX LVESD can miss asymmetric remodelling; 3D echo or cardiac MRI LVESVi (>45 mL/m²) and regurgitant fraction (>33–40%) add strong prognostic precision.',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd', 'ase-2017-native-regurgitation'],
  }),

  buildEchoExpansionQuestion({
    num: 74,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Severe Native Pulmonary Stenosis — Echo Peak Gradient Severity Thresholds & Balloon Valvuloplasty Indications',
    category: 'Congenital heart disease',
    subcategory: 'Pulmonary valve stenosis',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '22-year-old asymptomatic female with congenital valvular pulmonary stenosis and normal RV function',
    medicalHistory: 'Congenital valvular PS diagnosed in childhood; active university student with no syncope or dyspnoea.',
    clinicalExamination: 'BP 112/68 mmHg, HR 66 bpm, harsh grade 4/6 crescendo-decrescendo systolic ejection murmur at upper left sternal edge with wide split S2.',
    investigations: [{ parameter: 'RVOT / PV CW Doppler', siValue: 'Doming pliable trileaflet pulmonary valve in PSAX; CW peak transpulmonary velocity = 4.2 m/s (Peak instantaneous gradient = 71 mmHg); Mild RV hypertrophy (RV free wall 7 mm); Normal TAPSE 23 mm; Mild PR' }],
    clinicalVignette:
      'An asymptomatic 22-year-old woman with a **doming pliable congenital pulmonary valve** has a **CW peak transpulmonary velocity of 4.2 m/s** (**peak instantaneous gradient 71 mmHg**), mild RV hypertrophy, normal RV systolic function, and mild PR. Under **ASE & ESC 2020 ACHD Guidelines**, how is **native valvular pulmonary stenosis** graded by echo, and what is the **first-line treatment**?',
    options: [
      '**SEVERE VALVULAR PULMONARY STENOSIS (Peak velocity >4.0 m/s / Peak instantaneous gradient >64 mmHg)!** Grading cut-offs are: **Mild** (`Vmax <3.0 m/s`, peak gradient `<36 mmHg`), **Moderate** (`3.0–4.0 m/s`, `36–64 mmHg`), **SEVERE** (`>4.0 m/s`, **`>64 mmHg`**)! Because peak gradient exceeds **64 mmHg** on a pliable non-dysplastic doming valve, **PERCUTANEOUS BALLOON PULMONARY VALVULOPLASTY (BPV)** is **Class I first-line treatment** even in asymptomatic patients!',
      'Moderate pulmonary stenosis because peak gradient must exceed 100 mmHg for severe grading',
      'Surgical mechanical pulmonary valve replacement is first-line for all congenital doming pulmonary stenosis',
      'Beta-blockers alone cure valvular pulmonary stenosis',
      'Noonan syndrome dysplastic pulmonary valves respond even better to balloon valvuloplasty than classic doming valves',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: **Severe PS** = **Peak velocity >4.0 m/s (Peak gradient >64 mmHg)**! For a pliable doming valve with peak gradient >64 mmHg (even asymptomatic!), **Balloon Pulmonary Valvuloplasty (BPV)** is **Class I first-line**!',
      'Incorrect: Severe PS threshold is **>4.0 m/s (>64 mmHg)** — remember the clean square numbers: **3 m/s = 36 mmHg (moderate)**, **4 m/s = 64 mmHg (severe)**!',
      'Incorrect: Surgical valve replacement is reserved for **dysplastic valves (e.g. Noonan syndrome)**, subvalvular/supravalvular PS, or severe coexistent PR — NOT classic pliable doming valvular PS where BPV is curative!',
      'Incorrect: Beta-blockers cannot relieve fixed valvular obstruction (though they help dynamic infundibular spasm).',
      'Incorrect: **Dysplastic Noonan syndrome** pulmonary valves have thick myxomatous non-fused leaflets that respond **POORLY** to balloon valvuloplasty and often require surgical valvectomy/valvuloplasty!',
    ],
    correctAnswerExplanation:
      '**Valvular Pulmonary Stenosis (PS) Echo Grading (ASE / ESC 2020 ACHD)**:\n- **Mild**: Peak velocity `<3.0 m/s` (`Peak gradient <36 mmHg`)\n- **Moderate**: `3.0–4.0 m/s` (`36–64 mmHg`)\n- **Severe**: **`>4.0 m/s` (`>64 mmHg`)**\n**Treatment (ESC 2020 ACHD)**:\n- **Balloon Pulmonary Valvuloplasty (BPV)** is **Class I first-line** for **severe valvular PS (>64 mmHg)** (even if asymptomatic!) or symptomatic moderate PS when the valve is **pliable and doming**.\n- **Important Caveat**: Always distinguish **valvular doming PS** from **subvalvular (infundibular / double-chambered RV)**, **supravalvular**, and **Noonan dysplastic PS** (thickened non-doming immobile cusps -> responds poorly to BPV -> often requires surgery!). Also remember: in **severe PS**, you **CANNOT** equate RVSP (from TR jet) with PASP — `PASP = RVSP − PV peak gradient`!',
    pathophysiology:
      'Commissural fusion of a pliable congenital pulmonary valve restricts systolic opening, causing compensatory concentric RV hypertrophy and post-stenotic main pulmonary artery dilatation.',
    diagnosticReasoningPathway:
      'Identify level of obstruction (subvalvular vs valvular doming vs dysplastic vs supravalvular) + measure peak CW velocity (>4.0 m/s = >64 mmHg severe) + assess RVH/RV function/PR -> refer for BPV.',
    clinicalManagementImplications:
      'Percutaneous BPV achieves durable lifelong gradient reduction in >90% of pliable doming PS cases with very low morbidity.',
    examinationPearl:
      '**Pulmonary Stenosis Echo Cut-Offs**: **<3 m/s (<36 mmHg)** Mild, **3–4 m/s (36–64 mmHg)** Moderate, **>4 m/s (>64 mmHg)** **SEVERE** -> **Balloon Valvuloplasty (Class I)** for pliable doming valves! Never equate RVSP = PASP in PS!',
    commonExaminationTrap:
      'Reporting "severe pulmonary hypertension (PASP 85 mmHg)" from a TR jet in a patient with severe valvular pulmonary stenosis (PV gradient 70 mmHg -> true PASP is normal at ~15 mmHg!).',
    guidelineComparisonNotes:
      'ESC 2020 ACHD and AHA/ACC 2018 ACHD Guidelines both define severe PS as >4.0 m/s (>64 mmHg) and endorse BPV as first-line for pliable valves.',
    limitationsOfSingleViewOrData:
      'In severe RV dysfunction, low cardiac output can reduce transpulmonary velocity despite severe stenosis; also watch for dynamic infundibular spasm immediately post-BPV.',
    guidelineIds: ['esc-2020-achd', 'aha-acc-2018-achd'],
  }),

  buildEchoExpansionQuestion({
    num: 75,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Mitral Valve Repair Durability & Post-Repair Echo Pitfall — Systolic Anterior Motion (SAM) Immediately After Surgical Mitral Annuloplasty',
    category: 'Valvular heart disease',
    subcategory: 'Post-mitral repair SAM complication',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '59-year-old male coming off cardiopulmonary bypass after surgical Barlow mitral valve repair (32-mm rigid ring) with sudden hypotension',
    medicalHistory: 'Severe Barlow bileaflet MR repaired with posterior leaflet height reduction and complete annuloplasty ring; weaning off CPB on low-dose adrenaline infusion.',
    clinicalExamination: 'BP drops to 74/42 mmHg, HR 118 bpm, rising PA pressures as CPB flow is weaned.',
    investigations: [{ parameter: 'Intraoperative TOE (ME LAX 135°)', siValue: 'Hyperdynamic underfilled LV; Tall residual posterior leaflet pushing coaptation line anteriorly toward the basal septum (C-sept distance 19 mm); Prominent SAM of anterior mitral leaflet causing dynamic LVOT peak gradient 78 mmHg + severe posteriorly directed MR' }],
    clinicalVignette:
      'While weaning off cardiopulmonary bypass after surgical mitral valve repair for Barlow disease, a 59-year-old man becomes hypotensive (74/42 mmHg, HR 118 bpm) on adrenaline infusion. Intraoperative TOE (ME LAX 135°) reveals a **hyperdynamic, underfilled LV**, **short C-sept distance (19 mm)**, **SAM of the anterior mitral leaflet** generating a **78 mmHg dynamic LVOT gradient**, and **severe posteriorly directed MR**. What is the **IMMEDIATE FIRST-LINE physiological management** before deciding whether to return to bypass?',
    options: [
      'Increase adrenaline/inotropes and give intravenous nitroglycerin to lower blood pressure',
      'Give aggressive intravenous frusemide to shrink LV cavity volume further',
      '**STOP inotropes (adrenaline), VOLUME LOAD the LV (increase preload), give pure alpha-agonist VASOPRESSOR (phenylephrine/noradrenaline to raise afterload), and SLOW heart rate with IV BETA-BLOCKER (esmolol)!** Post-repair SAM occurs when a **small/hyperdynamic/underfilled LV** combines with **excess residual posterior leaflet height (>15 mm)**, **undersized rigid ring**, or **short C-sept distance (<25 mm)**! Over 80% of acute post-CPB SAM resolves completely with **medical haemodynamic optimisation (preload UP, afterload UP, contractility/HR DOWN)** — only persistent SAM despite optimal loading requires returning to CPB for surgical revision (posterior leaflet shortening/sliding plasty or larger ring)!',
      'Insert an intra-aortic balloon pump (IABP) immediately',
      'Post-repair SAM only ever resolves by immediate mechanical mitral valve replacement',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Inotropes (adrenaline/dobutamine) and vasodilators (nitroglycerin) **CATASTROPHICALLY WORSEN SAM** by making the LV smaller, faster, and more hypercontractile!',
      'Incorrect: Diuretics reduce preload, shrinking the LV cavity and worsening SAM!',
      'Correct: **Post-Mitral Repair SAM First-Line Rescue**: **STOP inotropes**, **GIVE VOLUME (preload UP)**, **PHENYLEPHRINE (afterload UP)**, and **ESMOLOL (HR/contractility DOWN)**! Reassess on TOE — only refractory SAM needs return to CPB!',
      'Incorrect: **IABP lowers afterload**, which **WORSENS dynamic LVOTO/SAM**!',
      'Incorrect: Most post-repair SAM resolves medically; if structural surgical revision is needed, sliding posterior leaflet plasty, Alfieri edge-to-edge stitch, or upsizing the ring preserves the repair without MVR!',
    ],
    correctAnswerExplanation:
      '**Post-Mitral Repair SAM** occurs in ~4–8% of degenerative repairs (especially **Barlow disease**). **Pre-Bypass Echo Predictors**: Tall posterior leaflet (**>15 mm**), **short C-sept distance (<25 mm)** (distance from coaptation point to septum), small hyperdynamic LV, basal septal bulge, narrow aorto-mitral angle (<120°), and **undersized rigid annuloplasty ring**.\n**Stepwise Intraoperative TOE Management**:\n1. **Immediate Medical Optimisation (resolves ~80–85%!)**: **Stop inotropes/vasodilators**, **increase preload (volume loading)**, **increase afterload (phenylephrine)**, **reduce HR/contractility (IV beta-blocker / esmolol)**, and **eliminate pacing tachycardia**.\n2. **Re-test on TOE** (including gentle stress/isoprenaline check if borderline): If SAM + LVOT gradient (>50 mmHg) or >mild MR persists despite optimal loading -> **return to CPB** for surgical correction (sliding plasty / posterior leaflet resection / Alfieri stitch / upsizing ring)!',
    pathophysiology:
      'Anterior displacement of the mitral coaptation point into the LVOT path allows systolic ejection drag forces to sweep the elongated anterior leaflet against the septum, obstructing outflow and distorting leaflet coaptation (causing posterior eccentric MR).',
    diagnosticReasoningPathway:
      'Hypotension post-MV repair -> immediate ME LAX & Deep TG TOE -> identify SAM + LVOT dagger jet + posterior MR -> reverse loading conditions (volume + phenylephrine + beta-blocker, stop inotropes) -> re-evaluate on TOE before re-clamping.',
    clinicalManagementImplications:
      'Immediate intraoperative TOE recognition prevents lethal spiral from reflexive adrenaline escalation and avoids unnecessary valve replacement.',
    examinationPearl:
      '**Post-MV Repair SAM Rescue**: **STOP inotropes/IABP/nitrates** -> **VOLUME UP + PHENYLEPHRINE (afterload UP) + ESMOLOL (HR/inotropy DOWN)**! Pre-op predictors: **Posterior leaflet >15 mm**, **C-sept <25 mm**, **small hyperdynamic LV**!',
    commonExaminationTrap:
      'Reflexively cranking up adrenaline/noradrenaline-inotropes or inserting an IABP for post-bypass hypotension without checking TOE for SAM — accelerating haemodynamic collapse!',
    guidelineComparisonNotes:
      'ASE/SCA Perioperative TOE Guidelines and ESC/EACTS 2025 VHD endorse mandatory post-bypass TOE surveillance for SAM and residual MR.',
    limitationsOfSingleViewOrData:
      'Deep transgastric long-axis or transgastric LAX alignment is required on TOE for accurate parallel CW Doppler alignment of the LVOT gradient (ME LAX alone is near-perpendicular!).',
    guidelineIds: ['esc-eacts-2025-vhd', 'ase-2017-native-regurgitation'],
  }),

  buildEchoExpansionQuestion({
    num: 76,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Acute Severe Mitral Regurgitation (Papillary Muscle Rupture) — Why Colour Doppler Underestimates Severity & Emergent Echo Red Flags',
    category: 'Valvular heart disease',
    subcategory: 'Acute severe mitral regurgitation',
    difficulty: 'Advanced',
    questionType: 'Emergency and acute management',
    guidelineFramework: 'ESC',
    patientDemographics: '69-year-old male 4 days after late-presenting inferior STEMI developing abrupt flash pulmonary oedema and cardiogenic shock',
    medicalHistory: 'Late-presenting inferior STEMI (occluded dominant RCA) treated with delayed PCI; sudden hypoxic respiratory failure and BP 78/50 mmHg on day 4.',
    clinicalExamination: 'BP 78/50 mmHg, HR 126 bpm, cold mottled peripheries, bilateral pulmonary crackles, surprisingly SOFT early systolic murmur (barely grade 1–2/6!).',
    investigations: [{ parameter: 'Bedside Emergency TTE', siValue: 'Hyperdynamic LV (LVEF 66%) with inferior basal akinesia; Normal-sized LA (LAVI 29 mL/m²); Flail posterior mitral leaflet with a mobile echogenic papillary muscle head whipping into the LA in systole; Eccentric colour jet appears deceptively SMALL; CW MR envelope is dense, triangular, early-peaking ("V-wave cut-off") with low peak velocity 3.2 m/s' }],
    clinicalVignette:
      'Four days after a late-presenting inferior STEMI, a 69-year-old man crashes into cardiogenic shock (78/50 mmHg, HR 126 bpm) with **barely audible soft systolic murmur**. Bedside TTE shows a **hyperdynamic LV (EF 66%)**, **normal-sized LA**, a **mobile papillary muscle head prolapsing into the LA**, a **deceptively SMALL eccentric colour jet**, and a **dense triangular early-peaking CW MR jet (peak velocity only 3.2 m/s)**. Why are BOTH the **murmur AND colour jet deceptively small**, which **papillary muscle ruptures far more often**, and what is the **definitive treatment**?',
    options: [
      'A small colour jet and low peak velocity (3.2 m/s) prove the MR is only mild — manage conservatively with fluids',
      'The anterolateral papillary muscle ruptures 10 times more often because it has a single coronary blood supply',
      'Emergency percutaneous M-TEER is strictly contraindicated in all high-risk acute post-MI MR patients',
      'Intravenous beta-blockers should be loaded immediately to slow the heart rate',
      '**POSTEROMEDIAL PAPILLARY MUSCLE RUPTURE (single coronary supply from PDA — ruptures 6–12x more often than dual-supplied anterolateral [LAD + LCx]!) causing ACUTE SEVERE MR!** Because the **normal-sized, non-compliant LA** instantly hits sky-high systolic V-wave pressure (50–70 mmHg) while LV systolic pressure drops in shock (78 mmHg), the **LV–LA systolic pressure gradient collapses rapidly** — producing a **QUIET/ABSENT murmur**, a **deceptively SMALL low-momentum colour jet**, and a **low-velocity triangular CW "V-wave cut-off" envelope**! Immediate **vasodilator/IABP/MCS afterload reduction + EMERGENCY SURGICAL MVR** (or salvage M-TEER in prohibitive surgical risk) is life-saving!',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: Classic fatal ICU trap — in **acute severe MR**, rapid LV–LA pressure equalisation makes BOTH the murmur AND the colour Doppler jet look deceptively small!',
      'Incorrect: Exact opposite! The **POSTEROMEDIAL** papillary muscle has a **SINGLE blood supply (PDA — usually RCA, sometimes LCx)** and ruptures **6–12x MORE OFTEN** than the **ANTEROLATERAL** papillary muscle (which enjoys **DUAL supply from LAD + LCx**)!',
      'Incorrect: While **emergency cardiac surgery (usually MVR)** is the gold-standard definitive therapy, **salvage M-TEER** is increasingly supported by ESC 2023 ACS / 2025 VHD guidelines in prohibitive-risk or refractory shock patients!',
      'Incorrect: Beta-blockers are **CONTRAINDICATED** in cardiogenic shock with acute papillary muscle rupture — afterload reduction (nitroprusside if BP tolerates, IABP/Impella) + urgent surgery is required!',
      'Correct: **Posteromedial papillary muscle** (single PDA supply) -> acute MR into a **small stiff LA** -> instant LA–LV pressure equalisation -> **quiet murmur + small colour jet + low-velocity triangular V-wave cut-off CW jet + hyperdynamic LV** -> **emergent afterload unloading (IABP/vasodilators) + EMERGENCY SURGERY**!',
    ],
    correctAnswerExplanation:
      '**Acute Papillary Muscle Rupture (Post-MI Mechanical Complication)** is an echo emergency (**ESC 2023 ACS / ACC-AHA 2025 ACS / ESC 2025 VHD**):\n1. **Anatomy**: **Posteromedial** papillary muscle ruptures **6–12× more often** (single blood supply from **PDA** in inferior/posterior MI) vs **anterolateral** (dual supply from **LAD + LCx**).\n2. **Why TTE & Auscultation Mislead**: A **normal-sized, non-compliant LA** + systemic hypotension causes **near-instant LV–LA pressure equalisation** -> **soft/absent murmur (up to 50%!)**, **small eccentric Coanda colour jet**, and **low-velocity triangular CW "V-wave cut-off" sign**! Always inspect for a **hyperdynamic LV**, **flail leaflet with mobile echogenic papillary muscle head whipping into the LA**, and perform **immediate bedside TOE** if TTE windows are suboptimal!\n3. **Management**: Urgent **afterload reduction** (IV nitroprusside if BP allows, **IABP** / mechanical circulatory support) + **EMERGENCY SURGICAL MVR** (salvage M-TEER only if prohibitive surgical risk)!',
    pathophysiology:
      'Transmural infarction of the single-supply posteromedial papillary muscle causes complete/partial avulsion 2–7 days post-MI, dumping massive regurgitant flow into a small non-compliant LA and collapsing forward cardiac output.',
    diagnosticReasoningPathway:
      'Post-MI shock + hyperdynamic LV + normal LA size -> actively hunt for flail leaflet/ruptured papillary head (do immediate TOE if unclear!) + look for triangular CW V-wave cut-off -> activate emergency Heart Team/surgery + IABP!',
    clinicalManagementImplications:
      'Untreated acute papillary muscle rupture carries >80% 48-hour mortality; immediate surgical MVR + IABP stabilisation cuts mortality dramatically.',
    examinationPearl:
      '**Acute Post-MI Papillary Muscle Rupture**: **Posteromedial** (single PDA supply!) -> **Hyperdynamic LV + Small LA + Quiet murmur + Small colour jet + Triangular V-wave cut-off CW jet** -> **Do TOE if unsure -> IABP + EMERGENCY SURGERY**!',
    commonExaminationTrap:
      'Excluding severe MR in a post-inferior STEMI patient in flash pulmonary oedema because the colour Doppler jet looks small and the systolic murmur is soft!',
    guidelineComparisonNotes:
      'ESC 2023 ACS, ACC/AHA 2025 ACS, and ESC/EACTS 2025 VHD uniformly stress hyperdynamic LV + immediate TOE + IABP/MCS + emergent surgery for papillary muscle rupture.',
    limitationsOfSingleViewOrData:
      'Intubated ICU patients often have poor transthoracic windows; immediate bedside TOE has near-100% sensitivity for papillary muscle rupture.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs', 'esc-eacts-2025-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 77,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Mitral-Aortic Intervalvular Fibrosa (MAIVF) Pseudoaneurysm & Anterior Mitral Leaflet Aneurysm — Echo Signs in Aortic Valve Endocarditis',
    category: 'Infective endocarditis',
    subcategory: 'Perivalvular complications of aortic IE',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '62-year-old male with Staphylococcus aureus aortic valve endocarditis, new PR prolongation (240 ms), and persistent fever on day 6 of antibiotics',
    medicalHistory: 'Native bicuspid aortic valve IE (MSSA); worsening dyspnoea and new first-degree AV block on daily ECG.',
    clinicalExamination: 'BP 110/52 mmHg, HR 104 bpm, fever 38.6°C, diastolic decrescendo murmur plus new holosystolic apical murmur.',
    investigations: [{ parameter: 'TOE ME LAX (130°) & Colour Doppler', siValue: 'Pulsatile echo-free cavity posterior to aortic root between aortic annulus and anterior mitral leaflet base that EXPANDS in systole and COLLAPSES in diastole with turbulent colour flow entering from the LVOT; Additional saccular outpouching on the ventricular surface of the anterior mitral leaflet with perforation jet into the LA' }],
    clinicalVignette:
      'On day 6 of antibiotic therapy for MSSA aortic valve endocarditis, a 62-year-old man develops **new PR prolongation (240 ms)** and a new systolic apical murmur. TOE (ME LAX 130°) shows a **pulsatile echo-free space between the posterior aortic root and the base of the anterior mitral leaflet that EXPANDS in systole and COLLAPSES in diastole with colour flow**, plus a **perforated saccular outpouching of the anterior mitral leaflet**. What are these two lesions and what is the **urgency of surgery**?',
    options: [
      'Benign Lambl excrescence and aortic sinus of Valsalva variation — continue medical therapy for 6 weeks',
      '**MITRAL-AORTIC INTERVALVULAR FIBROSA (MAIVF) PSEUDOANEURYSM + SECONDARY ("KISSING LESION") ANTERIOR MITRAL LEAFLET ANEURYSM WITH PERFORATION!** The avascular **MAIVF** sits directly between the non-/left coronary aortic cusps and the base of the anterior mitral leaflet — making it uniquely vulnerable to aortic IE invasion! Unlike a closed thick-walled **abscess** (non-pulsatile, NO colour flow), a **MAIVF pseudoaneurysm** shows **pulsatile systolic expansion, diastolic collapse, and turbulent colour flow** communicating with the LVOT/aorta! Simultaneously, the infected aortic regurgitant jet strikes the anterior mitral leaflet, seeding a **mitral leaflet aneurysm/perforation**! Per **ESC 2023 IE Guidelines**, locally uncontrolled infection (abscess/pseudoaneurysm/fistula/new AV block) mandates **URGENT SURGERY (within 3–5 days, or emergency <24h if shock/refractory pulmonary oedema)**!',
      'Left atrial appendage dilatation mimicking a posterior aortic cavity',
      'Isolated mitral annular calcification requiring no surgical intervention',
      'Abscesses always show vigorous pulsatile systolic expansion with colour Doppler flow inside them',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: A pulsatile perivalvular cavity with colour flow + anterior mitral perforation + new AV block represents **life-threatening locally uncontrolled invasive IE**!',
      'Correct: **MAIVF pseudoaneurysm** = pulsatile **systolic expansion + diastolic collapse + colour flow** between aortic root & anterior MV base (whereas closed **abscess** = thickened non-pulsatile echolucent/echodense wall WITHOUT flow); AR jet causes **"kissing" anterior mitral leaflet aneurysm/perforation** -> **URGENT SURGERY (Class I, ESC 2023)**!',
      'Incorrect: The LAA lies lateral to the pulmonary artery/mitral annulus, NOT between the posterior aortic root and anterior mitral leaflet base!',
      'Incorrect: MAC is dense, static posterior annular calcium, never a pulsatile systolic-expanding cavity.',
      'Incorrect: Exact opposite! A closed **abscess** is thick-walled and has **NO internal colour Doppler flow**; once it communicates with the LVOT/aorta and shows **pulsatile systolic expansion + colour flow**, it is a **PSEUDOANEURYSM**!',
    ],
    correctAnswerExplanation:
      'In **aortic valve infective endocarditis**, direct downward spread and infected AR jets produce classic destructive complications (**ESC 2023 IE Guidelines**):\n1. **Aortic Root Abscess**: Thickened (>10 mm), non-homogeneous perivalvular area WITHOUT colour flow communication (often heralded by **new PR prolongation / AV block** from membranous septal invasion!).\n2. **MAIVF Pseudoaneurysm**: Pulsatile echo-free cavity in the avascular **Mitral-Aortic Intervalvular Fibrosa** showing **systolic expansion, diastolic collapse, and colour Doppler flow** (high risk of catastrophic rupture into pericardium, LA, or aorta, or systolic compression of the **left main/LCx coronary artery**!).\n3. **"Kissing" Anterior Mitral Leaflet Aneurysm / Perforation**: Infected eccentric AR jet strikes the ventricular face of the anterior mitral leaflet, forming a bulging saccular aneurysm that perforates into the LA -> severe MR.\nAll perivalvular invasive lesions are **Class I indications for URGENT SURGERY (3–5 days; EMERGENCY <24h if shock/oedema)**!',
    pathophysiology:
      'The MAIVF is a thin, relatively avascular fibrous zone connecting the aortic root to the anterior mitral leaflet; direct bacterial extension necrotises this tissue into a pressurized pseudoaneurysm while the AR regurgitant stream seeds the anterior mitral leaflet.',
    diagnosticReasoningPathway:
      'Aortic IE + new AV block or persistent fever -> perform TOE (ME LAX 120–140° + ME AV SAX 45°) -> distinguish abscess (no flow) vs MAIVF pseudoaneurysm (systolic expansion + colour flow) + inspect anterior MV for kissing perforation -> urgent Heart Team/Endocarditis Team surgery + gated cardiac CT for surgical roadmap!',
    clinicalManagementImplications:
      'Prevents catastrophic pericardial rupture, aorto-cavitary fistula, or complete heart block; preoperative gated cardiac CT defines coronary artery proximity without risky invasive catheterisation across aortic vegetations.',
    examinationPearl:
      '**MAIVF Pseudoaneurysm (TOE)**: Located between posterior aortic root & anterior MV base -> **EXPANDS in systole, COLLAPSES in diastole, WITH colour flow** (closed **abscess** = NO flow)! New **PR prolongation** in aortic IE = **root abscess until proven otherwise** -> **URGENT SURGERY**!',
    commonExaminationTrap:
      'Missing a posterior aortic root MAIVF pseudoaneurysm on TTE (sensitivity only ~45–50% vs ~85–90% on TOE!) in a patient with aortic IE and new first-degree AV block.',
    guidelineComparisonNotes:
      'ESC 2023 IE Guidelines and 2023 Duke-ISCVID Criteria recognise perivalvular abscess, pseudoaneurysm, leaflet aneurysm/perforation, and intracardiac fistula as major imaging criteria and Class I urgent surgical indications.',
    limitationsOfSingleViewOrData:
      'Gated cardiac CT complements TOE superbly for perivalvular pseudoaneurysms/abscesses (especially in prosthetic aortic valves with acoustic shadowing) and maps coronary arteries safely pre-operatively.',
    guidelineIds: ['esc-2023-endocarditis', 'duke-iscvid-2023-ie-criteria'],
  }),

  buildEchoExpansionQuestion({
    num: 78,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Transcatheter Valve-in-Valve (ViV) TAVI & TMVR — Echocardiographic Screening for Neo-LVOT Obstruction & Coronary Occlusion Risk',
    category: 'Valvular heart disease',
    subcategory: 'Valve-in-valve structural imaging',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '77-year-old female with degenerated 27-mm mitral bioprosthesis (severe SVD, mean gradient 14 mmHg) evaluated for transcatheter Valve-in-Valve TMVR',
    medicalHistory: 'High surgical risk (STS 11%); small hypertrophied LV with basal septal bulge (16 mm); evaluated by TTE/TOE and gated cardiac CT.',
    clinicalExamination: 'BP 134/78 mmHg, HR 76 bpm, NYHA III dyspnoea, apical diastolic rumble.',
    investigations: [{ parameter: 'Pre-TMVR Echo + CT Structural Workup', siValue: 'Small LV cavity (LVEDD 41 mm), prominent basal septal hypertrophy (16 mm), acute aorto-mitral angle (108°), long surgical bioprosthetic strut/anterior leaflet projecting into LVOT; CT simulated end-systolic neo-LVOT area = 1.45 cm² (<1.7 cm²)' }],
    clinicalVignette:
      'A 77-year-old high-risk woman with a failing mitral bioprosthesis is evaluated for **transcatheter Valve-in-Valve (ViV) TMVR**. Echo + gated CT show a **small hypertrophied LV (LVEDD 41 mm)**, **basal septal bulge (16 mm)**, **acute aorto-mitral angle (108°)**, and a **predicted end-systolic neo-LVOT area of 1.45 cm²**. What is the major life-threatening procedural complication predicted by these features, what **neo-LVOT cut-off** defines high risk, and which **pre-emptive transcatheter adjuncts** can mitigate it?',
    options: [
      'Right ventricular outflow tract obstruction; neo-LVOT area >3.0 cm² is high risk',
      'Left main coronary occlusion is the primary complication of mitral Valve-in-Valve TMVR',
      '**ACUTE NEO-LVOT OBSTRUCTION (caused by the displaced surgical bioprosthetic/native anterior mitral leaflet being permanently pinned open toward the interventricular septum by the transcatheter valve frame)!** A **predicted end-systolic neo-LVOT area <1.7–1.9 cm²** (especially **<1.7 cm²** on gated CT alongside small LV, basal septal bulge, and acute aorto-mitral angle!) predicts **high risk of fatal acute LVOT obstruction**! Pre-emptive mitigation strategies include **pre-emptive alcohol septal ablation (ASA)** (4–6 weeks prior) or **LAMPOON** (intentional laceration of the anterior mitral leaflet to prevent LVOT obstruction) — whereas in **aortic ViV TAVI**, the analogous lethal anatomic hazard is **CORONARY OSTIAL OCCLUSION** (predicted by **VTC [valve-to-coronary distance] <4 mm** -> mitigated by **BASILICA** leaflet laceration)!',
      'Neo-LVOT area is measured in end-diastole when the LV cavity is largest',
      'Small LV cavity and basal septal hypertrophy protect against LVOT obstruction after TMVR',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: TMVR displaces the anterior mitral leaflet into the **LEFT ventricular outflow tract (neo-LVOT)**, NOT the RVOT!',
      'Incorrect: **Coronary ostial occlusion** (`VTC <4 mm` -> mitigated by **BASILICA**) is the signature lethal risk of **AORTIC ViV TAVI**; **neo-LVOT obstruction** (`<1.7 cm²` -> mitigated by **ASA / LAMPOON**) is the signature lethal risk of **MITRAL ViV/ViMAC TMVR**!',
      'Correct: **TMVR -> neo-LVOT obstruction (<1.7 cm² end-systolic)** mitigated by **pre-emptive alcohol septal ablation** or **LAMPOON**; **Aortic ViV TAVI -> coronary occlusion (VTC <4 mm)** mitigated by **BASILICA**!',
      'Incorrect: Neo-LVOT is ALWAYS measured in **END-SYSTOLE** (when the LVOT is narrowest and obstruction occurs — measuring in diastole catastrophically overestimates neo-LVOT area)!',
      'Incorrect: Small LV cavity, prominent basal septal bulge, acute aorto-mitral angle (<115°), and long anterior leaflet are the **top anatomical risk factors** FOR neo-LVOT obstruction!',
    ],
    correctAnswerExplanation:
      'Multimodality **Echo + Gated CT Structural Pre-Procedural Planning** prevents the two most feared catastrophic complications of Valve-in-Valve transcatheter therapy:\n1. **Mitral ViV / ViMAC TMVR -> Neo-LVOT Obstruction**: The covered transcatheter stent pins the anterior mitral leaflet permanently open into the LVOT. **High-risk predictors**: **End-systolic simulated neo-LVOT <1.7 cm²** (borderline 1.7–2.0 cm²), small LV cavity, basal septal hypertrophy, acute aorto-mitral angle, and long anterior leaflet. **Mitigation**: **Pre-emptive Alcohol Septal Ablation (ASA)** or **LAMPOON** (transcatheter laceration of anterior mitral leaflet)!\n2. **Aortic ViV TAVI -> Coronary Artery Occlusion**: Displaced surgical bioprosthetic leaflets (especially externally mounted leaflets like Trifecta/Mitroflow or stentless valves) seal off the coronary ostia! **High-risk predictors**: Low coronary height (<10 mm), narrow sinuses of Valsalva (<28–30 mm), and **Virtual Transcatheter Valve-to-Coronary (VTC) distance <4 mm** -> **Mitigation**: **BASILICA** (bioprosthetic aortic scallop intentional laceration) or chimney stenting!',
    pathophysiology:
      'Permanently pinning the anterior mitral leaflet toward a bulging basal septum converts the outflow tract into a fixed narrow tunnel ("neo-LVOT"), causing immediate refractory systolic outflow obstruction and cardiogenic shock.',
    diagnosticReasoningPathway:
      'Screen LV size, septal bulge, and aorto-mitral angle on TTE/TOE -> perform multiphasic gated cardiac CT for end-systolic simulated neo-LVOT (<1.7 cm²) -> if high risk, plan pre-emptive ASA/LAMPOON or alternative surgical/medical pathway.',
    clinicalManagementImplications:
      'Systematic neo-LVOT screening reduced acute fatal LVOT obstruction in TMVR registries from >10–15% to <2%.',
    examinationPearl:
      '**Structural ViV Mnemonic**: **TMVR** hazard = **Neo-LVOT <1.7 cm² (end-systolic)** -> rescue **ASA / LAMPOON**! **Aortic ViV TAVI** hazard = **Coronary occlusion (VTC <4 mm)** -> rescue **BASILICA**!',
    commonExaminationTrap:
      'Measuring simulated neo-LVOT in end-diastole instead of end-systole, missing critical systolic outflow tract collapse.',
    guidelineComparisonNotes:
      'EACVI/SCCT 2020 Structural CT Consensus and ESC/EACTS 2025 VHD highlight mandatory end-systolic neo-LVOT and VTC assessment before ViV interventions.',
    limitationsOfSingleViewOrData:
      'TTE/TOE provides dynamic haemodynamics and initial anatomical red flags, but 3D multiphasic gated cardiac CT is mandatory for accurate virtual valve simulation (neo-LVOT and VTC).',
    guidelineIds: ['eacvi-scct-2020-structural-ct', 'esc-eacts-2025-vhd', 'ase-2024-prosthetic-valves'],
  }),

  buildEchoExpansionQuestion({
    num: 79,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'RV–Pulmonary Artery Coupling (TAPSE/sPAP Ratio) — Physiological Meaning & Prognostic Thresholds (ASE 2025 / ESC-ERS 2022)',
    category: 'Pulmonary hypertension',
    subcategory: 'RV-PA coupling (TAPSE/sPAP)',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '58-year-old female with idiopathic pulmonary arterial hypertension (Group 1 PAH) attending 6-month risk stratification review',
    medicalHistory: 'IPAH on dual oral vasodilator therapy (macitentan + tadalafil); progressive exertional fatigue and reduced 6-minute walk distance.',
    clinicalExamination: 'BP 108/68 mmHg, HR 88 bpm, loud P2, RV parasternal heave, JVP +4 cm.',
    investigations: [{ parameter: 'RV-PA Coupling Echo', siValue: 'TAPSE = 14 mm; Estimated sPAP = 74 mmHg (TRV 4.1 m/s + RAP 8 mmHg); TAPSE / sPAP ratio = 14 / 74 = 0.19 mm/mmHg; RA area = 24 cm²; Trace pericardial effusion' }],
    clinicalVignette:
      'A 58-year-old woman with Group 1 PAH on dual oral therapy has **TAPSE 14 mm**, **estimated sPAP 74 mmHg**, yielding a **TAPSE / sPAP ratio of 0.19 mm/mmHg**, alongside **RA area 24 cm²** and a small pericardial effusion. What physiological concept does the **TAPSE/sPAP ratio** non-invasively approximate, and what are the **ESC/ERS 2022 PH & ASE 2025 Right Heart prognostic thresholds**?',
    options: [
      'TAPSE/sPAP measures left atrial stiffness; values <0.19 mm/mmHg indicate low risk in PAH',
      '**TAPSE/sPAP is a validated non-invasive echocardiographic surrogate of RIGHT VENTRICULAR–PULMONARY ARTERIAL (RV–PA) COUPLING (Ees/Ea — indexing RV longitudinal contractility to its afterload)!** Normal **TAPSE/sPAP** is **>=0.55 mm/mmHg**! Per **ESC/ERS 2022 PH Risk Stratification**, **>0.32 mm/mmHg** = Low risk, **0.19–0.32 mm/mmHg** = Intermediate risk, and **`<0.19 mm/mmHg`** (especially with RA area >26 cm² or pericardial effusion!) signifies **SEVERE RV–PA UNCOUPLING & HIGH 1-YEAR MORTALITY RISK** — mandating aggressive treatment escalation (e.g. parenteral prostacyclin / triple therapy and lung transplant assessment)!',
      'TAPSE/sPAP >0.80 mm/mmHg signifies severe right ventricular failure',
      'TAPSE alone without sPAP always rises progressively as pulmonary hypertension worsens',
      'Pericardial effusion in PAH reflects benign left ventricular hypercontractility',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: TAPSE/sPAP measures **RV–PA coupling**, and values **<0.19 mm/mmHg** signal **HIGH mortality risk**, NOT low risk!',
      'Correct: **TAPSE/sPAP** approximates invasive **Ees/Ea (RV–PA coupling)**! Normal **>=0.55**, ESC/ERS 2022 PAH risk tiers: **Low >0.32**, **Intermediate 0.19–0.32**, **HIGH RISK <0.19 mm/mmHg** (and **<0.31 mm/mmHg** is a widely validated threshold for clinically significant RV–PA uncoupling across PH, HF, and TR)!',
      'Incorrect: Higher TAPSE/sPAP (>0.55 mm/mmHg) means strong RV contractility against low afterload = **NORMAL**!',
      'Incorrect: TAPSE FALLS as RV decompensates; moreover, a falling sPAP alongside falling TAPSE can reflect terminal low-output RV failure rather than improving PH!',
      'Incorrect: Pericardial effusion in PAH reflects **impaired coronary sinus/lymphatic venous drainage from high RA pressure** and is a strong predictor of **high 1-year mortality**!',
    ],
    correctAnswerExplanation:
      'The **TAPSE / sPAP ratio (mm/mmHg)** (highlighted in both **ESC/ERS 2022 PH** and **ASE 2025 Right Heart Guidelines**) captures the matching between RV longitudinal shortening (**TAPSE**) and RV systolic afterload (**sPAP**), mirroring gold-standard invasive pressure-volume **Ees/Ea (RV–PA coupling)**:\n- **Normal**: `>=0.55 mm/mmHg` (typically 0.6–1.0)\n- **ESC/ERS 2022 PAH Risk Stratification Cut-Offs**:\n  - **Low risk (<5% 1-yr mortality)**: **TAPSE/sPAP >0.32 mm/mmHg**, RA area `<18 cm²`, no pericardial effusion.\n  - **Intermediate risk (5–20%)**: **TAPSE/sPAP 0.19–0.32 mm/mmHg**, RA area `18–26 cm²`, minimal effusion.\n  - **High risk (>20% 1-yr mortality)**: **TAPSE/sPAP <0.19 mm/mmHg**, RA area `>26 cm²`, moderate/large pericardial effusion.\n- **Clinical Power**: Also strongly predicts outcomes in **HFrEF, HFpEF, severe AS/TAVI, and severe TR/T-TEER** (uncoupling cut-off ~`<0.31–0.36 mm/mmHg`)!',
    pathophysiology:
      'Early PH maintains RV–PA coupling via homeometric hypertrophy (preserved TAPSE despite rising sPAP); once afterload exceeds contractile reserve, RV dilates (heterometric adaptation) and TAPSE falls relative to sPAP — marking RV–PA uncoupling.',
    diagnosticReasoningPathway:
      'Measure TAPSE (M-mode lateral tricuspid annulus) and sPAP (`4×TRV² + RAP`) -> calculate TAPSE/sPAP -> integrate with RA area, RV free-wall strain, and pericardial effusion for PAH risk stratification.',
    clinicalManagementImplications:
      'Identifies intermediate-high/high-risk PAH patients needing rapid escalation to triple therapy / parenteral prostacyclin and early transplant evaluation.',
    examinationPearl:
      '**TAPSE / sPAP Ratio (RV–PA Coupling)**: Normal **>=0.55 mm/mmHg**! **ESC/ERS 2022 PAH Risk**: **Low >0.32**, **Intermediate 0.19–0.32**, **HIGH <0.19 mm/mmHg**! (Beware: invalid if torrential TR underestimates sPAP!)',
    commonExaminationTrap:
      'Using TAPSE/sPAP blindly in torrential TR (V-wave cut-off) where underestimated sPAP artificially inflates TAPSE/sPAP, falsely masking severe RV–PA uncoupling!',
    guidelineComparisonNotes:
      'Both ASE 2025 Right Heart Guidelines and ESC/ERS 2022 PH Guidelines explicitly endorse TAPSE/sPAP as a core multiparametric coupling and prognostic metric.',
    limitationsOfSingleViewOrData:
      'Requires reliable TRV estimation (underestimated in torrential TR) and can be confounded after pericardiotomy/cardiac surgery where TAPSE drops despite preserved global RV EF.',
    guidelineIds: ['ase-2025-right-heart-ph', 'esc-ers-2022-ph'],
  }),

  buildEchoExpansionQuestion({
    num: 80,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'RVOT PW Doppler Acceleration Time (<105 ms) & Mid-Systolic "Flying-W" Notching — Pre-Capillary Pulmonary Vascular Resistance Signature',
    category: 'Pulmonary hypertension',
    subcategory: 'RVOT Doppler notching and acceleration time',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '64-year-old male with progressive dyspnoea and unmeasurable/trace TR jet undergoing PH screening TTE',
    medicalHistory: 'Prior unprovoked DVT 3 years ago; mild exertional hypoxaemia; TR colour jet is trivial and incomplete so peak TRV cannot be measured.',
    clinicalExamination: 'BP 126/78 mmHg, HR 78 bpm, loud P2, clear lungs.',
    investigations: [{ parameter: 'PSAX RVOT PW Doppler', siValue: 'Complete absence of measurable TR CW envelope; RVOT PW Doppler (just proximal to PV) shows triangular envelope with Acceleration Time (AT) = 68 ms (<105 ms) AND a prominent MID-SYSTOLIC NOTCH ("Flying-W" / W-shaped contour)' }],
    clinicalVignette:
      'A 64-year-old man with prior DVT has an **unmeasurable/trivial TR jet**, so TRV cannot be obtained. However, **PW Doppler in the RVOT** (just proximal to the pulmonary valve) reveals an **Acceleration Time (AT) of 68 ms** and a sharp **MID-SYSTOLIC NOTCH ("Flying-W" sign)**. What do **short RVOT AT (<105 ms)** and **mid-systolic notching** indicate physiologically, and how do they help differentiate **pre-capillary PH (high PVR)** from **isolated post-capillary PH (normal PVR)**?',
    options: [
      'Absence of a measurable TR jet reliably excludes pulmonary hypertension',
      'A rounded symmetric dome-shaped RVOT PW envelope with AT 145 ms indicates severe pre-capillary PAH',
      'Mid-systolic RVOT notching occurs exclusively in left-sided mitral stenosis with normal PVR',
      '**SHORT RVOT ACCELERATION TIME (<105 ms; especially <80 ms) AND MID-SYSTOLIC NOTCHING ("Flying-W" sign) are HIGHLY SPECIFIC markers of ELEVATED PULMONARY VASCULAR RESISTANCE (PVR >3–5 WU) & PRE-CAPILLARY PULMONARY HYPERTENSION (e.g. PAH / CTEPH) — EVEN WHEN TRV IS UNMEASURABLE!** High pulmonary arteriolar impedance/proximal clot generates an **early reflected pressure wave** that travels backward during mid-systole, transiently decelerating RVOT ejection and carving the classic mid-systolic notch! In contrast, **isolated post-capillary PH (IpcPH, normal PVR)** typically preserves a **smooth, un-notched RVOT envelope**!',
      'RVOT acceleration time is measured from peak systolic velocity down to the end of ejection',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Up to 20–30% of patients with significant PH have trivial/incomplete TR jets — **never exclude PH solely from an absent TR jet** without checking RVOT AT/notching, septal flattening, RV/LV ratio, and PA diameter!',
      'Incorrect: A smooth symmetric dome with **AT >120–130 ms** is completely **NORMAL**!',
      'Incorrect: Isolated post-capillary PH (high LAP with normal PVR) rarely causes mid-systolic notching — mid-systolic notching reflects **high PVR / stiff proximal pulmonary arteries** (pre-capillary or combined pre/post-capillary PH)!',
      'Correct: **RVOT AT <105 ms** (especially <80 ms) + **mid-systolic notching** = early systolic wave reflection from **high PVR (pre-capillary PH / CTEPH)** — a lifesaving clue when TRV is absent/incomplete!',
      'Incorrect: **RVOT Acceleration Time (AT)** is measured from the **ONSET of systolic ejection to the PEAK systolic velocity** (NOT peak to end)!',
    ],
    correctAnswerExplanation:
      'When TR velocity is absent, incomplete, or underestimated, **RVOT PW Doppler** (sample volume placed just proximal to the pulmonary valve in PSAX) provides critical haemodynamic proof (**ASE 2025 Right Heart / ESC-ERS 2022 PH**):\n- **Normal RVOT PW Doppler**: Smooth, rounded dome; **AT >=120–130 ms**, no notching.\n- **Elevated PA Pressure / High PVR**: **AT <105 ms** (Mahan equation estimates `mPAP ≈ 79 − 0.45 × AT`, or `90 − 0.62 × AT` when AT <120 ms!) + **Mid-Systolic Notching ("Flying-W")**.\n- **Pre-Capillary vs Isolated Post-Capillary PH**: **Mid-systolic notching** has **>90% specificity for PVR >3–5 Wood units** (pre-capillary PH such as PAH/CTEPH or CpcPH), caused by premature reflected pressure waves from stiff/obstructed pulmonary vessels decelerating mid-systolic ejection! Note: **Late-systolic notching** is less specific, whereas **mid-systolic notching** strongly favours **high PVR (especially proximal CTEPH/PAH)**!',
    pathophysiology:
      'High pulmonary vascular resistance and decreased proximal pulmonary arterial compliance accelerate pulse-wave velocity so reflected pressure waves return during mid-systole rather than diastole, transiently interrupting RVOT forward ejection.',
    diagnosticReasoningPathway:
      'TR jet absent/incomplete -> always interrogate RVOT PW Doppler -> check AT (<105 ms) and mid-systolic notching + septal D-shape + PA diameter (>25 mm) -> if positive, work up for pre-capillary PH (V/Q scan for CTEPH + RHC)!',
    clinicalManagementImplications:
      'Prevents missed diagnosis of life-threatening CTEPH or PAH in the 20–30% of patients without a complete TR envelope.',
    examinationPearl:
      '**RVOT PW Doppler PH Signature**: **AT <105 ms** (onset to peak!) + **MID-SYSTOLIC NOTCHING ("Flying-W")** = **HIGH PVR / PRE-CAPILLARY PH** (even if TR jet is absent — think **CTEPH / PAH**)!',
    commonExaminationTrap:
      'Concluding "no pulmonary hypertension" because the TR Doppler signal was trivial/incomplete while ignoring a 68 ms RVOT acceleration time with prominent mid-systolic notching!',
    guidelineComparisonNotes:
      'ESC/ERS 2022 PH Guidelines explicitly list RVOT AT <105 ms and/or mid-systolic notching as one of the core Category B (pulmonary artery) echocardiographic signs of PH.',
    limitationsOfSingleViewOrData:
      'RVOT AT shortens with severe tachycardia (HR >100 bpm) and can lengthen with high cardiac output; always interpret alongside HR and structural RV/PA findings.',
    guidelineIds: ['ase-2025-right-heart-ph', 'esc-ers-2022-ph'],
  }),

  buildEchoExpansionQuestion({
    num: 81,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'Acute Pulmonary Embolism Echocardiography — McConnell Sign, "60/60 Sign", Mobile Clot-in-Transit & Differentiating Acute vs Chronic PH',
    category: 'Pulmonary embolism',
    subcategory: 'Acute PE echocardiography signs',
    difficulty: 'Advanced',
    questionType: 'Emergency and acute management',
    guidelineFramework: 'ESC',
    patientDemographics: '59-year-old male 10 days post-knee arthroplasty presenting with acute syncope, hypoxia (SpO2 88%), and BP 88/54 mmHg',
    medicalHistory: 'Recent orthopaedic surgery; sudden collapse, tachycardia (HR 118 bpm), elevated hs-TnI and NT-proBNP.',
    clinicalExamination: 'BP 88/54 mmHg, HR 118 bpm, RR 28/min, distended neck veins, clear chest.',
    investigations: [{ parameter: 'Emergency Bedside TTE', siValue: 'Dilated RV (RV/LV basal ratio = 1.25); Akinesia of RV mid-free wall with preserved/hypercontractile RV apex (McConnell sign); Peak TR gradient = 48 mmHg (<60 mmHg) + RVOT AT = 54 ms (<60 ms) ["60/60 sign"]; Normal RV free-wall thickness = 4 mm (<5 mm)' }],
    clinicalVignette:
      'Ten days after knee arthroplasty, a 59-year-old man presents in obstructive shock (BP 88/54 mmHg, HR 118 bpm, SpO2 88%). Emergency bedside TTE shows **RV/LV basal ratio 1.25**, **mid-RV free-wall akinesia with preserved apical motion (McConnell sign)**, **peak TR gradient 48 mmHg (<60 mmHg) with RVOT AT 54 ms (<60 ms) ["60/60 sign"]**, and **normal RV wall thickness (4 mm)**. Why does the **"60/60 sign" + normal RV wall thickness (<5 mm)** specifically indicate **ACUTE PE (rather than chronic PH)**, and what is the **ESC 2019 Acute PE management** for this unstable patient?',
    options: [
      'A TR gradient of 48 mmHg excludes massive PE because massive PE must generate sPAP >90 mmHg',
      'McConnell sign is 100% specific for acute PE and never occurs in RV myocardial infarction',
      '**AN UNADAPTED, THIN-WALLED (<5 mm) RIGHT VENTRICLE CANNOT ACUTELY GENERATE A PEAK SYSTOLIC PRESSURE ABOVE ~60 mmHg!** Therefore, the **"60/60 SIGN" (RVOT AT <60 ms + Peak TR gradient <60 mmHg, typically 30–60 mmHg)** paired with **normal RV free-wall thickness (<5 mm)** and **McConnell sign** (mid-free-wall akinesia with apical sparing) is a **highly specific signature of ACUTE RV PRESSURE OVERLOAD (Acute PE)** rather than chronic PH (where hypertrophied RV wall >5–7 mm generates sPAP >70–100 mmHg)! In this **haemodynamically unstable high-risk PE patient** (too unstable for CTPA or already confirmed), bedside echo showing acute RV dysfunction justifies **IMMEDIATE PRIMARY REPERFUSION (systemic thrombolysis unless contraindicated, or catheter/surgical embolectomy per PERT)**!',
      'Thick RV free wall (>8 mm) with peak TR gradient 95 mmHg indicates purely acute first-time PE',
      'Normal bedside TTE in a haemodynamically unstable shocked patient still leaves high-risk PE as the most likely cause of shock',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Exact opposite! An unhypertrophied normal RV **FAILS acutely** if afterload spikes past ~50–60 mmHg — so **peak TR gradient >60 mmHg + RVH (>5 mm)** actually points to **CHRONIC PH / acute-on-chronic CTEPH**!',
      'Incorrect: Important board nuance — **McConnell sign** has high specificity (~94%) for acute PE, BUT can ALSO occur in **ACUTE RV MYOCARDIAL INFARCTION**! Combining McConnell sign with the **60/60 sign** boosts specificity for acute PE to near 98%!',
      'Correct: **60/60 sign (RVOT AT <60 ms + TR gradient <60 mmHg)** + **thin RV wall (<5 mm)** + **McConnell sign** = **ACUTE PE**! Per **ESC 2019 Acute PE Guidelines**, in haemodynamically unstable shock where CTPA is unavailable/unsafe, acute RV dysfunction on bedside TTE justifies **immediate systemic thrombolysis / primary reperfusion**!',
      'Incorrect: RV free-wall thickness >5–7 mm and sPAP 95 mmHg prove **CHRONIC pulmonary hypertension** (takes weeks-to-months to develop RV hypertrophy!).',
      'Incorrect: Per **ESC 2019**, a **completely normal RV on bedside TTE in a patient with cardiogenic/obstructive shock virtually EXCLUDES acute PE** as the cause of shock (look for sepsis, tamponade, LV failure, or haemorrhage instead)!',
    ],
    correctAnswerExplanation:
      'Bedside echocardiography in **suspected Acute PE (ESC 2019 Acute PE Guidelines)**:\n1. **Rule-Out Power in Shock**: In a **haemodynamically UNSTABLE** patient, a completely **normal RV excludes PE** as the cause of shock! Conversely, overt **acute RV dysfunction** justifies **immediate reperfusion** if CTPA cannot be performed safely.\n2. **Acute PE vs Chronic PH Signatures**:\n   - **60/60 Sign**: **RVOT AT <60 ms** + **Peak TR gradient <60 mmHg** (usually 30–60 mmHg) -> **>94% specific** for acute PE (an unconditioned RV cannot acutely push past ~60 mmHg!).\n   - **McConnell Sign**: **Akinesia of RV mid-free wall with preserved/hyperkinetic RV apex** (tethered by hyperdynamic LV apex!) — note it can also occur in **RV MI**, so combine with 60/60 sign & ECG!\n   - **RV Free Wall Thickness**: **<5 mm** = Acute; **>5–7 mm** (with sPAP >70–90 mmHg) = Chronic PH / acute-on-chronic CTEPH!\n   - **Right Heart Mobile Thrombus ("Clot-in-Transit")**: Direct diagnostic confirmation of PE + extreme mortality risk -> immediate PERT activation!',
    pathophysiology:
      'Sudden obstruction of >30–50% of the pulmonary vascular bed abruptly elevates RV afterload beyond the contractile limit of a thin-walled unhypertrophied RV (~60 mmHg), causing acute RV dilation, leftward septal shift, impaired LV preload, and obstructive shock.',
    diagnosticReasoningPathway:
      'Unstable suspected PE -> immediate bedside TTE -> check RV/LV ratio (>1.0), D-shape, McConnell sign, 60/60 sign, RV wall thickness (<5 mm), and mobile RA/RV clot -> initiate immediate anticoagulation & primary reperfusion (thrombolysis / PERT) without delay!',
    clinicalManagementImplications:
      'Enables rapid life-saving thrombolysis/embolectomy in unstable PE while preventing thrombolysis in non-PE shock states.',
    examinationPearl:
      '**Acute PE Echo Signatures**: **60/60 Sign** (`RVOT AT <60 ms` + `TR gradient <60 mmHg`), **McConnell Sign** (mid-RV free-wall akinesia, apical sparing — beware RV MI!), **thin RV wall (<5 mm)**, and **Normal RV in shock = NOT PE**!',
    commonExaminationTrap:
      'Doubting massive acute PE because estimated sPAP is "only 50 mmHg" — an acutely stressed normal RV physically cannot generate 90 mmHg!',
    guidelineComparisonNotes:
      'ESC 2019 Acute PE Guidelines and ASE 2025 Right Heart Guidelines both emphasise the 60/60 sign, McConnell sign, and bedside TTE triage algorithm in unstable shock.',
    limitationsOfSingleViewOrData:
      'In haemodynamically STABLE patients, a normal TTE does NOT exclude PE (sensitivity only ~50%) — use clinical pretest probability, D-dimer, and CTPA!',
    guidelineIds: ['esc-2019-acute-pe', 'ase-2025-right-heart-ph'],
  }),

  buildEchoExpansionQuestion({
    num: 82,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    linkedEchoCaseId: 'echo_case_pilot_018',
    title: 'Subclinical RV Dysfunction in Systemic Sclerosis — RV Free-Wall Longitudinal Strain (RVFWLS) Thresholds & Superiority Over TAPSE (ASE 2025)',
    category: 'Pulmonary hypertension',
    subcategory: 'RV free-wall strain in systemic sclerosis',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '52-year-old female with limited cutaneous systemic sclerosis undergoing annual DETECT/PH echocardiographic surveillance (linked authentic case: echo_case_pilot_018)',
    medicalHistory: 'Systemic sclerosis (anti-centromere positive, Raynaud phenomenon, reduced DLCO 54%); mild exertional fatigue; normal resting TAPSE 19 mm and RV FAC 41%.',
    clinicalExamination: 'BP 118/72 mmHg, HR 74 bpm, sclerodactyly, telangiectasia, clear chest.',
    investigations: [{ parameter: 'RV-Focused A4C 2D Speckle-Tracking Strain', siValue: 'TAPSE = 19 mm (normal >=17 mm), RV S′ = 11 cm/s (normal >=9.5 cm/s), RV FAC = 41% (normal >=35%), TRV = 2.7 m/s; HOWEVER, 3-segment RV Free-Wall Longitudinal Strain (RVFWLS) = −16.4% (markedly impaired!)' }],
    clinicalVignette:
      'On this authentic apical 4-chamber 2D RV speckle-tracking strain study (`echo_case_pilot_018`) in a 52-year-old woman with **systemic sclerosis**, conventional RV systolic indices appear normal (**TAPSE 19 mm**, **RV S′ 11 cm/s**, **RV FAC 41%**, **TRV 2.7 m/s**), yet **3-segment RV Free-Wall Longitudinal Strain (RVFWLS)** is **−16.4%**. Per **ASE 2025 Right Heart Guidelines**, what is the **abnormal cut-off for RVFWLS**, why is **3-segment RVFWLS preferred over 6-segment RV global strain**, and why does systemic sclerosis uniquely impair RV strain early?',
    options: [
      'RVFWLS of −16.4% is supranormal; abnormality requires RVFWLS worse than −5%',
      '6-segment RV global strain is always preferred because the interventricular septum belongs purely to the right ventricle',
      '**RV FREE-WALL LONGITUDINAL STRAIN (RVFWLS) LESS NEGATIVE THAN −20% (i.e. >−20%, such as −16.4%) INDICATES ABNORMAL RV SYSTOLIC DYSFUNCTION (ASE 2025)!** **3-segment RVFWLS** (basal, mid, apical free wall in an **RV-focused A4C view**) is preferred over 6-segment RV global strain because the **interventricular septum is heavily shared with LV mechanics**! In **systemic sclerosis (SSc)**, intrinsic myocardial microvascular fibrosis + early pulmonary vasculopathy impair **RVFWLS well BEFORE TAPSE, S′, or FAC fall** — predicting early SSc-PAH development and worse survival!',
      'TAPSE is angle-independent and unaffected by passive cardiac translation or prior cardiac surgery',
      'Normal RVFWLS is approximately −10% to −12%',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Normal **RVFWLS** is **more negative than −20%** (typically −23% to −30%; ASE 2025 abnormality threshold is **less negative than −20%**)! Thus **−16.4%** is clearly **ABNORMAL**!',
      'Incorrect: The interventricular septum is predominantly driven by **LV contraction** — including it in 6-segment RV global strain dilutes true RV free-wall pathology! **3-segment RVFWLS** is the primary ASE 2025 metric!',
      'Correct: **RVFWLS less negative than −20%** (acquired in an **RV-focused A4C view**) detects **subclinical RV myocardial/afterload dysfunction** in systemic sclerosis long before conventional TAPSE/S′/FAC drop!',
      'Incorrect: Exact opposite! **TAPSE and RV S′** are **angle-dependent**, measure only **basal single-point motion**, and are heavily confounded by cardiac rocking/translation and post-pericardiotomy loss of longitudinal excursion!',
      'Incorrect: −10% to −12% represents severe overt RV systolic failure!',
    ],
    correctAnswerExplanation:
      '**RV Free-Wall Longitudinal Strain (RVFWLS)** is elevated to a frontline quantitative metric in **ASE 2025 Right Heart Guidelines** (illustrated in authentic case `echo_case_pilot_018`):\n1. **Acquisition**: Must be acquired in an **RV-FOCUSED apical 4-chamber view** (entire RV free wall clearly visualised from annulus to apex, frame rate 50–80 fps).\n2. **3-Segment RVFWLS vs 6-Segment RVGLS**: **3-segment RVFWLS** (basal, mid, apical RV free wall ONLY) avoids LV septal contamination and is the primary recommended metric (**normal <=−20%**; **abnormal = less negative than −20%**).\n3. **Why Superior to TAPSE / S′**: Angle-independent, evaluates the entire free wall (not just one basal annular point!), unaffected by cardiac translation, and detects **subclinical RV injury** in **systemic sclerosis, early PAH, CTEPH, cardio-oncology, and severe TR** before TAPSE (<17 mm) or FAC (<35%) become abnormal!',
    pathophysiology:
      'Systemic sclerosis induces both primary myocardial microvascular ischaemia/fibrosis and early pulmonary arteriolar stiffening, impairing longitudinal RV free-wall shortening while resting TAPSE remains compensated.',
    diagnosticReasoningPathway:
      'Acquire RV-focused A4C -> track 3-segment RVFWLS -> value less negative than −20% flags subclinical RV dysfunction -> integrate with DETECT score (DLCO, NT-proBNP, urate, TRV, RA area) for early RHC referral in SSc!',
    clinicalManagementImplications:
      'Enables earlier detection of systemic sclerosis-associated PAH and intrinsic SSc cardiomyopathy when early vasodilator intervention has greatest survival impact.',
    examinationPearl:
      '**ASE 2025 RV Free-Wall Strain (RVFWLS)**: Acquire in **RV-FOCUSED A4C**, use **3-segment free wall ONLY** (avoid LV septal contamination!), **ABNORMAL = less negative than −20%**! Detects subclinical RV dysfunction in **SSc-PAH** before TAPSE drops!',
    commonExaminationTrap:
      'Assuming RV function is completely normal in a systemic sclerosis patient purely from TAPSE 19 mm without evaluating RVFWLS or DETECT PAH screening parameters.',
    guidelineComparisonNotes:
      'ASE 2025 Right Heart Guidelines and EACVI/ASE Strain Standardization Task Force both endorse 3-segment RVFWLS (<−20% normal) from an RV-focused A4C view.',
    limitationsOfSingleViewOrData:
      'Requires crisp endocardial tracking of the thin RV free wall; foreshortened or rib-shadowed RV apex degrades accuracy.',
    guidelineIds: ['ase-2025-right-heart-ph', 'eacvi-ase-2015-strain-standardization', 'esc-ers-2022-ph'],
  }),

  buildEchoExpansionQuestion({
    num: 83,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    linkedEchoCaseId: 'echo_case_pilot_017',
    title: 'Exercise-Induced Pulmonary Hypertension & RV Dilatation in CTEPH — Exercise Stress Echo Haemodynamic Cut-Offs (ESC/ERS 2022)',
    category: 'Pulmonary hypertension',
    subcategory: 'Exercise pulmonary hypertension and CTEPH',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '54-year-old female 1 year after bilateral pulmonary embolism with persistent exertional dyspnoea despite near-normal resting echo (linked authentic case: echo_case_pilot_017)',
    medicalHistory: 'Prior acute PE on anticoagulation; resting echo (`echo_case_pilot_001`) shows borderline RV size and resting TRV 2.7 m/s, yet marked exertional breathlessness.',
    clinicalExamination: 'BP 122/74 mmHg, HR 72 bpm at rest; SpO2 drops from 98% to 91% during bicycle exercise.',
    investigations: [{ parameter: 'Semi-Supine Exercise Echo (PSAX)', siValue: 'At 75 W exercise: Marked acute RV dilatation with prominent systolic/diastolic D-shaped septal flattening (`echo_case_pilot_017`), TRV surges from 2.7 -> 4.2 m/s (estimated sPAP 76 mmHg), estimated mPAP/CO slope = 4.6 mmHg/L/min' }],
    clinicalVignette:
      'One year after acute PE, a 54-year-old woman has persistent exertional dyspnoea with near-normal resting TTE (TRV 2.7 m/s). During semi-supine bicycle exercise (`echo_case_pilot_017`), PSAX demonstrates **acute RV dilatation with striking D-shaped septal flattening**, **TRV surges to 4.2 m/s (sPAP 76 mmHg)**, and the **mPAP/CO slope reaches 4.6 mmHg/L/min**. Under **ESC/ERS 2022 PH Guidelines**, what is the haemodynamic definition of **Exercise Pulmonary Hypertension**, and what is the **mandatory screening test** to exclude **CTEPH / Chronic Thromboembolic Pulmonary Disease (CTEPD)**?',
    options: [
      'Exercise PH is defined by any single sPAP value >35 mmHg even in elite endurance athletes',
      'CT pulmonary angiography (CTPA) alone has 100% sensitivity and makes V/Q scintigraphy obsolete for CTEPH screening',
      'Resting TRV of 2.7 m/s rules out chronic thromboembolic pulmonary disease',
      'Exercise-induced D-shaped septal flattening is a normal response to aerobic conditioning',
      '**EXERCISE PULMONARY HYPERTENSION is formally defined (ESC/ERS 2022) by an mPAP / Cardiac Output (mPAP/CO) slope >3.0 mmHg/L/min between rest and exercise (confirmed on invasive exercise RHC)!** Flow-adjusted **mPAP/CO slope** (or echo **sPAP/CO slope >3.5–4.5 mmHg/L/min**) avoids false-positive PH diagnoses in healthy athletes whose high cardiac output transiently pushes sPAP to 45–55 mmHg! In ANY patient with persistent dyspnoea post-PE and suspected **CTEPH / CTEPD**, **VENTILATION/PERFUSION (V/Q) LUNG SCINTIGRAPHY** is the **Class I FIRST-LINE screening test of choice** (sensitivity ~96–97% vs lower sensitivity of routine CTPA for distal subsegmental webs)!',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: Elite athletes routinely reach sPAP 45–60 mmHg at massive cardiac outputs (>20–25 L/min) with a **NORMAL mPAP/CO slope (<3.0 mmHg/L/min)** — absolute sPAP alone without flow indexing causes false positives!',
      'Incorrect: Routine CTPA can miss distal chronic thromboembolic webs/bands -> **V/Q scintigraphy** remains the **Class I first-line screening test** (a completely normal V/Q scan virtually excludes CTEPH with >98% NPV)!',
      'Incorrect: **CTEPD without resting PH** (or early CTEPH) frequently presents with near-normal resting pressures yet dramatic **exercise-induced PH and RV uncoupling**!',
      'Incorrect: Acute RV dilatation and **D-shaped septal flattening** during moderate exercise is a clear sign of **pathological RV pressure overload / uncoupling**!',
      'Correct: **Exercise PH = mPAP/CO slope >3.0 mmHg/L/min** (ESC/ERS 2022)! And **V/Q lung scan** is the **Class I screening test of choice** for suspected **CTEPH / CTEPD**!',
    ],
    correctAnswerExplanation:
      'In patients with **persistent dyspnoea >3 months after acute PE**, normal/borderline resting echo does NOT exclude **CTEPH or CTEPD without resting PH** (demonstrated across paired authentic cases `echo_case_pilot_001` rest vs `echo_case_pilot_017` exercise):\n1. **Exercise PH Definition (ESC/ERS 2022)**: **mPAP / CO slope >3.0 mmHg/L/min** between rest and exercise (flow-adjusted slope prevents mislabelling healthy athletes with high CO!). Echo stress markers include steep **sPAP/CO slope**, **acute RV dilatation / D-shaped septum**, and falling **TAPSE/sPAP**.\n2. **Diagnostic Workup for Suspected CTEPH**: **V/Q scintigraphy (Class I)** is the #1 screening test (normal V/Q rules out CTEPH!); if mismatched perfusion defects are found -> refer to an **expert CTEPH centre** for **CTPA / digital subtraction pulmonary angiography + RHC** to assess candidacy for **pulmonary endarterectomy (PEA — potentially curative!)**, **balloon pulmonary angioplasty (BPA)**, or **riociguat**!',
    pathophysiology:
      'Organised fibrotic thromboembolic webs obstruct pulmonary vascular recruitment during exercise; inability to vasodilate/recruit vessels causes an abnormally steep rise in pulmonary artery pressure per litre of cardiac output (mPAP/CO >3.0 mmHg/L/min) and acute RV pressure overload.',
    diagnosticReasoningPathway:
      'Post-PE exertional dyspnoea + borderline resting echo -> exercise stress echo (unmasks acute RV dilation, D-shape, steep pressure/flow slope) -> order V/Q scan (Class I) -> refer positive V/Q to expert CTEPH centre for RHC + angiography.',
    clinicalManagementImplications:
      'CTEPH is the ONLY potentially curable form of pulmonary hypertension via surgical pulmonary endarterectomy (PEA) — early detection transforms survival.',
    examinationPearl:
      '**Exercise PH (ESC/ERS 2022)**: **mPAP/CO slope >3.0 mmHg/L/min** (flow-adjusted — NOT absolute sPAP alone!)! **CTEPH Screening #1 Test**: **V/Q Lung Scintigraphy (Class I)** (normal V/Q virtually rules out CTEPH)!',
    commonExaminationTrap:
      'Ruling out CTEPH based solely on a routine resting TTE (TRV 2.7 m/s) or a negative standard CTPA without performing a V/Q scan.',
    guidelineComparisonNotes:
      'ESC/ERS 2022 PH Guidelines reintroduced Exercise PH with the mPAP/CO >3.0 mmHg/L/min definition and reinforced V/Q scan as Class I screening for CTEPH.',
    limitationsOfSingleViewOrData:
      'Exercise stress echocardiography estimates pressure-flow slopes non-invasively, but definitive diagnosis of PH/exercise PH and operability requires right heart catheterisation and pulmonary angiography.',
    guidelineIds: ['esc-ers-2022-ph', 'ase-2025-right-heart-ph', 'ase-2020-stress-echo'],
  }),

  buildEchoExpansionQuestion({
    num: 84,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    linkedEchoCaseId: 'echo_case_pilot_004',
    title: 'ESC/ERS 2022 & ASE 2025 Echocardiographic Probability of Pulmonary Hypertension — TRV Cut-Offs (2.8 & 3.4 m/s) & 3 Additional Echo Categories',
    category: 'Pulmonary hypertension',
    subcategory: 'Echocardiographic PH probability tiers',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '61-year-old male with unexplained exertional dyspnoea undergoing initial screening TTE (contrast normal RV reference: echo_case_pilot_004)',
    medicalHistory: 'No known lung or left heart disease; resting peak TRV = 3.1 m/s with RV/LV basal ratio 1.15 and main PA diameter 29 mm.',
    clinicalExamination: 'BP 126/78 mmHg, HR 76 bpm, subtle loud P2, no oedema.',
    investigations: [{ parameter: 'PH Probability Screening TTE', siValue: 'Peak TRV = 3.1 m/s (2.9–3.4 m/s band); Additional Category A sign: RV/LV basal diameter ratio = 1.15 (>1.0); Additional Category B sign: Main PA diameter = 29 mm (>25 mm); Category C: IVC 17 mm collapsible (>50%)' }],
    clinicalVignette:
      'A 61-year-old man evaluated for unexplained dyspnoea has a **peak TRV of 3.1 m/s**, an **RV/LV basal diameter ratio of 1.15 (>1.0)** (Category A), and a **main PA diameter of 29 mm (>25 mm)** (Category B) (in contrast to normal RV mechanics in `echo_case_pilot_004`). Under the **ESC/ERS 2022 PH & ASE 2025 Right Heart Guidelines**, what is his **echocardiographic probability of pulmonary hypertension**, and why do guidelines use **peak TRV (m/s)** rather than **estimated sPAP (mmHg)** to assign PH probability?',
    options: [
      'Low probability because TRV is below 3.4 m/s',
      'Intermediate probability because Category C (IVC/RA) is normal',
      'Definitive confirmed diagnosis of Group 1 PAH without needing right heart catheterisation',
      '**HIGH PROBABILITY OF PULMONARY HYPERTENSION!** Per **ESC/ERS 2022**, **TRV 2.9–3.4 m/s WITHOUT >=2 additional categories = Intermediate probability**, whereas **TRV 2.9–3.4 m/s WITH additional echo PH signs from >=2 DIFFERENT categories (here Category A [Ventricles: RV/LV >1.0] + Category B [Pulmonary Artery: PA >25 mm]) UPGRADES probability to HIGH!** (TRV >3.4 m/s alone is ALWAYS High probability!). Guidelines use **peak TRV (m/s)** rather than **estimated sPAP** to eliminate compounding **IVC/RAP estimation errors** — while **right heart catheterisation (`mPAP >20 mmHg`)** remains mandatory to confirm the diagnosis and haemodynamic subgroup!',
      'TRV <=2.8 m/s with signs from 2 additional categories remains Low probability',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: **TRV 2.9–3.4 m/s** starts at **Intermediate** and upgrades to **HIGH** when additional echo PH signs are present from **>=2 different categories (A/B/C)**!',
      'Incorrect: You need signs from **AT LEAST TWO of the THREE categories** (A = Ventricles, B = Pulmonary Artery, C = IVC & RA) — NOT all three! Here Category A + Category B = 2 categories -> upgrades to **HIGH**!',
      'Incorrect: Echocardiography assigns **PROBABILITY** (Low / Intermediate / High) — **ONLY Right Heart Catheterisation (`mPAP >20 mmHg`, `PAWP <=15 vs >15`, `PVR >2 WU`)** establishes a definitive diagnosis of PH/PAH!',
      'Correct: **TRV 2.9–3.4 m/s + >=2 additional echo categories (A + B)** = **HIGH PROBABILITY OF PH**! Using **TRV directly** avoids IVC/RAP estimation errors!',
      'Incorrect: **TRV <=2.8 m/s (or unmeasurable)** WITH signs from **>=2 additional categories** upgrades from Low -> **INTERMEDIATE** probability!',
    ],
    correctAnswerExplanation:
      '**ESC/ERS 2022 Echocardiographic Probability of PH** (remember **mPAP >20 mmHg** & **PVR >2 WU** are the updated 2022 invasive RHC definitions!):\n- **Peak TRV <=2.8 m/s (or unmeasurable)**: No other signs = **LOW**; Signs from >=2 categories = **INTERMEDIATE**.\n- **Peak TRV 2.9–3.4 m/s**: No other signs = **INTERMEDIATE**; Signs from >=2 categories = **HIGH**.\n- **Peak TRV >3.4 m/s**: **HIGH** (regardless of other signs!).\n**The 3 Additional Echo Categories (need >=1 sign from >=2 DIFFERENT categories to upgrade!)**:\n- **A (Ventricles)**: RV/LV basal ratio `>1.0`, LV eccentricity index `>1.1` (D-shape), TAPSE/sPAP `<0.55`.\n- **B (Pulmonary Artery)**: RVOT AT `<105 ms` and/or mid-systolic notching, early diastolic PR velocity `>2.2 m/s`, PA diameter `>25 mm` (or PA > Ao root).\n- **C (IVC & RA)**: IVC `>21 mm` with `<50%` sniff collapse (`<20%` quiet), RA end-systolic area `>18 cm²`.\n**Why TRV instead of sPAP?** Adding an estimated RAP from IVC introduces substantial variability — peak TRV alone is far more reproducible!',
    pathophysiology:
      'Elevated pulmonary arterial pressure increases peak systolic RV–RA pressure gradient (TRV), dilates the proximal PA and right heart chambers, flattens the septum, and shortens RVOT acceleration time.',
    diagnosticReasoningPathway:
      'Measure peak CW TRV across multiple views (highest velocity!) -> check all 3 additional categories (A: Ventricles, B: PA, C: IVC/RA) -> assign Low / Intermediate / High probability -> investigate left heart/lung/CTEPH and refer for RHC.',
    clinicalManagementImplications:
      'Standardises referral for definitive right heart catheterisation while preventing inappropriate empiric PAH vasodilator therapy before haemodynamic classification.',
    examinationPearl:
      '**ESC/ERS 2022 PH Echo Probability**: **<=2.8 m/s** (Low -> Int with >=2 cats), **2.9–3.4 m/s** (Int -> **HIGH** with >=2 cats), **>3.4 m/s** (**HIGH**)! Categories = **A (Ventricles), B (PA), C (IVC/RA)**! Never diagnose PAH without **RHC (`mPAP >20`, `PAWP <=15`, `PVR >2 WU`)**!',
    commonExaminationTrap:
      'Having 2 signs from the SAME category (e.g. RV/LV >1.0 AND LV eccentricity index >1.1 — both Category A!) and upgrading probability when guidelines require signs from **>=2 DIFFERENT categories**!',
    guidelineComparisonNotes:
      'ESC/ERS 2022 PH Guidelines and ASE 2025 Right Heart Guidelines are fully harmonised on the TRV 2.8 / 3.4 m/s probability matrix and 3-category upgrade rules.',
    limitationsOfSingleViewOrData:
      'Off-axis CW interrogation underestimates TRV; always interrogate TR from A4C, RV inflow, PSAX, and subcostal views and record the highest crisp envelope.',
    guidelineIds: ['esc-ers-2022-ph', 'ase-2025-right-heart-ph'],
  }),
];
