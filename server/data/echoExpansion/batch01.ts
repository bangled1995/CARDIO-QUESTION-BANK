import type { CardiologyEchoQuestionRecord } from '../../../src/types/echoQuestions.ts';
import { buildEchoExpansionQuestion } from './echoExpansionHelpers.ts';

/**
 * Phase 7C Echocardiography Masterclass Expansion — Batch 01 (14 questions: ECHO-EXP-001 to ECHO-EXP-014)
 * Category: Standard views and anatomy (14/18 remaining)
 */
export const ECHO_EXPANSION_BATCH_01: CardiologyEchoQuestionRecord[] = [
  buildEchoExpansionQuestion({
    num: 1,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Standard views and anatomy',
    linkedEchoCaseId: 'echo_case_pilot_005',
    title: 'PLAX Anatomical Landmarks — Differentiating Descending Thoracic Aorta from Coronary Sinus Posterior to the AV Groove',
    category: 'Echocardiography principles',
    subcategory: 'Parasternal long-axis anatomy',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    patientDemographics: '58-year-old male undergoing baseline transthoracic echocardiography',
    medicalHistory: 'Routine pre-chemotherapy baseline echocardiogram; normal sinus rhythm.',
    clinicalExamination: 'BP 124/76 mmHg, HR 68 bpm, normal precordial exam.',
    investigations: [{ parameter: 'View', siValue: 'Parasternal long-axis (PLAX) 2D TTE' }],
    clinicalVignette:
      'In the parasternal long-axis (PLAX) view (compare linked PLAX case), a circular echolucent structure is visualised directly within the posterior atrioventricular (AV) groove anterior to the descending thoracic aorta. Which anatomical relationship reliably distinguishes a **dilated coronary sinus** from the **descending thoracic aorta** and separates **pericardial** from **pleural** fluid?',
    options: [
      'The coronary sinus lies directly within the posterior AV groove ANTERIOR to the pericardial reflection, whereas the descending thoracic aorta lies POSTERIOR to the left atrium; pericardial fluid tracks ANTERIOR to the descending aorta while pleural fluid tracks POSTERIOR to it',
      'The coronary sinus always lies posterior to the descending thoracic aorta and never dilates >5 mm',
      'Pericardial effusions track strictly posterior to the descending thoracic aorta in PLAX',
      'The descending thoracic aorta drains directly into the right atrium in PLAX',
      'Pleural fluid tracks exclusively anterior to the left atrium and aortic root',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: In PLAX, the coronary sinus sits right in the posterior AV groove (anterior to the descending aorta), and the pericardial reflection ends right in front of the descending aorta — so pericardial fluid tracks ANTERIOR to the descending aorta while pleural fluid tracks POSTERIOR to it!',
      'Incorrect: The coronary sinus sits ANTERIOR to the descending aorta and dilates dramatically (>15 mm) in persistent left SVC or elevated RA pressure.',
      'Incorrect: Exact reversal — pericardial fluid tracks ANTERIOR to the descending thoracic aorta; pleural fluid tracks POSTERIOR!',
      'Incorrect: The coronary sinus (not the descending aorta) drains into the right atrium.',
      'Incorrect: Pleural fluid collects posteriorly in the pleural space behind the descending thoracic aorta.',
    ],
    correctAnswerExplanation:
      'In the parasternal long-axis (PLAX) window, the **coronary sinus** lies directly inside the posterior atrioventricular groove (immediately behind the posterior mitral annulus and **anterior** to the descending thoracic aorta). Critically, the **descending thoracic aorta** serves as the essential anatomical landmark differentiating effusions: **pericardial effusion** always tracks **ANTERIOR** to the descending thoracic aorta, whereas **left pleural effusion** tracks **POSTERIOR** to it! Whenever a dilated coronary sinus (>12–15 mm) is noted in PLAX, immediately inject agitated saline into the **LEFT arm vein** to diagnose a **persistent left superior vena cava (PLSVC)**!',
    pathophysiology:
      'The oblique pericardial sinus reflects immediately anterior to the descending thoracic aorta, preventing pericardial fluid from dissecting posterior to the aorta.',
    diagnosticReasoningPathway:
      'Locate the descending thoracic aorta behind the LA -> trace any fluid plane anterior (pericardial) vs posterior (pleural) -> inspect the AV groove for a dilated coronary sinus (check left-arm bubble study for PLSVC).',
    clinicalManagementImplications:
      'Prevents catastrophic pericardiocentesis of a left pleural effusion and detects PLSVC before left-sided pacemaker/CRT/PICC implantation.',
    examinationPearl:
      'PLAX Effusion Rule: **Pericardial = ANTERIOR** to descending aorta; **Pleural = POSTERIOR**! Dilated coronary sinus in AV groove -> **LEFT-arm agitated saline** for **PLSVC**!',
    commonExaminationTrap:
      'Mistaking a large left pleural effusion posterior to the descending aorta for a large pericardial effusion.',
    guidelineComparisonNotes:
      'ASE/EACVI 2015 Chamber Quantification and ESC 2025 Myopericardial Guidelines both endorse the PLAX descending aortic landmark.',
    limitationsOfSingleViewOrData:
      'Subcostal and apical views should complement PLAX to assess circumferential fluid distribution and haemodynamic compression.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-2025-myo-peri'],
  }),

  buildEchoExpansionQuestion({
    num: 2,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Standard views and anatomy',
    linkedEchoCaseId: 'echo_case_pilot_002',
    title: 'Apical 4-Chamber (A4C) Foreshortening — Identifying & Preventing Underestimation of LV Volumes and False Apical Akinesis',
    category: 'Echocardiography principles',
    subcategory: 'Apical window optimisation',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '61-year-old female undergoing LVEF surveillance during trastuzumab therapy',
    medicalHistory: 'HER2-positive breast cancer receiving sequential cardio-oncology LVEF/GLS surveillance.',
    clinicalExamination: 'BP 118/74 mmHg, HR 72 bpm, normal cardiac exam.',
    investigations: [{ parameter: 'View', siValue: 'Apical 4-chamber (A4C) 2D TTE' }],
    clinicalVignette:
      'During serial cardio-oncology echocardiography (compare optimal A4C window in linked case), an inexperienced sonographer places the probe one interspace too high, producing a **foreshortened apical 4-chamber view** with a rounded, thick, vigorously contracting false apex. How does **apical foreshortening** distort **biplane Simpson LV volumes, LVEF, and global longitudinal strain (GLS)**?',
    options: [
      'Systematically UNDERESTIMATES LV end-diastolic/end-systolic volumes (cutting obliquely across the mid-wall instead of the true thin apex), FALSELY OVERESTIMATES LVEF (or masks true apical akinesis/thrombus!), and degrades serial GLS reproducibility',
      'Systematically overestimates LV length and creates false apical enlargement',
      'Has zero impact on biplane Simpson volumes because the software auto-corrects probe position',
      'Improves sensitivity for detecting small apical mural thrombi',
      'Only affects right atrial area measurements without changing LV volume calculations',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: Apical foreshortening slices obliquely through thicker mid-ventricular walls rather than the true anatomical apex — underestimating LVEDV/LVESV, falsely inflating LVEF, hiding apical wall motion/thrombus, and ruining serial GLS reproducibility!',
      'Incorrect: Foreshortening SHORTENS (underestimates) long-axis LV length and volumes.',
      'Incorrect: 2D Simpson biplane relies directly on traced LV long-axis length — software cannot undo a foreshortened 2D acquisition plane!',
      'Incorrect: Foreshortening is the #1 cause of MISSING apical mural thrombi and apical HCM!',
      'Incorrect: Foreshortening severely distorts LV length, volumes, LVEF, and GLS.',
    ],
    correctAnswerExplanation:
      'Per **2015 ASE/EACVI Chamber Quantification** & **2022 ESC Cardio-Oncology Guidelines**, acquiring a true **non-foreshortened** A4C and A2C view (probe shifted inferiorly and laterally to the true palpable apical impulse, ensuring maximal LV long-axis length with a bullet-shaped thin stationary apex, and <10% length discrepancy between A4C and A2C!) is critical: foreshortening **underestimates LV volumes by 15–30%**, **falsely overestimates LVEF**, **misses apical aneurysms/thrombi/apical HCM**, and produces spurious GLS drops! **3D echocardiography** eliminates geometric foreshortening and is preferred for serial cardio-oncology LVEF monitoring when acoustic windows permit.',
    pathophysiology:
      'Oblique imaging planes transect thicker, more vigorously contracting mid-ventricular walls instead of the thin conical true LV apex.',
    diagnosticReasoningPathway:
      'Confirm bullet-shaped thin apex that remains stationary at the top of the sector -> verify A4C and A2C long-axis lengths agree within 10% -> use 3D TTE or ultrasound contrast if endocardial borders remain unclear.',
    clinicalManagementImplications:
      'Preventing foreshortening avoids false-positive cancer therapy-related cardiac dysfunction (CTRCD) calls and prevents missed post-MI apical thrombi.',
    examinationPearl:
      'Apical Foreshortening = **Underestimates LV volumes + Falsely OVERESTIMATES LVEF + Misses Apical Thrombus/HCM**! Fix: Move probe **inferiorly & laterally** until LV length is maximised (or use **3D TTE**)!',
    commonExaminationTrap:
      'Accepting a rounded, thick, downward-moving "false apex" for serial LVEF surveillance during anthracycline/HER2 chemotherapy.',
    guidelineComparisonNotes:
      '2015 ASE/EACVI Chamber Quantification and 2022 ESC Cardio-Oncology Guidelines both recommend 3D TTE as first-line to eliminate 2D foreshortening.',
    limitationsOfSingleViewOrData:
      'Even an optimised 2D A4C must be paired with orthogonal A2C (and ideally 3D/contrast) for reliable volumetric assessment.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-2022-cardio-oncology'],
  }),

  buildEchoExpansionQuestion({
    num: 3,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Standard views and anatomy',
    linkedEchoCaseId: 'echo_case_pilot_001',
    title: 'Three Standard Parasternal Short-Axis (PSAX) Levels — Basal Great Vessels, Mitral Valve Fish-Mouth, and Papillary Muscle Planes',
    category: 'Echocardiography principles',
    subcategory: 'Parasternal short-axis planes',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '52-year-old male undergoing complete standard TTE protocol',
    medicalHistory: 'Evaluated for systolic murmur and suspected bicuspid aortic valve.',
    clinicalExamination: 'Early systolic ejection click at apex, grade 2/6 systolic murmur at RUSB.',
    investigations: [{ parameter: 'View', siValue: 'PSAX sweep from base to apex (linked PSAX case)' }],
    clinicalVignette:
      'Sweeping the transducer superiorly from the PSAX papillary muscle plane (compare linked case) toward the base of the heart brings the **aortic valve in short axis ("Mercedes-Benz" sign)** into the centre of the sector. Which cusp of a normal trileaflet aortic valve lies **ANTERIORLY** adjacent to the right ventricular outflow tract (RVOT), and where do the **left and right coronary ostia** originate?',
    options: [
      'The non-coronary cusp lies anteriorly next to the RVOT, while the right coronary cusp abuts the interatrial septum',
      'The **Right Coronary Cusp (RCC)** lies **ANTERIORLY** adjacent to the RVOT (~10–12 o’clock), the **Left Coronary Cusp (LCC)** lies posteriorly-leftward (~2–4 o’clock), and the **Non-Coronary Cusp (NCC)** lies posteriorly-rightward (~6–8 o’clock) directly adjacent to the **interatrial septum**!',
      'The left coronary cusp abuts the interatrial septum and tricuspid valve',
      'All three aortic cusps sit posteriorly behind the left atrium in PSAX',
      'The pulmonary valve sits directly inside the left atrium at 6 o’clock',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: The NON-coronary cusp abuts the interatrial septum (posterior-right); the RIGHT coronary cusp lies anteriorly next to the RVOT!',
      'Correct: In PSAX aortic valve view — RCC = anterior (next to RVOT), LCC = posterior-left (next to LAA/main PA), NCC = posterior-right (hugging the interatrial septum)!',
      'Incorrect: The NCC (not LCC) abuts the interatrial septum.',
      'Incorrect: The aortic valve sits centrally, ANTERIOR to the left atrium!',
      'Incorrect: The pulmonary valve lies anteriorly and to the viewer’s right (around 2–3 o’clock) exiting the RVOT.',
    ],
    correctAnswerExplanation:
      'In the **PSAX basal aortic valve view**, memorising the three aortic cusps is vital for **bicuspid aortic valve (BAV) phenotyping**, **aortic root abscess mapping**, and **ruptured sinus of Valsalva localisation**:\n• **Right Coronary Cusp (RCC)**: **Anterior** (adjacent to the **RVOT** -> RCC sinus of Valsalva ruptures into RVOT/RV!)\n• **Left Coronary Cusp (LCC)**: **Posterior-left** (adjacent to the LAA/pulmonary artery)\n• **Non-Coronary Cusp (NCC)**: **Posterior-right** (directly hugging the **interatrial septum** -> NCC sinus of Valsalva ruptures into the RA!).\nAlso note: the **most common BAV fusion (~70–80%) is Right–Left (R–L) cusp fusion** (associated with aortic coarctation and root dilation!), followed by **Right–Non (R–N) fusion (~20%)** (higher AS/AR progression & tubular ascending aortic dilation)!',
    pathophysiology:
      'Embryological rotation of the truncal ridges places the RCC anteriorly facing the RVOT, the NCC posteriorly against the interatrial septum, and the LCC leftward.',
    diagnosticReasoningPathway:
      'Identify interatrial septum separating LA and RA -> cusp directly abutting IAS = Non-Coronary Cusp -> anterior cusp facing RVOT = Right Coronary Cusp -> leftward cusp = Left Coronary Cusp -> evaluate opening in SYSTOLE to diagnose BAV!',
    clinicalManagementImplications:
      'ALWAYS diagnose bicuspid aortic valve in **SYSTOLE** (oval "fish-mouth" systolic opening, never diastole — a raphe in diastole mimics a normal trileaflet Mercedes-Benz sign!).',
    examinationPearl:
      'PSAX Aortic Cusps: **NCC hugs the Interatrial Septum**, **RCC faces Anterior/RVOT**, **LCC faces Left**! ALWAYS diagnose **Bicuspid Aortic Valve in SYSTOLE** (a calcified raphe fakes a trileaflet valve in diastole)!',
    commonExaminationTrap:
      'Diagnosing a normal trileaflet aortic valve from a diastolic still frame when a fused R–L raphe mimics a third commissure.',
    guidelineComparisonNotes:
      '2015 ASE/EACVI Chamber Quantification and 2025 ESC/EACTS VHD Guidelines mandate systolic PSAX assessment of aortic cusp morphology.',
    limitationsOfSingleViewOrData:
      'Heavy annular calcification can obscure BAV commissures on TTE — confirm with ECG-gated Cardiac CT or TOE when planning TAVI.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-eacts-2025-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 4,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'Mitral Valve Leaflet Scallop Anatomy (Carpentier A1–A3 / P1–P3) — Which Scallops Appear in PLAX, A4C, A2C & A3C?',
    category: 'Valvular heart disease',
    subcategory: 'Mitral leaflet scallop mapping',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '64-year-old male with severe degenerative mitral valve prolapse undergoing TTE/TOE planning',
    medicalHistory: 'Asymptomatic severe primary MR being mapped for surgical repair vs TEER.',
    clinicalExamination: 'Mid-systolic click with late systolic apical murmur radiating to left sternal border.',
    investigations: [{ parameter: 'TTE/TOE mapping', siValue: 'Standard PLAX, A4C, A2C, and PSAX mitral views' }],
    clinicalVignette:
      'Accurate preoperative Carpentier scallop localisation (**A1–A3 / P1–P3**) guides surgical mitral repair and transcatheter edge-to-edge repair (TEER). Across standard transthoracic views, which scallop pairing is classically transected in the **standard central PLAX view** versus the **Apical 2-Chamber (A2C / bicommissural) view**?',
    options: [
      'PLAX transects A1–P1 exclusively, while A2C transects A2–P2',
      'PLAX transects **A2 (anterior) and P2 (posterior)** centrally, while the **Apical 2-Chamber (bicommissural) view** transects **P1 (anterolateral, near LAA) – A2 (central) – P3 (posteromedial)** ("P1–A2–P3" sandwich!)',
      'PLAX transects P3–A3 exclusively, while A4C shows only P1',
      'A2C shows the aortic valve and tricuspid valve simultaneously',
      'PSAX mitral level cannot distinguish lateral (A1/P1) from medial (A3/P3) scallops',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Standard central PLAX cuts right through the middle scallops A2 and P2 (tilting medially shows A3/P3; tilting laterally shows A1/P1).',
      'Correct: Central PLAX (and A3C) transects A2–P2; A2C (and TOE 60° bicommissural view) produces the classic P1–A2–P3 sandwich (anterolateral P1 near LAA, central A2, posteromedial P3)!',
      'Incorrect: Central PLAX cuts A2–P2; standard A4C typically cuts A3/A2 (or A2) medially and P1 (lateral) laterally depending on anterior/posterior angulation.',
      'Incorrect: A2C shows ONLY the left atrium and left ventricle (inferior and anterior walls) — NEVER the aortic or tricuspid valve.',
      'Incorrect: PSAX mitral level clearly displays all 6 scallops (A1/P1 laterally on screen right; A3/P3 medially on screen left!).',
    ],
    correctAnswerExplanation:
      'Mastering **Carpentier Mitral Scallop Mapping** across TTE and TOE is essential for board exams and Heart Team discussions:\n• **PLAX & A3C (and TOE 120°–135° LAX)**: Centrally transects **A2–P2** (the #1 most common site of degenerative flail/prolapse!).\n• **A2C (and TOE ~60° Bicommissural view)**: Classic **P1 – A2 – P3** sandwich (P1 laterally near LAA, A2 in the centre, P3 medially!).\n• **A4C**: Cuts medial **A3/A2** adjacent to septum and lateral **P1** (angling posteriorly reveals P2/P3; angling anteriorly to A5C reveals A1/A2!).\n• **3D TOE "Surgeon’s View"** (en face from the LA): Aortic valve at **12 o’clock**, LAA at **9 o’clock** -> **A1/P1 on left (9 o’clock)**, **A2/P2 in centre**, **A3/P3 on right (3 o’clock)**!',
    pathophysiology:
      'The posterior mitral leaflet is divided by two clefts into three scallops (P1 lateral/LAA, P2 middle, P3 medial/septal), matched by corresponding anterior leaflet segments (A1–A3).',
    diagnosticReasoningPathway:
      'Anchor landmarks: LAA = lateral (1 = A1/P1); interatrial septum = medial (3 = A3/P3); aortic valve = 12 o’clock in 3D surgeon’s view.',
    clinicalManagementImplications:
      'Isolated central P2 prolapse/flail has the highest (>95%) durable surgical repair success and ideal TEER anatomy; commissural/bileaflet Barlow disease is more complex.',
    examinationPearl:
      '3D TOE Mitral **Surgeon’s View**: **Aortic Valve at 12 o’clock, LAA at 9 o’clock** -> **1 = Lateral (LAA), 2 = Central (PLAX/120°), 3 = Medial (Septum)**! Bicommissural (60°/A2C) = **P1–A2–P3**!',
    commonExaminationTrap:
      'Confusing medial (A3/P3) and lateral (A1/P1) orientation on TOE/TTE without using the LAA (always lateral = #1) as an anatomical compass.',
    guidelineComparisonNotes:
      'ASE 2017 Native Valvular Regurgitation and 2025 ESC/EACTS VHD Guidelines emphasise systematic scallop mapping before MV repair or TEER.',
    limitationsOfSingleViewOrData:
      '2D TTE scallop mapping can misassign commissural jets — 3D TOE is the gold standard before complex mitral intervention.',
    guidelineIds: ['ase-2017-native-regurgitation', 'esc-eacts-2025-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 5,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'Subcostal 4-Chamber & IVC Views — Mandatory Window for ASD Visualisation & Right Atrial Pressure Estimation (ASE 2025 Right Heart)',
    category: 'Echocardiography principles',
    subcategory: 'Subcostal imaging and RAP estimation',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '54-year-old female with right-heart dilatation and suspected secundum ASD',
    medicalHistory: 'Systolic ejection murmur, fixed split S2, incomplete RBBB; apical 4-chamber shows apparent IAS dropout.',
    clinicalExamination: 'BP 120/74 mmHg, HR 72 bpm, JVP 12 cm H2O.',
    investigations: [{ parameter: 'Subcostal IVC', siValue: 'IVC diameter 2.4 cm with <50% inspiratory sniff collapse' }],
    clinicalVignette:
      'Why is the **subcostal 4-chamber view** superior to the apical 4-chamber view for diagnosing an **atrial septal defect (ASD)**, AND what **estimated right atrial pressure (eRAP)** is assigned when the **subcostal IVC measures 2.4 cm (>2.1 cm) with <50% inspiratory sniff collapse**?',
    options: [
      'In subcostal 4-chamber, the ultrasound beam strikes the interatrial septum PERPENDICULARLY (eliminating false echo dropout seen in parallel A4C!), and IVC >2.1 cm with <50% collapse estimates eRAP = 15 mmHg (high)',
      'In subcostal 4-chamber, the ultrasound beam is parallel to the IAS, and IVC >2.1 cm with <50% collapse estimates eRAP = 3 mmHg',
      'Apical 4-chamber has zero echo dropout at the fossa ovalis so subcostal imaging is never needed',
      'IVC 2.4 cm with <50% collapse estimates eRAP = 8 mmHg regardless of sniff collapse',
      'Subcostal views cannot visualise the hepatic veins or pericardial space',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: Ultrasound axial reflection is strongest when perpendicular to the septum (subcostal 4C eliminates false A4C fossa ovalis dropout!), and IVC >2.1 cm + <50% collapse = eRAP 15 mmHg (ASE 2025 Right Heart)!',
      'Incorrect: Subcostal beam is PERPENDICULAR (not parallel) to the IAS, and dilated non-collapsing IVC indicates HIGH (15 mmHg), not low (3 mmHg), RAP!',
      'Incorrect: The thin fossa ovalis lies parallel to the A4C ultrasound beam, causing frequent false-positive "echo dropout" mimicking an ASD!',
      'Incorrect: Intermediate eRAP (8 mmHg) occurs when ONE criterion is abnormal (<=2.1 cm with <50% collapse OR >2.1 cm with >50% collapse) — here BOTH are abnormal -> 15 mmHg!',
      'Incorrect: The subcostal window is the primary window for BOTH hepatic vein Doppler and rapid pericardial effusion/tamponade screening.',
    ],
    correctAnswerExplanation:
      'Two fundamental TTE physics & haemodynamics rules:\n1. **Why Subcostal 4-Chamber is Best for ASD**: In A4C, the thin **fossa ovalis** runs **parallel** to the ultrasound beam -> poor specular reflection -> frequent **false-positive echo dropout**! In the **subcostal 4-chamber view**, the beam strikes the interatrial septum **PERPENDICULARLY (90°)**, maximising axial resolution and aligning colour/PW Doppler directly with left-to-right atrial shunt flow!\n2. **ASE Right Atrial Pressure (eRAP) Estimation from Subcostal IVC** (measured 1–2 cm proximal to RA junction):\n   • **IVC <=2.1 cm AND collapse >50%**: **eRAP = 3 mmHg** (range 0–5)\n   • **Discordant (<=2.1 cm & <50% OR >2.1 cm & >50%)**: **eRAP = 8 mmHg** (range 5–10)\n   • **IVC >2.1 cm AND collapse <50%**: **eRAP = 15 mmHg** (range 10–20; check hepatic vein systolic flow reversal / restrictive tricuspid inflow; caveat: IVC is unreliable in mechanically ventilated patients and elite young endurance athletes!).',
    pathophysiology:
      'Perpendicular ultrasound incidence maximises specular reflection from the thin septum primum, while elevated right atrial pressure distends the compliant IVC and blunts inspiratory negative-intrathoracic collapse.',
    diagnosticReasoningPathway:
      'Never diagnose ASD from A4C 2D dropout alone -> confirm with subcostal 4C 2D + low-Nyquist colour Doppler + agitated saline -> measure IVC 1–2 cm from RA junction during quiet breath & brief sniff.',
    clinicalManagementImplications:
      'Accurately adding eRAP (3, 8, or 15 mmHg) to 4 × TRV² prevents systematic error in estimated sPAP, while recognising IVC pitfalls in ventilated patients and athletes prevents false PH flags.',
    examinationPearl:
      'IVC eRAP Rule: **<=2.1 cm + >50% collapse = 3 mmHg**; **Discordant = 8 mmHg**; **>2.1 cm + <50% collapse = 15 mmHg**! **Subcostal 4C** strikes the IAS **perpendicularly** (eliminating A4C echo dropout)!',
    commonExaminationTrap:
      'Diagnosing a secundum ASD solely from A4C fossa ovalis echo dropout without subcostal colour Doppler or bubble confirmation.',
    guidelineComparisonNotes:
      'ASE 2025 Right Heart Guidelines retain the 3/8/15 mmHg IVC rubric while emphasising hepatic vein Doppler and cautioning against IVC-derived RAP in positive-pressure ventilation.',
    limitationsOfSingleViewOrData:
      'In young athletic subjects, a mildly dilated IVC (>2.1 cm) that collapses >50% is physiological; in ventilated patients, IVC diameter does not reliably predict RAP.',
    guidelineIds: ['ase-2025-right-heart-ph', 'ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoExpansionQuestion({
    num: 6,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'Suprasternal Notch (SSN) Window — Assessing Aortic Arch, Coarctation Gradient & Holodiastolic Flow Reversal in Severe AR',
    category: 'Valvular heart disease',
    subcategory: 'Suprasternal notch imaging',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '31-year-old male with bicuspid aortic valve, upper-limb hypertension, and diastolic murmur',
    medicalHistory: 'Hypertension (right arm BP 162/68 mmHg, femoral pulses delayed); evaluated for BAV-associated aortic pathology.',
    clinicalExamination: 'Brachial–femoral delay, early diastolic decrescendo murmur along left sternal border.',
    investigations: [{ parameter: 'Suprasternal CW/PW Doppler', siValue: 'Holodiastolic flow reversal in proximal descending thoracic aorta (end-diastolic velocity 26 cm/s)' }],
    clinicalVignette:
      'From the **suprasternal notch (SSN)** long-axis view of the aortic arch, pulsed-wave (PW) Doppler in the **proximal descending thoracic aorta** shows **holodiastolic flow reversal with an end-diastolic velocity of 26 cm/s**, while CW Doppler across the aortic isthmus is also interrogated to rule out coarctation. What is the diagnostic meaning of **holodiastolic flow reversal (end-diastolic velocity >20 cm/s)** in the proximal descending thoracic aorta (and abdominal aorta)?',
    options: [
      'A normal physiological finding present in all healthy young adults',
      'Specific supportive marker of **SEVERE Aortic Regurgitation (AR)** (provided PDA, ruptured sinus of Valsalva, and large upper-body AV fistula are excluded!) — and holodiastolic flow reversal extending all the way into the **ABDOMINAL aorta** is even more specific (~95%+) for severe chronic AR!',
      'Pathognomonic for isolated aortic coarctation without aortic regurgitation',
      'Diagnostic of severe mitral stenosis',
      'Indicates severe tricuspid regurgitation',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Normal healthy adults show only a brief, tiny EARLY-diastolic notch (never holodiastolic reversal with >20 cm/s end-diastolic velocity!).',
      'Correct: Prominent holodiastolic flow reversal in the proximal descending thoracic aorta (end-diastolic velocity >20 cm/s or VTI >15 cm) — and especially in the abdominal aorta — is a major specific ASE/ESC criterion for SEVERE AR!',
      'Incorrect: Aortic coarctation produces high-velocity SYSTOLIC peak + continuous **diastolic FORWARD run-off tail ("sawtooth")** away from the probe, NOT holodiastolic flow REVERSAL toward the probe!',
      'Incorrect: Mitral stenosis alters transmitral diastolic inflow, not descending aortic diastolic flow reversal.',
      'Incorrect: Tricuspid regurgitation produces systolic flow reversal in the HEPATIC VEINS, not diastolic reversal in the descending aorta.',
    ],
    correctAnswerExplanation:
      'The **suprasternal notch (SSN)** view interrogates the ascending arch, great vessels (innominate, left common carotid, left subclavian), aortic isthmus, and proximal descending thoracic aorta — essential in every **bicuspid aortic valve (BAV)** exam for TWO classic Doppler findings:\n1. **Severe Aortic Regurgitation**: **Holodiastolic flow reversal** (toward the transducer in diastole!) in the proximal descending thoracic aorta with **end-diastolic velocity >20 cm/s** (and even higher specificity if holodiastolic reversal is also present in the **subcostal abdominal aorta**! Always exclude **PDA** and **upper-body AV fistula**, which mimic it!).\n2. **Aortic Coarctation**: High-velocity systolic jet across the isthmus with a classic **continuous forward diastolic "run-off tail"** (away from the probe in diastole -> confirm with **corrected Bernoulli gradient `4(V2² − V1²)`** and CMR/CT angiography!).',
    pathophysiology:
      'A large regurgitant aortic orifice drains aortic blood retrogradely back into the LV throughout diastole, reversing blood flow in the descending thoracic and abdominal aorta.',
    diagnosticReasoningPathway:
      'Place PW sample volume in proximal descending aorta just distal to left subclavian artery -> look for full-diastole positive (reverse) envelope with end-diastolic velocity >20 cm/s -> corroborate in abdominal aorta + vena contracta (>0.6 cm) + EROA (>=0.30 cm²).',
    clinicalManagementImplications:
      'Confirms haemodynamically severe AR even when an eccentric wall-hugging AR jet looks deceptively small on colour Doppler.',
    examinationPearl:
      'Suprasternal Doppler: **Severe AR** = **Holodiastolic Flow REVERSAL** (end-diastolic velocity **>20 cm/s**; abdominal aorta even more specific!); **Coarctation** = **Continuous Forward Diastolic Run-Off Tail ("Sawtooth")**!',
    commonExaminationTrap:
      'Confusing brief normal early-diastolic elastic recoil reversal with true pan-/holodiastolic flow reversal (>20 cm/s at end-diastole).',
    guidelineComparisonNotes:
      'Both ASE 2017 Native Regurgitation and 2025 ESC/EACTS VHD Guidelines list descending/abdominal aortic holodiastolic flow reversal as a specific criterion for severe AR.',
    limitationsOfSingleViewOrData:
      'Severe bradycardia or stiff non-compliant elderly aortas can slightly lower end-diastolic velocity; always integrate vena contracta, EROA, RVol, PHT, and LV dimensions.',
    guidelineIds: ['ase-2017-native-regurgitation', 'esc-eacts-2025-vhd'],
  }),

  buildEchoExpansionQuestion({
    num: 7,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'Normal Anatomical Variants Mimicking Cardiac Pathology — Eustachian Valve, Chiari Network, Crista Terminalis, Moderator Band & Lipomatous IAS Hypertrophy',
    category: 'Echocardiography principles',
    subcategory: 'Normal variants vs cardiac masses',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    patientDemographics: '69-year-old obese female undergoing routine TTE for atrial fibrillation',
    medicalHistory: 'Hypertension, BMI 34 kg/m², paroxysmal AF; incidental finding on interatrial septum.',
    clinicalExamination: 'BP 134/82 mmHg, HR 74 bpm, normal cardiac exam.',
    investigations: [{ parameter: 'TTE / TOE IAS appearance', siValue: 'Brightly echogenic bilobed "dumbbell-shaped" thickening (>20 mm) of interatrial septum strictly SPARING the fossa ovalis' }],
    clinicalVignette:
      'An echocardiogram in a 69-year-old obese woman shows a brightly echogenic, **bilobed "dumbbell / hourglass-shaped" thickening (>20 mm) of the interatrial septum** that **completely SPARES the central fossa ovalis**. What is this classic incidental finding and its clinical management?',
    options: [
      'Malignant cardiac angiosarcoma requiring emergent surgical resection',
      'Left atrial myxoma attached to the fossa ovalis requiring urgent excision',
      '**Lipomatous Hypertrophy of the Interatrial Septum (LHIS)** — a **benign** non-encapsulated infiltration of mature adipose tissue into the cephalad and caudad limbus of the IAS that **classically SPARES the fossa ovalis ("dumbbell" sign)**; confirm on Cardiac CT/CMR (fat attenuation/suppression) only if atypical, and **reassure with NO surgical resection** (unless extremely rare SVC obstruction occurs)!',
      'Large organised interatrial septal thrombus requiring immediate thrombolysis',
      'Aortic root abscess complicating prosthetic valve endocarditis',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Angiosarcoma typically arises in the right atrial free wall with pericardial invasion/effusion, not benign dumbbell sparing of the fossa ovalis.',
      'Incorrect: Left atrial myxoma is a mobile pedunculated mass ATTACHED TO the fossa ovalis (the exact structure SPARED by LHIS!).',
      'Correct: Lipomatous hypertrophy of the interatrial septum (LHIS) forms a classic echogenic "dumbbell" (>20 mm) that SPARES the fossa ovalis — benign variant associated with older age, obesity, and atrial arrhythmias (no surgery needed)!',
      'Incorrect: Thrombus does not form symmetric bilobed adipose hypertrophy sparing the fossa ovalis.',
      'Incorrect: Aortic root abscess occurs around the aortic annulus in infective endocarditis with fever/bacteraemia.',
    ],
    correctAnswerExplanation:
      'High-yield **Benign Echo Mimics ("Pseudo-Masses")** every cardiology fellow must recognise instantly to prevent unnecessary anticoagulation or open-heart surgery:\n1. **Lipomatous Hypertrophy of IAS (LHIS)**: Echogenic **"dumbbell/hourglass"** IAS thickening (>20 mm) **SPARING the fossa ovalis** (older/obese patients; can be FDG-PET avid due to brown fat — don’t mistake for lymphoma!).\n2. **Crista Terminalis**: Smooth muscular ridge on the posterolateral RA wall separating smooth sinus venosus from trabeculated RA appendage (mimics RA thrombus/mass!).\n3. **Eustachian Valve / Chiari Network**: Embryologic IVC orifice remnant (fenestrated mobile web = Chiari network -> can entrap catheters/guidewires and facilitate PFO right-to-left shunting!).\n4. **Coumadin Ridge (Warfarin Ridge)**: Bulbous tissue fold between the **LAA and left upper pulmonary vein** (frequently misread as an LAA thrombus!).\n5. **Moderator Band**: Muscular trabeculation spanning mid-septum to RV anterior papillary muscle — identifies the **morphologic Right Ventricle** in congenital heart disease!',
    pathophysiology:
      'Unencapsulated hyperplasia of mature adipocytes and brown fat accumulates in the superior and inferior septal limbi around — but sparing — the thin fibrous fossa ovalis.',
    diagnosticReasoningPathway:
      'Verify classic bilobed dumbbell contour strictly sparing the fossa ovalis -> confirm unobstructed SVC/pulmonary venous inflow -> avoid invasive biopsy or surgery.',
    clinicalManagementImplications:
      'Prevents unnecessary anticoagulation, biopsy, or sternotomy; remember LHIS frequently lights up on **FDG-PET** due to metabolically active brown fat (classic nuclear cardiology trap!).',
    examinationPearl:
      '**LHIS** = **"Dumbbell" IAS (>20 mm) SPARING the Fossa Ovalis** (Benign! Note: **FDG-PET avid** due to brown fat!). **Coumadin Ridge** = Fold between **LAA & LUPV**! **Moderator Band** = **Morphologic RV**!',
    commonExaminationTrap:
      'Misdiagnosing lipomatous hypertrophy of the IAS (especially when FDG-PET positive!) as a cardiac tumour or myxoma.',
    guidelineComparisonNotes:
      'ASE/EACVI chamber and mass imaging consensus documents classify LHIS, crista terminalis, Coumadin ridge, and Chiari network as classic anatomical pseudo-masses.',
    limitationsOfSingleViewOrData:
      'If atypical, Cardiac CT (fat Hounsfield units −50 to −120 HU) or CMR (fat-suppression / chemical-shift India-ink artefact) confirms adipose tissue non-invasively.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoExpansionQuestion({
    num: 8,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'Ultrasound Physics — Pulsed-Wave (PW) Aliasing & Nyquist Limit vs Continuous-Wave (CW) Range Ambiguity',
    category: 'Echocardiography principles',
    subcategory: 'Doppler ultrasound physics',
    difficulty: 'Foundation',
    questionType: 'Pathophysiology and mechanism',
    guidelineFramework: 'International / General',
    patientDemographics: '73-year-old male with calcific aortic stenosis (Vmax 4.5 m/s) undergoing Doppler interrogation',
    medicalHistory: 'Severe calcific AS being evaluated by transthoracic Doppler.',
    clinicalExamination: 'Harsh late-peaking ejection systolic murmur at RUSB.',
    investigations: [{ parameter: 'A5C Doppler comparison', siValue: 'PW Doppler aliases at 1.4 m/s; CW Doppler cleanly displays Vmax 4.5 m/s' }],
    clinicalVignette:
      'When interrogating a 4.5 m/s severe aortic stenosis jet from the apical 5-chamber view, **pulsed-wave (PW) Doppler** exhibits severe **aliasing** (wrapping across the baseline), whereas **continuous-wave (CW) Doppler** cleanly records the full 4.5 m/s peak velocity. What is the **Nyquist limit**, and what fundamental trade-off separates PW from CW Doppler?',
    options: [
      'Nyquist limit = 2 × PRF; PW Doppler measures unlimited velocities without aliasing',
      'Nyquist limit = **PRF / 2** (half the pulse repetition frequency) — **PW Doppler provides exact RANGE RESOLUTION (depth localisation)** at a specific sample gate but **ALIASES** whenever flow velocity exceeds the Nyquist limit (worsened at greater depth & higher transducer frequency!), whereas **CW Doppler measures VERY HIGH VELOCITIES without aliasing** at the cost of **RANGE AMBIGUITY** (recording all velocities along the entire beam line)!',
      'CW Doppler provides superior depth localisation compared with PW Doppler',
      'Increasing transducer frequency (e.g. 2 MHz -> 5 MHz) raises the Nyquist limit and eliminates aliasing',
      'Baseline shifting doubles the true pulse repetition frequency of the ultrasound machine',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Nyquist limit is PRF / 2 (HALF the PRF), and PW Doppler is specifically limited by aliasing!',
      'Correct: PW Doppler = exact depth localisation (range resolution) but aliases above PRF/2 (Nyquist limit); CW Doppler = no aliasing (measures 4.5+ m/s jets) but suffers range ambiguity along the entire scan line!',
      'Incorrect: CW Doppler has ZERO depth localisation (range ambiguity — e.g. overlapping MR and AS jets on the same line!).',
      'Incorrect: Lower transducer frequency (e.g. 2 MHz Pedoff probe!) produces a smaller Doppler frequency shift and ALLOWS HIGHER velocities before aliasing!',
      'Incorrect: Shifting the baseline reallocates display range asymmetrically (up to 2× in one direction), without changing the hardware PRF.',
    ],
    correctAnswerExplanation:
      'Every cardiology fellow must master the **Doppler Equation & Nyquist Limit**:\n• **Doppler shift**: `Δf = (2 · f0 · v · cos θ) / c` (crucial: **`cos 0° = 1.0`** -> keep ultrasound beam **PARALLEL [<20°]** to blood flow! An angle of 60° underestimates true velocity by **50%** [`cos 60° = 0.5`] and pressure gradient by **75%**!).\n• **PW Doppler**: Uses ONE crystal intermittently transmitting/listening -> exact **depth localisation (range resolution)** (essential for LVOT VTI, mitral inflow E/A, pulmonary vein, tissue Doppler e′!), BUT **aliases above Nyquist Limit = PRF / 2**! To reduce aliasing: (1) shift baseline, (2) use **LOWER-frequency probe**, (3) decrease depth/increase PRF, (4) switch to High-PRF PW or **CW Doppler**!\n• **CW Doppler**: Uses TWO crystals continuously transmitting & listening -> **NO aliasing** (essential for AS, MR, TR, VSD high-velocity jets!), BUT **range ambiguity** (cannot tell where along the beam the peak velocity occurred — classic trap: mistaking a high-velocity **MR jet** for an **AS jet** in A5C!).',
    pathophysiology:
      'Sampling a periodic frequency shift fewer than twice per cycle (v > Nyquist = PRF/2) folds high-velocity signals into the opposite direction (aliasing).',
    diagnosticReasoningPathway:
      'Use PW Doppler for low-velocity localised sites (LVOT, MV tips, e′, PV) -> switch to CW Doppler (and non-imaging Pedoff probe from multiple windows: A5C, A3C, RUSB, SSN!) for high-velocity stenotic/regurgitant jets.',
    clinicalManagementImplications:
      'Always differentiate overlapping high-velocity **AS** (starts after IVCT, stops at A2) vs **MR** (holosystolic — starts at MV closure, longer duration, higher velocity ~5–6 m/s) vs **dynamic LVOTO** (late-peaking dagger-shaped!) on CW Doppler.',
    examinationPearl:
      '**Nyquist Limit = PRF / 2**! **PW = Depth Localisation, Aliases**; **CW = No Aliasing, Range Ambiguity**! **Angle Error**: Keep **θ <20°** (at 60°, velocity drops 50% and 4v² gradient drops **75%**!). Use **LOWER-frequency probe** to reduce aliasing!',
    commonExaminationTrap:
      'Trying to measure a 4.5 m/s aortic stenosis peak using PW Doppler or misidentifying a 5.5 m/s holosystolic MR jet on CW Doppler as severe AS.',
    guidelineComparisonNotes:
      'ASE/EACVI 2017 Aortic Stenosis Guidelines mandate multi-window CW Doppler (including dedicated right sternal border Pedoff probe) to achieve θ ≈ 0°.',
    limitationsOfSingleViewOrData:
      'Even CW Doppler will systematically UNDERESTIMATE peak velocity if the beam angle θ exceeds 20° from the true jet axis (cannot overestimate via cos θ <= 1!).',
    guidelineIds: ['ase-eacvi-2017-aortic-stenosis'],
  }),

  buildEchoExpansionQuestion({
    num: 9,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: '2D Ultrasound Artefacts — Acoustic Shadowing, Reverberation (Comet-Tail), Side-Lobe & Mirror-Image Artefacts in Clinical Practice',
    category: 'Echocardiography principles',
    subcategory: 'Ultrasound imaging artefacts',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    patientDemographics: '70-year-old male with mechanical St. Jude mitral prosthesis and suspected paravalvular leak',
    medicalHistory: 'Mechanical bileaflet MVR 6 years ago; mild haemolytic anaemia, dyspnoea.',
    clinicalExamination: 'Crisp metallic clicks, faint systolic murmur.',
    investigations: [{ parameter: 'TTE A4C', siValue: 'Dense black cone obscuring the entire left atrium behind the mechanical mitral prosthesis' }],
    clinicalVignette:
      'On transthoracic apical 4-chamber (A4C) imaging of a patient with a **mechanical mitral valve prosthesis**, a dense jet-black wedge completely obscures the **left atrium** behind the sewing ring, hiding any potential mitral regurgitation or paravalvular leak. What ultrasound artefact causes this blind zone, and how do you **completely overcome it**?',
    options: [
      'Near-field clutter — solved by increasing overall 2D gain to 100%',
      '**Acoustic Shadowing** (caused by nearly 100% reflection/attenuation of ultrasound by dense pyrolytic carbon/metal struts!) — in TTE, the left atrium sits **FARTHER (posterior)** from the apical probe than the mechanical mitral ring, so acoustic shadowing blinds the LA; **perform Transoesophageal Echocardiography (TOE)**, where the oesophageal probe sits directly **behind the left atrium** (imaging the LA FIRST with ZERO shadowing of MR jets!) and also evaluate indirect TTE clues (high E velocity, elevated E-wave VTI/LVOT VTI ratio, dense CW jet from off-axis windows)!',
      'Mirror-image artefact — solved by lowering the Nyquist limit',
      'Refraction double-image artefact — solved by giving IV agitated saline',
      'Side-lobe artefact — solved by switching to M-mode alone',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Turning up gain amplifies noise/reverberations and CANNOT penetrate an acoustic shadow behind a mechanical sewing ring.',
      'Correct: Dense prosthetic metal/calcium reflects/absorbs ultrasound causing **acoustic shadowing** distal to the valve — **TOE** reverses the viewing direction (probe directly behind LA!) to unmask hidden prosthetic MR/PVL and vegetations!',
      'Incorrect: Mirror-image artefact duplicates a structure symmetrically across a strong specular reflector (e.g. pericardium/diaphragm), not a black blind shadow.',
      'Incorrect: Refraction duplicates structures side-by-side (e.g. "double aortic valve" in PSAX), unrelated to prosthetic shadowing.',
      'Incorrect: Side-lobe artefacts create false curved "phantom" linear echoes mimicking an aortic dissection flap inside the aortic root!',
    ],
    correctAnswerExplanation:
      'Knowing the **4 Classic Cardiac Ultrasound Artefacts** saves lives in the echo lab and on boards:\n1. **Acoustic Shadowing**: Black dropout distal to dense reflectors (mechanical valves, calcified MAC, ICD leads). For a **mechanical mitral valve**, TTE shadows the **LA** (hiding MR/vegetations -> **TOE** views from behind the LA cleanly!). Conversely, for a **mechanical aortic valve**, TOE can shadow the anterior annulus -> combine **TTE + TOE**!\n2. **Reverberation / Comet-Tail Artefact**: Multiple evenly spaced parallel ghost lines distal to a metallic ring/wire (moves in lockstep at twice the depth!).\n3. **Side-Lobe / Beam-Width Artefact**: Curved linear ghost echo inside the ascending aorta or LA mimicking an **aortic dissection flap** or thrombus! Differentiator: true dissection flaps stay confined inside the lumen, move independently of the wall, and persist across multiple orthogonal planes + colour Doppler flow separation!\n4. **Mirror-Image Artefact**: False duplicate vessel/chamber appearing equidistant on the far side of a bright specular reflector (pericardium/pleura).',
    pathophysiology:
      'Extreme acoustic impedance mismatch between blood and mechanical pyrolytic carbon/titanium reflects almost all incident ultrasound energy, leaving zero signal to interrogate deeper structures.',
    diagnosticReasoningPathway:
      'Recognise TTE acoustic shadowing behind mechanical MV -> check indirect TTE Doppler clues (high peak E >1.9–2.5 m/s, VTI_PrMV/VTI_LVOT >2.2–2.5!) -> proceed immediately to **TOE** (Class I ASE 2024 Prosthetic Valves)!',
    clinicalManagementImplications:
      'NEVER exclude mechanical mitral regurgitation, paravalvular leak, or prosthetic endocarditis on a shadowed TTE — **TOE is mandatory**!',
    examinationPearl:
      'Prosthetic Shadowing Rule: **TTE shadows the LA behind a mechanical Mitral Valve** -> **TOE sees the LA crystal-clear!** (Hint of hidden mechanical MR on TTE: **High MV E velocity + VTI_MV / VTI_LVOT >2.2–2.5 with SHORT PHT <130 ms**!).',
    commonExaminationTrap:
      'Reporting "no prosthetic mitral regurgitation" on a TTE where the entire left atrium is obscured by mechanical acoustic shadowing.',
    guidelineComparisonNotes:
      'ASE 2024 Prosthetic Valves Guidelines mandate TOE whenever prosthetic MR, paravalvular leak, thrombus, or endocarditis is suspected on shadowed TTE.',
    limitationsOfSingleViewOrData:
      'Even on TOE, anterior aortic root structures behind a mechanical AVR may shadow — TTE and TOE are strictly complementary.',
    guidelineIds: ['ase-2024-prosthetic-valves', 'esc-2023-endocarditis'],
  }),

  buildEchoExpansionQuestion({
    num: 10,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'Ultrasound-Enhancing Agents (Echo Contrast) — Low-Mechanical-Index (<0.3) Physics, Indications & Absolute Contraindications',
    category: 'Echocardiography principles',
    subcategory: 'Contrast echocardiography',
    difficulty: 'Advanced',
    questionType: 'Most appropriate diagnostic test',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '64-year-old obese male with COPD and poor TTE endocardial border definition post-anterior MI',
    medicalHistory: 'Anterior STEMI 5 days ago; COPD, BMI 38 kg/m²; >=3 contiguous LV segments poorly visualised on non-contrast TTE.',
    clinicalExamination: 'BP 120/74 mmHg, HR 72 bpm, distant heart sounds.',
    investigations: [{ parameter: 'Non-contrast TTE', siValue: '4 contiguous LV segments (including entire apex) inadequately visualised' }],
    clinicalVignette:
      'In a post-anterior MI patient with **>=2 contiguous LV segments poorly visualised** on standard TTE, you administer a lipid-encapsulated perfluorocarbon **ultrasound-enhancing agent (UEA / microbubble contrast)** to evaluate LVEF, regional wall motion, and possible **LV apical thrombus**. What **mechanical index (MI)** setting is required for optimal non-destructive microbubble opacification, and what is the **true absolute contraindication** (versus the outdated historical myth about pulmonary hypertension/shunts)?',
    options: [
      'High Mechanical Index (>1.2) continuously; strictly contraindicated in all patients with pulmonary hypertension or right-to-left shunts',
      '**Very LOW Mechanical Index (MI ~0.1–0.3, contrast-specific non-linear pulse-inversion/power-modulation imaging)** so microbubbles oscillate harmonically WITHOUT bursting (high-MI "flash" impulses are used ONLY transiently during myocardial perfusion replenishment!) — and the **ONLY true absolute contraindication is known hypersensitivity/allergy to the agent or polyethylene glycol (PEG)** (previous FDA boxed warnings against pulmonary hypertension and right-to-left shunts were **REMOVED** after massive safety registries proved safety in PH, critical illness, and intracardiac shunts)!',
      'Standard B-mode MI 0.9 with colour Doppler turned on; contraindicated whenever LVEF <35%',
      'Agitated normal saline crosses the pulmonary capillaries identically to lipid microbubbles for LV opacification',
      'UEA contrast is nephrotoxic and contraindicated when eGFR <30 mL/min/1.73 m²',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: High MI (>1.0) immediately DESTROYS microbubbles (causing apical swirling dropout!), and FDA removed PH and R-to-L shunt contraindications years ago!',
      'Correct: Low MI (~0.1–0.3) preserves microbubble oscillation for crisp LV opacification (class I when >=2 contiguous segments are poorly seen!), non-nephrotoxic (exhaled via lungs!), and the ONLY absolute contraindication is hypersensitivity/PEG allergy!',
      'Incorrect: LVEF <35% is a prime INDICATION (not contraindication!) for contrast LVEF/thrombus evaluation.',
      'Incorrect: Agitated saline bubbles (~20–50 µm) are trapped in pulmonary capillaries and NEVER cross into the left heart (unless a right-to-left shunt exists!) — only engineered 1–4 µm microbubbles cross to opacify the LV!',
      'Incorrect: Echo microbubble contrast is 100% NON-nephrotoxic (inert gas is simply exhaled through the lungs!) — safe in dialysis/severe CKD!',
    ],
    correctAnswerExplanation:
      '**Ultrasound-Enhancing Agents (UEAs)** (e.g. Lumason/SonoVue, Definity, Optison — 1–4 µm inert gas microbubbles) are **Class I indicated** whenever **>=2 contiguous LV segments** are poorly visualised at rest or stress, to rule out **LV apical thrombus** or **apical HCM/non-compaction**, and to enhance weak CW Doppler signals!\n• **Physics**: Switch to **low-MI (<0.2–0.3) contrast-specific presets**! High MI (>0.8–1.2) shatters microbubbles right near the probe (creating artificial **"apical swirling"** dropout — fix by lowering MI or moving focus to apex!).\n• **Safety**: **ZERO nephrotoxicity** (gas exhaled by lungs; safe in ESRD!). Rare anaphylactoid/CARPA reactions (~1:10,000, especially with **PEG allergy** -> keep resuscitation cart ready!). **Historical PH and R-to-L shunt contraindications have been REMOVED** by the FDA/ASE!',
    pathophysiology:
      'Low-MI ultrasound induces non-linear harmonic resonance of 1–4 µm transpulmonary microbubbles, selectively brightening the blood pool against dark non-resonant myocardium and dark avascular LV thrombus.',
    diagnosticReasoningPathway:
      'Identify >=2 poorly seen LV segments or suspected apical thrombus -> switch to contrast preset (MI 0.15–0.25) -> infuse/bolus UEA -> assess crisp endocardial borders and dark filling defects (thrombus).',
    clinicalManagementImplications:
      'Dramatically improves LVEF accuracy (matching CMR closely!), doubles LV thrombus detection sensitivity, and rescues technically difficult ICU/obese/COPD studies safely without renal risk.',
    examinationPearl:
      '**Echo UEA Contrast**: **Indicated when >=2 contiguous LV segments poorly seen**; Use **LOW MI (0.1–0.3)** (High MI bursts bubbles -> apical swirling!); **ZERO nephrotoxicity**; **ONLY true absolute contraindication = Hypersensitivity / PEG allergy** (PH & shunt bans REMOVED)!',
    commonExaminationTrap:
      'Withholding echo microbubble contrast in a dialysis patient or a patient with pulmonary hypertension due to outdated myths about nephrotoxicity or PH contraindication.',
    guidelineComparisonNotes:
      'ASE 2018 Ultrasound-Enhancing Agents Guidelines and 2020 ASE Stress Echo Guidelines endorse UEA use whenever >=2 segments are suboptimally visualised.',
    limitationsOfSingleViewOrData:
      'Contrast-enhanced LVEF values are slightly higher (~2–4%) and LV volumes larger (~10–20 mL, closer to CMR!) than non-contrast 2D TTE because trabeculations are properly excluded.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'ase-2020-stress-echo'],
  }),

  buildEchoExpansionQuestion({
    num: 11,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'Agitated Saline ("Bubble") Study Interpretation — Early (<=3 Beats) Intracardiac Shunt (PFO/ASD) vs Late (>=5 Beats) Intrapulmonary Shunt (AVM / Hepatopulmonary Syndrome)',
    category: 'Adult congenital heart disease',
    subcategory: 'Contrast bubble study shunt localisation',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '46-year-old male with cirrhosis, platypnoea-orthodeoxia, and resting SpO2 88% upright',
    medicalHistory: 'Child-Pugh C cirrhosis with worsening hypoxaemia upon sitting upright (improves supine); evaluated for right-to-left shunt.',
    clinicalExamination: 'Spider naevi, digital clubbing, SpO2 94% supine dropping to 88% upright.',
    investigations: [{ parameter: 'Agitated saline bubble study', siValue: 'Dense microbubbles opacify RA/RV -> ZERO bubbles in LA for 4 beats -> shower of bubbles enters LA via pulmonary veins at Beat 6' }],
    clinicalVignette:
      'During a right-arm agitated saline bubble study, dense microbubbles opacify the right atrium and right ventricle immediately; **ZERO bubbles appear in the left atrium during the first 4 cardiac cycles**, and then on **cardiac cycle 6** a dense shower of bubbles streams into the left atrium directly from the **pulmonary veins**. What is the anatomical localisation of this right-to-left shunt?',
    options: [
      'Patent foramen ovale (PFO) with transient Valsalva opening',
      'Large ostium secundum atrial septal defect',
      '**Intrapulmonary right-to-left shunt** (here **Hepatopulmonary Syndrome** in cirrhosis, or **pulmonary arteriovenous malformation [PAVM / HHT]**!) — microbubbles appearing in the left heart **LATE (>=4–6 cardiac cycles after RA opacification)** and entering visibly via the **pulmonary veins** indicate transpulmonary capillary bypass, whereas **intracardiac shunts (PFO/ASD)** cross directly across the interatrial septum **EARLY (within <=3 cardiac cycles)** (especially on **Valsalva release** when RA pressure transiently exceeds LA pressure)!',
      'Persistent left superior vena cava draining into the coronary sinus',
      'Normal physiological transpulmonary transit of agitated saline',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: PFO shunts bubbles directly across the IAS EARLY (<=3 beats after RA opacification), provoked specifically on Valsalva RELEASE!',
      'Incorrect: ASD produces early (<=3 beats) direct trans-septal crossing (and negative contrast washout in the RA from left-to-right flow).',
      'Correct: Late appearance (>=4–6 beats) entering via the pulmonary veins is pathognomonic for an **intrapulmonary shunt** (Hepatopulmonary Syndrome in cirrhosis with platypnoea-orthodeoxia, or PAVM)!',
      'Incorrect: PLSVC is diagnosed by **LEFT-arm** agitated saline opacifying the **dilated coronary sinus FIRST** before the RA!',
      'Incorrect: Agitated saline bubbles are too large (>20 µm) to cross normal pulmonary capillaries — any left-heart appearance is abnormal!',
    ],
    correctAnswerExplanation:
      'Mastering **Agitated Saline ("Bubble") Study** timing & injection-site pearls is high-yield across cardiology boards:\n• **Early (<=3 cardiac cycles)** crossing the IAS -> **Intracardiac Shunt (PFO / ASD)**! Crucial manoeuvre for PFO: instruct the patient to **RELEASE Valsalva** right as bubbles hit the RA (transient surge in systemic venous return spikes RA > LA pressure, bowing the septum leftward and popping the PFO open! If femoral/IVC flow preferentially hits the fossa ovalis via a Eustachian valve, femoral vein injection increases sensitivity!).\n• **Late (>=4–6 cardiac cycles)** entering from the **pulmonary veins** -> **Intrapulmonary Shunt** (**Hepatopulmonary Syndrome** in cirrhosis with platypnoea-orthodeoxia, or **Pulmonary AVM** in Hereditary Haemorrhagic Telangiectasia [Osler-Weber-Rendu]!).\n• **LEFT-Arm Injection** opacifying a **dilated coronary sinus BEFORE the RA** -> **Persistent Left SVC (PLSVC)**! (Bonus: if left-arm bubbles go straight into the **LA** -> **Unroofed Coronary Sinus**!).',
    pathophysiology:
      'Dilated precapillary pulmonary vascular shunts in hepatopulmonary syndrome allow oversized (>20 µm) saline microbubbles to bypass normal 8 µm alveolar capillaries, arriving in the LA via pulmonary veins after a 4–6 beat pulmonary transit delay.',
    diagnosticReasoningPathway:
      'Count exact cardiac cycles from complete RA opacification to first LA bubbles -> trace point of LA entry (IAS vs pulmonary veins) -> correlate with liver disease / telangiectasias / cryptogenic stroke.',
    clinicalManagementImplications:
      'Avoids futile PFO device closure in a patient whose hypoxaemia is actually driven by hepatopulmonary syndrome (definitive cure = liver transplantation!) or PAVM (percutaneous coil embolisation!).',
    examinationPearl:
      'Bubble Study Timing: **<=3 Beats (Valsalva Release, IAS)** = **Intracardiac (PFO/ASD)**; **>=4–6 Beats (Pulmonary Veins)** = **Intrapulmonary (HPS / PAVM)**; **Left-Arm -> Coronary Sinus First** = **PLSVC**!',
    commonExaminationTrap:
      'Diagnosing a PFO because bubbles eventually appeared in the left atrium at beat 6 without checking cycle timing and pulmonary venous entry.',
    guidelineComparisonNotes:
      'ASE Guidelines for Contrast and ACHD Imaging standardise the <=3-beat vs >=4–6-beat cutoffs and Valsalva-release provocation protocol.',
    limitationsOfSingleViewOrData:
      'A tiny PFO can occasionally appear late if Valsalva timing was poor, and a massive high-flow PAVM can rarely appear at beat 3–4 — always verify anatomical entry site (IAS vs pulmonary veins) on TOE if uncertain.',
    guidelineIds: ['esc-2020-achd', 'ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoExpansionQuestion({
    num: 12,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: '17-Segment LV Coronary Territory Model — Assigning Wall Motion Abnormalities Across LAD, RCA & LCx in A4C, A2C & A3C',
    category: 'Chronic coronary syndromes',
    subcategory: '17-segment LV coronary distribution',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '62-year-old male undergoing resting & stress TTE for exertional angina',
    medicalHistory: 'Exertional chest pain; rest TTE shows basal-to-mid inferior and inferoseptal hypokinesis.',
    clinicalExamination: 'BP 132/80 mmHg, HR 68 bpm, normal cardiac exam.',
    investigations: [{ parameter: 'Regional wall motion', siValue: 'Hypokinesis of basal/mid inferior wall (A2C) and basal/mid inferoseptum (A4C); preserved anteroseptum and apex' }],
    clinicalVignette:
      'Using the standardised **ASE/EACVI 17-segment left ventricular model** (6 basal, 6 mid, 4 apical, 1 apical cap), a patient exhibits new inducible hypokinesis strictly confined to the **basal and mid INFERIOR wall (A2C)** and **basal and mid INFEROSEPTUM (A4C)** while the anterior wall, anteroseptum, and true apex thicken normally. Which coronary artery is classically assigned to these exact segments?',
    options: [
      'Left anterior descending (LAD) artery',
      'First diagonal branch (D1) of the LAD',
      '**Right Coronary Artery (RCA)** (in a right-dominant heart) — supplying the **basal/mid inferior wall, basal/mid inferoseptum, and right ventricular free wall**; by contrast, the **LAD** supplies the **anterior wall, anteroseptum, apical septum, and LV apex**, and the **LCx** supplies the **anterolateral and inferolateral walls**!',
      'Isolated left main ostium without anterior involvement',
      'High obtuse marginal branch exclusively',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: The LAD supplies the ANTERIOR wall (A2C), ANTEROSEPTUM (PLAX/A3C), APICAL septum, and APEX!',
      'Incorrect: D1 supplies the anterolateral / anterior wall, not the basal inferoseptum and inferior wall.',
      'Correct: In standard right-dominant anatomy (85%), the RCA supplies the basal/mid inferior wall (A2C) and basal/mid inferoseptum (A4C)!',
      'Incorrect: Left main disease involves LAD + LCx territories (anterior, anteroseptal, and lateral walls).',
      'Incorrect: Obtuse marginal branches (LCx) supply the anterolateral (A4C) and inferolateral (PLAX/A3C) walls.',
    ],
    correctAnswerExplanation:
      'Every echocardiographer must memorise the **17-Segment Model (6 basal + 6 mid + 4 apical + 1 apex)** and which two opposing walls appear in each apical view:\n• **Apical 4-Chamber (A4C)**: **Inferoseptum** (basal/mid = **RCA**; apical septum = **LAD**) vs **Anterolateral wall** (**LCx**).\n• **Apical 2-Chamber (A2C)**: **Inferior wall** (**RCA**) vs **Anterior wall** (**LAD**).\n• **Apical 3-Chamber (A3C / PLAX)**: **Anteroseptum** (**LAD**) vs **Inferolateral (posterior) wall** (**LCx/RCA**).\nRemember: **Wall Motion Score Index (WMSI)** = Sum of segment scores (1 = normal, 2 = hypokinetic, 3 = akinetic, 4 = dyskinetic) ÷ number of visualised segments (**Normal = 1.0**; >1.7 predicts major post-MI HF/mortality!).',
    pathophysiology:
      'In right-dominant coronary circulation (~85%), the posterior descending artery (PDA) arising from the RCA perfuses the basal/mid inferior wall and posterior third of the septum (inferoseptum).',
    diagnosticReasoningPathway:
      'Map each abnormal wall across A4C (inferoseptum vs anterolateral), A2C (inferior vs anterior), and A3C (anteroseptum vs inferolateral) -> assign vascular territory -> compute WMSI.',
    clinicalManagementImplications:
      'Accurate territorial mapping identifies culprit ischemia on stress echo and correlates with ECG and coronary angiography.',
    examinationPearl:
      'Apical Views Wall Map: **A4C = Inferoseptum (RCA) + Anterolateral (LCx)**; **A2C = Inferior (RCA) + Anterior (LAD)**; **A3C/PLAX = Anteroseptum (LAD) + Inferolateral (LCx)**! **Apex = ALWAYS LAD**!',
    commonExaminationTrap:
      'Confusing the septum in A4C (INFEROseptum = RCA basal/mid!) with the septum in PLAX/A3C (ANTEROseptum = LAD!).',
    guidelineComparisonNotes:
      'ASE/EACVI 2015 Chamber Quantification and 2020 ASE Stress Echo Guidelines standardise the 17-segment (and 16-segment echo) model and WMSI scoring.',
    limitationsOfSingleViewOrData:
      'Coronary dominance varies (~15% left-dominant or co-dominant, and wrap-around LAD supplies apical inferior wall), creating overlap in the inferolateral and apical inferior segments.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'ase-2020-stress-echo'],
  }),

  buildEchoExpansionQuestion({
    num: 13,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'Right Ventricular-Focused Apical 4-Chamber View — Why Standard A4C Underestimates RV Size & Mandatory RV Basal/Mid/Length Cutoffs',
    category: 'Pulmonary hypertension',
    subcategory: 'RV-focused apical imaging',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '51-year-old female with systemic sclerosis undergoing annual PAH screening TTE',
    medicalHistory: 'Limited cutaneous systemic sclerosis (anti-centromere positive); annual screening echo for PAH.',
    clinicalExamination: 'BP 118/72 mmHg, HR 74 bpm, clear lungs.',
    investigations: [{ parameter: 'RV-focused A4C dimensions', siValue: 'RV basal diameter 45 mm (>41 mm), RV mid diameter 38 mm (>35 mm), RV FAC 31% (<35%)' }],
    clinicalVignette:
      'To accurately measure **RV linear dimensions, RV fractional area change (FAC), and RV free-wall longitudinal strain**, the **2015 ASE/EACVI & 2025 ASE Right Heart Guidelines** mandate acquiring a dedicated **RV-focused A4C view** rather than measuring off the standard LV A4C view. How is the **RV-focused A4C view** obtained, and what are the exact upper-limit-of-normal cutoffs for **RV basal diameter** and **RV mid-cavity diameter**?',
    options: [
      'Shift the probe medially toward the sternum to cut off the RV apex; normal RV basal diameter is <=52 mm',
      '**Move the transducer laterally from standard A4C and rotate gently to place the LV apex centred at the top of the sector while MAXIMISING the RV basal dimension and displaying the entire RV free wall cleanly without foreshortening** — abnormal enlargement cutoffs are **RV basal diameter >41 mm**, **RV mid-cavity diameter >35 mm**, and **RV longitudinal length >83 mm** (and **RV FAC <35%** indicates RV systolic dysfunction)!',
      'Use only the parasternal long-axis view to measure RV basal diameter and FAC',
      'Normal RV FAC cutoff is <55% identically to LVEF',
      'RV free-wall strain includes all three septal segments in its calculation',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Shifting medially foreshortens the RV and cuts across the RVOT, grossly altering RV width; >41 mm (not 52 mm) is abnormal for RV base!',
      'Correct: RV-focused A4C maximises RV basal diameter while keeping the LV apex at the top without foreshortening; cutoffs are RV base >41 mm, RV mid >35 mm, RV length >83 mm, and RV FAC <35%!',
      'Incorrect: PLAX only measures the RVOT proximal diameter (normal <=30 mm), NEVER RV basal/mid A4C dimensions or FAC.',
      'Incorrect: Normal RV FAC is >=35% (NOT 55% — do not confuse RV FAC with LVEF!).',
      'Incorrect: RV free-wall longitudinal strain (RV-FWLS, abnormal worse than −20%) averages ONLY the 3 RV free-wall segments (excluding the shared interventricular septum!).',
    ],
    correctAnswerExplanation:
      'Because the crescentic right ventricle wraps anteriorly around the LV, even slight transducer rotation in standard A4C drastically changes apparent RV width! Therefore, **ASE 2015 & 2025 Right Heart Guidelines** require a dedicated **RV-focused A4C view** (maximising RV basal width while keeping LV apex centred and unforeshortened) for ALL quantitative RV metrics:\n• **RV Basal Diameter**: **>41 mm** = dilated\n• **RV Mid-Cavity Diameter**: **>35 mm** = dilated\n• **RV Length**: **>83 mm** = dilated\n• **RV Wall Thickness (subcostal end-diastole)**: **>5 mm** = RV hypertrophy!\n• **RV Systolic Function Cutoffs**: **TAPSE <17 mm**, **TDI S′ <9.5 cm/s**, **RV FAC <35%**, **RV Free-Wall Strain worse than −20%**, **3D RVEF <45%**!',
    pathophysiology:
      'Complex crescentic RV geometry means oblique off-axis standard A4C cuts systematically underestimate true maximal RV transverse dimensions and clip the RV free wall.',
    diagnosticReasoningPathway:
      'Acquire dedicated RV-focused A4C -> measure basal (>41 mm) & mid (>35 mm) at end-diastole -> trace end-diastolic & end-systolic RV areas for FAC (<35% abnormal) -> measure TAPSE (<17 mm), S′ (<9.5 cm/s), and RV-FWLS (>−20%).',
    clinicalManagementImplications:
      'Early detection of RV dilation/dysfunction in systemic sclerosis, PAH, CTEPH, or severe TR guides timely right heart catheterisation and therapy escalation.',
    examinationPearl:
      'RV Cutoffs to Memorise (ASE 2025): **Base >41 mm, Mid >35 mm, Wall >5 mm**; **TAPSE <17 mm, S′ <9.5 cm/s, FAC <35%, RV-FWLS >−20%, 3D RVEF <45%**!',
    commonExaminationTrap:
      'Measuring RV basal diameter in a standard LV-focused A4C view (or confusing the 35% RV FAC cutoff with a 50% LVEF cutoff).',
    guidelineComparisonNotes:
      'ASE 2025 Right Heart Guidelines reaffirm RV-focused A4C acquisition and highlight 3D RVEF (<45%) and RV-FWLS (worse than −20%) for detecting subclinical RV dysfunction.',
    limitationsOfSingleViewOrData:
      'Because the RV has 3 distinct compartments (inflow, trabeculated apex, outflow), 3D TTE or CMR is the gold standard for true RV volumes and RVEF.',
    guidelineIds: ['ase-2025-right-heart-ph', 'ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoExpansionQuestion({
    num: 14,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'Aortic Root Measurement Convention — Leading-Edge-to-Leading-Edge in End-Diastole (Echo) vs Inner-Edge-to-Inner-Edge (CT/CMR)',
    category: 'Aortic diseases',
    subcategory: 'Aortic root measurement standards',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '36-year-old male with Marfan syndrome undergoing annual aortic root surveillance',
    medicalHistory: 'Confirmed FBN1 pathogenic variant; prior root diameter 46 mm; surgical threshold 50 mm (or 45 mm with risk factors).',
    clinicalExamination: 'Tall marfanoid habitus, pectus excavatum, BP 116/70 mmHg on losartan + bisoprolol.',
    investigations: [{ parameter: 'PLAX aortic root', siValue: 'Sinuses of Valsalva measured at 48 mm (leading-edge-to-leading-edge in end-diastole)' }],
    clinicalVignette:
      'In a 36-year-old man with **Marfan syndrome** whose prophylactic aortic root surgery threshold depends on 2–3 mm serial precision, what is the **standard ASE/EACVI adult TTE convention** for measuring the **sinuses of Valsalva, sinotubular junction, and proximal ascending aorta** in PLAX, and how does it differ from **aortic annulus measurement** and **CT/CMR conventions**?',
    options: [
      'Measure outer-edge-to-outer-edge in mid-systole on TTE, identical to CT/CMR',
      'Adult TTE measures the **sinuses of Valsalva, STJ, and ascending aorta** using **LEADING-EDGE-TO-LEADING-EDGE (L-L) in END-DIASTOLE** perpendicular to the long axis (yielding measurements ~2–3 mm LARGER than inner-edge-to-inner-edge!) — EXCEPT the **aortic annulus**, which is measured **INNER-EDGE-TO-INNER-EDGE (I-I) in MID-SYSTOLE**! By contrast, **ECG-gated CT/CMR** uses **INNER-EDGE-TO-INNER-EDGE (or outer-to-outer explicitly specified) perpendicular double-oblique planes**, so always match the exact same modality & convention for serial growth tracking!',
      'Measure the aortic annulus in end-diastole leading-edge-to-leading-edge',
      'Always use M-mode through the aortic valve instead of 2D PLAX for Marfan surveillance',
      'Paediatric and adult TTE use identical leading-edge-to-leading-edge end-diastolic measurements for all segments',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Adult TTE uses leading-edge-to-leading-edge in END-DIASTOLE for the sinuses/STJ/ascending aorta (NOT mid-systole outer-to-outer)!',
      'Correct: Adult TTE = **Leading-edge-to-leading-edge (L-L) in END-DIASTOLE** for sinuses/STJ/ascending aorta (and **Inner-to-inner in MID-SYSTOLE** for the aortic annulus!); CT/CMR double-oblique measurements differ by ~2–3 mm so serial comparison must stay modality-consistent!',
      'Incorrect: The aortic annulus (for LVOT/AVA continuity & TAVI sizing) is measured **INNER-TO-INNER in MID-SYSTOLE** (when the annulus is maximally expanded)!',
      'Incorrect: M-mode misses asymmetric sinus dilation (often underestimating true maximal root diameter by 2–4 mm) — 2D PLAX + cross-sectional CT/CMR is mandatory!',
      'Incorrect: Paediatric echo guidelines use inner-edge-to-inner-edge in mid-systole, whereas ADULT ASE/EACVI echo uses L-L in end-diastole!',
    ],
    correctAnswerExplanation:
      'Surgical decisions in **Marfan syndrome (50 mm, or 45 mm with family history of dissection / growth >=3 mm/year / severe AR)**, **Loeys-Dietz (40–45 mm)**, and **bicuspid aortopathy (55 mm, or 50 mm with risk factors)** hinge on **2–3 mm accuracy**! Know the exact **ASE/EACVI 2015** conventions:\n• **Adult TTE Sinuses of Valsalva, STJ, Ascending Aorta**: **Leading-Edge-to-Leading-Edge (L-L) in END-DIASTOLE** (perpendicular to the long axis of the aorta).\n• **Adult TTE Aortic Annulus / LVOT**: **Inner-Edge-to-Inner-Edge (I-I) in MID-SYSTOLE** (at maximal leaflet opening!).\n• **CT / CMR**: True **double-oblique** cross-sectional sinus-to-sinus or cusp-to-commissure (typically **inner-to-inner** in end-diastole) — because L-L includes the anterior wall thickness (~2–3 mm), **NEVER compare a TTE L-L measurement directly against a CT I-I measurement to claim "3 mm/year rapid growth"**!',
    pathophysiology:
      'Fibrillin-1 deficiency weakens aortic medial elastic lamellae, causing pear-shaped ("annuloaortic ectasia") sinus dilation whose dissection risk rises sharply above 45–50 mm.',
    diagnosticReasoningPathway:
      'Optimise high-PLAX view -> freeze at end-diastole (onset of QRS) -> measure perpendicular L-L at sinuses, STJ, ascending aorta -> corroborate any root >=45 mm or asymmetry with ECG-gated CT/CMR.',
    clinicalManagementImplications:
      'Prevents false "rapid growth >=3 mm/year" surgical referrals caused solely by switching between TTE (L-L) and CT/CMR (I-I) conventions.',
    examinationPearl:
      'Adult TTE Aorta Convention (ASE 2015): **Sinuses / STJ / Ascending Aorta = Leading-Edge-to-Leading-Edge in END-DIASTOLE**; **Aortic Annulus / LVOT = Inner-Edge-to-Inner-Edge in MID-SYSTOLE**!',
    commonExaminationTrap:
      'Measuring the aortic root in mid-systole inner-to-inner and misreporting apparent shrinkage, or mistaking a 2–3 mm TTE-vs-CT convention difference for rapid aneurysm growth.',
    guidelineComparisonNotes:
      'ASE/EACVI 2015 Chamber Quantification and ESC/ACC Aortic Guidelines emphasise side-by-side image re-measurement using consistent conventions before prophylactic root surgery.',
    limitationsOfSingleViewOrData:
      'PLAX only views two of the three sinuses (RCC and NCC) — asymmetric dilatation of the third sinus can be missed without ECG-gated CT or CMR!',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-eacts-2025-vhd'],
  }),
];
