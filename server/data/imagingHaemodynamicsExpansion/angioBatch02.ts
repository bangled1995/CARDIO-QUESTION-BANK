/**
 * Phase 7D — Coronary Angiography & PCI Expansion Batch 02 (Items 15–28 of 70)
 * Topics: Lesion morphology & TIMI flow (+8), ACS & non-atherosclerotic pathology (+6)
 */

import type { AngioPilotQuestionRecord } from '../../../src/types/angiography.ts';
import { buildAngioExpansionQuestion } from './helpers.ts';

export const ANGIO_EXPANSION_BATCH_02: AngioPilotQuestionRecord[] = [
  buildAngioExpansionQuestion({
    num: 15,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Lesion morphology & TIMI flow',
    subcategory: 'TIMI Flow & Myocardial Blush Grading',
    difficulty: 'Foundation',
    questionType: 'Angiographic perfusion grading',
    diagnosticTitle: 'Differentiating TIMI Grade 2 vs TIMI Grade 3 Flow After Primary PCI',
    clinicalVignette:
      'Following primary PCI of a proximal LAD occlusion in an anterior STEMI, the epicardial artery is widely patent with <10% residual stenosis, yet contrast completely opacifies the distal LAD bed noticeably more slowly than the adjacent non-culprit LCx and clears sluggishly over 6 cardiac cycles. How should this antegrade epicardial flow be graded, and what is its prognostic significance?',
    options: [
      'TIMI grade 2 flow — associated with significantly higher infarct size and mortality than TIMI grade 3 flow',
      'TIMI grade 3 flow — normal reperfusion equivalent to TIMI 3 prognosis',
      'TIMI grade 1 flow — contrast fails to reach the distal arterial bed',
      'TIMI grade 0 flow — persistent complete epicardial occlusion',
      'Myocardial blush grade 3 — complete microvascular reperfusion',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'TIMI 2 flow represents complete opacification of the distal epicardial vessel, but at a visibly slower rate of entry and/or clearance compared with normal non-culprit coronary arteries. Even when the epicardial lumen appears open, TIMI 2 flow reflects microvascular obstruction (no-reflow) and portends larger infarct size, worse LV remodelling, and higher mortality than TIMI 3 flow.',
    incorrectOptionExplanations: {
      '0': 'Correct — complete but sluggish opacification/clearance is TIMI 2, which carries inferior prognosis compared with TIMI 3.',
      '1': 'TIMI 3 requires brisk, prompt antegrade filling and clearance indistinguishable from a normal coronary artery.',
      '2': 'TIMI 1 denotes penetration of contrast past the lesion without complete opacification of the distal arterial bed.',
      '3': 'TIMI 0 indicates complete absence of antegrade flow beyond the point of occlusion.',
      '4': 'Myocardial blush grade 3 signifies normal myocardial tissue-level opacification and clearance, not sluggish epicardial flow.',
    },
    pathophysiology:
      'Distal atherothrombotic embolisation, endothelial swelling, neutrophil plugging, and interstitial oedema elevate microvascular resistance, slowing epicardial runoff despite an open stent.',
    clinicalManagementImplications:
      'Exclude mechanical causes (edge dissection, thrombus, spasm), then treat microvascular no-reflow with intracoronary vasodilators (adenosine, verapamil, nitroprusside, or nicardipine) delivered distally via a microcatheter.',
    examinationPearl:
      'TIMI 0 = no penetration; TIMI 1 = penetrates, incomplete distal fill; TIMI 2 = complete distal fill, sluggish; TIMI 3 = normal brisk fill and washout.',
    commonExaminationTrap:
      'Misclassifying sluggish complete filling after stenting as TIMI 3 flow and overlooking microvascular no-reflow.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 16,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Lesion morphology & TIMI flow',
    subcategory: 'NHLBI Dissection Classification',
    difficulty: 'Advanced',
    questionType: 'Angiographic complication classification',
    diagnosticTitle: 'NHLBI Coronary Dissection Classification (Types A–F)',
    clinicalVignette:
      'After balloon predilatation of a calcified mid-RCA lesion, angiography shows a prominent spiral intraluminal filling defect extending 20 mm distally with persistent contrast staining in the vessel wall after washout and reduced distal flow (TIMI 1). Which NHLBI coronary dissection type best corresponds to a spiral dissection, and what is the clinical imperative?',
    options: [
      'NHLBI Type D (spiral luminal filling defect) — high risk of abrupt vessel closure requiring prompt stenting once true-lumen wire position is confirmed',
      'NHLBI Type A (minor radiolucent area without persistence) — benign, manage conservatively without stenting',
      'NHLBI Type B (parallel tracts without persistence) — always requires emergency CABG',
      'NHLBI Type C (extraluminal cap with contrast persistence) — always implies free pericardial perforation',
      'NHLBI Type F — minor intimal haziness with brisk TIMI 3 flow',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the NHLBI classification, Type A = minor radiolucency without persistence; Type B = parallel luminal tracks without persistence; Type C = extraluminal contrast cap with persistence; Type D = spiral luminal filling defect; Type E = new persistent filling defect; Type F = dissection leading to total occlusion without distal antegrade flow. Types C–F carry high risk of abrupt closure and mandate prompt stent sealing.',
    incorrectOptionExplanations: {
      '0': 'Correct — Type D is a spiral dissection; Types C–F carry high abrupt closure risk and require prompt stent coverage after confirming true-lumen wire position.',
      '1': 'Type A is a tiny transient radiolucency during contrast injection without persistent wall staining or flow impairment.',
      '2': 'Type B shows parallel tracks without persistence and is usually benign if flow is preserved, rarely needing CABG.',
      '3': 'Type C shows persistent extraluminal contrast staining inside the media/adventitia, not necessarily free pericardial perforation (Ellis classification).',
      '4': 'Type F signifies complete total occlusion (TIMI 0) caused by dissection, not brisk TIMI 3 flow.',
    },
    pathophysiology:
      'Medial disruption allows systolic aortic pressure to propagate a spiral intimal-medial flap distally, compressing the true lumen and exposing thrombogenic subintimal tissue.',
    clinicalManagementImplications:
      'NEVER lose wire access across a Type C–F dissection; avoid vigorous contrast injections (which propagate hydraulic dissection) and seal from distal to proximal with drug-eluting stents (confirmed in true lumen by IVUS if uncertain).',
    examinationPearl:
      'Remember NHLBI D = "D-spiral", C = "Cap (extraluminal persistence)", F = "Finished/Flow gone (TIMI 0)".',
    commonExaminationTrap:
      'Performing repeated high-pressure contrast puffs after spotting a Type D dissection, driving the hydraulic flap down the entire vessel.',
    guidelineIds: ['esc-2024-ccs', 'eapci-2018-intracoronary-imaging-p1'],
  }),

  buildAngioExpansionQuestion({
    num: 17,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Lesion morphology & TIMI flow',
    subcategory: 'Calcified Lesion Assessment',
    difficulty: 'Advanced',
    questionType: 'Lesion preparation strategy',
    diagnosticTitle: 'Severe Coronary Calcification and Calcium Modification Selection',
    clinicalVignette:
      'A 75-year-old man with chronic kidney disease and stable angina has a focal 85% proximal LAD stenosis with tram-track radiopacities visible on fluoroscopy prior to contrast injection. IVUS demonstrates 360-degree concentric calcium >0.8 mm thick extending 12 mm longitudinally with a reference lumen diameter of 3.5 mm and a minimum lumen area of 2.1 mm². What is the single most important determinant of avoiding stent under-expansion before implanting a drug-eluting stent?',
    options: [
      'Upfront dedicated calcium modification (such as intravascular lithotripsy or rotational/orbital atherectomy) to fracture the concentric calcium ring prior to stent deployment',
      'Direct stenting with a high-pressure compliant balloon to avoid predilatation dissection',
      'Under-sizing the drug-eluting stent to 2.5 mm so it expands symmetrically inside the calcified ring',
      'Deploying a self-expanding bare-metal stent without lesion preparation',
      'Post-dilating after direct stenting with a semi-compliant balloon at 10 atm',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Concentric (>270°–360°), thick (>0.5 mm), long (>5 mm) coronary calcium (IVUS/OCT calcium score 4/4) strongly predicts severe stent under-expansion if treated with conventional balloons alone. Upfront plaque modification—such as intravascular lithotripsy (IVL) for deep concentric calcium or rotational/orbital atherectomy if uncrossable—fractures the calcium arc so the DES achieves full expansion.',
    incorrectOptionExplanations: {
      '0': 'Correct — dedicated upfront calcium fracture (IVL or atherectomy) before stenting is essential when IVUS/OCT shows thick 360° concentric calcium.',
      '1': 'Direct stenting into severe concentric calcium traps an under-expanded stent inside an unfractured rigid ring, driving stent thrombosis and restenosis.',
      '2': 'Under-sizing the stent guarantees malapposition and small MSA, the strongest predictor of target lesion failure.',
      '3': 'Bare-metal stents have higher restenosis and do not overcome unfractured circumferential calcium.',
      '4': 'A semi-compliant balloon at 10 atm will "dog-bone" around dense calcium, risking edge dissection or perforation without cracking the plaque.',
    },
    pathophysiology:
      'Circumferential medial/intimal calcification behaves as a non-distensible steel ring; acoustic pressure waves (IVL) fracture both superficial and deep calcium without thermal injury, whereas atherectomy ablates superficial luminal calcium.',
    clinicalManagementImplications:
      'Verify calcium fracture on repeat IVUS/OCT or full 1:1 non-compliant balloon expansion before opening a stent package.',
    examinationPearl:
      'Rule of 5s (OCT calcium score): >180° arc (2 pts), >0.5 mm thickness (1 pt), >5 mm length (1 pt) — score 4 predicts stent under-expansion without calcium modification.',
    commonExaminationTrap:
      'Deploying a stent first and hoping post-dilatation alone will crack a 360° thick calcific ring.',
    guidelineIds: ['eapci-2018-intracoronary-imaging-p1', 'eapci-2019-intracoronary-imaging-p2', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 18,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Lesion morphology & TIMI flow',
    subcategory: 'Chronic Total Occlusion Scoring',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Procedural complexity stratification',
    diagnosticTitle: 'J-CTO Score Components Predicting Guidewire Crossing Difficulty',
    clinicalVignette:
      'Before attempting elective PCI of a symptomatic mid-RCA chronic total occlusion (CTO), you calculate the J-CTO score. Angiography shows a blunt proximal cap, heavy calcification within the occluded segment, a 55-degree bend inside the CTO body, an occlusion length of 25 mm, and one prior failed crossing attempt at another centre. What is the J-CTO score and its interpretation?',
    options: [
      'J-CTO score 5 (Very difficult — every one of the 5 adverse variables is present)',
      'J-CTO score 3 (Difficult — calcification and prior attempt are excluded from J-CTO)',
      'J-CTO score 2 (Intermediate — only length ≥20 mm and blunt cap are scored)',
      'J-CTO score 4 (Very difficult — angulation requires >90 degrees to score 1 point)',
      'J-CTO score 1 (Intermediate — only prior failed attempt is counted)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The J-CTO score assigns 1 point each (maximum 5) for: (1) blunt proximal stump/cap, (2) any calcification within the occlusion, (3) bending >45° within the occlusion, (4) occlusion length ≥20 mm, and (5) previously failed lesion attempt. All 5 are present here (score = 5, Very Difficult, low likelihood of 30-minute antegrade wire crossing).',
    incorrectOptionExplanations: {
      '0': 'Correct — blunt cap (1) + calcification (1) + bend >45° (1) + length ≥20 mm (1) + retry (1) = J-CTO 5 (very difficult).',
      '1': 'Both calcification and prior failed attempt are core J-CTO variables.',
      '2': 'Five variables—not two—make up the J-CTO score.',
      '3': 'The J-CTO bending threshold is >45°, not >90°, so a 55° bend scores 1 full point.',
      '4': 'All five morphological and historical criteria are scored independently.',
    },
    pathophysiology:
      'Blunt fibrocalcific proximal caps resist tapered-wire entry, while long (>20 mm) angulated calcified segments increase subintimal tracking and require hybrid CTO algorithms (antegrade dissection/re-entry or retrograde crossing).',
    clinicalManagementImplications:
      'Patients with J-CTO ≥3 should be referred to high-volume CTO operators equipped for dual-injection angiography, microcatheters, IVUS-guided cap puncture, ADR, and retrograde strategies—only when clear angina or ischaemia justifies intervention.',
    examinationPearl:
      'J-CTO 5 points = Blunt cap, Calcification, Bend >45°, Length ≥20 mm, Retry (0 = Easy, 1 = Intermediate, 2 = Difficult, ≥3 = Very Difficult).',
    commonExaminationTrap:
      'Thinking bending must exceed 90° or forgetting that a prior failed attempt adds 1 point to the J-CTO score.',
    guidelineIds: ['esc-2024-ccs', 'esc-eacts-2018-myocardial-revasc'],
  }),

  buildAngioExpansionQuestion({
    num: 19,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Lesion morphology & TIMI flow',
    subcategory: 'Thrombus Grading & Aspiration',
    difficulty: 'Advanced',
    questionType: 'Evidence-based STEMI lesion management',
    diagnosticTitle: 'Routine Manual Thrombus Aspiration in Primary PCI (TOTAL / TASTE Evidence)',
    clinicalVignette:
      'A 59-year-old man presents 2 hours after onset of inferior STEMI. Coronary angiography shows TIMI 0 occlusion of the mid-RCA. After crossing with a guidewire, TIMI 2 flow returns with moderate thrombus burden (TIMI thrombus grade 3). Based on ESC 2023 and ACC/AHA 2025 ACS guidelines and the TOTAL and TASTE trials, what is the recommendation regarding routine manual thrombus aspiration?',
    options: [
      'Routine manual thrombus aspiration is NOT recommended (Class III) because it does not reduce mortality and increases stroke risk; reserve bailout aspiration only for large refractory thrombus after wiring/predilatation',
      'Routine manual thrombus aspiration is Class I mandatory in all STEMI patients before balloon inflation',
      'Routine rheolytic thrombectomy is Class I recommended over primary stenting',
      'Defer stent implantation for 7 days in all patients with TIMI thrombus grade 3',
      'Administer systemic fibrinolysis inside the catheterisation laboratory instead of PCI',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both TASTE and the large TOTAL trial demonstrated that routine manual thrombus aspiration during primary PCI did not lower cardiovascular death, MI, or cardiogenic shock, while TOTAL showed a statistically significant excess of stroke at 30 days and 1 year. Consequently, ESC 2023 and ACC/AHA 2025 guidelines assign Class III (No Benefit / Harm) to routine thrombus aspiration, reserving selective bailout aspiration for massive persistent thrombus impairing flow.',
    incorrectOptionExplanations: {
      '0': 'Correct — routine aspiration is Class III due to lack of mortality benefit and increased risk of procedural stroke (embolic thrombus dislodgement into the aorta).',
      '1': 'Older guidance was downgraded to Class III following TASTE and TOTAL.',
      '2': 'Rheolytic thrombectomy is not routinely recommended and showed higher MACE in randomised studies.',
      '3': 'Routine deferred stenting (DANAMI-3-DEFER) did not improve clinical outcomes and increased unplanned TVR.',
      '4': 'Facilitated/intralab systemic fibrinolysis increases bleeding and stroke without improving primary PCI outcomes.',
    },
    pathophysiology:
      'Withdrawing an aspiration catheter containing loosely tethered thrombus into the guiding catheter without continuous deep engagement and back-bleeding can embolise thrombus into the aortic arch and cerebral circulation.',
    clinicalManagementImplications:
      'When bailout aspiration is genuinely required for TIMI thrombus grade 4–5 refractory thrombus, keep the guide deeply engaged, maintain active suction throughout withdrawal, and aspirate/discard blood from the guide before re-injecting.',
    examinationPearl:
      'Routine aspiration in STEMI = Class III (TOTAL trial: no mortality reduction, higher stroke rate).',
    commonExaminationTrap:
      'Selecting routine manual aspiration as Class I based on outdated pre-TOTAL guidelines.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 20,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Lesion morphology & TIMI flow',
    subcategory: 'Angiographic Artefacts & Pitfalls',
    difficulty: 'Advanced',
    questionType: 'Angiographic differential diagnosis',
    diagnosticTitle: 'Coronary Artery Pseudostenosis ("Accordion" / Concertina Effect) During PCI',
    clinicalVignette:
      'During PCI of a tortuous proximal-to-mid RCA using an extra-support stiff guidewire, angiography reveals multiple new sharply angulated, saw-tooth stenoses throughout the mid-RCA that were completely absent on baseline diagnostic views. Intracoronary nitroglycerin (400 mcg) produces no change, and the patient develops mild chest discomfort with ST depression. What is the diagnosis and definitive manoeuvre to confirm and resolve it?',
    options: [
      'Accordion (concertina) effect caused by mechanical straightening of a tortuous vessel over a stiff wire — withdraw the stiff portion of the guidewire so only the soft floppy tip remains across the vessel (or pull wire back to re-image)',
      'Multifocal coronary artery spasm — administer 2 mg intracoronary adenosine immediately',
      'Extensive iatrogenic spiral dissection — immediately deploy three overlapping stents from ostium to crux',
      'Acute catheter-induced air embolism — aspirate vigorously and place on 100% oxygen',
      'Spontaneous coronary artery dissection type 2 — perform intravascular lithotripsy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The accordion (concertina) effect occurs when a stiff guidewire straightens a redundant, tortuous coronary artery (classically the RCA), invaginating the vessel wall into sharp saw-tooth pleats that mimic severe spasm or dissection and resist nitrates. Withdrawing the stiff wire shaft so the vessel resumes its natural curvature immediately abolishes the pseudostenoses.',
    incorrectOptionExplanations: {
      '0': 'Correct — nitrate-refractory saw-tooth narrowing appearing right after advancing a stiff wire in a tortuous RCA is the classic accordion effect, resolved by withdrawing the stiff shaft.',
      '1': 'Coronary spasm responds to intracoronary nitroglycerin; adenosine acts on resistance arterioles rather than epicardial accordion folds.',
      '2': 'Stenting accordion folds is a classic catastrophic interventional error, permanently pinning redundant arterial pleats and risking perforation or thrombosis.',
      '3': 'Air embolism appears as discrete round radiolucent bubbles moving distally with sluggish flow, not fixed saw-tooth vessel pleats.',
      '4': 'SCAD is not caused by stiff-wire straightening and is worsened by balloon/lithotripsy trauma.',
    },
    pathophysiology:
      'Forcing a curved elastic artery along a linear rigid wire shortens its longitudinal axis, causing redundant intima and media to fold inward like bellows.',
    clinicalManagementImplications:
      'Recognising accordion effect prevents unnecessary, dangerous stenting of normal arterial segments; if PCI is still needed, switch to a softer workhorse wire or withdraw the stiff wire prior to final angiographic assessment.',
    examinationPearl:
      'Tortuous RCA + stiff wire + new nitrate-refractory saw-tooth lesions = Accordion effect -> pull back the wire before stenting!',
    commonExaminationTrap:
      'Mistaking accordion folds for severe spiral dissection and covering the entire mid-RCA with overlapping stents.',
    guidelineIds: ['esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 21,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Lesion morphology & TIMI flow',
    subcategory: 'Contrast-Induced Nephropathy Prevention',
    difficulty: 'Foundation',
    questionType: 'Periprocedural safety in angiography',
    diagnosticTitle: 'Evidence-Based Prevention of Contrast-Associated Acute Kidney Injury (CA-AKI)',
    clinicalVignette:
      'A 76-year-old woman with diabetes mellitus, heart failure (LVEF 45%), and stage 3b CKD (eGFR 34 mL/min/1.73 m²) requires diagnostic coronary angiography and possible PCI for high-risk NSTEMI. Which periprocedural regimen has the strongest Class I guideline evidence to prevent contrast-associated acute kidney injury?',
    options: [
      'Minimising contrast volume (keeping contrast volume / eGFR ratio <3.7, using low- or iso-osmolar contrast) combined with tailored isotonic saline hydration (adjusted for LVEDP/volume status)',
      'Prophylactic oral N-acetylcysteine 1200 mg twice daily plus intravenous sodium bicarbonate instead of saline',
      'High-dose intravenous furosemide before contrast injection to induce brisk diuresis without volume replacement',
      'Routine prophylactic haemodialysis immediately after diagnostic angiography',
      'Substituting high-osmolar ionic contrast media to improve fluoroscopic opacification',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Minimising total iodinated contrast volume (targeting contrast volume <3.7 × eGFR, avoiding routine left ventriculography, and using IVUS/ultra-low contrast techniques when needed), using low- or iso-osmolar contrast agents, and administering tailored isotonic 0.9% NaCl hydration (guided by LVEDP as in POSEIDON to avoid pulmonary oedema) are the cornerstone Class I measures. PRESERVE definitively showed no benefit of sodium bicarbonate or N-acetylcysteine over isotonic saline.',
    incorrectOptionExplanations: {
      '0': 'Correct — contrast minimisation + low/iso-osmolar agent + tailored isotonic saline hydration is the evidence-based standard.',
      '1': 'The PRESERVE trial proved neither IV sodium bicarbonate nor oral N-acetylcysteine reduces death, dialysis, or persistent AKI compared with isotonic saline.',
      '2': 'Unmatched loop diuretic-induced volume depletion concentrates contrast in renal tubules and worsens CA-AKI.',
      '3': 'Prophylactic haemodialysis does not prevent CA-AKI and increases morbidity.',
      '4': 'High-osmolar contrast agents significantly increase nephrotoxicity and are contraindicated.',
    },
    pathophysiology:
      'Iodinated contrast induces renal medullary vasoconstriction and direct tubular epithelial toxicity; limiting contrast dose per unit of GFR and maintaining tubular flow via euvolemic isotonic hydration attenuate injury.',
    clinicalManagementImplications:
      'Measure LVEDP at procedure start when LV function is impaired (POSEIDON protocol) to safely guide post-procedure hydration rate, and stage non-culprit complex PCI when contrast limits are reached.',
    examinationPearl:
      'PRESERVE trial killed sodium bicarbonate and NAC; focus on isotonic saline + low/iso-osmolar contrast + contrast volume / eGFR < 3.7.',
    commonExaminationTrap:
      'Prescribing N-acetylcysteine and sodium bicarbonate as first-line CA-AKI prophylaxis despite negative PRESERVE trial evidence.',
    guidelineIds: ['esc-2023-acs', 'esc-eacts-2018-myocardial-revasc'],
  }),

  buildAngioExpansionQuestion({
    num: 22,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'Lesion morphology & TIMI flow',
    subcategory: 'In-Stent Restenosis Classification',
    difficulty: 'Advanced',
    questionType: 'Mehran ISR morphology & management',
    diagnosticTitle: 'Intracoronary Imaging and Management of Drug-Eluting Stent In-Stent Restenosis (DES-ISR)',
    clinicalVignette:
      'A 67-year-old man presents with recurrent angina 18 months after proximal LAD drug-eluting stent implantation. Angiography reveals focal 80% proliferative in-stent restenosis (Mehran Type IC). Before deciding between a drug-coated balloon (DCB) or a second DES layer, what is the most critical mandatory diagnostic step per ESC 2024 CCS and EAPCI consensus?',
    options: [
      'Perform intracoronary imaging (OCT or IVUS) to determine the mechanism of stent failure (under-expansion, stent fracture, neointimal hyperplasia, or neoatherosclerosis)',
      'Proceed directly to implanting a second DES layer without imaging because all ISR shares the same mechanism',
      'Perform plain old balloon angioplasty (POBA) alone without drug delivery',
      'Switch clopidogrel to ticagrelor and discharge without angiographic or imaging evaluation',
      'Implant a bare-metal stent inside the existing DES to increase radial strength',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'EAPCI consensus and ESC 2024 CCS guidelines strongly recommend intracoronary imaging (OCT or IVUS) in every case of stent failure/ISR to identify the underlying mechanical or biological mechanism. If stent under-expansion behind calcified plaque is the cause, aggressive high-pressure/IVL expansion is mandatory; if well-expanded neointimal hyperplasia or neoatherosclerosis is present, repeat DES or paclitaxel/sirolimus DCB (following meticulous lesion preparation) is selected accordingly.',
    incorrectOptionExplanations: {
      '0': 'Correct — IVUS/OCT identifies mechanical under-expansion vs fracture vs neoatherosclerosis, directly dictating lesion preparation and treatment choice.',
      '1': 'Adding a second metallic stent layer inside an under-expanded stent ("onion-skinning") without correcting the underlying under-expansion virtually guarantees recurrent failure.',
      '2': 'Plain balloon angioplasty alone has high recurrent restenosis rates compared with DES or DCB.',
      '3': 'Antiplatelet intensification alone does not resolve a severe mechanical/proliferative 80% luminal restenosis.',
      '4': 'Bare-metal stents inside DES have markedly inferior restenosis outcomes.',
    },
    pathophysiology:
      'DES-ISR arises from mechanical factors (stent under-expansion, geographic miss, fracture) or biological factors (aggressive neointimal hyperplasia, late neoatherosclerosis with thin-cap fibroatheroma rupture).',
    clinicalManagementImplications:
      'Note ESC 2024 CCS gives Class I preference to DES over DCB for DES-ISR in general (DAEDALUS), while reserving DCB especially when multiple metallic layers (≥2) already exist after achieving optimal lumen preparation.',
    examinationPearl:
      'Never treat ISR blindly — ALWAYS image with OCT/IVUS first to rule out under-expansion before adding metal or inflating a DCB.',
    commonExaminationTrap:
      'Deploying a second DES layer into an unrecognised under-expanded stent without IVUS/OCT.',
    guidelineIds: ['esc-2024-ccs', 'eapci-2019-intracoronary-imaging-p2'],
  }),

  buildAngioExpansionQuestion({
    num: 23,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'ACS & non-atherosclerotic pathology',
    subcategory: 'Spontaneous Coronary Artery Dissection (SCAD)',
    difficulty: 'Advanced',
    questionType: 'Angiographic recognition and conservative management',
    diagnosticTitle: 'Yip–Saw Type 2 SCAD Angiographic Pattern and Preferred Management',
    clinicalVignette:
      'A 43-year-old previously healthy woman with no traditional cardiovascular risk factors presents with NSTEMI and mild troponin elevation. Angiography shows a smooth, long (45 mm), diffuse narrowing of the mid-to-distal LAD (from 2.75 mm abruptly down to 1.0 mm) with normal distal calibre restoration at the apex, TIMI 3 flow, no atherosclerotic plaques elsewhere, and no response to intracoronary nitroglycerin. She is now pain-free and haemodynamically stable. What is the most likely diagnosis and optimal initial management?',
    options: [
      'Type 2 spontaneous coronary artery dissection (SCAD) — conservative medical management (beta-blocker, cautious blood pressure control, inpatient observation) without PCI',
      'Type 1 SCAD — emergency primary PCI with long overlapping drug-eluting stents',
      'Diffuse atherosclerotic CAD — immediate rotational atherectomy and 48 mm DES implantation',
      'Focal epicardial coronary vasospasm — administer high-dose intracoronary ergonovine',
      'Coronary embolism — immediate manual aspiration thrombectomy and warfarin',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Type 2 SCAD—the most common angiographic variant (~65–70%)—manifests as a long (>20 mm), smooth, diffuse intramural haematoma narrowing without a visible intimal flap (Type 1 shows multiple radiolucent lumens/wall staining; Type 3 mimics focal atherosclerosis). Because PCI in SCAD carries high rates of iatrogenic dissection propagation, haematoma extension, and technical failure—whereas >80–90% of SCAD vessels heal spontaneously—conservative therapy is strongly preferred in stable patients with TIMI 3 flow and no left main/ongoing ischaemia.',
    incorrectOptionExplanations: {
      '0': 'Correct — long smooth diffuse tapering with normal vessels elsewhere in a young woman is Type 2 SCAD; conservative management is preferred when stable with TIMI 3 flow.',
      '1': 'Type 1 SCAD displays visible contrast wall staining and multiple radiolucent lumens; furthermore, PCI is reserved for ongoing ischaemia, TIMI 0–1 flow, LMCA involvement, or haemodynamic instability.',
      '2': 'Atherectomy or stenting of an intramural haematoma risks catastrophic dissection propagation and perforation.',
      '3': 'Vasospasm resolves promptly with intracoronary nitroglycerin; ergonovine provocation is contraindicated in acute SCAD.',
      '4': 'Coronary embolism causes abrupt vessel cutoff or discrete intraluminal filling defect rather than a 45 mm smooth diffuse haematoma.',
    },
    pathophysiology:
      'Spontaneous intramural haemorrhage (from vasa vasorum rupture or intimal tear) within the tunica media compresses the true lumen; strongly associated with fibromuscular dysplasia (FMD), pregnancy/postpartum state, and extreme physical/emotional stress.',
    clinicalManagementImplications:
      'Screen patients with SCAD for extra-coronary arteriopathies (head-to-pelvis CTA/MRA for fibromuscular dysplasia and cerebral aneurysms), prescribe beta-blockers to reduce shear stress and recurrence, and avoid routine anticoagulation once SCAD is confirmed.',
    examinationPearl:
      'SCAD Types: Type 1 = visible flap/double lumen; Type 2 (most common) = long (>20 mm) smooth diffuse narrowing; Type 3 = focal atherosclerosis mimic (needs OCT/IVUS if truly uncertain). Treat conservatively whenever stable!',
    commonExaminationTrap:
      'Stenting a stable Type 2 SCAD lesion with TIMI 3 flow, causing proximal/distal haematoma propagation into the left main.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 24,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'ACS & non-atherosclerotic pathology',
    subcategory: 'MINOCA & OCT Culprit Evaluation',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Diagnostic pathway in MINOCA',
    diagnosticTitle: 'Optical Coherence Tomography (OCT) vs CMR in Unexplained MINOCA',
    clinicalVignette:
      'A 55-year-old woman presents with NSTEMI (peak hs-cTnI 840 ng/L) and anterior T-wave inversions. Coronary angiography shows only a mild 35% eccentric luminal irregularity in the proximal LAD and normal LCx/RCA. Left ventriculography shows mild anterior hypokinesis. Which multimodality diagnostic strategy best distinguishes plaque erosion/rupture from myocarditis or Takotsubo syndrome?',
    options: [
      'Intracoronary OCT of the culprit territory (to detect plaque erosion, plaque rupture, or calcified nodule) combined with early Cardiac MRI (to differentiate ischaemic subendocardial LGE from myocarditis or Takotsubo)',
      'Immediate empiric stenting of the 35% LAD irregularity followed by discharge without CMR',
      'Repeat exercise ECG treadmill testing in 6 weeks',
      'Routine right heart catheterisation and endomyocardial biopsy as the initial test',
      'Discontinuing all cardiac medications because stenoses <50% exclude myocardial infarction',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'MINOCA (Myocardial Infarction with Non-Obstructive Coronary Arteries, <50% stenosis) is a working diagnosis requiring mechanistic workup. Combining intracoronary OCT (resolving 10–20 µm plaque rupture, white-thrombus plaque erosion, or SCAD) with early CMR (distinguishing subendocardial/transmural ischaemic LGE from non-ischaemic myocarditis and oedema-only Takotsubo) identifies a definitive aetiology in ~85% of patients (HARP-MINOCA study).',
    incorrectOptionExplanations: {
      '0': 'Correct — ESC 2023 ACS guidelines recommend CMR (Class I) in all MINOCA without an obvious cause, and OCT/IVUS to identify hidden plaque disruption/erosion.',
      '1': 'Stenting a non-obstructive 35% lesion without confirming plaque rupture/flow limitation (and especially if plaque erosion or myocarditis is the cause) can cause harm.',
      '2': 'Exercise ECG cannot differentiate myocarditis, Takotsubo, and coronary plaque erosion.',
      '3': 'Endomyocardial biopsy is invasive and reserved for fulminant/giant-cell myocarditis, not routine MINOCA.',
      '4': 'MINOCA carries substantial 1-year mortality and recurrent event risk; a working diagnosis demands targeted investigation and secondary prevention.',
    },
    pathophysiology:
      'Up to 30–40% of MINOCA cases are caused by angiographically subtle plaque rupture or superficial endothelial erosion with transient thrombosis and spontaneous fibrinolysis.',
    clinicalManagementImplications:
      'In OCT-proven plaque erosion with non-obstructive residual stenosis and preserved TIMI 3 flow, antithrombotic therapy without stenting (EROSION study concept) is an evolving evidence-informed approach, whereas myocarditis/Takotsubo avoid unnecessary prolonged DAPT.',
    examinationPearl:
      'MINOCA workup = "Look inside the vessel (OCT/IVUS) + Look inside the muscle (CMR)" -> yields diagnosis in ~85% (HARP-MINOCA).',
    commonExaminationTrap:
      'Telling a patient with troponin-positive ACS and <50% coronary stenosis that they "did not have a heart attack" and omitting CMR.',
    guidelineIds: ['esc-2023-acs', 'eapci-2019-intracoronary-imaging-p2'],
  }),

  buildAngioExpansionQuestion({
    num: 25,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'ACS & non-atherosclerotic pathology',
    subcategory: 'Takotsubo Syndrome Angiographic Criteria',
    difficulty: 'Foundation',
    questionType: 'Angiographic and ventriculographic diagnosis',
    diagnosticTitle: 'Takotsubo Syndrome Ventriculography and LVOT Gradient Exclusion',
    clinicalVignette:
      'A 69-year-old woman presents with acute chest pain and anterior ST elevation 3 hours after learning of her spouse’s sudden death. Urgent coronary angiography shows completely normal epicardial coronary arteries. Left ventriculography demonstrates akinesis of the apical and mid-ventricular segments extending beyond a single coronary territory with hypercontractile basal segments. Before finishing the catheterisation, what additional invasive haemodynamic step is especially valuable if hypotension develops?',
    options: [
      'Perform a slow pigtail pullback from the LV cavity to the ascending aorta to assess for dynamic left ventricular outflow tract (LVOT) obstruction',
      'Administer an immediate intravenous dobutamine infusion to augment apical contraction',
      'Implant an intra-aortic balloon pump routinely before measuring LVOT gradients',
      'Perform prophylactic PCI of the mid-LAD to prevent future apical ischaemia',
      'Administer high-dose intravenous adrenaline to raise systemic blood pressure',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Approximately 15–25% of patients with apical Takotsubo syndrome develop dynamic LVOT obstruction (with systolic anterior motion of the mitral valve) due to basal hypercontractility. Measuring an LV-to-aorta pullback gradient identifies LVOT obstruction immediately; inotropic agents (dobutamine, adrenaline) or vasodilators/IABP worsen dynamic obstruction and can precipitate fatal cardiogenic shock.',
    incorrectOptionExplanations: {
      '0': 'Correct — LV-to-aorta pullback identifies dynamic LVOT obstruction, guiding safe management (fluids, beta-blockers, phenylephrine) rather than harmful catecholamines.',
      '1': 'Dobutamine exacerbates catecholamine-mediated myocardial stunning and worsens basal hypercontractility/LVOT obstruction.',
      '2': 'IABP reduces systolic afterload, which can paradoxically worsen dynamic LVOT obstruction if present.',
      '3': 'Stenting a normal LAD has zero benefit and exposes the patient to procedural and bleeding risk.',
      '4': 'Exogenous catecholamines (adrenaline) worsen Takotsubo pathophysiology and LVOT obstruction.',
    },
    pathophysiology:
      'Intense sympathetic catecholamine surge triggers β2-adrenergic stimulus trafficking (Gs to Gi switching) predominantly in the LV apex, causing reversible apical stunning and compensatory basal hyperkinesis.',
    clinicalManagementImplications:
      'If cardiogenic shock in Takotsubo is accompanied by an LVOT gradient, use gentle fluid loading, short-acting beta-blockers (esmolol), or pure α-agonists (phenylephrine), and consider VA-ECMO rather than catecholamines for refractory shock.',
    examinationPearl:
      'Always pull back the pigtail catheter across the LVOT in Takotsubo syndrome; catecholamines are poison if an LVOT gradient is present.',
    commonExaminationTrap:
      'Starting dobutamine or norepinephrine/epinephrine for hypotension in Takotsubo without checking for dynamic LVOT obstruction.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 26,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'ACS & non-atherosclerotic pathology',
    subcategory: 'Coronary Artery Embolism',
    difficulty: 'Advanced',
    questionType: 'Angiographic features of coronary embolism',
    diagnosticTitle: 'Angiographic Recognition and Workup of Thromboembolic Coronary Occlusion',
    clinicalVignette:
      'A 54-year-old man with persistent atrial fibrillation (subtherapeutic INR 1.3) and a mechanical mitral valve presents with acute inferolateral STEMI. Coronary angiography shows simultaneous abrupt distal occlusions in two separate coronary territories (distal OM2 and distal PDA) with smooth, completely atherosclerosis-free proximal vessels and large filling defects at distal bifurcations. What is the primary mechanism and preferred interventional approach?',
    options: [
      'Coronary artery embolism — attempt thrombus aspiration/wire recanalisation if the occluded vessel is large and ischaemic, avoid unnecessary stenting of normal arterial walls, and optimise systemic anticoagulation',
      'Multivessel plaque rupture — deploy long drug-eluting stents into every occluded distal branch immediately',
      'Spontaneous coronary artery dissection — withhold all anticoagulation permanently',
      'Vasospastic angina — treat with intracoronary acetylcholine',
      'Takotsubo syndrome — defer anticoagulation until repeat echo in 4 weeks',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Simultaneous abrupt multi-territory distal/bifurcation occlusions in angiographically normal epicardial vessels in a patient with atrial fibrillation and subtherapeutic mechanical valve anticoagulation are classic for coronary embolism (National Cerebral and Cardiovascular Center criteria). Management prioritises restoring flow in large vessels via aspiration/ballooning when feasible while avoiding routine stenting of healthy, non-atherosclerotic vessel walls, plus urgent therapeutic anticoagulation and TEE to identify intracardiac thrombus or infective endocarditis.',
    incorrectOptionExplanations: {
      '0': 'Correct — aspiration/reperfusion of large territories without unnecessary stenting of healthy vessel walls, alongside therapeutic anticoagulation and embolic source evaluation.',
      '1': 'Stenting normal distal coronary arteries with no underlying plaque adds stent thrombosis risk and mandates triple antithrombotic therapy unnecessarily.',
      '2': 'Withholding anticoagulation with a mechanical mitral valve and subtherapeutic INR risks catastrophic valve thrombosis.',
      '3': 'Acetylcholine provokes vasospasm and is contraindicated in acute STEMI with thromboembolic occlusion.',
      '4': 'Abrupt coronary occlusions with normal proximal vessels and filling defects are embolic, not Takotsubo.',
    },
    pathophysiology:
      'Left atrial appendage, mechanical valve pannus/thrombus, paradoxical PFO emboli, or infective endocarditis vegetations embolise into coronary bifurcations; note that endocarditis-related septic emboli are an absolute contraindication to thrombolysis and carry mycotic aneurysm risk with stenting.',
    clinicalManagementImplications:
      'Always evaluate for infective endocarditis (blood cultures, TEE) before administering fibrinolytics or deploying stents in suspected coronary embolism.',
    examinationPearl:
      'Multi-territory distal coronary cutoffs + spotless proximal arteries + AF/prosthetic valve/endocarditis = Coronary Embolism -> aspirate if large, avoid stenting healthy walls.',
    commonExaminationTrap:
      'Deploying stents routinely into embolic occlusions without confirming underlying atherosclerotic plaque.',
    guidelineIds: ['esc-2023-acs', 'esc-2024-af'],
  }),

  buildAngioExpansionQuestion({
    num: 27,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'ACS & non-atherosclerotic pathology',
    subcategory: 'Epicardial Coronary Vasospasm',
    difficulty: 'Advanced',
    questionType: 'Provocative angiographic testing and therapy',
    diagnosticTitle: 'COVADIS Criteria for Epicardial Vasospastic Angina on Acetylcholine Testing',
    clinicalVignette:
      'A 51-year-old smoker experiences recurrent early-morning resting chest pain with transient inferior ST elevation. Baseline angiography shows only 20% mild mid-RCA plaque. During incremental intracoronary acetylcholine provocation (50 mcg), he develops his exact typical chest pain, 2 mm inferior ST elevation, and 95% focal mid-RCA luminal constriction, all completely reversing within 60 seconds after 200 mcg intracoronary nitroglycerin. Which diagnostic criteria are fulfilled and what is first-line long-term therapy?',
    options: [
      'Definitive epicardial vasospastic angina (COVADIS triad: ≥90% vasoconstriction + ischaemic ECG changes + reproduction of typical angina) — smoking cessation and calcium channel blockers (plus long-acting nitrates), avoiding non-selective beta-blockers',
      'Isolated coronary microvascular dysfunction — treat primarily with high-dose non-selective propranolol',
      'Borderline non-diagnostic test because acetylcholine must cause 100% total occlusion',
      'Flow-limiting atherosclerotic plaque requiring immediate mid-RCA drug-eluting stenting',
      'False-positive test because nitroglycerin reversed the constriction',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'COVADIS criteria for definitive epicardial vasospastic angina require all three during provocation: (1) ≥90% angiographic vasoconstriction, (2) ischaemic ECG changes, and (3) reproduction of typical anginal symptoms—reversing with nitroglycerin. First-line management is strict smoking cessation and dihydropyridine or non-dihydropyridine calcium channel blockers (often combined with long-acting nitrates or nicorandil), while avoiding non-selective beta-blockers (which leave α-mediated vasoconstriction unopposed) and high-dose aspirin when not otherwise indicated.',
    incorrectOptionExplanations: {
      '0': 'Correct — meets full COVADIS triad for epicardial vasospastic angina; treat with smoking cessation + CCB + nitrates, avoiding non-selective beta-blockers.',
      '1': 'Microvascular spasm shows ischaemic ECG changes and angina WITHOUT ≥90% epicardial constriction; non-selective beta-blockers worsen epicardial spasm.',
      '2': 'The COVADIS angiographic threshold is ≥90% diameter constriction, not necessarily 100% occlusion.',
      '3': 'Stenting a vasospastic segment without fixed flow-limiting stenosis fails because spasm simply migrates to stent edges.',
      '4': 'Rapid complete reversal with nitroglycerin confirms vasospasm rather than invalidating the test.',
    },
    pathophysiology:
      'Vascular smooth muscle hyper-reactivity (via Rho-kinase upregulation) coupled with endothelial nitric oxide deficiency causes focal or diffuse epicardial constriction triggered by acetylcholine, smoking, cold, or circadian vagal tone.',
    clinicalManagementImplications:
      'Ensure patients with refractory multivessel spasm and life-threatening ventricular arrhythmias receive maximal dual-class CCBs (e.g., diltiazem + amlodipine) and evaluate for ICD if cardiac arrest occurred despite optimal therapy.',
    examinationPearl:
      'Epicardial spasm COVADIS triad = ≥90% narrowing + ECG ischaemia + angina. Microvascular spasm = <90% narrowing + ECG ischaemia + angina.',
    commonExaminationTrap:
      'Prescribing propranolol or stenting a focal vasospastic segment in a patient with normal post-NTG vessel calibre.',
    guidelineIds: ['eapci-2020-inoca-consensus', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 28,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'ACS & non-atherosclerotic pathology',
    subcategory: 'Very Late Stent Thrombosis',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Mechanistic diagnosis of stent failure',
    diagnosticTitle: 'Mechanisms of Very Late Stent Thrombosis (>1 Year) Identified by OCT',
    clinicalVignette:
      'A 64-year-old man presents with acute anterior STEMI 5 years after receiving a second-generation proximal LAD drug-eluting stent. After restoring TIMI 3 flow with minimal balloon predilatation, optical coherence tomography (OCT) inside the stent reveals lipid-rich fibroatheroma with a disrupted thin fibrous cap and overlying red thrombus within the neointima, alongside mild focal late acquired malapposition. What is the predominant mechanism of very late (>1 year) DES thrombosis?',
    options: [
      'In-stent neoatherosclerosis with thin-cap fibroatheroma plaque rupture (alongside uncovered/malapposed struts and chronic under-expansion)',
      'Acute mechanical edge dissection sustained during the index procedure 5 years earlier',
      'Transient heparin-induced thrombocytopenia from 5 years ago',
      'Isolated allergic reaction to stainless steel struts without neointimal tissue',
      'Benign endothelial hyper-coverage protecting against thrombus',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Whereas acute (<24 h) and subacute (1–30 d) stent thrombosis are predominantly driven by procedural/mechanical issues (under-expansion, edge dissection, incomplete DAPT), very late stent thrombosis (>1 year) is most frequently driven by accelerated in-stent neoatherosclerosis (lipid-rich neointimal rupture), uncovered struts, and late acquired malapposition/positive remodelling.',
    incorrectOptionExplanations: {
      '0': 'Correct — neoatherosclerosis rupture, uncovered/malapposed struts, and under-expansion are the classic OCT-identified causes of very late DES thrombosis.',
      '1': 'Index edge dissections typically present as acute or subacute stent thrombosis within hours to days, not 5 years later.',
      '2': 'HIT is an acute immune reaction within 5–10 days of heparin exposure, not 5 years later.',
      '3': 'Second-generation DES use cobalt-chromium/platinum-chromium alloys with biocompatible polymers; neoatherosclerosis rupture is the primary late pathology.',
      '4': 'Homogeneous healthy neointimal coverage prevents, rather than causes, stent thrombosis.',
    },
    pathophysiology:
      'Impaired endothelial barrier function over stent struts allows accelerated lipid infiltration and macrophage foam-cell accumulation within the neointima, forming rupture-prone neoatherosclerotic plaques within years.',
    clinicalManagementImplications:
      'Perform OCT/IVUS during stent thrombosis PCI to guide targeted correction (high-pressure expansion for under-expansion/malapposition, repeat DES for neoatherosclerosis rupture) and intensify lipid-lowering (LDL-C <1.4 mmol/L / <55 mg/dL) and potent P2Y12 therapy.',
    examinationPearl:
      'Early ST (<30 d) = mechanical (under-expansion, dissection) or DAPT non-adherence; Very Late ST (>1 yr) = neoatherosclerosis rupture + uncovered/malapposed struts.',
    commonExaminationTrap:
      'Treating very late stent thrombosis with plain ballooning alone without imaging to diagnose neoatherosclerosis rupture or severe malapposition.',
    guidelineIds: ['eapci-2019-intracoronary-imaging-p2', 'esc-2023-acs'],
  }),
];
