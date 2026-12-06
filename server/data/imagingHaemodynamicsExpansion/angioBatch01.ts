/**
 * Phase 7D — Coronary Angiography & PCI Expansion Batch 01 (Items 1–14 of 70)
 * Topics: Coronary anatomy & projections (+10), Coronary anomalies & collaterals (+4)
 */

import type { AngioPilotQuestionRecord } from '../../../src/types/angiography.ts';
import { buildAngioExpansionQuestion } from './helpers.ts';

export const ANGIO_EXPANSION_BATCH_01: AngioPilotQuestionRecord[] = [
  buildAngioExpansionQuestion({
    num: 1,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    subcategory: 'Standard Fluoroscopic Projections',
    difficulty: 'Foundation',
    questionType: 'Most appropriate angiographic projection',
    diagnosticTitle: 'RAO Caudal View for Left Circumflex and Obtuse Marginal Anatomy',
    clinicalVignette:
      'A 64-year-old man with non-ST-elevation myocardial infarction and lateral T-wave inversions undergoes radial coronary angiography. The mid left circumflex (LCx) artery and its first two obtuse marginal (OM) branches overlap heavily on cranial views. Which single standard projection best elongates the proximal-to-mid LCx and separates the obtuse marginal bifurcations?',
    options: [
      'RAO 30° / Caudal 25°',
      'LAO 45° / Cranial 25°',
      'AP Cranial 35°',
      'Straight Lateral 90°',
      'LAO 30° straight',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'RAO 30° / Caudal 25° unfolds the atrioventricular groove, projecting the proximal-to-mid LCx and obtuse marginal branches inferiorly and cleanly separating them from the LAD and diagonal vessels.',
    incorrectOptionExplanations: {
      '0': 'Correct — RAO caudal is the primary working projection for the proximal/mid LCx and obtuse marginal origins.',
      '1': 'LAO cranial opens the mid-LAD/diagonal bifurcation and septal perforators but foreshortens the LCx.',
      '2': 'AP cranial elongates the mid-LAD and highlights diagonal ostia while overlapping the proximal LCx.',
      '3': 'Straight lateral is chiefly helpful for mid-to-distal LAD, LIMA-to-LAD touchdown, and diagonal overlap resolution.',
      '4': 'Straight LAO is a classic right coronary artery projection and does not unfold the LCx/OM tree.',
    },
    pathophysiology:
      'Because the LCx courses posteriorly along the left atrioventricular groove, caudal angulation combined with RAO rotation aligns the X-ray beam perpendicular to the posterior AV groove.',
    clinicalManagementImplications:
      'Failure to acquire a steep RAO caudal view frequently misses tight ostial OM lesions responsible for lateral NSTEMI.',
    examinationPearl:
      'Think "Caudal = Circumflex": LAO caudal opens the distal LMCA/ostial LCx; RAO caudal elongates the main LCx and OM branches.',
    commonExaminationTrap:
      'Using cranial projections to rule out LCx culprit lesions, where the LCx is severely foreshortened.',
    guidelineIds: ['esc-2023-acs', 'ebc-2024-bifurcation-18th'],
  }),

  buildAngioExpansionQuestion({
    num: 2,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    subcategory: 'Standard Fluoroscopic Projections',
    difficulty: 'Foundation',
    questionType: 'Most appropriate angiographic projection',
    diagnosticTitle: 'LAO Cranial Projection for RCA Crux, PDA, and Posterolateral Bifurcation',
    clinicalVignette:
      'During primary PCI for inferior STEMI, a right-dominant right coronary artery (RCA) shows restored flow after wiring, but the distal bifurcation at the crux into the posterior descending artery (PDA) and posterolateral ventricular (PLV) branch is severely foreshortened on straight LAO 30°. Which projection best separates the distal RCA crux bifurcation?',
    options: [
      'LAO 30° / Cranial 25° (or AP Cranial 30°)',
      'RAO 30° / Caudal 25°',
      'LAO 45° / Caudal 30°',
      'RAO 30° straight',
      'AP Caudal 30°',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'LAO 30° / Cranial 25° (or AP cranial) tilts the beam perpendicular to the inferior diaphragmatic surface, opening the distal RCA crux and cleanly separating the PDA from the posterolateral ventricular branches.',
    incorrectOptionExplanations: {
      '0': 'Correct — LAO cranial or AP cranial is the standard projection for inspecting the distal RCA bifurcation at the crux.',
      '1': 'RAO caudal foreshortens the distal RCA crux and is used primarily for the LCx.',
      '2': 'LAO caudal (Spider view) is used for the distal LMCA bifurcation, not the RCA crux.',
      '3': 'Straight RAO elongates the mid-RCA and PDA length but overlaps the crux bifurcation.',
      '4': 'AP caudal severely foreshortens the distal RCA and PDA.',
    },
    pathophysiology:
      'The distal RCA travels anteriorly-to-posteriorly along the diaphragmatic border before dividing at the crux; cranial angulation prevents overlap of the PDA and PLV branches.',
    clinicalManagementImplications:
      'Accurate crux visualisation prevents inadvertent jailing of a large PDA or PLV during distal RCA stenting.',
    examinationPearl:
      'RCA imaging triad: Straight LAO = proximal/mid RCA; Straight RAO = mid RCA and PDA course; LAO/AP Cranial = distal RCA crux bifurcation.',
    commonExaminationTrap:
      'Assessing distal RCA bifurcation severity solely from straight LAO, where the crux turns directly toward the image intensifier.',
    guidelineIds: ['esc-2023-acs', 'ebc-2024-bifurcation-18th'],
  }),

  buildAngioExpansionQuestion({
    num: 3,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    subcategory: 'Left Main Ostial Assessment',
    difficulty: 'Advanced',
    questionType: 'Angiographic haemodynamics and catheter safety',
    diagnosticTitle: 'Ventricularisation of Aortic Pressure on Left Main Engagement',
    clinicalVignette:
      'A 71-year-old woman with crescendo angina undergoes radial coronary angiography. Upon engaging the left main coronary artery (LMCA) ostium with a 6 Fr EBU 3.5 catheter, the aortic pressure waveform abruptly drops from 132/74 mmHg to 128/14 mmHg with loss of the dicrotic notch and a steep diastolic dip. What is the most immediate appropriate action?',
    options: [
      'Immediately disengage the catheter from the LMCA ostium and perform a non-selective aortic cusp test injection',
      'Administer 200 mcg intracoronary nitroglycerin through the wedged catheter and acquire a prolonged cine run',
      'Advance a 0.014-inch workhorse guidewire immediately before pulling back the catheter',
      'Flush the catheter forcefully with 10 mL of heparinised saline to clear presumed air damping',
      'Switch directly to an Amplatz Left 2 (AL2) guide catheter to achieve deeper ostial seating',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Ventricularisation (abrupt fall in diastolic pressure to LV end-diastolic levels with loss of the dicrotic notch) indicates critical ostial LMCA stenosis or catheter-induced ostial spasm/occlusion. Injecting contrast while ventricularised risks lethal iatrogenic LMCA dissection or ventricular fibrillation; immediate disengagement and a cautious non-selective cusp injection are mandatory.',
    incorrectOptionExplanations: {
      '0': 'Correct — immediate disengagement prevents hydraulic LMCA dissection and catastrophic ischaemia, followed by non-selective cusp imaging.',
      '1': 'Injecting nitroglycerin or contrast into a wedged, ventricularised LMCA risks hydraulic ostial dissection and cardiac arrest.',
      '2': 'Leaving an occlusive guide catheter wedged in a critical LMCA ostium causes rapid global LV ischaemia and haemodynamic collapse.',
      '3': 'Forceful flushing through a ventricularised catheter can directly dissect the left main ostium; moreover, air bubbles cause damping (blunted waveform), not ventricularisation.',
      '4': 'Deeply seating an AL2 catheter worsens ostial trauma and increases dissection risk in ostial LMCA disease.',
    },
    pathophysiology:
      'When the catheter tip completely occludes a tight coronary ostium, the catheter lumen transmits distal coronary diastolic runoff pressure approaching LV end-diastolic pressure instead of aortic pressure.',
    clinicalManagementImplications:
      'Use non-selective cusp injections, side-hole guide catheters only when strictly understood (recognising they mask true ischaemia), or IVUS after careful wiring with a less aggressive curve.',
    examinationPearl:
      'Damping = both systolic and diastolic pressures drop with flattened waveform; Ventricularisation = diastolic pressure plunges toward 0–15 mmHg with steep systolic peak and no dicrotic notch.',
    commonExaminationTrap:
      'Confusing ventricularisation with transducer damping and attempting a forceful saline flush or contrast injection.',
    guidelineIds: ['esc-2024-ccs', 'esc-eacts-2018-myocardial-revasc'],
  }),

  buildAngioExpansionQuestion({
    num: 4,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    subcategory: 'Coronary Arterial Anatomy',
    difficulty: 'Foundation',
    questionType: 'Anatomical blood supply correlation',
    diagnosticTitle: 'AV Nodal Artery Origin and Conduction Disturbance in Inferior STEMI',
    clinicalVignette:
      'A 68-year-old man presents with acute inferior STEMI and complete atrioventricular block with a narrow-complex junctional escape rhythm at 44 bpm. Coronary angiography confirms a right-dominant circulation with proximal RCA occlusion. From which anatomical segment does the atrioventricular (AV) nodal artery most commonly originate?',
    options: [
      'The U-turn of the dominant distal RCA (or dominant distal LCx) at the crux of the heart',
      'The first septal perforator of the proximal left anterior descending artery',
      'The conus branch arising independently from the right sinus of Valsalva',
      'The sinoatrial nodal branch arising from the proximal RCA',
      'The acute marginal branch perfusing the right ventricular free wall',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The AV nodal artery arises from the dominant coronary artery at the crux of the heart (~85–90% from the distal RCA, ~10–15% from a dominant distal LCx). Proximal occlusion of the dominant vessel causes ischaemic/vagally mediated supra-Hisian AV block that is usually narrow-complex and reversible with reperfusion.',
    incorrectOptionExplanations: {
      '0': 'Correct — the AV nodal artery originates at the crux from whichever vessel is dominant (usually distal RCA).',
      '1': 'The first septal perforator supplies the His bundle and proximal bundle branches, causing wide-complex infra-Hisian block in anterior STEMI.',
      '2': 'The conus branch supplies the RV outflow tract and forms Vieussens’ arterial ring collateral to the LAD, not the AV node.',
      '3': 'The SA nodal artery arises from the proximal RCA (~60%) or proximal LCx (~40%) and supplies the sinus node, not the AV node.',
      '4': 'Acute marginal branches perfuse the anterior/lateral RV free wall and are implicated in RV myocardial infarction.',
    },
    pathophysiology:
      'Supra-Hisian AV nodal ischaemia plus Bezold–Jarisch vagal reflex in inferior STEMI slows AV nodal conduction but generally recovers within days after prompt culprit artery reperfusion.',
    clinicalManagementImplications:
      'Prioritise urgent primary PCI and temporary atropine/transvenous pacing if haemodynamically unstable; avoid premature permanent pacemaker implantation.',
    examinationPearl:
      'Inferior MI AV block = AV nodal artery (crux) -> narrow escape, usually transient. Anterior MI AV block = septal perforators -> wide infra-Hisian escape, high mortality and often requires permanent pacing.',
    commonExaminationTrap:
      'Assuming the SA nodal artery and AV nodal artery arise from the same proximal segment of the RCA.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 5,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    subcategory: 'LAD vs LCx Angiographic Differentiation',
    difficulty: 'Foundation',
    questionType: 'Angiographic landmark identification',
    diagnosticTitle: 'Distinguishing LAD from LCx and Ramus Intermedius on Angiography',
    clinicalVignette:
      'A trainee reviewing a left coronary angiogram in RAO cranial and LAO cranial views is uncertain which large anterior vessel is the left anterior descending (LAD) artery versus a large diagonal or ramus intermedius branch. Which angiographic feature most reliably identifies the true LAD?',
    options: [
      'Gives off straight septal perforating branches diving vertically into the interventricular septum and wraps toward the cardiac apex',
      'Courses strictly within the left atrioventricular groove adjacent to the coronary sinus on LAO caudal view',
      'Originates between the LAD and LCx as a trifurcation and courses exclusively along the lateral LV wall without septal branches',
      'Displays a C-shaped contour in straight LAO with acute marginal branches pointing anteriorly',
      'Always terminates proximal to the cardiac apex without supplying the inferior apical wall',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The definitive angiographic hallmarks of the LAD are its septal perforating branches penetrating perpendicularly into the interventricular septum and its course along the anterior interventricular groove toward (and often wrapping around) the LV apex.',
    incorrectOptionExplanations: {
      '0': 'Correct — septal perforators and apical course in the anterior interventricular groove uniquely identify the LAD.',
      '1': 'Running in the left atrioventricular groove alongside the coronary sinus defines the left circumflex artery, not the LAD.',
      '2': 'A trifurcation vessel coursing along the anterolateral wall without septal branches is a ramus intermedius.',
      '3': 'A C-shaped contour in straight LAO with acute marginal branches characterises the right coronary artery.',
      '4': 'A wrap-around (type III) LAD commonly extends around the apex to supply the distal inferior wall.',
    },
    pathophysiology:
      'Embryologically, the LAD occupies the anterior interventricular sulcus and provides the primary anterior two-thirds septal blood supply via septal perforators.',
    clinicalManagementImplications:
      'Misidentifying a large diagonal or ramus intermedius as the LAD risks stenting the wrong branch or leaving an occluded proximal LAD untreated.',
    examinationPearl:
      'Septal perforators = LAD; AV groove movement like a "fishhook" with the coronary sinus = LCx.',
    commonExaminationTrap:
      'Mistaking a large first diagonal or ramus intermedius for a flush-occluded LAD when no septal perforators are seen arising from the vessel.',
    guidelineIds: ['esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 6,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    subcategory: 'Graft Angiography',
    difficulty: 'Advanced',
    questionType: 'Post-CABG angiographic localisation',
    diagnosticTitle: 'Identifying LIMA-to-LAD Touchdown and Competitive Flow on Angiography',
    clinicalVignette:
      'A 72-year-old man who underwent CABG 6 years ago (LIMA to LAD, saphenous vein grafts to OM1 and PDA) presents with exertional angina. Selective left internal mammary artery (LIMA) angiography shows a patent proximal LIMA that tapers markedly ("string sign") near a distal anastomosis with minimal antegrade opacification, whereas native left coronary angiography demonstrates only a moderate 45% proximal LAD stenosis with brisk TIMI 3 flow. What is the most likely explanation?',
    options: [
      'Competitive antegrade native LAD flow causing functional LIMA involution ("string sign") because the native LAD lesion was haemodynamically non-significant',
      'Acute thromboembolic occlusion of the LIMA anastomosis requiring immediate aspiration thrombectomy',
      'Subclavian steal syndrome caused by severe distal radial artery occlusion',
      'Iatrogenic LIMA-to-coronary vein surgical anastomosis',
      'Severe left main ostial spasm causing reverse LIMA filling',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Arterial conduits such as the LIMA adapt to luminal shear stress; when grafted onto a native LAD with a haemodynamically non-significant stenosis (e.g., FFR >0.80), brisk native competitive flow reduces net graft flow and induces diffuse functional narrowing ("string sign").',
    incorrectOptionExplanations: {
      '0': 'Correct — competitive native flow across a non-flow-limiting native LAD lesion causes functional LIMA involution (string sign).',
      '1': 'Thromboembolic occlusion produces an abrupt cutoff with intraluminal filling defect rather than smooth diffuse tapering alongside brisk native TIMI 3 flow.',
      '2': 'Subclavian steal results from proximal left subclavian stenosis (proximal to the LIMA takeoff), not distal radial occlusion.',
      '3': 'Anastomosis to a cardiac vein causes immediate contrast washout into the coronary sinus and right atrium.',
      '4': 'Severe left main stenosis reduces native antegrade flow, which increases—rather than decreases—demand on the LIMA graft.',
    },
    pathophysiology:
      'Endothelial nitric oxide release and arterial remodelling depend on laminar shear stress; chronic low flow from native competitive perfusion triggers vasoconstriction and smooth inward remodelling of the LIMA.',
    clinicalManagementImplications:
      'Physiologic assessment (FFR/iFR) of intermediate stenoses prior to CABG prevents unnecessary grafting of non-ischaemic vessels and improves arterial graft patency.',
    examinationPearl:
      'Always evaluate native coronary FFR/stenosis severity when a LIMA shows diffuse tapering without a discrete anastomotic stenosis; also check left subclavian pressure gradient to exclude coronary-subclavian steal.',
    commonExaminationTrap:
      'Attempting aggressive balloon dilatation or stenting of a diffusely involuted LIMA caused purely by competitive flow from a mild native LAD lesion.',
    guidelineIds: ['esc-eacts-2018-myocardial-revasc', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 7,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    subcategory: 'Graft Angiography',
    difficulty: 'Advanced',
    questionType: 'Post-CABG angiographic localisation',
    diagnosticTitle: 'Typical Ascending Aortic Origin Order of Saphenous Vein Grafts',
    clinicalVignette:
      'During diagnostic angiography in a patient with prior three-vessel CABG whose operative note is unavailable, you search the anterior-left aspect of the ascending aorta in LAO 45° for three saphenous vein graft (SVG) ostia (to RCA, LAD/diagonal, and LCx/OM). Which vertical anatomical order from lowest (closest to the sinotubular junction) to highest on the ascending aorta is classically expected?',
    options: [
      'Lowest/anterior-right: SVG to RCA; middle: SVG to LAD/diagonal; highest/left-posterior: SVG to LCx/OM',
      'Lowest: SVG to LCx/OM; middle: SVG to RCA; highest: SVG to LAD',
      'Lowest: SVG to LAD; middle: SVG to LCx/OM; highest: SVG to RCA',
      'All SVGs originate from the left sinus of Valsalva below the left main ostium',
      'All SVGs originate from the descending thoracic aorta distal to the left subclavian artery',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Classic surgical proximal aortic anastomoses follow a gentle spiral from lowest/most rightward for the RCA graft, intermediate/anterior for the LAD or diagonal graft, and highest/most leftward for the obtuse marginal/LCx graft to avoid kinking as each graft curves toward its target territory.',
    incorrectOptionExplanations: {
      '0': 'Correct — RCA graft lowest/rightward, LAD/diagonal intermediate, and LCx/OM highest/leftward on the anterior-left ascending aorta.',
      '1': 'Placing the LCx graft lowest causes acute kinking as it travels superiorly and posteriorly over the pulmonary artery.',
      '2': 'The RCA graft is typically inferior to the left-sided grafts so it sweeps cleanly down the right AV groove.',
      '3': 'Proximal SVG anastomoses are sewn to the ascending aorta above the sinotubular junction, never inside the sinus of Valsalva.',
      '4': 'Standard aortocoronary SVGs arise from the ascending aorta, not the descending thoracic aorta.',
    },
    pathophysiology:
      'Surgeon placement optimises smooth geometric lie over the pulmonary trunk (for OM grafts) and right atrial appendage (for RCA grafts) to minimise mechanical kinking and turbulence.',
    clinicalManagementImplications:
      'Using LAO 45° for graft hunting and reviewing prior CT/radiopaque surgical markers reduces fluoroscopy time and contrast load.',
    examinationPearl:
      'Remember "Right is Low, Left/OM is High" on the ascending aorta when hunting SVGs in LAO 45°.',
    commonExaminationTrap:
      'Hunting for SVG ostia in RAO 30° where the ascending aortic anterior wall overlaps the spine and left-sided ostia are foreshortened.',
    guidelineIds: ['esc-eacts-2018-myocardial-revasc', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 8,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    subcategory: 'Radiation & C-Arm Geometry',
    difficulty: 'Foundation',
    questionType: 'Radiation safety in coronary angiography',
    diagnosticTitle: 'Highest Patient and Operator Radiation Exposure Projection (LAO Cranial)',
    clinicalVignette:
      'During a prolonged complex LAD bifurcation PCI, the interventionalist notices the cumulative air kerma rising rapidly toward 3 Gy. Which standard fluoroscopic C-arm projection inherently delivers the highest patient skin entrance dose and operator scatter radiation per minute of exposure?',
    options: [
      'Steep LAO Cranial (e.g., LAO 45° / Cranial 30°)',
      'AP straight (0° / 0°)',
      'RAO 25° straight',
      'Shallow RAO 15° / Caudal 10°',
      'AP Caudal 10°',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Steep LAO cranial projections force the X-ray beam through the longest path of thoracic soft tissue, liver/diaphragm, and spine while positioning the under-table X-ray tube closest to the primary operator standing on the patient’s right side, maximising both patient skin dose and operator scatter.',
    incorrectOptionExplanations: {
      '0': 'Correct — steep LAO cranial combines maximal tissue path length (forcing automatic exposure control to boost tube output) with tube proximity to the operator.',
      '1': 'AP straight has the shortest tissue path length and lowest skin dose rate.',
      '2': 'RAO projections swing the X-ray tube away from the operator (to the patient’s left), markedly lowering operator scatter.',
      '3': 'Shallow RAO caudal uses much less tissue penetration and lower scatter toward the operator.',
      '4': 'Minimal caudal tilt in AP incurs far less automatic output boost than steep LAO cranial.',
    },
    pathophysiology:
      'Automatic brightness control increases kVp and mAs exponentially with traversed tissue thickness (half-value layer ~3–4 cm of soft tissue); X-ray scatter is greatest on the beam-entrance (tube) side.',
    clinicalManagementImplications:
      'Rotate working projections periodically to spread peak skin dose, use low frame rates (7.5 fps), collimate tightly, minimise air gap, and properly position ceiling-mounted lead shields.',
    examinationPearl:
      'LAO = Large Amount of Operator scatter (tube is on the operator’s side). Cranial steepness multiplies tissue thickness.',
    commonExaminationTrap:
      'Assuming RAO projections expose the operator to more scatter than LAO projections.',
    guidelineIds: ['esc-2024-ccs', 'ebc-2024-bifurcation-18th'],
  }),

  buildAngioExpansionQuestion({
    num: 9,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    subcategory: 'Medina Bifurcation Classification',
    difficulty: 'Foundation',
    questionType: 'Structured anatomical classification',
    diagnosticTitle: 'Medina Classification of Coronary Bifurcation Lesions',
    clinicalVignette:
      'A 61-year-old man with chronic coronary syndrome has a bifurcation stenosis at the LAD/first diagonal (D1) junction: the proximal main vessel (proximal LAD) has a 20% non-significant plaque, the distal main vessel (mid LAD beyond D1) has an 80% stenosis, and the ostium of D1 (2.75 mm reference diameter) has a 75% stenosis. What is the correct Medina classification, and is this a "true" bifurcation lesion?',
    options: [
      'Medina 0,1,1 — yes, this is a true bifurcation lesion',
      'Medina 1,1,0 — no, this is a false bifurcation lesion',
      'Medina 0,1,1 — no, true bifurcations strictly require Medina 1,1,1',
      'Medina 1,0,1 — yes, this is a true bifurcation lesion',
      'Medina 0,0,1 — isolated side-branch ostial lesion',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The Medina triad assigns 1 (≥50% stenosis) or 0 (<50% stenosis) in order: [proximal main vessel, distal main vessel, side branch]. Here proximal LAD is 0, distal LAD is 1, and D1 is 1 -> Medina 0,1,1. Any lesion involving both the main vessel (proximal and/or distal) AND the side branch (1,1,1; 1,0,1; or 0,1,1) is classified as a true bifurcation.',
    incorrectOptionExplanations: {
      '0': 'Correct — proximal MV <50% (0), distal MV ≥50% (1), SB ≥50% (1) = Medina 0,1,1, which is a true bifurcation.',
      '1': 'Medina 1,1,0 indicates proximal and distal MV disease with a spared side branch.',
      '2': 'True bifurcations include 1,1,1, 1,0,1, and 0,1,1 — not exclusively 1,1,1.',
      '3': 'Medina 1,0,1 indicates proximal MV and SB involvement with spared distal MV.',
      '4': 'Medina 0,0,1 indicates isolated side-branch disease with normal proximal and distal main vessel.',
    },
    pathophysiology:
      'Carinal shift and plaque shift during main-vessel stenting are highest when true bifurcation plaque involves the side-branch ostium and adjacent main vessel.',
    clinicalManagementImplications:
      'Even in true bifurcations, EBC 2024 guidelines endorse provisional single-stent strategy as default unless the side branch is large with extensive disease (>10 mm) or complex distal LMCA anatomy (DEFINITION criteria).',
    examinationPearl:
      'Medina order = Proximal MV, Distal MV, Side Branch. True bifurcations = 1,1,1 | 1,0,1 | 0,1,1.',
    commonExaminationTrap:
      'Thinking only Medina 1,1,1 qualifies as a true bifurcation lesion.',
    guidelineIds: ['ebc-2024-bifurcation-18th', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 10,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anatomy & projections',
    subcategory: 'Access Site & Radial Anatomy',
    difficulty: 'Advanced',
    questionType: 'Vascular access and interventional strategy',
    diagnosticTitle: 'Radial vs Femoral Access and Management of Radial Artery Loop',
    clinicalVignette:
      'During transradial angiography for NSTEMI, a standard 0.035-inch J-tip guidewire meets resistance just distal to the elbow. A forearm angiogram demonstrates a 360-degree radial artery loop with a small recurrent radial branch arising from its apex. What is the safest next step?',
    options: [
      'Cross the loop gently using a 0.014-inch coronary guidewire or hydrophilic polymer-jacketed wire under fluoroscopic roadmap guidance, then straighten carefully with a 4–5 Fr catheter',
      'Forcefully advance the 0.035-inch J-tip wire across the loop to snap it straight',
      'Inject 50 mL of undiluted contrast rapidly to hydro-dilate the loop',
      'Advance a 7 Fr guiding catheter over the kinked wire without straightening the loop',
      'Abort coronary angiography permanently and discharge on medical therapy alone',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A 360-degree radial loop is a major cause of transradial failure and perforation if forced with a stiff 0.035-inch wire. Navigating under roadmap guidance with a soft 0.014-inch coronary wire or hydrophilic wire, followed by gentle catheter tracking (or switching to contralateral radial/femoral access if painful or refractory), prevents perforation and forearm haematoma.',
    incorrectOptionExplanations: {
      '0': 'Correct — gentle 0.014-inch/hydrophilic wire navigation under roadmap guidance (with low threshold to switch access if resistance/pain occurs) is safest.',
      '1': 'Forcing a 0.035-inch wire often enters the small recurrent radial branch and causes radial artery avulsion or perforation.',
      '2': 'High-pressure contrast injection risks vessel dissection and compartment syndrome.',
      '3': 'Tracking a large-bore 7 Fr catheter across an unstraightened loop causes severe spasm, pain, and arterial rupture.',
      '4': 'If radial loop navigation fails or causes discomfort, crossover to contralateral radial or femoral access allows safe completion of NSTEMI angiography.',
    },
    pathophysiology:
      'Developmental anomalies of the radial artery (high takeoff, 360° loop, recurrent radial branch) are thin-walled and highly prone to α-adrenergic vasospasm and perforation.',
    clinicalManagementImplications:
      'Radial access carries a Class I recommendation in ESC 2023 ACS guidelines to reduce major bleeding and mortality, provided operators respect anatomical barriers and crossover early when unsafe.',
    examinationPearl:
      'Never push against resistance in the forearm without a radial angiogram; recurrent radial branch perforation causes forearm compartment syndrome.',
    commonExaminationTrap:
      'Persisting forcefully with a 0.035-inch wire through a radial loop instead of imaging the forearm anatomy.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 11,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anomalies & collaterals',
    subcategory: 'Anomalous Coronary Artery Origin',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Angiographic localisation of anomalous course',
    diagnosticTitle: 'Dot-and-Eye Method for Determining Anomalous Coronary Course (Interarterial vs Retroaortic)',
    clinicalVignette:
      'A 34-year-old athlete with exertional syncope undergoes invasive coronary angiography. The left main coronary artery arises anomalously from the right sinus of Valsalva. In the RAO 30° projection, the proximal anomalous LMCA courses directly between the aorta and pulmonary trunk, appearing end-on as a bright dot anterior to the aorta, whereas on left ventriculography/aortography it passes anterior to the aortic root and posterior to the RVOT. Which anatomical course carries the highest risk of sudden cardiac death?',
    options: [
      'Interarterial (malignant) course between the ascending aorta and pulmonary artery, especially with an intramural proximal segment and slit-like ostium',
      'Retroaortic course passing posterior to the non-coronary aortic sinus',
      'Prepulmonic course passing anterior to the right ventricular outflow tract',
      'Transseptal (subpulmonic) course diving inferiorly through the crista supraventricularis without intramural aortic compression',
      'Isolated dual LAD with normal origin from the left sinus of Valsalva',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'An anomalous left coronary artery from the opposite (right) sinus (AAOLCA) taking an interarterial course between the aorta and pulmonary artery—particularly when accompanied by an acute takeoff angle, slit-like ostium, and proximal intramural aortic wall course—carries the highest risk of exercise-induced ischaemia and sudden cardiac death.',
    incorrectOptionExplanations: {
      '0': 'Correct — interarterial AAOLCA with intramural course/slit-like ostium is the classic high-risk malignant anomaly warranting surgical unroofing/reimplantation.',
      '1': 'A retroaortic course (typically LCx from RCA/right sinus) is classically benign and rarely causes ischaemia.',
      '2': 'A prepulmonic course anterior to the RVOT is generally benign, though relevant during RVOT surgery.',
      '3': 'A transseptal (intraseptal) course passes inferior to the pulmonary valve through the septum and is usually benign compared with interarterial AAOLCA.',
      '4': 'Dual LAD with normal sinus origin is a benign anatomical variant.',
    },
    pathophysiology:
      'During high-output exercise, aortic wall expansion compresses the intramural segment and accentuates slit-like ostial narrowing, precipitating acute left main ischaemia and malignant ventricular arrhythmias.',
    clinicalManagementImplications:
      'Confirm the exact 3D course and intramural length with ECG-gated Cardiac CT angiography; AAOLCA with interarterial course warrants surgical repair (e.g., unroofing) per ESC/ACC-AHA guidelines.',
    examinationPearl:
      'In RAO 30°, the "dot" anterior to the aorta = interarterial; "dot" posterior to the aorta = retroaortic. Always confirm 3D trajectory with CCTA.',
    commonExaminationTrap:
      'Treating a benign retroaortic anomalous LCx from the right sinus as a malignant surgical emergency.',
    guidelineIds: ['esc-2024-ccs', 'esc-2020-achd'],
  }),

  buildAngioExpansionQuestion({
    num: 12,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anomalies & collaterals',
    subcategory: 'Collateral Grading & CTO Pathways',
    difficulty: 'Advanced',
    questionType: 'Angiographic collateral grading',
    diagnosticTitle: 'Rentrop vs Werner Collateral Grading in Chronic Total Occlusion',
    clinicalVignette:
      'A 65-year-old man with stable CCS class III angina despite optimal medical therapy has a mid-RCA chronic total occlusion (CTO). Selective left coronary injection reveals faint, thread-like septal collateral channels that fill the distal RCA epicardial segment completely beyond the occlusion, yet individual connecting vessels are barely continuous (<0.4 mm). How are these collaterals graded on the Rentrop and Werner (CC) scales?',
    options: [
      'Rentrop grade 3 (complete epicardial filling of occluded vessel) and Werner CC1 (continuous thread-like connection)',
      'Rentrop grade 0 and Werner CC2 (side-branch-like continuous connection)',
      'Rentrop grade 1 (side branch filling only) and Werner CC0 (no continuous connection)',
      'Rentrop grade 2 (partial epicardial filling) and Werner CC2',
      'TIMI grade 3 antegrade flow with no collateral circulation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The Rentrop scale grades recipient vessel opacification (0 = none, 1 = side branches only, 2 = partial epicardial segment, 3 = complete epicardial segment). The Werner Collateral Connection (CC) scale grades donor-to-recipient channel calibre (CC0 = no continuous connection, CC1 = continuous thread-like connection, CC2 = continuous small side-branch-like connection).',
    incorrectOptionExplanations: {
      '0': 'Correct — complete epicardial filling of the distal RCA is Rentrop 3, while continuous thread-like septal channels correspond to Werner CC1.',
      '1': 'Rentrop 0 means zero collateral filling; CC2 describes robust side-branch-calibre collaterals (≥0.4 mm).',
      '2': 'Rentrop 1 fills only side branches without opacifying the main occluded epicardial artery.',
      '3': 'Rentrop 2 denotes only partial filling of the occluded epicardial artery, not complete filling.',
      '4': 'TIMI 3 antegrade flow excludes a chronic total occlusion.',
    },
    pathophysiology:
      'Chronic ischaemia stimulates arteriogenesis via fluid shear stress, enlarging pre-existing septal and epicardial anastomoses, though collaterals rarely provide normal vasodilator reserve during exercise (typically equivalent to a ~90% stenosis).',
    clinicalManagementImplications:
      'Dual-injection angiography is essential for CTO planning; septal CC1–CC2 collaterals are preferred over epicardial collaterals for retrograde CTO wiring because septal perforation is far less likely to cause cardiac tamponade.',
    examinationPearl:
      'Rentrop = how much of the TARGET vessel fills (0–3). Werner CC = how big the COLLATERAL channel itself is (CC0, CC1, CC2).',
    commonExaminationTrap:
      'Assuming well-developed Rentrop 3 collaterals guarantee absence of exertional ischaemia — most CTO territories remain ischaemic during stress.',
    guidelineIds: ['esc-2024-ccs', 'esc-eacts-2018-myocardial-revasc'],
  }),

  buildAngioExpansionQuestion({
    num: 13,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anomalies & collaterals',
    subcategory: 'Congenital Coronary Anomalies',
    difficulty: 'Advanced',
    questionType: 'Pathophysiology and angiographic recognition',
    diagnosticTitle: 'ALCAPA (Bland–White–Garland Syndrome) Angiographic Appearance in Adults',
    clinicalVignette:
      'A 39-year-old woman with new ventricular ectopy and mild LV systolic dysfunction undergoes coronary angiography. Selective engagement of the left sinus of Valsalva fails to locate a left coronary ostium. Right coronary injection demonstrates a massively dilated, tortuous RCA giving rise to extensive intercoronary collaterals that retrogradely fill the LAD and LCx, culminating in a blush of contrast emptying directly into the main pulmonary artery. What is the diagnosis and primary haemodynamic consequence?',
    options: [
      'Anomalous origin of the left coronary artery from the pulmonary artery (ALCAPA), causing a left-to-right coronary steal shunt into the low-pressure pulmonary artery',
      'Coronary cameral fistula draining from the RCA into the left ventricular cavity',
      'Kawasaki disease with giant calcified left main aneurysms and normal aortic origin',
      'Takayasu arteritis with bilateral ostial coronary stenosis',
      'Right-dominant circulation with Kugel’s anastomotic artery and normal left main takeoff',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'ALCAPA (Bland–White–Garland syndrome) presenting in adulthood relies on extensive RCA-to-LCA collaterals; because pulmonary artery pressure is far lower than systemic pressure, blood flows retrogradely through the left coronary tree into the main pulmonary artery ("coronary steal"), causing chronic subendocardial ischaemia, papillary muscle dysfunction/MR, and ventricular arrhythmias.',
    incorrectOptionExplanations: {
      '0': 'Correct — giant RCA with retrograde LCA filling draining into the main pulmonary artery is pathognomonic for adult-type ALCAPA with coronary steal.',
      '1': 'A cameral fistula drains into a cardiac chamber (RV, RA, or LV), not via an absent aortic left main into the pulmonary artery.',
      '2': 'Kawasaki aneurysms maintain normal aortic origin of the LMCA from the left sinus of Valsalva.',
      '3': 'Takayasu arteritis narrows aortic ostia without creating an anomalous pulmonary arterial connection.',
      '4': 'Kugel’s artery is an atrial collateral from proximal LCx/RCA to the AV nodal region, not an absent left main draining to the PA.',
    },
    pathophysiology:
      'After neonatal pulmonary vascular resistance falls, blood reverses direction from the high-pressure RCA through septal collaterals into the LCA and exits into the low-pressure pulmonary trunk.',
    clinicalManagementImplications:
      'Surgical restoration of a dual-coronary aortic system (reimplantation, Takeuchi tunnel, or ligation + bypass grafting) is indicated in all adults with ALCAPA to eliminate coronary steal and reduce sudden cardiac death risk.',
    examinationPearl:
      'Absent left main in the left sinus + giant tortuous RCA + contrast blush into the main PA = ALCAPA.',
    commonExaminationTrap:
      'Misdiagnosing ALCAPA as a benign coronary-to-PA fistula and leaving the patient on medical observation alone.',
    guidelineIds: ['esc-2020-achd'],
  }),

  buildAngioExpansionQuestion({
    num: 14,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Coronary anomalies & collaterals',
    subcategory: 'Myocardial Bridging',
    difficulty: 'Advanced',
    questionType: 'Angiographic physiology and management',
    diagnosticTitle: 'Myocardial Bridging ("Milking Effect") of the Mid-LAD',
    clinicalVignette:
      'A 52-year-old man with recurrent exertional chest pain undergoes angiography. The mid-LAD exhibits 80% systolic luminal compression ("milking effect") that completely re-expands to normal calibre during mid-to-late diastole, with no fixed atherosclerotic stenosis elsewhere. Resting Pd/Pa is 0.96, while dobutamine diastolic FFR (dFFR) falls to 0.72. What is the most appropriate first-line management?',
    options: [
      'Beta-blocker (or non-dihydropyridine calcium channel blocker) therapy, avoiding nitrates and avoiding routine coronary stenting',
      'Immediate drug-eluting stent implantation across the intramyocardial tunnelled segment',
      'High-dose long-acting oral nitrates as monotherapy',
      'Sublingual nitroglycerin prior to every exertion combined with dobutamine stress therapy',
      'Urgent bare-metal stenting followed by prasugrel monotherapy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Myocardial bridging compresses the tunnelled mid-LAD during systole and delays early diastolic relaxation. First-line treatment is negative inotropic/chronotropic therapy (beta-blockers, or verapamil/diltiazem if beta-blockers are contraindicated) to prolong diastole and reduce systolic compression. Nitrates worsen systolic compression via reflex tachycardia and reduced intrinsic vessel tone; stenting carries high rates of stent fracture, in-stent restenosis, and perforation.',
    incorrectOptionExplanations: {
      '0': 'Correct — beta-blockers reduce heart rate and contractility, prolonging diastolic coronary filling and mitigating dynamic systolic compression.',
      '1': 'PCI/stenting of myocardial bridges is associated with high rates of stent fracture, restenosis, and coronary perforation and is generally avoided.',
      '2': 'Nitrates paradoxically exacerbate angiographic and clinical bridging compression by increasing vessel compliance and triggering reflex tachycardia.',
      '3': 'Both nitrates and inotropes (dobutamine) aggravate dynamic systolic compression.',
      '4': 'Bare-metal stenting inside a muscular tunnel carries an unacceptably high risk of mechanical fracture and restenosis.',
    },
    pathophysiology:
      'Delayed diastolic luminal decompression impairs diastolic coronary perfusion during tachycardia; importantly, atherosclerosis typically spares the tunnelled segment itself while developing immediately proximal to the bridge due to disturbed low shear stress.',
    clinicalManagementImplications:
      'If invasive functional testing is required for myocardial bridging, diastolic-only indices (iFR/dFFR) during inotropic challenge outperform mean whole-cycle FFR, which can be falsely reassured by systolic pressure overshoot.',
    examinationPearl:
      'Myocardial bridge = mid-LAD systolic milking, proximal atherosclerosis, beta-blockers YES, nitrates NO, stents AVOID (surgical myotomy/CABG only for refractory ischaemia).',
    commonExaminationTrap:
      'Prescribing nitrates for chest pain caused by a myocardial bridge, which paradoxically worsens angina.',
    guidelineIds: ['esc-2024-ccs', 'eapci-2020-inoca-consensus'],
  }),
];
