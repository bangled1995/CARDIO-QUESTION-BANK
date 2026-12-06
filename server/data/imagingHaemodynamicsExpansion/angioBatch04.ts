/**
 * Phase 7D — Coronary Angiography & PCI Expansion Batch 04 (Items 43–56 of 70)
 * Topics: PCI result & post-intervention review (+2), Coronary physiology (FFR/iFR) (+4),
 *         Microvascular dysfunction & INOCA (CFR/IMR) (+4), Intracoronary imaging (IVUS & OCT) (+4)
 */

import type { AngioPilotQuestionRecord } from '../../../src/types/angiography.ts';
import { buildAngioExpansionQuestion } from './helpers.ts';

export const ANGIO_EXPANSION_BATCH_04: AngioPilotQuestionRecord[] = [
  buildAngioExpansionQuestion({
    num: 43,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'PCI result & post-intervention review',
    subcategory: 'Bifurcation Two-Stent Strategy',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Complex LMCA bifurcation PCI selection',
    diagnosticTitle: 'DK-Crush vs Provisional Stenting in Complex Distal Left Main Bifurcation (DKCRUSH-V / EBC MAIN)',
    clinicalVignette:
      'A 68-year-old man with diabetes and low SYNTAX score (20) declines CABG after Heart Team discussion for a complex true distal LMCA bifurcation lesion (Medina 1,1,1): the LCx has a 3.0 mm reference diameter with 80% stenosis extending 14 mm from its ostium and heavy calcification. When an upfront two-stent strategy is chosen for complex distal LMCA bifurcation disease, which technique has the strongest randomised evidence for lowering target lesion failure and stent thrombosis?',
    options: [
      'Double Kissing Crush (DK-Crush) with mandatory POT, two kissing balloon inflations, final re-POT, and intravascular imaging guidance',
      'Classical single-kiss Crush without side-branch rewiring or POT',
      'Simultaneous Kissing Stents (SKS) creating a permanent metallic neocarina in the left main',
      'T-stenting without protrusion leaving an unguarded gap at the LCx ostium',
      'Plain balloon angioplasty of the LCx ostium without stenting the LMCA',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In complex true distal LMCA bifurcations (large LCx ≥2.75 mm with ostial disease length >10 mm, meeting DEFINITION complex criteria), DKCRUSH-V demonstrated superior 1-year and 3-year target lesion failure and lower stent thrombosis with DK-Crush compared with provisional stenting, whereas EBC MAIN showed that in simpler/less extensive LCx disease provisional stepwise stenting achieved equivalent outcomes with shorter procedure time. When upfront two-stenting is indicated in distal LMCA, DK-Crush (or Culotte/TAP depending on anatomy) guided by IVUS/OCT with mandatory POT and kissing inflations is preferred; classical crush without double kissing and SKS are avoided.',
    incorrectOptionExplanations: {
      '0': 'Correct — DK-Crush with mandatory POT, double kissing inflations, and IVUS/OCT guidance is the benchmark upfront 2-stent technique for complex distal LMCA bifurcations (DEFINITION / DKCRUSH-V).',
      '1': 'Classical crush without first kissing inflation makes final rewiring difficult and yields high rates of malapposed double-crushed struts and stent thrombosis.',
      '2': 'Simultaneous Kissing Stents creates a long un-endothelialised metallic double-barrel neocarina prone to thrombosis and difficult future re-access.',
      '3': 'Simple T-stenting in angled bifurcations leaves a triangular ostial gap at the LCx ostium, causing focal ostial restenosis.',
      '4': 'POBA alone is inadequate for severe complex LMCA/LCx bifurcation atherosclerosis.',
    },
    pathophysiology:
      'The first kissing balloon inflation in DK-Crush flattens the crushed side-branch ostial struts against the vessel wall before main-vessel stenting, facilitating single-layer rewiring and complete ostial scaffolding.',
    clinicalManagementImplications:
      'Remember EBC 2024: provisional stepwise stenting remains default for MOST bifurcations (including non-complex LMCA per EBC MAIN), whereas complex distal LMCA with long (>10 mm) severe LCx disease favours upfront DK-Crush with mandatory IVUS/OCT.',
    examinationPearl:
      'Simple LMCA/bifurcation = Provisional (EBC MAIN). Complex distal LMCA (LCx lesion >10 mm, ≥70% stenosis) = DK-Crush + IVUS (DKCRUSH-V).',
    commonExaminationTrap:
      'Selecting Simultaneous Kissing Stents (SKS) or omitting intracoronary imaging in distal LMCA bifurcation PCI.',
    guidelineIds: ['ebc-2024-bifurcation-18th', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 44,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'PCI result & post-intervention review',
    subcategory: 'Drug-Coated Balloon (DCB) Strategy',
    difficulty: 'Advanced',
    questionType: 'De novo small-vessel DCB optimisation',
    diagnosticTitle: 'Acceptable Lesion Preparation Criteria Before Drug-Coated Balloon Delivery',
    clinicalVignette:
      'A 60-year-old woman with diabetes has symptomatic focal 80% stenosis in a 2.25 mm distal obtuse marginal branch. After predilatation with a 2.25 mm scoring balloon, you consider a paclitaxel-coated balloon (DCB) instead of a metallic DES (BASKET-SMALL 2 strategy). Which post-predilatation angiographic criterion MUST be met before applying a DCB rather than bailing out to a DES?',
    options: [
      'Residual diameter stenosis ≤30%, TIMI 3 flow, and absence of flow-limiting dissection (no NHLBI Type C–F dissection)',
      'Residual diameter stenosis up to 60% as long as TIMI 1 flow is visible',
      'Presence of a spiral NHLBI Type D dissection because drug elution heals medial flaps immediately',
      'Direct DCB inflation without prior predilatation to minimise barotrauma',
      'Post-predilatation FFR of 0.68 with sluggish TIMI 2 flow',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Per International DCB Consensus and BASKET-SMALL 2/ESC 2024 CCS principles, DCBs are drug-delivery devices—not mechanical scaffolds. Successful lesion preparation prior to DCB application strictly requires: (1) residual stenosis ≤30% (and FFR >0.80 if measured), (2) TIMI 3 flow, and (3) NO major flow-limiting dissection (only Type A or B dissections permitted; Type C–F requires bailout DES).',
    incorrectOptionExplanations: {
      '0': 'Correct — residual stenosis ≤30%, TIMI 3 flow, and no Type C–F dissection are the mandatory "green light" criteria for DCB.',
      '1': 'Residual stenosis >30% or impaired TIMI flow predicts acute recoil and high restenosis after DCB.',
      '2': 'Type C–F dissections risk acute vessel closure without a metallic scaffold and mandate bailout DES.',
      '3': 'DCBs require thorough lesion preparation (often 1:1 semi-compliant/scoring/cutting balloon) to achieve optimal lumen gain and maximise antiproliferative drug transfer into the vessel wall.',
      '4': 'FFR 0.68 and TIMI 2 flow indicate persistent severe flow limitation requiring further preparation or bailout DES.',
    },
    pathophysiology:
      'Antiproliferative drugs (paclitaxel/sirolimus) inhibit neointimal proliferation and promote positive remodelling ("late lumen enlargement") without leaving permanent metallic cages in small (<2.5–2.75 mm) vessels.',
    clinicalManagementImplications:
      'Note that in larger de novo vessels (REC-CAGEFREE I, 2024), routine DCB did NOT meet non-inferiority versus modern DES; DCB remains best established for small vessels (<2.5–2.75 mm), ISR, and selected HBR/side-branch scenarios.',
    examinationPearl:
      'DCB "3-part green light" after predilatation: Residual stenosis ≤30% + TIMI 3 flow + No Type C–F dissection.',
    commonExaminationTrap:
      'Using a DCB to treat an acute Type C/D dissection or elastic recoil >40% instead of bailing out to a DES.',
    guidelineIds: ['esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 45,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Coronary physiology (FFR / iFR)',
    subcategory: 'FFR vs Non-Hyperaemic Pressure Ratios',
    difficulty: 'Foundation',
    questionType: 'Physiological threshold interpretation',
    diagnosticTitle: 'FFR and iFR/RFR Clinical Cut-Offs and Trial Evidence (FAME 2, DEFINE-FLAIR, iFR-SWEDEHEART)',
    clinicalVignette:
      'A 62-year-old man with chronic exertional angina has an intermediate 60% mid-LAD stenosis on angiography. You measure an instantaneous wave-free ratio (iFR) of 0.86 and a hyperaemic fractional flow reserve (FFR) of 0.77 using intravenous adenosine. What are the validated binary ischaemic thresholds for FFR and iFR, and what did DEFINE-FLAIR and iFR-SWEDEHEART establish?',
    options: [
      'FFR ≤0.80 and iFR ≤0.89 indicate haemodynamically significant stenosis; both trials showed iFR-guided PCI was non-inferior to FFR-guided PCI for 1-year MACE with fewer hyperaemic symptoms',
      'FFR ≤0.89 and iFR ≤0.80 indicate haemodynamically significant stenosis',
      'Both FFR and iFR require intravenous adenosine to achieve maximal hyperaemia',
      'iFR was proven superior to FFR for reducing 5-year all-cause mortality in DEFINE-FLAIR',
      'FFR 0.77 mandates deferral to medical therapy alone under FAME 2 criteria',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The clinical decision thresholds are FFR ≤0.80 (during maximal hyperaemia) and resting/non-hyperaemic pressure ratios (iFR, RFR, dPR) ≤0.89. Both DEFINE-FLAIR and iFR-SWEDEHEART proved iFR was non-inferior to FFR at 1 year for MACE with lower patient discomfort and shorter procedure times (though 5-year DEFINE-FLAIR/pooled analyses prompted nuance regarding all-cause mortality signal while 5-year iFR-SWEDEHEART showed identical outcomes; ESC 2024 CCS maintains Class I for FFR/iFR guidance of intermediate stenoses).',
    incorrectOptionExplanations: {
      '0': 'Correct — FFR ≤0.80 and iFR ≤0.89 are the ischaemic thresholds; DEFINE-FLAIR and iFR-SWEDEHEART demonstrated 1-year non-inferiority with less adenosine-related discomfort.',
      '1': 'The thresholds are inverted here: FFR is ≤0.80 and iFR is ≤0.89.',
      '2': 'iFR is a resting (non-hyperaemic) diastolic wave-free ratio and does NOT require adenosine.',
      '3': 'iFR was non-inferior (not superior) to FFR at 1 year, and 5-year DEFINE-FLAIR actually noted a numerical imbalance in non-CV/all-cause mortality favoring FFR.',
      '4': 'FFR 0.77 is ≤0.80 (ischaemic), where FAME 2 showed PCI plus OMT reduced urgent revascularisation compared with OMT alone.',
    },
    pathophysiology:
      'During the diastolic wave-free period, microvascular resistance is naturally constant and minimal, permitting resting trans-stenotic pressure ratio measurement (iFR) without pharmacological vasodilation.',
    clinicalManagementImplications:
      'Always administer intracoronary nitroglycerin (100–200 mcg) before measuring FFR or iFR, equalise pressures with the sensor at the guide ostium, flush saline (not contrast), and disengage a side-hole/wedged catheter during recording.',
    examinationPearl:
      'FFR ≤ 0.80 (needs adenosine) | iFR/RFR ≤ 0.89 (no adenosine, wave-free diastole) | Always give IC nitroglycerin first!',
    commonExaminationTrap:
      'Forgetting to disengage a wedged guide catheter or omitting intracoronary nitroglycerin before pressure-wire recording, causing false-positive or false-negative readings.',
    guidelineIds: ['esc-2024-ccs'],
    trialReferenceIds: ['trial-fame', 'trial-fame-2', 'trial-define-flair', 'trial-ifr-swedeheart'],
  }),

  buildAngioExpansionQuestion({
    num: 46,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Coronary physiology (FFR / iFR)',
    subcategory: 'FFR Pitfalls & Technical Artefacts',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Technical troubleshooting of coronary physiology',
    diagnosticTitle: 'Effect of Pressure-Wire Drift, Side-Hole Guides, and Tandem Lesions on FFR',
    clinicalVignette:
      'While performing an FFR assessment of an intermediate proximal LAD stenosis via a 6 Fr EBU catheter with side holes, the operator administers intracoronary adenosine and records an FFR of 0.83. Upon pulling the pressure wire back into the guiding catheter tip at the end of the run, Pd/Pa reads 1.07 instead of 1.00. What is the true physiologic impact of these two pitfalls?',
    options: [
      'Positive upward wire drift (+0.07) AND intracoronary adenosine escape through side holes BOTH falsely ELEVATE the measured FFR, masking a truly ischaemic stenosis (corrected FFR ~0.76)',
      'Upward wire drift of 1.07 falsely lowers the measured FFR, confirming the lesion is truly non-ischaemic',
      'Side-hole guiding catheters are mandatory for intracoronary adenosine FFR measurement',
      'Drift of ±0.07 is within acceptable tolerance (<0.10) and requires no re-equalisation',
      'Tandem distal lesions falsely overestimate the FFR severity of a proximal lesion',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A pullback Pd/Pa of 1.07 signifies +0.07 upward pressure sensor drift (acceptable drift tolerance is strictly ≤±0.02–0.03), meaning the true FFR was approximately 0.83 − 0.07 = 0.76 (flow-limiting!). Furthermore, side-hole guide catheters allow intracoronary adenosine to leak out into the aorta (preventing maximal hyperaemia) AND transmit aortic pressure through the side holes even when the guide tip wedges—both falsely elevating FFR. Re-equalise and use intravenous adenosine (140 mcg/kg/min) with a non-side-hole guide (or disengaged guide).',
    incorrectOptionExplanations: {
      '0': 'Correct — both positive drift (+0.07) and IC adenosine loss via side holes produce falsely high (reassuring) FFR values, risking false deferral of an ischaemic lesion.',
      '1': 'Upward drift (Pd reading higher than Pa) pushes Pd/Pa UPWARD, falsely reassuring rather than falsely lowering FFR.',
      '2': 'Side-hole guides impair IC adenosine hyperaemia; IV adenosine is required if a side-hole guide must be used.',
      '3': 'Acceptable pressure-wire drift is strictly ≤±0.02 (max 0.03); drift of 0.07 mandates re-equalisation and repeat measurement.',
      '4': 'Tandem lesions actually UNDERESTIMATE each other’s individual hyperaemic FFR (because the second stenosis limits maximal flow across the first, elevating its FFR toward 1.0).',
    },
    pathophysiology:
      'Submaximal hyperaemia (from side-hole adenosine washout, caffeine antagonism, or high venous pressure) reduces trans-stenotic flow velocity, shrinking the pressure drop and artificially raising FFR.',
    clinicalManagementImplications:
      'Always verify pullback equalisation (Pd/Pa 0.98–1.02) at the catheter tip after every FFR/iFR run; in serial/tandem lesions, use resting iFR pullback (which exhibits far less crosstalk than hyperaemic FFR) to map individual step-ups.',
    examinationPearl:
      'Causes of FALSELY HIGH (reassuring) FFR: Positive wire drift, inadequate hyperaemia (caffeine, side-hole IC adenosine), tandem stenosis, microvascular dysfunction/acute MI, severe tachycardia/hypotension.',
    commonExaminationTrap:
      'Using intracoronary adenosine through a side-hole catheter or accepting pullback drift >±0.03.',
    guidelineIds: ['esc-2024-ccs'],
    trialReferenceIds: ['trial-fame'],
  }),

  buildAngioExpansionQuestion({
    num: 47,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Coronary physiology (FFR / iFR)',
    subcategory: 'Left Main Physiology & Downstream Disease',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Complex LMCA physiology interpretation',
    diagnosticTitle: 'FFR Assessment of Left Main Stenosis in the Presence of Severe Proximal LAD Disease',
    clinicalVignette:
      'A 66-year-old man has an angiographically intermediate (50%) distal left main coronary artery (LMCA) stenosis plus a critical 90% proximal LAD stenosis, while the LCx is completely free of disease. You wish to determine the true functional significance of the LMCA stenosis prior to deciding between isolated LAD PCI versus LMCA/CABG revascularisation. Where should the pressure wire be placed to obtain the most accurate LMCA FFR, and how does the severe LAD stenosis affect LMCA FFR measured in the LCx?',
    options: [
      'Place the pressure wire in the non-diseased LCx; note that severe proximal LAD disease reduces total hyperaemic flow across the LMCA, potentially slightly OVERESTIMATING (falsely raising) LMCA FFR, though if LCx FFR ≤0.80 LMCA is definitely significant (and IVUS MLA <6.0 mm² confirms significance)',
      'Place the pressure wire strictly distal to the 90% LAD stenosis because downstream LAD stenosis has no effect on LMCA FFR',
      'A severe proximal LAD stenosis falsely LOWERS the LMCA FFR measured in the LCx',
      'Perform IVUS in the RCA instead to estimate LMCA area',
      'Defer all assessment because FFR is contraindicated in the left main coronary artery',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'When assessing an intermediate LMCA with severe single-branch (LAD) downstream disease, the pressure wire should be placed in the UNOBSTRUCTED daughter vessel (LCx) with the guide catheter disengaged from the LMCA ostium and IV adenosine infused. Because a critical proximal LAD stenosis restricts hyperaemic flow into the LAD territory, total flow through the LMCA is reduced—meaning LMCA FFR measured in the LCx can be slightly falsely elevated (underestimating LMCA severity), particularly if the LAD stenosis is severe (FFR <0.50). Therefore: if LMCA FFR in LCx is ≤0.80, the LMCA is definitively significant; if it lies in the borderline zone (0.81–0.85), complement with LMCA IVUS (MLA <6.0 mm² or <4.5 mm² in smaller Asian cohorts) or re-check LMCA FFR after LAD PCI.',
    incorrectOptionExplanations: {
      '0': 'Correct — wire in the non-diseased LCx (disengaged guide, IV adenosine), recognising severe LAD disease can slightly raise (underestimate) LMCA FFR -> use IVUS MLA if borderline.',
      '1': 'Placing the wire distal to a 90% LAD stenosis measures the combined serial gradient (LMCA + LAD), making it impossible to isolate LMCA significance.',
      '2': 'Downstream LAD stenosis reduces total flow across the LMCA, which decreases the pressure drop across the LMCA and falsely RAISES (not lowers) LMCA FFR.',
      '3': 'RCA IVUS cannot evaluate LMCA lumen dimensions.',
      '4': 'FFR (and IVUS) is well validated and recommended for evaluating intermediate LMCA stenoses (ESC 2024 CCS).',
    },
    pathophysiology:
      'According to fluid dynamics (ΔP = f·Q + s·Q²), limiting total flow Q across the LMCA due to an obstructed LAD branch reduces the trans-LMCA pressure gradient measured into the unobstructed LCx.',
    clinicalManagementImplications:
      'Whenever LMCA physiology is confounded by severe downstream LAD/LCx stenosis, IVUS provides a flow-independent anatomical measurement (LITRO study: deferring LMCA with MLA ≥6.0 mm² is safe; MLA <4.5–6.0 mm² supports revascularisation).',
    examinationPearl:
      'LMCA + severe LAD stenosis -> Measure LMCA FFR in the CLEAN LCx with IV adenosine and disengaged guide; if FFR 0.81–0.85, check LMCA IVUS (cut-off 6.0 mm²)!',
    commonExaminationTrap:
      'Measuring LMCA FFR with the guide catheter still engaged in the ostium (damping/missing ostial LMCA lesion) or placing the wire only in the diseased LAD.',
    guidelineIds: ['esc-2024-ccs', 'eapci-2018-intracoronary-imaging-p1'],
  }),

  buildAngioExpansionQuestion({
    num: 48,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Coronary physiology (FFR / iFR)',
    subcategory: 'Symptom Benefit of PCI in Stable Angina',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation (ORBITA-2)',
    diagnosticTitle: 'Placebo-Controlled Antianginal Efficacy of PCI Without Antianginal Drugs (ORBITA-2)',
    clinicalVignette:
      'A 59-year-old man with single-vessel severe proximal LAD stenosis (FFR 0.68) and frequent exertional angina struggles with side effects from multiple antianginal medications. He asks whether PCI genuinely relieves angina beyond a placebo effect. Which conclusion accurately reflects the sham-controlled ORBITA-2 trial (2023)?',
    options: [
      'In patients with stable angina and ischaemia on little or no background antianginal therapy, PCI significantly improved the angina symptom score, daily angina frequency, and exercise time compared with a placebo sham procedure',
      'ORBITA-2 showed PCI had zero symptomatic benefit over a sham procedure even off antianginal drugs',
      'ORBITA-2 proved PCI reduces all-cause mortality in single-vessel chronic coronary syndrome',
      'ORBITA-2 only enrolled patients with acute ST-elevation myocardial infarction',
      'ORBITA-2 demonstrated that every patient becomes 100% angina-free after PCI',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the double-blind, placebo-controlled ORBITA-2 trial (stopping background antianginal drugs prior to randomisation in patients with ischaemic CAD), PCI produced a highly significant improvement in the primary angina symptom score (odds ratio 2.21, p<0.001), reduced daily angina episodes, and increased treadmill exercise time compared with sham control—though ~59% still had some residual symptoms (highlighting microvascular/non-cardiac contributors).',
    incorrectOptionExplanations: {
      '0': 'Correct — ORBITA-2 proved true placebo-subtracted antianginal efficacy of PCI in ischaemic stable CAD off background antianginals.',
      '1': 'That mischaracterises the earlier ORBITA-1 (where patients were aggressively uptitrated on ~3 antianginals); ORBITA-2 clearly showed significant symptom superiority of PCI over placebo.',
      '2': 'ORBITA-2 was a 12-week symptom trial, NOT a mortality trial (ISCHEMIA showed no mortality reduction with routine invasive strategy in stable CAD without LMCA/low EF).',
      '3': 'ORBITA-2 enrolled stable chronic coronary syndrome patients, not acute STEMI.',
      '4': 'Notably, ~59% of PCI patients in ORBITA-2 still experienced some residual symptoms, underscoring realistic patient counselling.',
    },
    pathophysiology:
      'Eliminating a flow-limiting epicardial stenosis restores hyperaemic myocardial perfusion reserve during exertion, directly reducing demand-induced ischaemic pain.',
    clinicalManagementImplications:
      'ESC 2024 CCS guidelines integrate ISCHEMIA and ORBITA-2: optimal medical therapy remains foundational, while PCI is recommended to improve symptoms in patients with refractory angina OR intolerance/preference against escalating antianginal therapy when ischaemia is documented.',
    examinationPearl:
      'ISCHEMIA = no overall mortality advantage for routine PCI in stable non-LMCA CAD; ORBITA-2 = PCI genuinely beats placebo for angina relief when antianginals are minimised (especially with typical angina and low FFR).',
    commonExaminationTrap:
      'Telling patients that sham-controlled trials proved PCI has only a placebo effect on angina.',
    guidelineIds: ['esc-2024-ccs'],
    trialReferenceIds: ['trial-orbita-2'],
  }),

  buildAngioExpansionQuestion({
    num: 49,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Microvascular dysfunction & INOCA (CFR / IMR)',
    subcategory: 'Invasive Coronary Function Testing (CFT)',
    difficulty: 'Advanced',
    questionType: 'Endotype classification of ANOCA/INOCA',
    diagnosticTitle: 'Interpreting Combined FFR, CFR, and IMR in Structural Coronary Microvascular Dysfunction',
    clinicalVignette:
      'A 58-year-old woman with hypertension, diabetes, and exertional CCS class II angina undergoes coronary angiography showing non-obstructive (<25%) plaques. Invasive bolus thermodilution physiology in the LAD yields: FFR = 0.92, Coronary Flow Reserve (CFR) = 1.6, and Index of Microcirculatory Resistance (IMR) = 38 U. Intracoronary acetylcholine testing is negative for epicardial or microvascular spasm. Which INOCA/ANOCA endotype is diagnosed?',
    options: [
      'Structural coronary microvascular dysfunction (CMD) — normal FFR (>0.80) with impaired CFR (<2.0) and elevated hyperaemic microvascular resistance (IMR ≥25)',
      'Functional coronary microvascular dysfunction with normal IMR (<25) and elevated resting coronary blood flow',
      'Epicardial vasospastic angina',
      'Flow-limiting epicardial LAD atherosclerosis requiring drug-eluting stenting',
      'Completely normal coronary physiology (non-cardiac chest pain)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Per EAPCI 2020 INOCA consensus and ESC 2024 CCS guidelines (Class I recommendation for invasive CFT in persistent ANOCA/INOCA), normal epicardial conductance (FFR >0.80) combined with reduced CFR (<2.0 by thermodilution, or <2.5 by Doppler) and elevated hyperaemic microvascular resistance (IMR ≥25, or HMR ≥2.5) defines STRUCTURAL coronary microvascular dysfunction (arteriolar remodelling/rarefaction/capillary compression).',
    incorrectOptionExplanations: {
      '0': 'Correct — FFR >0.80 + CFR <2.0 + IMR ≥25 defines structural (endothelium-independent) coronary microvascular dysfunction.',
      '1': 'Functional CMD has low CFR (<2.0) WITH NORMAL hyperaemic IMR (<25), driven by elevated baseline resting flow (impaired autoregulation/nitric oxide).',
      '2': 'Acetylcholine testing was negative, ruling out epicardial vasospasm.',
      '3': 'FFR 0.92 definitively excludes flow-limiting epicardial CAD; stenting is contraindicated.',
      '4': 'Both CFR (1.6) and IMR (38) are markedly abnormal, establishing a definite cardiac ischaemic diagnosis.',
    },
    pathophysiology:
      'Hypertension and diabetes induce arteriolar medial hypertrophy, perivascular fibrosis, and capillary rarefaction, raising minimal hyperaemic resistance (high IMR) and blunting flow augmentation during exercise (low CFR).',
    clinicalManagementImplications:
      'CorMicA trial proved that stratified medical therapy guided by invasive CFT significantly improves angina and quality of life: for structural CMD, prioritise beta-blockers (nebivolol/carvedilol), ACEi/ARB, statins, ranolazine/trimetazidine, and aggressive risk factor control.',
    examinationPearl:
      'CFT cut-offs (thermodilution): FFR >0.80 (no epicardial CAD); CFR <2.0 (abnormal flow reserve); IMR ≥25 (high microvascular resistance = Structural CMD).',
    commonExaminationTrap:
      'Declaring a patient’s chest pain "non-cardiac" based solely on FFR 0.92 without measuring CFR, IMR, and acetylcholine vasoreactivity.',
    guidelineIds: ['eapci-2020-inoca-consensus', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 50,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Microvascular dysfunction & INOCA (CFR / IMR)',
    subcategory: 'Microvascular Spasm Diagnosis',
    difficulty: 'Advanced',
    questionType: 'Acetylcholine provocation interpretation',
    diagnosticTitle: 'Diagnosing Microvascular Coronary Spasm During Acetylcholine Provocation',
    clinicalVignette:
      'A 53-year-old woman with recurrent exertional and resting angina and normal epicardial coronary arteries undergoes intracoronary acetylcholine testing (100 mcg into the LCA). She immediately develops her exact typical angina and 2 mm horizontal ST-segment depression in V3–V6, yet simultaneous coronary angiography shows only 30% diffuse epicardial diameter reduction (well below 90%) with sluggish TIMI 2 contrast runoff. Symptoms and ST depression resolve promptly after intracoronary nitroglycerin. What is the diagnosis?',
    options: [
      'Coronary microvascular spasm (COVADIS criteria: ischaemic ECG changes + typical angina WITHOUT ≥90% epicardial vasoconstriction)',
      'Epicardial vasospastic angina',
      'Negative/normal acetylcholine provocation test',
      'False-positive test caused by systemic hypotension',
      'Acute iatrogenic left main dissection',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Per COVADIS and EAPCI 2020 INOCA consensus, microvascular spasm is diagnosed during intracoronary acetylcholine provocation when the patient develops BOTH (1) reproduction of usual angina AND (2) ischaemic ECG shifts (ST depression/elevation or new T-wave changes) in the ABSENCE of severe (≥90%) epicardial coronary constriction.',
    incorrectOptionExplanations: {
      '0': 'Correct — typical angina + ischaemic ECG shifts with <90% epicardial constriction defines coronary microvascular spasm.',
      '1': 'Epicardial vasospastic angina strictly requires ≥90% angiographic epicardial diameter reduction.',
      '2': 'Reproducing exact angina and 2 mm ST depression is a definitively positive microvascular spasm test.',
      '3': 'Isolated hypotension does not reproduce focal 2 mm ST depression with slow coronary runoff reversible with IC NTG.',
      '4': 'Dissection would show an intimal flap/contrast staining and would not resolve instantaneously with nitroglycerin.',
    },
    pathophysiology:
      'Endothelial dysfunction causes paradoxical acetylcholine-induced constriction of pre-arterioles and arterioles (<200 µm) invisible to standard angiography, manifesting as slow flow and subendocardial ischaemia.',
    clinicalManagementImplications:
      'Manage with calcium channel blockers (diltiazem/amlodipine), nicorandil, or ranolazine plus ACEi/statin; avoid non-selective beta-blockers (which may worsen vasospasm).',
    examinationPearl:
      'Acetylcholine test outcomes: ≥90% epicardial constriction + ECG + pain = Epicardial spasm; <90% epicardial constriction + ECG + pain = Microvascular spasm.',
    commonExaminationTrap:
      'Labeling an acetylcholine test "negative" simply because the epicardial vessels narrowed by only 30% while ignoring the patient’s chest pain and 2 mm ST depression.',
    guidelineIds: ['eapci-2020-inoca-consensus', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 51,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Microvascular dysfunction & INOCA (CFR / IMR)',
    subcategory: 'Functional vs Structural CMD',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Coronary haemodynamic endotyping',
    diagnosticTitle: 'Differentiating Functional CMD (Low CFR, Normal IMR) from Structural CMD (Low CFR, High IMR)',
    clinicalVignette:
      'Two patients with persistent ANOCA and FFR >0.90 undergo bolus thermodilution coronary function testing. Patient X has CFR 1.7 and IMR 16 U (short resting mean transit time Tmn_rest = 0.45 s, normal hyperaemic Tmn_hyp = 0.26 s). Patient Y has CFR 1.7 and IMR 36 U (normal Tmn_rest = 1.05 s, prolonged Tmn_hyp = 0.62 s). How do their underlying physiological mechanisms differ?',
    options: [
      'Patient X has Functional CMD driven by elevated resting coronary flow/impaired autoregulation (normal maximal hyperaemic resistance), whereas Patient Y has Structural CMD driven by impaired maximal hyperaemic vasodilatation and elevated microvascular resistance',
      'Patient X has Structural CMD and Patient Y has completely normal coronary flow',
      'Both patients have identical structural arteriolar fibrosis because both have CFR 1.7',
      'Patient X has severe epicardial LAD occlusion missed by FFR',
      'IMR is calculated purely from resting transit time without hyperaemia',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CFR = Tmn_rest / Tmn_hyp. Because CFR is a ratio, it can drop below 2.0 via TWO distinct mechanisms: (1) Functional CMD (Patient X: normal hyperaemic IMR <25, low resting tone/high resting flow -> short Tmn_rest, often driven by NO synthase dysregulation and higher myocardial oxygen demand at rest) and (2) Structural CMD (Patient Y: elevated hyperaemic IMR ≥25 -> prolonged Tmn_hyp due to arteriolar hypertrophy, capillary rarefaction, or fibrosis). Both endotypes carry increased angina and adverse cardiovascular prognosis.',
    incorrectOptionExplanations: {
      '0': 'Correct — Patient X has high resting flow with normal IMR (<25, Functional CMD); Patient Y has high hyperaemic resistance (IMR ≥25, Structural CMD).',
      '1': 'IMR 36 U is severely abnormal (structural CMD), not normal.',
      '2': 'Identical CFR values mask distinct microvascular phenotypes unless IMR/HMR is measured simultaneously.',
      '3': 'Both patients have FFR >0.90, excluding flow-limiting epicardial CAD.',
      '4': 'IMR = Pd_hyp × Tmn_hyp and is strictly measured at maximal hyperaemia (unlike resting baseline resistance).',
    },
    pathophysiology:
      'Measuring both CFR and IMR separates resting autoregulatory vasodilatation (functional CMD) from fixed structural microvascular obliteration (structural CMD).',
    clinicalManagementImplications:
      'In functional CMD, reducing resting myocardial oxygen demand (e.g., beta-blockers, ivabradine) and optimising endothelial health are key; in structural CMD, anti-remodelling therapy (ACEi/ARB, statins) plus anti-ischaemic agents target elevated microvascular resistance.',
    examinationPearl:
      'Low CFR + Normal IMR (<25) = Functional CMD (high resting flow); Low CFR + High IMR (≥25) = Structural CMD (fixed high hyperaemic resistance).',
    commonExaminationTrap:
      'Assuming normal IMR (<25) rules out coronary microvascular dysfunction when CFR is <2.0.',
    guidelineIds: ['eapci-2020-inoca-consensus', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 52,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Microvascular dysfunction & INOCA (CFR / IMR)',
    subcategory: 'IMR Prognosis in Acute STEMI',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Post-PCI microvascular risk stratification',
    diagnosticTitle: 'Prognostic Meaning of Severely Elevated Post-Primary PCI IMR (>40 U) in STEMI',
    clinicalVignette:
      'After successful primary PCI (TIMI 3 flow, optimal stent expansion) of a proximal LAD occlusion in an anterior STEMI, the operator measures the Index of Microcirculatory Resistance (IMR) in the infarct artery and obtains 54 U. What does a post-primary PCI IMR >40 U independently predict?',
    options: [
      'Extensive microvascular obstruction (MVO) on CMR, larger final infarct size, adverse LV remodelling, and significantly higher risk of death or heart failure hospitalisation',
      'Complete absence of myocardial necrosis and guaranteed LVEF recovery to >60%',
      'Isolated epicardial stent under-expansion without microvascular injury',
      'False elevation because IMR is strictly dependent on epicardial stenosis severity',
      'Immediate need for emergency CABG of the LAD',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A post-primary PCI IMR >40 U in STEMI is a powerful, validated, quantitative invasive marker of severe coronary microvascular injury/obstruction (MVO) and intramyocardial haemorrhage on CMR, independently predicting impaired LV functional recovery, adverse remodelling, heart failure hospitalisation, and all-cause mortality—even when epicardial angiographic TIMI 3 flow is achieved.',
    incorrectOptionExplanations: {
      '0': 'Correct — IMR >40 U post-STEMI strongly correlates with CMR microvascular obstruction, larger infarct size, and higher death/HF hospitalisation.',
      '1': 'High IMR (>40) predicts poor myocardial salvage and adverse remodelling, the opposite of full recovery.',
      '2': 'IMR specifically interrogates microvascular resistance distal to the pressure/temperature sensor; when epicardial FFR is normal post-stenting, high IMR reflects microvascular obstruction.',
      '3': 'Unlike CFR, IMR (particularly Yong’s corrected IMR when stenosis exists) is largely independent of epicardial vessel status and haemodynamic loading.',
      '4': 'CABG cannot relieve microvascular obstruction in an already patent stented epicardial artery.',
    },
    pathophysiology:
      'Ischaemia-reperfusion injury, distal thrombus showering, endothelial cell blebbing, and intramyocardial haemorrhage compress microvessels, driving hyperaemic resistance >40 U.',
    clinicalManagementImplications:
      'Patients with post-STEMI IMR >40 U warrant intensive guideline-directed anti-remodelling HF therapy (ARNI/ACEi, beta-blocker, MRA, SGLT2i) and close post-MI surveillance.',
    examinationPearl:
      'IMR cut-offs: Stable ANOCA CMD ≥ 25 U | Post-STEMI severe microvascular obstruction & high death/HF risk > 40 U.',
    commonExaminationTrap:
      'Confusing the stable ANOCA CMD threshold (≥25 U) with the high-risk post-STEMI MVO prognostic threshold (>40 U).',
    guidelineIds: ['eapci-2020-inoca-consensus', 'esc-2023-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 53,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Intracoronary imaging (IVUS & OCT)',
    subcategory: 'IVUS vs OCT Physics & Selection',
    difficulty: 'Foundation',
    questionType: 'Imaging modality comparison',
    diagnosticTitle: 'Choosing Between IVUS and OCT in Aorto-Ostial Lesions and Severe Renal Impairment',
    clinicalVignette:
      'A 74-year-old man with stage 4 chronic kidney disease (eGFR 22 mL/min/1.73 m²) requires complex PCI of an aorto-ostial left main coronary artery (LMCA) stenosis. You need intracoronary imaging to measure true reference vessel size (external elastic lamina diameter) and guide stent placement without worsening renal failure. Which modality is clearly preferred and why?',
    options: [
      'IVUS — it requires ZERO contrast flushing, penetrates deeply (4–8 mm) to visualise the external elastic lamina (EEL) in large LMCA vessels, and reliably images aorto-ostial lesions without blood-clearance artefact',
      'OCT — it requires no contrast and penetrates 10 mm through lipid-rich plaque to visualise the adventitia',
      'OCT — it is uniquely superior at the exact aorto-ostial junction because blood never interferes with near-infrared light',
      'IVUS — it has 10-fold higher axial resolution (10 µm) than OCT (150 µm)',
      'Neither modality is indicated for left main PCI under ESC 2024 guidelines',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'IVUS uses high-frequency ultrasound (20–60 MHz), requires NO contrast media (ideal in CKD eGFR 22), penetrates 4–8 mm deep (allowing full EEL-to-EEL sizing in large 4.5–5.5 mm left main stems), and does not require blood clearance (making it far superior for true aorto-ostial LMCA/RCA lesions where contrast cannot clear aortic blood). By contrast, OCT uses near-infrared light with ~10× higher axial resolution (10–20 µm vs 100–150 µm for IVUS) but requires contrast/dextran blood clearance and has shallow penetration (1–2 mm).',
    incorrectOptionExplanations: {
      '0': 'Correct — IVUS needs zero contrast, images aorto-ostial junctions reliably without blood clearing, and penetrates deeply to the EEL in large LMCA stems.',
      '1': 'OCT requires contrast (or low-molecular-weight dextran) flushing to displace blood and only penetrates ~1–2 mm (blocked by lipid/red thrombus).',
      '2': 'Blood scatters near-infrared light completely, making true aorto-ostial OCT imaging technically difficult due to aortic blood mixing.',
      '3': 'The resolution comparison is reversed: OCT has ~10× higher axial resolution (10–20 µm) than IVUS (100–150 µm).',
      '4': 'ESC 2024 CCS assigns a Class I (LOE A) recommendation for intracoronary imaging (IVUS or OCT) to guide complex PCI, explicitly including left main, true bifurcations, and long lesions!',
    },
    pathophysiology:
      'Ultrasound waves traverse red blood cells effortlessly with deep tissue penetration, whereas near-infrared light requires optically transparent blood clearance to achieve histological-grade superficial resolution.',
    clinicalManagementImplications:
      'Choose IVUS for: CKD/contrast-sparing, aorto-ostial LMCA/RCA, large vessels (>4.5 mm), and deep EEL sizing. Choose OCT for: calcium thickness quantification, stent failure/neoatherosclerosis, plaque erosion/TCFA, and subtle edge dissections.',
    examinationPearl:
      'IVUS = Zero contrast, Deep penetration (EEL), Aorto-ostial & Large LMCA. OCT = 10× Resolution (10–20 µm), Calcium thickness, Plaque erosion/TCFA, Stent failure.',
    commonExaminationTrap:
      'Selecting OCT for an aorto-ostial LMCA lesion in a patient with severe stage 4 CKD.',
    guidelineIds: ['eapci-2018-intracoronary-imaging-p1', 'esc-2024-ccs'],
    trialReferenceIds: ['trial-renovate-complex-pci'],
  }),

  buildAngioExpansionQuestion({
    num: 54,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Intracoronary imaging (IVUS & OCT)',
    subcategory: 'Landmark Intracoronary Imaging Trials',
    difficulty: 'Advanced',
    questionType: 'Evidence synthesis (RENOVATE-COMPLEX-PCI, OCTOBER, ILUMIEN IV)',
    diagnosticTitle: 'ESC 2024 Class I Upgrade for Intravascular Imaging-Guided Complex PCI',
    clinicalVignette:
      'A 65-year-old man undergoes complex PCI for a long (42 mm), severely calcified true bifurcation lesion of the proximal LAD/D1. Based on RENOVATE-COMPLEX-PCI, OCTOBER, ULTIMATE, IVUS-XPL, and the 2024 ESC Chronic Coronary Syndromes Guidelines, what is the class of recommendation for intravascular imaging (IVUS or OCT) guidance during complex PCI?',
    options: [
      'Class I (Level of Evidence A) — intravascular imaging guidance is recommended to reduce target vessel failure, cardiac death, target-vessel MI, and stent thrombosis in anatomically complex lesions (left main, true bifurcations, long lesions)',
      'Class III — randomised trials showed no reduction in target vessel failure or stent thrombosis',
      'Class IIb — restricted solely to patients with prior failed CABG',
      'Class I for IVUS only; OCT was shown harmful in complex bifurcations in the OCTOBER trial',
      'Class IIb because angiography alone achieves identical minimum stent area',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Driven by RENOVATE-COMPLEX-PCI (36% reduction in target vessel failure across complex CAD), OCTOBER (30% reduction in 2-year MACE in complex bifurcations with OCT), ULTIMATE, IVUS-XPL, and large updated meta-analyses (including lower stent thrombosis in ILUMIEN IV), the 2024 ESC CCS Guidelines upgraded intravascular imaging (IVUS or OCT) to Class I (LOE A) when performing PCI on anatomically complex lesions—specifically left main stem, true bifurcations, and long lesions.',
    incorrectOptionExplanations: {
      '0': 'Correct — ESC 2024 CCS upgraded IVUS/OCT guidance in complex PCI (LMCA, true bifurcations, long lesions) to Class I, LOE A.',
      '1': 'Multiple large RCTs and network meta-analyses proved robust reductions in TVF, cardiac death, target-vessel MI, and stent thrombosis.',
      '2': 'Complex native coronary PCI (LMCA, true bifurcations, long lesions) carries a full Class I LOE A recommendation.',
      '3': 'OCTOBER specifically demonstrated that OCT-guided complex bifurcation PCI significantly reduced 2-year MACE compared with angiography guidance (10.1% vs 14.1%).',
      '4': 'Imaging guidance consistently achieves significantly larger MSA and catches major under-expansion/edge dissections invisible on angiography.',
    },
    pathophysiology:
      'Direct tomographic cross-sectional sizing eliminates angiographic foreshortening and diffuse-reference underestimation, enabling larger stent sizing, verified calcium fracture, and complete expansion.',
    clinicalManagementImplications:
      'Use a standardised protocol (such as MLD MAX for OCT: Morphology, Length, Diameter -> Medial dissection, Apposition, Expansion) to ensure imaging actively alters and optimises PCI execution.',
    examinationPearl:
      'ESC 2024 CCS landmark upgrade: IVUS or OCT in complex PCI (LMCA, true bifurcations, long lesions) = Class I, LOE A (RENOVATE-COMPLEX-PCI, OCTOBER, ULTIMATE, IVUS-XPL, ILUMIEN IV).',
    commonExaminationTrap:
      'Citing older 2018 Class IIa guidance instead of the upgraded 2024 Class I LOE A recommendation for complex PCI imaging.',
    guidelineIds: ['esc-2024-ccs', 'eapci-2018-intracoronary-imaging-p1'],
    trialReferenceIds: ['trial-renovate-complex-pci', 'trial-october', 'trial-ilumien-iv', 'trial-ultimate'],
  }),

  buildAngioExpansionQuestion({
    num: 55,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Intracoronary imaging (IVUS & OCT)',
    subcategory: 'Tissue Characterisation on OCT vs IVUS',
    difficulty: 'Advanced',
    questionType: 'Plaque morphology interpretation',
    diagnosticTitle: 'Differentiating Calcium, Lipid Pool, and Red vs White Thrombus on OCT',
    clinicalVignette:
      'During OCT pullback of an ACS culprit lesion, you inspect three adjacent cross-sections: Frame 1 shows a well-delineated, signal-poor region with sharp borders and minimal back-shadowing (allowing measurement of its 0.7 mm thickness); Frame 2 shows a signal-poor region with diffuse, poorly demarcated borders and strong signal attenuation; Frame 3 shows a protruding luminal mass with high backscattering and intense signal-free shadowing behind it. What do Frames 1, 2, and 3 represent?',
    options: [
      'Frame 1 = Calcified plaque; Frame 2 = Lipid-rich necrotic core; Frame 3 = Red (erythrocyte-rich) thrombus',
      'Frame 1 = Lipid-rich plaque; Frame 2 = Calcified plaque; Frame 3 = White (platelet-rich) thrombus',
      'Frame 1 = Red thrombus; Frame 2 = Fibrous plaque; Frame 3 = Calcified plaque',
      'Frame 1 = Fibrous plaque; Frame 2 = Stent strut; Frame 3 = Guidewire artefact',
      'Frame 1 = Calcified plaque; Frame 2 = Normal three-layer media; Frame 3 = White (platelet-rich) thrombus',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'On OCT: (1) Calcium is signal-poor/heterogeneous with SHARP, clearly delineated borders (unlike IVUS where calcium casts a dense acoustic shadow hiding thickness, OCT penetrates calcium so thickness can be measured!). (2) Lipid-rich plaque is signal-poor with DIFFUSE, ill-defined borders and high attenuation. (3) Red (RBC-rich) thrombus is highly backscattering with strong signal attenuation/shadowing behind it, whereas White (platelet-rich) thrombus is homogeneous with low attenuation (minimal shadowing).',
    incorrectOptionExplanations: {
      '0': 'Correct — sharp borders = calcium; diffuse borders + attenuation = lipid; protruding mass with heavy shadowing = red thrombus.',
      '1': 'Calcium has sharp borders (not diffuse), and white thrombus causes minimal shadowing compared with red thrombus.',
      '2': 'Fibrous plaque is bright (signal-rich) and homogeneous, not signal-poor with diffuse attenuation.',
      '3': 'Metallic stent struts create bright thin specular reflections with narrow radial shadows along the circumference, not broad tissue plaques.',
      '4': 'White (platelet-rich) thrombus produces low signal attenuation/shadowing, whereas red (RBC-rich) thrombus produces dense shadowing.',
    },
    pathophysiology:
      'Near-infrared optical scattering differs dramatically between crystalline calcium (low attenuation, sharp acoustic/optical impedance edge), lipid droplets (high scattering/attenuation), and red blood cells (extreme optical attenuation).',
    clinicalManagementImplications:
      'Measuring calcium thickness (>0.5 mm) on OCT directly guides whether conventional NC balloons suffice or dedicated calcium fracture (IVL/atherectomy) is mandatory before stenting.',
    examinationPearl:
      'OCT tissue cheat sheet: Fibrous = Bright homogeneous | Lipid = Dark DIFFUSE edges | Calcium = Dark SHARP edges (thickness visible!) | Red thrombus = Heavy shadow | White thrombus = Minimal shadow.',
    commonExaminationTrap:
      'Thinking OCT cannot measure calcium thickness (that limitation belongs to IVUS acoustic shadowing, not OCT!).',
    guidelineIds: ['eapci-2019-intracoronary-imaging-p2'],
  }),

  buildAngioExpansionQuestion({
    num: 56,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Intracoronary imaging (IVUS & OCT)',
    subcategory: 'Left Main IVUS Cut-Offs',
    difficulty: 'Advanced',
    questionType: 'Anatomical threshold for LMCA revascularisation',
    diagnosticTitle: 'IVUS Minimum Lumen Area (MLA) Thresholds for Deferring vs Revascularising Intermediate Left Main Disease',
    clinicalVignette:
      'A 63-year-old European man with exertional dyspnoea has an angiographically ambiguous 45% distal left main stenosis with no significant downstream LAD or LCx disease. IVUS pullback from LAD into the aorta demonstrates a minimum lumen area (MLA) of 6.8 mm² inside the distal LMCA (reference vessel EEL area 18.5 mm²). Based on the LITRO study and EAPCI 2019 consensus, what is the safest evidence-based decision?',
    options: [
      'Defer left main revascularisation and treat with intensive optimal medical therapy (IVUS MLA ≥6.0 mm² safely correlates with FFR >0.80 in Western cohorts)',
      'Proceed immediately to emergency CABG because any LMCA MLA <9.0 mm² is critically ischaemic',
      'Perform immediate two-stent DK-Crush PCI of the distal LMCA',
      'Use a 4.0 mm² cut-off to defer all Western LMCA lesions regardless of patient body size',
      'Perform rotational atherectomy to enlarge the 6.8 mm² lumen without stenting',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the prospective multicentre LITRO study (and EAPCI 2019 consensus), deferring revascularisation of an intermediate LMCA stenosis with an IVUS MLA ≥6.0 mm² yielded excellent 2-year cardiac death-free survival (97.7%) equivalent to revascularised patients. In general, MLA <4.5 mm² strongly indicates ischaemia requiring revascularisation, MLA ≥6.0 mm² supports safe deferral, and the grey zone (4.5–6.0 mm², especially in smaller-stature/Asian cohorts) warrants functional confirmation with FFR/iFR.',
    incorrectOptionExplanations: {
      '0': 'Correct — LITRO and EAPCI consensus validate safe deferral of intermediate LMCA stenoses when IVUS MLA is ≥6.0 mm².',
      '1': 'An MLA of 6.8 mm² is well above the 6.0 mm² deferral threshold; unnecessary LMCA revascularisation exposes the patient to procedural risk.',
      '2': 'Stenting a non-ischaemic distal LMCA carries lifelong stent thrombosis/restenosis risk without clinical benefit.',
      '3': '4.0 mm² is far too low for Western LMCA deferral (4.5 mm² is the lower ischaemic threshold; 4.5–6.0 mm² is the grey zone requiring FFR/iFR).',
      '4': 'Atherectomy without indication in a non-ischaemic LMCA is dangerous and contraindicated.',
    },
    pathophysiology:
      'Because the left main subtends >75% of left ventricular myocardial mass, its ischaemic anatomical MLA cut-off (4.5–6.0 mm²) is far larger than non-LMCA epicardial vessels (where IVUS MLA has poor positive predictive value and should NOT replace FFR/iFR).',
    clinicalManagementImplications:
      'Crucial board distinction: IVUS MLA is validated for deferral/intervention ONLY in the LEFT MAIN stem (≥6.0 mm² defer, <4.5 mm² treat, 4.5–6.0 mm² check FFR); in NON-LMCA vessels, use FFR/iFR rather than IVUS MLA to decide whether to revascularise!',
    examinationPearl:
      'LMCA IVUS MLA zones: <4.5 mm² = Revascularise | 4.5–6.0 mm² = Grey zone (do FFR/iFR) | ≥6.0 mm² = Safe to Defer (LITRO). Non-LMCA = use FFR/iFR, NOT IVUS MLA!',
    commonExaminationTrap:
      'Using an IVUS MLA <4.0 mm² in a mid-RCA or mid-LAD to justify PCI without physiological testing (high false-positive rate in non-LMCA vessels).',
    guidelineIds: ['eapci-2019-intracoronary-imaging-p2', 'esc-2024-ccs'],
  }),
];
