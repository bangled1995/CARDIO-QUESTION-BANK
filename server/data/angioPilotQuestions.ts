/**
 * Phase 5A: Protected Server-Side 30-Item Coronary Angiography & Interventional Cardiology Pilot Question Bank
 *
 * CRITICAL SECURITY RULE:
 * This file resides exclusively under server/data/ and MUST NEVER be imported by any file in src/.
 * This prevents correct answers, diagnostic titles, and explanations from appearing in the
 * compiled client JavaScript bundle (dist/assets/*.js).
 *
 * Distribution (Section 25 & Section 26):
 * - Total authored pilot items: 30 (blueprint target = 100; do NOT generate all 100 in Phase 5A)
 *   - 10 Angiographic Anatomy & Interpretation (5 media-free anatomy/projection/lesion + 5 linked to authentic clinical media, of which 2 are honest incomplete_template drafts awaiting specialist frame/annotation confirmation)
 *   - 10 Constructed Coronary Physiology & QCA/IVUS Numerical Items (all using ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE and verified against src/utils/angioCalculations.ts)
 *   - 10 Guideline-Based PCI, Antithrombotic & Revascularisation Items (citing verified ESC / ACC-AHA / EAPCI / EBC / ARC-HBR guidelines & landmark trials)
 * - Difficulty balance: 5 Foundation, 15 Advanced, 10 Specialist / Board Examination
 * - Answer key balance: 6 each of A(0), B(1), C(2), D(3), E(4)
 * - Publication state: ALL 30 strictly workflowStatus: 'Draft', published: false (0 published)
 */

import {
  ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
  type AngioPilotQuestionRecord,
} from '../../src/types/angiography.ts';

const NOW_ISO = '2026-12-01T00:00:00.000Z';

function buildDraftMeta(overrides: Partial<AngioPilotQuestionRecord>): AngioPilotQuestionRecord {
  return {
    id: '',
    modality: 'angio',
    learnerSafeCode: '',
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    category: 'Coronary Artery Disease & Interventional Cardiology',
    subcategory: 'Coronary Angiography & PCI',
    difficulty: 'Advanced',
    questionType: 'Most appropriate clinical decision',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    mediaBasedQuestion: false,
    linkedAngioCaseId: null,
    linkedAngioCaseCode: null,
    mediaCalibrationStatus: 'not_applicable',
    diagnosticTitle: '',
    clinicalVignette: '',
    scenarioDisclosure:
      'Constructed educational cardiology scenario for board-level preparation; not an identifiable clinical record.',
    options: ['', '', '', '', ''],
    correctIndex: 0,
    correctAnswerExplanation: '',
    incorrectOptionExplanations: { '0': '', '1': '', '2': '', '3': '', '4': '' },
    pathophysiology: '',
    clinicalManagementImplications: '',
    examinationPearl: '',
    commonExaminationTrap: '',
    guidelineReferences: [],
    trialReferenceIds: [],
    attributionRevealsDiagnosis: false,
    examinationSuitability: 'exam_eligible_pending_specialist_review',
    draftCompletenessStatus: 'complete_draft',
    requiresVisualFrameVerification: false,
    specialistVisualVerified: false,
    workflowStatus: 'Draft',
    published: false,
    version: 1,
    approvalHistory: [
      {
        timestampIso: NOW_ISO,
        actor: 'system_phase5a_authoring',
        fromStatus: 'Draft',
        toStatus: 'Draft',
        note: 'Initial Phase 5A pilot draft created; strictly unpublished pending specialist interventional review.',
      },
    ],
    createdBy: 'system_phase5a_authoring',
    createdAtIso: NOW_ISO,
    updatedAtIso: NOW_ISO,
    ...overrides,
  };
}

export const ANGIO_PILOT_QUESTIONS: AngioPilotQuestionRecord[] = [
  // =========================================================================
  // SECTION A: 10 ANGIOGRAPHIC ANATOMY & INTERPRETATION ITEMS (q_001 - q_010)
  // =========================================================================

  // 001 — Foundation, correctIndex 0, media-free projection anatomy
  buildDraftMeta({
    id: 'cardio_angio_q_001',
    learnerSafeCode: 'ANGIO-Q-001',
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    difficulty: 'Foundation',
    questionType: 'Most appropriate angiographic projection',
    diagnosticTitle: 'Spider View (LAO Caudal) for Distal Left Main Bifurcation',
    clinicalVignette:
      'A 66-year-old man with exertional angina undergoes invasive diagnostic coronary angiography. On initial RAO cranial acquisition, the distal left main coronary artery bifurcation and proximal left circumflex ostium are heavily overlapped and foreshortened. Which standard fluoroscopic projection best opens the distal left main bifurcation, proximal LAD, and proximal LCx simultaneously?',
    options: [
      'LAO 45° / Caudal 30° ("Spider" view)',
      'RAO 30° / Cranial 25°',
      'LAO 30° straight (0° cranio-caudal)',
      'AP straight (0° / 0°)',
      'RAO 30° straight (0° cranio-caudal)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The LAO 45° / Caudal 30° ("Spider") projection looks directly up into the left main bifurcation, separating the proximal LAD (coursing upward/rightward) from the proximal LCx (coursing leftward/inferiorly) and exposing ostial bifurcation disease without overlap.',
    incorrectOptionExplanations: {
      '0': 'Correct — LAO caudal is the gold-standard projection for distal LMCA trifurcation/bifurcation and proximal LAD/LCx ostia.',
      '1': 'RAO cranial elongates the mid-to-distal LAD and diagonal branches while overlapping the proximal LCx and distal LMCA.',
      '2': 'Straight LAO is primarily used for the proximal and mid right coronary artery (C-shaped profile), not the LMCA bifurcation.',
      '3': 'AP straight is useful for ostial LMCA evaluation and overall vessel survey but foreshortens the bifurcation.',
      '4': 'Straight RAO evaluates the mid-RCA and left ventricular anterior/inferior walls rather than opening the LMCA bifurcation.',
    },
    pathophysiology:
      'Because the distal left main splits in an anterior-posterior and inferior-superior plane, viewing from left-anterior-oblique with caudal angulation aligns the fluoroscopic beam perpendicular to the carina.',
    clinicalManagementImplications:
      'Missing ostial LCx or distal LMCA plaque due to inadequate caudal angulation risks under-sizing stents or misclassifying Medina bifurcation anatomy.',
    examinationPearl:
      'Remember the two classic LMCA/proximal-LCx caudal views: LAO Caudal ("Spider") opens the distal LMCA bifurcation; RAO Caudal elongates the LCx and obtuse marginals.',
    commonExaminationTrap:
      'Confusing LAO Cranial (which opens LAD/diagonal and RCA crux) with LAO Caudal (Spider view for distal LMCA bifurcation).',
    guidelineReferences: [
      {
        guidelineId: 'ebc-2024-bifurcation-18th',
        title: '18th EBC Consensus on Coronary Bifurcation Stenting (2024)',
        organization: 'EBC',
        year: '2024',
        citationNote: 'Optimal viewing angles for LMCA and coronary bifurcation assessment.',
      },
    ],
  }),

  // 002 — Foundation, correctIndex 1, media-free coronary dominance
  buildDraftMeta({
    id: 'cardio_angio_q_002',
    learnerSafeCode: 'ANGIO-Q-002',
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    difficulty: 'Foundation',
    questionType: 'Anatomical classification',
    diagnosticTitle: 'Definition of Coronary Arterial Dominance',
    clinicalVignette:
      'During diagnostic angiography in a 58-year-old woman, selective left coronary injection demonstrates a large left circumflex artery giving rise to the posterior descending artery (PDA) and posterolateral ventricular branches, whereas the right coronary artery is small and terminates along the acute margin before reaching the crux. How is coronary dominance classified?',
    options: [
      'Right-dominant circulation',
      'Left-dominant circulation',
      'Co-dominant (balanced) circulation',
      'Super-dominant right coronary circulation',
      'Indeterminate without left ventriculography',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Coronary arterial dominance is defined strictly by which epicardial artery crosses the crux of the heart to supply the posterior descending artery (PDA) and posterolateral ventricular branches. When both arise from the LCx, the circulation is left-dominant (~8–10% of patients).',
    incorrectOptionExplanations: {
      '0': 'Right dominance (~80–85%) requires the RCA to supply the PDA and posterolateral branches.',
      '1': 'Correct — the LCx supplies both PDA and posterolateral branches, defining left dominance.',
      '2': 'Co-dominance (~7–8%) occurs when the RCA gives rise to the PDA while the LCx supplies the posterolateral branches.',
      '3': 'Super-dominant RCA describes an unusually large RCA supplying lateral territory when the LCx is rudimentary.',
      '4': 'Coronary dominance is an angiographic coronary anatomy definition and does not require ventriculography.',
    },
    pathophysiology:
      'In left-dominant circulation, the left coronary system supplies nearly the entire left ventricular myocardium including the inferior wall and AV nodal artery (typically from the distal LCx).',
    clinicalManagementImplications:
      'Proximal LCx or left main occlusion in a left-dominant system places a substantially larger myocardial mass at risk and increases procedural haemodynamic risk during PCI.',
    examinationPearl:
      'Dominance is determined by the origin of the PDA and PLV branches at the crux — never by the relative calibre of the LAD.',
    commonExaminationTrap:
      'Assuming dominance refers to whichever artery supplies the greatest total LV mass (the LAD supplies the most mass in almost everyone, yet does not define dominance).',
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Anatomical risk stratification and coronary dominance.',
      },
    ],
  }),

  // 003 — Foundation, correctIndex 2, media-free TIMI flow grading
  buildDraftMeta({
    id: 'cardio_angio_q_003',
    learnerSafeCode: 'ANGIO-Q-003',
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Lesion morphology & TIMI flow',
    difficulty: 'Foundation',
    questionType: 'Angiographic flow grading',
    diagnosticTitle: 'TIMI Grade 2 Antegrade Flow Recognition',
    clinicalVignette:
      'Following wire passage and balloon pre-dilatation of an occluded right coronary artery in a patient with inferior STEMI, repeat angiography shows that contrast enters and completely opacifies the entire distal arterial bed, but both filling and clearance of contrast are visibly slower than in the adjacent left coronary vessels. Which TIMI flow grade does this represent?',
    options: ['TIMI 0', 'TIMI 1', 'TIMI 2', 'TIMI 3', 'Rentrop grade 2'],
    correctIndex: 2,
    correctAnswerExplanation:
      'TIMI grade 2 ("partial perfusion") is defined as complete opacification of the distal coronary bed beyond the culprit lesion, but with delayed entry and/or delayed clearance compared with normal reference coronary arteries.',
    incorrectOptionExplanations: {
      '0': 'TIMI 0 represents complete absence of antegrade contrast flow beyond the point of occlusion.',
      '1': 'TIMI 1 ("penetration without perfusion") shows contrast passing beyond the obstruction but failing to opacify the entire distal bed.',
      '2': 'Correct — complete distal opacification with sluggish filling/washout defines TIMI 2 flow.',
      '3': 'TIMI 3 requires brisk, prompt complete opacification and rapid clearance comparable to normal vessels.',
      '4': 'Rentrop grading (0–3) classifies retrograde collateral filling of an occluded vessel, not antegrade epicardial perfusion.',
    },
    pathophysiology:
      'Persistent TIMI 2 flow despite an open epicardial lumen frequently reflects distal microembolisation, microvascular oedema, or vasospasm ("slow-flow / no-reflow").',
    clinicalManagementImplications:
      'Achieving TIMI 3 rather than TIMI 2 flow during primary PCI strongly predicts smaller infarct size and lower mortality; intracoronary vasodilators (adenosine, nitroprusside, verapamil) may be considered when mechanical obstruction and dissection are excluded.',
    examinationPearl:
      'Distinguish TIMI 1 (incomplete distal filling) from TIMI 2 (complete distal filling, sluggish rate) and TIMI 3 (complete and brisk).',
    commonExaminationTrap:
      'Misclassifying slow complete distal opacification as TIMI 1 or confusing Rentrop collateral grades with TIMI antegrade grades.',
    guidelineReferences: [
      {
        guidelineId: 'esc-2023-acs',
        title: '2023 ESC Guidelines for Acute Coronary Syndromes',
        organization: 'ESC',
        year: '2023',
        citationNote: 'Primary PCI procedural goals and no-reflow management.',
      },
    ],
  }),

  // 004 — Advanced, correctIndex 3, media-free Medina bifurcation classification
  buildDraftMeta({
    id: 'cardio_angio_q_004',
    learnerSafeCode: 'ANGIO-Q-004',
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Lesion morphology & TIMI flow',
    difficulty: 'Advanced',
    questionType: 'Classification system application',
    diagnosticTitle: 'Medina (0,1,1) True Bifurcation Classification',
    clinicalVignette:
      'A 64-year-old man undergoes angiography for refractory angina. The proximal LAD immediately upstream of the first diagonal (D1) take-off has <20% luminal irregularity, whereas the LAD immediately distal to the carina has an 80% stenosis and the ostium of a large 2.75 mm D1 branch has a 75% stenosis. What is the correct Medina classification, and is this a true bifurcation lesion?',
    options: [
      'Medina (1,1,0) — false bifurcation',
      'Medina (1,0,1) — true bifurcation',
      'Medina (0,1,0) — false bifurcation',
      'Medina (0,1,1) — true bifurcation',
      'Medina (1,1,1) — true bifurcation',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The three binary digits of the Medina classification denote >=50% stenosis in: (1) proximal main vessel, (2) distal main vessel, and (3) side branch ostium. Here: proximal MV = 0, distal MV = 1, side branch = 1 -> Medina (0,1,1), which is one of the three true bifurcation patterns (1,1,1; 1,0,1; 0,1,1).',
    incorrectOptionExplanations: {
      '0': 'Medina (1,1,0) indicates proximal and distal main vessel disease without >=50% side-branch ostial involvement.',
      '1': 'Medina (1,0,1) indicates proximal MV and side branch involvement sparing the distal MV.',
      '2': 'Medina (0,1,0) represents isolated distal MV disease without side branch involvement.',
      '3': 'Correct — (0,1,1) accurately encodes spared proximal MV, diseased distal MV, and diseased side branch ostium; because both a main-vessel segment and the side branch are involved, it is a true bifurcation.',
      '4': 'Medina (1,1,1) requires >=50% stenosis in the proximal main vessel as well.',
    },
    pathophysiology:
      'Carinal plaque shift and snow-ploughing during main-vessel stenting put the diseased side-branch ostium at high risk of acute compromise in true bifurcations.',
    clinicalManagementImplications:
      'Per the 18th EBC Consensus, provisional one-stent strategy with proximal optimisation technique (POT) remains default for most bifurcations, while upfront two-stent techniques (e.g., DK-crush, culotte) are reserved for complex true bifurcations with long/severe side-branch disease (>10 mm).',
    examinationPearl:
      'True bifurcations are exactly the three Medina classes where the 3rd digit is 1 AND at least one main-vessel digit is 1: (1,1,1), (1,0,1), and (0,1,1).',
    commonExaminationTrap:
      'Reversing the order of distal main vessel and side branch digits (always Proximal MV, Distal MV, Side Branch).',
    guidelineReferences: [
      {
        guidelineId: 'ebc-2024-bifurcation-18th',
        title: '18th EBC Consensus on Coronary Bifurcation Stenting (2024)',
        organization: 'EBC',
        year: '2024',
        citationNote: 'Medina classification and provisional vs upfront two-stent criteria.',
      },
    ],
    trialReferenceIds: ['trial-october'],
  }),

  // 005 — Advanced, correctIndex 4, media-free coronary anomaly risk
  buildDraftMeta({
    id: 'cardio_angio_q_005',
    learnerSafeCode: 'ANGIO-Q-005',
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    difficulty: 'Advanced',
    questionType: 'High-risk anatomical recognition',
    diagnosticTitle: 'Malignant Interarterial Anomalous Left Main Coronary Artery',
    clinicalVignette:
      'A 28-year-old competitive runner experiences exertional syncope. Coronary angiography and confirmatory CT coronary angiography identify an anomalous left main coronary artery arising from the right sinus of Valsalva with a slit-like ostium and a proximal course passing directly between the ascending aorta and the pulmonary artery trunk. Which anatomical feature confers the highest risk of exercise-induced sudden cardiac death?',
    options: [
      'Retro-aortic course posterior to the aortic root',
      'Pre-pulmonic course anterior to the right ventricular outflow tract',
      'Separate ostia of the LAD and LCx from the left sinus of Valsalva',
      'Right-dominant coronary circulation supplying the AV nodal artery',
      'Interarterial course with intramural proximal segment and acute slit-like ostium',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Anomalous origin of the left coronary artery from the opposite (right) sinus (AAOLCA) with an interarterial (between aorta and pulmonary artery) and intramural aortic wall course and slit-like ostium carries high risk of exercise-induced myocardial ischaemia and sudden cardiac death due to lateral compression during aortic root expansion.',
    incorrectOptionExplanations: {
      '0': 'A retro-aortic course is typically benign and rarely associated with exertional ischaemia.',
      '1': 'A pre-pulmonic course anterior to the RVOT is generally benign.',
      '2': 'Absent left main with separate LAD and LCx ostia from the left sinus is a benign normal anatomical variant.',
      '3': 'Right dominance is the normal pattern in ~85% of adults.',
      '4': 'Correct — interarterial + intramural proximal course with acute take-off/slit-like ostium is the classic malignant coronary anomaly warranting surgical evaluation (e.g., unroofing).',
    },
    pathophysiology:
      'During vigorous exertion, increased stroke volume and aortic systolic pressure expand the aortic root, compressing the intramural coronary segment and narrowing the slit-like ostium.',
    clinicalManagementImplications:
      'Confirmed symptomatic interarterial AAOLCA warrants restriction from competitive sport until surgical correction (coronary unroofing or translocation) after multidisciplinary Heart Team/ACHD evaluation.',
    examinationPearl:
      'Remember the four courses of anomalous coronaries from the opposite sinus: Interarterial (highest risk, especially AAOLCA), Retro-aortic (benign), Pre-pulmonic (benign), and Trans-septal/subpulmonic.',
    commonExaminationTrap:
      'Treating all anomalous coronary origins identically without distinguishing malignant interarterial/intramural AAOLCA from benign retro-aortic LCx variants.',
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Evaluation of anomalous coronary arteries.',
      },
    ],
  }),

  // 006 — Foundation, correctIndex 0, AUTHENTIC CLINICAL MEDIA (Case 001: Normal RCA cine)
  buildDraftMeta({
    id: 'cardio_angio_q_006',
    learnerSafeCode: 'ANGIO-Q-006',
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    difficulty: 'Foundation',
    questionType: 'Qualitative cine angiogram interpretation',
    mediaBasedQuestion: true,
    linkedAngioCaseId: 'cardio_angio_case_001',
    linkedAngioCaseCode: 'ANGIO-CASE-001',
    mediaCalibrationStatus: 'uncalibrated_qualitative_only',
    attributionRevealsDiagnosis: true,
    examinationSuitability: 'teaching_only_attribution_reveals_diagnosis',
    requiresVisualFrameVerification: true,
    specialistVisualVerified: false,
    scenarioDisclosure:
      'Authentic open-licensed clinical coronary angiogram cine loop (uncalibrated qualitative assessment only). Attribution is withheld pre-submission because source citation reveals clinical context.',
    diagnosticTitle: 'Qualitative Assessment of Unobstructed Right Coronary Artery Cine',
    clinicalVignette:
      'Review the diagnostic single-vessel coronary cine loop (ANGIO-CASE-001). Qualitative assessment only — do not attempt uncalibrated millimetre measurements. Which qualitative angiographic description best characterises the engaged epicardial vessel?',
    options: [
      'Unobstructed right coronary artery with smooth luminal contours and brisk antegrade filling',
      'Complete proximal right coronary artery occlusion with TIMI 0 flow',
      'Giant saccular proximal coronary aneurysm with contrast stasis',
      'Spiral intimal dissection flap propagating from the ostium into the PDA',
      'Severe calcified ostial left main trifurcation stenosis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The cine loop demonstrates selective right coronary artery engagement with smooth epicardial walls, absence of focal severe luminal narrowing, and brisk contrast filling down the distal vessel.',
    incorrectOptionExplanations: {
      '0': 'Correct — unobstructed right coronary artery with smooth contours and brisk antegrade flow.',
      '1': 'Antegrade contrast clearly fills the entire epicardial vessel rather than terminating abruptly.',
      '2': 'No focal aneurysmal saccular dilatation with swirling contrast stasis is seen.',
      '3': 'No linear intraluminal radiolucent dissection flap or persistent extraluminal contrast staining is present.',
      '4': 'The engaged vessel is the right coronary artery rather than the left main trifurcation.',
    },
    pathophysiology:
      'A normal epicardial coronary artery exhibits smooth, gently tapering walls without focal eccentric narrowing or luminal filling defects.',
    clinicalManagementImplications:
      'When an unobstructed epicardial vessel is documented during chest pain work-up, the operator must inspect the contralateral coronary system thoroughly and consider non-obstructive or microvascular/vasospastic mechanisms (INOCA) if all epicardial vessels are clear.',
    examinationPearl:
      'Always systematically evaluate ostium, proximal/mid/distal segments, crux/branches, and TIMI flow before declaring a vessel unobstructed.',
    commonExaminationTrap:
      'Over-calling mild catheter-tip engagement angles or overlapping diaphragmatic shadows as focal stenoses.',
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Systematic angiographic assessment of epicardial vessels.',
      },
    ],
  }),

  // 007 — Advanced, correctIndex 1, AUTHENTIC CLINICAL MEDIA (Case 004: SCAD LAD cine)
  buildDraftMeta({
    id: 'cardio_angio_q_007',
    learnerSafeCode: 'ANGIO-Q-007',
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'ACS & non-atherosclerotic pathology',
    difficulty: 'Advanced',
    questionType: 'Acute coronary angiography management',
    mediaBasedQuestion: true,
    linkedAngioCaseId: 'cardio_angio_case_004',
    linkedAngioCaseCode: 'ANGIO-CASE-004',
    mediaCalibrationStatus: 'uncalibrated_qualitative_only',
    attributionRevealsDiagnosis: true,
    examinationSuitability: 'teaching_only_attribution_reveals_diagnosis',
    requiresVisualFrameVerification: true,
    specialistVisualVerified: false,
    scenarioDisclosure:
      'Authentic open-licensed clinical coronary angiogram cine loop (uncalibrated qualitative assessment only). Source attribution withheld pre-submission.',
    diagnosticTitle: 'Post-Partum Spontaneous Coronary Artery Dissection (SCAD) Management',
    clinicalVignette:
      'A 34-year-old post-partum woman without traditional atherosclerotic risk factors presents with acute anterior chest pain and elevated troponin. Review the acute left coronary cine loop (ANGIO-CASE-004). If the patient is haemodynamically stable with preserved distal flow and resolving chest pain, and angiographic morphology is consistent with spontaneous coronary artery dissection (SCAD), what is the preferred initial management strategy?',
    options: [
      'Immediate systemic fibrinolysis to dissolve intramural haematoma',
      'Conservative medical management with close inpatient monitoring rather than routine PCI',
      'Routine upfront long overlapping drug-eluting stents across the entire dissected vessel',
      'Mandatory high-pressure rotational atherectomy prior to stenting',
      'Immediate high-dose glycoprotein IIb/IIIa inhibitor infusion for 72 hours',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In haemodynamically stable SCAD patients without ongoing severe ischaemia, left main involvement, or TIMI 0–1 occlusion of a large proximal vessel, conservative management is preferred because most SCAD lesions heal spontaneously, whereas PCI carries high rates of iatrogenic haematoma propagation and technical failure.',
    incorrectOptionExplanations: {
      '0': 'Fibrinolysis is contraindicated in SCAD because it can worsen intramural haemorrhage and extend the dissection.',
      '1': 'Correct — conservative management with inpatient surveillance is first-line for stable SCAD without high-risk features.',
      '2': 'Routine PCI in SCAD carries high procedural complication rates (false lumen wiring, longitudinal haematoma propagation) and is reserved for ongoing ischaemia, LMCA dissection, or haemodynamic instability.',
      '3': 'Atherectomy is contraindicated in coronary dissection due to extreme perforation risk.',
      '4': 'Aggressive GP IIb/IIIa anticoagulation risks expanding intramural haematoma and is not indicated in conservative SCAD.',
    },
    pathophysiology:
      'SCAD results from spontaneous intramural haematoma (with or without an intimal tear) compressing the true coronary lumen, strongly associated with fibromuscular dysplasia and the peripartum state.',
    clinicalManagementImplications:
      'Reserve revascularisation (PCI or CABG) for high-risk SCAD (left main/proximal two-vessel dissection, haemodynamic instability, refractory ischaemia/VT). Screen for extra-coronary fibromuscular dysplasia after stabilisation.',
    examinationPearl:
      'SCAD Type 2 (long, smooth, diffuse tapering stenosis) is the most common angiographic pattern and is frequently missed or mistaken for spasm; use intracoronary imaging (OCT/IVUS) cautiously only when diagnosis is genuinely uncertain.',
    commonExaminationTrap:
      'Reflexively recommending immediate stenting or thrombolysis in a young post-partum woman with SCAD and preserved distal flow.',
    guidelineReferences: [
      {
        guidelineId: 'esc-2023-acs',
        title: '2023 ESC Guidelines for Acute Coronary Syndromes',
        organization: 'ESC',
        year: '2023',
        citationNote: 'Conservative vs invasive management of SCAD.',
      },
      {
        guidelineId: 'eapci-2019-intracoronary-imaging-p2',
        title: 'EAPCI Consensus on Intracoronary Imaging Part 2 (2019)',
        organization: 'EAPCI',
        year: '2019',
        citationNote: 'Cautious role of OCT/IVUS in ambiguous SCAD.',
      },
    ],
  }),

  // 008 — Advanced, correctIndex 2, AUTHENTIC CLINICAL MEDIA (Case 007: Paired Pre/Post PCI LCx)
  buildDraftMeta({
    id: 'cardio_angio_q_008',
    learnerSafeCode: 'ANGIO-Q-008',
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'PCI result & post-intervention review',
    difficulty: 'Advanced',
    questionType: 'Pre- and post-PCI angiographic comparison',
    mediaBasedQuestion: true,
    linkedAngioCaseId: 'cardio_angio_case_007',
    linkedAngioCaseCode: 'ANGIO-CASE-007',
    mediaCalibrationStatus: 'uncalibrated_qualitative_only',
    attributionRevealsDiagnosis: true,
    examinationSuitability: 'teaching_only_attribution_reveals_diagnosis',
    requiresVisualFrameVerification: true,
    specialistVisualVerified: false,
    scenarioDisclosure:
      'Authentic open-licensed paired pre-PCI and post-PCI static clinical frames (uncalibrated qualitative comparison only). Source attribution withheld pre-submission.',
    diagnosticTitle: 'Paired Pre- and Post-PCI Evaluation in Acute LCx STEMI',
    clinicalVignette:
      'Compare Frame A (pre-intervention) and Frame B (post-intervention) of ANGIO-CASE-007 side-by-side in the viewer. After successful primary PCI restores brisk epicardial patency to the culprit vessel in this STEMI patient, which finding on post-PCI intracoronary imaging would most strongly predict late stent thrombosis or target-lesion failure if left uncorrected?',
    options: [
      'Complete strut apposition with minimal stent area >5.5 mm²',
      'Absence of edge dissection and preserved side-branch TIMI 3 flow',
      'Severe stent under-expansion (MSA <80% of average reference lumen area) with major edge dissection',
      'Uniform drug-eluting stent expansion across a lipid-free landing zone',
      'Transient post-procedure ST-segment resolution >70% on 12-lead ECG',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Both EAPCI Part 1 consensus and randomised trials (IVUS-XPL, ULTIMATE, ILUMIEN IV, RENOVATE-COMPLEX-PCI) establish that stent under-expansion (e.g., MSA <80% of average reference lumen area or absolute MSA <5.5 mm² on IVUS / <4.5 mm² on OCT in non-LM vessels) and major flow-limiting edge dissection are the strongest mechanical predictors of stent thrombosis and restenosis.',
    incorrectOptionExplanations: {
      '0': 'Complete apposition and generous MSA (>5.5 mm²) represent optimal stent deployment.',
      '1': 'Intact stent edges and TIMI 3 side-branch flow are favourable procedural endpoints.',
      '2': 'Correct — stent under-expansion and major edge dissection drive stent thrombosis and target-lesion failure and require post-dilatation or edge sealing.',
      '3': 'Landing stent edges in plaque-free segments lowers edge restenosis risk.',
      '4': 'ST-segment resolution >70% is a favourable marker of successful myocardial reperfusion.',
    },
    pathophysiology:
      'Stent under-expansion creates local flow disturbance and high shear gradients promoting platelet aggregation and neointimal hyperplasia, while major medial edge dissections expose thrombogenic tissue factor.',
    clinicalManagementImplications:
      'High-pressure non-compliant balloon post-dilatation (guided by IVUS/OCT reference sizing) corrects under-expansion; major flow-limiting edge dissections require additional sealing stent deployment.',
    examinationPearl:
      'Among mechanical stent-failure predictors, stent under-expansion consistently outweighs isolated minor malapposition.',
    commonExaminationTrap:
      'Assuming a visually acceptable final angiogram rules out significant stent under-expansion or edge dissection.',
    guidelineReferences: [
      {
        guidelineId: 'eapci-2018-intracoronary-imaging-p1',
        title: 'EAPCI Consensus on Intracoronary Imaging Part 1 (2018)',
        organization: 'EAPCI',
        year: '2018',
        citationNote: 'Optimal stent expansion targets and edge dissection criteria.',
      },
    ],
    trialReferenceIds: ['trial-ultimate', 'trial-ivus-xpl', 'trial-renovate-complex-pci'],
  }),

  // 009 — Specialist, correctIndex 3, INCOMPLETE VISUAL TEMPLATE (Case 009: ALCAPA cine)
  buildDraftMeta({
    id: 'cardio_angio_q_009',
    learnerSafeCode: 'ANGIO-Q-009',
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anomalies & collaterals',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Visual cine pattern recognition (awaiting specialist frame verification)',
    mediaBasedQuestion: true,
    linkedAngioCaseId: 'cardio_angio_case_009',
    linkedAngioCaseCode: 'ANGIO-CASE-009',
    mediaCalibrationStatus: 'uncalibrated_qualitative_only',
    attributionRevealsDiagnosis: true,
    examinationSuitability: 'teaching_only_attribution_reveals_diagnosis',
    draftCompletenessStatus: 'incomplete_template',
    requiresVisualFrameVerification: true,
    specialistVisualVerified: false,
    scenarioDisclosure:
      'Incomplete visual question template linked to authentic clinical cine loop (ANGIO-CASE-009); awaiting consultant interventional cardiologist key-frame selection and annotation confirmation prior to completion.',
    diagnosticTitle: 'ALCAPA with Giant Dilated RCA and Retrograde Collaterals (Template)',
    clinicalVignette:
      '[INCOMPLETE VISUAL TEMPLATE — SPECIALIST FRAME REVIEW REQUIRED] A young adult survivor of aborted sudden cardiac arrest undergoes selective right coronary angiography (ANGIO-CASE-009). Qualitative inspection demonstrates a markedly ectatic, tortuous right coronary artery supplying extensive intercoronary collaterals filling the left coronary tree retrogradely with late contrast washout into the pulmonary trunk. Which congenital coronary anomaly accounts for this classic angiographic physiology?',
    options: [
      'Isolated myocardial bridging of the mid-LAD',
      'Benign retro-aortic anomalous left circumflex from the right sinus',
      'Separate ostia of LAD and LCx from the left aortic sinus',
      'Anomalous origin of the left coronary artery from the pulmonary artery (ALCAPA)',
      'Single coronary artery arising from the non-coronary cusp without fistula',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Adult-type ALCAPA (Bland-White-Garland syndrome) relies on extensive RCA-to-LCA collaterals; because pulmonary artery pressure is much lower than systemic aortic pressure, blood steals retrogradely from the dilated RCA through the LCA into the pulmonary artery, causing chronic subendocardial ischaemia and ventricular arrhythmia.',
    incorrectOptionExplanations: {
      '0': 'Myocardial bridging causes systolic compression of a tunnelled mid-LAD segment, not giant collateralised drainage into the pulmonary artery.',
      '1': 'Retro-aortic LCx does not cause left-to-right shunting into the pulmonary trunk.',
      '2': 'Separate ostia from the left sinus is a normal benign variant.',
      '3': 'Correct — ALCAPA produces a giant RCA with retrograde collateral filling of the LCA draining into the low-pressure pulmonary artery.',
      '4': 'Single coronary origin without pulmonary drainage does not create a coronary-pulmonary steal phenomenon.',
    },
    pathophysiology:
      'After neonatal pulmonary vascular resistance falls, retrograde flow from the high-pressure RCA into the low-pressure pulmonary artery creates a coronary steal syndrome.',
    clinicalManagementImplications:
      'Surgical establishment of a dual-coronary system (direct aortic reimplantation or Takeuchi tunnel) is indicated even in asymptomatic adults with ALCAPA because of sudden death risk.',
    examinationPearl:
      'Adult ALCAPA classic triad on angiography: giant dilated tortuous RCA + rich septal/epicardial collaterals + late blush into the pulmonary artery.',
    commonExaminationTrap:
      'Mistaking retrograde filling of the LCA from a dilated RCA for chronic total occlusion of the left main without tracking late contrast washout into the pulmonary trunk.',
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Congenital coronary anomalies in adults.',
      },
    ],
  }),

  // 010 — Specialist, correctIndex 4, INCOMPLETE VISUAL TEMPLATE (Case 005: Multi-view LAD + anomaly)
  buildDraftMeta({
    id: 'cardio_angio_q_010',
    learnerSafeCode: 'ANGIO-Q-010',
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Multi-view orthogonal cine interpretation (awaiting specialist verification)',
    mediaBasedQuestion: true,
    linkedAngioCaseId: 'cardio_angio_case_005',
    linkedAngioCaseCode: 'ANGIO-CASE-005',
    mediaCalibrationStatus: 'uncalibrated_qualitative_only',
    attributionRevealsDiagnosis: true,
    examinationSuitability: 'teaching_only_attribution_reveals_diagnosis',
    draftCompletenessStatus: 'incomplete_template',
    requiresVisualFrameVerification: true,
    specialistVisualVerified: false,
    scenarioDisclosure:
      'Incomplete visual question template linked to multi-view clinical cine loops (ANGIO-CASE-005); awaiting consultant interventional cardiologist confirmation of orthogonal projection annotations.',
    diagnosticTitle: 'Orthogonal Multi-View Assessment of Eccentric LAD Stenosis (Template)',
    clinicalVignette:
      '[INCOMPLETE VISUAL TEMPLATE — SPECIALIST FRAME REVIEW REQUIRED] Review the paired orthogonal left coronary cine acquisitions (ANGIO-CASE-005: View A LAO Caudal and View B LAO Cranial). Why is evaluating an intermediate epicardial coronary lesion in at least two orthogonal angiographic projections (separated by ~90°) mandatory before judging severity?',
    options: [
      'Because single-plane angiography always overestimates stenosis severity in concentric plaques',
      'Because orthogonal projections directly measure translesional hyperaemic pressure gradients without a pressure wire',
      'Because contrast viscosity changes between LAO and RAO projections',
      'Because orthogonal views replace the need for intracoronary imaging in left main PCI',
      'Because eccentric plaques and vessel foreshortening can conceal severe narrowing in one plane while exposing it in the perpendicular plane',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Coronary angiography is a 2D luminogram of a 3D lumen. Eccentric slit-like plaques can appear nearly normal when viewed en face along their broad axis yet critically narrowed when viewed perpendicular (orthogonal) to that axis; orthogonal views also overcome vessel overlap and foreshortening.',
    incorrectOptionExplanations: {
      '0': 'Single-plane views can either underestimate or overestimate eccentric plaques depending on orientation.',
      '1': 'Angiographic views alone cannot directly measure physiological pressure gradients (FFR/iFR).',
      '2': 'Contrast viscosity does not vary with C-arm gantry angle.',
      '3': 'Orthogonal angiographic views complement but do not replace IVUS/OCT for complex or left main PCI optimisation.',
      '4': 'Correct — at least two orthogonal projections are required to unmask eccentric luminal narrowing and eliminate foreshortening.',
    },
    pathophysiology:
      'Atherosclerotic plaques frequently remodel eccentrically, producing crescentic or elliptical lumens whose minimum diameter is only visible when the X-ray beam is aligned along the narrowest chord.',
    clinicalManagementImplications:
      'When orthogonal angiograms still show intermediate (40–90%) visual stenosis without documented ischaemia, physiological assessment (FFR/iFR) or intracoronary imaging (for LMCA) should guide revascularisation.',
    examinationPearl:
      'Visual eyeballing of angiograms suffers high inter-observer variability; combine orthogonal projections with physiology (FFR/iFR) for non-LM intermediate lesions.',
    commonExaminationTrap:
      'Declaring an intermediate eccentric lesion non-significant based on a single foreshortened projection.',
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Limitations of 2D angiography and role of physiology.',
      },
    ],
    trialReferenceIds: ['trial-fame'],
  }),

  // =========================================================================
  // SECTION B: 10 CONSTRUCTED PHYSIOLOGY & QCA/IVUS NUMERICAL ITEMS (q_011 - q_020)
  // =========================================================================

  // 011 — Foundation, correctIndex 0, QCA Diameter Stenosis & Circular Area Stenosis
  buildDraftMeta({
    id: 'cardio_angio_q_011',
    learnerSafeCode: 'ANGIO-Q-011',
    angioDomain: 'constructed_physiology_calculation',
    angioCurriculumCategory: 'QCA & quantitative stenosis calculation',
    difficulty: 'Foundation',
    questionType: 'Quantitative coronary calculation',
    scenarioDisclosure: ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    diagnosticTitle: 'QCA Percentage Diameter Stenosis and Circular Area Stenosis',
    clinicalVignette:
      'Constructed numerical teaching scenario: Calibrated quantitative coronary angiography (QCA) of a concentric mid-LAD lesion measures a reference vessel diameter (RVD) of 3.20 mm and a minimum lumen diameter (MLD) of 1.28 mm. Assuming a circular lumen geometry, what are the percentage diameter stenosis (%DS) and corresponding circular percentage area stenosis (%AS)?',
    options: [
      '60.0% diameter stenosis and 84.0% circular area stenosis',
      '40.0% diameter stenosis and 60.0% circular area stenosis',
      '60.0% diameter stenosis and 60.0% circular area stenosis',
      '50.0% diameter stenosis and 75.0% circular area stenosis',
      '75.0% diameter stenosis and 93.8% circular area stenosis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      '%DS = (1 - MLD/RVD) × 100 = (1 - 1.28/3.20) × 100 = (1 - 0.40) × 100 = 60.0%. Assuming a circular lumen, %AS = (1 - (MLD/RVD)²) × 100 = (1 - 0.40²) × 100 = (1 - 0.16) × 100 = 84.0%.',
    incorrectOptionExplanations: {
      '0': 'Correct — 60.0% diameter stenosis corresponds to 84.0% cross-sectional area reduction.',
      '1': '40.0% is the residual lumen ratio (MLD/RVD), not the diameter stenosis.',
      '2': 'Area varies with the square of diameter, so %AS is always substantially larger than %DS.',
      '3': '50% diameter stenosis yields 75% circular area stenosis, which would require MLD = 1.60 mm for a 3.20 mm RVD.',
      '4': '75% diameter stenosis would require MLD = 0.80 mm.',
    },
    pathophysiology:
      'Because cross-sectional area scales with r², modest reductions in luminal diameter produce markedly larger reductions in lumen area and steep increases in Poiseuille resistance (proportional to 1/r⁴).',
    clinicalManagementImplications:
      'A 50% diameter stenosis already equals 75% area stenosis; a 70% diameter stenosis equals 91% area stenosis. Nevertheless, QCA geometry alone correlates imperfectly with myocardial ischaemia, so functional testing (FFR/iFR) is recommended for intermediate lesions.',
    examinationPearl:
      'Quick mental benchmarks: 50% DS -> 75% AS; 60% DS -> 84% AS; 70% DS -> 91% AS.',
    commonExaminationTrap:
      'Equating % diameter stenosis with % area stenosis or computing MLD/RVD instead of (1 - MLD/RVD).',
    calculationSpec: {
      calculatorId: 'qca_diameter_area',
      inputs: { rvdMm: 3.2, mldMm: 1.28 },
      expectedValue: 60.0,
      unit: '%',
      toleranceAbs: 0.1,
      formulaLabel: '%DS = (1 - MLD / RVD) × 100; %AS = (1 - (MLD / RVD)²) × 100',
    },
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Anatomical vs physiological severity thresholds.',
      },
    ],
  }),

  // 012 — Advanced, correctIndex 1, FFR Ischemic Threshold
  buildDraftMeta({
    id: 'cardio_angio_q_012',
    learnerSafeCode: 'ANGIO-Q-012',
    angioDomain: 'constructed_physiology_calculation',
    angioCurriculumCategory: 'Coronary physiology (FFR / iFR)',
    difficulty: 'Advanced',
    questionType: 'Coronary physiology calculation & interpretation',
    scenarioDisclosure: ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    diagnosticTitle: 'Fractional Flow Reserve (FFR) Below Ischaemic Threshold',
    clinicalVignette:
      'Constructed numerical teaching scenario: A 63-year-old man with stable exertional angina undergoes pressure-wire assessment of an intermediate 60% mid-LAD stenosis during maximal hyperaemia induced by intravenous adenosine (140 µg/kg/min). Mean aortic pressure (Pa) is 92 mmHg and mean distal coronary pressure (Pd) is 69 mmHg. What is the calculated FFR, and how should it be interpreted per FAME / FAME 2 and ESC/ACC-AHA guidelines?',
    options: [
      'FFR = 0.85 — functionally non-significant; defer PCI',
      'FFR = 0.75 — functionally significant ischaemia (<=0.80); PCI is physiologically supported',
      'FFR = 0.75 — borderline grey zone; mandatory defer without further therapy',
      'FFR = 1.33 — hyperaemic augmentation; no stenosis present',
      'FFR = 0.69 — severe microvascular obstruction without epicardial stenosis',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'FFR = Pd / Pa during maximal hyperaemia = 69 / 92 = 0.75. Because FFR <= 0.80 (and even below the stricter DEFER 0.75 cut-off), this lesion is haemodynamically significant and supports FFR-guided PCI alongside guideline-directed medical therapy.',
    incorrectOptionExplanations: {
      '0': '69 / 92 equals 0.75, not 0.85.',
      '1': 'Correct — FFR = 69 / 92 = 0.75 (<=0.80 ischaemic threshold).',
      '2': 'An FFR of 0.75 is clearly ischaemic (<=0.80 clinical treatment threshold established in FAME and FAME 2).',
      '3': '1.33 inverts the ratio (Pa/Pd instead of Pd/Pa).',
      '4': '0.69 is raw distal pressure divided by 100, ignoring Pa = 92 mmHg.',
    },
    pathophysiology:
      'Under maximal hyperaemia, microvascular resistance is minimised and constant, allowing the distal-to-aortic pressure ratio (Pd/Pa) to serve as a direct surrogate for maximum achievable myocardial flow relative to a normal vessel.',
    clinicalManagementImplications:
      'FAME showed FFR-guided PCI (threshold <=0.80) reduced MACE and stent usage compared with angiography-guided PCI; FAME 2 showed reduced urgent revascularisation compared with medical therapy alone in FFR <=0.80 lesions.',
    examinationPearl:
      'FFR = Pd / Pa at maximal hyperaemia; clinical revascularisation threshold is <=0.80.',
    commonExaminationTrap:
      'Inverting Pa/Pd or forgetting to confirm maximal hyperaemia and absence of pressure-wire drift.',
    calculationSpec: {
      calculatorId: 'ffr',
      inputs: { pdMmHg: 69, paMmHg: 92 },
      expectedValue: 0.75,
      unit: 'ratio',
      toleranceAbs: 0.01,
      formulaLabel: 'FFR = Pd / Pa (at maximal hyperaemia)',
    },
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Class I recommendation for FFR/iFR guidance in intermediate stenoses.',
      },
    ],
    trialReferenceIds: ['trial-fame', 'trial-fame-2'],
  }),

  // 013 — Advanced, correctIndex 2, FFR Safe Deferral
  buildDraftMeta({
    id: 'cardio_angio_q_013',
    learnerSafeCode: 'ANGIO-Q-013',
    angioDomain: 'constructed_physiology_calculation',
    angioCurriculumCategory: 'Coronary physiology (FFR / iFR)',
    difficulty: 'Advanced',
    questionType: 'Physiology-guided deferral decision',
    scenarioDisclosure: ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    diagnosticTitle: 'FFR-Guided Deferral of Intermediate Stenosis (>0.80)',
    clinicalVignette:
      'Constructed numerical teaching scenario: A 67-year-old woman with chronic coronary syndrome has a visually estimated 65% focal mid-RCA stenosis. During maximal hyperaemia with verified wire equalisation and no drift on pullback, mean Pa is 95 mmHg and mean Pd is 82 mmHg. What is the FFR, and what is the most appropriate management strategy?',
    options: [
      'FFR = 0.76 — proceed to immediate drug-eluting stent implantation',
      'FFR = 0.86 — proceed to stenting because visual stenosis exceeds 60%',
      'FFR = 0.86 — defer PCI and optimise guideline-directed medical therapy',
      'FFR = 0.82 — repeat adenosine at triple dose until FFR falls below 0.80',
      'FFR = 1.16 — perform surgical bypass grafting',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'FFR = 82 / 95 = 0.863 (0.86). Because FFR > 0.80 with confirmed hyperaemia and absent drift, the stenosis is not flow-limiting; PCI should be deferred in favour of optimal guideline-directed medical therapy (GDMT).',
    incorrectOptionExplanations: {
      '0': '82 / 95 = 0.86, not 0.76.',
      '1': 'Visual angiographic stenosis frequently overestimates physiological significance; FAME proved deferral of FFR > 0.80 lesions is safe and avoids unnecessary stenting.',
      '2': 'Correct — FFR 0.86 (>0.80) supports safe deferral of PCI and continuation of GDMT.',
      '3': 'Once verified maximal hyperaemia is achieved, supra-maximal escalating doses are neither safe nor indicated to force an artificial positive result.',
      '4': '1.16 inverts the formula (Pa/Pd).',
    },
    pathophysiology:
      'Stenoses with FFR > 0.80 preserve >80% of maximal hyperaemic myocardial flow and have very low annual rates of myocardial infarction or cardiac death on modern GDMT.',
    clinicalManagementImplications:
      'Deferring PCI in FFR > 0.80 lesions avoids procedural MI, stent thrombosis, restenosis, and unnecessary prolonged DAPT exposure.',
    examinationPearl:
      'Always verify wire equalisation before crossing and check for zero drift on pullback before acting on an FFR value.',
    commonExaminationTrap:
      'Allowing visual angiographic severity ("oculostenotic reflex") to override a properly measured negative FFR (>0.80).',
    calculationSpec: {
      calculatorId: 'ffr',
      inputs: { pdMmHg: 82, paMmHg: 95 },
      expectedValue: 0.863,
      unit: 'ratio',
      toleranceAbs: 0.01,
      formulaLabel: 'FFR = Pd / Pa (at maximal hyperaemia)',
    },
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Safe deferral of PCI when FFR > 0.80.',
      },
    ],
    trialReferenceIds: ['trial-fame', 'trial-fame-2'],
  }),

  // 014 — Advanced, correctIndex 3, Validated iFR Interpretation & Wave-Free Period Rule
  buildDraftMeta({
    id: 'cardio_angio_q_014',
    learnerSafeCode: 'ANGIO-Q-014',
    angioDomain: 'constructed_physiology_calculation',
    angioCurriculumCategory: 'Coronary physiology (FFR / iFR)',
    difficulty: 'Advanced',
    questionType: 'Non-hyperaemic pressure ratio interpretation',
    scenarioDisclosure: ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    diagnosticTitle: 'Validated iFR Threshold (<=0.89) and Wave-Free Period Specificity',
    clinicalVignette:
      'Constructed numerical teaching scenario: A 70-year-old man with severe reactive airways disease (relative contraindication to adenosine) undergoes resting physiology assessment of a proximal LCx stenosis using a validated instantaneous wave-free ratio (iFR) console, which reports an iFR of 0.86. Which statement is most accurate?',
    options: [
      'iFR of 0.86 is above the 0.80 threshold, so PCI should be deferred',
      'True iFR is simply whole-cycle resting Pd/Pa and can be computed manually from mean resting pressures without wave-free period sampling',
      'iFR requires intravenous adenosine infusion to validate values below 0.90',
      'iFR of 0.86 is <=0.89 (ischaemic threshold), supporting physiological revascularisation per DEFINE-FLAIR and iFR-SWEDEHEART',
      'iFR has been shown inferior to angiography-guided PCI for 1-year MACE',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Validated iFR uses a <=0.89 treatment threshold (distinct from the <=0.80 FFR threshold). An iFR of 0.86 is <=0.89, indicating haemodynamic significance. In DEFINE-FLAIR and iFR-SWEDEHEART, iFR-guided revascularisation was non-inferior to FFR-guided revascularisation for 1-year MACE with fewer adenosine-related symptoms.',
    incorrectOptionExplanations: {
      '0': '0.80 is the hyperaemic FFR threshold; iFR uses <=0.89.',
      '1': 'True iFR specifically samples the diastolic wave-free period (starting 25% into diastole and ending 5 ms before end-diastole) and CANNOT be approximated from arbitrary whole-cycle resting Pd/Pa.',
      '2': 'iFR is a resting, adenosine-free index; it does not require hyperaemic agents.',
      '3': 'Correct — iFR <= 0.89 indicates flow-limiting stenosis.',
      '4': 'DEFINE-FLAIR and iFR-SWEDEHEART demonstrated non-inferiority of iFR vs FFR for 1-year MACE.',
    },
    pathophysiology:
      'During the diastolic wave-free period, intracoronary microvascular resistance is naturally constant and low, enabling resting translesional pressure ratios to predict flow limitation without vasodilator administration.',
    clinicalManagementImplications:
      'iFR (and other validated NHPRs like RFR/dPR, threshold <=0.89) is especially useful in patients with asthma/COPD, bradyarrhythmias, or tandem lesions where pullback mapping localises step-ups.',
    examinationPearl:
      'Know the exact thresholds: FFR <= 0.80 (hyperaemic); iFR / RFR / dPR <= 0.89 (resting).',
    commonExaminationTrap:
      'Applying the 0.80 FFR cut-off to an iFR value of 0.86 and falsely deferring a significant lesion.',
    calculationSpec: {
      calculatorId: 'ifr_validated',
      inputs: { validatedIfrValue: 0.86 },
      expectedValue: 0.86,
      unit: 'ratio',
      toleranceAbs: 0.01,
      formulaLabel: 'Validated console iFR <= 0.89 indicates flow-limiting stenosis',
    },
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Equivalence of FFR (<=0.80) and validated iFR (<=0.89).',
      },
    ],
    trialReferenceIds: ['trial-define-flair', 'trial-ifr-swedeheart'],
  }),

  // 015 — Advanced, correctIndex 4, CFR (Thermodilution Tmn_rest / Tmn_hyper)
  buildDraftMeta({
    id: 'cardio_angio_q_015',
    learnerSafeCode: 'ANGIO-Q-015',
    angioDomain: 'constructed_physiology_calculation',
    angioCurriculumCategory: 'Microvascular dysfunction & INOCA (CFR / IMR)',
    difficulty: 'Advanced',
    questionType: 'Thermodilution CFR calculation',
    scenarioDisclosure: ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    diagnosticTitle: 'Thermodilution Coronary Flow Reserve (CFR) in INOCA',
    clinicalVignette:
      'Constructed numerical teaching scenario: A 57-year-old woman with exertional angina and unobstructed epicardial coronary arteries (FFR 0.94) undergoes bolus saline thermodilution assessment in the LAD. Mean resting transit time (Tmn_rest) is 0.88 s and mean hyperaemic transit time (Tmn_hyper) during adenosine is 0.55 s. What is her coronary flow reserve (CFR), and what does it indicate?',
    options: [
      'CFR = 0.63 — normal coronary flow augmentation',
      'CFR = 2.60 — normal microvascular vasodilator reserve',
      'CFR = 1.60 — normal microvascular function (>1.5)',
      'CFR = 3.20 — hyperdynamic resting flow',
      'CFR = 1.60 — impaired coronary flow reserve (<2.0), consistent with coronary microvascular dysfunction',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'By bolus thermodilution, flow is inversely proportional to mean transit time, so CFR = Tmn_rest / Tmn_hyper = 0.88 / 0.55 = 1.60. In the absence of obstructive epicardial disease (FFR 0.94), CFR < 2.0 indicates impaired coronary microvascular vasodilator reserve (CMD / INOCA).',
    incorrectOptionExplanations: {
      '0': '0.63 inverts the thermodilution formula (Tmn_hyper / Tmn_rest).',
      '1': '0.88 / 0.55 equals 1.60, not 2.60.',
      '2': 'The EAPCI INOCA consensus abnormal CFR cut-off is <2.0 (some protocols use <2.0–2.5), so 1.60 is clearly impaired.',
      '3': 'Arithmetic error; 0.88 / 0.55 = 1.60.',
      '4': 'Correct — CFR = 0.88 / 0.55 = 1.60 (<2.0 abnormal), supporting CMD when epicardial FFR is normal.',
    },
    pathophysiology:
      'Because transit time decreases as flow increases during hyperaemia, thermodilution CFR equals Tmn_rest divided by Tmn_hyper. Impaired CFR with normal FFR localises flow limitation to the coronary microcirculation.',
    clinicalManagementImplications:
      'EAPCI 2020 INOCA consensus recommends stratified medical therapy for microvascular angina (beta-blockers, ACEi/statin, calcium channel blockers/ranolazine) rather than empirical reassurance.',
    examinationPearl:
      'Contrast the two CFR formulas: Doppler velocity CFR = V_hyper / V_rest, whereas Thermodilution CFR = Tmn_rest / Tmn_hyper (inverse!).',
    commonExaminationTrap:
      'Dividing Tmn_hyper by Tmn_rest (forgetting that faster hyperaemic flow produces a SHORTER transit time).',
    calculationSpec: {
      calculatorId: 'cfr_thermodilution',
      inputs: { tmnRestSec: 0.88, tmnHyperSec: 0.55 },
      expectedValue: 1.6,
      unit: 'ratio',
      toleranceAbs: 0.02,
      formulaLabel: 'CFR (thermodilution) = Tmn_rest / Tmn_hyper',
    },
    guidelineReferences: [
      {
        guidelineId: 'eapci-2020-inoca-consensus',
        title: 'EAPCI Consensus Document on Ischaemia with Non-Obstructive Coronary Arteries (INOCA, 2020)',
        organization: 'EAPCI',
        year: '2020',
        citationNote: 'Diagnostic thresholds for CFR (<2.0) and IMR (>=25).',
      },
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Invasive coronary functional testing in ANOCA/INOCA.',
      },
    ],
  }),

  // 016 — Specialist, correctIndex 0, IMR Standard Formula
  buildDraftMeta({
    id: 'cardio_angio_q_016',
    learnerSafeCode: 'ANGIO-Q-016',
    angioDomain: 'constructed_physiology_calculation',
    angioCurriculumCategory: 'Microvascular dysfunction & INOCA (CFR / IMR)',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Microvascular resistance calculation (IMR)',
    scenarioDisclosure: ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    diagnosticTitle: 'Index of Microcirculatory Resistance (IMR) Calculation',
    clinicalVignette:
      'Constructed numerical teaching scenario: A 60-year-old woman with angina and non-obstructive epicardial coronaries (FFR = 0.93) undergoes thermodilution coronary functional testing in the LAD. During maximal hyperaemia, mean distal coronary pressure (Pd) is 84 mmHg and mean hyperaemic transit time (Tmn_hyper) is 0.42 s. What is her Index of Microcirculatory Resistance (IMR), and how is it classified?',
    options: [
      'IMR = 35.3 U — elevated (>=25 U), diagnostic of structural coronary microvascular dysfunction',
      'IMR = 20.0 U — normal microvascular resistance (<25 U)',
      'IMR = 17.6 U — normal microvascular resistance (<25 U)',
      'IMR = 200.0 U — invalid thermodilution reading',
      'IMR = 35.3 U — normal microvascular resistance (<40 U)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the absence of significant epicardial stenosis, IMR = Pd_hyper × Tmn_hyper = 84 × 0.42 = 35.28 ≈ 35.3 U. Per EAPCI INOCA consensus, IMR >= 25 U indicates abnormally elevated microvascular resistance (structural CMD).',
    incorrectOptionExplanations: {
      '0': 'Correct — 84 × 0.42 = 35.3 U (>=25 U abnormal).',
      '1': 'Arithmetic error; 84 × 0.42 = 35.28 U.',
      '2': 'Arithmetic error (halved value).',
      '3': '200.0 equals 84 / 0.42 (dividing instead of multiplying).',
      '4': 'The consensus abnormal threshold for IMR is >=25 U, not >=40 U (though IMR >40 post-STEMI predicts worse myocardial salvage).',
    },
    pathophysiology:
      'IMR isolates hyperaemic microvascular resistance independently of epicardial haemodynamics and resting heart rate/blood pressure fluctuations.',
    clinicalManagementImplications:
      'Combining normal FFR (>0.80) with impaired CFR (<2.0) and elevated IMR (>=25 U) establishes structural coronary microvascular dysfunction, guiding targeted anti-anginal and vascular-protective therapy.',
    examinationPearl:
      'IMR = Pd_hyper × Tmn_hyper; abnormal threshold >= 25 U in chronic INOCA (and > 40 U post-STEMI indicates severe microvascular injury).',
    commonExaminationTrap:
      'Dividing Pd by Tmn instead of multiplying Pd × Tmn (remember resistance = pressure / flow, and flow ≈ 1 / Tmn, so resistance ≈ Pd × Tmn).',
    calculationSpec: {
      calculatorId: 'imr',
      inputs: { pdHyperMmHg: 84, tmnHyperSec: 0.42 },
      expectedValue: 35.28,
      unit: 'U',
      toleranceAbs: 0.2,
      formulaLabel: 'IMR = Pd_hyper × Tmn_hyper',
    },
    guidelineReferences: [
      {
        guidelineId: 'eapci-2020-inoca-consensus',
        title: 'EAPCI Consensus Document on INOCA (2020)',
        organization: 'EAPCI',
        year: '2020',
        citationNote: 'IMR >= 25 diagnostic criterion for structural CMD.',
      },
    ],
  }),

  // 017 — Specialist, correctIndex 1, Yong's Corrected IMR in Epicardial Stenosis
  buildDraftMeta({
    id: 'cardio_angio_q_017',
    learnerSafeCode: 'ANGIO-Q-017',
    angioDomain: 'constructed_physiology_calculation',
    angioCurriculumCategory: 'Microvascular dysfunction & INOCA (CFR / IMR)',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Corrected microvascular resistance calculation',
    scenarioDisclosure: ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    diagnosticTitle: "Yong's Corrected IMR in the Presence of Epicardial Stenosis",
    clinicalVignette:
      'Constructed numerical teaching scenario: A 65-year-old man has a moderate-to-severe epicardial LAD stenosis (Pa = 100 mmHg, Pd = 70 mmHg, hyperaemic Tmn = 0.50 s) without coronary wedge pressure measurement. Using Yong’s validated correction formula [IMR_corr = Pa × Tmn_hyper × (1.35 × (Pd/Pa) - 0.32)], what is the corrected IMR compared with uncorrected Pd × Tmn_hyper?',
    options: [
      'Uncorrected IMR = 35.0 U; Yong-corrected IMR = 45.0 U (uncorrected underestimates IMR)',
      'Uncorrected IMR = 35.0 U; Yong-corrected IMR = 31.3 U (uncorrected overestimates IMR when collateral flow is ignored)',
      'Uncorrected IMR = 50.0 U; Yong-corrected IMR = 35.0 U',
      'Uncorrected IMR = 35.0 U; Yong-corrected IMR = 17.5 U',
      'Uncorrected IMR = 70.0 U; Yong-corrected IMR = 31.3 U',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Uncorrected IMR = Pd × Tmn_hyper = 70 × 0.50 = 35.0 U. With Pd/Pa = 0.70, Yong’s correction gives IMR_corr = 100 × 0.50 × (1.35 × 0.70 - 0.32) = 50 × (0.945 - 0.32) = 50 × 0.625 = 31.25 ≈ 31.3 U. Ignoring collateral flow in severe epicardial stenosis causes uncorrected IMR to overestimate true microvascular resistance.',
    incorrectOptionExplanations: {
      '0': 'Uncorrected IMR overestimates (not underestimates) microvascular resistance in the presence of significant epicardial stenosis.',
      '1': 'Correct — 35.0 U uncorrected vs 31.25 (31.3) U Yong-corrected.',
      '2': '50.0 U is Pa × Tmn_hyper rather than Pd × Tmn_hyper.',
      '3': 'Arithmetic error.',
      '4': '70.0 is raw Pd without multiplying by Tmn_hyper.',
    },
    pathophysiology:
      'In tight epicardial stenoses, coronary wedge pressure from collaterals contributes to distal pressure; omitting Pw causes simple Pd × Tmn to overestimate true microvascular resistance.',
    clinicalManagementImplications:
      'When evaluating microvascular disease in a vessel with epicardial FFR <= 0.80 without balloon occlusion Pw measurement, Yong’s correction avoids misclassifying borderline microvascular resistance.',
    examinationPearl:
      'Yong’s IMR formula: Pa × Tmn_hyper × (1.35 × (Pd/Pa) − 0.32).',
    commonExaminationTrap:
      'Using simple Pd × Tmn uncritically in severe stenoses (FFR 0.60–0.75) without noting collateral overestimation.',
    calculationSpec: {
      calculatorId: 'imr_yong',
      inputs: { paHyperMmHg: 100, pdHyperMmHg: 70, tmnHyperSec: 0.5 },
      expectedValue: 31.25,
      unit: 'U',
      toleranceAbs: 0.2,
      formulaLabel: 'IMR_corr = Pa × Tmn_hyper × (1.35 × (Pd / Pa) − 0.32)',
    },
    guidelineReferences: [
      {
        guidelineId: 'eapci-2020-inoca-consensus',
        title: 'EAPCI Consensus Document on INOCA (2020)',
        organization: 'EAPCI',
        year: '2020',
        citationNote: 'IMR measurement and adjustment in epicardial CAD.',
      },
    ],
  }),

  // 018 — Advanced, correctIndex 2, IVUS Plaque Burden Calculation
  buildDraftMeta({
    id: 'cardio_angio_q_018',
    learnerSafeCode: 'ANGIO-Q-018',
    angioDomain: 'constructed_physiology_calculation',
    angioCurriculumCategory: 'Intracoronary imaging (IVUS & OCT)',
    difficulty: 'Advanced',
    questionType: 'IVUS quantitative plaque burden calculation',
    scenarioDisclosure: ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    diagnosticTitle: 'IVUS Plaque Burden Calculation and Stent Landing Zone Selection',
    clinicalVignette:
      'Constructed numerical teaching scenario: During pre-PCI IVUS pullback of the proximal LAD, the external elastic membrane (EEM) cross-sectional area at the lesion site is 16.0 mm² and the minimum lumen area (MLA) is 3.6 mm². What is the plaque + media area and percentage plaque burden, and why does plaque burden matter at stent landing zones?',
    options: [
      'Plaque area = 12.4 mm²; plaque burden = 22.5% — ideal landing zone',
      'Plaque area = 19.6 mm²; plaque burden = 77.5% — safe for stent edge placement',
      'Plaque area = 12.4 mm²; plaque burden = 77.5% — high plaque burden; avoid placing stent edges where plaque burden >50%',
      'Plaque area = 12.4 mm²; plaque burden = 64.0% — acceptable if no calcium is present',
      'Plaque area = 3.6 mm²; plaque burden = 77.5% — plaque burden cannot be measured on IVUS',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Plaque + media area = EEM area − Lumen area = 16.0 − 3.6 = 12.4 mm². Plaque burden (%) = ((EEM − Lumen) / EEM) × 100 = (12.4 / 16.0) × 100 = 77.5%. EAPCI Part 1 consensus recommends landing stent edges in reference segments with plaque burden <50% to minimise edge restenosis and dissection.',
    incorrectOptionExplanations: {
      '0': '22.5% is the residual lumen fraction (3.6 / 16.0), not the plaque burden.',
      '1': 'Plaque area is EEM minus Lumen (12.4 mm²), not EEM plus Lumen.',
      '2': 'Correct — 12.4 mm² plaque area, 77.5% plaque burden; stent edges should land in segments with <50% plaque burden.',
      '3': 'Arithmetic error; 12.4 / 16.0 = 77.5%.',
      '4': '3.6 mm² is the lumen area; IVUS excels at visualising the EEM to calculate plaque burden.',
    },
    pathophysiology:
      'Positive vascular remodelling allows substantial plaque accumulation (high plaque burden) before lumen compromise is evident on angiography; landing stent edges in lipid-rich high-plaque segments promotes geographic miss and edge restenosis.',
    clinicalManagementImplications:
      'Use IVUS to identify normal or minimally diseased (<50% plaque burden) proximal and distal reference landing zones when choosing stent length.',
    examinationPearl:
      'IVUS Plaque Burden = ((EEM_CSA − Lumen_CSA) / EEM_CSA) × 100. Target stent landing zone plaque burden < 50%.',
    commonExaminationTrap:
      'Reporting Lumen/EEM (22.5%) instead of (EEM − Lumen)/EEM (77.5%), or trying to measure EEM reliably on OCT across thick lipid-rich plaque where signal attenuates.',
    calculationSpec: {
      calculatorId: 'ivus_plaque_burden',
      inputs: { eemAreaMm2: 16.0, lumenAreaMm2: 3.6 },
      expectedValue: 77.5,
      unit: '%',
      toleranceAbs: 0.1,
      formulaLabel: 'Plaque Burden (%) = ((EEM Area − Lumen Area) / EEM Area) × 100',
    },
    guidelineReferences: [
      {
        guidelineId: 'eapci-2018-intracoronary-imaging-p1',
        title: 'EAPCI Consensus on Intracoronary Imaging Part 1 (2018)',
        organization: 'EAPCI',
        year: '2018',
        citationNote: 'Landing zone plaque burden <50% and EEM-based sizing.',
      },
    ],
    trialReferenceIds: ['trial-ultimate', 'trial-ivus-xpl'],
  }),

  // 019 — Advanced, correctIndex 3, Stent Expansion Calculation
  buildDraftMeta({
    id: 'cardio_angio_q_019',
    learnerSafeCode: 'ANGIO-Q-019',
    angioDomain: 'constructed_physiology_calculation',
    angioCurriculumCategory: 'Intracoronary imaging (IVUS & OCT)',
    difficulty: 'Advanced',
    questionType: 'Post-PCI stent expansion calculation',
    scenarioDisclosure: ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    diagnosticTitle: 'Post-PCI Relative Stent Expansion Assessment',
    clinicalVignette:
      'Constructed numerical teaching scenario: Following drug-eluting stent implantation in a non-left-main proximal LAD lesion, post-PCI IVUS measures a proximal reference lumen area of 8.6 mm², a distal reference lumen area of 6.4 mm², and a minimum stent area (MSA) of 5.1 mm². What is the average reference lumen area, the relative stent expansion %, and the most appropriate next step?',
    options: [
      'Average reference = 7.5 mm²; expansion = 68.0% — optimal expansion achieved; finish procedure',
      'Average reference = 6.4 mm²; expansion = 79.7% — acceptable without post-dilatation',
      'Average reference = 8.6 mm²; expansion = 59.3% — deploy a second overlapping stent inside the first',
      'Average reference = 7.5 mm²; expansion = 68.0% — under-expanded (<80% target and MSA <5.5 mm²); perform high-pressure non-compliant balloon post-dilatation',
      'Average reference = 7.5 mm²; expansion = 147.1% — over-expanded; avoid further inflation',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Average reference lumen area = (8.6 + 6.4) / 2 = 7.5 mm². Relative stent expansion = (5.1 / 7.5) × 100 = 68.0%. Both relative expansion (<80% target) and absolute MSA (5.1 < 5.5 mm² on IVUS for non-LM lesions) indicate under-expansion, requiring appropriately sized high-pressure non-compliant balloon post-dilatation.',
    incorrectOptionExplanations: {
      '0': '68.0% is well below the EAPCI >=80% relative expansion target and absolute MSA 5.1 mm² is <5.5 mm².',
      '1': 'Relative expansion uses the average of proximal and distal reference lumen areas (7.5 mm²), and 5.1 mm² still falls short of 5.5 mm².',
      '2': 'Deploying a second stent inside an under-expanded stent worsens metal burden without solving the expansion deficit.',
      '3': 'Correct — 68.0% expansion (<80%) and MSA 5.1 mm² (<5.5 mm²) warrant NC balloon post-dilatation.',
      '4': '147.1% inverts the ratio (Reference / MSA).',
    },
    pathophysiology:
      'Under-expanded stents are the single strongest procedural driver of stent thrombosis and in-stent restenosis.',
    clinicalManagementImplications:
      'EAPCI Part 1 consensus targets relative stent expansion >80% of average reference lumen area and absolute MSA >5.5 mm² on IVUS (>4.5 mm² on OCT) in non-left-main vessels.',
    examinationPearl:
      'Stent Expansion % = (MSA / Mean Reference Lumen Area) × 100. Target >80% relative expansion.',
    commonExaminationTrap:
      'Accepting a 5.1 mm² MSA in a large proximal LAD with 7.5 mm² reference lumen because the angiographic appearance looked smooth.',
    calculationSpec: {
      calculatorId: 'stent_expansion',
      inputs: { msaMm2: 5.1, referenceLumenAreaMm2: 7.5 },
      expectedValue: 68.0,
      unit: '%',
      toleranceAbs: 0.1,
      formulaLabel: 'Stent Expansion (%) = (MSA / Average Reference Lumen Area) × 100',
    },
    guidelineReferences: [
      {
        guidelineId: 'eapci-2018-intracoronary-imaging-p1',
        title: 'EAPCI Consensus on Intracoronary Imaging Part 1 (2018)',
        organization: 'EAPCI',
        year: '2018',
        citationNote: 'Optimal relative (>80%) and absolute MSA targets.',
      },
    ],
    trialReferenceIds: ['trial-ultimate', 'trial-ivus-xpl', 'trial-ilumien-iv'],
  }),

  // 020 — Advanced, correctIndex 4, Direct Area Stenosis & Flow Velocity CFR
  buildDraftMeta({
    id: 'cardio_angio_q_020',
    learnerSafeCode: 'ANGIO-Q-020',
    angioDomain: 'constructed_physiology_calculation',
    angioCurriculumCategory: 'Intracoronary imaging (IVUS & OCT)',
    difficulty: 'Advanced',
    questionType: 'Direct cross-sectional area stenosis calculation',
    scenarioDisclosure: ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    diagnosticTitle: 'Direct Lumen Area Stenosis on OCT/IVUS',
    clinicalVignette:
      'Constructed numerical teaching scenario: An OCT pullback across a focal proximal RCA lesion measures an interpolated reference lumen area of 8.0 mm² and a minimum lumen area (MLA) of 2.0 mm². What is the direct cross-sectional area stenosis (%), and what equivalent circular diameter stenosis (%) does this represent?',
    options: [
      '25.0% area stenosis (equivalent to 50.0% circular diameter stenosis)',
      '60.0% area stenosis (equivalent to 36.8% circular diameter stenosis)',
      '75.0% area stenosis (equivalent to 75.0% circular diameter stenosis)',
      '80.0% area stenosis (equivalent to 55.3% circular diameter stenosis)',
      '75.0% area stenosis (equivalent to 50.0% circular diameter stenosis)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Direct %AS = (1 − MLA / Reference Area) × 100 = (1 − 2.0 / 8.0) × 100 = 75.0%. For a circular lumen, MLD/RVD = sqrt(MLA/Reference Area) = sqrt(0.25) = 0.50, so equivalent circular diameter stenosis = (1 − 0.50) × 100 = 50.0%.',
    incorrectOptionExplanations: {
      '0': '25.0% is the residual lumen fraction (MLA / Reference Area), not the area stenosis.',
      '1': 'Arithmetic error.',
      '2': '75% area stenosis corresponds to 50% (not 75%) circular diameter stenosis.',
      '3': '1 − 2/8 = 0.75 (75%), not 80%.',
      '4': 'Correct — 75.0% area stenosis equals 50.0% circular diameter stenosis.',
    },
    pathophysiology:
      'Because lumen area scales with the square of diameter, 75% cross-sectional area reduction corresponds mathematically to exactly 50% circular diameter reduction.',
    clinicalManagementImplications:
      'Direct cross-sectional lumen area measurement by OCT or IVUS avoids geometric circular assumptions in eccentric plaques, though in non-left-main vessels physiological confirmation (FFR/iFR) remains preferred over MLA alone for ischaemia detection.',
    examinationPearl:
      '75% area stenosis = 50% circular diameter stenosis; never use a single non-LM MLA threshold alone without considering vessel size and myocardial mass.',
    commonExaminationTrap:
      'Confusing residual lumen fraction (25%) with percentage area stenosis (75%).',
    calculationSpec: {
      calculatorId: 'direct_area_stenosis',
      inputs: { referenceAreaMm2: 8.0, mlaMm2: 2.0 },
      expectedValue: 75.0,
      unit: '%',
      toleranceAbs: 0.1,
      formulaLabel: 'Direct Area Stenosis (%) = (1 − MLA / Reference Lumen Area) × 100',
    },
    guidelineReferences: [
      {
        guidelineId: 'eapci-2019-intracoronary-imaging-p2',
        title: 'EAPCI Consensus on Intracoronary Imaging Part 2 (2019)',
        organization: 'EAPCI',
        year: '2019',
        citationNote: 'Diagnostic lumen area interpretation in LM vs non-LM vessels.',
      },
    ],
  }),

  // =========================================================================
  // SECTION C: 10 GUIDELINE-BASED PCI, ANTITHROMBOTIC & REVASCULARISATION ITEMS (q_021 - q_030)
  // =========================================================================

  // 021 — Specialist, correctIndex 0, FREEDOM / Multivessel Diabetes CABG vs PCI
  buildDraftMeta({
    id: 'cardio_angio_q_021',
    learnerSafeCode: 'ANGIO-Q-021',
    angioDomain: 'guideline_pci_revascularisation',
    angioCurriculumCategory: 'Revascularisation strategy (PCI vs CABG)',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Heart Team revascularisation decision',
    diagnosticTitle: 'Multivessel CAD with Diabetes Mellitus — CABG over PCI (FREEDOM)',
    clinicalVignette:
      'A 62-year-old man with type 2 diabetes mellitus (HbA1c 7.9%), preserved LVEF (55%), and limiting CCS Class III angina despite optimal anti-anginal therapy undergoes angiography showing diffuse three-vessel CAD including proximal LAD disease with an anatomical SYNTAX score of 29. Surgical risk is low (STS 1.1%). What is the Class I recommended revascularisation strategy?',
    options: [
      'Coronary artery bypass grafting (CABG) with LIMA-to-LAD after Heart Team discussion',
      'Multivessel PCI with bare-metal stents',
      'Staged PCI to the RCA only, leaving the proximal LAD untreated',
      'Medical therapy alone without revascularisation despite refractory limiting angina',
      'Hybrid transcatheter aortic valve replacement and PCI',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In patients with diabetes mellitus and complex multivessel CAD involving the LAD (intermediate/high SYNTAX score) at acceptable surgical risk, both ESC 2024 CCS and ESC/EACTS 2018 guidelines give a Class I recommendation for CABG over PCI, grounded in FREEDOM and SYNTAX showing lower all-cause mortality and myocardial infarction with CABG.',
    incorrectOptionExplanations: {
      '0': 'Correct — CABG (with LIMA-to-LAD) provides superior survival and MI reduction in diabetic multivessel CAD (FREEDOM, SYNTAX).',
      '1': 'Bare-metal stents are obsolete for routine CAD, and even DES-PCI had higher mortality and MI than CABG in FREEDOM.',
      '2': 'Leaving severe proximal LAD disease untreated in refractory angina ignores prognostic and symptomatic benefit.',
      '3': 'Revascularisation is indicated for refractory limiting angina despite GDMT and high-risk multivessel anatomy.',
      '4': 'No aortic stenosis is present.',
    },
    pathophysiology:
      'Diabetes accelerates diffuse atherosclerosis and plaque progression; bypass grafts protect entire downstream territories beyond proximal vulnerable plaques, whereas stents treat only focal segments.',
    clinicalManagementImplications:
      'Always convene a multidisciplinary Heart Team (interventional cardiologist, cardiac surgeon, clinical cardiologist) and calculate anatomical SYNTAX and surgical risk scores (STS / EuroSCORE II).',
    examinationPearl:
      'FREEDOM trial: in diabetes + multivessel CAD, CABG reduced death and MI compared with DES-PCI (at the cost of higher early stroke).',
    commonExaminationTrap:
      'Choosing PCI in a low-surgical-risk diabetic patient with 3-vessel CAD and SYNTAX score 29.',
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Class I CABG recommendation in diabetes with multivessel CAD.',
      },
      {
        guidelineId: 'esc-eacts-2018-myocardial-revasc',
        title: '2018 ESC/EACTS Guidelines on Myocardial Revascularization',
        organization: 'ESC',
        year: '2018',
        citationNote: 'Heart Team and SYNTAX-stratified revascularisation.',
      },
    ],
    trialReferenceIds: ['trial-freedom', 'trial-syntax'],
  }),

  // 022 — Specialist, correctIndex 1, CULPRIT-SHOCK Cardiogenic Shock STEMI
  buildDraftMeta({
    id: 'cardio_angio_q_022',
    learnerSafeCode: 'ANGIO-Q-022',
    angioDomain: 'guideline_pci_revascularisation',
    angioCurriculumCategory: 'ACS & cardiogenic shock PCI',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Emergency PCI strategy in cardiogenic shock',
    diagnosticTitle: 'Culprit-Lesion-Only Index PCI in AMI Cardiogenic Shock (CULPRIT-SHOCK)',
    clinicalVignette:
      'A 71-year-old man presents with anterior STEMI complicated by cardiogenic shock (BP 78/46 mmHg on noradrenaline, lactate 5.4 mmol/L). Urgent angiography reveals an acute proximal LAD occlusion (culprit) plus chronic 80% mid-LCx and 75% mid-RCA stenoses. What is the guideline-recommended immediate PCI strategy during the index procedure?',
    options: [
      'Immediate single-session multivessel PCI of LAD, LCx, and RCA during the index procedure',
      'Culprit-lesion-only PCI (proximal LAD) during the index procedure, with consideration of staged revascularisation of non-culprit lesions after stabilisation',
      'Defer all PCI until intra-aortic balloon pump support normalises lactate over 48 hours',
      'Immediate systemic fibrinolysis instead of primary PCI',
      'Routine thrombus aspiration of all three vessels without stenting',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In CULPRIT-SHOCK, culprit-lesion-only index PCI (with optional staged non-culprit revascularisation) significantly reduced the 30-day composite of all-cause death or severe renal failure requiring RRT compared with immediate multivessel PCI (45.9% vs 55.4%). Accordingly, ESC 2023 ACS and ACC/AHA 2025 ACS guidelines recommend culprit-only index PCI in ACS with cardiogenic shock (Class I) and recommend AGAINST routine immediate multivessel PCI (Class III).',
    incorrectOptionExplanations: {
      '0': 'Immediate multivessel PCI in cardiogenic shock increased 30-day mortality and renal failure in CULPRIT-SHOCK (Class III Harm).',
      '1': 'Correct — culprit-only index PCI with staged reassessment after shock recovery.',
      '2': 'Immediate culprit revascularisation is life-saving in shock; delaying for 48 hours worsens survival.',
      '3': 'Primary PCI is strongly preferred over fibrinolysis in STEMI with cardiogenic shock.',
      '4': 'Routine thrombus aspiration is not recommended (Class III).',
    },
    pathophysiology:
      'Immediate non-culprit PCI during shock prolongs procedural ischaemia, increases contrast nephropathy risk, and risks peri-procedural MI in already failing myocardium.',
    clinicalManagementImplications:
      'Contrast carefully with haemodynamically STABLE STEMI with multivessel CAD (COMPLETE trial), where complete revascularisation (index or staged) reduces CV death or MI.',
    examinationPearl:
      'Classic board contrast: STABLE STEMI + multivessel CAD -> Complete revascularisation (COMPLETE); CARDIOGENIC SHOCK STEMI + multivessel CAD -> Culprit-only index PCI (CULPRIT-SHOCK).',
    commonExaminationTrap:
      'Extrapolating the COMPLETE trial (which excluded cardiogenic shock) to a patient in active cardiogenic shock.',
    guidelineReferences: [
      {
        guidelineId: 'esc-2023-acs',
        title: '2023 ESC Guidelines for Acute Coronary Syndromes',
        organization: 'ESC',
        year: '2023',
        citationNote: 'Culprit-only index PCI in ACS with cardiogenic shock (Class I; routine immediate multivessel PCI Class III).',
      },
      {
        guidelineId: 'acc-aha-2025-acs',
        title: '2025 ACC/AHA Guideline for Acute Coronary Syndromes',
        organization: 'ACC/AHA',
        year: '2025',
        citationNote: 'Multivessel management in cardiogenic shock vs stable STEMI.',
      },
    ],
    trialReferenceIds: ['trial-culprit-shock', 'trial-complete'],
  }),

  // 023 — Advanced, correctIndex 2, COMPLETE Trial in Stable STEMI
  buildDraftMeta({
    id: 'cardio_angio_q_023',
    learnerSafeCode: 'ANGIO-Q-023',
    angioDomain: 'guideline_pci_revascularisation',
    angioCurriculumCategory: 'ACS & cardiogenic shock PCI',
    difficulty: 'Advanced',
    questionType: 'Post-primary PCI multivessel strategy',
    diagnosticTitle: 'Complete Revascularisation in Haemodynamically Stable STEMI (COMPLETE)',
    clinicalVignette:
      'A 59-year-old haemodynamically stable man undergoes uncomplicated primary PCI of an acutely occluded RCA for inferior STEMI (TIMI 3 flow restored). Angiography also reveals an 85% proximal obtuse marginal (OM1) stenosis in a 3.0 mm vessel. Left ventricular EF is 48%, renal function is normal, and he has no shock. What is the guideline-recommended strategy for the non-culprit OM1 lesion?',
    options: [
      'Avoid revascularisation of the non-culprit lesion unless recurrent STEMI occurs',
      'Treat the non-culprit OM1 stenosis exclusively with warfarin plus aspirin',
      'Perform complete revascularisation of the significant non-culprit OM1 stenosis (either during index PCI or as a staged procedure within 45 days)',
      'Schedule urgent CABG for an isolated single non-culprit OM1 stenosis',
      'Perform routine optical coherence tomography without ever treating the stenosis',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In haemodynamically stable STEMI patients with multivessel CAD, the COMPLETE trial demonstrated that complete revascularisation (index or staged within 45 days) significantly reduced cardiovascular death or myocardial infarction (7.8% vs 10.5%; HR 0.74). Both ESC 2023 and ACC/AHA 2025 ACS guidelines give this a Class I recommendation.',
    incorrectOptionExplanations: {
      '0': 'Culprit-only strategy in stable multivessel STEMI leaves vulnerable non-culprit plaques untreated and resulted in higher CV death/MI in COMPLETE.',
      '1': 'Warfarin is not indicated for atherosclerotic CAD without a separate anticoagulation indication.',
      '2': 'Correct — complete revascularisation (index or staged within 45 days) is Class I recommended in stable STEMI.',
      '3': 'Urgent CABG is unnecessary for an uncomplicated single non-culprit OM1 lesion amenable to PCI.',
      '4': 'Diagnostics alone do not replace guideline-indicated complete revascularisation.',
    },
    pathophysiology:
      'STEMI patients frequently harbour additional non-culprit thin-cap fibroatheromas ("pan-coronary vulnerability") that drive recurrent MI if left unaddressed.',
    clinicalManagementImplications:
      'In ESC 2023 ACS guidelines, complete revascularisation of significant non-culprit lesions in stable STEMI is Class I, preferably during the index procedure or within 45 days.',
    examinationPearl:
      'COMPLETE trial benefit held whether non-culprit PCI was performed during the index hospitalisation or staged after discharge within 45 days.',
    commonExaminationTrap:
      'Confusing stable STEMI (COMPLETE -> complete revascularisation) with cardiogenic shock STEMI (CULPRIT-SHOCK -> culprit-only index PCI).',
    guidelineReferences: [
      {
        guidelineId: 'esc-2023-acs',
        title: '2023 ESC Guidelines for Acute Coronary Syndromes',
        organization: 'ESC',
        year: '2023',
        citationNote: 'Class I complete revascularisation in stable STEMI.',
      },
      {
        guidelineId: 'acc-aha-2025-acs',
        title: '2025 ACC/AHA Guideline for Acute Coronary Syndromes',
        organization: 'ACC/AHA',
        year: '2025',
        citationNote: 'Non-culprit PCI in stable STEMI.',
      },
    ],
    trialReferenceIds: ['trial-complete'],
  }),

  // 024 — Specialist, correctIndex 3, REVIVED-BCIS2 Ischaemic Cardiomyopathy
  buildDraftMeta({
    id: 'cardio_angio_q_024',
    learnerSafeCode: 'ANGIO-Q-024',
    angioDomain: 'guideline_pci_revascularisation',
    angioCurriculumCategory: 'Revascularisation strategy (PCI vs CABG)',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Evidence-based clinical trial application',
    diagnosticTitle: 'PCI in Severe Ischaemic LV Dysfunction Without Limiting Angina (REVIVED-BCIS2)',
    clinicalVignette:
      'A 68-year-old man with severe ischaemic LV systolic dysfunction (LVEF 28%), NYHA Class II dyspnoea, NO angina, extensive multivessel CAD amenable to PCI, and demonstrable myocardial viability on cardiac MRI is already receiving quadruple heart failure GDMT plus an ICD. Based on the REVIVED-BCIS2 trial, what is the expected impact of adding multivessel PCI compared with optimal medical therapy alone?',
    options: [
      'A 40% relative reduction in all-cause mortality at 3 years',
      'Dramatic normalisation of LVEF (>50%) in the majority of patients by 12 months',
      'Elimination of the need for GDMT and ICD therapy',
      'No reduction in all-cause mortality or heart failure hospitalisation, and no incremental improvement in LVEF over optimal medical therapy alone',
      'Superior survival compared with STICH CABG in every subgroup',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In REVIVED-BCIS2 (700 patients, LVEF <=35%, extensive CAD, demonstrable viability), PCI plus optimal medical therapy did NOT reduce all-cause death or heart failure hospitalisation (37.2% vs 38.0%; HR 0.99, p=0.96) and did NOT improve LVEF compared with optimal medical therapy alone.',
    incorrectOptionExplanations: {
      '0': 'No mortality benefit was seen with PCI in REVIVED-BCIS2.',
      '1': 'LVEF changes at 6 and 12 months were similar between PCI and OMT groups.',
      '2': 'Quadruple HFrEF GDMT and ICD remain essential foundations regardless of revascularisation.',
      '3': 'Correct — REVIVED-BCIS2 showed neutral mortality/HF hospitalisation and neutral LVEF impact for PCI over OMT in stable ischaemic HFrEF.',
      '4': 'REVIVED-BCIS2 did not compare PCI directly against CABG; STICHES showed 10-year mortality benefit for CABG in surgical candidates.',
    },
    pathophysiology:
      'Modern quadruple HFrEF therapy (ARNI/ACEi, beta-blocker, MRA, SGLT2i) powerfully drives reverse remodelling; routine PCI of stable stenoses without limiting angina or ACS does not add survival benefit.',
    clinicalManagementImplications:
      'In surgically eligible patients with severe ischaemic HFrEF and multivessel CAD, Heart Team evaluation favours CABG (STICHES 10-year benefit); in non-surgical candidates without refractory angina, prioritise full GDMT rather than routine PCI for viability alone.',
    examinationPearl:
      'Know the triad for stable ischaemic HFrEF: STICHES (CABG improved 10-year survival) vs REVIVED-BCIS2 (PCI did NOT reduce death/HF hospitalisation or improve LVEF over OMT).',
    commonExaminationTrap:
      'Assuming myocardial viability on MRI automatically mandates PCI to improve LVEF and survival in asymptomatic ischaemic HFrEF.',
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Revascularisation decisions in ischaemic HFrEF.',
      },
    ],
    trialReferenceIds: ['trial-revived-bcis2', 'trial-ischemia'],
  }),

  // 025 — Advanced, correctIndex 4, ARC-HBR & MASTER DAPT Short DAPT
  buildDraftMeta({
    id: 'cardio_angio_q_025',
    learnerSafeCode: 'ANGIO-Q-025',
    angioDomain: 'guideline_pci_revascularisation',
    angioCurriculumCategory: 'Antithrombotic & HBR management',
    difficulty: 'Advanced',
    questionType: 'Antithrombotic de-escalation in high bleeding risk',
    diagnosticTitle: 'ARC-HBR Criteria and Abbreviated 1-Month DAPT (MASTER DAPT)',
    clinicalVignette:
      'A 78-year-old man (age >=75 years, eGFR 26 mL/min/1.73m², haemoglobin 10.4 g/dL, prior upper GI bleed 4 months ago) undergoes uncomplicated single-vessel contemporary drug-eluting stent PCI for NSTEMI and completes 1 month of DAPT without ischaemic or bleeding events. Based on ARC-HBR criteria and the MASTER DAPT trial, which antithrombotic strategy is most appropriate?',
    options: [
      'Extend prasugrel 10 mg plus aspirin for 36 months to prevent late stent thrombosis',
      'Add full-dose rivaroxaban 20 mg daily to dual antiplatelet therapy',
      'Discontinue all antiplatelet therapy permanently at 30 days',
      'Switch to aspirin plus ticagrelor plus clopidogrel triple antiplatelet therapy',
      'Recognise High Bleeding Risk (multiple ARC-HBR major criteria) and de-escalate after 1 month of DAPT to single antiplatelet therapy (e.g., P2Y12 inhibitor monotherapy)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'This patient meets multiple ARC-HBR major criteria (haemoglobin <11 g/dL, severe CKD eGFR <30, spontaneous bleeding within 6 months) plus a minor criterion (age >=75). In MASTER DAPT, abbreviated 1-month DAPT followed by SAPT in HBR patients was non-inferior for net and major adverse cardiac/cerebral events and significantly reduced major/clinically relevant non-major bleeding.',
    incorrectOptionExplanations: {
      '0': 'Prasugrel 10 mg is generally avoided in patients >=75 years and prolonged 36-month DAPT carries prohibitive bleeding hazard in ARC-HBR patients.',
      '1': 'Full-dose anticoagulation has no indication here and causes excessive bleeding with DAPT.',
      '2': 'Stopping all antiplatelet therapy completely exposes the fresh stent to high stent thrombosis risk.',
      '3': 'Triple antiplatelet therapy has no evidence base and causes severe haemorrhage.',
      '4': 'Correct — ARC-HBR positive (>=1 major or >=2 minor criteria); abbreviated 1-month DAPT followed by SAPT reduces bleeding without excess ischaemic events (MASTER DAPT).',
    },
    pathophysiology:
      'Modern thin-strut biocompatible drug-eluting stents endothelialise rapidly, allowing shorter DAPT durations in HBR patients without the late thrombosis penalty seen with first-generation stents.',
    clinicalManagementImplications:
      'Always formally score ARC-HBR (>=1 major OR >=2 minor criteria) at the time of PCI, co-prescribe a proton pump inhibitor, and tailor DAPT duration (1–3 months in HBR) with P2Y12 inhibitor monotherapy (clopidogrel or ticagrelor per TWILIGHT/MASTER DAPT).',
    examinationPearl:
      'ARC-HBR definition: >=1 MAJOR criterion (e.g. OAC, eGFR <30, Hb <11, prior bleed <6 mo, platelets <100k, active malignancy, prior ICH) OR >=2 MINOR criteria (age >=75, eGFR 30–59, Hb 11–12.9, prior bleed 6–12 mo, long-term NSAID/steroid).',
    commonExaminationTrap:
      'Mandating 12 months of potent DAPT in a patient with multiple ARC-HBR major criteria and recent GI haemorrhage.',
    guidelineReferences: [
      {
        guidelineId: 'arc-hbr-2019-consensus',
        title: 'ARC-HBR Consensus Definition of High Bleeding Risk in PCI (2019)',
        organization: 'ARC-HBR',
        year: '2019',
        citationNote: 'Major and minor HBR diagnostic criteria.',
      },
      {
        guidelineId: 'esc-2023-acs',
        title: '2023 ESC Guidelines for Acute Coronary Syndromes',
        organization: 'ESC',
        year: '2023',
        citationNote: 'Abbreviated DAPT in HBR patients after ACS PCI.',
      },
    ],
    trialReferenceIds: ['trial-master-dapt', 'trial-twilight'],
  }),

  // 026 — Advanced, correctIndex 0, AF + PCI Antithrombotic Strategy
  buildDraftMeta({
    id: 'cardio_angio_q_026',
    learnerSafeCode: 'ANGIO-Q-026',
    angioDomain: 'guideline_pci_revascularisation',
    angioCurriculumCategory: 'Antithrombotic & HBR management',
    difficulty: 'Advanced',
    questionType: 'Antithrombotic regimen in AF undergoing PCI',
    diagnosticTitle: 'DOAC + Clopidogrel Dual Pathway After Brief Triple Therapy in AF + PCI',
    clinicalVignette:
      'A 72-year-old woman with permanent atrial fibrillation (CHA2DS2-VASc 4, eGFR 68 mL/min/1.73m²) on apixaban 5 mg twice daily undergoes uncomplicated elective PCI of the mid-LAD for chronic coronary syndrome. Which post-PCI antithrombotic regimen is recommended by ESC and ACC/AHA guidelines to balance stroke, stent thrombosis, and bleeding risks?',
    options: [
      'Apixaban + clopidogrel + aspirin for up to 1 week (in-hospital), then apixaban + clopidogrel for 6 months (up to 12 months if high ischaemic risk), then apixaban monotherapy long-term',
      'Apixaban + ticagrelor + aspirin triple therapy for 12 full months',
      'Stop apixaban permanently and prescribe aspirin + prasugrel for 12 months',
      'Warfarin (INR 2.5–3.5) + prasugrel + aspirin for 6 months',
      'Aspirin monotherapy alone without anticoagulation or P2Y12 inhibition',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'For AF patients undergoing PCI, ESC and ACC/AHA guidelines recommend a DOAC over VKA, brief triple therapy (DOAC + clopidogrel + aspirin) for <=1 week (extended up to 1 month only when stent thrombosis risk outweighs bleeding risk), followed by dual antithrombotic therapy (DOAC + clopidogrel) for 6 months in CCS (12 months in ACS), then DOAC monotherapy thereafter. Potent P2Y12 inhibitors (prasugrel/ticagrelor) are avoided in triple therapy.',
    incorrectOptionExplanations: {
      '0': 'Correct — brief <=1-week triple therapy, then DOAC + clopidogrel, transitioning to DOAC monotherapy.',
      '1': '12-month triple therapy with ticagrelor carries extreme major bleeding hazard and is contraindicated.',
      '2': 'Stopping OAC leaves the patient unprotected against cardioembolic stroke (CHA2DS2-VASc 4).',
      '3': 'High-INR warfarin plus prasugrel triple therapy causes unacceptable intracranial and GI bleeding.',
      '4': 'Aspirin alone fails to prevent both AF stroke and acute stent thrombosis.',
    },
    pathophysiology:
      'Combining OAC with dual antiplatelet therapy multiplies bleeding risk ~2–3 fold; trials (AUGUSTUS, PIONEER AF-PCI, RE-DUAL PCI, ENTRUST-AF PCI) established that early aspirin discontinuation preserves ischaemic safety while slashing major bleeding.',
    clinicalManagementImplications:
      'Co-prescribe a PPI during combined antithrombotic therapy, prefer radial access, and choose clopidogrel as the P2Y12 inhibitor of choice alongside a DOAC.',
    examinationPearl:
      'Default AF + PCI timeline (ESC): <=1 week Triple (DOAC+Clopidogrel+ASA) -> Dual (DOAC+Clopidogrel) for 6 mo (CCS) or 12 mo (ACS) -> DOAC alone lifelong.',
    commonExaminationTrap:
      'Continuing triple therapy for 6–12 months or pairing prasugrel/ticagrelor with a DOAC and aspirin.',
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Post-PCI antithrombotic management in patients requiring OAC.',
      },
      {
        guidelineId: 'esc-2023-acs',
        title: '2023 ESC Guidelines for Acute Coronary Syndromes',
        organization: 'ESC',
        year: '2023',
        citationNote: 'Default <=1-week triple therapy followed by DOAC + clopidogrel.',
      },
    ],
  }),

  // 027 — Specialist, correctIndex 1, Intracoronary Imaging Guidance in Complex PCI
  buildDraftMeta({
    id: 'cardio_angio_q_027',
    learnerSafeCode: 'ANGIO-Q-027',
    angioDomain: 'guideline_pci_revascularisation',
    angioCurriculumCategory: 'Intracoronary imaging (IVUS & OCT)',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline-directed procedural optimisation',
    diagnosticTitle: 'Class I Intracoronary Imaging Guidance in Complex / Left Main / Bifurcation PCI',
    clinicalVignette:
      'A 66-year-old man is scheduled for PCI of a distal left main true bifurcation lesion (Medina 1,1,1) with heavy concentric calcification and a long proximal LAD segment. Considering RENOVATE-COMPLEX-PCI, OCTOBER, ULTIMATE, and the 2024 ESC Chronic Coronary Syndromes Guidelines, what is the role of intracoronary imaging (IVUS or OCT) during this procedure?',
    options: [
      'Contraindicated in left main bifurcations because imaging catheters obstruct coronary flow',
      'Strongly recommended (Class I in ESC 2024 CCS for anatomically complex lesions including LMCA, true bifurcations, and long lesions) to guide lesion preparation, stent sizing, and post-PCI optimisation',
      'Useful only for research registries with no demonstrated reduction in target-vessel failure',
      'OCT is strictly superior to IVUS for ostial left main lesions because blood clearance is effortless at the aorto-ostium',
      'Should be performed only after stent thrombosis has already occurred',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The 2024 ESC CCS Guidelines upgraded intracoronary imaging guidance (IVUS or OCT) to a Class I recommendation for anatomically complex PCI (left main stem, true bifurcations, long lesions), supported by RENOVATE-COMPLEX-PCI, OCTOBER, IVUS-XPL, and ULTIMATE showing lower target-vessel failure and MACE.',
    incorrectOptionExplanations: {
      '0': 'IVUS is specifically recommended for LMCA PCI; imaging catheters are routinely used safely.',
      '1': 'Correct — Class I in 2024 ESC CCS for complex PCI (LMCA, true bifurcations, long lesions).',
      '2': 'Multiple RCTs (RENOVATE-COMPLEX-PCI, OCTOBER, ULTIMATE, IVUS-XPL) proved significant clinical reductions in TVF/MACE.',
      '3': 'IVUS (not OCT) is preferred for ostial LMCA lesions because OCT requires complete blood clearance with contrast, which is difficult at the aorto-ostial junction.',
      '4': 'Prospective guidance during index complex PCI prevents stent failure rather than merely diagnosing it retrospectively.',
    },
    pathophysiology:
      'Intracoronary imaging quantifies calcium arc/thickness/length to guide atherectomy or intravascular lithotripsy, defines true EEM vessel diameters, and detects under-expansion or edge dissection invisible on 2D angiography.',
    clinicalManagementImplications:
      'Use IVUS for aorto-ostial/LMCA and severe renal dysfunction (contrast-sparing); use OCT when ultrahigh axial resolution (10–20 µm) is needed for thrombus, plaque erosion, calcium thickness, or complex bifurcation strut recrossing.',
    examinationPearl:
      'Ostial Left Main + CKD -> prefer IVUS (no blood flush needed, deeper tissue penetration). Ambiguous ACS culprit (plaque rupture vs erosion) or stent-strut check -> OCT excels.',
    commonExaminationTrap:
      'Choosing OCT for an aorto-ostial left main stenosis where blood clearance is unreliable.',
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Class I upgrade for IVUS/OCT in complex PCI (LMCA, true bifurcations, long lesions).',
      },
      {
        guidelineId: 'eapci-2018-intracoronary-imaging-p1',
        title: 'EAPCI Consensus on Intracoronary Imaging Part 1 (2018)',
        organization: 'EAPCI',
        year: '2018',
        citationNote: 'IVUS vs OCT technical strengths and optimisation algorithms.',
      },
    ],
    trialReferenceIds: ['trial-renovate-complex-pci', 'trial-october', 'trial-ultimate', 'trial-ivus-xpl'],
  }),

  // 028 — Specialist, correctIndex 2, Left Main EXCEL vs NOBLE nuances
  buildDraftMeta({
    id: 'cardio_angio_q_028',
    learnerSafeCode: 'ANGIO-Q-028',
    angioDomain: 'guideline_pci_revascularisation',
    angioCurriculumCategory: 'Revascularisation strategy (PCI vs CABG)',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Comparative trial & guideline synthesis',
    diagnosticTitle: 'Unprotected Left Main CAD — Low vs High SYNTAX Score (EXCEL & NOBLE)',
    clinicalVignette:
      'A 69-year-old non-diabetic man with low surgical risk has isolated distal left main stenosis with an anatomical SYNTAX score of 18 (low complexity). During Heart Team counselling regarding PCI versus CABG based on EXCEL, NOBLE, and 5-year meta-analyses, which statement accurately reflects the evidence?',
    options: [
      'PCI is strictly forbidden in unprotected left main disease regardless of SYNTAX score',
      'CABG and PCI have identical repeat revascularisation rates at 5 years',
      'In low-to-intermediate complexity LMCA disease (SYNTAX <=22), PCI is a reasonable alternative to CABG with similar 5-year cardiovascular mortality, though CABG carries lower spontaneous MI and repeat revascularisation rates',
      'NOBLE showed PCI was superior to CABG for 5-year MACCE',
      'EXCEL excluded all distal left main bifurcation lesions',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In low-complexity LMCA disease (SYNTAX <=22), both CABG and PCI are reasonable options after Heart Team discussion. Individual patient data meta-analyses of SYNTAX, PRECOMBAT, NOBLE, and EXCEL show similar 5-year all-cause/CV mortality in low-to-intermediate complexity LMCA, whereas CABG consistently yields lower spontaneous MI and repeat revascularisation (and remains strongly preferred for high SYNTAX >=33).',
    incorrectOptionExplanations: {
      '0': 'PCI is an established option in low-to-intermediate complexity unprotected LMCA disease (SYNTAX <=22).',
      '1': 'Both EXCEL and NOBLE demonstrated higher repeat revascularisation rates with PCI than with CABG.',
      '2': 'Correct — nuanced shared Heart Team decision balancing less invasive recovery (PCI) against lower repeat revascularisation/spontaneous MI (CABG).',
      '3': 'NOBLE found CABG superior to PCI for 5-year MACCE (driven by non-procedural MI and repeat revascularisation), with similar all-cause mortality.',
      '4': 'Over 80% of EXCEL patients had distal left main bifurcation disease.',
    },
    pathophysiology:
      'Distal LMCA bifurcations carry higher technical stenting complexity and late restenosis risk compared with ostial/shaft lesions, making IVUS guidance essential whenever LMCA PCI is selected.',
    clinicalManagementImplications:
      'Mandatory Heart Team review with SYNTAX score stratification; if PCI is chosen for LMCA, IVUS optimisation (Class I) is strongly indicated.',
    examinationPearl:
      'LMCA trial synthesis: Similar 5-year mortality in low/intermediate SYNTAX, but lower spontaneous MI and repeat revascularisation with CABG; high SYNTAX (>=33) -> CABG Class I, PCI Class III.',
    commonExaminationTrap:
      'Claiming NOBLE proved PCI non-inferior to CABG (NOBLE favoured CABG for MACCE) or ignoring the SYNTAX score boundary.',
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Updated Heart Team recommendations for left main revascularisation.',
      },
      {
        guidelineId: 'esc-eacts-2018-myocardial-revasc',
        title: '2018 ESC/EACTS Guidelines on Myocardial Revascularization',
        organization: 'ESC',
        year: '2018',
        citationNote: 'SYNTAX-stratified LMCA PCI vs CABG guidance.',
      },
    ],
    trialReferenceIds: ['trial-excel', 'trial-noble', 'trial-syntax'],
  }),

  // 029 — Advanced, correctIndex 3, ORBITA-2 & ISCHEMIA Symptom vs Prognosis
  buildDraftMeta({
    id: 'cardio_angio_q_029',
    learnerSafeCode: 'ANGIO-Q-029',
    angioDomain: 'guideline_pci_revascularisation',
    angioCurriculumCategory: 'Revascularisation strategy (PCI vs CABG)',
    difficulty: 'Advanced',
    questionType: 'Evidence-based patient counselling',
    diagnosticTitle: 'Symptom Relief vs Mortality Benefit in Stable Single-Vessel CAD (ISCHEMIA & ORBITA-2)',
    clinicalVignette:
      'A 61-year-old man with chronic stable angina (CCS Class II–III), preserved LVEF (60%), no left main disease on CTCA, and an isolated physiologically significant (FFR 0.72) mid-LAD stenosis asks what benefit PCI offers compared with medical therapy. Synthesising COURAGE, ISCHEMIA, and ORBITA-2, which counselling statement is most accurate?',
    options: [
      'PCI in stable single-vessel mid-LAD disease eliminates the need for statins and antiplatelet therapy',
      'ISCHEMIA proved routine early PCI reduces all-cause mortality by 35% in stable moderate-to-severe ischaemia',
      'ORBITA-2 proved PCI provides zero placebo-controlled angina relief compared with sham procedure',
      'Routine PCI does not reduce all-cause mortality over optimal GDMT in non-left-main stable CAD with preserved LVEF (COURAGE/ISCHEMIA), but provides genuine placebo-controlled angina symptom relief (ORBITA-2)',
      'ISCHEMIA-CKD showed early invasive PCI improved survival in advanced dialysis-dependent CKD',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'COURAGE and ISCHEMIA demonstrated that in stable non-left-main CAD with preserved LVEF, an initial invasive strategy does not reduce all-cause mortality compared with optimal GDMT. Conversely, ORBITA-2 (placebo-controlled, off background anti-anginals) conclusively proved that PCI produces genuine, clinically meaningful reductions in angina symptom score and frequency.',
    incorrectOptionExplanations: {
      '0': 'High-intensity statin and secondary prevention GDMT remain lifelong essentials after PCI.',
      '1': 'ISCHEMIA showed no statistically significant reduction in primary ischaemic composite or all-cause death at median 3.2 years (though spontaneous MI was lower and angina relief greater).',
      '2': 'ORBITA-2 demonstrated a statistically significant improvement in angina symptom score with PCI vs placebo (OR 2.21, p<0.001).',
      '3': 'Correct — accurate synthesis of prognostic neutrality (COURAGE/ISCHEMIA) and authentic anti-anginal efficacy (ORBITA-2).',
      '4': 'ISCHEMIA-CKD showed no reduction in death or MI with early invasive strategy in advanced CKD (eGFR <30), with higher stroke and dialysis initiation risk.',
    },
    pathophysiology:
      'Relieving a focal flow-limiting stenosis increases hyperaemic myocardial blood flow during exertion (reducing exertional angina), while systemic atheroprotective medical therapy stabilises diffuse vulnerable plaques across the entire coronary tree.',
    clinicalManagementImplications:
      'In chronic coronary syndromes without high-risk prognostic anatomy (LMCA, 3-vessel with impaired LVEF, etc.), counsel patients honestly that PCI is primarily a symptom-relief tool complementing lifelong GDMT.',
    examinationPearl:
      'Pair ISCHEMIA (no mortality reduction in stable non-LM CAD) + ORBITA-2 (true placebo-controlled angina relief) + ISCHEMIA-CKD (no benefit, higher stroke in advanced CKD).',
    commonExaminationTrap:
      'Telling a patient with stable single-vessel CAD and normal LVEF that stenting is required to prevent sudden death, or conversely claiming ORBITA-2 showed PCI is pure placebo.',
    guidelineReferences: [
      {
        guidelineId: 'esc-2024-ccs',
        title: '2024 ESC Guidelines for Chronic Coronary Syndromes',
        organization: 'ESC',
        year: '2024',
        citationNote: 'Symptom vs prognostic indications for myocardial revascularisation.',
      },
    ],
    trialReferenceIds: ['trial-courage', 'trial-ischemia', 'trial-ischemia-ckd', 'trial-orbita', 'trial-orbita-2'],
  }),

  // 030 — Specialist, correctIndex 4, Acute Ellis Type III Coronary Perforation Management
  buildDraftMeta({
    id: 'cardio_angio_q_030',
    learnerSafeCode: 'ANGIO-Q-030',
    angioDomain: 'guideline_pci_revascularisation',
    angioCurriculumCategory: 'Interventional complications & bailout',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Emergency catheterisation laboratory bailout',
    diagnosticTitle: 'Immediate Management of Ellis Type III Coronary Perforation',
    clinicalVignette:
      'During high-pressure post-dilatation of a heavily calcified proximal LAD stent, contrast angiography reveals free extravasation (jet streaming >=1 mm) directly into the pericardial space (Ellis Type III perforation). Blood pressure drops acutely to 72/44 mmHg with pulsus paradoxus and echocardiographic pericardial effusion. What is the single most urgent immediate catheterisation-laboratory action?',
    options: [
      'Immediately pull out the coronary guidewire and guiding catheter to stop vessel trauma',
      'Administer an immediate bolus of glycoprotein IIb/IIIa inhibitor to prevent stent thrombosis',
      'Perform high-pressure oversized balloon inflation distal to the perforation',
      'Transfer the patient directly to the ward for serial troponins and repeat echo in 4 hours',
      'Immediate prolonged low-pressure balloon tamponade across the perforation site while maintaining wire position, plus emergency pericardiocentesis and preparation for covered stent deployment',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Ellis Type III large-vessel coronary perforation is a life-threatening emergency. The immediate priority is prolonged balloon inflation (1:1 vessel size at low pressure) directly across the perforation WITHOUT losing wire access, simultaneous emergency pericardiocentesis for cardiac tamponade, haemodynamic support, and preparation of a covered stent (often via ping-pong dual-guide technique) with judicious anticoagulation reversal only after intracoronary gear safety is considered.',
    incorrectOptionExplanations: {
      '0': 'Never pull the guidewire — losing wire access prevents immediate balloon tamponade and covered stent delivery.',
      '1': 'GP IIb/IIIa inhibitors worsen catastrophic intrapericardial haemorrhage and must be stopped immediately.',
      '2': 'Inflating distal to the perforation fails to seal the proximal leak and increases upstream pressure across the tear.',
      '3': 'Cardiac tamponade from Ellis Type III perforation is rapidly fatal without immediate cath-lab sealing and drainage.',
      '4': 'Correct — immediate balloon tamponade keeping wire access + pericardiocentesis + covered stent sealing.',
    },
    pathophysiology:
      'Free transmural arterial rupture rapidly fills the rigid pericardial sac, raising intrapericardial pressure above right-heart filling pressures and causing obstructive cardiogenic shock (tamponade).',
    clinicalManagementImplications:
      'Keep emergency perforation kits (covered stents, microcatheters, coils, pericardiocentesis tray) immediately available in every PCI lab; use intracoronary imaging to avoid oversizing balloons in calcified eccentric vessels.',
    examinationPearl:
      'Ellis Classification: Type I (extraluminal crater), Type II (pericardial/myocardial blush without jet), Type III (frank jet streaming >=1 mm into pericardium or cavity — highest tamponade/mortality risk).',
    commonExaminationTrap:
      'Pulling the coronary guidewire out first or reversing heparin with protamine prematurely while catheters/stents sit thrombosing in the proximal LMCA before balloon control is established.',
    guidelineReferences: [
      {
        guidelineId: 'eapci-2018-intracoronary-imaging-p1',
        title: 'EAPCI Consensus on Intracoronary Imaging Part 1 (2018)',
        organization: 'EAPCI',
        year: '2018',
        citationNote: 'Vessel sizing and calcium assessment to prevent perforation.',
      },
      {
        guidelineId: 'esc-eacts-2018-myocardial-revasc',
        title: '2018 ESC/EACTS Guidelines on Myocardial Revascularization',
        organization: 'ESC',
        year: '2018',
        citationNote: 'Procedural safety and bailout preparedness during complex PCI.',
      },
    ],
  }),
];

export const ANGIO_PILOT_QUESTION_BY_ID: Record<string, AngioPilotQuestionRecord> =
  Object.fromEntries(ANGIO_PILOT_QUESTIONS.map((q) => [q.id, q]));
