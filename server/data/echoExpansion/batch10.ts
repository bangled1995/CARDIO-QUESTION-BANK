import type { CardiologyEchoQuestionRecord } from '../../../src/types/echoQuestions.ts';
import { buildEchoExpansionQuestion } from './echoExpansionHelpers.ts';

/**
 * Phase 7C Echocardiography Masterclass Expansion — Batch 10 (14 questions: ECHO-EXP-127 to ECHO-EXP-140)
 * Categories: Congenital and aortic disease (3 -> 8/8 = 10/10!) & TOE, stress and structural imaging (11 -> 11/11 = 15/15!)
 */
export const ECHO_EXPANSION_BATCH_10: CardiologyEchoQuestionRecord[] = [
  buildEchoExpansionQuestion({
    num: 127,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Congenital and aortic disease',
    title: 'Ebstein Anomaly of the Tricuspid Valve — Apical Displacement Index (>=8 mm/m²), Sail-Like Anterior Leaflet, Atrialised RV & Accessory Pathways',
    category: 'Congenital heart disease',
    subcategory: 'Ebstein anomaly echocardiography',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '26-year-old female with palpitations (pre-excited WPW tachycardia), exertional cyanosis, and massive cardiomegaly on chest X-ray',
    medicalHistory: 'Intermittent SVT with delta waves (right-sided accessory pathway); mild exertional cyanosis (SpO2 91% on exercise).',
    clinicalExamination: 'BP 114/70 mmHg, HR 78 bpm, quadruple rhythm (multiple clicks/gallops), soft holosystolic murmur at lower left sternal edge.',
    investigations: [{ parameter: 'A4C Echo Diagnostic Measurement', siValue: 'Apical displacement of the septal tricuspid leaflet hinge point relative to the anterior mitral leaflet hinge point = 24 mm -> Indexed displacement = 24 / 1.60 m² = 15.0 mm/m² (>=8 mm/m²!); Elongated, redundant "sail-like" anterior tricuspid leaflet; Large "atrialised" basal RV; Severe TR; Patent foramen ovale / secundum ASD with intermittent right-to-left shunting' }],
    clinicalVignette:
      'A 26-year-old woman with right-sided WPW accessory pathway tachycardia and exertional cyanosis undergoes TTE, which reveals **apical displacement of the septal tricuspid leaflet by 15.0 mm/m²** relative to the anterior mitral hinge point, a **huge redundant "sail-like" anterior tricuspid leaflet**, an **"atrialised" basal RV**, severe TR, and a PFO/ASD. What is the **exact echocardiographic diagnostic threshold for Ebstein anomaly**, what is the **surgical procedure of choice**, and what **critical EP evaluation** is mandatory before surgery?',
    options: [
      'Normal tricuspid valve sits 15 mm/m² apical to the mitral valve; Ebstein anomaly requires >25 mm/m² displacement',
      '**EBSTEIN ANOMALY IS DEFINED ON A4C ECHO BY APICAL DISPLACEMENT OF THE SEPTAL (AND POSTERIOR) TRICUSPID LEAFLET HINGE POINT >=8 mm/m² BSA RELATIVE TO THE ANTERIOR MITRAL LEAFLET HINGE POINT!** (Normal tricuspid valve sits slightly apical to the mitral valve, but ALWAYS **<8 mm/m²**!) Classic features include **failure of delamination** creating a giant **sail-like anterior leaflet**, an **"atrialised" basal RV** (contracting electrically with the RV while haemodynamically acting as part of the RA!), **severe TR**, **PFO/ASD** (80–90% -> right-to-left shunt/cyanosis & paradoxical embolism!), and **right-sided ACCESSORY PATHWAYS / WPW (15–30%, often multiple!)**! The modern **surgical repair of choice** (ESC 2020 ACHD) is the **CONE RECONSTRUCTION (da Silva procedure)** — and **PRE-OPERATIVE EP STUDY + CATHETER ABLATION** of accessory pathways is mandatory whenever pre-excitation/SVT exists!',
      'Ebstein anomaly involves apical displacement of the anterior mitral leaflet relative to the aortic valve',
      'Mechanical tricuspid valve replacement is always superior to Cone reconstruction in Ebstein anomaly',
      'Accessory pathways (WPW) are exceedingly rare (<1%) in Ebstein anomaly',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Normal apical offset of the septal tricuspid leaflet is **<8 mm/m²** — **`>=8 mm/m²` BSA in A4C** is the exact universal diagnostic threshold for **Ebstein anomaly**!',
      'Correct: **Ebstein anomaly** = **>=8 mm/m² apical displacement of septal TV leaflet** + **sail-like anterior leaflet** + **atrialised RV** + **PFO/ASD (~85%)** + **right-sided WPW accessory pathways (~20%)** -> **EP ablation pre-op** + **Cone reconstruction (da Silva)** when surgical triggers arise!',
      'Incorrect: Ebstein anomaly is a congenital delamination defect of the **TRICUSPID valve** (septal & posterior leaflets tethered to the RV myocardium), NOT the mitral valve!',
      'Incorrect: **Cone reconstruction** (mobilising native leaflet tissue into a 360° neo-tricuspid cone + plication of atrialised RV) is the **Class I/IIa preferred surgical repair** in experienced ACHD centres!',
      'Incorrect: Ebstein anomaly has the **HIGHEST prevalence of WPW / accessory pathways (15–30%, frequently multiple right-sided pathways!)** of any congenital heart lesion — atrial fibrillation conducting rapidly down a right accessory pathway can cause sudden death!',
    ],
    correctAnswerExplanation:
      '**Ebstein Anomaly Echocardiography & Management (ESC 2020 ACHD / AHA-ACC 2018 ACHD)**:\n- **Exact Diagnostic Cut-Off (A4C)**: Apical displacement of the septal tricuspid leaflet hinge point from the anterior mitral leaflet hinge point **`>=8 mm/m²` BSA**.\n- **Anatomic Hallmarks**: Failure of delamination of septal/posterior leaflets -> **"atrialised" RV** (thin-walled, ballooned), elongated tethered **"sail-like" anterior leaflet** (may cause RVOT obstruction!), severe TR, **PFO/ASD (~80–90% -> cyanosis/paradoxical embolism)**, and **multiple right-sided accessory pathways (WPW ~15–30%)**.\n- **Surgical Indications (ESC 2020)**: Severe TR + symptoms/reduced exercise capacity, progressive RV dilation/dysfunction, progressive cyanosis (`SpO2 <90%`), or paradoxical embolism -> **Cone reconstruction (da Silva)** + ASD/PFO closure (leave fenestrated or add bidirectional Glenn if tiny functional RV!) + **pre-operative EP mapping/ablation** of accessory pathways!',
    pathophysiology:
      'Failed embryonic delamination pins the septal and posterior tricuspid leaflets deep into the RV cavity, converting the basal RV into an electrically ventricular but haemodynamically atrialised chamber with poor effective forward stroke volume.',
    diagnosticReasoningPathway:
      'Measure A4C septal TV-to-MV hinge offset indexed to BSA (>=8 mm/m²) -> assess anterior leaflet tethering/mobility, functional vs atrialised RV size (CMR!), PFO/ASD shunting, and screen ECG for WPW -> refer to specialist ACHD team.',
    clinicalManagementImplications:
      'Identifying right-sided accessory pathways prevents lethal pre-excited AF, and timely Cone repair restores RV geometry before irreversible failure.',
    examinationPearl:
      '**Ebstein Anomaly**: A4C septal TV displacement **`>=8 mm/m²` BSA** + **sail-like anterior leaflet** + **atrialised RV** + **PFO/ASD (85%)** + **Right-sided WPW (20%)**! Preferred repair = **Cone Reconstruction** (+ **EP ablation**)!',
    commonExaminationTrap:
      'Forgetting to index the septal TV-to-MV offset to BSA (`>=8 mm/m²`) or overlooking a subtle delta wave in a patient with Ebstein anomaly and palpitations.',
    guidelineComparisonNotes:
      'ESC 2020 ACHD and AHA/ACC 2018 ACHD Guidelines both define Ebstein >=8 mm/m² and endorse Cone repair plus pre-operative EP evaluation.',
    limitationsOfSingleViewOrData:
      'Because the distorted atrialised/functional RV geometry cannot be quantified accurately on 2D TTE, cardiac MRI is essential pre-operatively to measure functional RV volume and RVEF.',
    guidelineIds: ['esc-2020-achd', 'aha-acc-2018-achd'],
  }),

  buildEchoExpansionQuestion({
    num: 128,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Congenital and aortic disease',
    title: 'Congenitally Corrected Transposition of the Great Arteries (ccTGA / L-TGA) — Echo Anatomical Identification of the Morphologic RV in Systemic Position',
    category: 'Congenital heart disease',
    subcategory: 'Congenitally corrected TGA (L-TGA)',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '44-year-old male presenting with newly diagnosed complete heart block, systemic ventricular dysfunction, and severe "left-sided AV valve regurgitation"',
    medicalHistory: 'No childhood heart surgery; presented at age 44 with bradycardia (complete heart block) and dyspnoea; TTE reported "severe MR and dilated cardiomyopathy" before ACHD specialist review.',
    clinicalExamination: 'BP 116/72 mmHg, HR 42 bpm, pansystolic apical murmur, prominent single S2 at upper left sternal edge.',
    investigations: [{ parameter: 'Segmental ACHD Echocardiography', siValue: 'A4C shows REVERSED AV-VALVE OFFSET: the LEFT-SIDED AV valve inserts MORE APICALLY (tricuspid valve -> morphologic RV on the LEFT!), with a prominent MODERATOR BAND, coarse apical trabeculations, and a muscular infundibulum supporting an anterior-leftward AORTA; the RIGHT-SIDED ventricle is smooth-walled with a higher-inserting mitral valve supporting a posterior-rightward PULMONARY ARTERY! Severe systemic tricuspid regurgitation + systemic RV EF 38%' }],
    clinicalVignette:
      'A 44-year-old man with no prior cardiac surgery presents with **spontaneous complete heart block** and severe left-sided AV valve regurgitation. Segmental TTE reveals that the **LEFT-SIDED ventricle** has a **more apically displaced AV valve, coarse trabeculations, and a moderator band** pumping into an anterior-leftward **aorta**, while the **RIGHT-SIDED ventricle** is smooth-walled pumping into the **pulmonary artery**. What is the diagnosis, what **cardinal echo rule** identifies the **morphologic RV vs morphologic LV**, and why do these patients classically present in their 40s–50s with **complete heart block and systemic AV regurgitation**?',
    options: [
      'D-TGA (complete transposition) — compatible with asymptomatic survival to age 44 without neonatal surgery',
      '**CONGENITALLY CORRECTED TRANSPOSITION OF THE GREAT ARTERIES (ccTGA / L-TGA — "DOUBLE DISCORDANCE": Atrioventricular discordance + Ventriculoarterial discordance -> blood still flows physiologically from RA->mLV->PA->Lungs->LA->mRV->Aorta, allowing asymptomatic survival into adulthood!)** **CARDINAL ECHO ANATOMY RULE: "THE AV VALVE ALWAYS FOLLOWS ITS VENTRICLE!"** The **MORPHOLOGIC RV** is identified by **(1) MORE APICALLY INSERTING TRICUSPID VALVE (with septal chordal attachments!)**, **(2) MODERATOR BAND**, **(3) COARSE APICAL TRABECULATIONS**, and **infundibular muscle separating AV and semilunar valves** — whereas the **MORPHOLOGIC LV** is **smooth-walled, bullet-shaped, has 2 papillary muscles, NO septal chordae, and a MORE BASALLY inserting MITRAL VALVE in fibrous continuity with its semilunar valve**! Adult ccTGA classically fails in the 4th–5th decade from **(1) progressive COMPLETE HEART BLOCK (~2%/year due to abnormal elongated anterior AV node/His bundle!)** AND **(2) SYSTEMIC MORPHOLOGIC RV FAILURE + SEVERE SYSTEMIC TRICUSPID REGURGITATION** (often Ebstein-like -> **systemic TR surgery BEFORE systemic RV EF falls <40%!**)!',
      'The mitral valve always inserts more apically than the tricuspid valve',
      'Systemic tricuspid valve replacement in ccTGA should be delayed until systemic RV ejection fraction drops below 25%',
      'Beta-blockers and ACE inhibitors have Class I proven mortality reduction in systemic RV failure identical to HFrEF',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Unrepaired **D-TGA** (parallel disconnected circulations) is **lethal in infancy** without arterial switch/atrial switch surgery — survival to age 44 unoperated is classic **L-TGA (ccTGA — double discordance)**!',
      'Correct: **ccTGA (L-TGA)** = **double discordance (AV + VA)** -> morphologic RV sits on the left pumping systemic blood (**identified by MORE APICAL AV valve offset + moderator band + coarse trabeculations**)! Classic adult triad: **spontaneous Complete Heart Block (~2%/yr) + Systemic RV failure + Severe Systemic TR** (replace systemic TV **BEFORE systemic RVEF <40%**)!',
      'Incorrect: Exact opposite! The **TRICUSPID valve ALWAYS inserts MORE APICALLY** than the mitral valve — when the *left-sided* AV valve inserts *more apically* than the right-sided valve ("reversed offset"), immediately diagnose **ventricular inversion (ccTGA)**!',
      'Incorrect: Classic ESC 2020 ACHD rule — waiting until systemic RVEF <40% yields dismal postoperative survival! **Systemic TV replacement** is recommended **BEFORE systemic RVEF drops below 40%**!',
      'Incorrect: Standard HFrEF neurohormonal trials did NOT show the same proven survival benefit in **systemic RV** failure — **ESC 2020 ACHD** cautions against indiscriminate Class I extrapolation and prioritises **timely systemic TV surgery & CRT/physiologic pacing** when CHB occurs!',
    ],
    correctAnswerExplanation:
      '**Congenitally Corrected TGA (ccTGA / L-TGA)** is a classic postgraduate echo/ACHD board test because it frequently goes undiagnosed until middle age (**ESC 2020 ACHD**):\n- **Double Discordance**: `RA -> morphologic LV -> PA -> Lungs -> LA -> morphologic RV -> Aorta` (physiologically "corrected" oxygenation, yet the **morphologic RV & tricuspid valve** carry systemic 120 mmHg pressure!).\n- **How Echo Identifies Ventricular Morphology (NEVER just say "left" or "right"!)**:\n  - **Morphologic RV**: **More apically positioned AV valve (TV)** with septal chordae, **moderator band**, coarse trabeculations, triangular shape, muscular conus.\n  - **Morphologic LV**: **More basally positioned AV valve (MV)** (NO septal chordae!), smooth walls, 2 papillary muscles, ellipsoidal shape.\n- **3 Classic Adult Complications**: **(1) Complete Heart Block** (~2%/yr — consider **biventricular CRT** rather than isolated univentricular pacing to avoid systemic RV dyssynchrony!), **(2) Severe Systemic Tricuspid Regurgitation** (**surgical TVR BEFORE systemic RVEF <40%!**), and **(3) Systemic RV Failure** (monitored serially by **CMR**)!',
    pathophysiology:
      'L-looping of the embryonic cardiac tube places the morphologic RV and tricuspid valve in the systemic circulation and stretches an abnormally located anterior AV node/His bundle across the pulmonary outflow tract, driving progressive heart block and systemic RV/TV failure.',
    diagnosticReasoningPathway:
      'Spot reversed AV-valve offset in A4C (left AV valve more apical!) + left-sided moderator band -> perform full sequential segmental echo (visceral/atrial situs, AV connection, VA connection, parallel great arteries) -> check systemic TV regurgitation, systemic RV EF (CMR), VSD/PS, and ECG conduction!',
    clinicalManagementImplications:
      'Preventing misdiagnosis as "idiopathic DCM + MR" enables timely systemic TVR before systemic RVEF <40% and CRT rather than harmful single-site pacing for heart block.',
    examinationPearl:
      '**ccTGA (L-TGA) Echo Recognition**: **Reversed AV offset** (LEFT AV valve MORE APICAL!) + **left-sided Moderator Band** = **Systemic Morphologic RV**! Classic adult complications: **Complete Heart Block (2%/yr -> consider CRT!)** + **Systemic TR (operate BEFORE systemic RVEF <40%!)**!',
    commonExaminationTrap:
      'Reporting "severe mitral regurgitation and dilated LV" in an unoperated 45-year-old with complete heart block without noticing the reversed AV valve offset and left-sided moderator band!',
    guidelineComparisonNotes:
      'ESC 2020 ACHD and AHA/ACC 2018 ACHD Guidelines both recommend systemic TV replacement before systemic RVEF drops below 40% and CRT consideration when ventricular pacing is required.',
    limitationsOfSingleViewOrData:
      'Always complement TTE with cardiac MRI to accurately quantify systemic RVEF, systemic RV volumes, and myocardial fibrosis.',
    guidelineIds: ['esc-2020-achd', 'aha-acc-2018-achd'],
  }),

  buildEchoExpansionQuestion({
    num: 129,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Congenital and aortic disease',
    title: 'Acute Type A Aortic Dissection on TTE / TOE — True vs False Lumen Differentiation, Reverberation Artefact Pitfall & Mechanisms of Acute AR',
    category: 'Aortic disease',
    subcategory: 'Aortic dissection echocardiography',
    difficulty: 'Specialist',
    questionType: 'Emergency and acute management',
    guidelineFramework: 'ESC',
    patientDemographics: '66-year-old male presenting with sudden severe chest pain, BP 174/96 mmHg, and a linear echo inside a 51-mm ascending aorta on emergency TOE',
    medicalHistory: 'Hypertension; CT scanner temporarily offline; unstable enough to undergo emergency bedside/intraoperative TOE confirming Type A aortic dissection.',
    clinicalExamination: 'BP 174/96 mmHg, HR 102 bpm, new grade 3/4 early diastolic murmur at right sternal border.',
    investigations: [{ parameter: 'Emergency TOE (ME AV LAX 130° & SAX 45°)', siValue: 'Undulating, sharp mobile linear INTIMAL FLAP in ascending aorta moving INDEPENDENTLY of the aortic wall and crossing across the lumen; Smaller lumen EXPANDS in systole with crisp forward high-velocity laminar flow (TRUE LUMEN); Larger lumen shows slow swirling spontaneous echo contrast + partial thrombus + systolic compression (FALSE LUMEN); Acute severe AR from commissural detachment/leaflet prolapse; Normal pericardium' }],
    clinicalVignette:
      'During emergency TOE for suspected acute Type A aortic dissection, a linear echogenic line appears inside the 51-mm ascending aorta. How do you reliably distinguish a **TRUE INTIMAL DISSECTION FLAP** from a **benign linear REVERBERATION ARTEFACT** (classic TOE trap!), how do you differentiate the **TRUE LUMEN vs FALSE LUMEN**, and what **critical pre-operative surgical details** must intraoperative TOE report immediately to the surgeon?',
    options: [
      'A benign reverberation artefact moves independently of the aortic wall and displays completely different colour Doppler velocities on either side',
      'The FALSE lumen is always smaller, expands briskly in systole, and contains laminar high-velocity forward flow',
      '**TRUE INTIMAL FLAP vs LINEAR REVERBERATION ARTEFACT**: A **reverberation artefact** (usually mirror echo from the posterior LA wall or pulmonary artery!) sits at **double the distance from the transducer**, moves **STRICTLY IN PARALLEL/SYNCHRONY with the aortic wall**, **extends OUTSIDE the aortic boundaries**, and has **IDENTICAL laminar colour Doppler flow on BOTH sides**! In contrast, a **TRUE DISSECTION FLAP** stays strictly inside the lumen, exhibits **independent rapid undulating motion**, and separates **TWO DISTINCT FLOW ZONES**: **(1) TRUE LUMEN** = **smaller, EXPANDS in systole, brisk crisp laminar antegrade systolic flow, NO spontaneous echo contrast/thrombus**; **(2) FALSE LUMEN** = **larger, compresses in systole, slow/reversed/absent flow, spontaneous echo contrast or thrombus**! Intraoperative TOE must immediately report: **entry tear site, mechanism of acute AR (valve-sparing resuspension vs Bentall!), coronary ostial involvement (especially RCA!), LV function, and haemopericardium**!',
      'Acute aortic regurgitation in Type A dissection always mandates mechanical Bentall valve replacement even when the cusps are structurally intact',
      'Right coronary artery (RCA) involvement is rarer than left main involvement in Type A dissection',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Exact opposite! A **reverberation artefact** moves **in lockstep synchrony** with the wall, often extends **outside the lumen**, and shows **identical colour flow on both sides**!',
      'Incorrect: Exact opposite! The **TRUE lumen** is typically **SMALLER**, **EXPANDS in systole**, and carries **crisp high-velocity laminar forward flow**; the **FALSE lumen** is typically **LARGER**, compresses in systole, and shows **slow/SEC/thrombosed flow**!',
      'Correct: **True flap** = independent undulating motion inside lumen separating **TRUE lumen** (smaller, systolic expansion, brisk forward laminar flow) from **FALSE lumen** (larger, SEC/clot, slow/reversed flow)! Intraop TOE guides **AR mechanism (resuspension vs Bentall), coronary ostia (RCA most common!), & tamponade**!',
      'Incorrect: When structurally normal aortic cusps prolapse solely due to **commissural detachment / STJ dilatation**, surgeons frequently perform **commissural resuspension / valve-sparing root repair** — preserving the native aortic valve!',
      'Incorrect: Dissection into the right sinus of Valsalva involves the **RIGHT CORONARY ARTERY (RCA)** far more commonly (~75–85% of coronary malperfusion cases, causing inferior STEMI!) than the left main!',
    ],
    correctAnswerExplanation:
      '**Acute Type A Aortic Dissection TOE Checklist (ESC Aortic / ASE Perioperative Guidelines)**:\n1. **True Flap vs Reverberation Artefact** (critical — reverberation causes up to 10–15% false positives in inexperienced hands!):\n   - **Reverberation**: Double distance from probe, blurred/thick, **moves synchronously with aortic wall**, crosses **outside aortic wall**, **identical colour Doppler** across both sides, disappears on off-axis/M-mode check.\n   - **True Flap**: Crisp thin undulating membrane confined inside lumen, **independent motion**, **different colour/PW Doppler velocities** on each side, often visible **entry tear**.\n2. **True vs False Lumen**:\n   - **True Lumen**: Usually **smaller**, **expands in systole**, brisk laminar antegrade flow, clean (no SEC/clot), communicates directly with LVOT.\n   - **False Lumen**: Usually **larger**, **compressed in systole**, slow/retrograde flow, **spontaneous echo contrast / mural thrombus**, acute "beak sign".\n3. **5 Intraoperative TOE Priorities for the Surgeon**: **(1) Acute AR mechanism** (STJ dilation/commissural detachment -> valve resuspension vs torn/bicuspid cusps -> Bentall!), **(2) Coronary ostial involvement** (**RCA** #1!), **(3) Entry tear & arch vessel extension**, **(4) LV/RV function**, **(5) Haemopericardium/tamponade**.',
    pathophysiology:
      'An intimal tear exposes the weakened aortic media to systemic systolic pressure, splitting a false channel that compresses the true lumen, detaches aortic commissures (causing acute AR), shears coronary ostia (predominantly RCA), or ruptures into the pericardium.',
    diagnosticReasoningPathway:
      'Linear ascending aortic echo -> apply artefact checks (wall synchrony, lumen boundaries, dual-side colour/PW Doppler) -> differentiate true vs false lumen -> map AR mechanism, RCA/LM ostia, entry tear, and pericardium -> immediate surgical communication!',
    clinicalManagementImplications:
      'Prevents catastrophic unnecessary sternotomy from reverberation artefacts while guiding valve-sparing vs Bentall repair and immediate coronary bypass if RCA ostium is torn.',
    examinationPearl:
      '**Type A Dissection TOE**: **True Lumen** = **Smaller + Systolic EXPANSION + Brisk forward flow**; **False Lumen** = **Larger + SEC/Clot + Slow flow**! **Artefact** = **parallel wall motion + identical colour on both sides**! Most common malperfused coronary = **RCA**!',
    commonExaminationTrap:
      'Calling a classic posterior-LA-wall reverberation artefact inside a mildly dilated 42-mm ascending aorta an "acute Type A dissection" without checking colour Doppler symmetry and multiplane angulation!',
    guidelineComparisonNotes:
      'ESC 2024 Aortic and ACC/AHA 2022 Aortic Guidelines emphasise CT angiography as #1 in stable patients and intraoperative/bedside TOE (>95% sensitivity/specificity) in unstable patients.',
    limitationsOfSingleViewOrData:
      'TOE has an anatomical **"blind spot"** at the **distal ascending aorta / proximal aortic arch** caused by the air-filled trachea/left mainstem bronchus — epiaortic ultrasound or CTA covers this segment!',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 130,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'Standard Mid-Oesophageal TOE Omniplane Angles (0°, 45°, 60°, 90°, 120°–135°) — Anatomical View Mapping & Mitral Scallop Identification',
    category: 'Valvular heart disease',
    subcategory: 'Standard TOE views and mitral scallops',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '64-year-old male undergoing comprehensive pre-repair TOE for degenerative mitral regurgitation',
    medicalHistory: 'Severe primary MR scheduled for surgical mitral valve repair; complete ASE 28-view TOE protocol acquired.',
    clinicalExamination: 'BP 126/74 mmHg, HR 70 bpm, loud apical pansystolic murmur.',
    investigations: [{ parameter: 'ASE Mid-Oesophageal (ME) TOE Omniplane Sweep', siValue: '0° = ME 4-Chamber (A2/P2); 45° = ME AV Short-Axis ("Mercedes-Benz" aortic valve!); 60° = ME Mitral Commissural View (P1 – A2 – P3 from left to right!); 90° = ME 2-Chamber (P3–A1/A2 + LAA!); 110° = ME Bicaval (SVC right, IVC left, IAS!); 135° = ME Long-Axis (A2/P2 + LVOT + AV!)' }],
    clinicalVignette:
      'During a comprehensive pre-repair **Mid-Oesophageal (ME) TOE** omniplane sweep from 0° to 135°, which exact **omniplane angle** yields the **ME Mitral Commissural View** (and which **mitral scallops** appear from left to right!), and which angle produces the **ME Bicaval View** (essential for ASD/PFO/SVC imaging)?',
    options: [
      '0° gives the Bicaval view and 135° gives the Aortic Valve Short-Axis view',
      '45° gives the Mitral Commissural view showing P2–A2–P2',
      '**ME MITRAL COMMISSURAL VIEW = ~60° (50–70°), showing P1 (lateral/right of screen? — remember: P3 on LEFT of screen, A2 in MIDDLE, P1 on RIGHT of screen; or P1–A2–P3 depending on left/right display orientation, with P1 ALWAYS adjacent to the lateral/LAA side and P3 adjacent to the medial/septal side!)** And **ME BICAVAL VIEW = ~90°–110° (turning probe CLOCKWISE to the right!)**, showing **SVC on the right**, **IVC on the left**, and the **interatrial septum/fossa ovalis** centrally! Master the full ME angle clock: **0° = ME 4-Chamber**, **30–45° = ME AV SAX**, **60° = ME Commissural**, **90° = ME 2-Chamber (LAA + LV anterior/inferior walls)**, **110° = ME Bicaval**, **120–135° = ME Long-Axis (LVOT, AV, A2/P2!)**!',
      '90° Mid-Oesophageal 2-Chamber view displays the interventricular septum and lateral LV wall',
      '135° Mid-Oesophageal Long-Axis view cuts parallel to the mitral commissure and cannot image A2/P2',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: **0°** = ME 4-Chamber; **45°** = ME AV SAX; **110°** (clockwise) = ME Bicaval; **135°** = ME Long-Axis!',
      'Incorrect: **30–45°** is the **ME Aortic Valve Short-Axis** view; **~60°** is the **ME Mitral Commissural** view (`P3–A2–P1`)!',
      'Correct: **ASE ME TOE Omniplane Clock**: **0° = 4C**, **45° = AV SAX**, **60° = Mitral Commissural (P3–A2–P1!)**, **90° = 2C (inferior/anterior walls + LAA)**, **110° (clockwise) = Bicaval (IVC left, SVC right, IAS)**, **120–135° = ME LAX (A2/P2, LVOT, AV)**!',
      'Incorrect: The **ME 2-Chamber (90°)** shows the **INFERIOR (left of screen) and ANTERIOR (right of screen)** LV walls plus the **LAA** — septum & lateral walls are seen at **0° (ME 4-Chamber)**!',
      'Incorrect: **ME Long-Axis (120–135°)** cuts directly perpendicular through the centre of the mitral valve -> ideal standard view for **A2/P2 coaptation, SAM, LVOT, and aortic root**!',
    ],
    correctAnswerExplanation:
      'Every cardiology fellow must know the **ASE Mid-Oesophageal TOE Omniplane Clock** cold:\n- **0° (ME 4-Chamber)**: Septum & lateral wall; A2/P2 (or A3/P1 depending on probe depth!).\n- **30–45° (ME AV Short-Axis)**: En-face **"Mercedes-Benz" aortic valve** (Non-coronary cusp adjacent to interatrial septum! Right coronary cusp most anterior/bottom! Left coronary cusp lateral/right!).\n- **60° (ME Mitral Commissural)**: Cuts directly across the mitral smile -> **`P3` (left/medial) – `A2` (middle) – `P1` (right/lateral)** -> essential for medial/lateral scallop localisation and M-TEER clip positioning!\n- **90° (ME 2-Chamber)**: **Inferior wall (left) & Anterior wall (right)** + **LAA**!\n- **90–110° + Clockwise Rotation (ME Bicaval)**: **IVC (left) & SVC (right)** + **fossa ovalis / PFO / ASD / transseptal puncture**!\n- **120–135° (ME Long-Axis)**: **LVOT, AV, Ascending Aorta, & central `A2 / P2` mitral scallops** (identical to TTE PLAX rotated 90°)!',
    pathophysiology:
      'Rotating the multiplane TOE transducer electronically from 0° to 180° sweeps orthogonal tomographic slices through the heart from the posterior oesophageal window without moving the probe tip.',
    diagnosticReasoningPathway:
      'Sweep systematically 0° -> 45° -> 60° -> 90° -> 110° (clockwise) -> 135° -> add 3D "Surgeon’s View" of the mitral valve (aortic valve at 12 o’clock, LAA at 9 o’clock, A1-A2-A3 superior, P1-P2-P3 inferior)!',
    clinicalManagementImplications:
      'Precise scallop mapping (A1–A3 / P1–P3) directly dictates surgical mitral repair technique and transcatheter M-TEER clip trajectory.',
    examinationPearl:
      '**ME TOE Angle Clock**: **0° = 4C**, **45° = AV SAX** (NCC hugs IAS!), **60° = Mitral Commissural (P3–A2–P1)**, **90° = 2C (+ LAA)**, **110° CW = Bicaval (IVC left, SVC right)**, **135° = ME LAX (A2/P2 + LVOT)**!',
    commonExaminationTrap:
      'Confusing the **non-coronary cusp** vs **right coronary cusp** in ME AV SAX (45°): remember **NCC ALWAYS sits directly against the Interatrial Septum**, and **RCC sits at the bottom (anterior, next to RVOT)**!',
    guidelineComparisonNotes:
      'ASE 2013/2023 Comprehensive TOE Guidelines standardise these 28 views and 3D mitral valve "surgeon’s view" orientation.',
    limitationsOfSingleViewOrData:
      'Always corroborate 2D multiplane mitral scallop localization with **3D TOE en-face Surgeon’s View** (AV at 12 o’clock, LAA at 9 o’clock) for >95% anatomical accuracy.',
    guidelineIds: ['ase-2017-native-regurgitation', 'esc-eacts-2025-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 131,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'Left Atrial Appendage (LAA) Thrombus Evaluation on TOE — Multiplane Sweep, LAA Emptying Velocity (<20 cm/s), Pectinate Muscles & SEC',
    category: 'Arrhythmias and electrophysiology',
    subcategory: 'LAA thrombus and emptying velocity on TOE',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '68-year-old male with 4-week persistent atrial fibrillation (non-adherent to DOAC) undergoing pre-cardioversion TOE',
    medicalHistory: 'Persistent AF, CHA2DS2-VA score 3; missed DOAC doses for 10 days; referred for TOE-guided electrical cardioversion.',
    clinicalExamination: 'BP 134/82 mmHg, HR 98 bpm (irregularly irregular), clinically euvolaemic.',
    investigations: [{ parameter: 'Multiplane LAA TOE (0°, 45°, 90°, 135°)', siValue: 'Dense swirling Spontaneous Echo Contrast ("smoke" — Grade 3–4 SEC) filling the LAA; PW Doppler placed 1 cm inside the LAA orifice shows low peak LAA emptying velocity = 14 cm/s (<20 cm/s!); At 90° and 135°, a 1.1-cm rounded, smooth-bordered, independently distinct echogenic mass sits in the distal LAA lobe (persisting on UEA contrast as a non-enhancing filling defect!)' }],
    clinicalVignette:
      'During pre-cardioversion TOE in a 68-year-old man with non-adherent AF, multiplane interrogation reveals dense **Spontaneous Echo Contrast (SEC)**, **LAA peak emptying velocity 14 cm/s**, and a **1.1-cm rounded mass in the distal LAA lobe** confirmed as a non-enhancing filling defect on UEA contrast. What **LAA emptying velocity threshold** signals severe stasis/thromboembolic risk, how do you distinguish **pectinate muscles** from a **true LAA thrombus**, and what is the **mandatory clinical management**?',
    options: [
      'Proceed with immediate electrical cardioversion because LAA emptying velocity >10 cm/s guarantees safety',
      '**CANCEL / DEFER CARDIOVERSION IMMEDIATELY AND INITIATE UNINTERRUPTED THERAPEUTIC ORAL ANTICOAGULATION FOR >=3–4 WEEKS (followed by repeat TOE to document complete LAA thrombus resolution before attempting cardioversion or catheter ablation — ESC 2024 AF Guidelines Class I)!** **Key LAA TOE Rules**: **(1) Peak LAA PW emptying velocity `<20 cm/s`** (sampled 1 cm inside LAA mouth) strongly correlates with **dense SEC, LAA thrombus, high stroke risk, and failed cardioversion** (normal >=40–50 cm/s)! **(2) Sweep the ENTIRE LAA across >=2–4 orthogonal planes (0°, 45°, 90°, 135° + biplane X-plane)** because multilobed LAA clots hide in accessory lobes! **(3) Pectinate muscles vs Thrombus**: Pectinate muscles are **parallel, uniform, linear bands <3–4 mm thick** arising in series along the LAA wall with identical myocardial echogenicity, whereas **thrombus** is **rounded/amorphous, distinct echogenicity, fills/blunts the apex, and appears as a sharp avascular filling defect with UEA contrast**!',
      'A single 0° TOE view of the LAA is sufficient to exclude LAA thrombus with 100% accuracy',
      'Spontaneous echo contrast ("smoke") is caused by micro-air bubbles from IV saline injection',
      'Once cardioversion restores sinus rhythm on ECG, mechanical left atrial appendage stunning never occurs so anticoagulation can be stopped after 48 hours',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Cardioverting a patient with a visualised **LAA thrombus** carries an immediate **catastrophic embolic stroke risk** — CANCEL cardioversion immediately!',
      'Correct: **LAA thrombus detected** -> **DEFER cardioversion/ablation + >=3–4 weeks therapeutic OAC + repeat TOE confirming resolution**! **LAA emptying velocity <20 cm/s** = severe stasis/high clot risk; sweep **0°/45°/90°/135°** + use **UEA contrast** to separate true clot from **pectinate muscles**!',
      'Incorrect: The LAA is frequently **bi- or multi-lobed** (chicken-wing, windsock, cactus, cauliflower) — sweeping across **0°–135° (and X-plane/3D)** is MANDATORY so a thrombus hiding in a posterior lobe is never missed!',
      'Incorrect: **Spontaneous Echo Contrast (SEC / "smoke")** is caused by **rouleaux aggregation of red blood cells & fibrinogen under low-shear blood stasis** (NOT air bubbles!) and is a powerful predictor of LAA thrombus and stroke!',
      'Incorrect: Even after restoring electrical sinus rhythm, **post-cardioversion LA/LAA mechanical stunning** lasts **2–4 weeks** — requiring **MANDATORY >=4 weeks of uninterrupted therapeutic anticoagulation AFTER EVERY cardioversion** (even if CHA2DS2-VA = 0 when AF >24–48h)!',
    ],
    correctAnswerExplanation:
      '**Pre-Cardioversion / Pre-Ablation LAA TOE Mastery (ESC 2024 AF Guidelines / ASE TOE)**:\n1. **Complete Multiplane Sweep**: Always inspect the LAA from **0°, 45°, 90°, and 135°** (plus simultaneous biplane X-plane) — multilobed LAAs easily hide thrombi in a single plane!\n2. **LAA PW Doppler Emptying Velocity** (sample volume 1 cm inside LAA orifice): Normal `>=40–50 cm/s`; **`<20 cm/s`** = severe LAA stasis, dense SEC, high thrombus/stroke risk, and lower long-term sinus rhythm maintenance!\n3. **Thrombus vs Pectinate Muscles vs Reverberation**:\n   - **Pectinate muscles**: Linear, uniform, parallel muscular combs along the lateral wall.\n   - **True Thrombus**: Rounded/irregular mass of different acoustic texture blunting the lobe apex -> **administer UEA contrast** whenever sludge/pectinates look equivocal (clot = crisp non-enhancing defect!).\n4. **Management (ESC 2024 AF)**: If thrombus found -> **DEFER cardioversion/ablation** -> **>=3–4 weeks therapeutic OAC** -> **repeat TOE** (or cardiac CT delayed phase!) to confirm resolution! Even with a **clean TOE**, remember **post-cardioversion atrial stunning** mandates **>=4 weeks of OAC post-cardioversion**!',
    pathophysiology:
      'Loss of coordinated atrial contraction in AF drops LAA emptying velocity below 20 cm/s, causing red-cell rouleaux sludging (SEC) and fibrin thrombus formation inside recessed trabeculated appendage lobes.',
    diagnosticReasoningPathway:
      'Sweep LAA 0°/45°/90°/135° -> measure LAA emptying PW velocity (<20 cm/s?) -> distinguish clot vs pectinate muscles (use UEA contrast if dense sludge/equivocal!) -> if clot present, cancel cardioversion & anticoagulate >=3–4 weeks -> repeat TOE.',
    clinicalManagementImplications:
      'Directly prevents catastrophic cardioembolic stroke during electrical cardioversion or AF catheter ablation.',
    examinationPearl:
      '**LAA TOE Must-Knows**: Sweep **0°/45°/90°/135°**! **LAA Emptying Velocity `<20 cm/s`** = severe stasis/high clot risk! Use **UEA contrast** for dense sludge vs clot! **Clot found -> CANCEL cardioversion + >=3–4 wks OAC + repeat TOE!**',
    commonExaminationTrap:
      'Mistaking prominent normal pectinate muscles or the Coumadin ridge for a thrombus (or conversely missing a thrombus tucked inside a second LAA lobe by looking only at 45°!).',
    guidelineComparisonNotes:
      'ESC 2024 AF Guidelines endorse multiplane TOE (or delayed-phase cardiac CT as an alternative!) to exclude LAA thrombus before early cardioversion/ablation and mandate >=4 weeks post-cardioversion OAC.',
    limitationsOfSingleViewOrData:
      'When TOE is contraindicated (e.g. oesophageal stricture), **dual-phase (arterial + 60–90 s delayed-phase) Cardiac CT** has >98% negative predictive value for excluding LAA thrombus!',
    guidelineIds: ['esc-2024-af'],
  }),

  buildEchoExpansionQuestion({
    num: 132,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'TOE Safety, Absolute vs Relative Contraindications & Emergency Recognition of Oesophageal Perforation / Methemoglobinemia',
    category: 'Valvular heart disease',
    subcategory: 'TOE procedural safety and contraindications',
    difficulty: 'Foundation',
    questionType: 'Emergency and acute management',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '62-year-old male undergoing TOE with topical benzocaine pharyngeal spray who suddenly develops central cyanosis (SpO2 85% refractory to 100% O2) and chocolate-brown arterial blood',
    medicalHistory: 'Routine TOE for mitral valve evaluation; received generous topical benzocaine spray for gag reflex suppression; no airway obstruction, clear lungs, normal PaO2 340 mmHg on ABG!',
    clinicalExamination: 'BP 126/74 mmHg, HR 96 bpm, slate-grey central cyanosis, SpO2 fixed at 85% despite 100% O2 non-rebreather mask, clear breath sounds.',
    investigations: [{ parameter: 'Arterial Blood Gas & Co-Oximetry', siValue: 'ABG shows PaO2 = 340 mmHg (normal high oxygen tension!), chocolate-brown blood colour, SpO2 = 85% ("saturation gap"!), Co-oximetry confirms Methaemoglobin (MetHb) = 36%!' }],
    clinicalVignette:
      'Immediately after topical **benzocaine** spray for TOE, a 62-year-old man turns slate-grey with **SpO2 stuck at 85% despite 100% O2**, **PaO2 340 mmHg**, chocolate-brown blood, and **MetHb 36%**. What is the **immediate life-saving antidote** for **benzocaine-induced methaemoglobinaemia**, AND which conditions represent **ABSOLUTE CONTRAINDICATIONS to TOE probe insertion**?',
    options: [
      'Give 100% oxygen alone without antidote; recent oesophageal perforation and oesophageal stricture are only minor relative contraindications',
      '**IMMEDIATE INTRAVENOUS METHYLENE BLUE (1–2 mg/kg IV over 5 minutes — unless G6PD deficiency, where IV ascorbic acid is used!)** reverses toxic benzocaine-induced **methaemoglobinaemia** rapidly! (Classic triad: **SpO2 stuck ~85% refractory to 100% O2 + normal/high PaO2 ["saturation gap"] + chocolate-brown blood** — use topical **lidocaine** instead of benzocaine to prevent it!) **ABSOLUTE CONTRAINDICATIONS TO TOE (ASE Guidelines)** include: **oesophageal perforation/laceration, oesophageal stricture/tumour/obstructing web, active upper GI bleeding, perforated viscus, recent oesophagectomy/gastric surgery, and uncooperative/unsecured airway!** (In contrast, stable **non-bleeding oesophageal varices** and **cervical spine arthritis** are **RELATIVE contraindications** requiring careful GI/risk-benefit clearance and gentle non-forced insertion!)',
      'Administer intravenous flumazenil to reverse benzocaine-induced methaemoglobinaemia',
      'Active upper gastrointestinal bleeding is a completely safe routine indication for TOE',
      'If firm resistance is met advancing a TOE probe in the hypopharynx, push harder with maximal anteflexion to pass the cricopharyngeus',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: 100% oxygen alone does NOT reduce oxidised ferric (`Fe3+`) methaemoglobin back to oxygen-carrying ferrous (`Fe2+`) haemoglobin -> **IV Methylene Blue (1–2 mg/kg)** is essential! And oesophageal perforation/stricture are **ABSOLUTE contraindications**!',
      'Correct: **Benzocaine methaemoglobinaemia** (SpO2 ~85% + high PaO2 + chocolate blood) -> **IV Methylene Blue 1–2 mg/kg** (screen G6PD -> IV vitamin C if G6PD-deficient)! **Absolute TOE contraindications**: **stricture, tumour, perforation, active upper GI bleed, recent oesophagectomy**!',
      'Incorrect: Flumazenil reverses **benzodiazepines (midazolam)** — NOT methaemoglobinaemia!',
      'Incorrect: **Active upper GI bleeding** is an **ABSOLUTE contraindication** to TOE!',
      'Incorrect: **NEVER force a TOE probe against resistance** — forcing causes **lethal oesophageal perforation** (mortality 10–25%!); unlock both flexion wheels, keep tip neutral, and abort if resistance persists!',
    ],
    correctAnswerExplanation:
      '**TOE Procedural Safety & Complication Mastery (ASE TOE Guidelines)**:\n1. **Absolute Contraindications**: **Oesophageal stricture, tumour, perforation/laceration, diverticulum (Zenker), active upper GI bleed, perforated viscus, recent oesophageal/gastric surgery**.\n2. **Relative Contraindications** (individualise risk/benefit; consider GI clearance/EGD first): History of radiation to neck/mediastinum, **non-bleeding oesophageal varices** (cirrhosis — ensure banded/low-risk and avoid aggressive deep transgastric flexion!), severe coagulopathy/thrombocytopenia, symptomatic hiatal hernia, severe cervical spine disease.\n3. **Top 2 Catastrophic Complications to Recognise Instantly**:\n   - **Benzocaine-Induced Methaemoglobinaemia**: Refractory **SpO2 ~85%** + **high PaO2** ("saturation gap") + **chocolate-brown blood** -> **IV Methylene Blue 1–2 mg/kg** (avoid in G6PD deficiency -> IV vitamin C; prevent by using **lidocaine** instead of benzocaine!).\n   - **Oesophageal Perforation (~0.01–0.05%)**: Post-TOE chest/neck pain, subcutaneous emphysema, fever, pneumomediastinum -> **emergent CT oesophagogram + surgical/GI consult** (prevent by NEVER forcing against resistance and always **UNLOCKING flexion wheels** before advancing/withdrawing)!',
    pathophysiology:
      'Benzocaine oxidises haemoglobin heme iron from ferrous (Fe2+) to ferric (Fe3+), rendering it incapable of binding oxygen and shifting the remaining oxyhaemoglobin curve leftward; methylene blue accelerates NADPH-dependent enzymatic reduction back to Fe2+.',
    diagnosticReasoningPathway:
      'Pre-TOE safety screen (dysphagia? strictures? GI bleed? varices? surgery?) -> prefer lidocaine over benzocaine -> unlock wheels & never force probe -> if refractory SpO2 85% with high PaO2 -> immediate co-oximetry & IV methylene blue!',
    clinicalManagementImplications:
      'Eliminates preventable TOE mortality from oesophageal perforation and rapidly reverses fatal methaemoglobinaemia.',
    examinationPearl:
      '**TOE Safety Pearl**: **Benzocaine -> Methaemoglobinaemia** (`SpO2 ~85%` + high PaO2 + chocolate blood) -> **IV Methylene Blue 1–2 mg/kg** (check G6PD)! **Absolute TOE NOs**: **Stricture, Tumour, Perforation, Active Upper GI Bleed, Recent Oesophagectomy**! NEVER force probe!',
    commonExaminationTrap:
      'Intubating a patient for "hypoxia" with SpO2 85% after benzocaine TOE spray without checking ABG/co-oximetry — missing reversible methaemoglobinaemia!',
    guidelineComparisonNotes:
      'ASE Comprehensive TOE Safety Guidelines list identical absolute/relative contraindications and recommend lidocaine over benzocaine pharyngeal anaesthesia.',
    limitationsOfSingleViewOrData:
      'Remember that standard pulse oximetry reads ~85% at high MetHb levels regardless of true arterial saturation — co-oximetry is mandatory for confirmation.',
    guidelineIds: ['ase-2017-native-regurgitation'],
  }),

  buildEchoExpansionQuestion({
    num: 133,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'Mitral Transcatheter Edge-to-Edge Repair (M-TEER / MitraClip / PASCAL) — Anatomical Suitability (COAPT / EVEREST), Transseptal Height & Post-Clip Gradient Limit',
    category: 'Valvular heart disease',
    subcategory: 'M-TEER structural TOE guidance',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '74-year-old male with HFrEF (LVEF 30%), severe ventricular secondary MR despite maximal 4-pillar GDMT + CRT, undergoing pre-M-TEER TOE screening',
    medicalHistory: 'NYHA III despite maximally tolerated ARNI, beta-blocker, MRA, SGLT2i, and CRT; evaluated for M-TEER.',
    clinicalExamination: 'BP 112/70 mmHg, HR 68 bpm, apical pansystolic murmur, mild oedema.',
    investigations: [{ parameter: 'Pre- & Intra-Procedural M-TEER TOE', siValue: 'Central A2/P2 secondary MR jet (EROA 0.38 cm², LVEDD 63 mm, sPAP 52 mmHg); Mitral valve area (3D planimetry) = 4.6 cm² (>=4.0 cm²); Posterior leaflet length = 11 mm (>=10 mm); Zero calcification in A2/P2 grasping zone; Transseptal puncture targeted SUPERIOR & POSTERIOR in fossa ovalis (height above mitral annular plane = 4.2 cm); Post-clip deploy: MR reduced from 4+ -> 1+, residual mean transmitral gradient = 3.2 mmHg (<5 mmHg!)' }],
    clinicalVignette:
      'A 74-year-old man with severe secondary MR refractory to full GDMT + CRT undergoes **M-TEER** guided by 3D TOE. His baseline **3D MVA is 4.6 cm²**, posterior leaflet length is **11 mm**, transseptal puncture height is **4.2 cm** (superior-posterior fossa ovalis), and post-clip residual mean gradient is **3.2 mmHg**. What are the **optimal anatomical suitability thresholds for M-TEER**, what **transseptal puncture height** is targeted for **primary vs secondary MR**, and what **post-clip residual mean transmitral gradient** defines **unacceptable iatrogenic mitral stenosis**?',
    options: [
      'Baseline MVA of 2.2 cm² and heavy leaflet grasping-zone calcification are ideal for M-TEER',
      'Transseptal puncture should be performed anteriorly and inferiorly right next to the aortic root',
      '**OPTIMAL M-TEER ANATOMY: Baseline 3D MVA >=4.0 cm² (minimum >=3.0–3.5 cm² to avoid post-clip stenosis!), central A2/P2 pathology, posterior leaflet length >=10 mm (minimum >=7 mm for grasping!), NO calcification in the grasping zone, and (for primary flail) flail gap <10 mm / flail width <15 mm!** **TRANSSEPTAL PUNCTURE**: Always **POSTERIOR & SUPERIOR** in the fossa ovalis (**height ~4.0–4.5 cm above the mitral annular plane for primary/prolapse MR**, slightly **lower ~3.5–4.0 cm for tethered secondary MR** because the coaptation line sits apically below the annulus!). **POST-CLIP SAFETY LIMIT**: Before releasing the clip, confirm **residual mean transmitral gradient `<5 mmHg`** (and check pulmonary vein flow — **reversal -> restored systolic S-wave dominance!**)!',
      'A residual post-clip mean transmitral gradient of 9 mmHg is acceptable and benign',
      'In secondary MR, M-TEER should be performed BEFORE initiating HFrEF guideline-directed medical therapy',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Baseline MVA **<3.0–3.5 cm²** (or heavy calcification in the grasping zone) risks severe **iatrogenic mitral stenosis** or failed leaflet grasping -> unfavourable/contraindicated for M-TEER!',
      'Incorrect: Anterior-inferior transseptal puncture risks **aortic root puncture** and puts the clip catheter far too low ("hugging the annulus") without room to manoeuvre! Always puncture **POSTERIOR & SUPERIOR**!',
      'Correct: **Optimal M-TEER**: **MVA >=4.0 cm²**, **posterior leaflet >=10 mm**, **clean grasping zone**, **posterior-superior transseptal puncture (`~4.0–4.5 cm` primary / `~3.5–4.0 cm` secondary)**, and **residual mean transmitral gradient `<5 mmHg`** (with improved pulmonary vein S-wave)!',
      'Incorrect: A residual post-clip **mean transmitral gradient >=5 mmHg** (especially >=6–8 mmHg) indicates **iatrogenic mitral stenosis** and independently predicts worse survival — reposition or remove clip BEFORE final release!',
      'Incorrect: **Class I prerequisite (COAPT / ESC 2025 VHD)** for M-TEER in ventricular secondary MR is **FIRST optimising full HFrEF GDMT (ARNI/ACEi, BB, MRA, SGLT2i) + CRT (if indicated)** before evaluating persistent severe MR!',
    ],
    correctAnswerExplanation:
      '**M-TEER Structural TOE Guidance (COAPT / RESHAPE-HF2 / ESC-EACTS 2025 VHD)**:\n1. **Anatomical Green Lights**: **Central A2/P2 jet**, **baseline MVA >=4.0 cm²**, **posterior leaflet length >=10 mm** (`>=7 mm` minimum), **no calcium in grasping zone**, no severe mitral cleft, primary flail gap `<10 mm` & width `<15 mm`. (**COAPT-like secondary MR criteria**: LVEF 20–50%, LVESD <=70 mm, severe MR disproportionate to LV size, sPAP <=70 mmHg, persistent symptoms despite maximal GDMT + CRT!)\n2. **3-View TOE Transseptal Puncture**:\n   - **ME Bicaval (~90–110°)**: Superior vs Inferior positioning (aim **SUPERIOR**).\n   - **ME AV SAX (~45°)**: Anterior vs Posterior positioning (aim **POSTERIOR** — away from aorta!).\n   - **ME 4-Chamber (0°)**: Measure **vertical height above mitral annular plane** (**`4.0–4.5 cm` for primary MR**; **`3.5–4.0 cm` for deeply tethered secondary MR**!).\n3. **Pre-Release Haemodynamic Check**: MR reduced to `<=1–2+`, **mean transmitral gradient `<5 mmHg`** (at normal HR/BP — remember general anaesthesia lowers BP and can mask residual MR, so restore normal SBP before final check!), and **pulmonary vein PW Doppler** switching from systolic reversal -> **antegrade S-wave dominance**!',
    pathophysiology:
      'Edge-to-edge leaflet approximation creates a double-orifice mitral valve (Alfieri principle) that restores leaflet coaptation and abolishes systolic regurgitant volume while modestly reducing total diastolic orifice area.',
    diagnosticReasoningPathway:
      'Pre-screen MVA (>=4.0 cm²), posterior leaflet length (>=10 mm), grasping zone calcium, & COAPT criteria -> guide posterior-superior transseptal puncture -> align clip perpendicular to coaptation line on 3D TOE -> confirm MR reduction, mean gradient <5 mmHg, & PV S-wave recovery BEFORE release!',
    clinicalManagementImplications:
      'Precision 3D TOE guidance prevents iatrogenic mitral stenosis, single-leaflet device attachment (SLDA), and aortic/cardiac perforation.',
    examinationPearl:
      '**M-TEER TOE Numbers**: Baseline **MVA >=4.0 cm²**, **Posterior leaflet >=10 mm**, **Transseptal = POSTERIOR-SUPERIOR (`4.0–4.5 cm` primary / `3.5–4.0 cm` secondary)**, **Post-clip Mean Gradient `<5 mmHg`** + **PV S-wave restoration**!',
    commonExaminationTrap:
      'Releasing a second mitral clip when the residual transmitral mean gradient jumps to 7 mmHg under low-heart-rate general anaesthesia — once awake and tachycardic, the patient develops severe symptomatic mitral stenosis!',
    guidelineComparisonNotes:
      'ESC/EACTS 2025 VHD Guidelines (incorporating COAPT and RESHAPE-HF2) endorse M-TEER for symptomatic severe secondary MR meeting anatomical/clinical criteria after optimised GDMT + CRT.',
    limitationsOfSingleViewOrData:
      'General anaesthesia vasodilates and reduces LV afterload, often making secondary MR look deceptively mild intraoperatively — administer phenylephrine to restore awake systolic BP when grading residual MR!',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd'],
    trialReferenceIds: ['coapt-2018'],
  }),

  buildEchoExpansionQuestion({
    num: 134,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'Tricuspid Transcatheter Edge-to-Edge Repair (T-TEER / TriClip / PASCAL) — Transgastric En-Face View, Coaptation Gap Limit & Pacemaker Lead Interaction',
    category: 'Valvular heart disease',
    subcategory: 'T-TEER structural TOE guidance',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '79-year-old female with refractory right heart failure and massive (4+) atrial functional TR undergoing TOE screening for T-TEER',
    medicalHistory: 'Permanent AF, severe peripheral oedema despite high-dose loop diuretics; normal PVR on RHC; referred for T-TEER vs TTVR.',
    clinicalExamination: 'BP 116/72 mmHg, HR 74 bpm (AF), giant c-v waves, ascites.',
    investigations: [{ parameter: 'T-TEER TOE Anatomical Screening', siValue: 'Deep oesophageal & mid-oesophageal RV inflow-outflow (60° X-plane) + TRANSGASTRIC SHORT-AXIS EN-FACE TV VIEW (30–50°): Trileaflet TV (Hahn Type I) with anteroseptal coaptation gap = 6.2 mm (<=7–8.5 mm favourable!), no transvalvular pacemaker lead impinging the septal leaflet, adequate acoustic windows, and mean transtricuspid gradient post-clip = 1.8 mmHg (<3 mmHg)' }],
    clinicalVignette:
      'A 79-year-old woman with massive (4+) TR undergoes TOE screening for **T-TEER** (**TriClip / PASCAL**). Which **TWO TOE views** are the indispensable workhorses for **T-TEER guidance** (specifically showing all tricuspid leaflets simultaneously en-face and verifying leaflet grasping), what **coaptation gap cut-off** predicts favourable T-TEER success vs favouring **TTVR (valve replacement)**, and what **residual post-clip transtricuspid mean gradient** should NOT be exceeded?',
    options: [
      'Mid-oesophageal bicaval view alone is sufficient to visualise all three tricuspid leaflets en-face',
      'A coaptation gap of 14 mm with a pacemaker lead tightly pinning the septal leaflet is ideal for T-TEER',
      '**THE TWO ESSENTIAL T-TEER TOE WORKHORSE VIEWS ARE: (1) MID-OESOPHAGEAL RV INFLOW-OUTFLOW VIEW (~50–70°) WITH SIMULTANEOUS BIPLANE (X-PLANE) IMAGING (the "grasping view" separating Anterior–Septal and Posterior–Septal leaflets!), AND (2) TRANSGASTRIC SHORT-AXIS EN-FACE VIEW (~25–50° — the ONLY 2D view showing ALL tricuspid leaflets, commissures, jet location, and perpendicular clip orientation simultaneously!)** **Favourable T-TEER anatomy**: **Coaptation gap <=7–8.5 mm** (huge gaps **>10 mm**, dense leaflet tethering, or **CIED leads tightly pinning/impinging the septal leaflet** lower T-TEER success and favour **TTVR** or surgical repair!), **anteroseptal/central jet**, and **clear TOE acoustic windows**! **Post-clip haemodynamic limit**: Keep residual **mean transtricuspid gradient `<3 mmHg`**!',
      'Post-clip mean transtricuspid gradient up to 8 mmHg is completely acceptable after T-TEER',
      'Right heart catheterisation is unnecessary before transcatheter tricuspid intervention because severe TR peak velocity accurately measures PASP',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: The ME bicaval view shows SVC/IVC/IAS — NOT the tricuspid leaflets en-face!',
      'Incorrect: A **14-mm coaptation gap** and a **CIED lead pinning the septal leaflet** are classic **UNFAVOURABLE T-TEER** features (high failure / SLDA rate -> evaluate **TTVR [EVOQUE]** or lead management instead)!',
      'Correct: **T-TEER Workhorse Views** = **ME RV Inflow-Outflow (~60° X-plane)** + **Transgastric SAX En-Face (~30–50°)**! **Favourable gap <=7–8.5 mm**, no impinging CIED lead, and keep **residual mean transtricuspid gradient `<3 mmHg`**!',
      'Incorrect: Because right-sided filling pressures are low, a mean transtricuspid gradient **>=5 mmHg** already equals **significant tricuspid stenosis** -> keep post-T-TEER gradient **`<3 mmHg`**!',
      'Incorrect: In massive/torrential TR, triangular CW Doppler **markedly UNDERESTIMATES true PASP** -> **Right Heart Catheterisation** is mandatory pre-procedure to exclude severe pre-capillary PH (`sPAP >70 mmHg` / high PVR)!',
    ],
    correctAnswerExplanation:
      '**T-TEER (TriClip / PASCAL — TRILUMINATE Pivotal / ESC-EACTS 2025 VHD)** relies heavily on specialised **3D & Transgastric TOE** (because the tricuspid valve sits anteriorly, far from the oesophagus!):\n1. **Core Imaging Views**:\n   - **ME / Deep-Oesophageal RV Inflow-Outflow (`~50–70°`) + X-Plane**: Primary **leaflet-grasping view** (shows anterior/posterior leaflet on left/right and **septal leaflet** centrally!).\n   - **Transgastric Short-Axis En-Face (`~25–50°`)**: Displays **all 3+ leaflets** (remember Hahn classification: ~45% of humans actually have **4 leaflets [2 posterior scallops]**!), commissures, coaptation gap, and exact clip clock orientation!\n   - *(If TOE windows are shadowed by prior prosthetic valves/hiatal hernia -> **3D Intracardiac Echocardiography [4D ICE]** rescues procedural imaging!)*\n2. **T-TEER vs TTVR Selection**:\n   - **Favours T-TEER**: Coaptation gap **`<=7–8.5 mm`**, central/anteroseptal jet, good TOE windows, no impinging CIED lead, preserved RV function.\n   - **Favours TTVR (e.g. EVOQUE — TRISCEND II)**: Huge gap **`>8.5–10 mm`**, severe leaflet tethering/shortening, or complex multi-scallop anatomy (note: check for pre-existing CIED leads & RV failure risk!).\n3. **Post-Clip Target**: Reduce TR by >=2 grades to **`<=Moderate (2+)`** while keeping **mean transtricuspid gradient `<3 mmHg`**!',
    pathophysiology:
      'Clipping the anterior and septal (or posterior and septal) leaflets together restores central coaptation, reduces regurgitant volume, and promotes right-heart reverse remodelling and improved quality of life.',
    diagnosticReasoningPathway:
      'Perform RHC (exclude severe pre-capillary PH) -> TOE RV inflow-outflow + Transgastric SAX en-face -> measure coaptation gap (<=7–8.5 mm?), leaflet morphology, and CIED lead interaction -> guide clip grasping perpendicular to anteroseptal line -> verify mean gradient <3 mmHg!',
    clinicalManagementImplications:
      'Accurate anatomical triage between T-TEER and TTVR prevents failed grasping, single-leaflet device attachment, and iatrogenic tricuspid stenosis.',
    examinationPearl:
      '**T-TEER TOE Mastery**: Workhorse views = **ME RV Inflow-Outflow (~60° X-plane)** + **Transgastric SAX En-Face (~30–50°)**! **Favourable gap <=7–8.5 mm**; **Post-clip Mean Gradient `<3 mmHg`**! Always do **RHC** pre-procedure!',
    commonExaminationTrap:
      'Skipping the transgastric en-face short-axis view during T-TEER screening and missing a 4-leaflet (Type IIIB) tricuspid valve or a pacemaker lead firmly tethered to the septal leaflet.',
    guidelineComparisonNotes:
      'ESC/EACTS 2025 VHD Guidelines (integrating TRILUMINATE Pivotal and TRISCEND II) endorse Heart Team T-TEER/TTVR selection guided by multiparametric TOE and RHC.',
    limitationsOfSingleViewOrData:
      'Anterior acoustic shadowing from calcified mitral/aortic prostheses frequently degrades mid-oesophageal TV imaging — 4D ICE is an established procedural adjunct.',
    guidelineIds: ['esc-eacts-2025-vhd', 'ase-2025-right-heart-ph'],
    trialReferenceIds: ['triluminate-pivotal-2023'],
  }),

  buildEchoExpansionQuestion({
    num: 135,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'Left Atrial Appendage Occlusion (LAAO — Watchman FLX / Amulet) — Multiplane Sizing, Inferior-Posterior Transseptal Puncture & PASS Release Criteria',
    category: 'Arrhythmias and electrophysiology',
    subcategory: 'LAAO structural TOE guidance',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '77-year-old male with non-valvular AF (CHA2DS2-VA 4) and recurrent life-threatening cerebral amyloid angiopathy intracranial haemorrhage undergoing LAAO',
    medicalHistory: 'Absolute contraindication to long-term OAC due to lobar ICH; referred for percutaneous Watchman FLX LAAO.',
    clinicalExamination: 'BP 132/76 mmHg, HR 72 bpm (AF), neurologically recovered.',
    investigations: [{ parameter: 'LAAO Multiplane TOE (0°, 45°, 90°, 135°)', siValue: 'Patient hydrated to LAP >=12 mmHg before sizing! Maximal LAA ostial landing-zone diameter (LCx coronary artery to Coumadin ridge) = 23 mm (largest at 135°!), LAA depth = 28 mm; Transseptal puncture performed INFERIOR & POSTERIOR; Post-deployment: Proper position at ostium, stable tug test, 18% compression (target 10–30%), ZERO peri-device leak!' }],
    clinicalVignette:
      'A 77-year-old man with lobar ICH undergoes percutaneous **Watchman FLX LAAO** guided by TOE. Before sizing, the operator gives IV fluids to ensure **LA pressure >=12 mmHg**, performs an **INFERIOR-POSTERIOR transseptal puncture**, sizes across **0°, 45°, 90°, and 135°**, and verifies the **PASS criteria** before release. Why MUST **LA pressure be >=12 mmHg during sizing**, why is the **transseptal puncture INFERIOR-POSTERIOR** (contrast with M-TEER!), and what does the **PASS** acronym check before releasing the device?',
    options: [
      'Deplete LA pressure below 5 mmHg before sizing so the smallest possible device can be implanted',
      'LAAO requires a SUPERIOR-ANTERIOR transseptal puncture identical to M-TEER',
      '**1) VOLUME-LOAD TO LAP >=12 mmHg BEFORE SIZING**: Fasting/dehydrated patients have an **underfilled, collapsed LAA** — sizing a dehydrated LAA **UNDERSIZES the device**, causing catastrophic **DEVICE EMBOLISATION or PERI-DEVICE LEAK** once normal hydration resumes! **2) INFERIOR & POSTERIOR TRANSSEPTAL PUNCTURE**: Unlike M-TEER (SUPERIOR-posterior to gain height above the mitral valve!), the LAA points anteriorly/superiorly so an **INFERIOR-POSTERIOR puncture aligns the delivery sheath coaxially straight into the LAA axis!** **3) PASS RELEASE CRITERIA (Watchman)**: **P = Position** (device sits flush at ostium — minimal shoulder protrusion), **A = Anchor** (gentle tug test confirms stability without dislodgement), **S = Size** (appropriate **compression 10–30%** [FLX] / 8–20% [legacy]), **S = Seal** (complete occlusion with **ZERO or minimal peri-device leak** on colour Doppler at low Nyquist `~35–40 cm/s` across 0°/45°/90°/135°)!',
      'Always use a high colour Doppler Nyquist limit (>80 cm/s) to screen for peri-device leaks',
      'Peri-device leaks and device-related thrombus (DRT) never occur after LAAO, so 45-day follow-up TOE/CT is unnecessary',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Sizing a collapsed, dehydrated LAA (`LAP <10–12 mmHg`) dangerously **UNDERSIZES** the occluder, causing **device embolisation or peri-device leak**!',
      'Incorrect: **M-TEER = SUPERIOR-posterior**; **LAAO = INFERIOR-posterior** (coaxial alignment into the anteriorly directed LAA!)!',
      'Correct: **LAP >=12 mmHg** (prevent undersizing!), **INFERIOR-POSTERIOR transseptal** (coaxial to LAA!), **size at 0°/45°/90°/135°** (LCx to ridge — 135° is most often the largest!), and confirm **PASS (Position, Anchor, Size/compression, Seal at low Nyquist)** before release!',
      'Incorrect: Peri-device leaks are low-velocity flows — you MUST **LOWER the colour Doppler Nyquist limit (`~30–40 cm/s`)** to detect them (a high 80 cm/s Nyquist hides significant leaks)!',
      'Incorrect: **45-day (or 6–12 week) follow-up TOE or cardiac CT** is mandatory to screen for **Device-Related Thrombus (DRT)** and **peri-device leaks** before stepping down post-implant antithrombotic therapy!',
    ],
    correctAnswerExplanation:
      '**Percutaneous LAAO Structural TOE Protocol (ESC 2024 AF / SCAI-HRS LAAO Consensus)**:\n1. **Exclude LAA Thrombus First** (0°/45°/90°/135°!).\n2. **Hydrate to Mean LAP >=12 mmHg** before measuring landing zone (prevent dehydration undersizing -> embolisation!).\n3. **Landing-Zone Sizing (0°, 45°, 90°, 135°)**: Measure from the **left circumflex artery (LCx)** to ~1–2 cm below the Coumadin ridge; pick the **LARGEST diameter** (most commonly at **135°**!) and verify **adequate depth**.\n4. **Transseptal Puncture Contrast**: **LAAO = INFERIOR & POSTERIOR** (coaxial into anterior LAA) vs **M-TEER = SUPERIOR & POSTERIOR** (height over mitral valve)!\n5. **Pre-Release PASS Checklist**: **P**osition (at ostium), **A**nchor (tug test), **S**ize (**10–30% compression** on Watchman FLX), **S**eal (colour Doppler at **LOW Nyquist 30–40 cm/s** across all 4 angles -> **zero/minimal leak**!).\n6. **Surveillance**: Repeat **TOE or Cardiac CT at 45 days** to exclude **Device-Related Thrombus (DRT)** & **peri-device leak (>3–5 mm)** — AND always check pericardium before leaving the lab (tamponade = #1 acute procedural complication)!',
    pathophysiology:
      'Deploying a self-expanding nitinol occluder across the LAA ostium mechanically seals the primary site (>90%) of non-valvular AF thromboembolism while endothelising over 45–90 days.',
    diagnosticReasoningPathway:
      'Exclude LAA clot -> confirm LAP >=12 mmHg -> measure 0°/45°/90°/135° (pick max diameter!) -> guide inferior-posterior transseptal -> verify PASS (Position, Anchor, Size/compression, Seal at low Nyquist) -> check pericardium -> schedule 45-day TOE/CT.',
    clinicalManagementImplications:
      'Prevents acute device embolisation, cardiac perforation, missed peri-device leaks, and delayed device-related thrombus.',
    examinationPearl:
      '**LAAO TOE Essentials**: **Hydrate to LAP >=12 mmHg**, **INFERIOR-POSTERIOR transseptal** (vs M-TEER SUPERIOR-posterior!), **PASS criteria** (**Position, Anchor, Size [10–30%], Seal [low Nyquist 35 cm/s]**), and **45-day TOE/CT** for DRT/leak!',
    commonExaminationTrap:
      'Sizing the LAA in a fasting NPO patient with mean LA pressure of 4 mmHg and implanting an undersized device that embolises into the LVOT after oral hydration resumes.',
    guidelineComparisonNotes:
      'ESC 2024 AF Guidelines assign Class IIb to LAAO in patients with AF and contraindications to long-term OAC, stressing standardized imaging sizing and follow-up surveillance.',
    limitationsOfSingleViewOrData:
      'Pre-procedural **gated Cardiac CT** is increasingly used alongside TOE because 3D multiplanar CT measures true maximal elliptical ostial area/perimeter and predicts optimal fluoroscopic gantry angles effortlessly.',
    guidelineIds: ['esc-2024-af', 'eacvi-scct-2020-structural-ct'],
  }),

  buildEchoExpansionQuestion({
    num: 136,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'Transcatheter Secundum ASD Closure — TOE Rim Requirements (>=5 mm Rule & Why Deficient Aortic/Retro-Aortic Rim Is Often Permissible)',
    category: 'Congenital heart disease',
    subcategory: 'ASD device closure rim assessment on TOE',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '35-year-old female with a 20-mm ostium secundum ASD (Qp:Qs 2.2:1, dilated RV) undergoing pre-procedural 3D TOE rim evaluation',
    medicalHistory: 'Symptomatic secundum ASD evaluated for transcatheter septal occluder vs surgical closure.',
    clinicalExamination: 'BP 118/72 mmHg, HR 72 bpm, fixed split S2.',
    investigations: [{ parameter: 'Multiplane & 3D TOE ASD Rim Audit', siValue: 'Defect maximal diameter = 20 mm; Superior (SVC) rim = 9 mm; Inferior (IVC) rim = 11 mm; Posterior rim = 10 mm; Mitral/AV valve rim = 8 mm; Aortic (retro-aortic / anterior-superior) rim = 3 mm (deficient <5 mm!)' }],
    clinicalVignette:
      'On pre-closure TOE of a 20-mm ostium secundum ASD, **ALL rims exceed 8 mm EXCEPT the retro-aortic (anterior-superior) rim, which measures 3 mm**. What is the **standard minimum rim threshold** for safe transcatheter ASD closure, which **ONE rim is frequently <5 mm yet still allows device closure (and what rare late complication must be monitored!)**, and which **deficient rim is an ABSOLUTE CONTRAINDICATION to percutaneous closure** (requiring surgery)?',
    options: [
      'A deficient 3-mm retro-aortic rim is an absolute contraindication to transcatheter closure, whereas an absent IVC rim is completely safe for device closure',
      '**STANDARD MINIMUM RIM REQUIREMENT = >=5 mm ALL AROUND THE SECUNDUM ASD (SVC, IVC, posterior, AV-valve/mitral, and retro-aortic)!** **THE CLASSIC EXCEPTION: AN ISOLATED DEFICIENT (<5 mm) RETRO-AORTIC (ANTERIOR-SUPERIOR) RIM IS PRESENT IN ~30–40% OF SECUNDUM ASDs AND STILL PERMITS PERCUTANEOUS CLOSURE (by "straddling" / splaying the left and right occluder discs around the aortic root!) — provided all other rims are strong, the device is NOT oversized, and the patient is counselled/monitored for the rare (~0.1–0.3%) catastrophic risk of LATE AORTIC ROOT EROSION / TAMPONADE!** Conversely, a **DEFICIENT (<5 mm) INFERIOR VENA CAVA (IVC / POSTEROINFERIOR) RIM** (or deficient mitral/AV rim or huge defect >38–40 mm) carries a **very high risk of DEVICE EMBOLISATION** and generally mandates **SURGICAL CLOSURE**!',
      'Oversizing the septal occluder by 8–10 mm prevents aortic root erosion when the aortic rim is absent',
      'Device erosion into the aortic root only ever happens during the first 10 minutes in the cath lab',
      'Transcatheter ASD closure requires zero post-procedure antiplatelet therapy',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Exact reversal! **Deficient RETRO-AORTIC rim** is often permissible (with careful non-oversizing & erosion vigilance!), whereas **deficient IVC (posteroinferior) rim** causes **device embolisation** and requires **surgery**!',
      'Correct: **Minimum rim >=5 mm**; **isolated deficient retro-aortic rim (<5 mm)** is the **ONE permissible exception** (discs straddle the aorta — avoid oversizing & watch for **late aortic erosion/tamponade**!), whereas **deficient IVC rim (<5 mm)** mandates **surgical closure**!',
      'Incorrect: **OVERSIZING** the occluder against a deficient retro-aortic rim is the **#1 modifiable driver of AORTIC ROOT EROSION** — NEVER oversize!',
      'Incorrect: **Aortic root erosion** can present **days, months, or even YEARS** after device implantation with sudden chest pain/tamponade -> educate every patient on red-flag symptoms and perform serial TTE surveillance!',
      'Incorrect: **Antiplatelet therapy (aspirin, often short DAPT) for at least 6 months** is mandatory while the metal mesh endothelises (plus IE prophylaxis for 6 months post-implant)!',
    ],
    correctAnswerExplanation:
      '**Secundum ASD Transcatheter Closure TOE Rim Rules (ASE Structural / ESC 2020 ACHD)**:\n- **6 Systematic Rims Assessed on TOE (`0°, 45°, 90–110°` + 3D)**:\n  1. **Retro-aortic (anterior-superior)** (`ME AV SAX 45°`): **<5 mm is the ONE permissible exception** if all other rims are sturdy! Straddle discs gently around the aortic root, **NEVER oversize**, and monitor for **aortic erosion / new pericardial effusion**.\n  2. **IVC (posteroinferior)** (`ME Bicaval 110°`): **MUST BE >=5 mm** — deficient IVC rim = **highest risk of device embolisation** -> **refer for surgery!**\n  3. **SVC (superior)** (`ME Bicaval 110°`): `>=5 mm` (ensure unobstructed SVC/RUPV drainage!).\n  4. **Mitral / AV Valve (anteroinferior)** (`ME 4C 0°`): `>=5 mm` (avoid impeding anterior mitral leaflet or causing AV block!).\n  5. **Posterior** (`ME AV SAX 45°` / `4C`): `>=5 mm`.\n- **Maximal Defect Size**: Typically `<=38 mm` stretched diameter (must exclude **sinus venosus ASD / PAPVR** before deploying a device!).',
    pathophysiology:
      'Self-centring nitinol double-disc occluders clamp circumferential septal tissue; adequate posteroinferior (IVC) tissue anchors against dislodgement while avoiding oversized metallic pressure against the thin non-coronary aortic sinus prevents late tissue erosion.',
    diagnosticReasoningPathway:
      'Measure maximal ASD diameter + all 6 rims across 0°, 45°, 110° & 3D TOE -> verify IVC rim >=5 mm & exclude PAPVR -> if isolated retro-aortic rim <5 mm, avoid oversizing, straddle aorta cleanly -> confirm unobstructed pulmonary veins/CS/MV/SVC + tug test -> 6 months aspirin + TTE surveillance.',
    clinicalManagementImplications:
      'Proper TOE rim selection keeps percutaneous ASD closure success >97% while preventing catastrophic device embolisation and late aortic root erosion.',
    examinationPearl:
      '**ASD Device Rims**: Target **`>=5 mm` all around**! **Isolated deficient RETRO-AORTIC rim (<5 mm)** = **PERMISSIBLE** (avoid oversizing — watch for **aortic erosion**!); **Deficient IVC rim (<5 mm)** = **SURGERY** (high embolisation risk)!',
    commonExaminationTrap:
      'Deploying a percutaneous ASD occluder across a defect with a floppy/absent IVC rim — causing acute embolisation of the device into the RV/pulmonary artery.',
    guidelineComparisonNotes:
      'ASE Congenital Structural TOE Guidelines and ESC 2020 ACHD Guidelines align on >=5 mm rim assessment, retro-aortic exception with non-oversizing, and surgical referral for deficient IVC rims.',
    limitationsOfSingleViewOrData:
      'Always inspect the **inferior-posterior IVC rim** carefully by advancing the probe deeper into the lower oesophagus at ~90–110° — standard mid-oesophageal bicaval views frequently foreshorten and miss IVC rim deficiency!',
    guidelineIds: ['esc-2020-achd', 'aha-acc-2018-achd'],
  }),

  buildEchoExpansionQuestion({
    num: 137,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'Stress Echocardiography Modality Selection (Exercise vs Dobutamine vs Vasodilator CFVR) & High-Risk Ischaemia Criteria (ASE 2020)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Stress echo modality selection and high-risk markers',
    difficulty: 'Advanced',
    questionType: 'Diagnostic imaging and workup',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '66-year-old male with exertional angina, severe knee osteoarthritis (unable to walk on treadmill/bike), baseline LBBB, and asthma',
    medicalHistory: 'Cannot perform physical exercise due to severe bilateral knee arthritis; resting ECG shows complete LBBB; moderate asthma; referred for stress echo.',
    clinicalExamination: 'BP 134/78 mmHg, HR 68 bpm, normal resting TTE (LVEF 60%, septal flash from LBBB).',
    investigations: [{ parameter: 'Dobutamine Stress Echo (DSE) Protocol', siValue: 'Stepwise dobutamine (5 -> 10 -> 20 -> 30 -> 40 mcg/kg/min + atropine to reach >=85% MPHR) with UEA contrast; At low-intermediate heart rate (112 bpm, 72% MPHR), NEW akinesia develops in 4 anterior/apical/septal segments with LV END-SYSTOLIC CAVITY DILATATION (Transient Ischaemic Dilation — LVEF drops 60% -> 46%!) and angina' }],
    clinicalVignette:
      'A 66-year-old man unable to exercise (severe knee arthritis) with baseline LBBB and asthma undergoes **dobutamine stress echocardiography (DSE)** with UEA contrast. At a low-intermediate HR (112 bpm), he develops **4 new akinetic segments (anterior/septal/apical)** and **LV end-systolic cavity dilatation (LVEF drops 60% -> 46%)**. Per **ASE 2020 Stress Echo & ESC 2024 CCS Guidelines**, which stress modality is preferred whenever patients CAN exercise, why was **dobutamine** chosen over **dipyridamole/adenosine** here, and what **FOUR findings define a HIGH-RISK ischaemic stress echocardiogram**?',
    options: [
      'Dobutamine stress echo is preferred over physical exercise even in healthy ambulatory patients who can easily walk on a treadmill',
      'Developing 4 new akinetic segments with LV cavity dilatation at low heart rate represents a low-risk stress echo suitable for reassurance alone',
      '**1) PHYSIOLOGICAL EXERCISE (treadmill or semi-supine bicycle) IS ALWAYS FIRST-LINE WHENEVER THE PATIENT CAN EXERCISE** (provides prognostic METs, symptoms, BP, and physiological HR/preload response!). **2) DOBUTAMINE** was chosen here because the patient cannot exercise AND has **asthma** (a **contraindication to adenosine/dipyridamole vasodilators**, which cause bronchospasm — note that in LBBB, vasodilator echo + LAD coronary flow velocity reserve [CFVR] is otherwise often helpful when no asthma exists, because high HR/dobutamine exaggerates septal LBBB dyssynchrony!). **3) HIGH-RISK STRESS ECHO CRITERIA (ASE 2020 / ESC 2024 CCS -> annual cardiac event rate >3% -> refer for INVASIVE CORONARY ANGIOGRAPHY!)**: **(a) >=3 newly ischaemic segments** (out of 16/17), **(b) Ischaemia occurring at LOW workload / low heart rate (<120 bpm or <70% MPHR)**, **(c) Multivessel territory involvement**, AND **(d) Peak-stress LV END-SYSTOLIC CAVITY DILATATION (TID) or FALL IN LVEF** (and/or delayed recovery)!',
      'Transient LV end-systolic cavity dilatation at peak stress is a normal benign athletic response',
      'Atropine should never be added during dobutamine stress echo when target heart rate is not reached',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: **Exercise stress echo** is ALWAYS preferred over pharmacological stress whenever the patient can perform adequate physical exercise!',
      'Incorrect: **>=3 new ischaemic segments** + **low ischaemic threshold (<120 bpm)** + **peak-stress LV cavity dilatation (LVEF drop)** are textbook **HIGH-RISK (left main / proximal LAD / multivessel CAD)** markers!',
      'Correct: **Exercise first-line** whenever feasible; **asthma contraindicates vasodilators** (use dobutamine!); **HIGH-RISK Stress Echo (>=3% annual event rate -> invasive angiography)** = **`>=3` ischaemic segments**, **low threshold (<120 bpm / <70% MPHR)**, **multivessel distribution**, and **peak LV cavity dilatation / LVEF drop**!',
      'Incorrect: Normal heart **SHRINKS** its end-systolic volume (hyperdynamic cavity obliteration!) at peak stress — **failure to shrink / peak-stress LV cavity dilatation** is a major high-risk marker of **left main or severe 3-vessel CAD**!',
      'Incorrect: Adding **IV atropine** (0.25–0.5 mg boluses up to 1–2 mg) is standard ASE protocol when dobutamine 30–40 mcg/kg/min fails to achieve **>=85% age-predicted MPHR** (provided no glaucoma/urinary retention/tachyarrhythmia contraindications)!',
    ],
    correctAnswerExplanation:
      '**ASE 2020 Stress Echocardiography Clinical Framework & ESC 2024 CCS High-Risk Triage**:\n- **Modality Hierarchy**:\n  1. **Exercise (Treadmill / Semi-Supine Bike)**: **#1 ALWAYS** if able to exercise (also mandatory for VHD/HCM/diastolic stress!).\n  2. **Dobutamine (+ Atropine)**: #1 pharmacological agent for ischaemia & **viability** (`biphasic response` = low-dose improvement + high-dose worsening!). Avoid in uncontrolled HTN, severe arrhythmias, or severe LVOTO.\n  3. **Vasodilator (Dipyridamole / Adenosine / Regadenoson) + LAD CFVR (`<2.0` abnormal!)**: Useful in **LBBB** or **microvascular angina (INOCA)** — **CONTRAINDICATED in active asthma / severe bronchospasm / high-grade AV block**!\n- **UEA Contrast Rule (ASE 2020)**: Mandatory whenever **>=2 contiguous LV segments** are poorly visualised at rest or stress!\n- **HIGH-RISK Stress Echo Markers (ESC 2024 CCS — `>=3%` annual event rate -> Invasive Coronary Angiography)**:\n  - **`>=3` newly dysfunctional segments** (out of 16)\n  - **Low ischaemic threshold** (ischaemia at low dose/stage or **HR <120 bpm / <70% MPHR**)\n  - **Multivessel territory ischaemia**\n  - **Peak-stress LV cavity dilatation (increased LVESV) or drop in LVEF** (left main / 3VD hallmark!)\n  - **LAD Coronary Flow Velocity Reserve (CFVR) <2.0** (ABCDE stress echo protocol!).',
    pathophysiology:
      'Severe proximal LAD/left main/multivessel stenosis exhausts coronary flow reserve at low myocardial oxygen demand, causing extensive transmural subendocardial ischaemia, failure of end-systolic cavity emptying (LV dilatation), and drop in LVEF.',
    diagnosticReasoningPathway:
      'Can patient exercise? Yes -> exercise echo; No -> check asthma/AV block/LBBB -> choose dobutamine vs vasodilator -> administer UEA if >=2 segments unclear -> stratify High-Risk (>=3 segments, low threshold, LV dilatation/LVEF drop) -> prompt coronary angiography!',
    clinicalManagementImplications:
      'High-risk stress echo identifies proximal LAD/left main/multivessel CAD requiring urgent invasive angiography and revascularisation assessment.',
    examinationPearl:
      '**High-Risk Stress Echo (ASE 2020 / ESC 2024 CCS)**: **`>=3` ischaemic segments**, **Low HR/workload (<120 bpm)**, **Multivessel territories**, & **Peak LV Cavity Dilatation / LVEF Drop**! **Always Exercise first**; **Asthma = NO Adenosine/Dipyridamole**; **>=2 unclear segments = UEA Contrast**!',
    commonExaminationTrap:
      'Terminating a submaximal dobutamine stress echo at 70% MPHR (because the patient took their morning beta-blocker!) and calling it a "reassuring negative study" — submaximal HR markedly reduces sensitivity for CAD!',
    guidelineComparisonNotes:
      'ASE 2020 Stress Echo Guidelines and ESC 2024 CCS Guidelines both define >=3/16 ischaemic segments as the exact high-risk threshold justifying invasive coronary angiography.',
    limitationsOfSingleViewOrData:
      'Remember to hold beta-blockers 24–48 h prior to diagnostic ischaemia DSE (unless specifically testing anti-anginal drug efficacy), and always acquire post-treadmill images within **<60–90 seconds** before wall-motion abnormalities rapidly recover!',
    guidelineIds: ['ase-2020-stress-echo', 'esc-2024-ccs'],
  }),

  buildEchoExpansionQuestion({
    num: 138,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'Dobutamine Stress Echo Viability Protocol — Biphasic Response vs Monophasic Improvement vs Fixed Scar & STICHES / REVIVED Context',
    category: 'Chronic coronary syndromes',
    subcategory: 'Myocardial viability on dobutamine stress echo',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '67-year-old male with ischaemic cardiomyopathy (LVEF 28%), severe multivessel CAD, and resting akinesia of 6 anterior/anteroseptal segments undergoing low-to-high-dose DSE',
    medicalHistory: 'Chronic ischaemic HFrEF (NYHA III); resting wall thickness of anterior wall = 8.5 mm (non-thinned); evaluating hibernating myocardium vs fixed transmural scar.',
    clinicalExamination: 'BP 112/68 mmHg, HR 66 bpm, mild bibasal crackles.',
    investigations: [{ parameter: 'Low-to-High Dose Dobutamine Viability Echo', siValue: 'Rest: 6 anterior/septal segments AKINETIC (wall thickness 8.5 mm); Low-dose dobutamine (5–10 mcg/kg/min): 5 of 6 segments IMPROVE briskly to normokinetic/mildly hypokinetic; High-dose dobutamine (30–40 mcg/kg/min): All 5 segments WORSEN BACK TO AKINETIC ("BIPHASIC RESPONSE")!' }],
    clinicalVignette:
      'During a **low-to-high-dose dobutamine stress echo** in a 67-year-old man with ischaemic HFrEF (LVEF 28%, resting anterior wall thickness 8.5 mm), 5 resting akinetic anterior/septal segments **improve briskly at low dose (5–10 mcg/kg/min)** and then **deteriorate back to akinetic at high dose (30–40 mcg/kg/min)** (**"biphasic response"**). What are the **4 viability response patterns on DSE**, which one has the **HIGHEST positive predictive value for functional LV recovery**, and what **resting end-diastolic wall thickness** already predicts **non-viable transmural scar**?',
    options: [
      'Sustained monophasic improvement at high dose predicts ischaemic hibernating myocardium better than a biphasic response',
      '**THE "BIPHASIC RESPONSE" (resting akinesia -> IMPROVES at low-dose 5–10 mcg/kg/min [proving viable contractile reserve!] -> WORSENS at high-dose 20–40 mcg/kg/min [proving flow-limiting ischaemia!]) IS THE GOLD-STANDARD HALLMARK OF VIABLE HIBERNATING MYOCARDIUM WITH THE HIGHEST PREDICTIVE ACCURACY (~75–85%) FOR FUNCTIONAL RECOVERY!** The **4 DSE viability patterns** are: **(1) Biphasic** = viable + ischaemic (hibernating!), **(2) Sustained monophasic improvement** = viable + non-ischaemic (remodelled/subendocardial scar without flow-limiting stenosis), **(3) Worsening without initial improvement** = severely ischaemic (often viable with critical stenosis), **(4) No change (akinetic throughout + thinned bright end-diastolic wall `<5.5–6.0 mm`)** = **NON-VIABLE TRANSMURAL SCAR!** *(Clinical trial context: Per **STICHES & REVIVED-BCIS2**, viability testing NEVER replaces clinical Heart Team synthesis — CABG improves long-term survival in ischaemic HFrEF regardless of viability dichotomies, whereas PCI in REVIVED-BCIS2 did NOT improve outcomes over optimal GDMT despite viability!)*',
      'Resting end-diastolic wall thickness of 4 mm with bright echogenic scar predicts 90% viability',
      'High-dose dobutamine alone (starting straight at 40 mcg/kg/min) is the correct viability protocol',
      'REVIVED-BCIS2 proved that viability-guided PCI dramatically lowers mortality compared with HFrEF GDMT alone',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: **Sustained monophasic improvement** means viable myocardium WITHOUT significant flow-limiting stenosis (so revascularisation adds little recovery!); **BIPHASIC response** proves **BOTH viability AND flow-limiting ischaemia (hibernating myocardium)**!',
      'Correct: **Biphasic response** (low-dose improvement + high-dose worsening) = **highest PPV for viable hibernating myocardium**! **End-diastolic wall thickness `<5.5–6.0 mm` + bright echodensity** = **non-viable transmural scar**! Remember **STICHES (CABG benefit)** vs **REVIVED-BCIS2 (neutral PCI despite viability)**!',
      'Incorrect: **Thinned (`<5.5–6.0 mm`), bright, akinetic end-diastolic myocardium** has >90% negative predictive value for functional recovery (**fixed transmural scar**)!',
      'Incorrect: Starting at high dose skips the low-dose contractile reserve window (**2.5–5–10 mcg/kg/min** in 3–5 min stages!) — destroying viability assessment!',
      'Incorrect: **REVIVED-BCIS2 (2022)** showed that in severe ischaemic LV dysfunction (LVEF <=35%) with proven viability, **PCI + GDMT did NOT reduce death or HF hospitalisation vs GDMT alone** (in contrast to **STICHES 10-year CABG survival benefit**)!',
    ],
    correctAnswerExplanation:
      '**Dobutamine Stress Echo (DSE) Viability Protocol (ASE 2020 Stress Echo / ESC 2024 CCS)**:\n- **Protocol**: Start **LOW-DOSE** (**2.5 -> 5 -> 10 mcg/kg/min**) to capture inotropic contractile reserve, then continue to **HIGH-DOSE (20 -> 30 -> 40 mcg/kg/min)** to provoke flow-limiting ischaemia.\n- **4 Response Patterns**:\n  1. **Biphasic** (improves low-dose, worsens high-dose): **#1 highest specificity & PPV** for **viable hibernating myocardium**!\n  2. **Sustained Monophasic Improvement**: Viable myocardium WITHOUT critical flow-limiting stenosis (e.g. non-ischaemic/post-stunned/subendocardial scar).\n  3. **Direct Worsening**: Critical stenosis exhausting flow reserve even at low dose.\n  4. **No Change + Thinned Bright Wall (`EDWT <5.5–6.0 mm`)**: **Non-viable transmural scar** (compare with **LGE-CMR >50% transmurality** = low likelihood of recovery!).\n- **Modern Evidence Context**: **STICHES** (10-year follow-up) demonstrated long-term survival benefit of **CABG + GDMT** in ischaemic HFrEF (LVEF <=35%), whereas **REVIVED-BCIS2** showed **PCI** added no mortality/HF benefit over modern GDMT even in viable myocardium — so Heart Team selection integrates anatomy, surgical risk, symptoms, and GDMT!',
    pathophysiology:
      'Hibernating myocardium downregulates baseline resting contraction to survive chronically reduced coronary blood flow; low-dose beta-1 stimulation transiently recruits intact contractile reserve before high-dose demand outstrips stenotic supply and triggers recurrent ischaemic akinesia.',
    diagnosticReasoningPathway:
      'Measure resting EDWT (<5.5–6 mm = scar!) -> run low-to-high-dose DSE -> classify biphasic vs monophasic vs fixed scar -> integrate with LGE-CMR transmurality and Heart Team revascularisation strategy (CABG vs GDMT!).',
    clinicalManagementImplications:
      'Prevents futile high-risk revascularisation of dead thinned scar while guiding Heart Team CABG vs GDMT decisions in ischaemic HFrEF.',
    examinationPearl:
      '**DSE Viability**: **BIPHASIC response** (improves at **5–10**, worsens at **30–40 mcg/kg/min**) = **#1 predictor of hibernating viable myocardium**! **Resting EDWT `<5.5–6 mm`** = **fixed scar**! Remember **STICHES (CABG+)** vs **REVIVED-BCIS2 (PCI neutral)**!',
    commonExaminationTrap:
      'Stopping a viability DSE at 10 mcg/kg/min (low-dose only) — missing the high-dose ischaemic worsening that separates true hibernating myocardium (biphasic) from non-ischaemic viable scar (monophasic)!',
    guidelineComparisonNotes:
      'ASE 2020 Stress Echo and ESC 2024 CCS Guidelines contextualise viability imaging (DSE / LGE-CMR / FDG-PET) within Heart Team surgical decision-making post-STICHES and REVIVED-BCIS2.',
    limitationsOfSingleViewOrData:
      'DSE has slightly higher specificity for functional recovery, whereas LGE-CMR (`<50%` transmurality) and FDG-PET have higher sensitivity for surviving myocytes.',
    guidelineIds: ['ase-2020-stress-echo', 'esc-2024-ccs', 'esc-2023-hf-update'],
    trialReferenceIds: ['stiches-2016', 'revived-bcis2-2022'],
  }),

  buildEchoExpansionQuestion({
    num: 139,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'Perioperative Rescue TOE in Unexplained Intraoperative Refractory Shock — Structured 5-Cause Differential & Transgastric Mid-Papillary SAX View',
    category: 'Heart failure',
    subcategory: 'Perioperative rescue TOE in shock',
    difficulty: 'Advanced',
    questionType: 'Emergency and acute management',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '73-year-old male undergoing major abdominal aortic surgery who suddenly suffers profound refractory hypotension (BP 62/38 mmHg) unresponsive to fluid boluses and phenylephrine',
    medicalHistory: 'Known CAD and hypertension; sudden intraoperative shock after aortic cross-clamp release; emergency rescue TOE probe inserted.',
    clinicalExamination: 'BP 62/38 mmHg, HR 122 bpm, SpO2 94%, rising peak airway pressures, rising CVP.',
    investigations: [{ parameter: 'Emergency Rescue TOE (TG Mid-Papillary SAX 0° & ME 4C)', siValue: 'In 15 seconds, the TRANSGASTRIC MID-PAPILLARY SHORT-AXIS VIEW (0°) reveals: (a) Small, vigorously obliterating LV ("kissing papillary muscles") vs (b) Dilated akinetic LV vs (c) Dilated D-shaped RV compressing a small underfilled LV! Here: Severely DILATED D-shaped RV with leftward septal shift + large serpentine MOBILE THROMBUS-IN-TRANSIT in the RA/RV + main PA!' }],
    clinicalVignette:
      'During major vascular surgery, a 73-year-old man collapses into refractory shock (62/38 mmHg). Emergency **rescue TOE** is inserted. Why is the **TRANSGASTRIC MID-PAPILLARY SHORT-AXIS VIEW (0°)** the #1 rapid single-view monitor in **perioperative rescue TOE**, and how does it instantaneously separate the **5 major mechanisms of refractory intraoperative shock**?',
    options: [
      'The transgastric mid-papillary short-axis view images ONLY the right coronary artery territory and cannot assess preload or RV dilation',
      '**THE TRANSGASTRIC MID-PAPILLARY SHORT-AXIS VIEW (0°) IS THE SINGLE HIGHEST-YIELD RESCUE TOE VIEW BECAUSE IT SIMULTANEOUSLY VISUALISES ALL THREE CORONARY TERRITORIES (LAD anterior/anteroseptal, LCx lateral, RCA inferior!), LV PRELOAD/FILLING, GLOBAL LV CONTRACTILITY, RV SIZE/SEPTAL D-SHAPE, AND PERICARDIAL EFFUSION IN ONE FRAME!** It instantly triages the **5 core shock states**: **(1) HYPOVOLAEMIA** = small, vigorously obliterating LV ("kissing papillary muscles") -> give fluids/blood!; **(2) VASOPLEGIA / DISTRIBUTIVE** = normal-sized hyperdynamic LV + low SVR -> vasopressors (noradrenaline/vasopressin)!; **(3) LV PUMP FAILURE / ACUTE ISCHAEMIA** = dilated hypokinetic LV or new regional WMA -> inotropes/revascularisation/MCS (+ check ME LAX for SAM/acute MR!); **(4) ACUTE RV FAILURE / MASSIVE PE (THIS PATIENT — dilated D-shaped RV + mobile RA/PA clot!)** -> pulmonary vasodilators/anticoagulation/thrombolysis or surgical embolectomy!; **(5) CARDIAC TAMPONADE** = pericardial effusion/clot with RA/RV collapse -> immediate drainage!',
      'Kissing papillary muscles with a tiny hyperdynamic LV cavity indicate severe cardiogenic LV pump failure requiring immediate high-dose dobutamine',
      'Emergency rescue TOE is contraindicated during unexplained intraoperative cardiac arrest or refractory shock',
      'New intraoperative regional wall-motion abnormalities appear LATER than ECG ST-segment changes during acute myocardial ischaemia',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: The **TG mid-papillary SAX view** is the **ONLY single view that simultaneously shows ALL THREE major coronary perfusion territories (LAD, LCx, RCA)** plus LV volume, RV D-shape, and pericardial fluid!',
      'Correct: **TG Mid-Papillary SAX (0°)** = **all 3 coronary territories + preload + LV EF + RV D-shape + effusion**! Instantly triages **Hypovolaemia (kissing walls), Vasoplegia, Acute LV ischaemia/failure, Acute RV failure/PE (clot-in-transit!), & Tamponade** (add ME LAX/4C for acute MR, SAM, & dissection)!',
      'Incorrect: **"Kissing papillary muscles"** (tiny obliterating LV cavity) = **SEVERE HYPOVOLAEMIA (haemorrhage)** (or severe vasoplegia) — giving dobutamine instead of blood/fluids precipitates dynamic LVOTO and cardiac arrest!',
      'Incorrect: Per **ASA/SCA/ASE Guidelines**, unexplained life-threatening intraoperative refractory hypotension/shock is a **Class I indication for EMERGENCY RESCUE TOE**!',
      'Incorrect: Remember the **Ischaemic Cascade**: **Regional Wall-Motion Abnormalities (WMA) appear within SECONDS (10–20 s)** of coronary occlusion — **WELL BEFORE ECG ST changes or haemodynamic collapse**!',
    ],
    correctAnswerExplanation:
      '**Emergency Perioperative Rescue TOE (ASE / SCA Basic & Rescue TOE Guidelines)** is a **Class I** life-saving tool in unexplained refractory intraoperative/ICU shock or arrest:\n- **#1 Single-View Anchor = Transgastric Mid-Papillary SAX (0°)**: Captures **all 3 coronary territories (LAD, LCx, RCA)**, **LV cavity preload**, **LV contractility**, **RV D-shape**, and **pericardial fluid** within seconds!\n- **Rapid 5-Phenotype Rescue Triage** (supplement with **ME 4C / ME LAX / ME AV SAX / Bicaval**):\n  1. **Hypovolaemia / Haemorrhage**: Small cavity + **"kissing papillary muscles"** -> blood/fluids.\n  2. **Vasoplegia (Sepsis/Anaphylaxis)**: Normal/small cavity + hyperdynamic EF -> noradrenaline/vasopressin.\n  3. **Acute LV Failure / Ischaemia / Acute MR / Dynamic SAM**: Dilated hypokinetic LV or new regional WMA (appears BEFORE ECG changes!) / flail MV / SAM -> tailored inotrope/IABP vs fluids+esmolol (if SAM!).\n  4. **Acute RV Failure / Massive PE**: Dilated D-shaped RV + small underfilled LV +/- **clot-in-transit / saddle PA embolus** (check ME Ascending Aorta SAX for main/right PA thrombus!) -> immediate PERT/embolectomy/thrombolysis!\n  5. **Tamponade / Type A Dissection**: Effusion/loculated clot + collapse, or ascending intimal flap -> immediate drainage/surgery!',
    pathophysiology:
      'Direct high-frequency oesophageal imaging immediately exposes the mechanical preload, contractile, afterload, valvular, or obstructive root cause of circulatory collapse.',
    diagnosticReasoningPathway:
      'Refractory intraop/ICU shock -> rapid rescue TOE: TG Mid-Papillary SAX (preload, all 3 territories, RV D-shape) + ME 4C/LAX (valves, SAM, pericardium, ascending aorta) + ME Ascending Ao SAX (PA clot) -> immediate targeted resuscitation!',
    clinicalManagementImplications:
      'Changes intraoperative diagnosis and management in >50–60% of refractory shock cases, directly preventing fatal mis-resuscitation.',
    examinationPearl:
      '**Rescue TOE Anchor View**: **Transgastric Mid-Papillary SAX (0°)** shows **ALL 3 coronary territories + Preload + LV EF + RV D-Shape + Effusion**! **Kissing walls** = **Hypovolaemia**! **WMAs appear BEFORE ECG ST changes**!',
    commonExaminationTrap:
      'Giving inotropes to a hypotensive patient with "kissing papillary muscles" (severe haemorrhage/hypovolaemia) or failing to inspect the main/right PA in ME Ascending Aorta SAX when the RV suddenly dilates intraoperatively.',
    guidelineComparisonNotes:
      'ASE/SCA Rescue TOE Guidelines assign Class I recommendation for emergency TOE in unexplained life-threatening haemodynamic instability.',
    limitationsOfSingleViewOrData:
      'Never rely solely on the TG mid-papillary view — always sweep quickly to ME 4C, ME LAX, and ME Ascending Aorta SAX so acute severe MR, SAM, apical MI, PA thrombus, or Type A dissection are never missed!',
    guidelineIds: ['esc-2019-acute-pe', 'esc-2023-acs'],
  }),

  buildEchoExpansionQuestion({
    num: 140,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'Patent Foramen Ovale (PFO) Transcatheter Closure — High-Risk Echo Features (Atrial Septal Aneurysm, Large Bubble Shunt, RoPE & PASCAL Scores)',
    category: 'Congenital heart disease',
    subcategory: 'PFO closure TOE criteria and PASCAL',
    difficulty: 'Advanced',
    questionType: 'Management and clinical decision-making',
    guidelineFramework: 'ESC',
    patientDemographics: '44-year-old male with cryptogenic acute left MCA cortical ischaemic stroke, no AF on 30-day patch monitor, no carotid/aortic atheroma, and a large PFO on TOE',
    medicalHistory: 'Healthy non-smoker, normotensive, non-diabetic, no prior stroke/TIA (RoPE score = 8/10); cryptogenic embolic stroke.',
    clinicalExamination: 'BP 118/72 mmHg, HR 66 bpm, recovering mild right arm weakness.',
    investigations: [{ parameter: 'Agitated Saline Bubble TOE (ME Bicaval 100°)', siValue: 'Hypermobile ATRIAL SEPTAL ANEURYSM (excursion = 14 mm [>10 mm!]) with a wide 4-mm PFO tunnel; Immediately within 3 cardiac cycles of RA opacification (at rest & Valsalva release!), >30 microbubbles flood directly into the LEFT ATRIUM (LARGE right-to-left shunt!)' }],
    clinicalVignette:
      'A 44-year-old healthy man (no HTN/DM/smoking; **RoPE score 8**) suffers a cryptogenic cortical stroke with negative 30-day AF monitoring. Agitated saline TOE shows a **14-mm hypermobile atrial septal aneurysm (ASA)** and **>30 microbubbles crossing directly into the LA within 3 cardiac cycles** (large shunt). How do you distinguish an **INTRACARDIAC PFO shunt** from an **INTRAPULMONARY AV malformation shunt** on bubble echo, what defines a **HIGH-RISK PFO** (and **PASCAL "Probable" category**), and what is the **recommended treatment**?',
    options: [
      'Microbubbles appearing in the left atrium after 8 cardiac cycles via the pulmonary veins confirm a PFO',
      '**INTRACARDIAC PFO SHUNT: Microbubbles appear in the LA WITHIN <=3 CARDIAC CYCLES of complete RA opacification (crossing directly across the fossa ovalis — enhanced immediately upon VALSALVA RELEASE when RA pressure transiently spikes > LA pressure!)**, whereas **INTRAPULMONARY SHUNT (pulmonary AVM / hepatopulmonary syndrome): Microbubbles appear LATE (>3–6 cardiac cycles!) entering specifically FROM THE PULMONARY VEINS**! **HIGH-RISK PFO FEATURES** are: **(1) ATRIAL SEPTAL ANEURYSM (excursion >=10 mm / total >=15 mm)** AND/OR **(2) LARGE RIGHT-TO-LEFT SHUNT (>20–30 bubbles within 3 cycles)** (plus prominent Eustachian valve/Chiari network directing IVC flow straight at the fossa ovalis)! Combining **High-Risk PFO + High RoPE score (>=7 -> PASCAL "PROBABLE"!)** in a **18–60-year-old** with cryptogenic non-lacunar stroke is a **STRONG INDICATION (Class I / SCAI-ESC!) FOR PERCUTANEOUS PFO DEVICE CLOSURE + ANTIPLATELET THERAPY** (reducing recurrent stroke by ~60–75% vs medical therapy alone)!',
      'Percutaneous PFO closure is first-line therapy for a 78-year-old diabetic smoker with lacunar stroke and atrial fibrillation',
      'Atrial septal aneurysm is defined as >=2 mm septal movement and lowers stroke risk',
      'Valsalva manoeuvre should be avoided during PFO bubble studies because it suppresses right-to-left shunting',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Bubbles appearing **LATE (>3–6 cardiac cycles)** streaming out of the **pulmonary veins** indicate an **INTRAPULMONARY SHUNT (PAVM / hepatopulmonary syndrome)** — NOT a PFO!',
      'Correct: **PFO = bubbles in LA within `<=3 cardiac cycles`** across fossa ovalis (provoked at **Valsalva RELEASE**!); **Pulmonary AVM = `>3–6 cycles` via pulmonary veins**! **High-Risk PFO (ASA >=10 mm excursion and/or >20–30 bubbles) + High RoPE (>=7) -> PASCAL "Probable"** in age 18–60 with cryptogenic embolic stroke -> **PERCUTANEOUS PFO CLOSURE!**',
      'Incorrect: Older patients (>60–65 yrs) with vascular risk factors, **lacunar (small-vessel) strokes**, or **atrial fibrillation** have low RoPE scores (PASCAL "Unlikely") — PFO is almost certainly an **innocent bystander (present in ~25% of all humans!)**, so treat AF/vascular risk factors instead!',
      'Incorrect: **Atrial Septal Aneurysm (ASA)** is defined as **`>=10 mm` excursion into either atrium (or `>=15 mm` total bidirectional excursion)** and is the **#1 anatomical high-risk enhancer** for PFO-related stroke!',
      'Incorrect: **Valsalva strain followed by abrupt RELEASE** (watch for leftward bowing of the interatrial septum to confirm adequate Valsalva!) dramatically increases sensitivity by momentarily raising RA pressure above LA pressure!',
    ],
    correctAnswerExplanation:
      '**PFO Agitated Saline Echocardiography & PASCAL-Guided Closure (ESC / SCAI / ESO Guidelines)**:\n1. **Bubble Timing Rule**:\n   - **Intracardiac (PFO / ASD)**: Bubbles appear in LA **WITHIN `<=3` CARDIAC CYCLES** of complete RA opacification (directly crossing fossa ovalis on TOE; **always perform Valsalva -> watch for leftward septal shift upon RELEASE!**; injecting via **femoral/lower-limb vein** boosts sensitivity even further!).\n   - **Intrapulmonary Shunt (PAVM / Hepatopulmonary Syndrome)**: Bubbles appear **LATE (`>3–6` cardiac cycles)** visibly entering **through the pulmonary veins**.\n2. **High-Risk PFO Anatomical Markers**: **Atrial Septal Aneurysm (ASA: `>=10 mm` excursion)** and/or **Large Shunt (`>20–30` bubbles in 3 cycles)** (plus long tunnel, prominent Eustachian valve / Chiari network).\n3. **Patient Selection (PASCAL Framework = RoPE Score + High-Risk PFO)**:\n   - **Age 18–60 yrs**, non-lacunar **cryptogenic embolic stroke** (after excluding AF via prolonged monitoring, carotid/aortic plaque, & thrombophilia!), **High-Risk PFO + RoPE >=7 (PASCAL "Probable")** -> **Percutaneous PFO Closure + antiplatelet therapy** (massive ~70–80% relative risk reduction; note ~3–5% procedural risk of transient post-closure AF!).',
    pathophysiology:
      'Transient elevation of RA over LA pressure (coughing, straining, Valsalva release) opens the flap-like PFO tunnel (widened further by a hypermobile ASA), permitting venous thromboemboli to bypass the pulmonary filter into the cerebral circulation.',
    diagnosticReasoningPathway:
      'Cryptogenic non-lacunar stroke in adult 18–60 -> exclude AF/carotid/aortic source -> agitated saline bubble TOE with Valsalva release -> distinguish <=3 cycle PFO vs >3–6 cycle pulmonary shunt -> score High-Risk PFO (ASA / >20–30 bubbles) + RoPE -> PASCAL Probable/Possible -> Heart-Brain Team PFO closure!',
    clinicalManagementImplications:
      'Heart-Brain Team selection using PASCAL prevents recurrent disabling strokes in young adults while avoiding unnecessary device implants in older patients with incidental bystander PFOs.',
    examinationPearl:
      '**PFO Bubble & Closure Rules**: **<=3 cycles across fossa ovalis (Valsalva RELEASE!)** = **PFO**; **>3–6 cycles via pulmonary veins** = **Pulmonary AVM**! **High-Risk PFO** = **ASA (>=10 mm)** and/or **>20–30 bubbles**! **Age 18–60 + Cryptogenic Stroke + PASCAL Probable/Possible -> PFO Closure!**',
    commonExaminationTrap:
      'Calling a bubble study "negative for PFO" when the patient performed a weak Valsalva that never caused transient leftward bowing of the interatrial septum upon release!',
    guidelineComparisonNotes:
      'ESC PFO Position Paper, SCAI 2022 PFO Guidelines, and ESO 2024 Guidelines all adopt the PASCAL (RoPE + High-Risk PFO) risk-benefit classification.',
    limitationsOfSingleViewOrData:
      'TTE harmonic bubble studies have high sensitivity for detecting right-to-left shunting (~85–90%), whereas **TOE** is required pre-closure to map exact tunnel length, ASA, rims, and exclude ASD/intrapulmonary veins.',
    guidelineIds: ['esc-2020-achd'],
  }),
];
