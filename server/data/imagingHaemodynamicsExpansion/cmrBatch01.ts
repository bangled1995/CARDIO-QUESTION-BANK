/**
 * Phase 7D — Cardiac MRI (CMR) Expansion Batch 01 (Items 1–15 of 45)
 * Exact Blueprint Gaps:
 * - CMR physics, sequences and imaging planes: +6 (items 1–6)
 * - Ventricular volumes and function:          +6 (items 7–12)
 * - Ischaemic heart disease and viability:     +3 of 7 (items 13–15)
 */

import type { CmrPilotQuestionRecord } from '../../../src/types/cmr.ts';
import { buildCmrExpansionQuestion } from './helpers.ts';

export const CMR_EXPANSION_BATCH_01: CmrPilotQuestionRecord[] = [
  buildCmrExpansionQuestion({
    num: 1,
    cmrCurriculumCategory: 'CMR physics, sequences and imaging planes',
    subcategory: 'Phase-Sensitive Inversion Recovery (PSIR) vs Magnitude LGE',
    difficulty: 'Foundation',
    questionType: 'Pulse sequence physics',
    diagnosticTitle: 'Advantage of Phase-Sensitive Inversion Recovery (PSIR) Over Magnitude Inversion Recovery LGE',
    clinicalVignette:
      'During a late gadolinium enhancement (LGE) acquisition 12 minutes after gadobutrol administration, the inversion time (TI) is inadvertently set 50 ms too short (below the optimal null point of normal myocardium). Compared with standard magnitude-reconstructed inversion recovery (Mag-IR), why does Phase-Sensitive Inversion Recovery (PSIR) prevent misinterpretation of normal myocardium as scar?',
    options: [
      'PSIR preserves the polarity (sign) of longitudinal magnetisation using a reference phase scan, maintaining consistent dark normal myocardium and bright scar across a wide range of suboptimal TI settings',
      'PSIR eliminates the need for intravenous gadolinium contrast entirely',
      'PSIR selectively suppresses epicardial fat while brightening flowing ventricular blood',
      'PSIR automatically measures myocardial T2* iron relaxation time simultaneously',
      'PSIR converts a dark-blood T2-STIR scan into a bright-blood cine loop',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In magnitude inversion recovery (Mag-IR), negative longitudinal magnetisation below the null point is rectified (flipped to positive), causing normal myocardium to appear bright with a dark "etching" artefact boundary around it if TI is set too short. PSIR acquires an interleaved proton-density reference image to preserve magnetisation polarity, keeping normal myocardium darker than scar even if TI drifts as gadolinium washes out—strongly recommended by SCMR 2020 standardised protocols.',
    incorrectOptionExplanations: {
      '0': 'Correct — PSIR preserves magnetisation sign/polarity so normal myocardium stays dark relative to LGE scar even when TI is slightly off.',
      '1': 'PSIR-LGE strictly requires gadolinium-based contrast administration.',
      '2': 'Fat and blood suppression are properties of T2w-STIR triple-IR, not PSIR-LGE.',
      '3': 'T2* iron quantification requires multi-echo gradient echo sequences, not PSIR.',
      '4': 'PSIR-LGE is a static diastolic tissue characterisation sequence, not a dynamic cine.',
    },
    clinicalReasoningPathway:
      'TI too short -> Mag-IR flips negative signal positive (false hyperenhancement + dark border) -> PSIR retains polarity sign -> robust contrast across TI drift.',
    clinicalPearl:
      'Always inspect the PSIR image alongside the magnitude image when evaluating LGE, especially in cardiac amyloidosis where myocardial and blood-pool nulling kinetics are abnormal.',
    examinationTrap:
      'Forgetting that in severe cardiac amyloidosis, if TI is selected carelessly, PSIR can paradoxically invert blood vs myocardium appearance—always inspect the TI scout (Look-Locker) order of nulling!',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols'],
  }),

  buildCmrExpansionQuestion({
    num: 2,
    cmrCurriculumCategory: 'CMR physics, sequences and imaging planes',
    subcategory: 'bSSFP Banding Artefacts & 3.0 T Field Strength',
    difficulty: 'Advanced',
    questionType: 'Artefact recognition and mitigation',
    diagnosticTitle: 'Off-Resonance Dark-Band Artefacts on bSSFP Cine at 3.0 Tesla',
    clinicalVignette:
      'A patient undergoes a 3.0 Tesla CMR scan. On the four-chamber and short-axis bSSFP cine images, prominent dark curved stripes ("banding artefacts") cross the inferior wall and lung-heart interface, degrading endocardial border visibility. Which technical adjustment most effectively reduces bSSFP off-resonance banding artefacts?',
    options: [
      'Perform localised cardiac shimming, apply a resonance frequency scout/offset shift, shorten the repetition time (TR), or switch to a spoiled gradient-echo (FLASH/SPGR) cine sequence',
      'Prolong the repetition time (TR) and echo time (TE) as much as possible',
      'Administer a double dose of gadolinium contrast before repeating bSSFP',
      'Disable ECG gating and acquire free-running non-gated spin echo',
      'Increase the slice thickness from 8 mm to 20 mm without shimming',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'bSSFP dark-band artefacts arise from B0 magnetic field inhomogeneity (off-resonance phase accumulation proportional to B0 × TR), and are therefore much more pronounced at 3.0 T and near air-tissue interfaces (lung/diaphragm) or metallic implants. Mitigations include localised volume shimming over the heart, frequency scout tuning to shift bands outside the myocardium, minimising TR, or switching to spoiled gradient-echo (FLASH/SPGR) cine (which is immune to banding, though with lower blood-myocardium contrast).',
    incorrectOptionExplanations: {
      '0': 'Correct — localised shimming, frequency offset tuning, minimising TR, or switching to spoiled GRE (FLASH) directly mitigates bSSFP banding.',
      '1': 'Lengthening TR narrows the spacing between dark bands and dramatically WORSENS banding artefacts.',
      '2': 'Gadolinium does not eliminate magnetic susceptibility/B0 off-resonance banding.',
      '3': 'Disabling ECG gating destroys cardiac cine temporal resolution.',
      '4': 'Thickening slices worsens partial-volume blurring without correcting off-resonance phase shifts.',
    },
    clinicalReasoningPathway:
      'Dark bands on bSSFP (especially 3 T / metal / lung-heart border) -> B0 inhomogeneity x TR -> Fix via shimming, frequency scout, shortest TR, or spoiled GRE cine.',
    clinicalPearl:
      'At 3.0 T or in patients with sternal wires/CIEDs, spoiled gradient-echo (FLASH) cine or wideband LGE sequences salvage diagnostic image quality.',
    examinationTrap:
      'Attempting to fix bSSFP banding by lengthening TR instead of shortening TR.',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols', 'hrs-2017-cied-mri-consensus'],
  }),

  buildCmrExpansionQuestion({
    num: 3,
    cmrCurriculumCategory: 'CMR physics, sequences and imaging planes',
    subcategory: 'ECG Gating & Arrhythmia Management',
    difficulty: 'Advanced',
    questionType: 'Acquisition optimisation in arrhythmias',
    diagnosticTitle: 'Retrospective vs Prospective Gating and Real-Time Cine in Atrial Fibrillation',
    clinicalVignette:
      'A 70-year-old woman with persistent atrial fibrillation (irregular ventricular rate 78–115 bpm) is referred for CMR evaluation of LVEF and ventricular volumes. Standard segmented breath-hold retrospective bSSFP cine images show severe ghosting and blurred endocardial borders due to beat-to-beat R-R variability. What is the best SCMR-recommended acquisition modification?',
    options: [
      'Switch to free-breathing or breath-hold real-time (single-shot) cine imaging (or arrhythmia rejection / prospective gating for mild ectopy) to eliminate segmented k-space mismatch across irregular R-R intervals',
      'Increase the number of cardiac cycles averaged per slice to 30 beats during a single breath-hold',
      'Use standard retrospective segmented cine without arrhythmia rejection because R-R variation does not affect k-space',
      'Abort the CMR scan permanently because atrial fibrillation is an absolute contraindication to MRI',
      'Acquire only static black-blood T1 spin-echo slices and estimate LVEF visually',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Segmented cine imaging combines k-space lines from 8–12 heartbeats; irregular R-R intervals in atrial fibrillation or frequent PVCs mix systolic and diastolic frames across segments, causing severe motion blurring. SCMR 2020 protocols recommend real-time (single-shot, non-segmented) cine imaging (which captures every cardiac frame in real time within a single beat) for uncontrolled AF/frequent ectopy, or arrhythmia rejection / prospective triggering for occasional isolated PVCs.',
    incorrectOptionExplanations: {
      '0': 'Correct — real-time cine avoids multi-beat k-space segmentation artefacts during irregular AF rhythms.',
      '1': 'Averaging more irregular beats worsens blurring and makes breath-holds impossible.',
      '2': 'Retrospective segmented cine assumes uniform R-R intervals and degrades badly in AF.',
      '3': 'Atrial fibrillation is NOT a contraindication to CMR; appropriate sequence selection yields accurate volumes and tissue characterisation.',
      '4': 'Static black-blood images cannot quantify systolic function or ventricular ejection fraction.',
    },
    clinicalReasoningPathway:
      'Irregular R-R (AF/frequent PVCs) + segmented cine -> k-space phase mismatch -> Switch to real-time cine (or single-shot LGE for scar imaging).',
    clinicalPearl:
      'In AF, pair real-time cine for volumes with single-shot PSIR-LGE (motion-corrected averaged if available) for scar imaging.',
    examinationTrap:
      'Using standard retrospective segmented gating in irregular AF, which also truncates or distorts end-diastolic volume if prospective gating misses late diastole.',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols'],
  }),

  buildCmrExpansionQuestion({
    num: 4,
    cmrCurriculumCategory: 'CMR physics, sequences and imaging planes',
    subcategory: 'CIED & Wideband CMR Safety',
    difficulty: 'Specialist / Board Examination',
    questionType: 'MRI safety and device programming (HRS 2017)',
    diagnosticTitle: 'Safe CMR Protocol in Patients with MR-Conditional and Non-Conditional CIEDs (HRS 2017)',
    clinicalVignette:
      'A 64-year-old pacemaker-dependent man with a 2-year-old dual-chamber ICD (intact transvenous leads, no abandoned epicardial leads) requires CMR for recurrent monomorphic VT ablation planning. Based on the HRS 2017 Consensus Statement on MRI in Patients with CIEDs, which pre-scan programming and imaging strategy is mandatory?',
    options: [
      'Confirm intact leads (no epicardial/abandoned leads), programme asynchronous pacing (DOO/VOO) because he is pacemaker-dependent, disable ICD tachyarrhythmia therapies during the scan, monitor continuously with ECG/pulse oximetry and ACLS backup, use wideband LGE to reduce generator hyperintensity artefacts, and restore original programming post-scan',
      'Leave ICD shock therapies active during the scan so ventricular arrhythmias are treated inside the magnet bore',
      'Programme demand sensing mode (DDD/VVI) in a pacemaker-dependent patient to avoid competitive pacing',
      'Decline CMR automatically because all ICDs are absolute contraindications to 1.5 T MRI',
      'Use standard narrow-bandwidth LGE at 3.0 T because wideband sequences increase generator artefact',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under the HRS 2017 Consensus Statement, 1.5 T MRI can be safely performed for both MR-conditional (Class I) and properly screened MR-non-conditional CIEDs without fractured/epicardial/abandoned leads (Class IIa) using a strict institutional protocol: pre-/post-scan device interrogation, disabling tachyarrhythmia detection/therapies (preventing inappropriate shocks from electromagnetic interference), programming asynchronous pacing (DOO/VOO) in pacemaker-dependent patients (preventing oversensing-induced asystole; ODO/OVO/DDI if non-dependent), continuous monitoring, and applying wideband LGE (increased inversion-pulse bandwidth ~3.8 kHz) to eliminate false-bright hyperintensity artefacts on the anterior LV wall caused by the left pectoral generator.',
    incorrectOptionExplanations: {
      '0': 'Correct — encapsulates the complete HRS 2017 safety protocol (asynchronous pacing for dependent patient, tachy therapies OFF, monitoring, wideband LGE, post-scan reprogramming).',
      '1': 'Active ICD tachy therapies can misinterpret RF/gradient noise as VF and deliver inappropriate shocks (or fail to charge properly in the magnetic field).',
      '2': 'Demand mode in a pacemaker-dependent patient risks electromagnetic oversensing and catastrophic pacing inhibition/asystole.',
      '3': 'Both MR-conditional and screened non-conditional transvenous ICDs are routinely scanned safely at 1.5 T under HRS protocols.',
      '4': 'Wideband LGE specifically ELIMINATES off-resonance generator hyperintensity artefacts; 1.5 T (not 3.0 T) is standard for non-conditional CIEDs.',
    },
    clinicalReasoningPathway:
      'CIED + CMR -> Check leads (no abandoned/epicardial) -> Dependent = DOO/VOO; Non-dependent = ODO/OVO -> Tachy therapies OFF -> 1.5 T + Wideband LGE + Spoiled GRE cine -> Restore settings post-scan.',
    clinicalPearl:
      'Left pectoral ICD generators create a classic false-positive bright "hyperenhancement" artefact on the anterior LV wall on standard LGE—wideband LGE eliminates it completely!',
    examinationTrap:
      'Misreading standard LGE generator off-resonance artefact in the anterior wall as anterior myocardial scar.',
    guidelineReferenceIds: ['hrs-2017-cied-mri-consensus', 'scmr-2020-standardized-protocols'],
  }),

  buildCmrExpansionQuestion({
    num: 5,
    cmrCurriculumCategory: 'CMR physics, sequences and imaging planes',
    subcategory: 'Gadolinium Contrast Safety in CKD (ACR-NKF 2021)',
    difficulty: 'Foundation',
    questionType: 'Contrast safety and NSF risk',
    diagnosticTitle: 'Group II Macrocyclic Gadolinium Contrast Agents in Advanced CKD (ACR-NKF 2021)',
    clinicalVignette:
      'A 66-year-old man with stage 4 chronic kidney disease (eGFR 21 mL/min/1.73 m²) and suspected cardiac amyloidosis vs hypertrophic cardiomyopathy requires diagnostic CMR with LGE. According to the ACR–NKF 2021 Consensus Statement on Intravenous Gadolinium-Based Contrast Media in Kidney Disease, what is the risk of nephrogenic systemic fibrosis (NSF) with ACR Group II macrocyclic agents (e.g., gadobutrol, gadoterate meglumine, gadoteridol)?',
    options: [
      'The risk of NSF with standard-dose Group II agents is exceedingly low (virtually zero, <0.07%); Group II agents may be administered when clinically indicated without delaying urgent imaging or initiating prophylactic haemodialysis solely for GBCA clearance',
      'All gadolinium agents including macrocyclic Group II agents carry a 15% risk of NSF when eGFR <30 mL/min/1.73 m² and are absolutely contraindicated',
      'Group I linear agents (gadodiamide) are preferred over Group II macrocyclic agents in stage 4 CKD',
      'Every patient with eGFR <30 mL/min/1.73 m² must undergo 3 emergency haemodialysis sessions after gadoterate meglumine',
      'Gadolinium causes acute tubular necrosis at a higher rate than iodinated CT contrast',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The ACR–NKF 2021 consensus stratified GBCAs by NSF risk: Group I linear agents (e.g., gadodiamide, gadopentetate) are contraindicated in advanced CKD/AKI, whereas Group II agents (macrocyclic gadoterate, gadobutrol, gadoteridol, plus high-stability ionic linear gadobenate) carry an extremely low risk of NSF (<0.07%). Thus, when clinically necessary in stage 4–5 CKD or dialysis, standard-dose Group II GBCAs should NOT be withheld solely due to eGFR <30, and prophylactic initiation of dialysis in non-dialysis CKD patients solely to remove a Group II GBCA is NOT recommended (though in existing haemodialysis patients, scheduling dialysis soon after MRI is reasonable).',
    incorrectOptionExplanations: {
      '0': 'Correct — ACR-NKF 2021 confirms exceedingly low NSF risk with Group II macrocyclic agents and discourages withholding indicated CMR or starting unnecessary dialysis.',
      '1': 'High NSF risk applied to older Group I linear GBCAs, NOT modern Group II macrocyclic agents.',
      '2': 'Group I linear agents have the highest gadolinium dissociation and NSF risk and are strictly avoided.',
      '3': 'Initiating haemodialysis purely for GBCA clearance in a non-dialysis patient carries procedural risks exceeding the negligible NSF risk of Group II agents.',
      '4': 'Standard-dose GBCAs are NOT considered significantly nephrotoxic compared with iodinated CT contrast.',
    },
    clinicalReasoningPathway:
      'CKD eGFR <30 + CMR needed -> Verify clinical indication -> Use lowest diagnostic dose of ACR Group II macrocyclic agent -> Do NOT use Group I linear agents -> No prophylactic dialysis.',
    clinicalPearl:
      'Group I Linear = AVOID in CKD; Group II Macrocyclic (gadobutrol, gadoterate, gadoteridol) = safe when clinically indicated even in eGFR <30 (ACR-NKF 2021).',
    examinationTrap:
      'Denying a clinically essential LGE-CMR to a patient with suspected cardiac amyloidosis or sarcoidosis solely because eGFR is 22 mL/min/1.73 m².',
    guidelineReferenceIds: ['acr-nkf-2021-gbca-kidney', 'scmr-2020-standardized-protocols'],
  }),

  buildCmrExpansionQuestion({
    num: 6,
    cmrCurriculumCategory: 'CMR physics, sequences and imaging planes',
    subcategory: 'Phase-Contrast Velocity Encoding (VENC) & Aliasing',
    difficulty: 'Foundation',
    questionType: 'Flow quantification physics',
    diagnosticTitle: 'Phase-Contrast CMR Velocity Encoding (VENC) Selection and Aliasing Correction',
    clinicalVignette:
      'During through-plane 2D phase-contrast flow quantification across the sinotubular junction of a patient with moderate aortic stenosis (peak systolic velocity 3.2 m/s), the technologist sets VENC to 150 cm/s. On the resulting velocity-encoded phase image, the central aortic flow core abruptly flips from bright white to jet black during peak systole. What has occurred and how should it be corrected?',
    options: [
      'Velocity aliasing (phase wrap-around) because peak blood velocity (320 cm/s) exceeded VENC (150 cm/s) — repeat the acquisition with VENC set slightly above peak expected velocity (e.g., 350–400 cm/s)',
      'Normal laminar systolic flow reversal — accept the automatically calculated stroke volume as accurate',
      'Lower the VENC further to 80 cm/s to sharpen the central velocity profile',
      'Background phase offset error — double the slice thickness to 16 mm',
      'Severe bSSFP dark-band artefact — repeat after intravenous adenosine',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In phase-contrast CMR, velocities exceeding ±VENC wrap around to the opposite polarity ("aliasing"), appearing as sudden black-within-white (or white-within-black) pixels inside the vessel core and causing severe underestimation of forward stroke volume and peak velocity. Repeat acquisition with VENC set ~10–25% above peak expected velocity (here 350–400 cm/s); avoid setting VENC unnecessarily high (e.g., 600 cm/s for normal flow) because velocity-to-noise ratio degrades inversely with VENC.',
    incorrectOptionExplanations: {
      '0': 'Correct — peak velocity > VENC causes phase wrap aliasing; raise VENC just above peak velocity (350–400 cm/s) and repeat.',
      '1': 'Aliased reversed pixels subtract from net forward flow, causing massive calculation errors.',
      '2': 'Lowering VENC to 80 cm/s dramatically worsens aliasing.',
      '3': 'Background phase offset produces a subtle baseline drift across static chest wall tissue, not abrupt central systolic polarity flipping; thicker slices worsen partial volume.',
      '4': 'Phase-contrast flow uses spoiled gradient echo (not bSSFP) and aliasing is unrelated to vasodilator stress.',
    },
    clinicalReasoningPathway:
      'Central systolic colour flip on PC-CMR -> Peak velocity > VENC -> Aliasing -> Increase VENC to ~1.1–1.25× peak velocity (still avoiding excessive VENC to preserve VNR).',
    clinicalPearl:
      'Standard starting VENCs: Normal aorta/PA = 150–200 cm/s; Stenotic valve = 300–500 cm/s; Pulmonary veins / Fontan / venous flow = 50–80 cm/s.',
    examinationTrap:
      'Trusting an automated Qp/Qs or aortic regurgitant fraction calculation without visually checking the phase image for central aliasing or static background phase offset.',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols', 'scmr-2020-standardized-postprocessing'],
  }),

  buildCmrExpansionQuestion({
    num: 7,
    cmrCurriculumCategory: 'Ventricular volumes and function',
    subcategory: 'SCMR Post-Processing Contouring Standards',
    difficulty: 'Foundation',
    questionType: 'Standardised LV volumetry & mass',
    diagnosticTitle: 'Papillary Muscle Handling and Basal Slice Selection in SCMR Volumetric Post-Processing',
    clinicalVignette:
      'A fellow contours a contiguous short-axis bSSFP cine stack (8 mm slices, 2 mm gap) to calculate LVEF, LVEDV, and LV mass. At end-diastole on the most basal slice, 65% of the circumference is surrounded by LV myocardium and 35% opens toward the left ventricular outflow tract/mitral annulus. According to the SCMR 2020 Standardized Post-Processing Consensus, how should the basal slice and papillary muscles be handled?',
    options: [
      'Include the basal slice in LV volume because ≥50% of the blood pool is surrounded by LV myocardium (cross-checking against long-axis cine views), and apply a consistent local convention for papillary muscles (either consistently included in LV mass or consistently in blood pool, matching the chosen reference range)',
      'Exclude any basal slice that does not show 100% closed circular myocardium at both end-diastole and end-systole',
      'Always include papillary muscles in blood pool at end-diastole and in LV mass at end-systole',
      'Use single-plane 2-chamber Simpson’s method instead of the short-axis stack because it is more accurate',
      'Include epicardial pericardial fat inside the epicardial contour when computing LV mass',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'SCMR 2020 Standardized Post-Processing guidelines specify that the basal short-axis slice is included when ≥50% of the blood volume is surrounded by LV myocardium (verified against 2-, 3-, and 4-chamber long-axis reference lines, accounting for systolic annular descent!). For trabeculations and papillary muscles, SCMR permits either excluding them from blood volume (anatomical/threshold method — yields slightly smaller EDV/ESV and higher mass/EF) OR including them in the blood pool (smooth endocardial contour — faster, higher reproducibility), PROVIDED the same convention is used consistently at ED and ES AND matched to reference ranges derived with that exact method.',
    incorrectOptionExplanations: {
      '0': 'Correct — ≥50% myocardial circumference rule with long-axis cross-referencing + consistent papillary muscle convention matched to reference values.',
      '1': 'Excluding the basal slice whenever the LVOT opens markedly underestimates LVEDV and stroke volume; note that basal descent during systole means one fewer basal slice is often contoured at ES than at ED.',
      '2': 'Mixing papillary muscle conventions between ED and ES introduces huge systematic errors in stroke volume and LVEF.',
      '3': 'The contiguous short-axis stack (Simpson’s summation of discs) is the gold-standard geometric-assumption-free CMR method, far superior to biplane/single-plane approximations.',
      '4': 'Epicardial fat must be excluded from LV mass; chemical-shift India-ink boundary helps separate dark fat-water interface from myocardium.',
    },
    clinicalReasoningPathway:
      'Short-axis stack volumetry -> Cross-check mitral valve plane on long-axis views (remember systolic basal descent) -> Apply ≥50% rule -> Match papillary muscle method to normative reference table.',
    clinicalPearl:
      'Because the mitral annulus descends 1–1.5 cm toward the apex during systole, the most basal LV slice at end-diastole frequently becomes left atrium at end-systole!',
    examinationTrap:
      'Contouring the exact same number of basal slices at end-systole as end-diastole (inadvertently including left atrial volume in LVESV and falsely lowering LVEF).',
    guidelineReferenceIds: ['scmr-2020-standardized-postprocessing', 'scmr-2020-cmr-reference-ranges'],
  }),

  buildCmrExpansionQuestion({
    num: 8,
    cmrCurriculumCategory: 'Ventricular volumes and function',
    subcategory: 'Internal Quality Control Checks',
    difficulty: 'Advanced',
    questionType: 'Volumetric quality assurance',
    diagnosticTitle: 'Internal Consistency Check Between LV Stroke Volume, RV Stroke Volume, and Aortic Forward Flow',
    clinicalVignette:
      'A 48-year-old man with no valvular regurgitation and no intracardiac shunt undergoes CMR. Post-processing reports: LVEDV 162 mL, LVESV 64 mL (LVSV 98 mL), RVEDV 178 mL, RVESV 104 mL (RVSV 74 mL), aortic phase-contrast forward flow 96 mL, and main pulmonary artery forward flow 95 mL. What is the most likely explanation for the discrepancy?',
    options: [
      'A contouring error in the right ventricular short-axis stack (most commonly misplacing the tricuspid valve plane or excluding the RV outflow tract), because in the absence of shunts or regurgitation LVSV, RVSV, Ao flow, and MPA flow must match within ~5–10%',
      'A large haemodynamically significant left-to-right atrial septal defect (Qp/Qs 1.5)',
      'Severe silent tricuspid regurgitation masked by normal MPA flow',
      'Physiologic bronchial circulation normally lowers RVSV by 24 mL relative to LVSV',
      'Normal expected 25% beat-to-beat measurement scatter in CMR',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In a structurally normal heart without shunts or significant valve regurgitation, conservation of mass dictates LVSV ≈ RVSV ≈ Aortic forward flow ≈ Pulmonary artery forward flow (within ~5–10%). Here LVSV (98 mL), Ao flow (96 mL), and MPA flow (95 mL) agree tightly, proving the isolated low RVSV (74 mL) is an RV contouring error—classically incorrect basal tricuspid plane identification or omission of the RVOT.',
    incorrectOptionExplanations: {
      '0': 'Correct — tight agreement among LVSV (98), Ao (96), and MPA (95) immediately pinpoints an RV volumetric contouring error.',
      '1': 'A significant L-to-R ASD would make MPA flow and RVSV HIGHER than LVSV/Ao flow (Qp/Qs >1), whereas here MPA flow equals Ao flow (Qp/Qs = 0.99).',
      '2': 'Severe tricuspid regurgitation makes RV total SV HIGHER than MPA forward flow (RVSV = MPA forward + TR volume), not LOWER.',
      '3': 'Bronchial circulation accounts for only ~1–2% of cardiac output (~1–2 mL), not 24 mL.',
      '4': 'A 24 mL (25%) discrepancy exceeds SCMR quality-control tolerance and mandates re-contouring.',
    },
    clinicalReasoningPathway:
      'Compare 4 independent stroke volumes: LVSV (98) ≈ Ao (96) ≈ MPA (95) ≠ RVSV (74) -> Outlier is RVSV -> Re-check RV basal tricuspid valve plane and RVOT.',
    clinicalPearl:
      'The 4-way stroke volume cross-check (LVSV, RVSV, Ao PC, MPA PC) is the single best quality-control safeguard in every CMR report.',
    examinationTrap:
      'Reporting "mild RV systolic dysfunction" when RVSV is 25% lower than MPA forward flow due to an unrecognised basal tricuspid contouring mistake.',
    guidelineReferenceIds: ['scmr-2020-standardized-postprocessing'],
  }),

  buildCmrExpansionQuestion({
    num: 9,
    cmrCurriculumCategory: 'Ventricular volumes and function',
    subcategory: 'Athlete’s Heart vs Dilated Cardiomyopathy',
    difficulty: 'Advanced',
    questionType: 'Differential diagnosis of physiological remodelling',
    diagnosticTitle: 'Differentiating Endurance Athlete’s Heart from Early Dilated Cardiomyopathy on CMR',
    clinicalVignette:
      'A 28-year-old asymptomatic male elite marathon runner undergoes CMR after borderline LV dilatation on screening echocardiography. Findings: balanced biventricular dilatation (LVEDVi 124 mL/m², RVEDVi 128 mL/m²), resting LVEF 51%, RVEF 50%, normal native T1 (980 ms at 1.5 T), normal ECV (23%), and completely absent LGE except tiny hinge-point fibrosis at the inferior RV insertion. During supine bicycle exercise CMR, LVEF augments briskly from 51% to 68%. How should these findings be interpreted?',
    options: [
      'Physiological endurance athlete’s heart remodelling (balanced biventricular dilation, normal tissue T1/ECV, absent non-ischaemic mid-wall/subepicardial LGE, and preserved contractile reserve ≥+11% during exercise)',
      'Definitive dilated cardiomyopathy because LVEDVi >110 mL/m² and resting LVEF 51% are always pathological',
      'Arrhythmogenic right ventricular cardiomyopathy because RVEDVi is 128 mL/m²',
      'Acute viral myocarditis indicated by inferior RV insertion-point LGE',
      'Cardiac amyloidosis because ECV is 23%',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Elite endurance athletes frequently exhibit balanced biventricular dilatation above standard sedentary reference ranges with low-normal resting LVEF (48–54%) due to high stroke volume and vagal bradycardia. CMR confidently separates physiological athlete’s heart from early DCM using: (1) balanced LV/RV dilatation, (2) normal/low native T1 and ECV (myocyte hypertrophy rather than interstitial fibrosis), (3) absence of pathological non-ischaemic mid-wall/subepicardial LGE (isolated tiny RV insertion-point fibrosis is common and generally benign in endurance athletes), and (4) robust contractile reserve (LVEF increase >11% with exercise).',
    incorrectOptionExplanations: {
      '0': 'Correct — balanced biventricular remodelling + normal T1/ECV + no pathological LGE + brisk exercise LVEF augmentation (+17%) confirms athlete’s heart.',
      '1': 'Sedentary normative cut-offs misclassify ~20–30% of elite endurance athletes; athlete-specific context, tissue characterisation, and contractile reserve are decisive.',
      '2': 'ARVC exhibits disproportionate RV dilatation (RVEDV/LVEDV >1.2), regional RV wall motion abnormalities (akinesis/dyskinesis), and RV/LV LGE, NOT balanced biventricular athletic remodelling with normal reserve.',
      '3': 'Isolated faint RV hinge-point LGE is a common mechanical stress finding in marathon athletes and pulmonary hypertension, NOT acute myocarditis (which shows subepicardial lateral LGE and elevated T2).',
      '4': 'ECV 23% is completely normal/low (amyloidosis characteristically elevates ECV >40%).',
    },
    clinicalReasoningPathway:
      'Athlete borderline low-normal LVEF + dilated chambers -> Check symmetry (LV≈RV), native T1/ECV (normal/low), LGE (absent pathological scar), and exercise reserve (+17%) -> Physiological athlete’s heart.',
    clinicalPearl:
      'Endurance athletes show LOW-normal ECV (myocyte hypertrophy expands cellular volume relative to extracellular space), whereas DCM and infiltrative cardiomyopathies elevate ECV.',
    examinationTrap:
      'Over-diagnosing DCM or ARVC in an elite endurance athlete using sedentary volume tables without checking tissue mapping, LGE, and exercise contractile reserve.',
    guidelineReferenceIds: ['scmr-2020-cmr-reference-ranges', 'esc-2023-cardiomyopathies'],
  }),

  buildCmrExpansionQuestion({
    num: 10,
    cmrCurriculumCategory: 'Ventricular volumes and function',
    subcategory: 'RV Volumetry & ARVC Task Force Criteria',
    difficulty: 'Advanced',
    questionType: 'Right ventricular CMR diagnostic criteria',
    diagnosticTitle: 'CMR Major Criteria for Arrhythmogenic Right Ventricular Cardiomyopathy (Revised Task Force / Padua Criteria)',
    clinicalVignette:
      'A 34-year-old man with left-bundle-branch-block morphology VT undergoes CMR. Which CMR finding fulfills a MAJOR structural criterion for Arrhythmogenic Right Ventricular Cardiomyopathy (ARVC) under the Revised Task Force Criteria?',
    options: [
      'Regional RV akinesia, dyskinesia, or dyssynchronous RV contraction PLUS either RVEDVi ≥110 mL/m² (male; ≥100 mL/m² female) OR RVEF ≤40%',
      'Isolated RV dilatation (RVEDVi 118 mL/m²) with completely normal regional RV wall motion and RVEF 52%',
      'Isolated fatty infiltration of the RV free wall on T1-weighted black-blood imaging without wall motion abnormality',
      'Isolated inferior RV insertion-point LGE with normal RV volumes and function',
      'Mildly reduced RVEF of 47% with completely normal regional wall motion',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A cardinal CMR board rule for ARVC: isolated RV dilatation or isolated fat infiltration NEVER suffices for Task Force CMR diagnosis! A Major CMR criterion requires BOTH a regional RV wall motion abnormality (akinesia, dyskinesia, or dyssynchronous contraction) AND either severe dilatation (RVEDVi ≥110 mL/m² male / ≥100 mL/m² female) OR systolic dysfunction (RVEF ≤40%). Note that the 2020 Padua Criteria and ESC 2023 Cardiomyopathy Guidelines additionally incorporate RV/LV LGE (ring-like subepicardial LV fibrosis in ALVC/biventricular forms).',
    incorrectOptionExplanations: {
      '0': 'Correct — Regional RV wall motion abnormality (akinesia/dyskinesia/dyssynchrony) PLUS RVEDVi ≥110 (M) / ≥100 (F) OR RVEF ≤40% = Major Task Force criterion.',
      '1': 'Isolated RV dilatation without regional wall motion abnormality fails to meet either Major or Minor Task Force CMR criteria (common in athletes or ASD).',
      '2': 'Intramyocardial RV fat is unreliable/non-specific (poor reproducibility, frequent in normal older/obese hearts) and was deliberately EXCLUDED from the Revised Task Force Criteria.',
      '3': 'RV hinge-point LGE is non-specific and not a Task Force ARVC criterion.',
      '4': 'Minor criterion requires regional RV wall motion abnormality PLUS RVEDVi 100–109 (M) / 90–99 (F) OR RVEF 41–45%—never normal wall motion alone.',
    },
    clinicalReasoningPathway:
      'ARVC CMR check: Step 1 = Confirm true regional RV akinesia/dyskinesia (transaxial + SAX cines) -> Step 2 = Check RVEDVi (≥110 M / ≥100 F) or RVEF (≤40%) -> Step 3 = Check LV LGE for biventricular/ALVC (Padua/ESC 2023).',
    clinicalPearl:
      'No regional RV wall motion abnormality = No Task Force CMR criterion for ARVC! Also never diagnose ARVC from RV fat alone.',
    examinationTrap:
      'Citing "RV myocardial fat on T1 black-blood imaging" as a Major ARVC CMR criterion—it was removed specifically because of excessive false positives.',
    guidelineReferenceIds: ['esc-2023-cardiomyopathies', 'scmr-2020-standardized-protocols'],
  }),

  buildCmrExpansionQuestion({
    num: 11,
    cmrCurriculumCategory: 'Ventricular volumes and function',
    subcategory: 'CMR Feature-Tracking Strain & Left Atrial Function',
    difficulty: 'Advanced',
    questionType: 'Myocardial deformation imaging',
    diagnosticTitle: 'CMR Feature-Tracking Global Longitudinal Strain (FT-GLS) vs Tagging/SENC',
    clinicalVignette:
      'A 59-year-old woman receiving anthracycline chemotherapy undergoes surveillance CMR. Her LVEF is preserved at 56%, yet CMR feature-tracking global longitudinal strain (FT-GLS) worsens from −19.8% at baseline to −15.2% (23% relative decline), accompanied by a +45 ms rise in native T1 and +4 ms rise in native T2. What is the key clinical advantage and limitation of CMR feature-tracking strain?',
    options: [
      'FT-GLS extracts quantitative myocardial deformation directly from standard routine bSSFP cine images without extra scan time and detects subclinical cardiotoxicity earlier than LVEF, though absolute normal cut-offs vary across software vendors (requiring consistent vendor tracking for serial follow-up)',
      'FT-GLS requires 25 minutes of dedicated grid-tagging pulse sequences and cannot be applied to standard bSSFP cines',
      'FT-GLS is completely vendor-independent with identical numerical reference ranges across all software packages',
      'A 23% relative drop in GLS has zero clinical significance while LVEF remains >50%',
      'FT-GLS requires double-dose gadolinium contrast administration',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CMR feature tracking (FT-CMR) tracks endocardial and epicardial pixel patterns directly on standard routine bSSFP cine images—requiring zero additional acquisition time or contrast—and detects early subclinical systolic dysfunction (e.g., >15% relative drop in GLS in cardio-oncology or early cardiomyopathy) before LVEF falls. Its main limitation is inter-vendor software variability (and lower regional segmental reproducibility than dedicated myocardial tagging or DENSE/SENC), so serial comparisons must use the same post-processing platform.',
    incorrectOptionExplanations: {
      '0': 'Correct — FT-CMR runs directly off routine bSSFP cines with zero extra scan time, detects subclinical dysfunction early, and requires vendor consistency for serial studies.',
      '1': 'Myocardial tagging/DENSE require dedicated sequences; feature tracking works retrospectively on standard bSSFP cines.',
      '2': 'Inter-vendor differences in FT-CMR GLS and GCS are well documented; consistent software must be used longitudinally.',
      '3': 'A >15% relative reduction in GLS paired with rising native T1/T2 indicates subclinical cancer therapy-related cardiac dysfunction (CTRCD) warranting cardioprotective evaluation.',
      '4': 'Feature tracking uses non-contrast bSSFP cine loops.',
    },
    clinicalReasoningPathway:
      'Preserved LVEF (56%) + >15% relative GLS drop (−19.8% -> −15.2%) + rising T1/T2 -> Subclinical myocardial injury detected directly from routine bSSFP cines via FT-CMR.',
    clinicalPearl:
      'CMR Feature Tracking = zero extra scan time, works on routine bSSFP cines; best for global strain (GLS/GCS) using the same software for serial follow-up.',
    examinationTrap:
      'Comparing baseline GLS from Vendor A against follow-up GLS from Vendor B without accounting for inter-vendor offset.',
    guidelineReferenceIds: ['scmr-2020-standardized-postprocessing', 'scmr-2020-cmr-reference-ranges'],
  }),

  buildCmrExpansionQuestion({
    num: 12,
    cmrCurriculumCategory: 'Ventricular volumes and function',
    subcategory: 'Age, Sex & BSA Indexing in CMR Reference Ranges',
    difficulty: 'Foundation',
    questionType: 'Normative CMR reference interpretation',
    diagnosticTitle: 'Physiological Effects of Age, Sex, and BSA on Normal CMR Ventricular Volumes and Mass',
    clinicalVignette:
      'When interpreting quantitative CMR ventricular volumes and LV mass against SCMR 2020 reference ranges (e.g., Kawel-Boehm / UK Biobank), how do normal indexed LV end-diastolic volume (LVEDVi), LV mass index (LVMi), and LVEF change across healthy adults by sex and advancing age?',
    options: [
      'Men have larger indexed LV/RV volumes and higher LV mass index than women; with advancing healthy age, ventricular end-diastolic and end-systolic volumes gradually DECREASE while LVEF remains stable or slightly increases',
      'Women have significantly higher LV mass index and larger indexed ventricular volumes than men',
      'Healthy ageing causes progressive LV chamber dilatation (rising LVEDVi) and declining LVEF below 45%',
      'Body surface area indexing completely eliminates sex differences in LV mass and volumes',
      'RV end-diastolic volume is normally 30% smaller than LV end-diastolic volume',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Across SCMR 2020 reference datasets (Kawel-Boehm et al.), even after indexing to body surface area (m²), men retain significantly larger LVEDVi, RVEDVi, and LV mass index than women (while women have slightly higher LVEF). With healthy ageing, both LVEDVi and RVEDVi decline modestly (~3–5 mL/m² per decade), concentricity (mass-to-volume ratio) rises slightly, and LVEF stays preserved or slightly higher.',
    incorrectOptionExplanations: {
      '0': 'Correct — men have larger indexed volumes/mass than women even post-BSA indexing, and healthy ageing lowers EDV/ESV slightly while preserving LVEF.',
      '1': 'Men—not women—have higher BSA-indexed volumes and LV mass.',
      '2': 'Healthy ageing reduces cavity volumes modestly rather than causing eccentric dilatation or LVEF drop <45%.',
      '3': 'Sex-specific reference tables remain mandatory even after BSA indexing.',
      '4': 'Normal RVEDV is slightly LARGER (by ~5–10%) than LVEDV, with a correspondingly slightly lower normal RVEF than LVEF to yield equal stroke volumes.',
    },
    clinicalReasoningPathway:
      'Apply age- and sex-specific BSA-indexed SCMR reference tables matching the exact contouring convention (papillary muscles included vs excluded).',
    clinicalPearl:
      'Normal RV has slightly larger EDV (~5–10%) and slightly lower EF (~5% lower) than LV so that RVSV = LVSV.',
    examinationTrap:
      'Using a single unisex LV mass cut-off or mistaking an elderly patient’s normal small hyperdynamic LV for constrictive/restrictive pathology.',
    guidelineReferenceIds: ['scmr-2020-cmr-reference-ranges', 'scmr-2020-standardized-postprocessing'],
  }),

  buildCmrExpansionQuestion({
    num: 13,
    cmrCurriculumCategory: 'Ischaemic heart disease and viability',
    subcategory: 'Transmurality of LGE & Functional Recovery (Kim et al.)',
    difficulty: 'Foundation',
    questionType: 'Myocardial viability grading',
    diagnosticTitle: 'LGE Transmurality Thresholds Predicting Contractile Recovery After Revascularisation',
    clinicalVignette:
      'A 66-year-old man with chronic ischaemic LV dysfunction (LVEF 34%) and severe proximal LAD stenosis undergoes viability CMR. Across the akinetic anterior and anteroseptal wall (4 segments), late gadolinium enhancement involves 85% of the myocardial wall thickness with an end-diastolic wall thickness of 4.2 mm. What is the predicted likelihood of segmental functional recovery after revascularisation?',
    options: [
      'Very low (<10%, essentially non-viable scar) because LGE transmurality exceeds 75% (Kim et al. threshold >50% predicts poor recovery, >75% near-zero recovery)',
      'Very high (>80%) because subendocardial rim preservation of 15% guarantees full recovery',
      'Approximately 50% regardless of LGE transmurality',
      'High (>75%) because wall thickness <5.5 mm always reflects stunned viable myocardium',
      'Cannot be assessed on CMR without nuclear thallium-201 imaging',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the classic Kim et al. (NEJM) transmurality relationship: segments with 0% LGE have ~78% likelihood of functional recovery; 1–25% LGE ~60%; 26–50% LGE ~42% (often evaluated further with low-dose dobutamine CMR contractile reserve); 51–75% LGE ~10%; and >75% LGE <2% (virtually zero recovery). Combined with thinned diastolic wall thickness (<5.5 mm) plus >75% transmural LGE, the territory represents chronic non-viable transmural scar.',
    incorrectOptionExplanations: {
      '0': 'Correct — >75% transmural LGE indicates non-viable scar with negligible (<2–10%) probability of functional recovery.',
      '1': 'Preservation of only a 15% epicardial rim is insufficient to restore systolic wall thickening.',
      '2': 'Functional recovery falls steeply and inversely with LGE transmural extent.',
      '3': 'Thinned wall <5.5 mm WITH >75% transmural LGE signifies chronic scar (note: thinned wall <5.5 mm WITHOUT LGE can occasionally still be viable hibernating myocardium—Shah et al.!).',
      '4': 'LGE-CMR has superior spatial resolution to SPECT/thallium and is the clinical gold standard for subendocardial vs transmural scar quantification.',
    },
    clinicalReasoningPathway:
      'Evaluate LGE transmurality: ≤25% = high viability; 26–50% = intermediate (consider low-dose dobutamine reserve); >50% = poor recovery; >75% = non-viable.',
    clinicalPearl:
      'Remember Shah et al. (JAMA): Thinned myocardium (<5.5 mm) is NOT automatically non-viable if LGE is minimal (<50%)—always check LGE transmurality, not just wall thickness!',
    examinationTrap:
      'Declaring a thinned wall (<5.5 mm) non-viable by cine alone without checking LGE—or predicting recovery when LGE exceeds 75%.',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols', 'scmr-2020-standardized-postprocessing'],
  }),

  buildCmrExpansionQuestion({
    num: 14,
    cmrCurriculumCategory: 'Ischaemic heart disease and viability',
    subcategory: 'Microvascular Obstruction (MVO) & Intramyocardial Haemorrhage',
    difficulty: 'Advanced',
    questionType: 'Acute post-STEMI tissue characterisation',
    diagnosticTitle: 'Differentiating Microvascular Obstruction (MVO) and Intramyocardial Haemorrhage (IMH) on Post-STEMI CMR',
    clinicalVignette:
      'A 60-year-old man undergoes CMR 4 days after primary PCI for an anterior STEMI. Early and late gadolinium enhancement images reveal transmural bright enhancement across the anteroseptal wall enclosing a central dark, non-enhancing subendocardial core. On native T2* mapping, that same central dark core shows a markedly shortened T2* of 12 ms (normal >20 ms). What do these two findings represent and what is their prognostic significance?',
    options: [
      'Microvascular obstruction (MVO / "no-reflow" dark core within bright LGE) WITH concomitant intramyocardial haemorrhage (IMH, T2* <20 ms) — strongly predicting adverse LV remodelling, heart failure, and mortality beyond infarct size alone',
      'LV apical mural thrombus adhering to a normal non-infarcted endocardium',
      'Complete myocardial salvage with benign post-reperfusion hyperaemia',
      'Artefactual bSSFP banding inside the septum',
      'Benign chronic healed infarct >6 months old',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A dark, hypo-enhancing core strictly WITHIN the bright hyperenhancing infarct zone on early/late gadolinium enhancement represents microvascular obstruction (MVO / persistent no-reflow — gadolinium cannot penetrate occluded capillaries). When T2* mapping within that core falls <20 ms (paramagnetic deoxyhaemoglobin/haemosiderin breakdown products), concomitant intramyocardial haemorrhage (IMH) is confirmed. Both MVO and especially IMH are powerful independent predictors of adverse LV remodelling, heart failure, and MACE even after adjusting for infarct size and LVEF.',
    incorrectOptionExplanations: {
      '0': 'Correct — dark core inside bright LGE = MVO; T2* <20 ms inside infarct = IMH; both independently portend worse LV remodelling and clinical outcomes.',
      '1': 'LV thrombus sits INSIDE the ventricular blood cavity adjacent to akinetic endocardium (not embedded inside the myocardial wall thickness with T2* <20 ms), and stays dark across long-TI (600 ms) EGE.',
      '2': 'MVO and IMH represent severe reperfusion microvascular injury, the opposite of complete salvage.',
      '3': 'LGE uses inversion-recovery GRE (not bSSFP) and T2* shortening confirms true paramagnetic haemorrhage.',
      '4': 'MVO and acute IMH occur during the first days to weeks post-AMI; chronic infarcts (>6 mo) show thinned bright fibrotic scar without acute oedema/MVO.',
    },
    clinicalReasoningPathway:
      'Post-STEMI day 4 -> Bright transmural LGE + dark intramyocardial core = MVO -> T2* <20 ms inside core = IMH -> Worst adverse remodelling predictor.',
    clinicalPearl:
      'Dark on LGE INSIDE the wall = MVO (check T2* <20 ms for IMH); Dark on long-TI EGE (TI ~600 ms) IN THE CAVITY = LV Thrombus!',
    examinationTrap:
      'Mistaking intramyocardial MVO for intracavitary LV thrombus or vice versa.',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols', 'scmr-eacvi-2017-mapping-consensus'],
  }),

  buildCmrExpansionQuestion({
    num: 15,
    cmrCurriculumCategory: 'Ischaemic heart disease and viability',
    subcategory: 'Detection of Left Ventricular Thrombus',
    difficulty: 'Foundation',
    questionType: 'Optimal CMR sequence for intracardiac thrombus',
    diagnosticTitle: 'Long-TI Early Gadolinium Enhancement (TI ~600 ms) for Left Ventricular Apical Thrombus',
    clinicalVignette:
      'A 62-year-old man who presented late with an anterior STEMI has an akinetic LV apex on transthoracic echocardiography, which is inconclusive for apical thrombus. Which CMR acquisition has the highest diagnostic sensitivity and specificity for detecting laminated LV apical thrombus?',
    options: [
      'Early gadolinium enhancement (EGE) acquired 1–3 minutes post-contrast using a fixed long inversion time (TI ~450–600 ms), rendering avascular thrombus jet-black against intermediate-grey myocardium and bright blood pool',
      'Non-contrast native T2* mapping alone',
      'Standard non-contrast cine bSSFP alone without gadolinium',
      'Phase-contrast flow imaging through the aortic root',
      'Black-blood T1 spin-echo without contrast',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Contrast-enhanced CMR with long-TI (450–600 ms) early gadolinium enhancement (EGE) is the gold standard for detecting LV mural/apical thrombus (far outperforming non-contrast TTE and cine CMR). Because thrombus is completely avascular and takes up zero gadolinium, it maintains an extremely long T1 and appears jet-black ("charcoal black") at TI ~600 ms, sharply contrasting against grey viable myocardium, bright infarct scar, and bright contrast-filled ventricular blood.',
    incorrectOptionExplanations: {
      '0': 'Correct — long-TI (~600 ms) EGE is the most sensitive and specific CMR method for intracardiac thrombus.',
      '1': 'T2* mapping assesses myocardial iron or intramyocardial haemorrhage, not avascular cavitary thrombus.',
      '2': 'Non-contrast cine misses small laminated apical thrombi that blend with apical trabeculations.',
      '3': 'Aortic flow imaging does not visualise the LV apex.',
      '4': 'Static non-contrast black-blood imaging suffers from slow-flow cavity stasis artefact mimicking thrombus.',
    },
    clinicalReasoningPathway:
      'Suspected LV thrombus post-anterior MI -> Avascular mass has no GBCA uptake -> Long-TI (~600 ms) EGE nulls avascular thrombus jet-black -> Highest sensitivity/specificity.',
    clinicalPearl:
      'Long-TI (600 ms) EGE = "Thrombus hunter" (avascular thrombus stays jet-black, whereas vascularised cardiac tumours enhance!).',
    examinationTrap:
      'Relying on standard short-TI LGE (250–300 ms) where both normal myocardium and thrombus can appear dark, making small laminated apical thrombi easy to miss.',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols'],
  }),
];
