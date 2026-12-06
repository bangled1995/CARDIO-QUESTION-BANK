/**
 * Phase 7D — Cardiac CT Expansion Batch 01 (Items 1–15 of 45)
 * Exact Blueprint Gaps:
 * - CT physics, acquisition, gating and artefacts:        +6 of 6 (items 1–6)
 * - Coronary anatomy, 18-segment model and anomalies:     +6 of 6 (items 7–12)
 * - Coronary artery calcium (Agatston) scoring:           +3 of 7 (items 13–15)
 */

import type { CtPilotQuestionRecord } from '../../../src/types/ct.ts';
import { buildCtExpansionQuestion } from './helpers.ts';

export const CT_EXPANSION_BATCH_01: CtPilotQuestionRecord[] = [
  buildCtExpansionQuestion({
    num: 1,
    ctCurriculumCategory: 'CT physics, acquisition, gating and artefacts',
    subcategory: 'Prospective ECG Triggering vs Retrospective Gating',
    difficulty: 'Foundation',
    questionType: 'Acquisition mode selection & radiation dose',
    diagnosticTitle: 'Prospective ECG-Triggered Axial ("Step-and-Shoot") vs Retrospective ECG-Gated Helical CCTA',
    clinicalVignette:
      'A 52-year-old man (BMI 25 kg/m², regular sinus rhythm at 56 bpm after oral metoprolol) is referred for coronary CT angiography to exclude obstructive CAD. Compared with retrospective ECG-gated helical scanning without tube current modulation, what is the primary advantage and prerequisite of prospective ECG-triggered axial (or high-pitch spiral) acquisition?',
    options: [
      'Reduces effective radiation dose by ~65–80% by turning the X-ray tube ON strictly during a narrow mid-diastolic window (~70–80% R-R), requiring a low (<60–65 bpm) and regular sinus heart rate',
      'Provides full-cycle functional cine LVEF and aortic valve planimetry across all 0–100% cardiac phases while using zero radiation',
      'Is uniquely preferred in uncontrolled rapid atrial fibrillation at 120 bpm',
      'Eliminates the need for iodinated intravenous contrast media',
      'Doubles effective radiation dose in exchange for thicker 5.0 mm slices',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Per SCCT 2018 Radiation Optimization and SCCT 2021 CCTA Performance guidelines, prospective ECG-triggered axial (step-and-shoot) or high-pitch dual-source spiral acquisition is the Class I default for patients with low (<60–65 bpm) regular sinus rhythm, firing X-rays solely during quiescent mid-diastole (~70–80% R-R) and slashing radiation dose by ~70–80% (often <1–3 mSv vs 8–15 mSv for unmodulated retrospective helical scanning). Its trade-off is inability to reconstruct full systolic/diastolic cardiac cine function and sensitivity to irregular rhythms/high heart rates (where retrospective gating with ECG tube-current modulation or multi-beat end-systolic prospective padding is needed).',
    incorrectOptionExplanations: {
      '0': 'Correct — prospective ECG triggering cuts radiation dose ~70–80% by pulsing solely in mid-diastole, requiring a low regular sinus heart rate.',
      '1': 'Full 0–100% cardiac cycle cine LVEF/valve assessment requires retrospective ECG gating, not narrow mid-diastolic prospective triggering.',
      '2': 'Rapid irregular atrial fibrillation makes mid-diastolic prospective triggering prone to severe motion/misregistration; end-systolic (~35–45% R-R or fixed 250–300 ms post-R) triggering or retrospective gating is used instead.',
      '3': 'CCTA always requires intravenous iodinated contrast regardless of gating mode.',
      '4': 'Prospective triggering dramatically LOWERS radiation dose and uses thin (0.5–0.625 mm) slices.',
    },
    clinicalReasoningPathway:
      'Regular sinus rhythm <60–65 bpm + CAD evaluation only -> Prospective ECG-triggered axial / high-pitch spiral -> Lowest radiation dose (~1–3 mSv).',
    clinicalPearl:
      'SCCT heart-rate rule: HR <60–65 bpm regular = Mid-diastole (70–80% R-R) prospective triggering; High HR / AF = End-systole (fixed ~250–300 ms post-R, because systolic duration stays relatively constant despite varying R-R intervals!).',
    examinationTrap:
      'Using mid-diastolic (75% R-R) prospective triggering without padding in irregular atrial fibrillation, causing catastrophic stair-step and motion artefacts.',
    guidelineReferenceIds: ['scct-2021-ccta-performance', 'scct-2018-radiation-optimization'],
  }),

  buildCtExpansionQuestion({
    num: 2,
    ctCurriculumCategory: 'CT physics, acquisition, gating and artefacts',
    subcategory: 'Tube Potential (kVp) Selection & Contrast Enhancement',
    difficulty: 'Advanced',
    questionType: 'CT physics & radiation optimisation',
    diagnosticTitle: 'Effect of Lowering Tube Potential (120 kVp -> 80–100 kVp) on Radiation Dose and Iodine Attenuation',
    clinicalVignette:
      'A slender 48-year-old woman (BMI 21 kg/m², weight 54 kg) is scheduled for CCTA. The radiographer lowers tube potential from 120 kVp to 80 kVp while maintaining diagnostic image noise with iterative reconstruction. What are the TWO simultaneous physical effects of lowering tube voltage from 120 kVp to 80–100 kVp?',
    options: [
      'Dramatically reduces radiation dose (dose scales roughly with kVp²) AND increases intravascular iodine Hounsfield unit attenuation because mean photon energy moves closer to iodine’s K-edge (33.2 keV)',
      'Increases radiation dose by 40% while decreasing intravascular contrast brightness',
      'Decreases iodine attenuation so that double the contrast volume is required',
      'Is strictly mandatory for Agatston calcium scoring because Agatston scores are independent of kVp',
      'Eliminates beam-hardening noise in morbidly obese (BMI >40 kg/m²) patients',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Lowering tube voltage (kVp) from 120 kVp to 100 or 80 kVp in slender/normal-BMI patients yields a double win per SCCT 2018 Radiation Guidelines: (1) radiation dose drops nonlinearly (proportional to kVp²–kVp²·⁵, ~30–50% dose reduction at 100 kVp), AND (2) lower-energy X-ray photons lie closer to the 33.2 keV K-edge of iodine, boosting photoelectric absorption and INCREASING coronary lumen HU opacification (allowing lower contrast volume too!). Important exception: standard Agatston calcium scoring MUST remain at 120 kVp because the 130 HU threshold is calibrated specifically to 120 kVp.',
    incorrectOptionExplanations: {
      '0': 'Correct — lowering kVp cuts radiation dose roughly with kVp² AND boosts iodine luminal HU brightness near iodine’s 33.2 keV K-edge.',
      '1': 'Lowering kVp REDUCES radiation dose and INCREASES iodine attenuation.',
      '2': 'Because iodine attenuation increases at lower kVp, LESS contrast volume/flow is actually needed.',
      '3': 'Agatston calcium scoring strictly requires 120 kVp (lowering kVp inflates calcium HU and falsely raises Agatston scores unless validated kVp-adjusted thresholds are used).',
      '4': 'In morbid obesity (BMI >35–40 kg/m²), 80 kVp photons suffer severe attenuation and excessive quantum mottle/noise, requiring 120 kVp (or 140 kVp).',
    },
    clinicalReasoningPathway:
      'BMI 21 kg/m² CCTA -> Drop 120 -> 80–100 kVp -> Dose ∝ kVp² drops sharply + Mean energy nears 33.2 keV iodine K-edge -> Brighter lumen + lower dose (NEVER drop kVp for standard Agatston CAC!).',
    clinicalPearl:
      'Iodine K-edge = 33.2 keV -> Lower kVp (80–100) = LESS radiation + BRIGHTER contrast in lean patients; keep 120 kVp for Agatston CAC and high-BMI patients!',
    examinationTrap:
      'Running a standard Agatston calcium score scan at 80 or 100 kVp with the standard 130 HU threshold, massively overestimating the patient’s calcium score.',
    guidelineReferenceIds: ['scct-2018-radiation-optimization', 'scct-2021-ccta-performance'],
  }),

  buildCtExpansionQuestion({
    num: 3,
    ctCurriculumCategory: 'CT physics, acquisition, gating and artefacts',
    subcategory: 'Calcium Blooming & Partial-Volume Artefacts',
    difficulty: 'Foundation',
    questionType: 'CT artefact recognition & mitigation',
    diagnosticTitle: 'Mechanism and Mitigation of Coronary Calcium and Stent "Blooming" Artefact on CCTA',
    clinicalVignette:
      'A 71-year-old man with an Agatston calcium score of 1,420 undergoes CCTA. A heavily calcified plaque in the proximal LAD appears to occupy >80% of the lumen diameter on standard soft-tissue kernel images (window 800 / level 200), yet invasive angiography the next week reveals only a 40% luminal stenosis. What physical artefact caused this severe stenosis overestimation, and how can CT acquisition/reconstruction mitigate it?',
    options: [
      'Calcium blooming artefact (caused by partial-volume averaging and beam hardening from high-density calcium) — mitigate by widening the display window (e.g., W 1,200–1,500 / L 300–400), applying a sharper high-spatial-frequency/calcium-subtraction reconstruction kernel, or using ultra-high-resolution photon-counting detector CT (PCD-CT)',
      'Stair-step misregistration artefact — narrow the window width to 150 HU to sharpen calcium edges',
      'Contrast bolus mistiming — inject contrast at 1 mL/s',
      'Calcium blooming systematically UNDERESTIMATES luminal stenosis on CCTA',
      'Increasing slice thickness from 0.6 mm to 3.0 mm completely eliminates calcium blooming',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Dense coronary calcium and metallic stent struts exhibit extreme X-ray attenuation that smears across adjacent luminal voxels via partial-volume averaging and beam hardening ("blooming artefact"), artificially enlarging the apparent plaque/strut size and systematically OVERESTIMATING luminal stenosis (leading to lower CCTA specificity in high-calcium patients). Practical mitigations include wide windowing (W 1,200–1,500 / L 300–400), sharp edge-enhancing iterative kernels (especially for stents ≥3.0 mm), dual-energy virtual monoenergetic/calcium-removal reconstructions, and ultra-high-resolution (0.2 mm) photon-counting detector CT.',
    incorrectOptionExplanations: {
      '0': 'Correct — calcium blooming (partial volume + beam hardening) overestimates stenosis; wide windowing, sharp kernels, and ultra-high-resolution PCD-CT mitigate it.',
      '1': 'Narrowing the window width makes blooming WORSE; stair-step artefact creates horizontal slab offsets across the whole heart, not focal calcium enlargement.',
      '2': 'Slow contrast injection (1 mL/s) yields poor luminal opacification (<250 HU) and non-diagnostic CCTA.',
      '3': 'Calcium blooming ALWAYS causes stenosis OVERESTIMATION (false positives), never underestimation.',
      '4': 'Thicker 3.0 mm slices massively WORSEN partial-volume blooming; ultra-thin slices (0.2–0.6 mm) minimise it.',
    },
    clinicalReasoningPathway:
      'Dense calcium / metallic stent -> High HU spills into adjacent lumen pixels (blooming) -> Overestimates stenosis -> Widen display window (W 1500 / L 300), use sharp kernel, or flag CAD-RADS N if non-diagnostic.',
    clinicalPearl:
      'Calcium/stent blooming = #1 cause of FALSE-POSITIVE stenosis on CCTA. Always widen window width (W 1,200–1,500 / L 300) when inspecting calcified plaques and coronary stents!',
    examinationTrap:
      'Grading a heavily calcified segment in a narrow soft-tissue window (W 400 / L 100) and falsely calling a 40% plaque a 90% stenosis.',
    guidelineReferenceIds: ['scct-2021-ccta-performance', 'scct-acc-aha-2022-cadrads2'],
  }),

  buildCtExpansionQuestion({
    num: 4,
    ctCurriculumCategory: 'CT physics, acquisition, gating and artefacts',
    subcategory: 'Stair-Step Misregistration & Motion Artefacts',
    difficulty: 'Advanced',
    questionType: 'Artefact troubleshooting',
    diagnosticTitle: 'Identifying Stair-Step (Slab Misregistration) vs Cardiac Motion Blur in Mid-RCA',
    clinicalVignette:
      'Reviewing a multi-slab prospective axial CCTA acquired on a 64-slice scanner, you notice a sharp horizontal discontinuity slicing cleanly across the entire anterior chest wall, sternum, left ventricle, and mid-LAD at the exact junction between two detector slabs, creating the illusion of a sudden 90% vessel kink/stenosis in the mid-LAD. What is this artefact and its root cause?',
    options: [
      'Stair-step (slab misregistration) artefact caused by beat-to-beat cardiac/respiratory displacement (e.g., PVC or breath-hold break) between sequential axial detector acquisitions — avoid calling a stenosis and inspect axial source slabs or use single-heartbeat wide-detector/high-pitch scanning',
      'True spontaneous coronary artery dissection of the mid-LAD',
      'Beam-hardening artefact from dense contrast in the superior vena cava',
      'Normal myocardial bridging of the mid-LAD',
      'True calcified coronary aneurysm',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Stair-step (banding/misregistration) artefact occurs on narrower-detector scanners (e.g., 64-slice requiring 3–4 heartbeats to cover the 12–16 cm z-axis heart) when an ectopic beat (PVC), heart-rate jump, or breath-hold slip shifts the heart between consecutive slabs. The dead giveaway on sagittal/coronal MPR views is a straight horizontal offset cutting across ALL structures in the same axial plane (sternum, LV wall, and coronary artery simultaneously). Single-beat wide-detector (256/320-row, 16 cm coverage) or dual-source high-pitch spiral scanners eliminate stair-step misregistration.',
    incorrectOptionExplanations: {
      '0': 'Correct — horizontal offset cutting simultaneously across the sternum, LV myocardium, and LAD at a slab boundary is pathognomonic for stair-step misregistration.',
      '1': 'True coronary pathology never creates a razor-straight horizontal step across the sternum and adjacent LV wall.',
      '2': 'SVC contrast streak creates dark/bright radial lines emanating from the SVC/RA, not a horizontal z-axis slab shift across the chest.',
      '3': 'Myocardial bridging shows smooth intramyocardial tunnelling without horizontal chest-wall offset.',
      '4': 'Aneurysms show fusiform/saccular dilatation, not planar slab shifting.',
    },
    clinicalReasoningPathway:
      'Abrupt mid-LAD "step/kink" on CPR/VR -> Check coronal/sagittal MPR -> Straight horizontal cut through sternum & LV wall too -> Stair-step artefact (do NOT misdiagnose stenosis; check ECG strip for PVC/breath slip!).',
    clinicalPearl:
      'Always check the sagittal/coronal MPR and sternum alignment whenever you see an abrupt "focal kink" on a curved planar reformat—if the sternum stepped too, it is stair-step artefact!',
    examinationTrap:
      'Calling a stair-step slab offset on a 3D VR or CPR image a critical proximal LAD stenosis or coronary dissection.',
    guidelineReferenceIds: ['scct-2021-ccta-performance', 'scct-2014-coronary-reporting'],
  }),

  buildCtExpansionQuestion({
    num: 5,
    ctCurriculumCategory: 'CT physics, acquisition, gating and artefacts',
    subcategory: 'Heart-Rate & Vasodilator Premedication',
    difficulty: 'Foundation',
    questionType: 'Patient preparation protocol (SCCT 2021)',
    diagnosticTitle: 'Sublingual Nitroglycerin and Beta-Blocker Premedication Protocol for Diagnostic CCTA',
    clinicalVignette:
      'A 58-year-old man with atypical angina (baseline HR 76 bpm, BP 134/80 mmHg, no PDE-5 inhibitor use in the past 72 hours, no aortic stenosis) arrives for CCTA. According to SCCT 2021 CCTA Performance Guidelines, what pre-scan medication strategy maximises diagnostic image quality and branch vessel evaluability?',
    options: [
      'Administer beta-blocker (oral and/or IV metoprolol, or ivabradine if beta-blocker contraindicated) targeting HR <60 bpm PLUS sublingual nitroglycerin (400–800 mcg) 3–5 minutes before contrast acquisition to maximally vasodilate epicardial coronary arteries',
      'Avoid sublingual nitroglycerin because coronary vasodilation obscures obstructive plaques',
      'Target a heart rate of 90–100 bpm with intravenous atropine to shorten scan duration',
      'Administer sublingual nitroglycerin safely even if the patient took sildenafil 6 hours earlier',
      'Avoid beta-blockers in all patients because beta-blockers reduce contrast opacification',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'SCCT 2021 guidelines strongly recommend BOTH: (1) heart-rate control targeting <60 bpm (or <65 bpm on high-temporal-resolution dual-source scanners) using beta-blockers (or ivabradine/diltiazem/verapamil if beta-blockers are contraindicated) to lengthen the motion-free mid-diastolic window, AND (2) sublingual nitroglycerin (400–800 mcg spray/tablet) ~3–5 minutes prior to CCTA acquisition to dilate coronary lumens by 15–20%, markedly boosting evaluable segments and diagnostic accuracy (strictly after screening out recent PDE-5 inhibitors within 24–48 h, severe AS, HCM with LVOT obstruction, and hypotension <90 mmHg).',
    incorrectOptionExplanations: {
      '0': 'Correct — HR <60 bpm (beta-blocker/ivabradine) + sublingual NTG 400–800 mcg 3–5 min pre-scan is the SCCT 2021 gold-standard preparation.',
      '1': 'Sublingual nitroglycerin significantly IMPROVES luminal visualisation, branch evaluation, and stenosis grading accuracy.',
      '2': 'High heart rates (>75–80 bpm) dramatically shorten diastasis and worsen motion blur (especially in the fast-moving mid-RCA).',
      '3': 'Recent PDE-5 inhibitor use (sildenafil/vardenafil <24 h; tadalafil <48 h) is an ABSOLUTE contraindication to nitroglycerin due to life-threatening refractory hypotension!',
      '4': 'Beta-blockers do not impair contrast opacification and are foundational for diagnostic CCTA.',
    },
    clinicalReasoningPathway:
      'Pre-CCTA checklist: Screen asthma/AV block (beta-blocker) + Screen PDE-5 inhibitors/severe AS/hypotension (NTG) -> Target HR <60 bpm -> Give SL NTG 400–800 mcg 3–5 min before scan.',
    clinicalPearl:
      'ALWAYS ask about PDE-5 inhibitors (24 h sildenafil/vardenafil, 48 h tadalafil) and severe AS before giving CCTA sublingual nitroglycerin!',
    examinationTrap:
      'Omitting sublingual nitroglycerin routinely or giving it without screening for tadalafil taken the evening before.',
    guidelineReferenceIds: ['scct-2021-ccta-performance'],
  }),

  buildCtExpansionQuestion({
    num: 6,
    ctCurriculumCategory: 'CT physics, acquisition, gating and artefacts',
    subcategory: 'Contrast Bolus Timing & Saline Chaser',
    difficulty: 'Advanced',
    questionType: 'Contrast injection protocol optimisation',
    diagnosticTitle: 'Role of a Biphasic/Triphasic Saline Chaser and Target Luminal Attenuation on CCTA',
    clinicalVignette:
      'During a coronary CTA, the left main and proximal LAD show dense luminal attenuation of 410 HU, whereas the right atrium and right ventricle show massive undiluted contrast pooling (1,200 HU) casting severe dark streak artefacts right across the proximal and mid right coronary artery (RCA). Which modification to the intravenous contrast injection protocol prevents dense right-heart streak artefact while maintaining optimal coronary opacification?',
    options: [
      'Use a high-flow (4.5–6 mL/s) biphasic contrast-then-saline chaser (or triphasic contrast -> diluted contrast/saline mix -> saline flush) protocol to flush dense undiluted contrast out of the SVC/right atrium while maintaining target coronary attenuation of ~325–450 HU',
      'Eliminate the saline flush completely and inject 150 mL of undiluted contrast at 2 mL/s',
      'Inject contrast into a small dorsal hand vein with a 24-gauge cannula',
      'Target coronary luminal attenuation <150 HU to eliminate streak artefact',
      'Trigger the scan immediately when contrast enters the superior vena cava',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'SCCT 2021 CCTA protocols use an 18–20 G right antecubital IV cannula (avoiding left innominate vein reflux/streaking) delivering high-concentration iodine at 4.5–6 mL/s followed immediately by a saline chaser (biphasic) or a 30/70 contrast-saline mix then saline (triphasic, preserving gentle RV visualisation without blinding streak artefact!). This pushes the compact bolus into the left heart (ideal coronary attenuation ~325–450 HU; minimum >250 HU) while clearing dense undiluted contrast out of the SVC and right atrium so it does not cast dark beam-hardening streaks across the adjacent RCA.',
    incorrectOptionExplanations: {
      '0': 'Correct — biphasic/triphasic saline chaser clears dense right-heart contrast streaks across the RCA while maintaining ideal ~325–450 HU coronary lumen opacification.',
      '1': 'Omitting a saline flush and injecting slowly leaves huge pools of undiluted contrast in the RA/SVC and produces poor, noisy coronary enhancement.',
      '2': 'A 24 G dorsal hand vein cannot tolerate 4.5–6 mL/s power injection and risks severe extravasation.',
      '3': 'Luminal attenuation <250 HU makes non-calcified plaque indistinguishable from the blood lumen (target is ≥300–450 HU).',
      '4': 'Bolus tracking triggers off the ascending/descending AORTA (typically 100–150 HU threshold), never the SVC.',
    },
    clinicalReasoningPathway:
      'Dense SVC/RA streak over RCA -> Use right antecubital 18–20 G IV + 5 mL/s contrast + saline chaser (biphasic/triphasic) + aortic bolus tracking -> Clean RCA + 350–450 HU lumen.',
    clinicalPearl:
      'Right antecubital IV + Saline chaser = No SVC/RA streak over the RCA! Target coronary lumen HU = 325–450 HU (too low <250 misses soft plaque; too high >600 masks calcified plaque!).',
    examinationTrap:
      'Injecting via the left arm without a saline chaser, causing intense brachiocephalic/SVC streak artefact obscuring the LIMA origin and proximal RCA.',
    guidelineReferenceIds: ['scct-2021-ccta-performance'],
  }),

  buildCtExpansionQuestion({
    num: 7,
    ctCurriculumCategory: 'Coronary anatomy, 18-segment model and anomalies',
    subcategory: 'SCCT 18-Segment Coronary Tree Numbering',
    difficulty: 'Foundation',
    questionType: 'Standardised coronary segmentation',
    diagnosticTitle: 'SCCT 18-Segment Coronary Anatomy Numbering (LMCA, Proximal/Mid/Distal LAD, and Ramus)',
    clinicalVignette:
      'According to the SCCT 2014 Standardized Coronary Artery Reporting Guidelines (18-segment model), a critical 80% stenosis is identified in the left anterior descending artery immediately PROXIMAL to the origin of the first diagonal branch (D1), and a second 60% stenosis is located in a large ramus intermedius branch arising from a left main trifurcation. Which exact SCCT segment numbers correspond to the proximal LAD and the ramus intermedius?',
    options: [
      'Proximal LAD = Segment 6; Ramus intermedius = Segment 17',
      'Proximal LAD = Segment 1; Ramus intermedius = Segment 5',
      'Proximal LAD = Segment 5; Ramus intermedius = Segment 11',
      'Proximal LAD = Segment 7; Ramus intermedius = Segment 18',
      'Proximal LAD = Segment 11; Ramus intermedius = Segment 16',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the SCCT 18-segment model: Segments 1–4 = RCA (1 prox, 2 mid, 3 distal, 4 PDA); Segment 5 = Left Main (LMCA); Segments 6–8 = LAD (6 proximal [ostium to D1], 7 mid [D1 to D2/midpoint], 8 distal/apical); Segments 9–10 = D1 & D2; Segments 11–15 = LCx tree (11 prox LCx, 12 OM1, 13 distal LCx, 14 OM2, 15 left PDA if left-dominant); Segment 16 = Right Posterolateral (R-PLB); Segment 17 = Ramus Intermedius; Segment 18 = Left Posterolateral (L-PLB).',
    incorrectOptionExplanations: {
      '0': 'Correct — Segment 6 is Proximal LAD (from LM bifurcation to D1) and Segment 17 is the Ramus Intermedius.',
      '1': 'Segment 1 is Proximal RCA and Segment 5 is the Left Main Coronary Artery (LMCA).',
      '2': 'Segment 5 is LMCA and Segment 11 is Proximal LCx.',
      '3': 'Segment 7 is Mid LAD (distal to D1) and Segment 18 is the Left Posterolateral branch.',
      '4': 'Segment 11 is Proximal LCx and Segment 16 is the Right Posterolateral branch.',
    },
    clinicalReasoningPathway:
      'Recall SCCT 18-segment landmarks: 1–4 RCA | 5 LMCA | 6–8 LAD (9–10 D1/D2) | 11–15 LCx (12/14 OM1/OM2) | 16 R-PLB | 17 Ramus | 18 L-PLB.',
    clinicalPearl:
      'High-yield SCCT numbers: 5 = LMCA, 6 = Proximal LAD (high-risk prognostic segment!), 11 = Proximal LCx, 17 = Ramus Intermedius.',
    examinationTrap:
      'Confusing Segment 5 (LMCA) with Segment 6 (Proximal LAD) or omitting Segment 17 (Ramus Intermedius) from standardized CAD-RADS reports.',
    guidelineReferenceIds: ['scct-2014-coronary-reporting', 'scct-acc-aha-2022-cadrads2'],
  }),

  buildCtExpansionQuestion({
    num: 8,
    ctCurriculumCategory: 'Coronary anatomy, 18-segment model and anomalies',
    subcategory: 'High-Risk Features of Anomalous Coronary Arteries on CCTA',
    difficulty: 'Advanced',
    questionType: 'Congenital coronary anomaly risk stratification',
    diagnosticTitle: 'Anatomical High-Risk CCTA Features of Anomalous Aortic Origin of a Coronary Artery (AAOCA)',
    clinicalVignette:
      'A 29-year-old man with exertional chest tightness undergoes ECG-gated CCTA, which reveals an anomalous right coronary artery (AAORCA) originating from the left sinus of Valsalva and coursing between the ascending aorta and main pulmonary artery. Which specific CCTA anatomical features best indicate an INTRAMURAL aortic wall course and elevated ischaemic/sudden cardiac death risk?',
    options: [
      'Slit-like/elliptical proximal ostium (height-to-width ratio >1.3–2.0), acute takeoff angle (<45°), high intercommissural takeoff above the sinotubular junction, and proximal vessel compression inside the shared aortic tunica media with absence of intervening epicardial fat between the artery and aortic wall',
      'Round circular ostium arising perpendicular (90°) from the sinus with a generous rim of epicardial fat separating the vessel from the aorta',
      'Retroaortic trajectory passing behind the non-coronary sinus',
      'Prepulmonic trajectory coursing anterior to the right ventricular outflow tract',
      'Distal RCA terminating as a small non-dominant right ventricular branch',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'ECG-gated CCTA is the gold-standard modality (Class I) for delineating anomalous aortic origin of a coronary artery (AAOCA). High-risk anatomical features predicting exertional compression and SCD—especially in AAOLCA (and symptomatic/ischaemic AAORCA)—include: (1) interarterial course between aorta and PA, (2) slit-like/elliptical ostial lumen (height/width >1.3–2.0), (3) acute takeoff angle (<45°), (4) proximal intramural segment sharing the aortic media (diagnosed on CCTA by absence of intervening fat between the proximal coronary and aortic lumen plus elliptical lateral compression), and (5) high takeoff above the sinotubular junction/commissure.',
    incorrectOptionExplanations: {
      '0': 'Correct — slit-like elliptical ostium + acute takeoff angle (<45°) + intramural course (no intervening fat) + interarterial trajectory are the classic CCTA high-risk AAOCA features.',
      '1': 'A perpendicular 90° round ostium separated by epicardial fat indicates an extramural, non-compressed course.',
      '2': 'Retroaortic trajectories are benign anomalies rarely associated with sudden cardiac death.',
      '3': 'Prepulmonic courses anterior to the RVOT are benign.',
      '4': 'A small non-dominant distal vessel does not define proximal intramural compression.',
    },
    clinicalReasoningPathway:
      'CCTA detects AAOCA -> Systematically report: (1) Origin sinus & height, (2) Ostial shape (round vs slit-like), (3) Takeoff angle (<45°?), (4) Course (interarterial vs retroaortic/prepulmonic/intraseptal), (5) Intramural length (missing fat plane!).',
    clinicalPearl:
      'On CCTA, an INTRAMURAL course is diagnosed by an elliptical/slit-like proximal lumen ("flattened side-to-side") + acute takeoff angle + ZERO intervening epicardial fat between coronary and aortic lumen!',
    examinationTrap:
      'Reporting only "interarterial course" without distinguishing benign intraseptal/transseptal course (below the pulmonary valve surrounded by septal myocardium) from true malignant interarterial intramural course (at/above the pulmonary valve commissure).',
    guidelineReferenceIds: ['scct-2014-coronary-reporting', 'esc-2020-achd'],
  }),

  buildCtExpansionQuestion({
    num: 9,
    ctCurriculumCategory: 'Coronary anatomy, 18-segment model and anomalies',
    subcategory: 'Intraseptal vs Interarterial Anomalous LMCA',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Subtle anatomical anomaly differentiation',
    diagnosticTitle: 'Differentiating Benign Transseptal (Intraseptal) from Malignant Interarterial Anomalous LMCA on CCTA',
    clinicalVignette:
      'A 45-year-old man undergoes CCTA showing an anomalous left main coronary artery arising from the right sinus of Valsalva. On coronal and sagittal MPR images, instead of coursing high between the aortic root and pulmonary trunk at the level of the pulmonary valve, the anomalous LMCA dives INFERIORLY below the pulmonary valve plane, takes a classic downward "hammock" loop surrounded completely by interventricular septal myocardium (below the crista supraventricularis), and re-emerges anteriorly to divide into the LAD and LCx. What course is this and how does its prognosis compare with true interarterial AAOLCA?',
    options: [
      'Transseptal (subpulmonic/intraseptal) course — classically much more benign than a true high interarterial intramural course (no shared aortic tunica media or slit-like ostial compression; generally managed conservatively unless objective inducible ischaemia is proven)',
      'Malignant high interarterial intramural course mandating emergency surgical unroofing even if completely asymptomatic',
      'Retroaortic course behind the left atrium',
      'ALCAPA draining into the pulmonary artery',
      'Coronary cameral fistula into the right ventricle',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A classic high-level Cardiac CT board distinction: BOTH interarterial and transseptal (intraseptal/subpulmonic) anomalous LMCAs pass between the great-vessel root region anteriorly, yet their 3D height and tissue surround differ completely! A transseptal course dives INFERIORLY below the pulmonary valve ("hammock sign"), runs strictly inside the muscular interventricular septum (surrounded by septal myocardium, often giving off small septal branches, with a round non-intramural ostium), and carries a far more benign prognosis than a true high interarterial intramural LMCA (which sits ABOVE the pulmonary valve level compressed between aorta and PA without intervening muscle).',
    incorrectOptionExplanations: {
      '0': 'Correct — inferior "hammock" loop below the pulmonary valve surrounded by septal myocardium = transseptal (intraseptal) course, generally benign compared with true interarterial intramural AAOLCA.',
      '1': 'True interarterial AAOLCA lies superiorly between the ascending aorta and main PA trunk (not dipping down through septal muscle below the pulmonary valve).',
      '2': 'Retroaortic course passes posteriorly behind the aortic root and non-coronary sinus.',
      '3': 'ALCAPA originates from the pulmonary trunk, not the right aortic sinus.',
      '4': 'A fistula drains directly into a cardiac chamber rather than bifurcating normally into LAD and LCx.',
    },
    clinicalReasoningPathway:
      'Anomalous LMCA from right sinus -> Check coronal/sagittal height relative to pulmonary valve -> Above PV between Ao & PA + slit ostium = Malignant interarterial; Below PV dipping in septum ("hammock") = Transseptal (generally benign).',
    clinicalPearl:
      'Coronal "hammock sign" dipping below the pulmonary valve into septal muscle = Transseptal (usually benign) — do NOT confuse with high interarterial intramural AAOLCA!',
    examinationTrap:
      'Referring an asymptomatic patient with a benign transseptal anomalous LMCA for unnecessary open-heart unroofing surgery after misreading axial slices alone.',
    guidelineReferenceIds: ['scct-2014-coronary-reporting', 'esc-2020-achd'],
  }),

  buildCtExpansionQuestion({
    num: 10,
    ctCurriculumCategory: 'Coronary anatomy, 18-segment model and anomalies',
    subcategory: 'Post-CABG Graft Evaluation on CCTA',
    difficulty: 'Foundation',
    questionType: 'Graft patency & surgical planning',
    diagnosticTitle: 'CCTA Assessment of Coronary Bypass Grafts and Pre-Redo Sternotomy Surgical Mapping',
    clinicalVignette:
      'A 71-year-old man who underwent CABG 11 years ago (LIMA to LAD, RIMA to OM1 crossing anteriorly across the midline, SVG to PDA) is scheduled for redo sternotomy for severe aortic valve replacement. Why is ECG-gated chest/coronary CT angiography specifically recommended before redo sternotomy?',
    options: [
      'CCTA achieves ~95–99% accuracy for bypass graft patency AND precisely maps the 3D proximity/adherence of patent arterial grafts (especially a midline-crossing RIMA/LIMA) and ascending aorta/RV to the posterior sternal table to prevent catastrophic graft transection during sternal re-entry',
      'CCTA cannot visualise internal mammary arterial grafts because of metallic surgical clips',
      'CCTA replaces invasive angiography exclusively for native distal runoff vessels <1.0 mm',
      'Standard narrow cardiac field-of-view (starting at the carina) covers the full LIMA origin from the left subclavian artery',
      'Bypass graft CT requires zero ECG gating because bypass grafts do not move during the cardiac cycle',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CCTA has exceptionally high sensitivity and specificity (~95–99%) for detecting CABG graft occlusion and stenosis (grafts are larger and less mobile than native coronaries), AND is invaluable prior to redo cardiac surgery to map the exact millimetre distance between the sternum and underlying patent grafts (especially a RIMA crossing the midline to the LAD/OM or a LIMA adherent to the anterior chest wall), ascending aorta, and right ventricle—guiding peripheral cardiopulmonary bypass cannulation or alternative surgical approaches. Remember to extend scan coverage superiorly to the clavicles/subclavian artery origin to capture the full LIMA/RIMA!',
    incorrectOptionExplanations: {
      '0': 'Correct — near-100% graft patency accuracy PLUS vital 3D retrosternal mapping of patent midline-crossing grafts prior to redo sternotomy.',
      '1': 'Although surgical clips cause minor focal streak artefacts, LIMA/RIMA patency and course are visualised with very high accuracy on modern CCTA.',
      '2': 'Heavily calcified small (<1.5 mm) native distal runoff vessels in post-CABG patients are actually the main LIMITATION of post-CABG CCTA, whereas the grafts themselves are seen superbly.',
      '3': 'Crucial protocol pearl: standard coronary FOV starts at the carina and MISSES the proximal LIMA/RIMA origin from the subclavian arteries—post-CABG CCTA MUST start at the thoracic inlet/clavicles!',
      '4': 'ECG gating remains mandatory to evaluate distal graft anastomoses and native coronary vessels.',
    },
    clinicalReasoningPathway:
      'Post-CABG CCTA -> Extend z-axis scan superiorly to clavicles (subclavian/IMA origins!) -> Assess graft patency + measure distance of crossing RIMA/LIMA/aorta to posterior sternum.',
    clinicalPearl:
      'Post-CABG CCTA protocol rule: ALWAYS scan from the thoracic inlet (clavicles) to the diaphragm to include the subclavian artery origins of LIMA/RIMA (excluding subclavian stenosis too!).',
    examinationTrap:
      'Running a standard carina-to-diaphragm cardiac scan in a post-CABG patient and cutting off the proximal LIMA/subclavian origin.',
    guidelineReferenceIds: ['scct-2021-ccta-performance', 'scct-2014-coronary-reporting'],
  }),

  buildCtExpansionQuestion({
    num: 11,
    ctCurriculumCategory: 'Coronary anatomy, 18-segment model and anomalies',
    subcategory: 'Myocardial Bridging on CCTA',
    difficulty: 'Foundation',
    questionType: 'Anatomical classification on CCTA',
    diagnosticTitle: 'Characterising Superficial vs Deep Intramyocardial LAD Bridging on Coronary CT Angiography',
    clinicalVignette:
      'On diastolic CCTA of a 49-year-old man with atypical chest pain, a 22 mm segment of the mid-LAD dips completely beneath an overlying bridge of ventricular myocardium measuring 3.2 mm in depth, with mild non-calcified plaque (25% stenosis) located 10 mm proximal to the bridge entrance and completely normal smooth walls inside the tunnelled segment. How is this bridge classified on CCTA?',
    options: [
      'Deep (>2 mm) complete myocardial bridge of the mid-LAD, typically accompanied by atherosclerosis strictly proximal to the bridge entrance while sparing the tunnelled segment itself',
      'Superficial (<1 mm) incomplete bridge that never compresses in systole',
      'Anomalous coronary artery originating from the right sinus',
      'Coronary artery dissection with intramural haematoma',
      'CAD-RADS 4B requiring immediate coronary artery bypass grafting',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CCTA is far more sensitive than invasive angiography for detecting myocardial bridging (seen in ~15–25% of CCTAs, mostly mid-LAD) and directly quantifies bridge length and myocardial encasement depth: superficial (<2 mm) vs DEEP (≥2 mm, more likely to cause dynamic systolic compression and diastolic lag). Because of altered endothelial shear stress immediately upstream of the bridge entrance, atherosclerosis classically forms just PROXIMAL to the bridge while the tunnelled intramyocardial segment remains protected from plaque.',
    incorrectOptionExplanations: {
      '0': 'Correct — encasement depth 3.2 mm (≥2 mm) = deep complete myocardial bridge with classic proximal plaque and spared tunnelled segment.',
      '1': 'Depth of 3.2 mm exceeds the 2 mm threshold for a deep myocardial bridge.',
      '2': 'Myocardial bridging is an intramyocardial course of a normally originating LAD, not an anomalous sinus origin.',
      '3': 'Smooth intact lumen surrounded by ventricular muscle without intimal flap or wall haematoma is bridging, not SCAD.',
      '4': 'A 25% proximal plaque is CAD-RADS 2, and isolated bridging without refractory ischaemia is managed conservatively/medically (beta-blockers), never immediate CABG.',
    },
    clinicalReasoningPathway:
      'Mid-LAD surrounded by myocardium on CCTA -> Measure depth (<2 mm superficial vs ≥2 mm deep) and length -> Inspect proximal entrance for atherosclerotic plaque -> Report without over-escalating CAD-RADS if incidental.',
    clinicalPearl:
      'Myocardial bridge CCTA hallmarks: Mid-LAD, deep = ≥2 mm muscle thickness, plaque forms PROXIMAL to the bridge while the tunnelled segment stays clean!',
    examinationTrap:
      'Assuming a 2.5 mm deep myocardial bridge on diastolic CCTA automatically explains severe angina without functional confirmation (most CCTA bridges are incidental).',
    guidelineReferenceIds: ['scct-2014-coronary-reporting', 'scct-acc-aha-2022-cadrads2'],
  }),

  buildCtExpansionQuestion({
    num: 12,
    ctCurriculumCategory: 'Coronary anatomy, 18-segment model and anomalies',
    subcategory: 'Coronary Artery Fistula & Drainage Sites',
    difficulty: 'Advanced',
    questionType: 'Congenital vascular anomaly on CCTA',
    diagnosticTitle: 'CCTA Evaluation of Coronary Artery Fistula Anatomy and Most Common Drainage Chambers',
    clinicalVignette:
      'A 54-year-old woman with a continuous precordial murmur undergoes ECG-gated CCTA. The right coronary artery is markedly dilated (9 mm) and tortuous along its course, terminating via a single large aneurysmal fistula directly into a low-pressure right-sided structure. Where do congenital coronary artery fistulae MOST commonly originate and drain?',
    options: [
      'Originate most commonly from the RCA (followed by LAD) and drain >90% of the time into low-pressure right-sided heart chambers or great vessels (right ventricle, right atrium, pulmonary artery, or coronary sinus), creating a left-to-right shunt',
      'Originate exclusively from the LCx and drain >90% of the time into the left ventricle',
      'Drain exclusively into the descending thoracic aorta causing a right-to-left shunt',
      'Cannot be visualised on ECG-gated CCTA and require nuclear SPECT for drainage localisation',
      'Always require emergency closure regardless of size, symptoms, or Qp/Qs ratio',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Congenital coronary artery fistulae arise most frequently from the RCA (~50–55%), followed by the LAD (~35%), and >90% drain into low-pressure right-sided structures (RV > RA > pulmonary artery > coronary sinus), generating a left-to-right shunt and potential coronary steal if large. ECG-gated CCTA is superior to invasive angiography for defining complex 3D tortuosity, exact drainage orifice(s), aneurysm formation, and relationship to normal distal branches prior to transcatheter coil/plug embolisation or surgical ligation (reserved for symptomatic, large/aneurysmal, or haemodynamically significant shunts).',
    incorrectOptionExplanations: {
      '0': 'Correct — RCA > LAD origin, draining >90% into low-pressure right-sided chambers/PA/CS (left-to-right shunt).',
      '1': 'Drainage into the high-pressure LV accounts for <5% of coronary fistulae.',
      '2': 'Coronary-to-aortic drainage does not occur; right-sided drainage produces a left-to-right (not right-to-left) shunt.',
      '3': 'CCTA is the gold standard for 3D anatomical mapping of coronary fistulae (far superior to SPECT and often clearer than 2D angiography).',
      '4': 'Small, asymptomatic incidental coronary-to-PA microfistulae are very common on modern CCTA and require NO intervention.',
    },
    clinicalReasoningPathway:
      'Dilated tortuous feeding coronary + continuous murmur -> CCTA traces exact 3D origin, aneurysms, and drainage chamber (usually RV/RA/PA) -> Intervene only if large, symptomatic, ischaemic, or significant L-to-R shunt.',
    clinicalPearl:
      'Tiny incidental coronary-to-pulmonary artery microfistulae on CCTA are benign; large dilated fistulae with steal, chamber overload, or symptoms warrant percutaneous/surgical closure.',
    examinationTrap:
      'Recommending invasive closure for tiny asymptomatic coronary-to-PA microfistulae incidentally detected on high-resolution CCTA.',
    guidelineReferenceIds: ['scct-2014-coronary-reporting', 'esc-2020-achd'],
  }),

  buildCtExpansionQuestion({
    num: 13,
    ctCurriculumCategory: 'Coronary artery calcium (Agatston) scoring',
    subcategory: 'Standard Agatston Acquisition Parameters & Calculation',
    difficulty: 'Foundation',
    questionType: 'Quantitative CAC scoring fundamentals',
    diagnosticTitle: 'Mandatory Technical Parameters and Density Weighting Factors of the Agatston Calcium Score',
    clinicalVignette:
      'A technologist prepares a non-contrast coronary artery calcium (CAC) scan to compute a validated Agatston score for primary prevention risk stratification. Which exact acquisition parameters and density weighting formula define the standard Agatston method?',
    options: [
      'Non-contrast prospective ECG-triggered scan at 120 kVp, 3.0 mm slice thickness, counting contiguous coronary lesions ≥1 mm² with attenuation ≥130 HU, multiplied by a density factor (1 for 130–199 HU, 2 for 200–299 HU, 3 for 300–399 HU, 4 for ≥400 HU)',
      'Contrast-enhanced CCTA at 80 kVp, 0.5 mm slice thickness, counting lesions ≥50 HU multiplied by plaque length',
      'Non-contrast scan at 100 kVp, 5.0 mm slice thickness, using a single flat threshold of ≥300 HU without density weighting',
      'Non-contrast scan at 140 kVp summing total Hounsfield units inside the ascending aorta and mitral annulus',
      'Prospective scan counting both coronary and aortic valve calcification together in the Agatston coronary score',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The Agatston score is strictly standardised to: non-contrast, prospective ECG-triggered (mid-diastole), 120 kVp, 2.5–3.0 mm (standard 3.0 mm) slice thickness, filtered back projection / calibrated reconstruction. Any contiguous coronary plaque ≥1 mm² with peak attenuation ≥130 HU is multiplied by a peak-density factor: 1 (130–199 HU), 2 (200–299 HU), 3 (300–399 HU), or 4 (≥400 HU), and summed across all slices. Non-coronary calcification (aortic valve, mitral annulus, pericardium, thoracic aorta) MUST be excluded from the coronary Agatston score (though reported separately!).',
    incorrectOptionExplanations: {
      '0': 'Correct — 120 kVp, 3.0 mm slices, ≥130 HU threshold (≥1 mm²), density weights 1/2/3/4 across 130–199 / 200–299 / 300–399 / ≥400 HU.',
      '1': 'Agatston scoring is strictly NON-CONTRAST at 120 kVp and 3.0 mm slices.',
      '2': 'Changing kVp to 100 kVp or slice thickness to 5.0 mm breaks Agatston calibration; density weighting (1–4) is core to the formula.',
      '3': 'Aortic and mitral annular calcium are strictly EXCLUDED from the coronary Agatston score.',
      '4': 'Aortic valve calcium is scored separately (e.g., severe AS thresholds ≥2,000 AU men / ≥1,200 AU women), never mixed into the coronary Agatston score.',
    },
    clinicalReasoningPathway:
      'Standard Agatston rules: Non-contrast | 120 kVp | 3.0 mm | ≥130 HU & ≥1 mm² | Weight 1 (130–199), 2 (200–299), 3 (300–399), 4 (≥400) | Coronary arteries ONLY.',
    clinicalPearl:
      'Remember the Agatston 1-2-3-4 ladder: 130–199 (×1), 200–299 (×2), 300–399 (×3), ≥400 (×4) — strictly at 120 kVp and 3.0 mm!',
    examinationTrap:
      'Accidentally clicking aortic root or mitral annular calcification into the LCx/RCA coronary Agatston sum.',
    guidelineReferenceIds: ['scct-2021-plaque-cac-consensus', 'scct-2018-radiation-optimization'],
  }),

  buildCtExpansionQuestion({
    num: 14,
    ctCurriculumCategory: 'Coronary artery calcium (Agatston) scoring',
    subcategory: 'Primary Prevention Statin & Aspirin Thresholds',
    difficulty: 'Foundation',
    questionType: 'Clinical risk reclassification (ACC/AHA & SCCT)',
    diagnosticTitle: 'Power of CAC = 0 ("Power of Zero") vs CAC ≥100 and ≥300 in Asymptomatic Primary Prevention',
    clinicalVignette:
      'A 56-year-old asymptomatic non-diabetic non-smoking man with borderline-to-intermediate 10-year ASCVD risk (9.5%, LDL-C 3.5 mmol/L) is uncertain about starting lifelong statin therapy. A dedicated coronary calcium scan returns an Agatston score of 0. According to SCCT 2021 CAC Consensus and ACC/AHA prevention guidelines, how should CAC = 0 guide management here—and in which asymptomatic patients should CAC = 0 NOT be used to withhold statins?',
    options: [
      'CAC = 0 ("Power of Zero") safely reclassifies him to low 10-year event risk (<5%), supporting deferring statin therapy with repeat CAC reassessment in ~3–5 years — EXCEPT in patients with diabetes mellitus, active smoking, severe hypercholesterolaemia (LDL-C ≥4.9 mmol/L / ≥190 mg/dL), or strong premature family history of ASCVD, where statin therapy should NOT be withheld despite CAC = 0',
      'CAC = 0 permanently guarantees zero lifetime cardiovascular risk and eliminates all lifestyle modification',
      'CAC = 0 mandates immediate initiation of high-intensity statin plus aspirin 100 mg daily',
      'CAC = 0 safely allows withholding statins in active heavy smokers and patients with type 2 diabetes mellitus',
      'CAC = 0 excludes obstructive non-calcified CAD in patients presenting to the ED with acute unstable angina',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In asymptomatic borderline/intermediate-risk adults (5–20% 10-year ASCVD risk), CAC = 0 confers a remarkably low 10-year event rate (~1–3%, "Power of Zero"), justifying statin deferral and re-scanning in 3–5 years. Conversely, CAC ≥100 (or ≥75th MESA percentile) strongly favours statin initiation (and CAC ≥100–300 supports preventive aspirin consideration in low-bleeding-risk patients; CAC ≥300 or ≥1,000 carries secondary-prevention-equivalent event rates demanding intensive LDL lowering). Critically, CAC = 0 MUST NOT be used to downgrade/withhold statins in: (1) diabetes mellitus, (2) active cigarette smoking, (3) LDL-C ≥190 mg/dL (FH), or (4) strong premature family history—NOR to rule out acute/symptomatic CAD where purely non-calcified plaque can cause ACS!',
    incorrectOptionExplanations: {
      '0': 'Correct — CAC = 0 safely defers statins in borderline/intermediate primary prevention with 3–5 yr re-check, EXCEPT diabetes, active smoking, LDL ≥190, or strong premature family history.',
      '1': 'CAC = 0 has a finite warranty period (~3–5 years) and never replaces healthy lifestyle measures.',
      '2': 'Aspirin and statins are NOT indicated for CAC = 0 in low/intermediate primary prevention.',
      '3': 'Active smoking and diabetes confer substantial non-calcified plaque/thrombotic risk even when CAC = 0; statins must NOT be withheld based on CAC = 0.',
      '4': 'CAC = 0 CANNOT exclude obstructive non-calcified plaque in SYMPTOMATIC patients or ACS (requires contrast CCTA!).',
    },
    clinicalReasoningPathway:
      'Asymptomatic borderline/intermediate ASCVD risk -> CAC = 0 -> Defer statin & re-check 3–5 yr (UNLESS diabetes, smoking, FH/LDL ≥190, or strong family history) | CAC ≥100 or ≥75th %ile -> Start statin!',
    clinicalPearl:
      'CAC = 0 "4 Exceptions" where you do NOT withhold statin: Diabetes, Active smoking, LDL ≥190 mg/dL (4.9 mmol/L), Strong premature family history — AND never use CAC = 0 alone to rule out acute chest pain!',
    examinationTrap:
      'Using a non-contrast CAC = 0 to discharge a symptomatic patient with suspected unstable angina (missing vulnerable non-calcified soft plaque!).',
    guidelineReferenceIds: ['scct-2021-plaque-cac-consensus', 'esc-2024-ccs'],
  }),

  buildCtExpansionQuestion({
    num: 15,
    ctCurriculumCategory: 'Coronary artery calcium (Agatston) scoring',
    subcategory: 'Statin Paradox & Calcium Density vs Volume',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Plaque biology & serial CAC interpretation',
    diagnosticTitle: 'Why Statin Therapy Increases Coronary Calcium Density and Agatston Score ("Statin Calcification Paradox")',
    clinicalVignette:
      'A 61-year-old asymptomatic man with baseline Agatston CAC 140 starts rosuvastatin 20 mg daily (lowering LDL-C from 4.4 to 1.6 mmol/L). Against guideline advice, he obtains a repeat self-referred CAC scan 2 years later, which shows his Agatston score increased to 195 due to higher plaque attenuation density (>400 HU) without any new coronary segments involved. He fears his statin is failing and wants to stop it. What is the correct physiological explanation?',
    options: [
      'Statins stabilise vulnerable lipid-rich plaques by delipidating necrotic cores and promoting dense sheet-like macrocalcification — which mathematically INCREASES the Agatston density weighting factor (and Agatston score) while actually LOWERING cardiovascular event risk; routine serial CAC scanning on statin therapy is NOT recommended',
      'An increase in Agatston score on rosuvastatin proves statin resistance and mandates stopping rosuvastatin immediately',
      'Higher coronary calcium density for a given plaque volume is associated with HIGHER plaque rupture risk in the MESA study',
      'Statins normally dissolve coronary calcification to an Agatston score of zero within 2 years',
      'He requires urgent invasive coronary angiography and prophylactic stenting solely because CAC rose from 140 to 195',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In MESA and serial CCTA/IVUS trials (PARADIGM), high-intensity statin therapy reduces non-calcified low-attenuation lipid plaque volume while accelerating dense macrocalcification—mechanically stabilising the fibrous cap against rupture! Because the Agatston formula multiplies plaque area by a density weight (1–4), denser benign healed calcification actually RAISES the Agatston score ("statin calcification paradox"). Indeed, MESA showed that at any given calcium volume, HIGHER calcium density is INVERSELY associated with cardiovascular events! Consequently, SCCT 2021 guidelines explicitly recommend AGAINST routine serial CAC scanning once statin therapy is initiated.',
    incorrectOptionExplanations: {
      '0': 'Correct — statin-induced plaque stabilisation increases plaque density (raising Agatston weight) while reducing true event risk; do NOT repeat CAC scans to monitor statin efficacy.',
      '1': 'Stopping statin therapy because CAC increased on therapy is a major clinical error that exposes the patient to recurrent vulnerable plaque formation.',
      '2': 'MESA proved the exact opposite: holding calcium volume constant, HIGHER calcium density predicts LOWER cardiovascular event risk (dense sheet calcium = stable healed plaque).',
      '3': 'Statins never dissolve mature coronary calcium back to zero; they stabilise lipid plaque into dense calcified plaque.',
      '4': 'Asymptomatic CAC progression on statin therapy is NOT an indication for invasive angiography or stenting.',
    },
    clinicalReasoningPathway:
      'On statin -> Repeat CAC rises (140 -> 195) via denser HU -> Statins convert vulnerable soft lipid plaque into dense stable calcified plaque -> Continue statin & avoid serial CAC monitoring!',
    clinicalPearl:
      'MESA Calcium Density Paradox: Higher calcium VOLUME = higher risk; higher calcium DENSITY (at equal volume) = LOWER risk! Statins raise density/Agatston while stabilising plaque -> Never repeat CAC to track statin response.',
    examinationTrap:
      'Telling a patient their statin "failed" because their repeat Agatston score climbed on high-intensity rosuvastatin.',
    guidelineReferenceIds: ['scct-2021-plaque-cac-consensus'],
  }),
];
