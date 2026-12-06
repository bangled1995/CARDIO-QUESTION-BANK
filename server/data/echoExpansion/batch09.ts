import type { CardiologyEchoQuestionRecord } from '../../../src/types/echoQuestions.ts';
import { buildEchoExpansionQuestion } from './echoExpansionHelpers.ts';

/**
 * Phase 7C Echocardiography Masterclass Expansion — Batch 09 (14 questions: ECHO-EXP-113 to ECHO-EXP-126)
 * Categories: Pericardial disease (2 -> 14/14 = 15/15!), Endocarditis and cardiac masses (7 -> 7/7 = 10/10!), Congenital and aortic disease (5/8)
 */
export const ECHO_EXPANSION_BATCH_09: CardiologyEchoQuestionRecord[] = [
  buildEchoExpansionQuestion({
    num: 113,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Pericardial Strain ("Strain Reversus") & Epicardial Tethering in Constrictive Pericarditis — 2D Speckle-Tracking Distinction from Restrictive Cardiomyopathy',
    category: 'Pericardial disease',
    subcategory: 'Constrictive pericarditis 2D strain pattern',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '57-year-old male with chronic dyspnoea, elevated JVP, AF, and difficult-to-interpret respiratory mitral inflow variation undergoing 2D strain TTE',
    medicalHistory: 'Prior mediastinal radiation for Hodgkin lymphoma 14 years ago; AF makes mitral E respiratory variation inconsistent; evaluating constriction vs radiation-induced restrictive cardiomyopathy.',
    clinicalExamination: 'BP 116/74 mmHg, HR 82 bpm (AF), elevated JVP with Kussmaul sign, peripheral oedema.',
    investigations: [{ parameter: '2D Speckle-Tracking Strain & TDI', siValue: 'Global LV longitudinal strain = −17.2%; Regional bull’s-eye shows PRESERVED SEPTAL longitudinal strain (−21%) WITH SELECTIVELY REDUCED LV LATERAL / FREE-WALL longitudinal strain (−11%) ["Strain Reversus"!]; Circumferential strain & LV twist markedly depressed; Septal e′ = 11.5 cm/s > Lateral e′ = 6.5 cm/s' }],
    clinicalVignette:
      'In a 57-year-old man with atrial fibrillation 14 years after mediastinal radiation (making mitral respiratory variation difficult to interpret), 2D speckle-tracking shows **preserved septal longitudinal strain (−21%)** with **selectively blunted LV lateral/anterior/inferior free-wall strain (−11%)** ("strain reversus"), alongside **depressed circumferential strain and twist**. Why does **constrictive pericarditis** produce this exact strain pattern, and how does it contrast with **restrictive cardiomyopathy (e.g. cardiac amyloidosis)**?',
    options: [
      'Constrictive pericarditis spares circumferential strain/twist while destroying septal longitudinal strain',
      '**IN CONSTRICTIVE PERICARDITIS, PERICARDIAL ADHESION/FIBROSIS EXTERNALLY TETHERS THE EPICARDIAL FREE WALLS — SELECTIVELY IMPAIRING LV FREE-WALL LONGITUDINAL STRAIN ("STRAIN REVERSUS": SEPTAL > FREE-WALL STRAIN!) AND MARKEDLY DEPRESSING SUBEPICARDIAL CIRCUMFERENTIAL STRAIN & LV TWIST, WHILE SPARING THE INTERVENTRICULAR SEPTUM (which is NOT encased by the pericardium!)** Conversely, **RESTRICTIVE CARDIOMYOPATHY (intrinsic subendocardial/myocardial disease)** impairs **GLOBAL LONGITUDINAL STRAIN (including the septum, often with apical sparing in amyloid!)** while **relativity preserving circumferential strain and twist**! This makes **septal vs free-wall strain ("strain reversus")** an invaluable **rhythm-independent** tool even in atrial fibrillation!',
      'Atrial fibrillation makes 2D strain and TDI annulus reversus completely unusable',
      'Preserved septal strain with reduced free-wall strain proves acute lateral wall myocardial infarction',
      'Radiation heart disease causes ONLY pure constrictive pericarditis and never affects myocardium or valves',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Exact opposite! Subepicardial fibres govern **circumferential strain and LV twist** -> pericardial tethering in **constriction** selectively blunts **free-wall longitudinal strain, circumferential strain, and twist**, while sparing the unencased **septum**!',
      'Correct: **Constriction** = **Pericardial tethering of free walls -> "Strain Reversus" (preserved SEPTAL LS > impaired FREE-WALL LS) + depressed circumferential strain/twist**; **Restriction** = **impaired global/septal longitudinal strain + preserved circumferential strain/twist**!',
      'Incorrect: Unlike respiratory mitral inflow variation (confounded by irregular AF cycles!), **annulus reversus (`septal e′ > lateral e′`)**, **septal bounce**, and **strain reversus (`septal LS > free-wall LS`)** remain highly reliable in AF!',
      'Incorrect: Circumferential free-wall tethering (lateral + anterior + inferior free walls affected simultaneously with spared septum and preserved LVEF) is the signature of **pericardial constriction**, NOT single-territory coronary infarction!',
      'Incorrect: Important clinical caveat — **mediastinal radiation** frequently causes **MIXED constrictive pericarditis + restrictive myocardial fibrosis + calcific valvular disease** (which carries the worst surgical pericardiectomy prognosis and requires CMR + invasive cath evaluation)!',
    ],
    correctAnswerExplanation:
      '**2D Speckle-Tracking Mechanics: Constrictive Pericarditis vs Restrictive Cardiomyopathy** (**ASE 2025 Diastolic Function / ESC 2025 Myo-Peri**):\n- **Anatomic Basis**: The fibrous pericardium adheres to the **LV/RV FREE WALLS (subepicardial layer)**, whereas the **INTERVENTRICULAR SEPTUM** sits entirely inside the heart free of pericardial tethering.\n- **Constrictive Pericarditis Strain Signature**:\n  - **Preserved Septal Longitudinal Strain** vs **selectively reduced LV Lateral/Free-Wall Longitudinal Strain** (**"Strain Reversus"** — speckle-tracking parallel of **annulus reversus**!)\n  - **Markedly reduced Circumferential Strain & LV Twist/Torsion** (epicardial tethering!)\n- **Restrictive Cardiomyopathy Strain Signature**:\n  - **Severely reduced Global & Septal Longitudinal Strain** (subendocardial disease; e.g. basal-to-apical gradient in amyloid)\n  - **Relatively preserved Circumferential Strain & Twist**!\n- **Post-Radiation Caveat**: Radiation patients often suffer **BOTH** pericardial constriction AND myocardial restriction — verify preserved myocardial reserve/septal e′ before referring for pericardiectomy!',
    pathophysiology:
      'Fibrous epicardial-pericardial adhesions mechanically anchor the outer free-wall myocardial layers (blunting free-wall longitudinal strain, circumferential shortening, and apical-basal twist) while leaving the unattached interventricular septum free to shorten vigorously.',
    diagnosticReasoningPathway:
      'Suspected constriction in AF or post-radiation -> integrate septal bounce + annulus reversus + hepatic expiratory reversal + 2D strain reversus (septal > free-wall LS) + CMR/cath to exclude coexistent radiation myocardial restriction.',
    clinicalManagementImplications:
      'Separates pure surgically curable constriction from radiation-induced restrictive cardiomyopathy where pericardiectomy carries high perioperative mortality.',
    examinationPearl:
      '**Constrictive Pericarditis "Strain Reversus"**: Pericardium tethers the **FREE WALL** (spares the septum!) -> **Preserved SEPTAL LS > Reduced FREE-WALL LS** + **reduced circumferential strain & twist**! Works even in **AF**!',
    commonExaminationTrap:
      'Misdiagnosing radiation-induced mixed constrictive-restrictive disease as pure constriction without inspecting septal e′, septal strain, and CMR myocardial LGE.',
    guidelineComparisonNotes:
      'ASE 2025 Diastolic Function and ESC 2025 Myo-Peri Guidelines recognise 2D speckle-tracking free-wall tethering ("strain reversus") as a valuable adjunct when respiratory Doppler is equivocal (e.g. AF).',
    limitationsOfSingleViewOrData:
      'Suboptimal lateral wall acoustic windows can artificially drop lateral strain; verify tracking quality across all apical views.',
    guidelineIds: ['ase-2025-diastolic-function', 'esc-2025-myo-peri', 'eacvi-ase-2015-strain-standardization'],
  }),

  buildEchoExpansionQuestion({
    num: 114,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Pericardial Effusion in Acute Pericarditis vs Myopericarditis — High-Risk Hospitalisation Triage Indicators (ESC 2025)',
    category: 'Pericardial disease',
    subcategory: 'Acute pericarditis and myopericarditis triage',
    difficulty: 'Foundation',
    questionType: 'Management and clinical decision-making',
    guidelineFramework: 'ESC',
    patientDemographics: '34-year-old male presenting to ED with pleuritic chest pain, diffuse concave ST elevation, hs-TnI 1,450 ng/L, and mild regional inferolateral hypokinesia on TTE',
    medicalHistory: 'Viral upper respiratory tract infection 1 week ago; sharp positional chest pain plus markedly elevated troponin; unobstructed coronary arteries on CTCA.',
    clinicalExamination: 'BP 124/76 mmHg, HR 88 bpm, temperature 38.4°C, pericardial rub audible.',
    investigations: [{ parameter: 'ED Bedside TTE & Biomarkers', siValue: 'Small circumferential pericardial effusion (7 mm, NO tamponade); HOWEVER, focal inferolateral hypokinesia with LVEF 48% and markedly elevated hs-TnI (1,450 ng/L); CTCA excludes obstructive CAD' }],
    clinicalVignette:
      'A 34-year-old man presents with viral pleuritic chest pain, fever 38.4°C, diffuse ST elevation, **markedly elevated hs-TnI (1,450 ng/L)**, unobstructed coronaries on CTCA, a small 7-mm effusion, and **focal inferolateral hypokinesia (LVEF 48%)**. Under the **ESC 2025 Myo-Peri (Myocarditis & Pericarditis) Guidelines**, what is the exact clinical classification (myopericarditis vs perimyocarditis), which **HIGH-RISK triage predictors mandate inpatient admission**, and what **exercise restriction** is required?',
    options: [
      'Uncomplicated acute idiopathic pericarditis — discharge home immediately on ibuprofen and allow immediate marathon training',
      '**PERIMYOCARDITIS (predominant myocardial involvement evidenced by elevated troponin PLUS NEW FOCAL/GLOBAL LV SYSTOLIC DYSFUNCTION [LVEF 48% / regional hypokinesia], whereas MYOPERICARDITIS has elevated troponin with PRESERVED normal LV systolic function)!** Per **ESC 2025 Myo-Peri Guidelines**, **ANY major high-risk indicator** mandates **INPATIENT HOSPITAL ADMISSION & TELEMETRY MONITORING**: **(1) Fever >38°C, (2) Subacute onset, (3) Large pericardial effusion (>20 mm) or cardiac tamponade, (4) Failure of NSAIDs after 7 days, OR (5) MYOCARDIAL INVOLVEMENT (elevated troponin / reduced LVEF / arrhythmia)!** Management requires **inpatient rhythm telemetry + Cardiac MRI (confirming non-ischaemic subepicardial LGE/oedema) + lower-dose/cautious anti-inflammatory control (avoid high-dose aggressive NSAIDs in overt myocarditis!) + HFrEF/HFmrEF GDMT + STRICT EXERCISE RESTRICTION (minimum 3–6 months for myocarditis/perimyocarditis until LVEF, biomarkers, ECG, and CMR inflammation resolve!)**!',
      'High-dose corticosteroids should be started immediately as routine first-line therapy for viral perimyocarditis',
      'Small pericardial effusions (<10 mm) never occur in acute myocarditis',
      'Once chest pain resolves after 5 days, athletes with perimyocarditis can immediately resume competitive sports',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Elevated troponin + **new LVEF reduction (48%) / regional WMA** + fever >38°C are MAJOR high-risk indicators requiring **hospitalisation, telemetry, CMR, and >=3–6 months exercise restriction** (risk of sudden arrhythmic death during exercise!)!',
      'Correct: **Perimyocarditis** = pericarditis + troponin + **NEW LV dysfunction (WMA / LVEF <50%)** (vs **myopericarditis** = normal LVEF)! **High-risk admission criteria**: fever >38°C, subacute onset, large effusion >20 mm/tamponade, NSAID failure, or **myopericardial involvement** -> **admit + telemetry + CMR + >=3–6 months exercise restriction**!',
      'Incorrect: Routine empirical corticosteroids are NOT first-line for uncomplicated viral perimyocarditis (reserved for autoimmune/giant-cell/eosinophilic/sarcoid myocarditis after excluding active viral replication!).',
      'Incorrect: Small pericardial effusions commonly accompany acute myopericarditis/perimyocarditis.',
      'Incorrect: Exercising during active myocardial inflammation carries a **major risk of lethal ventricular arrhythmia / sudden cardiac death** — strict restriction for **at least 3–6 months** (confirmed by normal biomarkers, LVEF, Holter, and repeat CMR) is mandatory!',
    ],
    correctAnswerExplanation:
      'The **ESC 2025 Myo-Peri Guidelines** unified acute pericarditis and acute myocarditis into an integrated inflammatory myopericardial syndrome (**IMPS**):\n- **Myopericarditis** (pericarditis predominant): Clinical pericarditis + **elevated troponin** + **NORMAL LV systolic function** (no new WMA/LVEF drop).\n- **Perimyocarditis** (myocarditis predominant): Pericarditis + **elevated troponin** + **NEW focal or global LV systolic dysfunction (LVEF <50% / regional WMA)**.\n- **High-Risk Admission Triggers**: Fever `>38°C`, subacute course, **large effusion (`>20 mm`)** or **tamponade**, NSAID non-response after 1 week, immunosuppression, trauma, anticoagulation, OR **myopericarditis/perimyocarditis**!\n- **Echo & CMR Roles**: Bedside TTE detects **effusion size, tamponade, and new LVEF/WMA/GLS impairment** immediately; **CMR (Updated Lake Louise Criteria: T2 oedema + subepicardial/mid-wall LGE)** confirms myocarditis and guides return-to-play after **>=3–6 months strict exercise restriction**!',
    pathophysiology:
      'Shared cardiotropic viral/immune inflammation injures both pericardial serosa and adjacent subepicardial myocardium, creating an acute arrhythmogenic substrate amplified by adrenergic surges during exercise.',
    diagnosticReasoningPathway:
      'Acute pericarditic chest pain + elevated troponin -> immediate bedside TTE (effusion/tamponade + LVEF/WMA/GLS) -> exclude CAD (CTCA/angio) -> admit on telemetry -> perform CMR -> restrict exercise >=3–6 months + follow TTE/biomarkers.',
    clinicalManagementImplications:
      'Prevents sudden arrhythmic death in young adults/athletes returning prematurely to vigorous exercise during active myocardial inflammation.',
    examinationPearl:
      '**ESC 2025 IMPS Triage**: **Myopericarditis** = high cTn + **NORMAL LVEF**; **Perimyocarditis** = high cTn + **NEW LV DYSFUNCTION (WMA/LVEF <50%)** -> **ADMIT + Telemetry + CMR + >=3–6 months Exercise Restriction**!',
    commonExaminationTrap:
      'Discharging a young man with "viral pericarditis" home from the ED without noticing a mild inferolateral WMA (LVEF 48%) and troponin 1,450 ng/L.',
    guidelineComparisonNotes:
      'ESC 2025 Myo-Peri Guidelines explicitly formalise the unified Inflammatory Myopericardial Syndrome (IMPS) spectrum and CMR-guided return-to-exercise protocol.',
    limitationsOfSingleViewOrData:
      'Subtle focal myocarditis often has completely normal LVEF on 2D TTE; 2D GLS and cardiac MRI (T1/T2 mapping + LGE) are far more sensitive.',
    guidelineIds: ['esc-2025-myo-peri'],
  }),

  buildEchoExpansionQuestion({
    num: 115,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Endocarditis and cardiac masses',
    linkedEchoCaseId: 'echo_case_pilot_016',
    title: 'Right-Sided Infective Endocarditis (Tricuspid Valve IE) — 2023 Duke-ISCVID / ESC Echo Criteria & Surgical Indications',
    category: 'Infective endocarditis',
    subcategory: 'Right-sided infective endocarditis',
    difficulty: 'Advanced',
    questionType: 'Management and clinical decision-making',
    guidelineFramework: 'ESC',
    patientDemographics: '33-year-old male with Staphylococcus aureus bacteraemia, bilateral cavitating septic pulmonary emboli, and a large mobile tricuspid vegetation (linked authentic case: echo_case_pilot_016)',
    medicalHistory: 'History of intravenous drug use; persistent fever and positive MSSA blood cultures for 9 days despite targeted IV flucloxacillin.',
    clinicalExamination: 'BP 110/68 mmHg, HR 108 bpm, fever 38.8°C, holosystolic murmur increasing with inspiration, bilateral pulmonary infiltrates.',
    investigations: [{ parameter: 'A4C / RV Inflow TTE (`echo_case_pilot_016`)', siValue: 'Large, shaggy, independently mobile 24-mm vegetation attached to the ATRIAL surface of the anterior tricuspid leaflet prolapsing into the RA/RV; Severe tricuspid regurgitation with right heart dilatation; Normal left-sided valves; Recurrent cavitating septic pulmonary emboli on CT chest' }],
    clinicalVignette:
      'On this authentic apical 4-chamber study (`echo_case_pilot_016`) showing **right-sided tricuspid valve infective endocarditis**, a 33-year-old man has a **24-mm mobile tricuspid vegetation**, **severe TR**, **recurrent septic pulmonary emboli**, and **persistent MSSA bacteraemia (>7 days)** despite appropriate IV antibiotics. Where on a valve leaflet do vegetations classically attach, and what are the **ESC 2023 IE Guidelines surgical indications specifically for RIGHT-SIDED (Tricuspid) IE** (compared with left-sided IE)?',
    options: [
      'Any tricuspid vegetation >10 mm mandates immediate emergency valve replacement on day 1 identically to left-sided mitral/aortic IE',
      'Vegetations classically attach to the high-pressure ventricular surface of the tricuspid and mitral valves',
      '**VEGETATIONS CLASSICALLY ATTACH TO THE LOW-PRESSURE UPSTREAM SIDE OF THE VALVE (ATRIAL side of tricuspid/mitral valves; VENTRICULAR/LVOT side of aortic valve!)** Because most right-sided IE responds well to antibiotics alone (75–85%), **surgery for RIGHT-SIDED IE has HIGHER thresholds than left-sided IE!** Per **ESC 2023 IE Guidelines**, surgery (preferring **valve REPAIR / vegetectomy** over replacement whenever feasible!) is indicated for: **(1) Persistent bacteraemia >7 days despite appropriate antimicrobial therapy (or difficult organisms like fungi/MRSA failure), (2) Large persistent tricuspid vegetation >20 mm WITH recurrent septic pulmonary emboli, OR (3) Right heart failure secondary to severe TR poorly responsive to diuretics!** (In contrast, **LEFT-SIDED IE** uses **>10 mm** with embolism/severe regurgitation for urgent surgery!)',
      'Prosthetic mechanical tricuspid valve replacement is strongly preferred over native tricuspid repair in active IV drug use',
      'Right-sided endocarditis never requires exclusion of concomitant left-sided valve involvement',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: **>10 mm** is the **LEFT-SIDED** IE vegetation cut-off — **RIGHT-SIDED tricuspid IE** uses a **>20 mm** threshold (plus recurrent septic pulmonary emboli, persistent bacteraemia >7 days, or refractory RHF)!',
      'Incorrect: Vegetations grow on the **LOW-PRESSURE side** of the regurgitant orifice (Venturi/Bernoulli low-velocity zone): **ATRIAL surface of MV & TV**, **VENTRICULAR surface of AV & PV**!',
      'Correct: **Vegetations = low-pressure side** (atrial MV/TV; ventricular AV/PV)! **Right-sided IE surgical triggers (ESC 2023)**: **>20 mm vegetation + recurrent septic PE**, **persistent bacteraemia >7 days** (or fungal), or **refractory RHF from severe TR** — preferring **valve REPAIR / percutaneous aspiration (AngioVac)** over mechanical replacement!',
      'Incorrect: **Native valve REPAIR / vegetectomy** (or bioprosthesis only if unrepairable) is strongly preferred — mechanical valves in the tricuspid position have very high thrombosis risk and poor adherence in active IVDU!',
      'Incorrect: Always inspect ALL FOUR valves carefully (and add TOE if prosthetic valves, CIED leads, or poor windows) — up to 10–15% have concurrent left-sided involvement!',
    ],
    correctAnswerExplanation:
      '**Right-Sided Infective Endocarditis (Tricuspid Valve IE — authentic case `echo_case_pilot_016`)** vs **Left-Sided IE** (**ESC 2023 IE Guidelines**):\n- **Classic Vegetation Location**: **Low-pressure side** of leaflet closure line -> **ATRIAL side** of MV & TV; **VENTRICULAR side** of AV & PV; independently mobile with erratic motion.\n- **Surgical Thresholds — RIGHT-SIDED vs LEFT-SIDED (Classic Board Distinction!)**:\n  - **Left-Sided IE (ESC 2023)**: Urgent surgery for **vegetation >10 mm** after >=1 embolic event (or **isolated >10 mm** with severe valve disease/low surgical risk — **Class I/IIa**!).\n  - **Right-Sided IE (ESC 2023)**: Medical therapy cures 75–85%! Operate ONLY for: **(1) Persistent bacteraemia >7 days** despite optimal antibiotics (or fungi), **(2) Persistent vegetation >20 mm WITH recurrent septic pulmonary emboli**, or **(3) Refractory right heart failure from severe TR**! (Percutaneous **vacuum-assisted debulking [AngioVac]** is an emerging Class IIb bridge in prohibitive surgical risk; when operating, **prefer valve REPAIR over replacement**!)',
    pathophysiology:
      'High-velocity regurgitant jets denude endothelium on the low-pressure atrial side of the tricuspid leaflets, forming fibrin-platelet thrombi that are seeded by bacteraemia and shed septic emboli into the pulmonary circulation.',
    diagnosticReasoningPathway:
      'Confirm tricuspid vegetation size (>20 mm?), mobility, TR severity, RV function, and inspect all other valves + CIED leads -> monitor blood culture clearance -> engage Endocarditis Team for antibiotic vs repair/debulking decision.',
    clinicalManagementImplications:
      'Prevents unnecessary prosthetic tricuspid implantation while intervening promptly for refractory bacteraemia (>7 days) or massive (>20 mm) recurrently embolising vegetations.',
    examinationPearl:
      '**IE Vegetation Cut-Offs (ESC 2023)**: **LEFT-sided = >10 mm**; **RIGHT-sided = >20 mm (+ recurrent septic PE)**, **bacteraemia >7 days**, or **refractory RHF**! Vegetations attach to **LOW-PRESSURE side** (**Atrial MV/TV; Ventricular AV/PV**)!',
    commonExaminationTrap:
      'Applying the 10-mm left-sided vegetation surgical cut-off directly to a 13-mm antibiotic-responsive tricuspid vegetation with no persistent bacteraemia or heart failure.',
    guidelineComparisonNotes:
      'ESC 2023 IE Guidelines and 2023 Duke-ISCVID Criteria update both vegetation surgical triggers (>10 mm left vs >20 mm right) and endorse Endocarditis Team management.',
    limitationsOfSingleViewOrData:
      'Because the tricuspid valve sits anteriorly, TTE often images TV vegetations very well — yet TOE remains essential whenever CIED leads, prosthetic valves, or left-sided complications are suspected.',
    guidelineIds: ['esc-2023-endocarditis', 'duke-iscvid-2023-ie-criteria'],
  }),

  buildEchoExpansionQuestion({
    num: 116,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Endocarditis and cardiac masses',
    title: 'Prosthetic Valve Endocarditis (PVE) & 2023 Duke-ISCVID / ESC Multimodality Imaging — Role of TOE, 18F-FDG PET/CT & Cardiac CT',
    category: 'Infective endocarditis',
    subcategory: 'Prosthetic valve endocarditis imaging',
    difficulty: 'Specialist',
    questionType: 'Diagnostic imaging and workup',
    guidelineFramework: 'ESC',
    patientDemographics: '71-year-old male 2 years post-bioprosthetic AVR with persistent Enterococcus faecalis bacteraemia and an inconclusive initial TTE',
    medicalHistory: 'Surgical bioprosthetic AVR 2 years ago; 3 positive blood cultures for E. faecalis; TTE obscured by heavy prosthetic ring acoustic shadowing.',
    clinicalExamination: 'BP 126/72 mmHg, HR 88 bpm, fever 38.3°C, new soft diastolic murmur.',
    investigations: [{ parameter: 'TOE + 18F-FDG PET/CT + Cardiac CT', siValue: 'TOE shows suspicious thickening of the prosthetic sewing ring with trace paravalvular leak but no definitive oscillating vegetation; Prepared 18F-FDG PET/CT demonstrates intense FOCAL HETEROGENEOUS FDG uptake around the prosthetic aortic ring + silent splenic septic infarct; Gated Cardiac CT confirms a 9-mm perivalvular pseudoaneurysm' }],
    clinicalVignette:
      'A 71-year-old man 2 years after bioprosthetic AVR has persistent *Enterococcus faecalis* bacteraemia. TTE is shadowed and TOE is equivocal ("possible PVE"). Subsequently, **18F-FDG PET/CT** reveals intense **focal heterogeneous perivalvular uptake** and **gated cardiac CT** confirms a 9-mm perivalvular pseudoaneurysm. Under the **ESC 2023 IE Guidelines & 2023 Duke-ISCVID Criteria**, how do **18F-FDG PET/CT** and **Cardiac CT** reclassify this case, and what is the **key post-implant timing caveat** for interpreting 18F-FDG PET/CT?',
    options: [
      'A negative TTE reliably rules out prosthetic valve endocarditis',
      '18F-FDG PET/CT and Cardiac CT are strictly minor criteria and cannot upgrade Possible PVE to Definite PVE',
      '**BOTH ABNORMAL FOCAL/HETEROGENEOUS PERIVALVULAR 18F-FDG PET/CT UPTAKE AND PERIVALVULAR LESIONS (ABSCESS/PSEUDOANEURYSM/FISTULA) ON GATED CARDIAC CT ARE FORMAL MAJOR IMAGING CRITERIA (ESC 2023 & 2023 Duke-ISCVID), IMMEDIATELY UPGRADING "POSSIBLE PVE" TO "DEFINITE PVE" (raising diagnostic sensitivity from ~70% to >90–95%)!** Furthermore, **2023 ESC / Duke-ISCVID REMOVED the strict rigid 3-month postoperative FDG-PET exclusion ban** (previously <3 months was banned due to sterile postoperative inflammation; now **<3 months post-surgery requires cautious pattern-based expert reading** — looking for **intense FOCAL/heterogeneous uptake** vs diffuse homogeneous surgical-glue uptake — or **WBC-SPECT/CT** for higher specificity in the early postoperative window)!',
      'Diffuse homogeneous FDG uptake around a 3-week-old BioGlue surgical suture line is 100% specific for prosthetic valve endocarditis',
      '18F-FDG PET/CT has higher sensitivity for small mobile native-valve vegetations than TOE',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: TTE sensitivity for **prosthetic valve endocarditis** is poor (~40–55%) due to metallic/ring acoustic shadowing -> **TOE is MANDATORY in ALL suspected PVE** (and repeat TOE in 5–7 days if initially negative yet suspicion stays high)!',
      'Incorrect: Both **18F-FDG PET/CT** (abnormal prosthetic/CIED activity) and **Gated Cardiac CT** (vegetations, perforation, abscess, pseudoaneurysm, fistula, dehiscence) are **MAJOR IMAGING CRITERIA** in **ESC 2023 & 2023 Duke-ISCVID**!',
      'Correct: **18F-FDG PET/CT + Gated Cardiac CT** are **MAJOR IMAGING CRITERIA** upgrading Possible -> **Definite PVE** (plus whole-body PET catches silent peripheral septic emboli like splenic/vertebral abscesses!); early post-op (<3 months) requires careful distinction of **focal heterogeneous (infection)** vs **diffuse homogeneous (sterile inflammation/BioGlue)** uptake!',
      'Incorrect: **Diffuse homogeneous** uptake along a fresh surgical suture line or BioGlue is a classic **FALSE POSITIVE** on FDG-PET — **FOCAL/HETEROGENEOUS intense uptake** (especially matching CT anatomical damage!) favours true PVE!',
      'Incorrect: Exact opposite! **TOE** has far higher temporal/spatial resolution for small mobile **NATIVE valve** vegetations (FDG-PET has poor sensitivity ~20–30% for native-valve IE and is primarily indicated for **PROSTHETIC valves, aortic grafts, and CIEDs**)!',
    ],
    correctAnswerExplanation:
      '**Multimodality Imaging in Prosthetic Valve Endocarditis (PVE) — ESC 2023 IE & 2023 Duke-ISCVID Criteria**:\n1. **First-Line**: TTE followed immediately by **MANDATORY TOE** (sensitivity ~80–85% for PVE; if negative & suspicion stays high, repeat TOE in 5–7 days!).\n2. **Escalation for "Possible" / Equivocal PVE (Class I)**:\n   - **Gated Cardiac CT**: **MAJOR CRITERION** — superior to TOE for **prosthetic perivalvular abscesses, pseudoaneurysms, fistulae** (zero acoustic shadowing!) AND maps coronary arteries non-invasively pre-op!\n   - **18F-FDG PET/CT** (high-fat, low-carb myocardial suppression prep!): **MAJOR CRITERION** for **PVE, vascular grafts, & CIEDs** — raises PVE sensitivity to **>90–95%** AND simultaneously detects silent extracardiac septic emboli (spleen, spine, mycotic aneurysms) or occult colorectal neoplasm (especially with *S. gallolyticus* or *E. faecalis*!).\n   - **Timing Update (2023)**: Early post-op (<3 months) is no longer an absolute contraindication, but requires expert pattern interpretation (**focal/heterogeneous = PVE** vs **diffuse/homogeneous BioGlue = false positive**) or **radiolabelled WBC SPECT/CT** (highest specificity early post-op!).\n3. **Remember**: FDG-PET has **low sensitivity for NATIVE valve IE** (do NOT use it to rule out native IE — rely on TOE!).',
    pathophysiology:
      'Prosthetic sewing rings and metal stents cast dense ultrasonic shadows hiding perivalvular invasion; activated neutrophils/macrophages in perivalvular abscesses avidly trap 18F-FDG while gated CT resolves anatomical pseudoaneurysms cleanly.',
    diagnosticReasoningPathway:
      'Suspected PVE -> TTE + mandatory TOE -> if equivocal ("Possible PVE") or perivalvular complication suspected -> add prepared 18F-FDG PET/CT and/or Gated Cardiac CT -> Definite PVE + Endocarditis Team surgical plan!',
    clinicalManagementImplications:
      'Eliminates diagnostic delay in shadowed mechanical/bioprosthetic valves and detects occult perivalvular pseudoaneurysms requiring urgent surgery.',
    examinationPearl:
      '**PVE Multimodality Imaging (ESC 2023 / Duke-ISCVID)**: **TOE mandatory**, then **18F-FDG PET/CT** & **Gated Cardiac CT** are **MAJOR CRITERIA** upgrading Possible -> Definite PVE! Remember: **FDG-PET is for PROSTHETIC valves / CIEDs (LOW sensitivity in NATIVE IE!)**!',
    commonExaminationTrap:
      'Using a negative 18F-FDG PET/CT to "rule out" native mitral valve endocarditis — FDG-PET has only ~20–30% sensitivity for small mobile native-valve vegetations!',
    guidelineComparisonNotes:
      'Both ESC 2023 IE Guidelines and 2023 Duke-ISCVID Criteria formally elevated Cardiac CT and 18F-FDG PET/CT to Major Imaging Criteria and relaxed the rigid 3-month post-implant PET ban.',
    limitationsOfSingleViewOrData:
      'Always prepare patients properly (high-fat, zero-carb diet + prolonged fast + optional IV heparin) before cardiac FDG-PET, otherwise physiological myocardial uptake obscures the valve ring.',
    guidelineIds: ['esc-2023-endocarditis', 'duke-iscvid-2023-ie-criteria'],
  }),

  buildEchoExpansionQuestion({
    num: 117,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Endocarditis and cardiac masses',
    title: 'CIED Lead-Related Endocarditis — Echo Differentiation of Benign Fibrin Strands ("Lead Strands") vs True Vegetations & Mandatory Extraction Rules',
    category: 'Infective endocarditis',
    subcategory: 'CIED lead endocarditis',
    difficulty: 'Specialist',
    questionType: 'Management and clinical decision-making',
    guidelineFramework: 'ESC',
    patientDemographics: '69-year-old male with a dual-chamber ICD and Staphylococcus aureus bacteraemia undergoing TOE',
    medicalHistory: 'Dual-chamber ICD implanted 5 years ago; presented with fever, warm tender generator pocket, and 4 positive MRSA blood cultures.',
    clinicalExamination: 'BP 116/70 mmHg, HR 96 bpm, fever 38.5°C, erythematous swollen left infraclavicular ICD pocket.',
    investigations: [{ parameter: 'TOE Bicaval & RV Inflow Views', siValue: 'Irregular, shaggy, independently oscillating 16-mm echodensity attached to the right atrial segment of the RV ICD lead with mild TR; Normal aortic and mitral valves' }],
    clinicalVignette:
      'A 69-year-old man with a dual-chamber ICD presents with **pocket erythema, MRSA bacteraemia**, and a **16-mm shaggy mobile mass on the atrial segment of his RV ICD lead** on TOE. What is the **MANDATORY definitive treatment** per **ESC 2023 IE Guidelines**, how do you distinguish an **incidental benign fibrin lead strand** in an afebrile patient from true CIED endocarditis, and what **vegetation size cut-off** guides **percutaneous vs surgical lead extraction**?',
    options: [
      'Treat with 6 weeks of IV vancomycin alone while leaving the infected ICD generator and leads in place',
      'Incidental thin mobile strands seen on pacemaker leads in completely afebrile patients with negative blood cultures always mandate urgent lead extraction',
      '**COMPLETE HARDWARE REMOVAL (PERCUTANEOUS TRANSVENOUS EXTRACTION OF BOTH GENERATOR AND ALL LEADS — Class I, ESC 2023!) PLUS TARGETED IV ANTIBIOTICS!** Antibiotics alone NEVER sterilise biofilm-coated hardware (relapse/mortality >50–80%)! **Percutaneous transvenous lead extraction** is preferred for vegetations **<=20 mm** (and often selected >20 mm with percutaneous aspiration/AngioVac!), whereas **surgical extraction (or pre-extraction percutaneous aspiration debulking)** is considered for **very large (>20 mm) mobile vegetations** at high risk of massive septic pulmonary embolism! Conversely, in **COMPLETELY AFEBRILE asymptomatic patients with negative blood cultures**, incidental thin linear **benign fibrin sheaths/thrombi ("lead strands" — seen in 10–30% of normal leads!)** require **NO antibiotics and NO extraction**!',
      'Generator pocket removal alone while capping and abandoning the infected transvenous leads inside the heart is curative',
      'Re-implant the new permanent ICD on the exact same ipsilateral side 24 hours after extraction while blood cultures remain positive',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: **Antibiotics alone WITHOUT complete CIED extraction** fails due to bacterial biofilm and carries catastrophic relapse and mortality!',
      'Incorrect: **Incidental benign fibrin lead strands / small clots** are detected in **10–30% of completely healthy, afebrile CIED patients** — NEVER extract or give 6 weeks of antibiotics without clinical/microbiologic evidence of infection!',
      'Correct: **Definite CIED infection (pocket infection or lead IE) -> Class I COMPLETE SYSTEM EXTRACTION (generator + ALL leads!)** + IV antibiotics! **>20 mm** vegetation -> consider **surgical extraction or vacuum debulking**! Wait for **>=72 hours negative blood cultures (or 2 weeks if vegetations/valve IE!)** before **CONTRALATERAL re-implantation**!',
      'Incorrect: Capping and leaving infected leads behind guarantees persistent refractory sepsis/relapse — **ALL hardware must come out**!',
      'Incorrect: Re-implantation must be **DELAYED** until infection clears (**>=72 h negative blood cultures**, or **>=2 weeks if lead/valvular vegetations were present**!) and placed on the **CONTRALATERAL side** (or leadless/subcutaneous ICD)!',
    ],
    correctAnswerExplanation:
      '**CIED-Related Infective Endocarditis (ESC 2023 IE Guidelines)**:\n1. **Imaging**: Always perform **TOE** (much higher sensitivity than TTE for SVC/RA lead segments!) + **18F-FDG PET/CT** (high diagnostic accuracy for pocket infection & lead IE when TOE is inconclusive!).\n2. **Critical Distinction**: Up to **10–30% of uninfected leads** carry benign mobile **fibrin strands/thrombi** on echo — ALWAYS interpret lead echodensities strictly within the clinical/microbiological context!\n3. **Definitive Management (Class I)**: **COMPLETE SYSTEM EXTRACTION** (generator + ALL leads, even if infection appears confined to the pocket!) + targeted IV antimicrobials.\n   - **Percutaneous transvenous extraction** is first-line; for **large lead vegetations >20 mm**, consider **open surgical extraction** OR **percutaneous vacuum-assisted aspiration (AngioVac) before transvenous extraction** to prevent massive PE.\n4. **Re-Implantation Timing**: Re-evaluate whether the device is still truly needed! If required, implant on the **CONTRALATERAL side** (or **leadless pacemaker / S-ICD**) ONLY after **>=72 hours of negative blood cultures** (or **>=2 weeks** if vegetations/valvular IE were present — bridge pacing-dependent patients with an active-fixation externalised temporary pacemaker)!',
    pathophysiology:
      'Bacteria (predominantly S. aureus and coagulase-negative staphylococci) form an antibiotic-impermeable glycocalyx biofilm along polymer/metal lead surfaces that cannot be eradicated without physical hardware removal.',
    diagnosticReasoningPathway:
      'Suspected CIED infection -> blood cultures + TOE (inspect RA/SVC/RV lead segments & tricuspid valve) + FDG-PET if equivocal -> confirm CIED IE -> Class I complete extraction (evaluate >20 mm debulking/surgery) -> delayed contralateral re-implantation after clearance.',
    clinicalManagementImplications:
      'Prompt complete lead extraction dramatically slashes CIED endocarditis mortality compared with delayed extraction or antibiotic-only therapy.',
    examinationPearl:
      '**CIED Endocarditis (ESC 2023)**: **Class I = COMPLETE EXTRACTION (generator + ALL leads)** + IV antibiotics! **>20 mm** vegetation -> consider **surgical extraction or AngioVac debulking**! Re-implant **CONTRALATERALLY** after **>=72h (2 wks if vegetations)** negative cultures! **Afebrile incidental lead strands -> DO NOT EXTRACT!**',
    commonExaminationTrap:
      'Extracting a pacemaker lead in an afebrile asymptomatic patient undergoing routine TOE for AF cardioversion because an incidental 6-mm mobile fibrin strand was spotted on the RV lead.',
    guidelineComparisonNotes:
      'ESC 2023 IE Guidelines and EHRA CIED Infection Consensus fully align on Class I complete extraction, 20-mm debulking/surgical threshold, and contralateral delayed re-implantation.',
    limitationsOfSingleViewOrData:
      'Intracardiac echocardiography (ICE) and 18F-FDG PET/CT add high diagnostic yield when acoustic lead reverberations obscure TOE assessment.',
    guidelineIds: ['esc-2023-endocarditis', 'duke-iscvid-2023-ie-criteria'],
  }),

  buildEchoExpansionQuestion({
    num: 118,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Endocarditis and cardiac masses',
    title: 'Primary Cardiac Tumours on Echocardiography — Left Atrial Myxoma vs Papillary Fibroelastoma vs Cardiac Angiosarcoma vs Rhabdomyoma',
    category: 'Cardiac tumours and masses',
    subcategory: 'Primary cardiac tumours echo differentiation',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '54-year-old female presenting with transient ischaemic attack, constitutional low-grade fever, elevated ESR, and a mobile LA mass',
    medicalHistory: 'No AF or valvular history; transient right-arm weakness; positional dyspnoea when upright.',
    clinicalExamination: 'BP 122/74 mmHg, HR 78 bpm, low-pitched early diastolic "tumour plop" at apex varying with posture.',
    investigations: [{ parameter: 'TTE & Contrast Perfusion Echo', siValue: '4.2 × 3.0 cm heterogeneous gelatinous mobile mass inside the LEFT ATRIUM attached via a narrow stalk to the FOSSA OVALIS of the interatrial septum, prolapsing intermittently into the mitral orifice in diastole; Ultrasound contrast (UEA) shows PARTIAL INTERNAL VASCULAR ENHANCEMENT (distinguishing vascular tumour from avascular thrombus!)' }],
    clinicalVignette:
      'A 54-year-old woman with a TIA, elevated ESR, and positional "tumour plop" has a **4.2-cm heterogeneous mobile LA mass attached by a stalk to the FOSSA OVALIS** that exhibits **partial internal contrast enhancement with UEA**. What is the diagnosis, how does **ultrasound enhancing agent (UEA) perfusion imaging** distinguish **thrombus vs benign myxoma vs malignant angiosarcoma**, and what is the **#1 primary tumour of the HEART VALVES**?',
    options: [
      'Left atrial thrombus (thrombi show brisk bright internal contrast perfusion); lipoma is the #1 primary tumour of cardiac valves',
      '**LEFT ATRIAL MYXOMA (~75–85% arise in the LA attached to the FOSSA OVALIS; #1 primary cardiac tumour overall in adults, or tied with papillary fibroelastoma in modern echo series -> urgent SURGICAL EXCISION to prevent embolisation/sudden mitral obstruction; screen for CARNEY COMPLEX if young/familial/multiple/atypical location!)** **UEA Perfusion Echo Signature**: **(1) THROMBUS = COMPLETELY AVASCULAR (ZERO contrast enhancement!)**, **(2) BENIGN TUMOUR (e.g. Myxoma) = PARTIAL/INCOMPLETE contrast enhancement** (less than adjacent myocardium), **(3) MALIGNANT TUMOUR (e.g. Right Atrial ANGIOSARCOMA — #1 primary malignant cardiac tumour in adults, arising in the RIGHT ATRIUM with bloody pericardial effusion & wall invasion!) = HYPERVASCULAR (intense rapid contrast enhancement >= adjacent myocardium!)** And the **#1 primary tumour of the CARDIAC VALVES** is **PAPILLARY FIBROELASTOMA** ("sea anemone" frond-like avascular pedunculated mass on the DOWNSTREAM side of aortic/mitral valves)!',
      'Right atrial angiosarcoma is a benign tumour that should be observed conservatively',
      'Cardiac rhabdomyoma is the most common primary malignant cardiac tumour in elderly adults',
      'Left atrial myxomas should be treated with 6 months of warfarin anticoagulation before considering surgery',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Exact opposite! **Thrombi are AVASCULAR (ZERO UEA enhancement!)**, and **Papillary Fibroelastoma** (NOT lipoma) is the #1 primary tumour of the cardiac valves!',
      'Correct: **LA Myxoma** (fossa ovalis stalk, "tumour plop", IL-6 constitutional symptoms -> **urgent surgical resection**; check **Carney complex** if multiple/atypical/young)! **UEA Perfusion**: **Thrombus = NONE**, **Benign = PARTIAL**, **Malignant (RA Angiosarcoma) = HYPERVASCULAR**! **#1 Valvular tumour = Papillary Fibroelastoma**!',
      'Incorrect: **Cardiac Angiosarcoma** is the **#1 primary MALIGNANT cardiac tumour in adults** — classically invades the **RIGHT ATRIUM / AV groove** with **haemorrhagic pericardial effusion/tamponade** and dismal prognosis!',
      'Incorrect: **Rhabdomyoma** is the #1 primary cardiac tumour in **INFANTS / CHILDREN** (strongly linked to **Tuberous Sclerosis**, and classically **REGRESSES SPONTANEOUSLY** without surgery unless obstructing flow)!',
      'Incorrect: Anticoagulation does NOT dissolve a myxoma — **prompt surgical resection** is curative and prevents catastrophic stroke or sudden mitral orifice occlusion!',
    ],
    correctAnswerExplanation:
      'High-yield **Cardiac Masses Echocardiography Atlas**:\n1. **Contrast Perfusion Echo (UEA) Rule**:\n   - **ZERO enhancement** -> **Thrombus** (avascular!)\n   - **PARTIAL/less-than-myocardium enhancement** -> **Benign vascular tumour (Myxoma)**\n   - **INTENSE / >=myocardium hyper-enhancement** -> **Malignant tumour (Angiosarcoma / Metastasis)**!\n2. **Location & Classic Pearls**:\n   - **Myxoma**: **75–85% LA attached to FOSSA OVALIS**; IL-6 fever/ESR, TIA, positional "tumour plop" -> **surgical excision**! (Multiple/right-sided/young/lentigines -> **Carney complex [PRKAR1A]**!)\n   - **Papillary Fibroelastoma (PFE)**: **#1 primary tumour of HEART VALVES** (aortic > mitral), small (<1–2 cm), shimmering **"sea anemone"** fronds on short stalk, **does NOT destroy valve** -> surgical excision if **left-sided >=1 cm / mobile / embolic**!\n   - **Angiosarcoma**: **#1 primary MALIGNANT tumour** -> **RIGHT ATRIUM** + tissue invasion + **bloody pericardial effusion**.\n   - **Metastases**: **20–40× MORE COMMON** than ALL primary cardiac tumours combined (melanoma highest propensity; lung/breast/lymphoma most frequent by volume!).\n   - **Paediatric**: **Rhabdomyoma** (Tuberous Sclerosis -> regresses spontaneously!).',
    pathophysiology:
      'Myxomas derive from multipotent subendocardial mesenchymal cells around the fossa ovalis, secreting IL-6 (constitutional fever/ESR) and shedding gelatinous fragments (stroke) or intermittently plugging the mitral orifice (syncope/plop).',
    diagnosticReasoningPathway:
      'Identify intracardiac mass location, attachment, mobility, valve destruction, and pericardial invasion -> inject UEA contrast for vascularity (none = clot, partial = benign, brisk = malignant) -> confirm tissue character on CMR (T1/T2/LGE) -> refer for surgical excision if myxoma/left-sided PFE.',
    clinicalManagementImplications:
      'Urgent surgical resection of LA myxoma prevents fatal stroke or sudden death while UEA perfusion differentiates vascular neoplasm from clot needing anticoagulation.',
    examinationPearl:
      '**Cardiac Mass UEA Rule**: **No contrast = Thrombus**, **Partial = Benign (Myxoma)**, **Hyper-bright = Malignant (RA Angiosarcoma)**! **Fossa ovalis stalk** = **Myxoma**; **Valve "sea anemone"** = **Papillary Fibroelastoma**; **Overall #1 cardiac tumour** = **METASTASIS (20–40×)**!',
    commonExaminationTrap:
      'Forgetting that metastatic tumours are 20–40× more common than primary cardiac tumours, or misdiagnosing an avascular LAA/LA thrombus as a myxoma without contrast perfusion/CMR.',
    guidelineComparisonNotes:
      'ASE/EACVI Cardiac Masses & Contrast Echocardiography Guidelines endorse UEA perfusion imaging plus CMR tissue characterisation (T1/T2/first-pass perfusion/long-TI LGE for thrombus!) as standard workup.',
    limitationsOfSingleViewOrData:
      'Always pair TTE/UEA with **Cardiac MRI (especially long inversion-time [600 ms] LGE — thrombus stays jet-BLACK!)** to characterise solid cardiac masses definitively before surgery.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoExpansionQuestion({
    num: 119,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Endocarditis and cardiac masses',
    title: 'Lambl Excrescences vs Non-Bacterial Thrombotic Endocarditis (NBTE / Libman-Sacks) vs Papillary Fibroelastoma — Valvular Echodensity Differentiation',
    category: 'Cardiac tumours and masses',
    subcategory: 'Valvular strands and NBTE',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '64-year-old female with newly diagnosed pancreatic adenocarcinoma presenting with multiple bilateral cortical ischaemic strokes, afebrile, and negative blood cultures × 6',
    medicalHistory: 'Metastatic pancreatic cancer; afebrile; normal CRP; 6 sets of aerobic/anaerobic blood cultures and Bartonella/Coxiella serologies completely negative.',
    clinicalExamination: 'BP 122/74 mmHg, HR 84 bpm, afebrile, soft mitral systolic murmur, left hemiparesis.',
    investigations: [{ parameter: 'TOE Mitral & Aortic Valves', siValue: 'Multiple broad-based, sessile, irregular, verrucous 6–9 mm echodensities along the atrial closure lines of BOTH mitral leaflets (with mild MR, NO leaflet perforation or abscess); Also contrast against incidental 2-mm hair-like filiform strands on aortic valve closure line (Lambl excrescences)' }],
    clinicalVignette:
      'An afebrile 64-year-old woman with **pancreatic adenocarcinoma**, **multiple bilateral embolic strokes**, and **6 negative blood cultures** has **broad-based, sessile, irregular verrucous masses along the mitral closure lines** without leaflet destruction on TOE. What is the diagnosis and **first-line treatment**, and how do you distinguish it from **Lambl excrescences** and **Papillary Fibroelastoma**?',
    options: [
      'Lambl excrescences — reassure and withhold all anticoagulation',
      'Infective endocarditis — proceed to urgent surgical valve replacement on day 1 despite negative cultures and metastatic pancreatic cancer',
      '**NON-BACTERIAL THROMBOTIC ENDOCARDITIS (NBTE — "MARANTIC" ENDOCARDITIS in mucin-producing malignancy, or LIBMAN-SACKS ENDOCARDITIS in SLE/Antiphospholipid Syndrome)!** NBTE presents as **sterile fibrin-platelet verrucous vegetations** along valve closure lines (usually mitral/aortic, **afebrile, negative blood cultures, NO valve destruction/abscess**, high systemic embolism rate!) -> **FIRST-LINE TREATMENT is FULL THERAPEUTIC SYSTEMIC ANTICOAGULATION (traditionally LMWH / UFH in cancer-associated NBTE — remember warfarin is often inferior in malignancy-associated NBTE!) PLUS TREATMENT OF THE UNDERLYING MALIGNANCY / SLE!** In contrast: **(1) LAMBL EXCRESCENCES** are **benign, tiny (<2 mm thick, <10 mm long), hair-like filiform strands** at valve closure lines (wear-and-tear) requiring **NO anticoagulation or surgery**; **(2) PAPILLARY FIBROELASTOMA** is a **solitary, pedunculated, frond-like ("sea anemone") round mass** usually away from the closure line on the downstream valve surface -> **surgical excision** if left-sided mobile/embolic!',
      'Warfarin alone without LMWH is proven superior in malignancy-associated marantic NBTE',
      'Lambl excrescences require immediate surgical excision whenever seen on routine TOE',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: **Lambl excrescences** are tiny thin hair-like strands — NOT broad-based verrucous bilateral mitral masses causing recurrent cortical strokes in pancreatic cancer!',
      'Incorrect: Negative blood cultures/serologies, afebrile status, absence of leaflet destruction/abscess, and metastatic pancreatic adenocarcinoma point squarely to **sterile marantic NBTE** (treated with **anticoagulation + cancer therapy**, NOT reflexive surgery!).',
      'Correct: **NBTE (Marantic / Libman-Sacks)** = sterile verrucous vegetations along valve coaptation lines in **cancer / SLE / APS** -> **systemic anticoagulation (LMWH/UFH preferred in cancer NBTE!) + treat underlying disease**! **Lambl** = tiny benign filiform wear-and-tear strands (reassure!); **PFE** = solitary pedunculated "sea anemone" (resect if left-sided/embolic)!',
      'Incorrect: Classic clinical/board pearl — **malignancy-associated NBTE (Trousseau hypercoagulable state)** frequently recurs on warfarin; **heparin / LMWH** is historically preferred (with growing careful evaluation of DOACs only outside APS — remember DOACs are CONTRAINDICATED in high-risk triple-positive APS Libman-Sacks -> use **VKA/warfarin** in APS!)!',
      'Incorrect: **Lambl excrescences** are ubiquitous age-related wear-and-tear fibrous filaments (~40% of older adults on TOE!) and **do NOT require surgery or routine anticoagulation**!',
    ],
    correctAnswerExplanation:
      'Differentiating the **4 major valvular echodensities** on TOE (**ESC 2023 IE / ASE Cardiac Masses**):\n1. **Infective Endocarditis (IE)**: Irregular shaggy oscillating mass on **low-pressure side**, fever/bacteraemia, **DESTRUCTIVE** (perforation, abscess, severe acute regurgitation).\n2. **Non-Bacterial Thrombotic Endocarditis (NBTE — Marantic in adenocarcinoma / Libman-Sacks in SLE & APS)**: Broad-based/sessile sterile fibrin-platelet verrucae along coaptation lines, **afebrile, negative cultures, minimal valve destruction, high embolic stroke rate** -> **Systemic Anticoagulation** (**LMWH/UFH** preferred in cancer marantic NBTE; **warfarin/VKA** in APS Libman-Sacks!) + treat underlying malignancy/SLE! (Always rule out blood-culture-negative IE [*Coxiella, Bartonella*] first!)\n3. **Papillary Fibroelastoma (PFE)**: Solitary, round, shimmering **"sea anemone"** mass on a short stalk (downstream aortic/mitral surface), non-destructive -> **surgical excision** if left-sided >=1 cm / mobile / embolic.\n4. **Lambl Excrescences**: Fine, hair-like, filiform (`<2 mm` wide) wear-and-tear strands at coaptation lines -> **benign incidental finding** (reassure!).',
    pathophysiology:
      'Malignancy-driven hypercoagulability (mucin/tissue factor release) or antiphospholipid autoantibodies deposit sterile fibrin-platelet vegetations onto mildly stressed valve endothelium, which friably embolise to brain/spleen/kidneys.',
    diagnosticReasoningPathway:
      'Valvular mass + embolic strokes -> exclude IE (blood cultures + BCNE serologies) -> evaluate morphology (verrucous sessile closure-line = NBTE vs solitary sea-anemone stalk = PFE vs hair-like filament = Lambl) -> screen malignancy / SLE / APS -> initiate appropriate anticoagulation (LMWH in cancer; VKA in APS).',
    clinicalManagementImplications:
      'Targeted systemic anticoagulation (LMWH in cancer NBTE; VKA in APS) prevents devastating recurrent embolic strokes while avoiding unnecessary surgery for sterile NBTE or benign Lambl excrescences.',
    examinationPearl:
      '**Valvular Masses Quartet**: **IE** = destructive + febrile; **NBTE (Cancer/SLE)** = sterile verrucous + embolic -> **LMWH (cancer) / VKA (APS)**; **PFE** = pedunculated "sea anemone" -> **resect**; **Lambl** = tiny hair-like wear-and-tear -> **benign**!',
    commonExaminationTrap:
      'Starting lifelong warfarin or referring for cardiac surgery for incidental benign 2-mm Lambl excrescences seen on a routine TOE.',
    guidelineComparisonNotes:
      'ESC 2023 IE Guidelines emphasise ruling out blood-culture-negative IE (Coxiella/Bartonella) before diagnosing sterile NBTE and outline multidisciplinary antithrombotic management.',
    limitationsOfSingleViewOrData:
      'TTE misses up to 50% of small NBTE verrucae and papillary fibroelastomas; TOE is required when cardioembolic source is suspected.',
    guidelineIds: ['esc-2023-endocarditis', 'duke-iscvid-2023-ie-criteria'],
  }),

  buildEchoExpansionQuestion({
    num: 120,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Endocarditis and cardiac masses',
    linkedEchoCaseId: 'echo_case_pilot_019',
    title: 'Normal Anatomical Variants & Extracardiac Mass Mimics — Hiatal Hernia (`echo_case_pilot_019`), Lipomatous Hypertrophy of Interatrial Septum, Coumadin Ridge & Eustachian Valve',
    category: 'Cardiac tumours and masses',
    subcategory: 'Benign cardiac mass mimics',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '74-year-old female with gastro-oesophageal reflux presenting with an alarming large echogenic "mass" compressing the posterior left atrium on TTE (linked authentic case: echo_case_pilot_019)',
    medicalHistory: 'Long-standing GORD/dysphagia; routine TTE for hypertension flagged an "urgent giant posterior LA mass — query myxoma/sarcoma."',
    clinicalExamination: 'BP 136/78 mmHg, HR 72 bpm, completely asymptomatic from a cardiac standpoint.',
    investigations: [{ parameter: 'PLAX & A4C TTE (`echo_case_pilot_019`)', siValue: 'Large, amorphous, heterogeneous mass IMMEDIATELY POSTERIOR TO THE LEFT ATRIUM with swirling air/fluid micro-artefacts extending BEYOND the posterior pericardial boundary; Giving the patient 2 sips of CARBONATED WATER (soda) during live TTE produces immediate bright effervescent swirling bubbles INSIDE the mass, confirming its EXTRACARDIAC GI origin!' }],
    clinicalVignette:
      'On this authentic PLAX/A4C study (`echo_case_pilot_019`) of a 74-year-old woman with GORD, a large heterogeneous structure indents the posterior left atrium. Giving the patient **two sips of carbonated water during live TTE** causes bright swirling bubbles to fill the mass immediately — proving a **LARGE HIATAL HERNIA**! Which **FOUR classic benign intracardiac anatomic variants** similarly fool beginners into diagnosing cardiac tumours or thrombi?',
    options: [
      'A large hiatal hernia always requires emergency open-heart resection',
      'Lipomatous hypertrophy of the interatrial septum (LHIS) aggressively invades the fossa ovalis and requires urgent cardiac surgery',
      'The Coumadin ridge sits inside the right ventricle adjacent to the pulmonary valve',
      '**1) LARGE HIATAL HERNIA** (posterior LA extrinsic mass -> **carbonated beverage / oral soda swallow during TTE** lights up swirling bubbles inside it!); **2) LIPOMATOUS HYPERTROPHY OF THE INTERATRIAL SEPTUM (LHIS)** (**>20 mm fatty thickening of the septum that CLASSICALLY SPARES THE FOSSA OVALIS**, creating a pathognomonic **"DUMBBELL" / "HOURGLASS" shape** — benign, observe!); **3) COUMADIN RIDGE (Warfarin Ridge)** (bulbous Q-tip-shaped muscular fold strictly between the **LAA and Left Upper Pulmonary Vein** -> benign normal variant, NOT a thrombus!); **4) EUSTACHIAN VALVE / CHIARI NETWORK / CRISTA TERMINALIS** (benign embryologic right atrial structures along the IVC-to-SVC border — NOT RA tumours or vegetations!)!',
      'Crista terminalis is a malignant right atrial tumour requiring biopsy',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Hiatal hernia is an **extracardiac GI structure** — never open the chest for a hiatal hernia mistaken for an LA tumour!',
      'Incorrect: **LHIS** is completely **benign** and **CLASSICALLY SPARES THE FOSSA OVALIS** (producing the classic **"dumbbell / hourglass"** silhouette!) — unlike LA myxoma, which attaches *directly* to the fossa ovalis!',
      'Incorrect: The **Coumadin (warfarin) ridge** sits in the **LEFT ATRIUM** strictly between the **left atrial appendage (LAA)** and the **left upper pulmonary vein (LUPV)**!',
      'Correct: **Hiatal hernia** (carbonated water swallow test!), **LHIS** (dumbbell shape **sparing fossa ovalis**), **Coumadin ridge** (Q-tip between LAA & LUPV), and **Eustachian valve / Chiari network / Crista terminalis** (RA normal variants) are the top 4 benign echo mass mimics!',
      'Incorrect: The **crista terminalis** is a completely normal smooth muscular ridge along the posterolateral RA wall separating the smooth sinus venarum from the trabeculated RA appendage!',
    ],
    correctAnswerExplanation:
      'Recognising **normal anatomical variants & extracardiac mimics** prevents terrifying false alarms, unnecessary anticoagulation, and futile surgeries:\n1. **Hiatal Hernia (`echo_case_pilot_019`)**: Amorphous retro-LA mass compressing the posterior LA wall -> **Bedside diagnostic pearl**: have the patient sip **carbonated water (soda)** while scanning -> immediate bright effervescent microbubbles swirl inside the mass, confirming GI origin! *(Also beware: large hiatal hernias can cause dyspnoea or post-prandial syncope by compressing the LA/pulmonary veins!)*\n2. **Lipomatous Hypertrophy of the Interatrial Septum (LHIS)**: Benign mature adipose infiltration (**>20 mm thick**) in older/obese adults that **SPARES THE FOSSA OVALIS** -> pathognomonic **"DUMBBELL / HOURGLASS"** shape (CMR fat-suppression confirms fat immediately; observe unless rare SVC obstruction!).\n3. **Coumadin (Warfarin) Ridge**: Normal prominent Q-tip-shaped tissue fold between the **LAA and LUPV** — so named because clinicians historically put patients on warfarin thinking it was an LA clot!\n4. **Right Atrial Variants**: **Crista terminalis** (smooth posterolateral RA ridge), **Eustachian valve** (IVC–RA junction flap), **Chiari network** (fenestrated wispy mobile net from IVC/CS -> associated with PFO/atrial septal aneurysm!), and **LV Moderator Band / False Tendons**.',
    pathophysiology:
      'Normal embryologic sinus venosus remnants (Eustachian valve, Chiari network, crista terminalis), physiological tissue folds (Coumadin ridge), mature adipose hyperplasia (LHIS), and adjacent mediastinal organs (hiatal hernia, descending aorta) project into 2D echo planes as apparent masses.',
    diagnosticReasoningPathway:
      'Suspected cardiac mass -> verify exact anatomical location (posterior to LA -> soda swallow for hiatal hernia!; LAA/LUPV -> Coumadin ridge; dumbbell septum sparing fossa ovalis -> LHIS; IVC/RA junction -> Eustachian/Chiari/crista) -> confirm with multiplane imaging or CT/CMR if any doubt.',
    clinicalManagementImplications:
      'Protects patients from inappropriate anticoagulation, misdiagnosed cancer anxiety, and unnecessary cardiothoracic surgery.',
    examinationPearl:
      '**Top 4 Benign Echo Mass Mimics**: **Hiatal Hernia** (retro-LA -> **carbonated water swallow!**), **LHIS** (**dumbbell SPARING fossa ovalis**!), **Coumadin Ridge** (Q-tip between **LAA & LUPV**!), and **Crista Terminalis / Eustachian Valve / Chiari Network** (normal RA variants)!',
    commonExaminationTrap:
      'Starting systemic anticoagulation for a normal Q-tip-shaped Coumadin ridge or referring a dumbbell-shaped LHIS for open-heart myxoma surgery.',
    guidelineComparisonNotes:
      'ASE/EACVI Cardiac Masses Consensus specifically catalogues benign variants and extracardiac mimics to avoid iatrogenic over-investigation.',
    limitationsOfSingleViewOrData:
      'When 2D TTE cannot definitively separate a prominent crista terminalis or retro-atrial mass from true pathology, TOE, UEA contrast, or CT/CMR provides immediate clarity.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoExpansionQuestion({
    num: 121,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Endocarditis and cardiac masses',
    title: 'Left Ventricular Mural Thrombus Post-Anterior MI — Contrast Echo Detection & Duration of Anticoagulation (AHA/ESC)',
    category: 'Acute coronary syndromes',
    subcategory: 'LV mural thrombus echo detection',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'AHA/ACC',
    patientDemographics: '62-year-old male 5 days post-late-presenting anterior STEMI with apical akinesia undergoing contrast-enhanced TTE',
    medicalHistory: 'Proximal LAD occlusion treated with PCI at 14 hours; LVEF 34% with apical akinesia/dyskinesia; unenhanced TTE apex obscured by near-field reverberation.',
    clinicalExamination: 'BP 114/72 mmHg, HR 76 bpm, recovering well post-PCI on DAPT.',
    investigations: [{ parameter: 'Contrast-Enhanced (UEA) Apical TTE', siValue: 'Unenhanced TTE appeared normal at apex; Injection of ultrasound enhancing agent (UEA) sharply delineates a 1.8 × 1.2 cm protuberant, mobile, NON-ENHANCING filling defect adhered to the akinetic LV apex!' }],
    clinicalVignette:
      'Five days after a late-presenting anterior STEMI (LVEF 34%, apical akinesia), unenhanced TTE is obscured by apical clutter, but **UEA contrast echo** immediately unmasks a **1.8-cm mobile non-enhancing LV apical thrombus**. Why is **UEA contrast mandatory** when screening post-anterior MI apexes, which **echo features predict highest embolic risk**, and what is the **recommended anticoagulation duration and follow-up imaging**?',
    options: [
      'Unenhanced 2D TTE has >95% sensitivity for LV apical thrombus so UEA contrast is unnecessary',
      '**UNENHANCED TTE MISSES UP TO 40–65% OF LV APICAL THROMBI (sensitivity only ~35–60%!), WHEREAS UEA CONTRAST DOUBLES SENSITIVITY (~80–90%, with LGE-CMR long-TI 600 ms remaining the ~95–98% gold standard)!** Echo features conferring **HIGHEST EMBOLIC STROKE RISK** are **PROTRUBERANT/PEDUNCULATED shape**, **FREE MOBILITY**, and **central echolucency** (vs flat laminated calcified chronic clot)! Per **AHA 2022 LV Thrombus Statement & ESC 2023 ACS Guidelines**, initiate **therapeutic ORAL ANTICOAGULATION (VKA or off-label DOAC per shared decision-making) FOR AT LEAST 3–6 MONTHS** (combining carefully with antiplatelet therapy to limit bleeding — typically short triple -> dual OAC + clopidogrel!) AND perform **REPEAT CONTRAST ECHO (or CMR) AT 3–6 MONTHS** to confirm complete thrombus resolution before stopping OAC!',
      'DAPT (aspirin + ticagrelor) alone is sufficient to dissolve an established mobile LV apical thrombus without anticoagulation',
      'Two weeks of anticoagulation without repeat imaging is sufficient for all LV apical thrombi',
      'A mobile LV apical thrombus after anterior STEMI always requires immediate open-heart surgical thrombectomy',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Unenhanced 2D TTE misses **nearly HALF of LV apical thrombi** due to near-field apical clutter, foreshortening, and trabeculations -> **UEA contrast (or CMR)** is essential!',
      'Correct: **UEA contrast** dramatically boosts apical thrombus detection (**long-TI LGE-CMR** = gold standard)! **Protuberant & mobile** clots carry highest stroke risk -> **3–6 months oral anticoagulation (VKA or DOAC)** + **repeat contrast TTE/CMR** to document resolution before discontinuing!',
      'Incorrect: DAPT alone does NOT adequately prevent cardioembolic stroke from a formed LV thrombus — **therapeutic oral anticoagulation** is mandatory!',
      'Incorrect: Minimum **3–6 months** of therapeutic anticoagulation PLUS **repeat imaging confirming resolution** is required (persistently visible mobile thrombus or persistent severe apical aneurysm/akinesia may warrant extended OAC)!',
      'Incorrect: Surgical thrombectomy is rarely needed (reserved for refractory recurrent emboli despite anticoagulation or concurrent CABG/aneurysmectomy) — medical anticoagulation resolves >75–85% safely!',
    ],
    correctAnswerExplanation:
      '**Left Ventricular Apical Thrombus Post-Anterior MI (ESC 2023 ACS / AHA 2022 Scientific Statement)**:\n- **Highest-Risk Cohort**: Large **anterior/apical STEMI**, delayed reperfusion, **LVEF <40%**, apical akinesia/aneurysm (incidence ~5–15% even in the primary PCI era; peak detection often days 5–14!).\n- **Imaging Hierarchy**:\n  - Unenhanced TTE: Poor sensitivity (**~35–60%**) — NEVER exclude apical clot if apex is noisy!\n  - **UEA Contrast TTE**: Sharply defines avascular filling defect + improves sensitivity to **~80–90%**.\n  - **Cardiac MRI (Long-TI 600 ms LGE)**: Gold standard (**~95–98% sensitivity**, clot stays **jet-black** against bright blood pool & bright infarcted wall!).\n- **High-Embolic-Risk Echo Traits**: **Protuberant** (projecting into cavity) and **mobile**.\n- **Management**: Therapeutic **oral anticoagulation (VKA target INR 2–3 OR DOAC — AHA 2022 & ESC 2023 accept DOAC as a reasonable alternative to VKA!)** for **3–6 months** (de-escalating DAPT promptly to OAC + P2Y12i [clopidogrel] to reduce bleeding!) + **repeat contrast TTE/CMR** before stopping OAC!',
    pathophysiology:
      'Virchow’s triad inside an akinetic infarcted apex (endothelial injury + apical blood stasis + acute post-MI hypercoagulability) forms a mural fibrin thrombus prone to systemic cerebral/visceral embolisation.',
    diagnosticReasoningPathway:
      'Anterior STEMI / apical akinesia -> administer UEA contrast in optimised zoom apical views (use CMR if still equivocal!) -> characterise protuberant/mobile vs laminated -> initiate 3–6 months OAC -> repeat contrast echo/CMR at 3–6 months.',
    clinicalManagementImplications:
      'Routine UEA contrast in anterior STEMI prevents devastating cardioembolic strokes during the vulnerable first 3 months post-MI.',
    examinationPearl:
      '**Post-MI LV Apical Thrombus**: **Unenhanced TTE misses ~50% -> ALWAYS give UEA Contrast** (gold standard = **Long-TI 600 ms LGE-CMR**)! **Protuberant + Mobile = highest stroke risk** -> **3–6 months OAC (VKA or DOAC) + repeat imaging to confirm resolution**!',
    commonExaminationTrap:
      'Reporting "no LV thrombus" from a noisy unenhanced TTE 24 hours post-anterior STEMI without administering contrast (and remember thrombi frequently form on days 3–14, so repeat imaging if clinically indicated!).',
    guidelineComparisonNotes:
      'ESC 2023 ACS Guidelines and AHA 2022 LV Thrombus Statement both endorse UEA contrast / CMR for detection and 3–6 months OAC (VKA or DOAC) guided by repeat imaging.',
    limitationsOfSingleViewOrData:
      'Always differentiate true apical thrombus (non-enhancing mass strictly overlying an AKINETIC/DYSKINETIC wall) from normal apical trabeculations/false tendons (overlying normally contracting myocardium!).',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  }),

  buildEchoExpansionQuestion({
    num: 122,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Congenital and aortic disease',
    title: 'Atrial Septal Defect (ASD) — Subcostal Echo Windows, Echo Qp:Qs Calculation, Types (Secundum, Primum, Sinus Venosus) & Closure Indications',
    category: 'Congenital heart disease',
    subcategory: 'Atrial septal defect echo quantification',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '38-year-old female with unexplained RV dilatation, fixed wide split S2, incomplete RBBB on ECG, and normal pulmonary pressures',
    medicalHistory: 'Mild exertional dyspnoea; A4C showed a dilated RV (basal 47 mm) with diastolic-only septal flattening, but interatrial septum appeared "intact" in A4C due to parallel beam orientation.',
    clinicalExamination: 'BP 118/72 mmHg, HR 72 bpm, fixed wide split S2, soft pulmonary ejection murmur.',
    investigations: [{ parameter: 'Subcostal TTE & Doppler Qp:Qs', siValue: 'SUBCOSTAL 4-chamber view (perpendicular to interatrial septum!) reveals a 19-mm central OSTIUM SECUNDUM ASD with continuous left-to-right colour shunt; RVOT diameter = 2.6 cm (CSA 5.31 cm²), RVOT VTI = 22 cm -> Qp = 117 mL; LVOT diameter = 2.0 cm (CSA 3.14 cm²), LVOT VTI = 18 cm -> Qs = 56.5 mL -> Calculated Qp:Qs = 2.07:1; Normal PVR' }],
    clinicalVignette:
      'A 38-year-old woman has RV dilatation (`47 mm`), diastolic septal flattening, and fixed split S2. The **subcostal view** reveals a 19-mm **ostium secundum ASD** with **echo-derived Qp:Qs = 2.07:1** and normal PASP. Why is the **SUBCOSTAL view** mandatory (and A4C notorious for false "dropout"!), what are the **ESC 2020 ACHD indications and PVR contraindication for ASD closure**, and which **ASD type** requires **TOE/CMR** because TTE frequently misses it (and is paired with **PAPVR**)?',
    options: [
      'The apical 4-chamber view is the best view to diagnose ASDs because the ultrasound beam hits the interatrial septum perpendicularly',
      'ASD closure is mandatory whenever PVR exceeds 8 Wood units (Eisenmenger physiology)',
      '**THE SUBCOSTAL VIEW PLACES THE ULTRASOUND BEAM PERPENDICULAR TO THE INTERATRIAL SEPTUM (avoiding A4C parallel-beam "echo dropout" false positives AND ensuring optimal parallel colour Doppler alignment of the left-to-right shunt!)** Per **ESC 2020 ACHD Guidelines**, **ASD closure (Class I — transcatheter device for suitable secundum ASD with adequate rims; surgery for primum/sinus venosus/coronary sinus!)** is indicated when there is **RV VOLUME OVERLOAD** (typically **Qp:Qs >=1.5:1**) AND **NO severe pulmonary vascular disease (`PVR <3 WU` = Class I; `PVR 3–5 WU` = Class IIa/IIb if significant L->R shunt `Qp:Qs >1.5`; `PVR >=5 WU` despite PAH therapy or Eisenmenger = CONTRAINDICATED Class III!)**! Always remember: **UNEXPLAINED RV DILATATION WITH NORMAL SUBCOSTAL SEPTUM -> HUNT FOR SUPERIOR SINUS VENOSUS ASD + PARTIAL ANOMALOUS PULMONARY VENOUS RETURN (PAPVR, usually right upper pulmonary vein into SVC!)** via **TOE (bicaval view) or CMR/CT**!',
      'Sinus venosus ASD is routinely closed with a standard percutaneous Amplatzer secundum septal occluder',
      'Ostium primum ASD is associated with normal mitral and tricuspid valves without a cleft anterior mitral leaflet',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: In **A4C**, the ultrasound beam runs **PARALLEL** to the thin fossa ovalis, causing rampant false-positive **"echo dropout"** — ALWAYS confirm ASDs in the **SUBCOSTAL view (perpendicular beam!)** with colour Doppler!',
      'Incorrect: Closing an ASD in **Eisenmenger syndrome / severe PVR >=5 WU** removes the RV "pop-off" valve and causes **FATAL acute RV failure** (**Class III Contraindicated!**)!',
      'Correct: **Subcostal view** (perpendicular to IAS -> no dropout!) + **Qp:Qs = `(CSA_RVOT × VTI_RVOT) / (CSA_LVOT × VTI_LVOT)`** -> **Close if RV volume overload (`Qp:Qs >=1.5`) & `PVR <3–5 WU` (Class III if Eisenmenger / PVR >=5 WU!)**! Unexplained RV dilation -> **TOE bicaval / CMR for Sinus Venosus ASD + PAPVR**!',
      'Incorrect: Only **OSTIUM SECUNDUM ASD** (with adequate rims!) is routinely closed by standard septal occluder (note: selected superior sinus venosus ASDs may undergo specialised covered-stent SVC redirection in expert centres, otherwise **surgical repair** is standard for sinus venosus, primum, and unroofed coronary sinus ASDs!).',
      'Incorrect: **Ostium PRIMUM ASD** (partial AVSD) sits immediately above the AV valves and is classically associated with a **CLEFT ANTERIOR MITRAL LEAFLET (causing MR)** and **left-axis deviation on ECG**!',
    ],
    correctAnswerExplanation:
      '**Atrial Septal Defect (ASD) Comprehensive Echo Checklist (ESC 2020 ACHD / AHA-ACC 2018 ACHD)**:\n- **4 Types & Board Pearls**:\n  1. **Ostium Secundum (~75%)**: Central fossa ovalis -> **transcatheter device closure** if adequate rims (>=5 mm, except aortic rim).\n  2. **Ostium Primum (~15%)**: Inferior septum adjacent to AV valves -> **cleft anterior mitral leaflet + MR + Left Axis Deviation on ECG** -> surgery.\n  3. **Sinus Venosus (~5–10%)**: Superior (SVC–RA junction, **~90% associated with PAPVR of Right Upper PV into SVC!**) or Inferior -> **missed on TTE -> diagnose on TOE bicaval view or CMR/CT**!\n  4. **Unroofed Coronary Sinus (<1%)**: Dilated CS + persistent LSVC -> inject agitated saline into **LEFT arm vein** (bubbles flood dilated CS -> LA!).\n- **Best TTE View**: **Subcostal 4-chamber & bicaval** (beam perpendicular -> avoids A4C false dropout!).\n- **Echo Qp:Qs**: `(0.785 × D_RVOT² × VTI_RVOT) / (0.785 × D_LVOT² × VTI_LVOT)`.\n- **Closure Rules (ESC 2020)**: **RV volume overload (`Qp:Qs >=1.5`)** + **`PVR <3 WU` (Class I)** (`3–5 WU` Class IIa/IIb if `Qp:Qs >1.5`; **`PVR >=5 WU` / Eisenmenger = Class III DO NOT CLOSE!**).',
    pathophysiology:
      'Left-to-right atrial shunting increases pulmonary blood flow (Qp > Qs), chronically volume-loading the RA, RV, and pulmonary vascular bed (producing diastolic septal flattening and eventual atrial arrhythmias or PH if untreated).',
    diagnosticReasoningPathway:
      'Dilated RV + diastolic D-shape -> scan subcostal IAS (rule out A4C dropout!) -> calculate Qp:Qs + estimate PASP -> if subcostal unclear yet RV dilated -> TOE bicaval + CMR/CT for sinus venosus/PAPVR -> check PVR before closure!',
    clinicalManagementImplications:
      'Timely device or surgical closure before irreversible pulmonary vascular disease prevents right heart failure, atrial fibrillation, and paradoxical embolism.',
    examinationPearl:
      '**ASD Echo Golden Rules**: Use **SUBCOSTAL view** (not A4C dropout!)! **Unexplained dilated RV -> hunt for Sinus Venosus ASD + PAPVR (TOE bicaval / CMR)**! **Close if RV overload + `PVR <3–5 WU`**; **NEVER close Eisenmenger (`PVR >=5 WU`)**!',
    commonExaminationTrap:
      'Diagnosing a "large secundum ASD" from simple signal dropout in the A4C view without confirming colour shunt flow in the subcostal view.',
    guidelineComparisonNotes:
      'ESC 2020 ACHD and AHA/ACC 2018 ACHD Guidelines both use RV volume overload (Qp:Qs >=1.5) and PVR <3–5 WU (with Class III contraindication in Eisenmenger/PVR >=5 WU) for ASD closure.',
    limitationsOfSingleViewOrData:
      'Echo RVOT diameter measurement is error-prone (squared in Qp:Qs!); phase-contrast cardiac MRI is the gold standard for Qp:Qs and pulmonary venous drainage mapping.',
    guidelineIds: ['esc-2020-achd', 'aha-acc-2018-achd'],
  }),

  buildEchoExpansionQuestion({
    num: 123,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Congenital and aortic disease',
    title: 'Ventricular Septal Defect (VSD) — Echo Classification (Perimembranous, Muscular, Outlet/Supracristal), Bernoulli RVSP Calculation & Gerbode Defect',
    category: 'Congenital heart disease',
    subcategory: 'Ventricular septal defect haemodynamics',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '29-year-old asymptomatic male with a loud grade 4/6 harsh pansystolic murmur at the lower left sternal edge and BP 124/76 mmHg',
    medicalHistory: 'Known small congenital VSD followed since childhood; asymptomatic; normal exercise capacity.',
    clinicalExamination: 'BP 124/76 mmHg, HR 68 bpm, loud harsh holosystolic thrill and murmur at lower left sternal border.',
    investigations: [{ parameter: 'TTE VSD Doppler & BP', siValue: '4-mm PERIMEMBRANOUS VSD just beneath the aortic valve (9–11 o’clock in PSAX AV level); CW Doppler across VSD shows high-velocity left-to-right jet with PEAK VELOCITY = 5.0 m/s (LV–RV gradient = 4 × 5.0² = 100 mmHg); Simultaneous brachial SBP = 124 mmHg; Normal LV size (no volume overload); Trace aortic regurgitation (screen for right/non-coronary cusp prolapse!)' }],
    clinicalVignette:
      'An asymptomatic 29-year-old man (brachial **SBP 124 mmHg**, no aortic stenosis) has a **4-mm perimembranous VSD** with a **CW Doppler peak left-to-right jet velocity of 5.0 m/s** (`4v² = 100 mmHg`). What is his **estimated RVSP / PASP** (assuming no PS), what does a **HIGH velocity (5.0 m/s) VSD jet** signify about pulmonary artery pressures, and what **specific aortic valve complication** must you ALWAYS screen for in **outlet (doubly committed/supracristal) and perimembranous VSDs**?',
    options: [
      'A high VSD velocity (5.0 m/s) proves severe pulmonary hypertension (PASP 100 mmHg)',
      '**ESTIMATED RVSP / PASP = `Brachial SBP − 4(V_VSD)²` = `124 − 100 = 24 mmHg` (COMPLETELY NORMAL PULMONARY PRESSURE — SMALL RESTRICTIVE VSD!)** Remember the **INVERSE rule of VSD velocity**: a **HIGH VSD jet velocity (>=4.5–5.0 m/s)** means a **LARGE LV–RV pressure drop** -> **LOW (normal) RV/PA pressure (restrictive VSD!)**, whereas a **LOW VSD jet velocity (<2.5 m/s) or bidirectional shunting** warns of **SEVERE PULMONARY HYPERTENSION / EISENMENGER SYNDROME!** Always screen **perimembranous and outlet (supracristal/doubly committed) VSDs** for **VENTURI-INDUCED PROLAPSE OF THE RIGHT (OR NON-CORONARY) AORTIC CUSP INTO THE VSD CAUSING PROGRESSIVE AORTIC REGURGITATION (which IS a Class IIa indication for surgical VSD closure even if the VSD is small!)**!',
      'Perimembranous VSDs never cause progressive aortic cusp prolapse or aortic regurgitation',
      'Small restrictive VSDs with normal LV size and no AR require mandatory immediate surgical closure',
      'A Gerbode defect shunts blood from the right atrium directly into the left ventricle',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Classic board trap! **`RVSP = SBP − 4(V_VSD)²`** — a **HIGH velocity (5.0 m/s)** means **LOW RVSP (`124 − 100 = 24 mmHg`)** = benign small restrictive VSD (whereas **LOW VSD velocity** means high RVSP / PH)!',
      'Correct: **`RVSP = SBP − 4v² = 124 − 100 = 24 mmHg`** (normal restrictive VSD)! And **progressive aortic regurgitation from Venturi prolapse of the right/non-coronary aortic cusp** (especially in **outlet/supracristal** and **perimembranous** VSDs!) is an important **surgical closure indication** even for small VSDs!',
      'Incorrect: Both **doubly committed/supracristal (outlet)** and **perimembranous** VSDs sit directly beneath the aortic valve and can pull the **right (or non-coronary) cusp** downward via Venturi suction -> progressive AR!',
      'Incorrect: Small restrictive asymptomatic VSDs with **normal LV size, normal PA pressure, and NO progressive AR or recurrent IE** have excellent prognosis and are managed **conservatively**!',
      'Incorrect: A **Gerbode defect** shunts blood from the **HIGH-PRESSURE LEFT VENTRICLE directly into the LOW-PRESSURE RIGHT ATRIUM (LV -> RA!)** — creating a deceptive high-velocity systolic jet in the RA that mimics **severe TR with giant "PASP"!**',
    ],
    correctAnswerExplanation:
      '**Ventricular Septal Defect (VSD) Echocardiography & Haemodynamics (ESC 2020 ACHD / AHA-ACC 2018 ACHD)**:\n1. **Bernoulli RVSP Formula (when no LVOT/aortic obstruction!)**:\n   - **`RVSP (= PASP if no PS) = Brachial SBP − 4 × (Peak V_VSD)²`** -> Here `124 − 4(5.0²) = 24 mmHg` (normal!).\n   - **HIGH velocity (`>=4.5 m/s`)** = small **RESTRICTIVE** VSD (normal PA pressure; louder murmur!).\n   - **LOW velocity (`<2.5 m/s`) or bidirectional** = **NON-RESTRICTIVE / HIGH PA pressure -> Eisenmenger risk!**\n2. **4 Anatomical Types (PSAX clock-face at AV level)**:\n   - **Perimembranous (~80%)**: `9–11 o’clock` adjacent to tricuspid septal leaflet & aortic valve.\n   - **Outlet / Supracristal / Doubly Committed (~5–7%, higher in East Asia)**: `12–2 o’clock` right beneath PV & AV -> **HIGHEST risk of Right Coronary Cusp prolapse & progressive AR!**\n   - **Inlet (~5–8%)**: Posterior beneath AV valves (AVSD spectrum).\n   - **Muscular (~5–20%)**: Trabecular septum (Swiss-cheese; often close spontaneously in childhood).\n3. **Closure Indications (ESC 2020 ACHD)**: **LV volume overload** (`Qp:Qs >=1.5`, dilated LV — remember VSD volume-loads the **LEFT HEART**, whereas ASD volume-loads the **RIGHT HEART**!) with `PVR <3–5 WU`, OR **VSD-associated progressive AR (cusp prolapse)**, OR **history of recurrent IE**!\n4. **Gerbode Defect Trap**: **LV -> RA shunt** (congenital or post-IE/post-AVR) creates a >5 m/s jet in the RA that fools sonographers into reporting "severe PH (sPAP 110 mmHg)"!',
    pathophysiology:
      'High LV-to-RV systolic pressure gradient drives turbulent high-velocity shunting across a small defect; when the defect lies beneath an unsupported aortic sinus, high-velocity Venturi suction pulls the right coronary cusp into the VSD, causing progressive AR.',
    diagnosticReasoningPathway:
      'Localise VSD type in PLAX/PSAX/A4C -> record simultaneous cuff SBP + CW VSD peak velocity -> compute `RVSP = SBP − 4v²` -> check LV size (volume overload!) + inspect aortic valve for cusp prolapse/AR -> exclude Gerbode LV->RA shunt!',
    clinicalManagementImplications:
      'Reassures benign restrictive VSDs while catching early aortic cusp prolapse/AR or LV volume overload before irreversible damage occurs.',
    examinationPearl:
      '**VSD Haemodynamic Formula**: **`RVSP = SBP − 4(V_VSD)²`** (**HIGH VSD velocity = LOW PA pressure [restrictive]!**)! VSD volume-loads the **LEFT heart** (ASD = RIGHT heart)! Screen perimembranous/supracristal VSDs for **aortic cusp prolapse/AR**! **Gerbode = LV->RA** (mimics severe TR/PH)!',
    commonExaminationTrap:
      'Reporting "severe pulmonary hypertension (RVSP 100 mmHg)" from a 5.0 m/s VSD CW Doppler jet instead of subtracting it from brachial systolic blood pressure (`124 − 100 = 24 mmHg`)!',
    guidelineComparisonNotes:
      'ESC 2020 ACHD and AHA/ACC 2018 ACHD Guidelines both endorse closure for LV volume overload with PVR <3–5 WU and for VSD-associated progressive aortic regurgitation.',
    limitationsOfSingleViewOrData:
      'Aortic stenosis or LVOT obstruction invalidates substituting brachial SBP for LVSP (must add LVOT/AV peak gradient to SBP first!).',
    guidelineIds: ['esc-2020-achd', 'aha-acc-2018-achd'],
  }),

  buildEchoExpansionQuestion({
    num: 124,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Congenital and aortic disease',
    title: 'Coarctation of the Aorta — Suprasternal Notch CW Doppler "Sawtooth" Diastolic Run-Off, Abdominal Aorta Pulsatility & Intervention Thresholds',
    category: 'Congenital heart disease',
    subcategory: 'Coarctation of the aorta echo',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '27-year-old male with newly diagnosed severe hypertension (right arm BP 168/94 mmHg, leg BP 134/82 mmHg) and bicuspid aortic valve',
    medicalHistory: 'Resistant hypertension in a young adult; radio-femoral pulse delay; bicuspid aortic valve noted on PLAX.',
    clinicalExamination: 'Right brachial BP 168/94 mmHg, popliteal BP 134/82 mmHg (arm-leg systolic gradient 34 mmHg), continuous interscapular bruit.',
    investigations: [{ parameter: 'Suprasternal Notch & Subcostal Abdominal Aorta Doppler', siValue: 'SSN CW Doppler distal to left subclavian artery shows peak systolic velocity = 3.6 m/s (expanded Bernoulli gradient = 42 mmHg) WITH PROMINENT CONTINUOUS ANTEGRADE DIASTOLIC TAIL ("SAWTOOTH" RUN-OFF extending throughout diastole); Subcostal ABDOMINAL AORTA PW Doppler shows damped, blunted systolic peak with continuous forward diastolic flow (absent normal early-diastolic flow reversal!)' }],
    clinicalVignette:
      'A 27-year-old man with severe hypertension (right arm 168/94, leg 134/82 mmHg; Δ34 mmHg) and a bicuspid aortic valve undergoes suprasternal notch (SSN) and subcostal echocardiography. SSN CW Doppler shows **peak velocity 3.6 m/s with a prominent continuous antegrade "SAWTOOTH" diastolic tail**, and **subcostal abdominal aorta PW Doppler** shows **blunted systolic upstroke with persistent antegrade diastolic flow**. What is the diagnostic importance of the **diastolic "sawtooth" run-off and damped abdominal aortic Doppler**, and what are the **ESC 2020 ACHD thresholds for Coarctation intervention**?',
    options: [
      'A prominent continuous diastolic "sawtooth" run-off tail indicates only trivial mild coarctation',
      'Always use the simplified Bernoulli equation (`4 × V2²`) ignoring proximal velocity (`V1`) in coarctation',
      '**CONTINUOUS ANTEGRADE DIASTOLIC "SAWTOOTH" RUN-OFF ON SSN CW DOPPLER PLUS A BLUNTED, DAMPED SUBCOSTAL ABDOMINAL AORTA PW DOPPLER WAVEFORM (loss of normal crisp systolic peak & loss of normal early-diastolic flow reversal!) ARE THE HALLMARK DOPPLER SIGNATURES OF HAEMODYNAMICALLY SEVERE COARCTATION OF THE AORTA!** Remember: **(1) Use the EXPANDED Bernoulli equation `4 × (V2² − V1²)`** (because proximal pre-coarctation velocity `V1` is often >=1.5 m/s!), and **(2) Beware rich collateral arteries** — massive collaterals decompress the stenosis and can **lower peak systolic velocity**, making **diastolic run-off + damped abdominal aorta Doppler + CT/CMR anatomy** critical! Per **ESC 2020 ACHD Guidelines**, **stenting (preferred in adults!) or surgery** is **Class I** for hypertensive patients with **non-invasive arm-leg systolic gradient >=20 mmHg (or invasive peak-to-peak >=20 mmHg)**, OR **Class IIa** even with gradient <20 mmHg if **>=50% aortic narrowing on CT/CMR + hypertension**!',
      'Normal abdominal aorta PW Doppler shows continuous forward diastolic flow throughout diastole',
      'Successful coarctation stenting cures hypertension permanently so lifelong follow-up for re-coarctation and aneurysms is unnecessary',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Continuous antegrade **diastolic "sawtooth" run-off** (high velocity persisting throughout diastole!) is the classic signature of **SEVERE** coarctation (mild coarctation has systolic acceleration only with zero diastolic tail)!',
      'Incorrect: Because proximal transverse arch velocity (`V1`) is often accelerated (`>=1.5 m/s`), ignoring `V1` overestimates the gradient -> ALWAYS apply the **expanded Bernoulli equation `4 × (V2² − V1²)`**!',
      'Correct: **SSN "sawtooth" diastolic run-off** + **blunted damped subcostal abdominal aorta PW Doppler** = **SEVERE COARCTATION**! **ESC 2020 Class I**: HTN + **>=20 mmHg** gradient -> **Covered stenting (preferred in adults!)** + lifelong BP/aneurysm/re-coarctation surveillance!',
      'Incorrect: **Normal abdominal aorta PW Doppler** has a **sharp tall systolic spike followed by brief EARLY-DIASTOLIC FLOW REVERSAL** and quiet mid/late diastole — loss of early-diastolic reversal + damped continuous forward diastolic flow is **diagnostic of significant proximal aortic obstruction (coarctation)**!',
      'Incorrect: Patients remain at **lifelong risk** of persistent/exercise hypertension, **re-coarctation**, **ascending aortic/site aneurysm**, **bicuspid AV progression**, and **intracranial berry aneurysms** -> lifelong ACHD surveillance + periodic CT/CMR is mandatory!',
    ],
    correctAnswerExplanation:
      '**Coarctation of the Aorta Echocardiography (ESC 2020 ACHD / AHA-ACC 2018 ACHD)**:\n- **Always Screen In**: Young hypertension, **bicuspid aortic valve (up to 50–85% association!)**, Turner syndrome (45,X), and Shone complex.\n- **3 Key Echo Signatures of Severe Coarctation**:\n  1. **SSN 2D + Colour**: Discrete posterior shelf narrowing just distal to the left subclavian artery (juxtaductal) with colour aliasing.\n  2. **SSN CW Doppler**: Elevated peak systolic velocity (**use EXPANDED Bernoulli `4 × [V2² − V1²]`!**) PLUS **continuous antegrade DIASTOLIC RUN-OFF ("sawtooth" tail)** (the most specific Doppler sign of severity!).\n  3. **Subcostal Abdominal Aorta PW Doppler**: **Damped, low-amplitude, delayed systolic upstroke + absent early-diastolic flow reversal + continuous antegrade diastolic flow** (invaluable when SSN window is poor!).\n- **Intervention (ESC 2020 ACHD)**: **Transcatheter covered stenting** is first-line in suitable adults for **HTN + non-invasive/invasive peak-to-peak gradient >=20 mmHg (Class I)** or **>=50% luminal narrowing + HTN (Class IIa)** (confirm anatomy & collaterals with **CMR/CT**!).',
    pathophysiology:
      'Severe juxtaductal aortic narrowing creates a high-pressure proximal windkessel reservoir that continues discharging blood across the stenosis throughout diastole ("sawtooth" diastolic tail) while damping downstream abdominal aortic pulsatility.',
    diagnosticReasoningPathway:
      'Young HTN or BAV -> measure right-arm vs leg BP -> scan SSN (2D, colour, CW expanded Bernoulli + diastolic tail) AND subcostal abdominal aorta PW Doppler -> confirm exact anatomy/collaterals with CT/CMR -> transcatheter stenting if >=20 mmHg or >=50% narrowing!',
    clinicalManagementImplications:
      'Early stenting prevents premature stroke, LV hypertrophy, heart failure, and aortic dissection, while lifelong imaging catches late aneurysms and re-coarctation.',
    examinationPearl:
      '**Coarctation Echo Triad**: **SSN CW "Sawtooth" Diastolic Run-Off** + **Expanded Bernoulli `4(V2²−V1²)`** + **Damped Subcostal Abdominal Aorta PW Doppler (loss of early-diastolic reversal)**! Always check **BAV** & confirm with **CMR/CT** -> **Covered Stent** if **>=20 mmHg**!',
    commonExaminationTrap:
      'Measuring arm BP on the LEFT arm instead of the RIGHT arm when the coarctation sits proximal to (or involves) the left subclavian artery — missing a huge upper-to-lower extremity pressure gradient!',
    guidelineComparisonNotes:
      'ESC 2020 ACHD and AHA/ACC 2018 ACHD Guidelines both recommend covered stenting for adults with coarctation gradient >=20 mmHg (or >=50% stenosis with HTN) and lifelong CMR/CT surveillance.',
    limitationsOfSingleViewOrData:
      'Extensive intercostal collaterals can markedly lower echo peak gradient despite near-atretic coarctation; CT angiography or CMR is mandatory before intervention.',
    guidelineIds: ['esc-2020-achd', 'aha-acc-2018-achd'],
  }),

  buildEchoExpansionQuestion({
    num: 125,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Congenital and aortic disease',
    title: 'Patent Ductus Arteriosus (PDA) — Classic PSAX Colour Doppler Jet, Left-Heart Volume Overload & Differential Cyanosis in Eisenmenger PDA',
    category: 'Congenital heart disease',
    subcategory: 'Patent ductus arteriosus echo',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '31-year-old female with a continuous "machinery" murmur at the left infraclavicular area and mild LV dilatation',
    medicalHistory: 'Audible continuous murmur since youth; mildly reduced exercise tolerance; normal SpO2 (99% in both right hand and toes).',
    clinicalExamination: 'BP 132/60 mmHg (wide pulse pressure), HR 74 bpm, bounding pulses, continuous machinery murmur peaking at S2 at left subclavicular region.',
    investigations: [{ parameter: 'High PSAX (Ductal View) Colour & CW Doppler', siValue: 'Continuous mosaic RED (retrograde toward probe!) colour jet entering the MAIN PULMONARY ARTERY from the distal aortic arch / left PA junction hugging the lateral wall of the MPA; CW Doppler shows CONTINUOUS SYSTOLIC + DIASTOLIC flow (peak systolic velocity 4.8 m/s -> normal PA pressure); Mildly dilated LV (LVEDD 58 mm) and LA (LAVI 40 mL/m²)' }],
    clinicalVignette:
      'A 31-year-old woman with a continuous machinery murmur and wide pulse pressure (132/60 mmHg) has a **continuous retrograde mosaic colour jet entering the main pulmonary artery (MPA) near the left PA bifurcation** on high PSAX view, with **mild LV and LA dilatation** and normal PA pressures. Which **cardiac chambers** does an uncomplicated left-to-right PDA volume-overload, what is the **ESC 2020 ACHD closure strategy**, and what **pathognomonic bedside sign** develops if a large untreated PDA progresses to **Eisenmenger syndrome**?',
    options: [
      'An uncomplicated left-to-right PDA volume-loads exclusively the right atrium and right ventricle',
      '**AN UNCOMPLICATED LEFT-TO-RIGHT PDA VOLUME-LOADS THE PULMONARY CIRCULATION, LEFT ATRIUM, AND LEFT VENTRICLE (NOT the RA/RV unless pulmonary hypertension develops!)** Per **ESC 2020 ACHD Guidelines**, **PERCUTANEOUS DEVICE CLOSURE (Class I)** is indicated for **LV volume overload (dilated LV)** with **PVR <3 WU** (and Class IIa for PVR 3–5 WU with significant L->R shunt `Qp:Qs >1.5`), whereas **silent tiny PDAs** (no murmur, normal LV, normal PA pressure) generally do NOT require closure, and **Eisenmenger PDA (`PVR >=5 WU` / right-to-left shunting)** is **Class III CONTRAINDICATED for closure!** Because the PDA joins the descending aorta **DISTAL to the left subclavian artery**, **Eisenmenger PDA produces pathognomonic DIFFERENTIAL CYANOSIS & CLUBBING (pink fingers/upper extremities [SpO2 ~98%] vs CYANOTIC CLUBBED TOES/LOWER EXTREMITIES [SpO2 ~75–85%]!)**!',
      'Surgical thoracotomy is preferred over percutaneous device closure for routine adult PDAs',
      'Eisenmenger PDA causes cyanosis exclusively in the right hand while sparing the feet',
      'Continuous diastolic flow in the descending aorta distal to the PDA confirms PDA absence',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Because blood shunts from **Aorta -> Pulmonary Artery -> Lungs -> LA -> LV**, an uncomplicated PDA bypasses the right heart and **volume-loads the LA & LV** (just like a VSD)!',
      'Correct: **PDA volume-loads the LA & LV** (NOT RA/RV!), **percutaneous device closure (Class I)** is preferred for **LV volume overload with PVR <3 WU** (**Class III DO NOT CLOSE in Eisenmenger!**), and **Eisenmenger PDA** causes classic **DIFFERENTIAL CYANOSIS (pink fingers, blue/clubbed toes!)**!',
      'Incorrect: **Transcatheter device closure** is the **Class I first-line method of choice** in adults (even calcified adult PDAs — surgical ligation of a calcified adult ductus is hazardous!).',
      'Incorrect: Exact opposite! Because the ductus enters the descending aorta **DISTAL to the left subclavian artery** (sometimes involving the left subclavian too), desaturated PA blood flows **DOWN to the legs/toes** -> **blue clubbed TOES, pink RIGHT HAND**!',
      'Incorrect: A large left-to-right PDA causes **diastolic run-off** from the aorta into the PA — producing **holodiastolic flow reversal in the abdominal/descending aorta** (mimicking severe AR!) and wide pulse pressure!',
    ],
    correctAnswerExplanation:
      '**Patent Ductus Arteriosus (PDA) Echocardiography & Haemodynamics (ESC 2020 ACHD)**:\n- **Best Echo Views**: **High PSAX ("ductal cut")** and **Suprasternal Notch** -> continuous turbulent **RED/mosaic retrograde jet** flowing from the aortic isthmus into the **MPA near the left PA origin** (remember: differentiate from a **coronary-to-PA fistula** and **aortopulmonary window**!).\n- **Chamber Overload**: **LA & LV dilatation** (like VSD — extra volume loops `Aorta -> PA -> Lungs -> LA -> LV`, sparing RA/RV until PH develops!) + **holodiastolic flow reversal in the descending aorta** (mimics severe AR!).\n- **PA Pressure Check**: `PASP = Brachial SBP − 4 × (Peak systolic V_PDA)²` (high continuous systolic+diastolic velocity = low PA pressure; low/bidirectional velocity = severe PH/Eisenmenger!).\n- **Closure (ESC 2020 ACHD)**: **Transcatheter device closure (Class I)** if **LV volume overload + `PVR <3 WU`**; **Class III (DO NOT CLOSE!)** in **Eisenmenger PDA** (recognised clinically by **DIFFERENTIAL CYANOSIS: pink right hand, blue clubbed toes!** — always check **finger AND toe pulse oximetry**!).',
    pathophysiology:
      'Persistent patency of the fetal ductus arteriosus connects the proximal descending aorta to the left/main PA; left-to-right continuous flow volume-loads the pulmonary bed, LA, and LV, whereas suprasystemic PVR reverses flow into the descending aorta causing lower-body cyanosis.',
    diagnosticReasoningPathway:
      'Scan high PSAX & SSN for continuous PA jet -> quantify LV/LA size + calculate PASP from systolic PDA velocity -> check finger & toe SpO2 -> refer for transcatheter device closure if LV dilated and PVR <3–5 WU.',
    clinicalManagementImplications:
      'Safe percutaneous closure normalises LV size and prevents heart failure and endocarditis, while checking toe SpO2 prevents fatal closure of an Eisenmenger PDA.',
    examinationPearl:
      '**PDA Echo & Clinical Pearls**: High PSAX **continuous retrograde jet into MPA** -> volume-loads **LA & LV** -> **Transcatheter closure (Class I)** if LV dilated & `PVR <3 WU`! **Eisenmenger PDA** = **DIFFERENTIAL CYANOSIS (pink fingers, blue clubbed TOES!)** — **NEVER close**!',
    commonExaminationTrap:
      'Checking pulse oximetry only on the right index finger (SpO2 98%) and missing severe lower-extremity desaturation (toe SpO2 78%) in Eisenmenger PDA!',
    guidelineComparisonNotes:
      'ESC 2020 ACHD and AHA/ACC 2018 ACHD Guidelines both recommend percutaneous closure for LV volume overload with low PVR and contraindicate closure in Eisenmenger physiology.',
    limitationsOfSingleViewOrData:
      'In adults with poor parasternal windows or heavy ductal calcification, CT angiography or CMR defines ductal diameter, length, and calcification cleanly for device sizing.',
    guidelineIds: ['esc-2020-achd', 'aha-acc-2018-achd'],
  }),

  buildEchoExpansionQuestion({
    num: 126,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Congenital and aortic disease',
    title: 'Thoracic Aortic Root Measurements & Surgical Prophylactic Thresholds — Standard Leading-Edge-to-Leading-Edge Echo Convention & Marfan vs BAV vs Loeys-Dietz Cut-Offs',
    category: 'Aortic disease',
    subcategory: 'Aortic root measurement and surgical thresholds',
    difficulty: 'Advanced',
    questionType: 'Management and clinical decision-making',
    guidelineFramework: 'ESC',
    patientDemographics: '32-year-old male with genetically confirmed Marfan syndrome (FBN1 mutation) and a family history of acute aortic dissection attending annual TTE surveillance',
    medicalHistory: 'Marfan syndrome on losartan + bisoprolol; father died of Type A aortic dissection at age 38; annual aortic root surveillance.',
    clinicalExamination: 'BP 112/68 mmHg, HR 58 bpm, marfanoid habitus, arachnodactyly, pectus excavatum, mild early diastolic murmur.',
    investigations: [{ parameter: 'PLAX Aortic Root Measurement (End-Diastole)', siValue: 'Sinuses of Valsalva measured at END-DIASTOLE using LEADING-EDGE-TO-LEADING-EDGE (L-L) convention = 47 mm (confirmed at 47.5 mm on gated CTA/CMR); Growth rate = +4 mm over past 12 months; Mild-moderate AR; Normal tricuspid aortic valve' }],
    clinicalVignette:
      'A 32-year-old man with **Marfan syndrome** and a **family history of aortic dissection** has a **Sinuses of Valsalva root diameter of 47 mm** (measured in **end-diastole, leading-edge-to-leading-edge** in PLAX, confirmed on CTA) with **+4 mm growth over 12 months**. What is the **ASE/EACVI standard TTE aortic root measurement convention**, and what are the **prophylactic surgical aortic root replacement thresholds** across **Loeys-Dietz, Marfan (with/without risk factors), Bicuspid Aortic Valve (BAV), and sporadic tricuspid degenerative aneurysms**?',
    options: [
      'Measure aortic root in end-systole inner-edge-to-inner-edge; defer surgery in Marfan syndrome until 60 mm',
      '**ASE/EACVI STANDARD TTE CONVENTION FOR ADULTS: Measure the Aortic Root (Sinuses of Valsalva, STJ, Ascending Aorta) in PLAX at END-DIASTOLE perpendicular to the aortic axis using LEADING-EDGE-TO-LEADING-EDGE (L-L) (except the Aortic Annulus, which is measured in MID-SYSTOLE INNER-EDGE-TO-INNER-EDGE!)** **Prophylactic Surgical Root/Ascending Thresholds (ESC 2024 Aortic / ACC-AHA 2022 Aortic / ESC 2025 VHD)**: **(1) LOEYS-DIETZ (TGFBR1/2) = >=40–45 mm** (42 mm typical!), **(2) MARFAN SYNDROME = >=50 mm** (or **`>=45 mm` WITH RISK FACTORS** — family history of dissection, rapid growth `>=3 mm/year`, severe AR/MR, or planned pregnancy -> **THIS PATIENT [47 mm + family hx + 4 mm/yr growth] MEETS CLASS I/IIa SURGICAL INDICATION NOW!**), **(3) BICUSPID AORTIC VALVE (BAV) = >=55 mm** (**`>=50 mm`** with risk factors/coarctation/family hx/root phenotype; **`>=45 mm`** if already undergoing AVR!), **(4) SPORADIC TRICUSPID DEGENERATIVE = >=55 mm** (**>=50–52 mm** in selected low-risk expert centres per latest guidelines)!',
      'Always wait until 55 mm in Marfan syndrome even with a family history of dissection and 4 mm/year growth',
      'Bicuspid aortic valve patients undergoing AVR only have their ascending aorta replaced if it exceeds 55 mm',
      'Aortic annulus is measured in end-diastole leading-edge-to-leading-edge',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Adult TTE aortic root/ascending measurements use **END-DIASTOLE, LEADING-EDGE-TO-LEADING-EDGE** (only the **annulus** uses mid-systole inner-edge-to-inner-edge!), and waiting to 60 mm in Marfan is fatal!',
      'Correct: **Adult TTE Aorta = END-DIASTOLE, LEADING-EDGE-TO-LEADING-EDGE** (Annulus = mid-systole inner-to-inner)! **Surgical ladder**: **Loeys-Dietz >=42–45 mm** -> **Marfan >=50 mm (`>=45 mm` with risk factors -> OPERATE NOW on 47 mm!)** -> **BAV >=55 mm (`>=50 mm` risk factors; `>=45 mm` at AVR)** -> **Sporadic >=55 mm** (50–52 mm low-risk expert)!',
      'Incorrect: With **family history of dissection** AND **rapid expansion >=3 mm/yr**, Marfan surgical threshold drops to **`>=45 mm`** — at **47 mm**, prophylactic **valve-sparing aortic root replacement (David procedure)** is indicated NOW!',
      'Incorrect: When a **BAV patient is ALREADY undergoing surgical AVR**, concomitant ascending aortic replacement is indicated at **`>=45 mm`** (NOT 55 mm)!',
      'Incorrect: The **AORTIC ANNULUS** is the ONE exception measured in **MID-SYSTOLE, INNER-EDGE-TO-INNER-EDGE** (hinge point to hinge point in zoomed PLAX)!',
    ],
    correctAnswerExplanation:
      '**Thoracic Aortic Echocardiography & Surgical Threshold Ladder (ASE 2015 / ACC-AHA 2022 Aortic / ESC 2025 VHD)**:\n1. **Measurement Timing & Edges (High-Yield Board Rule!)**:\n   - **Aortic Annulus**: **MID-SYSTOLE**, **Inner-Edge to Inner-Edge** (hinge-to-hinge).\n   - **Sinuses of Valsalva, STJ, Mid-Ascending Aorta (Adult TTE)**: **END-DIASTOLE**, **Leading-Edge to Leading-Edge (L-L)** perpendicular to the long axis! *(Always confirm dilated roots >=40–45 mm by ECG-gated CT/CMR — note CT/CMR uses inner-to-inner or cusp-to-commissure, so document method consistently!)*\n2. **Surgical Threshold Ladder**:\n   - **Loeys-Dietz Syndrome (`TGFBR1/2`, `SMAD3`)**: **`>=42–45 mm`** (aggressive early dissection!)\n   - **Marfan Syndrome (`FBN1`)**: **`>=50 mm`** — drops to **`>=45 mm`** with risk factors (family history of dissection, growth **`>=3 mm/yr`**, severe AR, or planned pregnancy!).\n   - **Bicuspid Aortic Valve (BAV)**: **`>=55 mm`** — drops to **`>=50 mm`** with risk factors (root phenotype, coarctation, family history, growth >=3 mm/yr, uncontrolled HTN) — drops to **`>=45 mm`** if undergoing concomitant AVR!\n   - **Sporadic Tricuspid Degenerative**: **`>=55 mm`** (or **>=50–52 mm** in expert low-risk centres!).\n   - **Also remember**: In small/tall individuals, index to **height** (`Aortic area / height >=10 cm²/m` or `ASI >=2.75 cm/m²` in Turner syndrome!).',
    pathophysiology:
      'Genetic fibrillin-1 (Marfan) or TGF-beta signalling (Loeys-Dietz) defects weaken aortic medial elastic lamellae, lowering wall tensile strength so acute Type A dissection occurs at far smaller diameters than sporadic degenerative aneurysms.',
    diagnosticReasoningPathway:
      'Measure PLAX aortic root at end-diastole L-L (plus high parasternal ascending aorta) -> confirm with gated CT/CMR -> stratify by genetics (Loeys-Dietz / Marfan / BAV / Turner / sporadic) & risk factors (family hx, >=3 mm/yr growth, pregnancy) -> refer timely for valve-sparing root replacement!',
    clinicalManagementImplications:
      'Elective valve-sparing root replacement (David procedure) carries <1–2% mortality compared with >20–30% mortality for emergency Type A dissection repair.',
    examinationPearl:
      '**Aortic Echo & Surgery Ladder**: Adult root = **END-DIASTOLE Leading-to-Leading** (Annulus = **MID-SYSTOLE Inner-to-Inner**)! **Surgery**: **Loeys-Dietz >=42–45**, **Marfan >=50 (`>=45` w/ risk factors!)**, **BAV >=55 (`>=50` risk; `>=45` at AVR)**, **Sporadic >=55 mm**!',
    commonExaminationTrap:
      'Measuring the aortic root obliquely in PLAX or using systole/end-diastole inconsistently on serial exams — creating false "growth" or missing true >=3 mm/year rapid expansion!',
    guidelineComparisonNotes:
      'ACC/AHA 2022 Aortic Guidelines and ESC 2024 Aortic / ESC 2025 VHD Guidelines align closely on Marfan >=45 mm with risk factors, BAV >=45 mm at AVR, and height-indexed thresholds.',
    limitationsOfSingleViewOrData:
      'TTE often misses asymmetric sinus dilatation and cannot visualise the distal ascending aorta/arch reliably; baseline ECG-gated CT or CMR is mandatory whenever TTE root/ascending exceeds 40 mm.',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd', 'ase-eacvi-2015-chamber-quantification'],
  }),
];
