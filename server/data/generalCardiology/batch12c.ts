/**
 * Phase 7A General Cardiology Question Bank — Batch 12C (GC-0576 to GC-0588)
 * Categories: Echocardiography principles (1), Advanced cardiac imaging (2),
 * Interventional cardiology (3), Preventive cardiology and dyslipidaemia (3),
 * Hypertension (2), Pulmonary hypertension (1), Adult congenital heart disease (1).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_12C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0576',
    batchId: 'phase-7a-batch-12',
    title: 'Global longitudinal strain (GLS) apical sparing ("cherry-on-top") pattern and relative apical longitudinal strain',
    category: 'Echocardiography principles',
    subcategory: 'Speckle-tracking myocardial strain imaging',
    learningObjective: 'Interpret bull’s-eye global longitudinal strain maps, recognizing relative apical sparing [apical LS / (basal LS + mid LS) >1.0] as a highly sensitive and specific echocardiographic hallmark of cardiac amyloidosis compared with HCM or hypertensive heart disease.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 75,
    patientDemographics: '73-year-old man with unexplained concentric LV wall thickening (16 mm) and low-normal limb-lead QRS voltage.',
    medicalHistory: 'HFpEF with preserved LVEF 56%, bilateral carpal tunnel syndrome, orthostatic hypotension.',
    clinicalExamination: 'BP 106/68 mmHg, HR 76 bpm, elevated JVP.',
    clinicalVignette:
      'A 73-year-old man with concentric LV hypertrophy (wall thickness 16 mm) and preserved LVEF (56%) undergoes speckle-tracking echocardiography. His global longitudinal strain (GLS) is markedly reduced at -10.5%. Regional polar ("bull’s-eye") strain mapping shows severely impaired basal longitudinal strain (-4.2%) and mid-ventricular strain (-7.8%), while apical longitudinal strain is preserved (-19.5%), producing a bright red centre surrounded by pale pink/blue outer rings ("cherry-on-top") with a relative apical longitudinal strain ratio of 1.63 (>1.0). Which diagnosis does this strain pattern most strongly favour?',
    investigations: [
      { label: 'Speckle-Tracking GLS', value: 'GLS -10.5%; Basal -4.2%, Mid -7.8%, Apical -19.5%; Relative Apical LS ratio = 1.63 (>1.0)', abnormal: true },
    ],
    options: [
      'Cardiac amyloidosis (AL or ATTR), in which basal-to-mid amyloid fibril deposition severely impairs basal/mid longitudinal shortening while sparing the apex ("cherry-on-top" pattern, relative apical LS >1.0)',
      'Apical hypertrophic cardiomyopathy (Yamaguchi variant), which spares the basal septum',
      'Acute proximal LAD anterior STEMI causing apical dyskinesia',
      'Normal physiological endurance athlete’s heart remodelling',
      'Isolated mitral valve prolapse without cardiomyopathy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Although LVEF often remains preserved (>50%) until late in cardiac amyloidosis, longitudinal myocardial fibres in the basal and mid-ventricular subendocardium are infiltrated early by amyloid fibrils while the apex experiences lower amyloid burden and lower wall stress—producing the signature "cherry-on-top" bull’s-eye GLS map with a relative apical longitudinal strain ratio [mean apical LS / (mean basal LS + mean mid LS)] >1.0 (sensitivity ~93%, specificity ~82% for distinguishing amyloidosis from HCM and hypertensive LVH). Note that low-grade apical sparing can occasionally appear in severe AS or Fabry disease, so confirmatory monoclonal light-chain testing + Tc-99m PYP/DPD scintigraphy or biopsy is mandatory.',
    incorrectOptionExplanations: {
      '1': 'Apical HCM selectively impairs APICAL strain ("reverse" pattern with reduced apical strain and preserved basal strain).',
      '2': 'Proximal LAD infarction causes severely impaired APICAL/anterior strain, the exact opposite of apical sparing.',
      '3': 'Athletes exhibit normal global longitudinal strain (typically more negative than -18%) without severe basal impairment.',
      '4': 'Isolated MVP does not cause concentric 16 mm hypertrophy with -10.5% GLS and basal akinesia.',
    },
    pathophysiology:
      'Greater extracellular amyloid deposition and mechanical shear stress in the basal and mid-ventricular myocardium selectively abolish basal longitudinal shortening before apical mechanics decline.',
    clinicalReasoning:
      'Concentric LVH (16 mm) + preserved LVEF (56%) + depressed GLS (-10.5%) + Basal -4.2% / Apical -19.5% ("cherry-on-top", rel-apical LS 1.63 >1.0) -> Cardiac Amyloidosis -> proceed to sFLC/SPIE/UPIE + Tc-99m PYP/DPD.',
    clinicalManagementImplications:
      'Always evaluate GLS alongside voltage-to-mass mismatch, biatrial enlargement, and thickened interatrial septum/valves to trigger timely AL vs ATTR work-up.',
    examinationPearl:
      'GLS Bull’s-Eye Patterns: "Cherry-on-Top" (Apical Sparing, Relative Apical LS >1.0) = Cardiac Amyloidosis! Reduced APICAL strain = Apical HCM or LAD Infarct! Reduced BASAL INFEROLATERAL strain = Fabry disease or Viral Myocarditis!',
    commonExaminationTrap:
      'Confusing apical sparing (amyloidosis) with apical HCM (which causes apical strain LOSS).',
    guidelineIds: [
      { id: 'eacvi-ase-2015-strain-standardization', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'asnc-scmr-2019-amyloidosis-imaging', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0577',
    batchId: 'phase-7a-batch-12',
    title: 'Macrocyclic gadolinium-based contrast agents (Group II GBCA) in advanced CKD (2021 ACR/NKF Consensus)',
    category: 'Advanced cardiac imaging',
    subcategory: 'Cardiac MRI contrast safety and nephrogenic systemic fibrosis (NSF)',
    learningObjective: 'Apply the 2021 ACR/NKF consensus differentiating Group II macrocyclic gadolinium agents (extremely low NSF risk even in Stage 4–5 CKD / dialysis, no routine withholding when clinically indicated) from Group I linear agents (strictly contraindicated in severe CKD).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old man with stage 4 CKD (eGFR 22 mL/min/1.73 m²) requiring LGE cardiac MRI to evaluate unexplained VT and suspected cardiac sarcoidosis.',
    medicalHistory: 'Diabetic nephropathy (stable eGFR 22 mL/min/1.73 m², not on dialysis); normal coronary angiography.',
    clinicalExamination: 'BP 132/76 mmHg, HR 68 bpm, euvolaemic.',
    clinicalVignette:
      'A 64-year-old man with stable stage 4 chronic kidney disease (eGFR 22 mL/min/1.73 m², not on dialysis) presents with unexplained monomorphic VT and normal coronary arteries. Contrast-enhanced cardiac MRI with late gadolinium enhancement (LGE) is clinically essential to differentiate cardiac sarcoidosis from arrhythmogenic cardiomyopathy and guide immunosuppression/ICD therapy. Under the 2021 ACR and National Kidney Foundation (NKF) consensus statement, what is the correct contrast safety approach?',
    investigations: [
      { label: 'Renal Function', value: 'Stable Stage 4 CKD, eGFR 22 mL/min/1.73 m²; high-impact clinical indication for LGE-CMR', abnormal: true },
    ],
    options: [
      'Gadolinium contrast of ANY class is absolutely contraindicated whenever eGFR is below 30 mL/min/1.73 m²',
      'Administer a standard diagnostic dose of an ACR Group II macrocyclic gadolinium-based contrast agent (e.g., gadobutrol, gadoterate meglumine, or gadoteridol) — because the risk of nephrogenic systemic fibrosis (NSF) with Group II agents is vanishingly low (<0.07%) and clinically indicated contrast CMR should NOT be withheld in Stage 4–5 CKD, whereas Group I linear agents remain strictly contraindicated',
      'Use a Group I linear agent (gadodiamide) at double dose to improve scar signal-to-noise ratio',
      'Initiate urgent emergency haemodialysis immediately after macrocyclic gadolinium solely in a non-dialysis patient to prevent NSF',
      'Replace gadolinium with 200 mL of iodinated CT contrast injected during MRI scanning',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The 2021 ACR–NKF Joint Consensus Statement revolutionized gadolinium safety in CKD: virtually all historical cases of nephrogenic systemic fibrosis (NSF) were caused by unstable Group I LINEAR agents (gadodiamide, gadopentetate, gadoversetamide), which dissociate free Gd³⁺ in vivo and remain strictly contraindicated in severe CKD. By contrast, Group II MACROCYCLIC agents (gadobutrol, gadoterate meglumine, gadoteridol) and gadobenate dimeglumine bind gadolinium tightly in a cage-like chelate with a near-zero unconfounded NSF rate (<0.07%) even in Stage 4–5 CKD and dialysis! Therefore, clinically indicated Group II GBCA MRI should NOT be denied for eGFR <30 mL/min, nor should acute dialysis be initiated solely for Group II GBCA removal in non-dialysis patients.',
    incorrectOptionExplanations: {
      '0': 'Blanket denial of Group II macrocyclic GBCAs for eGFR <30 mL/min is outdated and causes greater clinical harm from missed cardiac diagnoses than the near-zero NSF risk.',
      '2': 'Group I linear agents (e.g., gadodiamide) carry the highest NSF risk and are strictly contraindicated in severe CKD.',
      '3': 'Initiating haemodialysis solely to clear a Group II GBCA in a non-dialysis CKD patient carries catheter/procedural risks exceeding the near-zero NSF risk and is NOT recommended by ACR/NKF 2021.',
      '4': 'Iodinated CT contrast is not a paramagnetic MRI contrast agent and increases post-contrast AKI risk.',
    },
    pathophysiology:
      'Macrocyclic chelates encapsulate the paramagnetic Gd³⁺ ion in a rigid high-stability ring, preventing transmetallation and tissue release of toxic free gadolinium ions even when renal clearance is prolonged.',
    clinicalReasoning:
      'Stage 4 CKD (eGFR 22) + high-impact clinical need for LGE-CMR -> 2021 ACR/NKF Consensus -> Group II macrocyclic GBCA (gadobutrol/gadoterate/gadoteridol) at lowest diagnostic dose is SAFE (NSF <0.07%); NEVER use Group I linear agents; do NOT initiate new dialysis just for GBCA clearance.',
    clinicalManagementImplications:
      'Use the lowest diagnostic dose of a Group II macrocyclic agent (0.1 mmol/kg), avoid repeated unindicated dosing, and leverage non-contrast native T1/T2 mapping when contrast is not strictly required.',
    examinationPearl:
      '2021 ACR/NKF Gadolinium CKD Rule: Group I Linear GBCAs = CONTRAINDICATED in eGFR <30 (cause NSF)! Group II Macrocyclic GBCAs (Gadobutrol, Gadoterate, Gadoteridol) = Vanishingly low NSF risk (<0.07%) -> Do NOT withhold clinically indicated CMR in Stage 4–5 CKD, and do NOT start dialysis solely to clear Group II GBCA!',
    commonExaminationTrap:
      'Refusing a clinically vital LGE-CMR in a Stage 4 CKD patient or recommending prophylactic dialysis after a macrocyclic GBCA.',
    guidelineIds: [
      { id: 'acr-nkf-2021-gbca-kidney', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0578',
    batchId: 'phase-7a-batch-12',
    title: 'Pre-TAVI cardiac CT angiography: systolic annular sizing, coronary ostial height (<10–12 mm), and iliofemoral access',
    category: 'Advanced cardiac imaging',
    subcategory: 'Pre-procedural structural CT for TAVI planning',
    learningObjective: 'Apply 2019 SCCT TAVI CT consensus principles: measure the aortic annulus in mid-systole (20–40% R-R interval, when area/perimeter is largest) to prevent undersizing/paravalvular leak, and recognize high-risk coronary obstruction criteria (coronary ostial height <10–12 mm, shallow sinuses of Valsalva <30 mm).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '81-year-old woman undergoing ECG-gated pre-TAVI CT angiography for severe calcific aortic stenosis.',
    medicalHistory: 'Tricuspid calcific severe AS; planned for transfemoral TAVI.',
    clinicalExamination: 'BP 134/72 mmHg, HR 72 bpm, harsh systolic ejection murmur.',
    clinicalVignette:
      'An 81-year-old woman with severe calcific tricuspid aortic stenosis undergoes ECG-gated pre-TAVI CT angiography. On multiplanar reconstruction at the basal hinge-point annular plane, annular area is 415 mm² in mid-systole (30% R-R interval) versus 372 mm² in end-diastole (75% R-R interval). Left main coronary ostial height above the annular plane measures 8.2 mm with narrow sinuses of Valsalva (26.5 mm) and a bulky 13 mm calcified left coronary cusp leaflet. Under the 2019 SCCT TAVI CT consensus, which two critical pre-procedural conclusions are correct?',
    investigations: [
      { label: 'Pre-TAVI ECG-Gated CT', value: 'Systolic annular area 415 mm² vs diastolic 372 mm²; LM ostial height 8.2 mm (<10 mm); SoV 26.5 mm (<30 mm); 13 mm calcified LCC', abnormal: true },
    ],
    options: [
      'Always size the transcatheter valve using the smaller end-diastolic annular area (372 mm²) to avoid coronary obstruction',
      'Non-ECG-gated chest CT is equally accurate for aortic annular sizing',
      'Size the transcatheter valve using the MID-SYSTOLIC (30% R-R) annular dimensions (415 mm², because the annulus expands maximally in systole—diastolic sizing causes undersizing and paravalvular leak/embolization), AND flag HIGH RISK OF LEFT MAIN CORONARY OBSTRUCTION (LM height <10–12 mm + narrow SoV <30 mm + long calcified leaflet > ostial height), warranting protective coronary wiring/chimney stenting, BASILICA leaflet laceration, or surgical AVR consideration',
      'Left main height of 8.2 mm is protective against coronary occlusion because native leaflets fold downwards into the LVOT during TAVI',
      'Right-sided iliofemoral minimal luminal diameter <4.0 mm is ideal for routine 18-Fr transfemoral delivery',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the 2019 SCCT Expert Consensus on CT Imaging Before TAVI: (1) The aortic annulus is elliptical and undergoes conformational expansion during systole (becoming larger and rounder at 20–40% R-R interval), so annular area/perimeter MUST be measured in SYSTOLE—using smaller diastolic measurements causes prosthesis undersizing, paravalvular regurgitation, and valve embolization! (2) Predictors of catastrophic acute CORONARY OBSTRUCTION (when the displaced native calcified leaflet seals the coronary ostium or sinotubular junction) are: low coronary ostial height (<10–12 mm), narrow sinuses of Valsalva (<30 mm), and native leaflet length exceeding coronary height—all three are present here, demanding Heart Team mitigation (SAVR, BASILICA intentional leaflet laceration, or upfront coronary guidewire/snorkel protection).',
    incorrectOptionExplanations: {
      '0': 'Diastolic annular sizing systematically underestimates true systolic annular size, causing paravalvular leak and valve migration.',
      '1': 'Retrospective/wide-window ECG-gated acquisition across systole is mandatory for accurate annular sizing without motion blur.',
      '3': 'During TAVI deployment, native calcified leaflets are pushed UPWARD and OUTWARD against the sinuses of Valsalva—directly occluding low coronary ostia!',
      '4': 'Standard 14–18 Fr transfemoral TAVI sheaths generally require minimal iliofemoral luminal diameters ≥5.5–6.0 mm (depending on device/calcification).',
    },
    pathophysiology:
      'During ventricular systole, aortic root pressurization rounds and enlarges the basal annular plane; transcatheter frame expansion displaces native calcified cusps outward toward the sinus wall, obstructing low coronary ostia when sinus clearance is shallow.',
    clinicalReasoning:
      'Pre-TAVI CT: Use SYSTOLIC annulus (415 mm², 20–40% R-R) for sizing + LM height 8.2 mm (<10 mm) & SoV 26.5 mm (<30 mm) & 13 mm LCC -> HIGH risk of acute LM coronary occlusion -> BASILICA / coronary protection / SAVR Heart Team review!',
    clinicalManagementImplications:
      'Also evaluate membranous septum length (short membranous septum predicts post-TAVI complete heart block/pacemaker need) and iliofemoral calcification/tortuosity.',
    examinationPearl:
      'Pre-TAVI CT Golden Rules (2019 SCCT): (1) Size Aortic Annulus in SYSTOLE (20–40% R-R = largest!); (2) High Risk of Coronary Occlusion = Coronary Height <10–12 mm + Narrow Sinuses of Valsalva <30 mm + Leaflet Length > Ostial Height -> Consider BASILICA / Coronary Protection / SAVR!',
    commonExaminationTrap:
      'Sizing a TAVI valve in diastole (75% R-R, which is used for coronary artery visualization, NOT TAVI annular sizing!).',
    guidelineIds: [
      { id: 'scct-2019-tavi-ct-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'eacvi-scct-2020-structural-ct', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0579',
    batchId: 'phase-7a-batch-12',
    title: 'Coronary bifurcation PCI: provisional 1-stent strategy, POT, and DK-Crush in complex true left main bifurcations (EBC 18th)',
    category: 'Interventional cardiology',
    subcategory: 'Coronary bifurcation stenting techniques',
    learningObjective: 'Apply 18th European Bifurcation Club (EBC 2024) principles: stepwise provisional single-stent strategy (sizing stent 1:1 to DISTAL main vessel + mandatory Proximal Optimization Technique [POT]) for most bifurcations, versus upfront 2-stent DK-Crush for complex true left main bifurcations with large heavily diseased side branches (≥10 mm lesion length).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '68-year-old man undergoing PCI of a non-left-main LAD / first diagonal (D1) bifurcation stenosis (Medina 1,1,1).',
    medicalHistory: 'Stable CCS class III angina; D1 reference diameter is 2.5 mm with a focal 4 mm ostial lesion (no long/calcified D1 disease) and wide bifurcation angle.',
    clinicalExamination: 'BP 126/74 mmHg, HR 64 bpm, stable angina.',
    clinicalVignette:
      'A 68-year-old man undergoes elective PCI of a proximal LAD / first diagonal (D1) bifurcation (Medina 1,1,1). The distal LAD reference diameter is 3.0 mm, proximal LAD reference diameter is 3.75 mm, and the D1 side branch is 2.5 mm with only a short 4 mm focal ostial stenosis. Under the 18th European Bifurcation Club (EBC 2024) consensus, what is the preferred stenting strategy and main-vessel stent sizing rule?',
    investigations: [
      { label: 'Bifurcation Anatomy', value: 'Proximal LAD 3.75 mm, Distal LAD 3.0 mm, D1 2.5 mm with short 4 mm focal ostial lesion (non-LM Medina 1,1,1)', abnormal: true },
    ],
    options: [
      'Upfront mandatory 2-stent culotte technique sizing the main-vessel stent 1:1 to the proximal 3.75 mm LAD',
      'Upfront 2-stent T-stenting without performing proximal optimization technique (POT)',
      'Stepwise provisional single-stent strategy (wire both branches, size main-vessel DES 1:1 to the DISTAL main vessel [3.0 mm] to avoid carina shift and distal edge dissection, then perform mandatory Proximal Optimization Technique [POT] with a short 3.75 mm balloon positioned immediately proximal to the carina), reserving a second side-branch stent strictly for bailout (e.g., impaired TIMI flow, major dissection, or severe symptomatic ischaemia)',
      'Balloon angioplasty of D1 alone leaving the proximal LAD unstented',
      'Routine simultaneous double-kissing crush (DK-Crush) is mandatory in every bifurcation regardless of side-branch length',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Per the 18th European Bifurcation Club (EBC 2024) consensus, the stepwise provisional single-stent strategy remains the default gold standard for the vast majority of coronary bifurcations (including non-LM bifurcations with short focal side-branch lesions <10 mm). Key technical steps: (1) Wire both main vessel and side branch, (2) Size the main-vessel DES 1:1 to the DISTAL main vessel reference (here 3.0 mm—sizing to the 3.75 mm proximal vessel risks distal dissection and severe carina shift occluding D1!), and (3) Immediately perform Proximal Optimization Technique (POT) with a short non-compliant balloon sized 1:1 to the proximal MV (3.75 mm) with its distal marker at the carina to appose proximal struts and open the side-branch ostium. Upfront 2-stent DK-Crush is reserved for COMPLEX true bifurcations (especially distal LM with large ≥2.75 mm heavily diseased/calcified side branch >10 mm length — DKCRUSH-V / DEFINITION criteria).',
    incorrectOptionExplanations: {
      '0': 'Sizing the MV stent 1:1 to the larger proximal reference (3.75 mm) causes distal 3.0 mm vessel edge dissection/perforation and severe carina shift.',
      '1': 'Omitting POT leaves proximal stent struts malapposed in the larger 3.75 mm proximal main vessel (risking stent thrombosis and wire abluminal recrossing).',
      '3': 'The main proximal LAD supplies the largest myocardial territory and must be treated.',
      '4': 'EBC MAIN and multiple trials showed routine upfront 2-stent strategies offer NO advantage (and more contrast/radiation/restenosis) over provisional stenting in simple/short side-branch lesions.',
    },
    pathophysiology:
      'By Murray’s/Finet’s fractal law, the proximal parent vessel is always wider than the distal daughter vessel; distal-sized stenting + POT restores natural tapered fractal geometry without shifting the carina across the side branch.',
    clinicalReasoning:
      'Non-LM LAD/D1 bifurcation with short 4 mm focal D1 lesion -> EBC 2024 default = Stepwise Provisional 1-Stent -> size DES 1:1 to DISTAL MV (3.0 mm) + mandatory POT (3.75 mm balloon at carina)!',
    clinicalManagementImplications:
      'If side-branch rewiring is needed after POT, recross through the DISTAL stent strut cell closest to the carina before kissing-balloon inflation and final re-POT.',
    examinationPearl:
      'EBC 2024 Bifurcation Golden Rules: (1) Default for most bifurcations = Stepwise Provisional 1-Stent! (2) Size DES 1:1 to DISTAL Main Vessel + Mandatory POT (1:1 Proximal MV balloon at carina)! (3) Upfront 2-Stent (DK-Crush) ONLY for complex true bifurcations (esp. LM with large diseased SB ≥10 mm — DEFINITION / DKCRUSH-V)!',
    commonExaminationTrap:
      'Sizing the main-vessel stent to the proximal vessel diameter instead of the distal main vessel diameter + POT.',
    guidelineIds: [
      { id: 'ebc-2024-bifurcation-18th', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0580',
    batchId: 'phase-7a-batch-12',
    title: 'Coronary no-reflow phenomenon during primary PCI: microvascular obstruction and intracoronary vasodilator management',
    category: 'Interventional cardiology',
    subcategory: 'Primary PCI complications — slow-flow / no-reflow',
    learningObjective: 'Recognize angiographic no-reflow (TIMI 0–1 flow without epicardial dissection, thrombus, or spasm) during primary PCI and treat with distal microcatheter delivery of intracoronary vasodilators (adenosine, verapamil/diltiazem, nitroprusside, or nicardipine) while recognizing that routine manual thrombus aspiration is Class III (TOTAL/TASTE).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '66-year-old man undergoing primary PCI for a late-presenting (8-hour) anterior STEMI.',
    medicalHistory: 'High thrombus burden in proximal LAD; stent deployed cleanly with no residual epicardial stenosis or edge dissection.',
    clinicalExamination: 'BP 108/68 mmHg, HR 96 bpm, persistent anterior ST elevation and chest pain immediately after stent post-dilatation.',
    clinicalVignette:
      'Immediately after deploying and post-dilating a proximal LAD stent in a 66-year-old man with an 8-hour anterior STEMI, angiography reveals TIMI 1 distal flow with sluggish contrast washout despite a widely patent, well-expanded stent and NO epicardial dissection, epicardial spasm, or visible proximal thrombus (coronary no-reflow phenomenon). His BP is 108/68 mmHg and HR is 96 bpm. Which targeted catheter-lab intervention is most effective for reversing microvascular no-reflow?',
    investigations: [
      { label: 'Coronary Angiography', value: 'Patent well-expanded proximal LAD DES, NO epicardial dissection/spasm, abrupt TIMI 1 distal flow (no-reflow)', abnormal: true },
    ],
    options: [
      'Perform further aggressive 24-atm balloon post-dilatation inside the stent',
      'Deliver intracoronary vasodilators—such as adenosine, sodium nitroprusside, verapamil/nicardipine, or epinephrine (if hypotensive)—distally into the microvascular bed via a microcatheter or dual-lumen catheter (ensuring adequate ACT and excluding epicardial dissection/air embolism), plus bailout GP IIb/IIIa inhibitor if heavy microvascular thrombus persists',
      'Inject intracoronary nitroglycerin alone via the guiding catheter as nitroglycerin potently dilates arterioles <100 µm',
      'Perform routine upfront manual thrombus aspiration in every STEMI patient to prevent no-reflow (Class I)',
      'Administer intravenous beta-blocker immediately to reduce distal coronary flow velocity',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Coronary no-reflow (TIMI 0–1 or impaired myocardial blush grade despite a widely patent epicardial vessel without dissection, perforation, air embolism, or epicardial spasm) is caused by distal microvascular obstruction (embolized atherothrombotic micro-debris, endothelial swelling, capillary plugging, and intense arteriolar vasoconstriction). Critically, NITROGLYCERIN acts primarily on epicardial conduit arteries (>200 µm) and has minimal effect on distal arteriolar resistance vessels (<100 µm)! Therefore, deliver true microvascular arteriolar vasodilators—adenosine, sodium nitroprusside, nicardipine/verapamil, or intracoronary epinephrine (if hypotensive/refractory)—DISTALLY through a microcatheter (so the drug actually reaches the microvascular bed rather than washing back into the aorta/LCx!), alongside checking ACT and considering bailout GP IIb/IIIa inhibition for heavy thrombus.',
    incorrectOptionExplanations: {
      '0': 'Repeated high-pressure balloon inflation liberates MORE distal atherothrombotic emboli and worsens no-reflow.',
      '2': 'Nitroglycerin dilates epicardial conduit arteries (reversing epicardial spasm), NOT distal resistance arterioles (<100 µm), so it is ineffective for true microvascular no-reflow.',
      '3': 'Routine manual thrombus aspiration in STEMI is strictly Class III, Level A in ESC/ACC guidelines (TOTAL trial showed ZERO mortality/MACE benefit and INCREASED stroke!).',
      '4': 'IV beta-blockers do not reverse acute microvascular no-reflow and risk worsening haemodynamics.',
    },
    pathophysiology:
      'Distal embolization of friable thrombus/plaque plus ischaemia-reperfusion endothelial oedema and neutrophil/platelet plugging obstruct microvessels (<100 µm) and provoke intense arteriolar vasospasm.',
    clinicalReasoning:
      'Patent proximal LAD stent + NO epicardial dissection/spasm + abrupt TIMI 1 flow -> Microvascular No-Reflow -> Distal microcatheter delivery of arteriolar vasodilators (adenosine / nitroprusside / nicardipine / verapamil) + check ACT + bailout GP IIb/IIIa if heavy thrombus!',
    clinicalManagementImplications:
      'First ALWAYS exclude mechanical epicardial mimics (proximal dissection, air embolism, intramural haematoma, acute stent thrombosis) before diagnosing pure microvascular no-reflow.',
    examinationPearl:
      'No-Reflow Cath-Lab Pearls: (1) Exclude epicardial dissection/thrombus/air first! (2) Nitroglycerin does NOT dilate resistance arterioles (<100 µm)! (3) Deliver Adenosine, Nitroprusside, Nicardipine, or Verapamil DISTALLY via microcatheter! (4) Routine manual thrombus aspiration in STEMI = CLASS III (TOTAL trial ↑stroke)!',
    commonExaminationTrap:
      'Relying solely on guiding-catheter nitroglycerin for microvascular no-reflow, or advocating routine manual thrombus aspiration (Class III).',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0581',
    batchId: 'phase-7a-batch-12',
    title: 'FFR versus non-hyperaemic pressure ratios (iFR / RFR / dPR) cut-offs and discordant hyperaemic physiology',
    category: 'Interventional cardiology',
    subcategory: 'Invasive coronary physiology (FFR and iFR)',
    learningObjective: 'Apply exact ischaemic thresholds for Fractional Flow Reserve (FFR ≤0.80) and instantaneous wave-free ratio / non-hyperaemic pressure ratios (iFR/RFR/dPR ≤0.89), and understand the clinical validity of deferring PCI when FFR >0.80 or iFR >0.89 (FAME, DEFER, DEFINE-FLAIR, iFR-SWEDEHEART).',
    difficulty: 'Foundation',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 70,
    patientDemographics: '63-year-old man undergoing diagnostic coronary angiography for atypical chest pain with an intermediate 60% mid-LAD stenosis.',
    medicalHistory: 'No prior functional stress test; visually borderline 60% mid-LAD lesion, normal LCx and RCA.',
    clinicalExamination: 'BP 126/74 mmHg, HR 64 bpm, stable.',
    clinicalVignette:
      'During diagnostic coronary angiography in a 63-year-old man with no prior functional ischaemia testing, a visually intermediate 60% mid-LAD stenosis is identified. Pressure-wire interrogation yields a resting instantaneous wave-free ratio (iFR) of 0.94 and a hyperaemic fractional flow reserve (FFR) during intravenous adenosine infusion of 0.86 (no signal drift on pullback). Based on FAME, DEFER, DEFINE-FLAIR, and the 2024 ESC CCS guidelines, what is the optimal decision for this lesion?',
    investigations: [
      { label: 'Coronary Physiology', value: '60% visual mid-LAD stenosis; iFR 0.94 (>0.89), hyperaemic FFR 0.86 (>0.80), zero pullback drift', abnormal: false },
    ],
    options: [
      'Implant a drug-eluting stent immediately because visual angiographic stenosis exceeds 50%',
      'Perform rotational atherectomy without stenting',
      'Defer PCI and manage with optimal medical therapy (Class I, Level A), because both iFR (>0.89) and hyperaemic FFR (>0.80) confirm the intermediate 60% lesion is NOT haemodynamically flow-limiting, and stenting functionally non-significant stenoses offers no benefit while exposing the patient to stent-related risk',
      'Repeat FFR using intravenous nitroglycerin instead of adenosine because nitroglycerin induces maximal microvascular hyperaemia',
      'Refer immediately for single-vessel LIMA-to-LAD CABG',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Visual angiography poorly predicts the functional significance of intermediate (40–90%) coronary stenoses: ~35–50% of visually "70%" lesions are NOT flow-limiting! In DEFER, FAME, FAME 2, DEFINE-FLAIR, and iFR-SWEDEHEART, deferring PCI in lesions with FFR >0.80 or iFR/NHPR >0.89 proved completely safe (annual cardiac death/MI <1%/year) and reduced unnecessary stenting and periprocedural MI. Both 2024 ESC CCS and 2021 ACC/AHA/SCAI guidelines give physiological guidance (FFR ≤0.80 or iFR ≤0.89) a Class I, Level A recommendation for intermediate lesions without prior documented territory-specific ischaemia.',
    incorrectOptionExplanations: {
      '0': 'Stenting an FFR-negative (>0.80) / iFR-negative (>0.89) lesion increases stent thrombosis/restenosis without reducing MI or death (DEFER, FAME).',
      '1': 'Atherectomy is completely unindicated in a non-flow-limiting stenosis.',
      '3': 'Nitroglycerin relieves epicardial spasm (given BEFORE wire measurement) but does NOT induce maximal microvascular hyperaemia—adenosine (IV or IC), papaverine, or regadenoson is required for hyperaemic FFR.',
      '4': 'CABG of an FFR-negative (>0.80) vessel results in competitive native flow and high early graft failure!',
    },
    pathophysiology:
      'Maximal microvascular hyperaemia linearizes the pressure–flow relationship so the ratio of distal coronary pressure (Pd) to aortic pressure (Pa) directly quantifies the fraction of maximal myocardial blood flow preserved across a stenosis.',
    clinicalReasoning:
      'Intermediate 60% mid-LAD + iFR 0.94 (>0.89) + FFR 0.86 (>0.80) -> Functionally non-significant -> DEFER PCI + treat with Optimal Medical Therapy (Class I, Level A)!',
    clinicalManagementImplications:
      'Always equalize aortic and wire pressures at the coronary ostium, give intracoronary nitroglycerin before measuring, and verify zero pressure drift on wire pullback.',
    examinationPearl:
      'Invasive Coronary Physiology Cut-offs (Class I, Level A): FFR ≤0.80 = Ischaemic (PCI); iFR / RFR / dPR ≤0.89 = Ischaemic (PCI)! Deferring FFR >0.80 or iFR >0.89 is safe (<1%/yr MI/death) and avoids unnecessary stents!',
    commonExaminationTrap:
      'Stenting a visually "60–70%" stenosis despite FFR 0.86 / iFR 0.94, or confusing the iFR threshold (≤0.89) with the FFR threshold (≤0.80).',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0582',
    batchId: 'phase-7a-batch-12',
    title: 'Extreme-risk LDL-C target (<1.0 mmol/L / <40 mg/dL) in recurrent ASCVD events within 2 years (ESC/EAS)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Stepwise LDL-C targets and extreme cardiovascular risk',
    learningObjective: 'Apply ESC/EAS dyslipidaemia LDL-C goals across risk strata (Very High Risk: <1.4 mmol/L [<55 mg/dL] AND ≥50% reduction; Extreme Risk with ≥2 vascular events within 2 years on maximally tolerated statin: consider <1.0 mmol/L [<40 mg/dL]) and escalate promptly with ezetimibe + PCSK9i/inclisiran.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '59-year-old man presenting with his second acute myocardial infarction within 14 months despite adherent atorvastatin 80 mg plus ezetimibe 10 mg.',
    medicalHistory: 'First NSTEMI 14 months ago (stented LAD); now presents with a new culprit LCx NSTEMI; adherent to DAPT, atorvastatin 80 mg, and ezetimibe 10 mg.',
    clinicalExamination: 'BP 122/72 mmHg, HR 66 bpm, clinically stable post-PCI.',
    clinicalVignette:
      'A 59-year-old man suffers a second acute myocardial infarction (new culprit LCx plaque rupture) just 14 months after his first NSTEMI despite documented adherence to atorvastatin 80 mg daily plus ezetimibe 10 mg daily. His current fasting LDL-C is 1.7 mmol/L (66 mg/dL). Under the ESC/EAS Dyslipidaemia guidelines, what intensified LDL-C goal should be considered and what is the most appropriate lipid-lowering addition?',
    investigations: [
      { label: 'Lipid Panel', value: 'LDL-C 1.7 mmol/L (66 mg/dL) on atorvastatin 80 mg + ezetimibe 10 mg; 2nd MI in 14 months', abnormal: true },
    ],
    options: [
      'No change needed because LDL-C is already below 1.8 mmol/L (70 mg/dL)',
      'Switch atorvastatin 80 mg to simvastatin 20 mg and stop ezetimibe',
      'Consider an extreme-risk LDL-C goal of <1.0 mmol/L (<40 mg/dL) — in addition to failing the standard very-high-risk <1.4 mmol/L target — and add a PCSK9 inhibitor (evolocumab or alirocumab, Class I for secondary prevention not at goal on statin + ezetimibe; or inclisiran) to achieve an additional ~50–60% LDL-C reduction',
      'Add fenofibrate 160 mg daily to drive LDL-C below 1.0 mmol/L',
      'Lower LDL-C no further because levels below 1.0 mmol/L cause severe cognitive dementia and haemorrhagic stroke',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under ESC/EAS Dyslipidaemia guidelines: (1) All Very High Risk ASCVD patients require BOTH LDL-C <1.4 mmol/L (<55 mg/dL) AND ≥50% reduction from baseline (Class I, Level A); (2) Patients experiencing a SECOND vascular event within 2 years (not necessarily of the same type as the first!) despite maximally tolerated statin-based therapy may be considered for an even lower EXTREME-RISK target of LDL-C <1.0 mmol/L (<40 mg/dL) (Class IIb)! Because his LDL-C is 1.7 mmol/L on atorvastatin 80 mg + ezetimibe 10 mg, adding a PCSK9 monoclonal antibody (evolocumab — FOURIER; alirocumab — ODYSSEY OUTCOMES; Class I, Level A) lowers LDL-C by an additional ~55–60% to ~0.7 mmol/L safely, with zero neurocognitive harm demonstrated in EBBINGHAUS.',
    incorrectOptionExplanations: {
      '0': '<1.8 mmol/L was the outdated 2016 ESC goal; current ESC/EAS requires <1.4 mmol/L (and <1.0 mmol/L considered for recurrent events within 2 years).',
      '1': 'Downgrading to moderate-intensity simvastatin raises LDL-C and recurrent MI risk.',
      '3': 'Fibrates minimally affect LDL-C (~5–10%) and do not reduce MACE on top of statins.',
      '4': 'FOURIER/EBBINGHAUS and ODYSSEY OUTCOMES proved achieved LDL-C <0.5–1.0 mmol/L is safe with zero increase in cognitive decline or haemorrhagic stroke and continuous linear CV benefit.',
    },
    pathophysiology:
      'PCSK9 monoclonal antibodies bind circulating PCSK9, preventing lysosomal degradation of hepatic LDL receptors, massively accelerating apoB-particle clearance and inducing coronary plaque fibrous-cap thickening and lipid-core regression (HUYGENS / PACMAN-AMI).',
    clinicalReasoning:
      '2nd MI in 14 months (<2 years) + LDL-C 1.7 mmol/L on atorvastatin 80 + ezetimibe 10 -> misses <1.4 mmol/L AND qualifies for Extreme-Risk <1.0 mmol/L (<40 mg/dL) -> Add PCSK9 inhibitor (evolocumab/alirocumab, Class I)!',
    clinicalManagementImplications:
      'Also check Lipoprotein(a), smoking cessation, diabetes/SGLT2i/GLP-1 RA status, and consider low-dose colchicine 0.5 mg OD once stabilized.',
    examinationPearl:
      'ESC/EAS LDL-C Targets: High Risk <1.8 mmol/L (<70 mg/dL); Very High Risk <1.4 mmol/L (<55 mg/dL) + ≥50% drop (Class I); EXTREME RISK (≥2 vascular events within 2 years on max statin) -> Consider <1.0 mmol/L (<40 mg/dL)! Very low LDL-C (<0.5–1.0) is SAFE (EBBINGHAUS: no cognitive harm)!',
    commonExaminationTrap:
      'Stopping LDL-C intensification at 1.7 mmol/L or fearing neurocognitive harm at LDL-C <1.0 mmol/L.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-eas-2019-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0583',
    batchId: 'phase-7a-batch-12',
    title: 'Semaglutide 2.4 mg in non-diabetic overweight/obese patients with established ASCVD (SELECT trial)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Obesity pharmacotherapy and GLP-1 receptor agonists for CV prevention',
    learningObjective: 'Apply the SELECT trial and 2024 ESC CCS guidelines recommending semaglutide 2.4 mg weekly in overweight/obese (BMI ≥27 kg/m²) patients with established cardiovascular disease WITHOUT diabetes to reduce 3-point MACE by 20%.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '57-year-old man with established CAD (prior CABG), BMI 32 kg/m², and NO diabetes mellitus (HbA1c 5.6%).',
    medicalHistory: 'Already on optimal statin/ezetimibe (LDL-C 1.2 mmol/L), aspirin, ramipril, and bisoprolol; struggled to lose weight with diet and exercise alone.',
    clinicalExamination: 'BP 124/74 mmHg, HR 64 bpm, BMI 32.4 kg/m², waist circumference 110 cm.',
    clinicalVignette:
      'A 57-year-old man with established coronary artery disease (prior CABG) and obesity (BMI 32.4 kg/m²) has a completely normal HbA1c of 5.6% (no diabetes mellitus). His LDL-C is 1.2 mmol/L and BP is 124/74 mmHg on optimal secondary prevention medications, yet his weight has remained unchanged despite structured lifestyle counselling. Based on the SELECT trial and the 2024 ESC Chronic Coronary Syndromes guidelines, which weight-management pharmacotherapy carries proven 3-point MACE reduction in NON-DIABETIC patients with established ASCVD?',
    investigations: [
      { label: 'Metabolic Profile', value: 'BMI 32.4 kg/m², HbA1c 5.6% (non-diabetic), LDL-C 1.2 mmol/L, established CAD', abnormal: true },
    ],
    options: [
      'GLP-1 receptor agonists have proven cardiovascular benefit ONLY in patients with type 2 diabetes mellitus',
      'Oral phentermine–topiramate as Class I cardiovascular risk-reduction therapy',
      'Subcutaneous semaglutide (titrated to 2.4 mg once weekly) — which in the SELECT trial reduced 3-point MACE (CV death, non-fatal MI, or non-fatal stroke) by 20% (HR 0.80) in overweight/obese (BMI ≥27 kg/m²) patients with established CVD WITHOUT diabetes (2024 ESC CCS Class IIa, Level B)',
      'Oral sibutramine 15 mg daily to reduce visceral adiposity',
      'High-dose metformin 2,000 mg daily as proven primary MACE-reducing drug in non-diabetic CAD',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In the landmark SELECT randomized trial (17,604 patients aged ≥45 years with established CVD [prior MI, stroke, or symptomatic PAD], BMI ≥27 kg/m², and NO history of diabetes), weekly subcutaneous semaglutide 2.4 mg reduced 3-point MACE by 20% (6.5% vs 8.0%, HR 0.80, p<0.001) alongside ~9.4% mean weight loss, lower CRP, and reduced composite HF endpoints! This led to a NEW Class IIa, Level B recommendation in the 2024 ESC Chronic Coronary Syndromes Guidelines specifically endorsing semaglutide in overweight/obese (BMI >27 kg/m²) CCS patients WITHOUT diabetes to reduce CV mortality, MI, or stroke.',
    incorrectOptionExplanations: {
      '0': 'SELECT definitively proved MACE reduction with semaglutide 2.4 mg in NON-DIABETIC patients with established ASCVD and BMI ≥27 kg/m².',
      '1': 'Phentermine–topiramate lacks CV outcomes trial proof and is avoided in established CAD due to sympathomimetic HR/BP elevation.',
      '3': 'Sibutramine was withdrawn worldwide after the SCOUT trial showed it INCREASED non-fatal MI and stroke.',
      '4': 'Metformin has no randomized trial demonstrating MACE reduction in non-diabetic established CAD.',
    },
    pathophysiology:
      'Beyond visceral adiposity reduction and BP/lipid improvements, GLP-1 receptor agonism exerts direct anti-inflammatory (↓hs-CRP), endothelial-protective, and plaque-stabilizing effects that emerge early before maximal weight loss.',
    clinicalReasoning:
      'Established CAD + BMI 32.4 (≥27) + NO diabetes (HbA1c 5.6%) -> SELECT trial (20% MACE RRR) -> Semaglutide 2.4 mg weekly (2024 ESC CCS Class IIa, Level B)!',
    clinicalManagementImplications:
      'Titrate gradually (0.25 -> 0.5 -> 1.0 -> 1.7 -> 2.4 mg over 16 weeks) to minimize GI nausea/vomiting, and avoid in personal/family history of medullary thyroid carcinoma or MEN2.',
    examinationPearl:
      'SELECT Trial & 2024 ESC CCS Update: Semaglutide 2.4 mg weekly reduces 3-point MACE by 20% (HR 0.80) in Overweight/Obese (BMI ≥27) Established ASCVD patients EVEN WITHOUT DIABETES (Class IIa, Level B)!',
    commonExaminationTrap:
      'Restricting GLP-1 receptor agonists solely to patients with type 2 diabetes when BMI ≥27 and established ASCVD are present.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-cvd-prevention', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0584',
    batchId: 'phase-7a-batch-12',
    title: 'Dutch Lipid Clinic Network (DLCN) diagnosis of familial hypercholesterolaemia and cascade family screening',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Familial hypercholesterolaemia (FH) identification and management',
    learningObjective: 'Recognize clinical criteria for definite heterozygous familial hypercholesterolaemia (DLCN score >8: LDL-C >4.9–8.5 mmol/L, tendon xanthomas, premature arcus cornealis <45 years, premature family CAD) and implement immediate high-intensity statin + ezetimibe +/- PCSK9i plus universal cascade family screening.',
    difficulty: 'Foundation',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '34-year-old man presenting for a routine health check with thickened Achilles tendons and white rings around both corneas.',
    medicalHistory: 'Father suffered a fatal MI at age 44; patient is a non-smoker with normal TSH, liver, and renal function.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm, bilateral firm Achilles tendon xanthomas and premature corneal arcus (age 34 <45 years).',
    clinicalVignette:
      'A 34-year-old non-smoking man whose father died of MI at age 44 presents with bilateral Achilles tendon xanthomas and premature corneal arcus. Secondary causes of hyperlipidaemia (hypothyroidism, nephrotic syndrome, cholestasis) are excluded. His fasting lipid profile reveals total cholesterol 10.4 mmol/L, LDL-C 8.7 mmol/L (336 mg/dL), HDL-C 1.2 mmol/L, and triglycerides 1.1 mmol/L. What is his diagnosis and mandatory family-level action under ESC/EAS guidelines?',
    investigations: [
      { label: 'Fasting Lipids', value: 'Total cholesterol 10.4 mmol/L, LDL-C 8.7 mmol/L (336 mg/dL), TG 1.1 mmol/L; normal TSH/renal/liver', abnormal: true },
      { label: 'DLCN Score', value: 'LDL-C ≥8.5 mmol/L (+8) + Tendon xanthomas (+6) + Premature family CAD (+1) = 15 (>8 Definite FH)', abnormal: true },
    ],
    options: [
      'Secondary dyslipidaemia from alcohol excess; advise diet alone for 12 months before considering statins',
      'Familial hypertriglyceridaemia; treat with fenofibrate monotherapy',
      'Sitosterolaemia; statin therapy is strictly contraindicated',
      'Definite heterozygous familial hypercholesterolaemia (DLCN score >8; typically autosomal dominant LDLR, APOB, or PCSK9 gain-of-function variant) — initiate immediate high-intensity statin + ezetimibe (targeting ≥50% LDL-C drop and <1.8 mmol/L, or <1.4 mmol/L if ASCVD/major risk factor present, adding PCSK9i if not at goal) AND initiate genetic/lipid cascade screening of ALL first-degree relatives (including children from age 5)',
      'Benign polygenic hypercholesterolaemia requiring no lipid-lowering therapy until age 50',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'An untreated LDL-C ≥8.5 mmol/L (+8 points on Dutch Lipid Clinic Network [DLCN]) plus Achilles tendon xanthomas (+6 points) and premature family CAD (<55 y in men / <60 y in women, +1 point) gives a DLCN score of 15 (>8 = DEFINITE familial hypercholesterolaemia — usually autosomal dominant LDLR, APOB, or PCSK9 gain-of-function mutations). Under ESC/EAS guidelines: (1) Do NOT calculate SCORE2 in FH (SCORE2 drastically underestimates lifetime cumulative LDL-C exposure!), (2) Start intensive lipid-lowering therapy IMMEDIATELY (high-intensity statin + ezetimibe, adding PCSK9i if needed to reach <1.8 mmol/L for FH without ASCVD/other major RF, or <1.4 mmol/L for FH WITH ASCVD or another major risk factor), and (3) Perform CASCADE SCREENING of all first-degree relatives (identifying affected children early, starting statin therapy around ages 8–10!).',
    incorrectOptionExplanations: {
      '0': 'Alcohol causes hypertriglyceridaemia, not isolated LDL-C 8.7 mmol/L with Achilles tendon xanthomas; diet alone never normalizes FH.',
      '1': 'Triglycerides are completely normal (1.1 mmol/L).',
      '2': 'Sitosterolaemia is a rare autosomal recessive ABCG5/ABCG8 defect with normal-to-mildly elevated cholesterol and haemolytic anaemia/macrothrombocytopenia; here LDL-C 8.7 + family premature MI is classic autosomal dominant FH.',
      '4': 'Waiting until age 50 in definite FH leads to premature MI/sudden death in the 40s.',
    },
    pathophysiology:
      'Autosomal dominant loss-of-function LDLR mutations (~85–90% of FH) impair hepatic clearance of circulating LDL particles from birth, causing massive cumulative arterial cholesterol burden and tendon macrophage xanthomas.',
    clinicalReasoning:
      'Age 34 + LDL-C 8.7 mmol/L + Achilles tendon xanthomas + corneal arcus <45 + father MI at 44 -> DLCN 15 (>8 Definite FH) -> DO NOT use SCORE2 -> High-intensity statin + ezetimibe (+/- PCSK9i) + CASCADE FAMILY SCREENING!',
    clinicalManagementImplications:
      'Measure Lp(a) as well (elevated Lp(a) compounds FH risk significantly) and consider genetic confirmation to streamline family cascade testing.',
    examinationPearl:
      'Heterozygous FH Essentials (ESC/EAS): DLCN >8 = Definite FH (Tendon xanthomas +6, Arcus <45 y +4, LDL-C ≥8.5 +8)! NEVER use SCORE2 in FH! Goals: <1.8 mmol/L (FH alone) or <1.4 mmol/L (FH + ASCVD/other major RF)! ALWAYS perform Cascade Family Screening (children tested from age 5, statins from age 8–10)!',
    commonExaminationTrap:
      'Calculating a low 10-year SCORE2 in a 34-year-old FH patient and deferring statin therapy.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-eas-2019-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0585',
    batchId: 'phase-7a-batch-12',
    title: 'Resistant hypertension fourth-line drug therapy: spironolactone (PATHWAY-2) and eGFR/K+ alternatives',
    category: 'Hypertension',
    subcategory: 'True resistant hypertension stepwise pharmacotherapy',
    learningObjective: 'Verify true resistant hypertension (confirm adherence + ABPM/HBPM to exclude white-coat/pseudo-resistance on optimal triple therapy of ACEi/ARB + CCB + thiazide-like diuretic) and prescribe low-dose spironolactone (25–50 mg daily) as Class I/IIa fourth-line therapy (PATHWAY-2), or eplerenone/amiloride/doxazosin/bisoprolol if hyperkalaemia or eGFR <30.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '62-year-old man with confirmed true resistant hypertension on maximum-dose triple therapy.',
    medicalHistory: 'Adherent to perindopril 8 mg, amlodipine 10 mg, and indapamide 2.5 mg (confirmed by pill count and pharmacy refill); 24-hour ABPM daytime mean is 152/90 mmHg; eGFR 64 mL/min/1.73 m², serum K+ 4.1 mmol/L; secondary causes excluded.',
    clinicalExamination: 'BP 156/92 mmHg, HR 68 bpm, normal physical exam.',
    clinicalVignette:
      'A 62-year-old man has confirmed true resistant hypertension (24-hour ABPM daytime mean 152/90 mmHg, verified medication adherence, secondary hypertension work-up negative) despite maximum tolerated doses of perindopril, amlodipine, and indapamide. His eGFR is 64 mL/min/1.73 m² and serum potassium is 4.1 mmol/L. Based on the PATHWAY-2 randomized trial and the 2024 ESC / 2025 AHA/ACC Hypertension guidelines, what is the single most effective evidence-based fourth-line antihypertensive drug?',
    investigations: [
      { label: 'Resistant HTN Profile', value: 'Daytime ABPM 152/90 mmHg on ACEi + CCB + thiazide-like diuretic; eGFR 64, K+ 4.1 mmol/L', abnormal: true },
    ],
    options: [
      'Low-dose spironolactone (25 mg once daily, titrating to 50 mg if tolerated with potassium/creatinine monitoring), which proved superior to both bisoprolol and doxazosin in PATHWAY-2',
      'Add an angiotensin receptor blocker (losartan) on top of perindopril (dual RAAS blockade)',
      'Oral minoxidil 20 mg daily as first-choice fourth-line agent',
      'Methyldopa 500 mg three times daily',
      'Hydralazine monotherapy without beta-blockade',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the landmark PATHWAY-2 crossover randomized trial, low-dose spironolactone (25–50 mg daily) was clearly the single most effective fourth-line drug for confirmed true resistant hypertension—achieving ~2× greater home systolic BP reduction than doxazosin (α-blocker) or bisoprolol (β-blocker), particularly in salt-retentive/low-renin resistant hypertension! Both the 2024 ESC Hypertension Guidelines (Class IIa, Level B) and 2025 AHA/ACC Hypertension Guidelines endorse spironolactone as preferred fourth-line therapy when eGFR ≥30 mL/min/1.73 m² and K+ ≤4.5 mmol/L (with eplerenone if gynaecomastia occurs, or beta-blocker/alpha-blocker/clonidine/chlorthalidone if hyperkalaemia/advanced CKD precludes MRA). Dual ACEi + ARB blockade is strictly Class III (ONTARGET: hyperkalaemia, AKI, hypotension without CV benefit)!',
    incorrectOptionExplanations: {
      '1': 'Combining an ACE inhibitor with an ARB is strictly Class III contraindicated (ONTARGET: increased AKI, hyperkalaemia, and syncope with zero CV benefit).',
      '2': 'Minoxidil causes severe fluid retention, reflex tachycardia, pericardial effusion, and hirsutism; it is a last-resort agent.',
      '3': 'Methyldopa is reserved for pregnancy hypertension, not routine resistant hypertension.',
      '4': 'Hydralazine triggers reflex tachycardia and lupus-like syndrome and is not preferred over spironolactone.',
    },
    pathophysiology:
      'Resistant hypertension is predominantly driven by occult sodium retention and inappropriate aldosterone/mineralocorticoid-receptor activation despite RAAS inhibition ("aldosterone escape"), explaining spironolactone’s unmatched fourth-line efficacy.',
    clinicalReasoning:
      'Confirmed true resistant HTN (ABPM 152/90, adherent to ACEi + CCB + thiazide-like diuretic) + eGFR 64 + K+ 4.1 -> PATHWAY-2 -> Low-dose Spironolactone 25 mg OD! (Never ACEi + ARB!).',
    clinicalManagementImplications:
      'Check serum K+ and creatinine 2–4 weeks after starting spironolactone, and remember chlorthalidone (CLICK trial) or loop diuretics are helpful if eGFR falls <30 mL/min.',
    examinationPearl:
      'True Resistant HTN Checklist: (1) Confirm with ABPM/HBPM + Verify Adherence + Exclude Secondary HTN; (2) Optimize Triple Therapy (ACEi/ARB + CCB + Thiazide-like); (3) Fourth-Line Champion = Spironolactone 25–50 mg (PATHWAY-2 beat Bisoprolol & Doxazosin)! NEVER combine ACEi + ARB (Class III, ONTARGET)!',
    commonExaminationTrap:
      'Adding an ARB to an ACE inhibitor (Class III harm) or jumping to hydralazine/minoxidil before spironolactone.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0586',
    batchId: 'phase-7a-batch-12',
    title: 'Hypertensive emergency with acute malignant nephrosclerosis/encephalopathy vs hypertensive urgency: safe BP reduction rate',
    category: 'Hypertension',
    subcategory: 'Hypertensive emergencies versus severe asymptomatic hypertension',
    learningObjective: 'Distinguish true hypertensive emergency (acute hypertension-mediated target organ damage requiring controlled IV therapy, reducing MAP by no more than 20–25% in the first hour—except aortic dissection/acute pulmonary oedema) from severe asymptomatic hypertension ("urgency", managed with oral titration without precipitous IV BP drops).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '58-year-old woman presenting to the ED with severe headache, blurred vision, confusion, and BP 228/134 mmHg.',
    medicalHistory: 'Stopped taking her antihypertensives 3 months ago; non-contrast head CT excludes intracranial haemorrhage or mass.',
    clinicalExamination: 'BP 228/134 mmHg, HR 96 bpm, drowsy/confused, bilateral grade IV hypertensive retinopathy (papilloedema, flame haemorrhages), no focal limb weakness.',
    clinicalVignette:
      'A 58-year-old woman who discontinued her blood pressure medications presents with confusion, visual blurring, bilateral papilloedema, and BP 228/134 mmHg (MAP 165 mmHg). Non-contrast head CT excludes intracranial haemorrhage, and brain MRI shows bilateral posterior parieto-occipital vasogenic oedema (hypertensive encephalopathy / PRES). What is the safest initial blood pressure reduction target and route of administration?',
    investigations: [
      { label: 'Clinical & Imaging', value: 'BP 228/134 mmHg (MAP 165 mmHg), papilloedema, confusion; CT negative for bleed; MRI shows PRES', abnormal: true },
    ],
    options: [
      'Normalize BP rapidly to 115/70 mmHg within 15 minutes using sublingual nifedipine 20 mg',
      'Admit to ICU/HDU with arterial line monitoring and administer a titratable intravenous agent (e.g., IV labetalol or IV nicardipine/clevidipine) to lower mean arterial pressure (MAP) IMMEDIATELY by ~20–25% over the first hour (NOT precipitously to normal, which risks watershed cerebral ischaemia due to right-shifted cerebral autoregulation)',
      'Discharge home immediately with oral amlodipine 5 mg and outpatient GP review in 2 weeks',
      'Withhold all blood pressure lowering for 48 hours until encephalopathy resolves spontaneously',
      'Administer intravenous mannitol and furosemide without antihypertensive medication',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Hypertensive encephalopathy (confusion, headache, seizures, papilloedema, PRES on MRI) is a true HYPERTENSIVE EMERGENCY (acute HMOD) requiring immediate ICU/HDU admission and controlled, titratable IV therapy (labetalol or nicardipine/clevidipine). Because chronic severe hypertension shifts the cerebral autoregulation curve to the RIGHT, dropping BP precipitously to "normal" (115/70 mmHg) collapses cerebral perfusion below the lower autoregulatory limit and causes watershed ischaemic stroke! Therefore, the 2024 ESC Hypertension Guidelines recommend reducing MAP by 20–25% over the first hour (and avoiding sublingual nifedipine, which causes unpredictable catastrophic hypotension and stroke/MI).',
    incorrectOptionExplanations: {
      '0': 'Sublingual nifedipine is strictly contraindicated (uncontrolled rapid BP drops causing watershed stroke and MI), and immediate normalization to 115/70 mmHg precipitates cerebral ischaemia.',
      '2': 'Hypertensive encephalopathy with papilloedema and PRES is a life-threatening emergency requiring immediate inpatient IV therapy, not outpatient discharge.',
      '3': 'Untreated hypertensive encephalopathy progresses rapidly to status epilepticus, intracerebral haemorrhage, coma, and death.',
      '4': 'Controlled IV BP reduction is the definitive treatment that reverses cerebral hyperperfusion/vasogenic oedema.',
    },
    pathophysiology:
      'Exceeding the upper limit of cerebral autoregulation causes forced arteriolar dilatation, blood–brain barrier breakdown, and posterior-predominant vasogenic oedema (PRES); chronic right-shifted autoregulation demands controlled 20–25% MAP reduction.',
    clinicalReasoning:
      'BP 228/134 + confusion + papilloedema + PRES (no ICH) -> Hypertensive Encephalopathy -> Titratable IV labetalol or nicardipine -> Lower MAP by 20–25% over first hour (NEVER normalize abruptly; NEVER sublingual nifedipine)!',
    clinicalManagementImplications:
      'Remember the two exceptions needing IMMEDIATE aggressive reduction in minutes: Acute Aortic Dissection (SBP <120 & HR <60) and Acute Cardiogenic Pulmonary Oedema (IV nitroglycerin + loop diuretic -> rapid SBP drop to ~140 mmHg).',
    examinationPearl:
      'Hypertensive Emergency BP Reduction Rates (2024 ESC): Hypertensive Encephalopathy / Malignant HTN = ↓MAP 20–25% over 1 hour (IV labetalol/nicardipine)! Acute Aortic Dissection = Immediate SBP <120 + HR <60! Severe Asymptomatic HTN (NO acute HMOD) = Oral therapy, NO IV bolus! NEVER Sublingual Nifedipine!',
    commonExaminationTrap:
      'Lowering BP all the way to 120/75 mmHg in the first hour of hypertensive encephalopathy, precipitating watershed stroke.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0587',
    batchId: 'phase-7a-batch-12',
    title: 'Group 2 pulmonary hypertension (PH-LHD): strict avoidance of PAH-specific vasodilators in HFpEF/HFrEF',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 2 PH associated with left heart disease (IpcPH and CpcPH)',
    learningObjective: 'Distinguish isolated post-capillary PH (mPAP >20, PAWP >15, PVR ≤2 WU) and combined post- and pre-capillary PH (mPAP >20, PAWP >15, PVR >2 WU) under the 2022 ESC/ERS PH guidelines, and strictly avoid PAH-specific vasodilators (ERAs, PDE5i, prostacyclins) in Group 2 PH due to pulmonary oedema and mortality harm.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '72-year-old woman with HFpEF (LVEF 58%) and elevated pulmonary artery pressures undergoing diagnostic right heart catheterisation.',
    medicalHistory: 'Hypertension, obesity, persistent atrial fibrillation, diabetes; LAVI 46 mL/m², E/e\' 18.',
    clinicalExamination: 'BP 138/80 mmHg, HR 76 bpm, elevated JVP, mild bilateral ankle oedema.',
    clinicalVignette:
      'A 72-year-old woman with obesity, hypertension, AF, and HFpEF (LVEF 58%, LAVI 46 mL/m²) undergoes diagnostic right heart catheterisation for elevated echocardiographic PASP. Haemodynamics show mPAP 38 mmHg, PAWP 22 mmHg, cardiac output 5.0 L/min, and calculated PVR 3.2 WU. Under the 2022 ESC/ERS Pulmonary Hypertension guidelines, how is her haemodynamic profile classified and what is the guideline recommendation regarding PAH-specific vasodilators (such as bosentan, macitentan, riociguat, or sildenafil)?',
    investigations: [
      { label: 'Right Heart Catheterisation', value: 'mPAP 38 mmHg (>20), PAWP 22 mmHg (>15), CO 5.0 L/min, PVR 3.2 WU (>2.0 WU)', abnormal: true },
    ],
    options: [
      'Group 1 pre-capillary PAH; initiate upfront oral macitentan plus tadalafil immediately',
      'Combined post- and pre-capillary pulmonary hypertension (CpcPH: mPAP >20 mmHg, PAWP >15 mmHg, PVR >2.0 WU) secondary to Group 2 left heart disease (HFpEF); focus on optimizing left heart failure therapy (diuretics, SGLT2i, finerenone, BP/AF/weight control) and DO NOT routinely prescribe PAH-specific drugs (Class III — ERAs, riociguat, and prostacyclins cause fluid retention, acute pulmonary oedema, and increased mortality in PH-LHD)',
      'Normal pulmonary haemodynamics because PVR is below 5.0 WU',
      'Isolated post-capillary PH (IpcPH) because PVR is 3.2 WU; initiate intravenous epoprostenol',
      'Group 4 CTEPH requiring surgical pulmonary endarterectomy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Under the 2022 ESC/ERS PH Guidelines and 2024 7th World Symposium on PH (WSPH), the updated haemodynamic definitions are: PH = mPAP >20 mmHg; Post-capillary PH (Group 2 PH-LHD) = mPAP >20 AND PAWP >15 mmHg, subdivided into Isolated post-capillary PH (IpcPH: PVR ≤2.0 WU) and Combined post- and pre-capillary PH (CpcPH: PVR >2.0 WU). Here mPAP 38, PAWP 22 (>15), and PVR 3.2 (>2.0) = Group 2 CpcPH! Crucially, PAH-approved vasodilators (ERAs like bosentan/macitentan, riociguat, epoprostenol) are Class III (NOT recommended / harmful) in Group 2 PH-LHD because dilating pulmonary arterioles floods an already stiff, high-pressure left atrium/ventricle, precipitating acute pulmonary oedema, fluid retention, and excess mortality (MELODY-1, FIRST, ENABLE, SOCRATES-PRESERVED)!',
    incorrectOptionExplanations: {
      '0': 'PAWP 22 mmHg (>15 mmHg) proves post-capillary Group 2 PH-LHD, NOT pre-capillary Group 1 PAH (which requires PAWP ≤15 mmHg).',
      '2': 'mPAP 38 (>20), PAWP 22 (>15), and PVR 3.2 (>2.0) are markedly abnormal.',
      '3': 'IpcPH requires PVR ≤2.0 WU (here PVR is 3.2 WU -> CpcPH), and IV epoprostenol increased mortality in heart failure (FIRST trial)!',
      '4': 'Group 4 CTEPH is pre-capillary PH (PAWP ≤15 mmHg) with mismatched V/Q defects.',
    },
    pathophysiology:
      'Chronic passive backward transmission of elevated left atrial pressure (PAWP >15 mmHg) eventually induces reactive pulmonary arteriolar vasoconstriction and vascular remodelling (PVR >2 WU = CpcPH); indiscriminate pulmonary arteriolar dilation increases transpulmonary flow into a non-compliant left atrium, triggering pulmonary oedema.',
    clinicalReasoning:
      'HFpEF + mPAP 38 (>20) + PAWP 22 (>15) + PVR 3.2 (>2.0) -> Group 2 Combined Post- and Pre-Capillary PH (CpcPH) -> Treat underlying HFpEF (diuretics, SGLT2i, finerenone, BP/AF) + AVOID PAH drugs (Class III)!',
    clinicalManagementImplications:
      'Note that PDE5 inhibitors (sildenafil) are also NOT recommended in HFpEF with IpcPH (RELAX trial neutral) and generally avoided outside expert PH-centre individualized assessment of severe CpcPH (PVR >5 WU).',
    examinationPearl:
      '2022 ESC/ERS PH Haemodynamic Thresholds: PH = mPAP >20 mmHg! Pre-capillary = PAWP ≤15 & PVR >2 WU! Group 2 Post-capillary (PAWP >15): IpcPH = PVR ≤2 WU; CpcPH = PVR >2 WU! NEVER give PAH vasodilators (ERAs/epoprostenol/riociguat) in Group 2 PH-LHD (Class III — causes pulmonary oedema & ↑mortality)!',
    commonExaminationTrap:
      'Using the outdated PVR >3 WU or mPAP ≥25 mmHg thresholds, or prescribing macitentan/bosentan for Group 2 HFpEF CpcPH.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0588',
    batchId: 'phase-7a-batch-12',
    title: 'Adult coarctation of the aorta: intervention criteria (≥20 mmHg non-invasive gradient or ≥50% narrowing + HTN) and covered stenting',
    category: 'Adult congenital heart disease',
    subcategory: 'Coarctation of the aorta in adults',
    learningObjective: 'Recognize classic adult aortic coarctation signs (upper-limb HTN, radio-femoral delay, rib notching, bicuspid aortic valve association) and apply 2020 ESC ACHD intervention criteria (hypertension + invasive peak-to-peak gradient ≥20 mmHg, OR ≥50% aortic narrowing relative to diaphragmatic aorta -> Class I covered stenting).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '31-year-old man investigated for persistent upper-limb hypertension and leg claudication.',
    medicalHistory: 'Known bicuspid aortic valve (mildly thickened, no stenosis/regurgitation); BP 166/96 mmHg in both arms despite amlodipine and ramipril.',
    clinicalExamination: 'Right arm BP 166/96 mmHg, leg systolic BP 124 mmHg (arm–leg gradient 42 mmHg), marked radio-femoral pulse delay, interscapular systolic-diastolic murmur.',
    clinicalVignette:
      'A 31-year-old man with a bicuspid aortic valve has persistent upper-limb hypertension (right arm BP 166/96 mmHg, leg SBP 124 mmHg) with marked radio-femoral delay. Chest X-ray demonstrates bilateral inferior rib notching (ribs 4–8) and a "figure-of-3" aortic contour. Cardiac CT angiography confirms a discrete native juxtaductal coarctation of the descending thoracic aorta with 65% luminal narrowing relative to the diaphragmatic aorta and rich intercostal collaterals; invasive catheterisation confirms a peak-to-peak systolic gradient of 34 mmHg. Under the 2020 ESC ACHD guidelines, what is the first-line definitive intervention?',
    investigations: [
      { label: 'CTA & Cath', value: 'Discrete native juxtaductal coarctation (65% narrowing vs diaphragmatic aorta), peak-to-peak gradient 34 mmHg, BAV', abnormal: true },
    ],
    options: [
      'Continue antihypertensive medications alone because surgical/catheter intervention is reserved for patients >50 years',
      'Balloon angioplasty alone without stenting as first-line in adults',
      'Transcatheter stenting (covered stent preferred to prevent aortic wall rupture/pseudoaneurysm) is Class I indicated for hypertensive adults with ≥50% aortic narrowing and/or invasive peak-to-peak gradient ≥20 mmHg (followed by lifelong surveillance for persistent hypertension, recoarctation, aortic aneurysm, and BAV/intracranial berry aneurysm monitoring)',
      'Emergency ascending aortic root replacement',
      'Transcatheter closure of intercostal collateral arteries alone',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In adults with native or recurrent aortic coarctation and hypertension PLUS an increased non-invasive arm–leg gradient confirmed by invasive peak-to-peak gradient ≥20 mmHg (Class I, Level C)—or even with a lower gradient if extensive collaterals decompress the gradient AND CT/CMR shows ≥50% narrowing relative to the aortic diameter at the diaphragm (Class IIa)—definitive repair is indicated! In adults with suitable discrete anatomy, TRANSCATHETER COVERED STENT IMPLANTATION is the Class I first-line treatment of choice (superior to plain balloon angioplasty alone, which carries higher rates of aneurysm formation and recoarctation). Lifelong specialist ACHD follow-up remains mandatory because ~30–50% remain hypertensive even after successful repair, and BAV (~50–80% association), ascending aortopathy, recoarctation, and intracranial berry aneurysms (~10%) require ongoing vigilance.',
    incorrectOptionExplanations: {
      '0': 'Untreated severe coarctation leads to premature heart failure, aortic dissection, intracranial haemorrhage, and median survival <35–40 years.',
      '1': 'Balloon angioplasty alone in adults carries high risk of aortic dissection/late aneurysm formation and elastic recoil; covered stenting is preferred.',
      '3': 'The pathology is descending juxtaductal coarctation (not ascending root aneurysm).',
      '4': 'Intercostal collaterals preserve distal visceral/spinal perfusion before repair and must never be occluded as primary therapy.',
    },
    pathophysiology:
      'Discrete juxtaductal aortic narrowing increases upper-body afterload and activates renal RAAS (lower-body hypoperfusion), driving upper-limb hypertension, collateral intercostal artery dilatation (inferior rib notching ribs 3–8), and premature cerebrovascular/aortic complications.',
    clinicalReasoning:
      'Hypertensive 31M + BAV + arm–leg gradient 42 mmHg + discrete 65% coarctation (invasive peak-to-peak gradient 34 ≥20 mmHg) -> 2020 ESC ACHD Class I -> Transcatheter COVERED STENT implantation + lifelong surveillance!',
    clinicalManagementImplications:
      'Note that if a patient has extensive collaterals, the invasive pressure gradient may underestimate severity (<20 mmHg)—always check CT/CMR luminal narrowing ≥50% vs diaphragmatic aorta!',
    examinationPearl:
      'Adult Coarctation of the Aorta High-Yield: Classic associations = Bicuspid Aortic Valve (50–80%), Turner Syndrome, Circle of Willis Berry Aneurysms (~10%), Inferior Rib Notching (ribs 3–8)! Intervention = Invasive peak-to-peak gradient ≥20 mmHg (or ≥50% narrowing vs diaphragmatic aorta) + HTN -> First-line in adults = Transcatheter COVERED STENT (Class I)!',
    commonExaminationTrap:
      'Choosing plain balloon angioplasty without a covered stent in an adult, or stopping antihypertensive/ACHD follow-up after successful coarctation stenting.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct'],
  }),
];
