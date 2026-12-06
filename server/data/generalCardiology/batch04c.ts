/**
 * Phase 7A General Cardiology Question Bank — Batch 4C (GC-0176 to GC-0188)
 * Categories: Advanced Cardiac Imaging (2), Interventional Cardiology (3),
 * Preventive Cardiology & Dyslipidaemia (3), Hypertension (2),
 * Pulmonary Hypertension (2), Adult Congenital Heart Disease (1).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_04C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0176',
    batchId: 'phase-7a-batch-04',
    title: 'Macrocyclic Group II gadolinium contrast safety in advanced CKD undergoing cardiac MRI',
    category: 'Advanced cardiac imaging',
    subcategory: 'Cardiac MRI contrast safety — ACR/NKF Group II GBCA guidelines',
    learningObjective: 'Apply the 2021 ACR/NKF consensus on gadolinium-based contrast agents in severe CKD, distinguishing safe Group II macrocyclic agents from contraindicated Group I linear chelates.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old man with unexplained ventricular tachycardia and CKD stage 4 (eGFR 22 mL/min/1.73 m^2) referred for contrast-enhanced cardiac MRI.',
    medicalHistory: 'Diabetic nephropathy (stable eGFR 22 mL/min/1.73 m^2, not on dialysis), non-ischaemic LVEF 42%, and symptomatic monomorphic VT requiring LGE scar characterisation to differentiate cardiac sarcoidosis, myocarditis, and arrhythmogenic cardiomyopathy before ablation/ICD decisions.',
    clinicalExamination: 'BP 128/76 mmHg, HR 66 bpm regular, clinically euvolaemic, no peripheral oedema.',
    clinicalVignette:
      'A 64-year-old man with stable CKD stage 4 (eGFR 22 mL/min/1.73 m^2, non-dialysis) and recurrent monomorphic ventricular tachycardia requires contrast-enhanced late gadolinium enhancement (LGE) cardiac MRI to distinguish cardiac sarcoidosis from scar-related cardiomyopathy before definitive therapy. A junior doctor advises cancelling the contrast scan altogether due to fear of nephrogenic systemic fibrosis (NSF), or inserting a temporary femoral dialysis catheter solely to clear the gadolinium. Under the 2021 ACR/NKF Consensus Statements on Intravenous Gadolinium-Based Contrast Media in Kidney Disease, what is the most appropriate evidence-based approach?',
    investigations: [
      { label: 'Renal function', value: 'Stable CKD stage 4 (eGFR 22 mL/min/1.73 m^2, not dialysis-dependent)', abnormal: true },
      { label: 'Clinical indication', value: 'Recurrent monomorphic VT requiring LGE tissue characterisation to guide ablation/immunosuppression', abnormal: true },
    ],
    options: [
      'Proceed with clinically indicated contrast-enhanced cardiac MRI using a standard-dose ACR Group II macrocyclic gadolinium-based contrast agent (e.g., gadobutrol, gadoterate meglumine, or gadoteridol), because Group II GBCAs carry an exceedingly low (<0.07%) risk of NSF even at eGFR <30 mL/min — neither cancelling a high-value diagnostic CMR nor initiating prophylactic haemodialysis is indicated, whereas Group I linear GBCAs remain strictly contraindicated',
      'Refuse all gadolinium contrast permanently in any patient with eGFR <45 mL/min/1.73 m^2 regardless of chelate class',
      'Administer a Group I linear GBCA (gadodiamide) at double dose because linear agents have higher thermodynamic stability than macrocyclic agents',
      'Insert a temporary central venous haemodialysis catheter immediately after Group II macrocyclic GBCA administration to prevent NSF',
      'Pre-treat with oral N-acetylcysteine and intravenous sodium bicarbonate to prevent gadolinium-induced NSF',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Historically, unconfounded cases of nephrogenic systemic fibrosis (NSF) occurred almost exclusively following unstable ACR GROUP I LINEAR gadolinium-based contrast agents (gadodiamide, gadopentetate dimeglumine, gadoversetamide) which dissociate and release free Gd3+ ions in patients with severe CKD/AKI. By contrast, ACR GROUP II agents (macrocyclic chelates: gadobutrol, gadoterate meglumine, gadoteridol, plus high-stability gadobenate) tightly cage Gd3+ with virtually zero unconfounded NSF risk (<0.07% upper bound across thousands of Stage 4–5 CKD patients!). Consequently, the 2021 ACR/NKF Consensus Statements explicitly state that: (1) The harm of withholding a clinically indicated Group II GBCA-enhanced MRI far outweighs the near-zero risk of NSF even in CKD stage 4–5 (eGFR <30) or dialysis; (2) Prophylactic initiation or urgent timing of haemodialysis solely to clear Group II GBCAs is NOT recommended; (3) Group I GBCAs remain strictly contraindicated in AKI or eGFR <30 mL/min.',
    incorrectOptionExplanations: {
      '1': 'Blanket denial of high-value LGE cardiac MRI at eGFR <45 mL/min reflects outdated pre-macrocyclic dogma and deprives CKD patients of vital diagnostic/prognostic care.',
      '2': 'Group I linear chelates (gadodiamide) have the LOWEST kinetic stability and caused the overwhelming majority of NSF cases — they are strictly contraindicated in eGFR <30 mL/min!',
      '3': 'Inserting a dialysis catheter solely to clear a Group II GBCA carries substantial catheter/haemodialysis morbidity without proven NSF benefit (ACR/NKF explicitly recommends against initiating dialysis for GBCA clearance).',
      '4': 'N-acetylcysteine and bicarbonate have zero role in preventing NSF (and are no longer recommended even for iodinated contrast AKI).',
    },
    pathophysiology:
      'Macrocyclic Group II chelates enclose trivalent gadolinium inside a rigid pre-organised ring cavity with extremely high kinetic stability, preventing transmetallation and free Gd3+ deposition in dermal fibroblasts even when renal excretion half-life is prolonged.',
    clinicalReasoning:
      'Memorise the 2021 ACR/NKF GBCA rule: Group I linear (gadodiamide, gadopentetate) = CONTRAINDICATED in eGFR <30/AKI; Group II macrocyclic (gadobutrol, gadoterate, gadoteridol) = SAFE at standard dose even in eGFR <30/dialysis when clinically indicated — NO need to cancel vital CMR and NO need to initiate dialysis!',
    clinicalManagementImplications:
      'Confirm the MRI department uses an ACR Group II macrocyclic agent at standard lowest diagnostic dose (0.1–0.15 mmol/kg), avoid unnecessary repeat short-interval dosing, and proceed promptly with diagnostic LGE CMR.',
    examinationPearl:
      'ACR/NKF 2021 GBCA rule: Group II MACROCYCLIC gadolinium (gadobutrol/gadoterate/gadoteridol) has near-zero NSF risk even at eGFR <30 mL/min -> DO NOT cancel vital CMR and DO NOT start dialysis! Group I linear = contraindicated!',
    commonExaminationTrap:
      'Cancelling a life-changing cardiac MRI in CKD stage 4 or demanding emergency post-MRI haemodialysis when using a Group II macrocyclic contrast agent.',
    guidelineIds: [
      { id: 'acr-nkf-2021-gbca-kidney', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0177',
    batchId: 'phase-7a-batch-04',
    title: 'Pre-TAVI ECG-gated cardiac CT annular sizing and coronary ostial obstruction risk',
    category: 'Advanced cardiac imaging',
    subcategory: 'Structural cardiac CT — pre-TAVI annular phasing and coronary height assessment',
    learningObjective: 'Select mid-systolic ECG-gated CT phasing for true maximal aortic annulus sizing and identify anatomical predictors of acute coronary artery obstruction during TAVI.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 105,
    patientDemographics: '81-year-old woman with severe symptomatic calcific aortic stenosis undergoing pre-TAVI multiphasic cardiac and iliofemoral CT angiography.',
    medicalHistory: 'Small body habitus (BSA 1.56 m^2), severe tricuspid calcific AS (AVA 0.65 cm^2, mean gradient 52 mmHg), STS risk score 5.4%.',
    clinicalExamination: 'BP 126/72 mmHg, HR 72 bpm regular, slow-rising pulse, absent A2, harsh late-peaking systolic murmur.',
    clinicalVignette:
      'An 81-year-old woman with severe symptomatic aortic stenosis undergoes multiphasic ECG-gated pre-TAVI CT angiography. Measurements of the virtual basal ring (aortic annulus) at end-diastole (75% R-R) show an area of 348 mm^2, whereas mid-systolic reconstruction (30–40% R-R) shows an area of 392 mm^2. Additionally, CT demonstrates a bulky calcified left coronary cusp (leaflet length 14.5 mm), a left main coronary ostium height of 8.4 mm above the annular plane, and narrow sinuses of Valsalva measuring 26.5 mm in diameter. Under the SCCT Pre-TAVI CT Expert Consensus, which sizing phase and procedural hazard assessment are correct?',
    investigations: [
      { label: 'Aortic annulus phasing (multiphasic CT)', value: 'End-diastolic (75% R-R) area 348 mm^2 vs mid-systolic (30–40% R-R) area 392 mm^2', abnormal: true },
      { label: 'Coronary root anatomy on CT', value: 'Left main ostial height 8.4 mm (<10 mm), sinus of Valsalva diameter 26.5 mm (<30 mm), bulky 14.5 mm left coronary cusp', abnormal: true },
    ],
    options: [
      'Size the TAVI valve strictly on end-diastolic (75% R-R) images to minimise prosthesis size, and reassure the Heart Team that a left main height of 8.4 mm carries negligible risk of coronary occlusion',
      'Size the aortic annulus using SYSTOLIC (30–40% R-R) reconstruction (392 mm^2, when conformational expansion reaches its maximum, preventing valve undersizing, paravalvular leak, and embolisation), AND flag HIGH RISK OF ACUTE LEFT MAIN CORONARY OBSTRUCTION (ostial height <10–12 mm, narrow sinus of Valsalva <30 mm, and bulky leaflet length > ostial height) requiring Heart Team consideration of SAVR, upfront chimney/snorkel coronary wire-stent protection, or BASILICA leaflet laceration',
      'Use non-gated standard chest CT axial diameters to select valve size because annular shape is perfectly circular throughout the cardiac cycle',
      'Choose an aggressively oversized balloon-expandable valve (>25% area oversizing) to crush the bulky calcified left leaflet flat against the narrow 26.5 mm sinus wall',
      'Coronary ostial obstruction during TAVI is exclusively a risk of right coronary height <20 mm and does not occur with the left main coronary artery',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Under the 2019 SCCT Expert Consensus on CT Imaging before TAVI, TWO technical pearls directly prevent lethal procedural complications: (1) SYSTOLIC ANNULAR SIZING (30–40% R-R phase): The aortic annulus is elliptical in diastole and becomes rounder with a larger cross-sectional area/perimeter during mid-systole; sizing on diastolic frames systematically UNDERSIZES the prosthesis, increasing paravalvular regurgitation and valve embolisation! (2) CORONARY OBSTRUCTION RISK: Acute coronary ostial occlusion (carrying ~40–50% mortality!) occurs when a bulky native (or prior bioprosthetic) calcified leaflet is pushed outward by the TAVI frame across a low coronary ostium inside a narrow aortic sinus. Classic CT red flags are: coronary ostial height <10–12 mm (especially left main <10 mm), narrow sinus of Valsalva diameter <30 mm (or virtual transcatheter valve-to-coronary distance [VTC] <4 mm in valve-in-valve!), and native leaflet length exceeding the ostial height. Identifying this on pre-TAVI CT prompts Heart Team evaluation for SAVR, upfront coronary protection (guidewire + undeployed stent / chimney stenting), or BASILICA intentional transcatheter leaflet laceration.',
    incorrectOptionExplanations: {
      '0': 'Diastolic sizing underestimates maximal annular area (risking paravalvular leak/embolisation), and a left main height of 8.4 mm inside a 26.5 mm sinus with a 14.5 mm calcified leaflet is a classic high-risk setup for fatal acute left main occlusion!',
      '2': 'The aortic annulus is oval/elliptical and moves dynamically; ECG-gated 3D multiplanar double-oblique systolic reconstruction is mandatory.',
      '3': 'Aggressive >20–25% balloon-expandable oversizing against bulky calcification and a narrow 26.5 mm sinus risks BOTH catastrophic annular rupture AND left main coronary occlusion!',
      '4': 'Over 80% of TAVI coronary occlusions involve the LEFT MAIN coronary artery (which typically sits lower than the RCA) and carry extremely high mortality.',
    },
    pathophysiology:
      'During ventricular systole, aortic root pressurisation expands the basal ring into a more circular maximal area; deploying a radial TAVI frame displaces bulky calcified leaflets laterally, sealing off a low coronary ostium when sinus of Valsalva clearance is <30 mm.',
    clinicalReasoning:
      'Remember the 3 key pre-TAVI CT measurements: (1) Size the virtual basal ring in MID-SYSTOLE (30–40% R-R — largest area/perimeter!); (2) Flag acute coronary obstruction risk: LM height <10 mm + Sinus of Valsalva <30 mm + leaflet length > height (or VTC <4 mm in valve-in-valve) -> SAVR / coronary protection / BASILICA; (3) Check LVOT calcium (annular rupture risk) & iliofemoral minimal lumen diameter (>=5.5–6.0 mm for transfemoral access).',
    clinicalManagementImplications:
      'Review the CT dataset with the multidisciplinary Heart Valve Team to decide between SAVR versus protected transfemoral TAVI with BASILICA leaflet modification or pre-positioned left main guidewire/stent.',
    examinationPearl:
      'Pre-TAVI CT rules (SCCT): Size aortic annulus in MID-SYSTOLE (30–40% R-R = largest)! Acute LM occlusion red flags = coronary height <10–12 mm + sinus of Valsalva <30 mm + bulky leaflet > ostial height (or ViV VTC <4 mm) -> SAVR / protection / BASILICA!',
    commonExaminationTrap:
      'Sizing the TAVI annulus in diastole (causing undersizing/PVL) or overlooking a low 8.4 mm left main height inside a narrow 26.5 mm sinus.',
    guidelineIds: [
      { id: 'scct-2019-tavi-ct-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0178',
    batchId: 'phase-7a-batch-04',
    title: 'Default transradial vascular access and patent haemostasis in acute coronary syndromes',
    category: 'Interventional cardiology',
    subcategory: 'Vascular access strategy — radial-first approach and complication prevention',
    learningObjective: 'Select transradial access as the Class I, Level A default strategy for ACS/PCI to reduce major bleeding and mortality, and apply patent haemostasis to preserve radial artery patency.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '70-year-old woman presenting with high-risk NSTEMI scheduled for early invasive coronary angiography and PCI.',
    medicalHistory: 'Hypertension, obesity (BMI 35.2 kg/m^2), CKD stage 3a, taking aspirin, prasugrel, and fondaparinux. Palpable bilateral radial and femoral pulses.',
    clinicalExamination: 'BP 142/84 mmHg, HR 78 bpm, strong bounding bilateral radial pulses, normal Allen/Barbeau waveform.',
    clinicalVignette:
      'A 70-year-old obese woman (BMI 35.2 kg/m^2) with high-risk NSTEMI on dual antiplatelet therapy and parenteral anticoagulation is brought to the catheterisation laboratory for early coronary angiography and likely PCI. Both radial and femoral pulses are easily palpable. Under the 2023 ESC ACS Guidelines and 2021 ACC/AHA/SCAI Coronary Revascularisation Guidelines, which arterial access strategy is Class I, Level A recommended, and what post-procedural technique minimises late radial artery occlusion?',
    investigations: [
      { label: 'Patient bleeding risk profile', value: 'Age 70, female sex, BMI 35.2 kg/m^2, CKD stage 3a, on potent DAPT + anticoagulation', abnormal: true },
      { label: 'Peripheral vascular exam', value: 'Strong bilateral radial pulses; no dialysis AV fistula', abnormal: false },
    ],
    options: [
      'Routine transfemoral access without ultrasound guidance because femoral access has lower bleeding and mortality rates than radial access in ACS',
      'Routine brachial artery cut-down access to avoid radial spasm',
      'Transradial access as the Class I, Level A standard default strategy (proven across MATRIX, RIVAL, and RIFLE-STEACS to significantly reduce major access-site bleeding, vascular complications, and all-cause mortality in ACS), combined with adequate anticoagulation (UFH >=5,000 U) and non-occlusive "patent haemostasis" band compression post-procedure to prevent radial artery occlusion',
      'Transradial access using maximally tight occlusive wrist compression for 12 hours to ensure zero oozing regardless of distal plethysmography',
      'Avoid radial access in all women and all obese patients due to higher retroperitoneal haemorrhage risk',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Transradial access is a Class I, Level A standard of care across BOTH the 2023 ESC ACS Guidelines and the 2021 ACC/AHA/SCAI Revascularisation Guidelines for coronary angiography and PCI — particularly in ACS, women, elderly, and obese patients who suffer the highest rates of femoral retroperitoneal haemorrhage and pseudoaneurysm! Landmark trials (MATRIX, RIVAL, RIFLE-STEACS) proved radial-first access significantly lowers major bleeding, vascular complications, AND all-cause mortality in ACS while enabling immediate patient mobilisation. To preserve radial patency for future procedures (preventing radial artery occlusion, RAO), operators administer adequate periprocedural heparin (>=5,000 U UFH), use hydrophilic slender sheaths, and apply NON-OCCLUSIVE "PATENT HAEMOSTASIS" (gradually deflating the compression band until minimal bleeding occurs then re-inflating just enough to achieve haemostasis while maintaining antegrade radial flow confirmed by reverse Barbeau oximetry during ulnar compression, typically for ~2–3 hours).',
    incorrectOptionExplanations: {
      '0': 'Transfemoral access causes significantly MORE major access-site bleeding, retroperitoneal haematoma, and higher ACS mortality than transradial access (when femoral access IS required, ultrasound + fluoroscopic guidance is essential).',
      '1': 'Brachial cut-down carries high risk of median nerve injury and distal arm ischaemia and is rarely used.',
      '3': 'Prolonged maximally tight occlusive compression for 12 hours causes radial artery thrombosis and high rates of permanent radial artery occlusion (RAO); brief non-occlusive patent haemostasis cuts RAO dramatically.',
      '4': 'Retroperitoneal haemorrhage is a dreaded complication of FEMORAL (not radial!) access; women and obese patients derive the GREATEST bleeding-reduction benefit from radial-first access.',
    },
    pathophysiology:
      'The superficial anatomical course of the radial artery over the distal radius allows effortless direct compression without deep retroperitoneal bleed spaces, while dual palmar arch collateral flow via the ulnar artery protects hand perfusion.',
    clinicalReasoning:
      'Radial-first = Class I, Level A in ACS & CCS! Key exceptions where radial is avoided: ipsilateral haemodialysis AV fistula/planned fistula (preserve radial/cephalic veins in CKD stage 4–5!), severe Raynaud/radial occlusion, or large-bore MCS/complex CTO requiring femoral (always use ultrasound + fluoroscopy for femoral access!). Post-radial key = Patent Haemostasis (reverse Barbeau)!',
    clinicalManagementImplications:
      'Confirm absence of an existing or planned dialysis fistula in the chosen arm, administer UFH + intra-arterial spasmolytic cocktail (verapamil/nitroglycerin), and apply protocolised patent haemostasis.',
    examinationPearl:
      'Transradial access = Class I, Level A default for ACS/PCI (MATRIX/RIVAL/RIFLE-STEACS: less major bleeding & lower ACS mortality)! Prevent radial artery occlusion with UFH >=5,000 U + non-occlusive PATENT HAEMOSTASIS (reverse Barbeau)!',
    commonExaminationTrap:
      'Using prolonged tight occlusive wrist compression (causing radial artery occlusion) or choosing transfemoral access first in an obese ACS patient with good radial pulses.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0179',
    batchId: 'phase-7a-batch-04',
    title: 'Physiology-guided PCI deferral and hyperaemic FFR versus resting iFR thresholds',
    category: 'Interventional cardiology',
    subcategory: 'Invasive coronary physiology — FFR, iFR, FAME, DEFINE-FLAIR, and iFR-SWEDEHEART',
    learningObjective: 'Apply validated FFR (<=0.80) and resting non-hyperaemic iFR (<=0.89) cut-offs to safely defer non-ischaemic intermediate lesions and understand the clinical strengths and 5-year nuances of FFR vs iFR.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '65-year-old man with stable angina undergoing diagnostic coronary angiography revealing intermediate multivessel coronary lesions.',
    medicalHistory: 'Chronic stable angina (CCS class II), severe COPD with reversible bronchospasm on inhalers, hypertension. Angiography shows a 60% mid-LAD lesion and a 65% obtuse marginal (OM1) lesion.',
    clinicalExamination: 'BP 132/76 mmHg, HR 68 bpm regular, mild expiratory wheeze.',
    clinicalVignette:
      'A 65-year-old man with stable angina and severe bronchospastic COPD undergoes coronary angiography demonstrating an intermediate 60% mid-LAD stenosis and a 65% obtuse marginal (OM1) stenosis without prior non-invasive stress imaging. Because intravenous adenosine is relatively contraindicated in severe active bronchospasm, the operator uses a resting non-hyperaemic instantaneous wave-free ratio (iFR) pressure wire: the mid-LAD measures iFR 0.83 and the OM1 measures iFR 0.94. Based on FAME, FAME 2, DEFINE-FLAIR, iFR-SWEDEHEART, and the 2021 ACC/AHA/SCAI Revascularisation Guidelines, what is the most appropriate interventional decision?',
    investigations: [
      { label: 'Invasive resting physiology (iFR)', value: 'Mid-LAD iFR 0.83 (abnormal <=0.89); OM1 iFR 0.94 (normal >0.89)', abnormal: true },
      { label: 'Comorbidity constraint', value: 'Severe bronchospastic COPD (relative contraindication to intravenous adenosine)', abnormal: true },
    ],
    options: [
      'Stent BOTH the mid-LAD and OM1 lesions based solely on visual 60–65% angiographic diameter stenosis because visual estimation is superior to pressure-wire physiology',
      'Defer PCI in BOTH vessels because iFR 0.83 is above the 0.80 hyperaemic FFR threshold',
      'Administer high-dose intravenous adenosine despite active bronchospasm because iFR is not validated for guiding coronary revascularisation',
      'Perform PCI on the physiologically significant mid-LAD lesion (iFR 0.83 <= 0.89 ischaemic cut-off) and DEFER stenting of the physiologically non-significant OM1 lesion (iFR 0.94 > 0.89) to optimal medical therapy (Class I, Level A physiology-guided PCI per FAME, FAME 2, DEFINE-FLAIR, and iFR-SWEDEHEART)',
      'Defer the mid-LAD and stent only the OM1 because resting indices are inverted relative to FFR',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Visual angiography poorly predicts whether an intermediate (40–90%) stenosis actually causes myocardial ischaemia! Landmark trials (DEFER, FAME, FAME 2) established that physiology-guided PCI (Class I, Level A in ESC and ACC/AHA/SCAI guidelines) using hyperaemic Fractional Flow Reserve (FFR <=0.80) significantly reduces stent count, procedural MI, and urgent revascularisation compared with angiography-guided PCI or medical therapy alone, while safely deferring non-ischaemic lesions (FFR >0.80). Resting non-hyperaemic pressure ratios — instantaneous wave-free ratio (iFR, sampling the diastolic wave-free period when microvascular resistance is naturally constant and low) and RFR/dPR — use an ischaemic threshold of <=0.89 (NOT 0.80!) without requiring adenosine (avoiding bronchospasm, chest tightness, and AV block!). Both DEFINE-FLAIR and iFR-SWEDEHEART proved iFR (<=0.89) was non-inferior to FFR (<=0.80) for 1-year MACE with lower procedural symptoms and shorter procedure times (noting that 5-year pooled analyses showed similar MI/revascularisation with a small unexplained all-cause death signal in DEFINE-FLAIR not replicated in iFR-SWEDEHEART). Here, mid-LAD iFR 0.83 (<=0.89) warrants PCI while OM1 iFR 0.94 (>0.89) is safely deferred to OMT!',
    incorrectOptionExplanations: {
      '0': 'FAME proved that routine angiography-guided stenting of intermediate lesions places unnecessary stents in non-ischaemic arteries and results in MORE death, MI, and repeat revascularisation than physiology-guided PCI.',
      '1': 'Confusing the hyperaemic FFR threshold (<=0.80) with the resting iFR threshold (<=0.89) misses a genuinely flow-limiting mid-LAD lesion (iFR 0.83)!',
      '2': 'Both FFR (<=0.80) and resting non-hyperaemic iFR (<=0.89) carry Class I, Level A validation, and iFR specifically avoids adenosine-induced bronchospasm in severe COPD.',
      '4': 'Both FFR and iFR measure distal-to-aortic pressure ratio (Pd/Pa) — LOWER values always indicate MORE severe stenosis (0.83 is abnormal; 0.94 is normal).',
    },
    pathophysiology:
      'During the diastolic wave-free period, intracoronary microvascular resistance is naturally stable and minimal, enabling Pd/Pa (iFR <=0.89) to detect haemodynamically significant epicardial pressure loss without pharmacological hyperaemia.',
    clinicalReasoning:
      'Memorise the exact pressure-wire cut-offs side by side: Hyperaemic FFR (adenosine) <=0.80 = ischaemic -> PCI; >0.80 = DEFER! Non-hyperaemic resting iFR/RFR (no adenosine — ideal in asthma/COPD/AV block!) <=0.89 = ischaemic -> PCI; >0.89 = DEFER!',
    clinicalManagementImplications:
      'Confirm proper pressure equalisation at the coronary ostium and perform a post-PCI pullback drift check to ensure no residual tandem focal gradient remains in the LAD.',
    examinationPearl:
      'Coronary physiology cut-offs (Class I, Level A): Hyperaemic FFR <=0.80 vs Resting non-hyperaemic iFR/RFR <=0.89! Never mix up 0.80 and 0.89; iFR avoids adenosine in severe COPD/asthma!',
    commonExaminationTrap:
      'Applying the 0.80 FFR cut-off to an iFR value of 0.83 and mistakenly deferring a significantly ischaemic LAD stenosis.',
    guidelineIds: [
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-fame', 'trial-fame-2', 'trial-define-flair', 'trial-ifr-swedeheart'],
    relatedModuleLinks: ['angiography', 'haemodynamics', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0180',
    batchId: 'phase-7a-batch-04',
    title: 'Heart Team revascularisation choice (CABG vs PCI) in diabetic multivessel disease with high SYNTAX score',
    category: 'Interventional cardiology',
    subcategory: 'Multivessel and left main CAD — FREEDOM, SYNTAX, EXCEL, and NOBLE synthesis',
    learningObjective: 'Apply FREEDOM, SYNTAX, EXCEL, and NOBLE evidence to select CABG (Class I) over PCI in operable patients with diabetes and complex multivessel CAD (high SYNTAX >=33), while understanding PCI suitability in low-complexity left main disease.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '62-year-old man with type 2 diabetes mellitus and CCS class III exertional angina referred to the multidisciplinary Heart Team.',
    medicalHistory: 'Type 2 diabetes (HbA1c 62 mmol/mol) on metformin and empagliflozin, hypertension, LVEF 48%, low surgical risk (STS mortality risk 1.4%, EuroSCORE II 1.6%).',
    clinicalExamination: 'BP 130/78 mmHg, HR 64 bpm, normal cardiopulmonary exam, good bilateral saphenous veins and internal mammary arteries.',
    clinicalVignette:
      'A 62-year-old low-surgical-risk man (STS 1.4%) with type 2 diabetes mellitus and CCS class III angina despite optimal anti-anginal therapy undergoes coronary angiography. It demonstrates severe diffuse 3-vessel coronary artery disease involving the proximal LAD (85% calcific bifurcation), dominant LCx (90% long lesion), and mid-RCA chronic total occlusion, with a calculated anatomical SYNTAX score of 38 and LVEF 48%. Based on FREEDOM, SYNTAX, EXCEL, NOBLE, and the 2024 ESC CCS / 2021 ACC/AHA/SCAI Revascularisation Guidelines, what is the Class I, Level A Heart Team recommendation?',
    investigations: [
      { label: 'Coronary angiography', value: 'Diffuse 3-vessel CAD including proximal LAD, dominant LCx, and mid-RCA CTO; anatomical SYNTAX score 38 (high >=33)', abnormal: true },
      { label: 'Surgical risk & comorbidities', value: 'Type 2 diabetes, LVEF 48%, low operative risk (STS 1.4%)', abnormal: true },
    ],
    options: [
      'Ad-hoc multivessel PCI in the same sitting because FREEDOM proved PCI and CABG yield identical 5-year mortality in diabetic 3-vessel CAD',
      'Medical therapy alone without revascularisation because CABG offers no survival benefit over PCI in high-SYNTAX diabetic 3-vessel disease',
      'Multivessel PCI with bare-metal stents because drug-eluting stents are inferior to bare-metal stents in diabetes',
      'Isolated PCI to the RCA chronic total occlusion only, leaving the proximal LAD untreated',
      'Coronary artery bypass grafting (CABG, Class I, Level A — ideally with LIMA-to-LAD arterial conduit) because FREEDOM (diabetic multivessel CAD: lower 5-year all-cause death 10.9% vs 16.3% and markedly lower MI 6.0% vs 13.9% with CABG vs PCI, albeit slightly higher stroke 5.2% vs 2.4%) and SYNTAX (high SYNTAX >=33: marked survival and MACE superiority of CABG) firmly establish CABG over PCI in operable diabetic complex 3-vessel CAD (whereas PCI is a Class I/IIa alternative primarily for low-complexity SYNTAX <=22 left main disease per EXCEL/NOBLE)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In operable patients with diabetes mellitus AND complex multivessel CAD involving the proximal LAD (especially with high anatomical SYNTAX score >=33), CABG (with internal mammary artery grafting to the LAD) is the indisputable Class I, Level A revascularisation strategy across BOTH 2024 ESC CCS and 2021 ACC/AHA/SCAI Guidelines! The landmark FREEDOM trial (n = 1,900 diabetic multivessel CAD, 83% 3-vessel disease) proved CABG dramatically reduced 5-year all-cause mortality (10.9% vs 16.3%, p = 0.049) AND myocardial infarction (6.0% vs 13.9%, p < 0.001) compared with DES-PCI, with sustained survival superiority at 8-year follow-up (FREEDOM Follow-On) — the sole trade-off being slightly higher periprocedural stroke (5.2% vs 2.4%). Similarly, the SYNTAX trial proved CABG is far superior for high-complexity 3-vessel CAD (SYNTAX >=33; and even intermediate 23–32 in 3-vessel disease). By contrast, PCI is an evidence-based alternative to CABG mainly for LOW-complexity left main disease (SYNTAX <=22, Class I ESC; intermediate 23–32 Class IIa) based on EXCEL/NOBLE (where 5-year all-cause mortality was broadly comparable in low/intermediate SYNTAX LM, though CABG still had fewer spontaneous MIs and repeat revascularisations).',
    incorrectOptionExplanations: {
      '0': 'FREEDOM proved the EXACT OPPOSITE: CABG achieved a large, statistically significant reduction in both all-cause death (10.9% vs 16.3%) and myocardial infarction (6.0% vs 13.9%) over PCI in diabetic multivessel CAD!',
      '1': 'In refractory CCS class III angina with complex diabetic 3-vessel CAD involving proximal LAD and LVEF 48%, CABG improves BOTH angina and survival.',
      '2': 'Bare-metal stents have dramatically higher restenosis and target-lesion failure than modern drug-eluting stents, and CABG beats DES-PCI here regardless.',
      '3': 'Leaving severe proximal LAD disease un-revascularised while opening an RCA CTO alone violates core prognostic revascularisation principles.',
    },
    pathophysiology:
      'Diabetic coronary atherosclerosis is diffuse, calcific, and prone to rapid progression across long vessel segments; an internal mammary artery bypass graft anastomosed distally bypasses the entire vulnerable proximal/mid plaque bed, preventing future plaque-rupture MIs better than focal stents.',
    clinicalReasoning:
      'Master the 3-tier Heart Team CABG vs PCI rule: (1) Diabetic multivessel CAD (proximal LAD) OR 3-vessel high SYNTAX >=33 OR operable ischaemic HFrEF (LVEF <=35%) -> CABG Class I (FREEDOM / SYNTAX / STICHES)! (2) Left main low SYNTAX <=22 -> CABG Class I, PCI Class I (EXCEL/NOBLE); LM intermediate SYNTAX 23–32 -> CABG Class I, PCI Class IIa; (3) LM high SYNTAX >=33 -> CABG Class I, PCI Class III (unless surgically inoperable)!',
    clinicalManagementImplications:
      'Discuss at a formal Heart Team conference (interventionalist + cardiac surgeon + non-invasive cardiologist), review the small periprocedural stroke trade-off transparently with the patient, and proceed with arterial-conduit CABG (LIMA-LAD +/- radial artery/BIMA).',
    examinationPearl:
      'Diabetic multivessel CAD + high SYNTAX (>=33) = CABG Class I, Level A! FREEDOM: CABG slashed 5-yr death (10.9% vs 16.3%) and MI (6.0% vs 13.9%) vs PCI (trade-off: slightly higher stroke 5.2% vs 2.4%)!',
    commonExaminationTrap:
      'Recommending ad-hoc multivessel PCI in an operable diabetic patient with high-SYNTAX (38) 3-vessel CAD including proximal LAD.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-freedom', 'trial-syntax', 'trial-excel', 'trial-noble'],
    relatedModuleLinks: ['angiography', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0181',
    batchId: 'phase-7a-batch-04',
    title: 'Lipoprotein(a) measurement, extreme cardiovascular risk equivalence, and current management',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Emerging atherogenic lipoproteins — Lipoprotein(a) [Lp(a)]',
    learningObjective: 'Apply universal once-in-a-lifetime Lp(a) testing recommendations, recognise extreme Lp(a) (>430 nmol/L / >180 mg/dL) as FH-equivalent lifetime risk and a driver of calcific aortic stenosis, and optimise modifiable LDL-C/global risk.',
    difficulty: 'Foundation',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '47-year-old man presenting after an unprovoked NSTEMI despite a healthy lifestyle and previously unremarkable standard lipid panels.',
    medicalHistory: 'Non-smoker, normotensive, BMI 24.5 kg/m^2, normal HbA1c. Pre-MI LDL-C was only 2.8 mmol/L (108 mg/dL), yet his father died of an MI at age 51 and his mother developed severe calcific aortic stenosis at age 64.',
    clinicalExamination: 'BP 118/72 mmHg, HR 62 bpm, normal cardiac exam post-PCI.',
    clinicalVignette:
      'A 47-year-old non-smoking, normotensive man suffers an NSTEMI despite an untreated LDL-C of only 2.8 mmol/L (108 mg/dL). His father died of premature MI at age 51 and his mother had early calcific aortic stenosis. Post-MI blood testing reveals a markedly elevated serum Lipoprotein(a) [Lp(a)] concentration of 480 nmol/L (~200 mg/dL; normal <75 nmol/L / <30 mg/dL). Which statement regarding Lp(a) biology, screening, and contemporary management under the 2025 ESC/EAS Dyslipidaemia Guidelines is most accurate?',
    investigations: [
      { label: 'Lipid & Lp(a) testing', value: 'Untreated LDL-C 2.8 mmol/L; Lipoprotein(a) 480 nmol/L (~200 mg/dL — extreme elevation >430 nmol/L)', abnormal: true },
      { label: 'Family history', value: 'Father fatal MI age 51; mother premature calcific aortic stenosis age 64', abnormal: true },
    ],
    options: [
      'Lp(a) is >90% genetically determined (requiring measurement AT LEAST ONCE in every adult lifetime, Class IIa), causally drives BOTH premature atherosclerotic CVD AND calcific aortic valve stenosis, confers lifetime ASCVD risk equivalent to heterozygous familial hypercholesterolaemia when >430 nmol/L (>180 mg/dL), is NOT lowered by statins (or diet/exercise), and currently mandates intensive management of ALL modifiable risk factors — especially aggressive LDL-C lowering (<1.4 mmol/L via high-intensity statin + ezetimibe +/- PCSK9i) plus family cascade Lp(a) screening',
      'Oral high-intensity statins reliably reduce serum Lp(a) concentrations by 50–60% within 6 weeks',
      'Low-fat diet and marathon training reliably normalise genetically elevated Lp(a) below 75 nmol/L without pharmacotherapy',
      'Elevated Lp(a) is purely an acute-phase reactant that does not independently contribute to calcific aortic valve stenosis or myocardial infarction',
      'Because Lp(a) is genetically determined, checking Lp(a) in first-degree relatives is unnecessary and intensive LDL-C lowering offers no benefit',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Lipoprotein(a) consists of an LDL-like apoB100 particle covalently linked to apolipoprotein(a) [carrying oxidised phospholipids with homology to plasminogen], rendering it simultaneously pro-atherogenic, pro-inflammatory, pro-thrombotic, AND a potent causal driver of CALCIFIC AORTIC VALVE STENOSIS! Plasma Lp(a) levels are >90% genetically determined by the LPA gene and remain relatively stable across adulthood (so universal measurement AT LEAST ONCE in every adult lifetime is recommended in ESC/EAS Dyslipidaemia Guidelines). Risk rises linearly above ~75–125 nmol/L (30–50 mg/dL), and extremely high levels >430 nmol/L (>180 mg/dL) carry a lifetime ASCVD risk equivalent to heterozygous familial hypercholesterolaemia! Crucially: (1) Diet, exercise, and statins do NOT lower Lp(a) (statins may even raise Lp(a) slightly ~10%, yet statins remain Class I essential to crush total apoB/LDL-C risk!); (2) Until dedicated Lp(a)-lowering RNA therapeutics (pelacarsen, olpasiran, lepodisiran) complete outcome trials, current management centres on ultra-aggressive control of all modifiable risk factors (LDL-C <1.4 mmol/L with high-intensity statin + ezetimibe +/- PCSK9i, which modestly lowers Lp(a) ~20–25%!), BP/smoking/glycaemic control, and cascade Lp(a) testing of first-degree relatives.',
    incorrectOptionExplanations: {
      '1': 'Statins do NOT lower Lp(a) (and can modestly increase Lp(a) by ~10%); nevertheless, high-intensity statins are still essential to minimise overall apoB/LDL-C-driven cardiovascular risk.',
      '2': 'Lifestyle interventions (diet, exercise) have minimal effect on genetically determined LPA gene expression and plasma Lp(a) levels.',
      '3': 'Mendelian randomisation and genome-wide association studies confirm Lp(a) is a strong CAUSAL risk factor for both premature ASCVD and calcific aortic valve stenosis.',
      '4': 'Because Lp(a) is autosomal co-dominantly inherited, cascade testing of first-degree relatives identifies high-risk family members early, and aggressive LDL-C lowering substantially offsets elevated Lp(a) risk.',
    },
    pathophysiology:
      'Oxidised phospholipids carried on apo(a) infiltrate both arterial intima and aortic valve interstitial cells, promoting osteogenic calcification (aortic stenosis) and accelerating premature coronary atherothrombosis.',
    clinicalReasoning:
      'Remember the 5 board facts about Lp(a): (1) Measure ONCE in every adult lifetime; (2) >90% genetic -> diet/exercise/statins do NOT lower it; (3) Causes premature ASCVD + CALCIFIC AORTIC STENOSIS; (4) >430 nmol/L (>180 mg/dL) = FH-equivalent risk!; (5) Treat aggressively by crushing LDL-C (<1.4 mmol/L; PCSK9i gives modest ~25% Lp(a) drop) + all other risk factors + cascade-screen family!',
    clinicalManagementImplications:
      'Target LDL-C <1.4 mmol/L (and >=50% reduction) with high-intensity statin + ezetimibe (+/- PCSK9 inhibitor), check baseline echocardiography for early aortic valve sclerosis, and offer Lp(a) screening to siblings and children.',
    examinationPearl:
      'Lp(a): Measure ONCE in every adult! >430 nmol/L (>180 mg/dL) = heterozygous FH-equivalent risk + causal driver of CALCIFIC AORTIC STENOSIS! Statins/diet do NOT lower Lp(a) -> aggressively crush LDL-C (<1.4 mmol/L) & cascade-screen family!',
    commonExaminationTrap:
      'Assuming high-intensity statins lower Lp(a) by 50%, or failing to measure Lp(a) in unexplained premature MI with normal baseline LDL-C.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-2021-cvd-prevention', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0182',
    batchId: 'phase-7a-batch-04',
    title: 'Bempedoic acid mechanism, CLEAR Outcomes benefit, and adverse effects in statin intolerance',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Non-statin LDL-C lowering — statin intolerance and bempedoic acid',
    learningObjective: 'Apply CLEAR Outcomes evidence to prescribe bempedoic acid (with ezetimibe) in statin-intolerant high-risk patients, understanding its liver-specific activation and uric acid/gout monitoring.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '66-year-old man with established peripheral artery disease and stable CAD who has documented complete statin intolerance.',
    medicalHistory: 'Reproducible debilitating myalgia and CK elevation across three separate statins (atorvastatin, rosuvastatin, and low-dose alternate-day pitavastatin). Currently taking ezetimibe 10 mg daily alone, with persistent LDL-C of 3.2 mmol/L (124 mg/dL). No history of gout; serum urate 320 umol/L.',
    clinicalExamination: 'BP 126/74 mmHg, HR 64 bpm, reduced dorsalis pedis pulses bilaterally, normal muscle strength.',
    clinicalVignette:
      'A 66-year-old man with established CAD and peripheral artery disease has documented reproducible statin intolerance across three different statins (including alternate-day low-dose hydrophilic statins). On ezetimibe 10 mg daily alone, his LDL-C remains 3.2 mmol/L (124 mg/dL). He strongly prefers an oral non-statin option before considering injectable therapies. Based on the CLEAR Outcomes randomised trial and ESC/EAS & ACC Non-Statin Guidelines, which oral agent has proven MACE-reduction efficacy in statin-intolerant patients, why does it avoid statin-like muscle toxicity, and what key metabolic side effect must be monitored?',
    investigations: [
      { label: 'Lipid & metabolic panel on ezetimibe 10 mg', value: 'LDL-C 3.2 mmol/L (target <1.4 mmol/L); baseline serum urate 320 umol/L, eGFR 74 mL/min', abnormal: true },
      { label: 'Statin tolerance history', value: 'Documented reproducible myalgia/CK rise across 3 statins including alternate-day dosing', abnormal: true },
    ],
    options: [
      'Oral bile acid sequestrant cholestyramine alone because it has proven 30% MACE reduction on top of ezetimibe without raising triglycerides',
      'Oral bempedoic acid 180 mg daily (which inhibits ATP-citrate lyase [ACL] upstream of HMG-CoA reductase and is a prodrug activated exclusively in the LIVER — NOT in skeletal muscle — explaining its low myopathy rate; CLEAR Outcomes showed a 13% relative reduction in 4-point MACE [HR 0.87] and 23% reduction in MI in statin-intolerant patients, achieving ~38% LDL-C reduction combined with ezetimibe); counsel and monitor for hyperuricaemia/gout, cholelithiasis, and rare tendon rupture',
      'Oral bempedoic acid 180 mg daily combined with simvastatin 40 mg daily because bempedoic acid has zero interaction with simvastatin',
      'Oral red yeast rice supplement because monacolin K avoids HMG-CoA reductase inhibition completely',
      'Oral fenofibrate 160 mg daily because it lowers LDL-C by 40% and reduces MACE in statin-intolerant CAD',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Bempedoic acid is an oral first-in-class ATP-citrate lyase (ACL) inhibitor acting two steps upstream of HMG-CoA reductase in hepatic cholesterol biosynthesis, upregulating hepatic LDL receptors. Crucially, it is administered as an inactive prodrug converted to its active CoA thioester EXCLUSIVELY by very-long-chain acyl-CoA synthetase-1 (ACSVL1), an enzyme abundant in the LIVER but ABSENT in skeletal muscle — explaining why it avoids statin-associated muscle symptoms! In the landmark CLEAR Outcomes trial (n = 13,970 strictly statin-intolerant high-risk/ASCVD patients), bempedoic acid 180 mg daily lowered LDL-C by ~21% (and ~38% when combined with ezetimibe!), lowered hs-CRP by ~22%, and significantly reduced 4-point MACE by 13% (11.7% vs 13.3%; HR 0.87, p = 0.004) and fatal/non-fatal MI by 23% (HR 0.77). Key safety/monitoring points: because bempedoic acid inhibits renal OAT2 uric acid secretion, it increases HYPERURICAEMIA AND GOUT (3.1% vs 2.1%), modestly increases cholelithiasis (2.2% vs 1.2%), and carries a precaution for rare tendon rupture; also NEVER combine with simvastatin >20 mg or pravastatin >40 mg (increases statin exposure)! (If LDL-C still stays above <1.4 mmol/L on ezetimibe + bempedoic acid, add an injectable PCSK9 mAb or inclisiran!)',
    incorrectOptionExplanations: {
      '0': 'Bile acid sequestrants are poorly tolerated (constipation/bloating), impair absorption of other drugs, raise triglycerides, and lack modern MACE outcome benefit on top of ezetimibe.',
      '2': 'Bempedoic acid inhibits OATP1B1/1B3 and markedly increases simvastatin exposure — simvastatin >20 mg (and pravastatin >40 mg) is strictly CONTRAINDICATED with bempedoic acid (plus this patient is statin-intolerant).',
      '3': 'Red yeast rice contains unregulated monacolin K, which IS chemically identical to lovastatin (an HMG-CoA reductase inhibitor!) and causes the exact same statin myopathy with unpredictable dosing.',
      '4': 'Fibrates minimally lower LDL-C and lack MACE-reduction evidence for elevated LDL-C in CAD.',
    },
    pathophysiology:
      'Hepatic-restricted activation by ACSVL1 limits ACL inhibition to hepatocytes (avoiding skeletal myocyte mevalonate depletion), depleting intrahepatic cholesterol, upregulating SREBP-2/LDL receptors, and accelerating plasma LDL-C clearance.',
    clinicalReasoning:
      'Memorise the 4 high-yield bempedoic acid facts: (1) Mechanism = oral prodrug inhibiting ATP-citrate lyase (ACL) -> activated ONLY in LIVER (ACSVL1 absent in skeletal muscle -> minimal myalgia!); (2) CLEAR Outcomes = 13% lower 4-point MACE (HR 0.87) & 23% lower MI in statin-intolerant patients; (3) Combines synergistically with ezetimibe (~38% LDL-C drop!); (4) Watch for HYPERURICAEMIA/GOUT, gallstones, tendon rupture, and avoid simvastatin >20 mg!',
    clinicalManagementImplications:
      'Start fixed-dose bempedoic acid 180 mg + ezetimibe 10 mg daily, check lipids and serum urate in 6–8 weeks, and add a PCSK9 inhibitor if LDL-C remains >=1.4 mmol/L.',
    examinationPearl:
      'Bempedoic acid (CLEAR Outcomes: -13% MACE, -23% MI in statin intolerance): Liver-only prodrug (ACL inhibitor; ACSVL1 absent in muscle -> no myalgia!) + ~38% LDL drop with ezetimibe! Watch for GOUT/hyperuricaemia & gallstones!',
    commonExaminationTrap:
      'Recommending red yeast rice (which IS lovastatin!) or forgetting bempedoic acid causes hyperuricaemia/gout via OAT2 inhibition.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-2022-nonstatin-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-clear-outcomes', 'trial-improve-it'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0183',
    batchId: 'phase-7a-batch-04',
    title: 'Coronary artery calcium (CAC) scoring as a risk-reclassification tie-breaker in primary prevention',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Subclinical atherosclerosis imaging — MESA CAC score reclassification',
    learningObjective: 'Use coronary artery calcium (CAC) scoring appropriately in borderline/intermediate-risk primary prevention to either defer statins ("power of zero" CAC = 0) or intensify preventive therapy (CAC >=100 / >=75th percentile).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 100,
    patientDemographics: '56-year-old asymptomatic man with intermediate calculated 10-year ASCVD risk hesitant to start lifelong statin therapy.',
    medicalHistory: 'Non-smoker, non-diabetic, no family history of premature CAD. Borderline hypertension (130/80 mmHg on lifestyle measures), LDL-C 3.6 mmol/L (139 mg/dL), calculated 10-year ASCVD risk 9.2% (intermediate risk). Asks for an objective test to clarify whether he truly needs a statin.',
    clinicalExamination: 'BP 130/78 mmHg, HR 66 bpm, BMI 26.4 kg/m^2, normal cardiovascular examination.',
    clinicalVignette:
      'A 56-year-old asymptomatic, non-smoking, non-diabetic man with no family history of premature CAD has an intermediate 10-year ASCVD risk of 9.2% (LDL-C 3.6 mmol/L) and is uncertain about initiating lifelong statin therapy. Under the 2019 ACC/AHA Primary Prevention Guidelines, MESA cohort evidence, and the 2021 SCCT CAC Consensus, he undergoes a non-contrast ECG-gated coronary artery calcium (CAC) scan. Which statement accurately describes how the CAC result guides primary prevention decisions?',
    investigations: [
      { label: 'Primary prevention risk profile', value: 'Age 56, non-smoker, non-diabetic, no premature family CAD; LDL-C 3.6 mmol/L; 10-yr ASCVD risk 9.2% (intermediate)', abnormal: true },
      { label: 'Proposed tie-breaker test', value: 'Non-contrast ECG-gated coronary artery calcium (Agatston) scan', abnormal: false },
    ],
    options: [
      'A CAC score of 0 guarantees lifelong immunity from coronary disease, so he never needs risk reassessment even if he develops diabetes or starts smoking',
      'A CAC score of 450 in an asymptomatic patient automatically mandates urgent invasive coronary angiography and prophylactic stenting',
      'If CAC = 0 ("power of zero"), 10-year ASCVD risk is reclassified downward (<5%) and statin therapy can reasonably be withheld/deferred with reassessment in 3–5 years (provided he has NO diabetes, active smoking, or strong premature family CAD); conversely, CAC >=100 Agatston units (or >=75th age/sex/race percentile) strongly reclassifies risk upward and favours initiating moderate-to-high-intensity statin therapy (and considering low-dose aspirin only if CAC >=100 with low bleeding risk)',
      'A repeat CAC scan should be performed 6 months after starting a statin to confirm that the statin is lowering his Agatston calcium score',
      'CAC scoring is recommended for all patients with established prior myocardial infarction and diabetes to decide whether to stop statins',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'The Multi-Ethnic Study of Atherosclerosis (MESA) established Agatston Coronary Artery Calcium (CAC) scoring as the single most powerful non-invasive risk-reclassification tool for asymptomatic borderline/intermediate-risk adults (10-year ASCVD risk 5–19.9%) when the statin decision is uncertain (Class IIa in 2019 ACC/AHA Primary Prevention & 2021 SCCT Consensus): (1) CAC = 0 ("Power of Zero") confers a very low ~1–2% 10-year event rate, allowing safe deferral of statin therapy with reassessment in 3–5 years — EXCEPT in three key populations where non-calcified risk remains high so CAC = 0 MUST NOT be used to withhold statins: DIABETES MELLITUS, ACTIVE HEAVY SMOKING, or STRONG FAMILY HISTORY OF PREMATURE CAD! (2) CAC 1–99 favours statin initiation (especially age >=55); (3) CAC >=100 (or >=75th percentile) strongly supports statin initiation (and CAC >=300–400 denotes very high risk equivalent to secondary prevention, warranting high-intensity statin targeting LDL-C <1.8/<1.4 mmol/L and aspirin consideration if low bleeding risk). Crucially, statins STABILISE soft plaques by INCREASING plaque calcification — so NEVER repeat a CAC scan to monitor statin efficacy, and NEVER send an asymptomatic patient for routine invasive angiography solely for a high CAC score!',
    incorrectOptionExplanations: {
      '0': 'CAC = 0 has a finite "warranty period" of ~3–5 years (not lifelong immunity) and does NOT override diabetes, active smoking, or strong premature family history.',
      '1': 'An elevated CAC score in an ASYMPTOMATIC patient indicates subclinical atherosclerotic burden requiring intensive medical preventive therapy — NEVER routine invasive coronary angiography or prophylactic PCI!',
      '3': 'Statins paradoxically INCREASE coronary plaque calcium density (converting vulnerable lipid-rich plaques into stable dense calcified plaques), so serial CAC scanning after starting a statin is useless and misleading!',
      '4': 'CAC scoring has zero role in established ASCVD (secondary prevention), where intensive statin therapy is already Class I mandatory regardless of calcium score.',
    },
    pathophysiology:
      'Intimal coronary calcification tracks total lifetime subclinical atherosclerotic plaque burden directly; statins delipidate and fibrose thin-cap fibroatheromas, slightly increasing calcium density while slashing plaque rupture events.',
    clinicalReasoning:
      'Keep 4 board rules for CAC scoring crystal clear: (1) Best use = asymptomatic borderline/intermediate risk (5–20%) uncertain about statins; (2) CAC = 0 -> safely defer statin x3–5 yrs (EXCEPT diabetes, active smoking, or strong premature family CAD!); (3) CAC >=100 or >=75th percentile -> start statin (CAC >=300 = very high risk, treat aggressively!); (4) NEVER repeat CAC to monitor statin response (statins raise calcium density!), and NEVER do routine angiography for asymptomatic high CAC!',
    clinicalManagementImplications:
      'Engage in shared decision-making using the CAC result: defer with 3–5 year re-evaluation if CAC = 0, or start moderate/high-intensity statin if CAC >=100 (or 1–99 at age >=55).',
    examinationPearl:
      'CAC tie-breaker (MESA / ACC-AHA Class IIa): CAC = 0 defers statin x3–5 yrs (NOT in diabetes, smokers, or premature family CAD!); CAC >=100 -> start statin! NEVER repeat CAC on statins (statins increase plaque calcification!), and NEVER angiogram asymptomatic high CAC!',
    commonExaminationTrap:
      'Repeating a CAC scan to track statin therapy (expecting calcium to drop!) or referring an asymptomatic high-CAC patient for routine invasive angiography.',
    guidelineIds: [
      { id: 'acc-aha-2019-primary-prevention', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
      { id: 'scct-2021-plaque-cac-consensus', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-mesa-cac-2008'],
    relatedModuleLinks: ['ct', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0184',
    batchId: 'phase-7a-batch-04',
    title: 'Fourth-line pharmacotherapy for confirmed true resistant hypertension (PATHWAY-2)',
    category: 'Hypertension',
    subcategory: 'Resistant hypertension — spironolactone and sequential fourth-line choices',
    learningObjective: 'Confirm true resistant hypertension (excluding pseudo-resistance and secondary causes) and select low-dose spironolactone as the evidence-based fourth-line agent per PATHWAY-2, ESC 2024, and AHA/ACC 2025.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '61-year-old man with persistently uncontrolled blood pressure despite maximal triple antihypertensive therapy.',
    medicalHistory: 'Hypertension for 12 years; verified adherent via pharmacy records and direct observed therapy to amlodipine 10 mg, valsartan 320 mg, and indapamide 2.5 mg daily. Out-of-office 24-hour ABPM confirms true resistant hypertension (24-h mean 152/90 mmHg). Primary aldosteronism, renal artery stenosis, phaeochromocytoma, and OSA have been evaluated/excluded.',
    clinicalExamination: 'BP 158/92 mmHg, HR 72 bpm, BMI 29.4 kg/m^2, normal heart sounds and pulses.',
    clinicalVignette:
      'A 61-year-old man has confirmed true resistant hypertension (24-h ABPM mean 152/90 mmHg) despite verified adherence to optimal maximal doses of an ARB (valsartan 320 mg), a dihydropyridine calcium channel blocker (amlodipine 10 mg), and a thiazide-like diuretic (indapamide 2.5 mg) alongside low-sodium lifestyle measures. Secondary causes have been appropriately evaluated. His serum potassium is 4.0 mmol/L and eGFR is 66 mL/min/1.73 m^2. Under the PATHWAY-2 trial, 2024 ESC Hypertension Guidelines, and 2025 AHA/ACC High Blood Pressure Guidelines, what is the preferred fourth-line antihypertensive medication?',
    investigations: [
      { label: '24-hour ABPM & adherence', value: '24-h mean 152/90 mmHg despite verified adherence to valsartan 320 + amlodipine 10 + indapamide 2.5 mg', abnormal: true },
      { label: 'Renal & potassium baseline', value: 'Serum potassium 4.0 mmol/L (<=4.5), eGFR 66 mL/min/1.73 m^2 (>=30)', abnormal: false },
    ],
    options: [
      'Add ramipril 10 mg daily on top of valsartan 320 mg to achieve complete dual RAS blockade',
      'Add oral hydralazine 100 mg three times daily as first-choice fourth-line therapy',
      'Add oral clonidine 300 mcg three times daily before trialling a mineralocorticoid receptor antagonist',
      'Add low-dose oral spironolactone 25 mg once daily (Class IIa/I preferred fourth-line agent supported by PATHWAY-2, proving markedly superior home SBP reduction over bisoprolol and doxazosin across all renin levels, with potassium and creatinine re-checked within 2–4 weeks; use eplerenone if gynaecomastia occurs, or beta-blocker/doxazosin/chlorthalidone if eGFR <30 or K+ >4.5)',
      'Stop indapamide and replace all three agents with minoxidil monotherapy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'True resistant hypertension is defined as uncontrolled office BP (>=140/90 mmHg ESC; >=130/80 AHA/ACC) CONFIRMED by out-of-office ABPM/HBPM despite verified adherence to optimal tolerated doses of THREE first-line classes — specifically a RAS blocker (ACEi/ARB) + calcium channel blocker + thiazide/thiazide-like diuretic — after excluding pseudo-resistance (white-coat effect, cuff error, non-adherence, interfering NSAIDs/liquorice/decongestants) and secondary hypertension. The landmark PATHWAY-2 crossover RCT definitively proved that LOW-DOSE SPIRONOLACTONE (25–50 mg daily) is by far the MOST EFFECTIVE fourth-line drug (lowering home SBP by -8.7 mmHg vs placebo, nearly DOUBLE the reduction achieved by doxazosin [-4.0 mmHg] or bisoprolol [-4.5 mmHg]), because occult sodium/volume retention and subclinical aldosterone excess underlie most resistant hypertension! Both 2024 ESC and 2025 AHA/ACC guidelines recommend spironolactone (when K+ <=4.5 mmol/L and eGFR >=30–45 mL/min) as the preferred fourth-line agent — substituting eplerenone if anti-androgenic gynaecomastia develops, or using beta-blocker, alpha-blocker (doxazosin), amiloride, or switching to chlorthalidone/loop diuretic when hyperkalaemia/advanced CKD precludes spironolactone.',
    incorrectOptionExplanations: {
      '0': 'Combining an ACE inhibitor and an ARB (dual RAS blockade) is Class III CONTRAINDICATED due to increased hyperkalaemia, hypotension, and acute kidney injury without BP or CV outcome superiority (ONTARGET).',
      '1': 'Hydralazine triggers reflex tachycardia, fluid retention, and drug-induced lupus, and is reserved strictly as late-line rescue when standard fourth/fifth-line agents fail.',
      '2': 'Central alpha-2 agonists (clonidine) cause sedation, dry mouth, and dangerous rebound hypertensive crisis if missed — never preferred over spironolactone.',
      '4': 'Minoxidil causes severe fluid retention, pericardial effusion, reflex tachycardia, and hypertrichosis, and should never replace foundational triple therapy.',
    },
    pathophysiology:
      'Resistant hypertension is predominantly a salt-sensitive, low-renin, aldosterone-excess volume-overload state; mineralocorticoid receptor antagonism natriuretically depletes excess intravascular volume and lowers arterial stiffness.',
    clinicalReasoning:
      'Apply the 3-step Resistant Hypertension checklist: (1) Confirm TRUE resistance (ABPM/HBPM, check adherence + NSAIDs/steroids, optimise to thiazide-LIKE diuretic indapamide/chlorthalidone!) -> (2) Screen secondary causes (primary aldosteronism ARR, OSA, CKD, RAS) -> (3) Add 4th-line LOW-DOSE SPIRONOLACTONE 25 mg (PATHWAY-2 winner! Check K+ <=4.5 & eGFR >=30, recheck labs in 2–4 weeks; use eplerenone for gynaecomastia!).',
    clinicalManagementImplications:
      'Start spironolactone 25 mg once daily, recheck serum potassium and eGFR in 2–4 weeks, and counsel regarding gynaecomastia/mastodynia (switch promptly to eplerenone if encountered).',
    examinationPearl:
      'True resistant hypertension 4th-line drug = LOW-DOSE SPIRONOLACTONE 25 mg (PATHWAY-2 beat bisoprolol & doxazosin ~2:1)! First confirm ABPM + adherence + secondary screen, verify K+ <=4.5 & eGFR >=30, and NEVER combine ACEi + ARB!',
    commonExaminationTrap:
      'Adding a second RAS blocker (ACEi + ARB) or picking clonidine/hydralazine before spironolactone in confirmed resistant hypertension with normal K+ and eGFR.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0185',
    batchId: 'phase-7a-batch-04',
    title: 'Differentiating hypertensive emergency from asymptomatic severe hypertension without target-organ damage',
    category: 'Hypertension',
    subcategory: 'Severe hypertension triage — organ-specific IV reduction vs oral management',
    learningObjective: 'Distinguish hypertensive emergency (acute target-organ damage requiring ICU titratable IV therapy) from asymptomatic severe hypertension (no acute target-organ damage: avoid IV agents and rapid precipitous BP drops).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '67-year-old woman presenting to the emergency department after an automated pharmacy cuff read 196/108 mmHg.',
    medicalHistory: 'Long-standing essential hypertension; ran out of her amlodipine and perindopril 8 days ago while travelling. Completely asymptomatic — denies headache, visual blur, confusion, chest pain, dyspnoea, or focal weakness.',
    clinicalExamination: 'Alert and fully oriented (GCS 15), BP 192/106 mmHg equal in both arms after 15 minutes quiet rest, HR 76 bpm, normal fundoscopy (no papilloedema or flame haemorrhages), normal neurological exam, clear lungs.',
    clinicalVignette:
      'A 67-year-old woman presents after running out of her antihypertensive pills 8 days ago; her quiet resting BP is 192/106 mmHg in both arms. She is completely asymptomatic with a normal neurological exam, normal fundoscopy (no haemorrhages, exudates, or papilloedema), clear lungs, normal 12-lead ECG, negative high-sensitivity troponin, normal baseline creatinine, and no haemolysis or proteinuria. Under the 2024 ESC and 2025 AHA/ACC Hypertension Guidelines, what is the most appropriate classification and immediate management?',
    investigations: [
      { label: 'Target-organ screen', value: 'Normal neuro & fundoscopy, clear lungs, normal ECG, negative hs-cTn, baseline stable creatinine', abnormal: false },
      { label: 'Resting blood pressure', value: '192/106 mmHg equal in both arms after 8 days of medication non-adherence', abnormal: true },
    ],
    options: [
      'Hypertensive emergency; admit to ICU and immediately infuse intravenous sodium nitroprusside to drop BP to <120/70 mmHg within 30 minutes',
      'Administer sublingual immediate-release nifedipine 10 mg in the emergency department to normalise BP below 140/90 mmHg before discharge',
      'Administer repeated intravenous hydralazine boluses until systolic BP drops by >=40% over 1 hour',
      'Perform urgent CT coronary angiography and lumbar puncture before restarting oral medications',
      'Severe asymptomatic hypertension WITHOUT acute hypertension-mediated target-organ damage (formerly "hypertensive urgency"); AVOID intravenous antihypertensives and rapid acute BP lowering (which can precipitate cerebral watershed ischaemia, coronary hypoperfusion, or AKI), restart/optimise her oral antihypertensive regimen, and arrange close outpatient follow-up within 24–72 hours to reduce BP gradually over days to weeks',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The single most critical distinction in acute severe hypertension (>180/120 mmHg) is the PRESENCE versus ABSENCE of ACUTE HYPERTENSION-MEDIATED TARGET-ORGAN DAMAGE (aortic dissection, acute pulmonary oedema, ACS, acute ischaemic/haemorrhagic stroke, hypertensive encephalopathy/PRES, malignant retinopathy/TMA, eclampsia, or acute AKI): (1) If acute target-organ damage IS present = HYPERTENSIVE EMERGENCY -> ICU admission + short-acting titratable IV agents (labetalol, nicardipine, clevidipine, esmolol), lowering MAP by <=20–25% in hour 1 (except acute aortic dissection [SBP 100–120 in 20 min] and acute pulmonary oedema [rapid IV nitroglycerin + loop diuretic]); (2) If acute target-organ damage is ABSENT = SEVERE ASYMPTOMATIC HYPERTENSION -> Do NOT admit for IV drugs and NEVER attempt rapid BP normalisation in the ED! Chronic hypertensives have a rightward-shifted cerebral autoregulatory curve; abruptly dropping BP by >25–30% (especially with sublingual immediate-release nifedipine — Class III CONTRAINDICATED — or unpredictable IV hydralazine boluses!) causes watershed ischaemic stroke, myocardial infarction, and AKI! Simply restart/titrate oral antihypertensives and arrange early outpatient follow-up (24–72 h to 1 week) for gradual controlled reduction.',
    incorrectOptionExplanations: {
      '0': 'Absence of acute target-organ damage excludes hypertensive emergency; rapidly dropping BP from 192/106 to <120/70 mmHg in 30 minutes breaches cerebral autoregulation and precipitates watershed stroke.',
      '1': 'Sublingual immediate-release nifedipine causes precipitous, uncontrollable hypotension, reflex tachycardia, MI, and stroke — strictly Class III contraindicated!',
      '2': 'IV hydralazine has an unpredictable prolonged hypotensive effect and is contraindicated for asymptomatic severe hypertension (and avoided in most emergencies except pregnancy).',
      '3': 'Asymptomatic non-adherent hypertension with normal neuro/fundoscopy/ECG/troponin does not require CT coronary angiography or lumbar puncture.',
    },
    pathophysiology:
      'Chronic arterial remodelling shifts the lower limit of cerebral and renal pressure autoregulation rightward; acute >25% drops in MAP fall below this shifted autoregulatory floor, inducing organ hypoperfusion despite seemingly "normal" blood pressure numbers.',
    clinicalReasoning:
      'Always triage severe BP (>180/120) by ORGAN DAMAGE, not the number alone: (1) NO acute organ damage -> NO IV drugs, NO sublingual nifedipine (Class III!), restart/adjust ORAL therapy + early outpatient review! (2) YES acute organ damage (Emergency) -> ICU + titratable IV (nicardipine/labetalol/clevidipine) -> drop MAP <=20–25% in 1st hour (exceptions: Dissection -> SBP 100–120 immediately; Acute pulmonary oedema -> IV GTN + furosemide; Acute ischaemic stroke -> permissive HTN up to 220/120 unless tPA <185/110!).',
    clinicalManagementImplications:
      'Reinforce medication adherence, address prescription refill barriers, restart amlodipine + perindopril (ideally as a single-pill combination), and arrange home BP review within 48–72 hours.',
    examinationPearl:
      'Severe asymptomatic HTN (>180/120, ZERO acute organ damage): NEVER give IV drugs or sublingual nifedipine (watershed stroke/MI!) — restart ORAL therapy & close outpatient follow-up! Hypertensive emergency (acute organ damage) -> ICU + titratable IV (drop MAP <=20–25% hr 1, except dissection/pulmonary oedema)!',
    commonExaminationTrap:
      'Treating the blood pressure number aggressively with IV labetalol/hydralazine or sublingual nifedipine in an asymptomatic patient who simply missed oral medications.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0186',
    batchId: 'phase-7a-batch-04',
    title: 'Acute pulmonary vasoreactivity testing criteria and calcium channel blocker therapy in IPAH',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1 PAH — Sitbon vasoreactivity definition and high-dose CCB eligibility',
    learningObjective: 'Apply strict Sitbon criteria for acute pulmonary vasoreactivity testing in idiopathic PAH, restrict testing to appropriate Group 1 subgroups, and mandate 3–4 month repeat right heart catheterisation to confirm long-term CCB response.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '34-year-old woman newly diagnosed with idiopathic pulmonary arterial hypertension (IPAH) undergoing diagnostic right heart catheterisation.',
    medicalHistory: '6 months of WHO functional class II–III exertional dyspnoea; CTEPH (V/Q scan), left heart disease, lung disease, HIV, connective tissue disease, and congenital shunts all excluded.',
    clinicalExamination: 'BP 116/72 mmHg, HR 78 bpm, loud P2, no peripheral oedema, SpO2 97% on room air.',
    clinicalVignette:
      'A 34-year-old woman with confirmed Group 1 idiopathic pulmonary arterial hypertension (IPAH) undergoes diagnostic right heart catheterisation. Baseline haemodynamics show mPAP 52 mmHg, PAWP 8 mmHg, cardiac output (CO) 4.6 L/min, and PVR 9.6 Wood units. During acute pulmonary vasoreactivity testing with inhaled nitric oxide (20 ppm), her mPAP drops to 36 mmHg (a 16 mmHg reduction), PAWP remains 8 mmHg, and cardiac output rises to 5.4 L/min. Based on the Sitbon criteria and the 2022 ESC/ERS Pulmonary Hypertension Guidelines, how is this test interpreted and what is the next management step?',
    investigations: [
      { label: 'Baseline RHC (IPAH)', value: 'mPAP 52 mmHg, PAWP 8 mmHg, CO 4.6 L/min, PVR 9.6 WU', abnormal: true },
      { label: 'Inhaled nitric oxide challenge (20 ppm)', value: 'mPAP fell to 36 mmHg (delta -16 mmHg, absolute <=40 mmHg), CO rose to 5.4 L/min', abnormal: false },
    ],
    options: [
      'Positive acute vasoreactivity test (Sitbon criteria met: mPAP fell by >=10 mmHg to an absolute value <=40 mmHg with unchanged or increased cardiac output); initiate high-dose calcium channel blocker therapy (amlodipine, nifedipine, or diltiazem if tachycardic — avoiding verapamil due to negative inotropy) with MANDATORY reassessment including repeat right heart catheterisation at 3–4 months to confirm sustained long-term response (WHO FC I–II and near-normal haemodynamics, switching to standard PAH-targeted therapy if not achieved)',
      'Negative vasoreactivity test because mPAP must fall below 20 mmHg during nitric oxide challenge; start intravenous epoprostenol immediately',
      'Positive vasoreactivity test; prescribe high-dose oral verapamil 480 mg daily and never repeat right heart catheterisation',
      'Empirical high-dose nifedipine should be initiated in ALL Group 1–5 pulmonary hypertension patients without performing invasive vasoreactivity testing',
      'Acute vasoreactivity testing should routinely be performed using oral nifedipine inside the catheterisation laboratory in patients with Group 2 heart failure PH',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Acute pulmonary vasoreactivity testing is Class I recommended ONLY in specific Group 1 PAH subgroups — Idiopathic PAH (IPAH), Heritable PAH (HPAH), and Drug/toxin-associated PAH (NOT in connective tissue disease PAH, congenital heart disease, CTEPH, or Group 2/3 PH, where true long-term responders are virtually absent and testing can provoke pulmonary oedema!). Preferred short-acting test agents are inhaled nitric oxide (10–20 ppm), inhaled iloprost, or IV epoprostenol (NEVER oral/IV CCBs during the test due to prolonged hypotension/RV collapse!). Per the landmark Sitbon et al. criteria (2022 ESC/ERS PH Guidelines), a POSITIVE acute vasoreactivity response requires ALL THREE conditions: (1) mPAP falls by >=10 mmHg, (2) to reach an ABSOLUTE mPAP <=40 mmHg, AND (3) with UNCHANGED OR INCREASED cardiac output (~10–12% of IPAH patients qualify). Positive responders are started on titrated high-dose CCB (nifedipine, amlodipine, or diltiazem — AVOID verapamil due to negative inotropy!) and MUST undergo repeat clinical + RHC re-evaluation after 3–4 months because only ~half remain long-term responders (WHO FC I–II + near-normal mPAP/PVR); non-sustained responders MUST switch immediately to standard PAH-targeted therapy!',
    incorrectOptionExplanations: {
      '1': 'The Sitbon absolute threshold is mPAP <=40 mmHg (with >=10 mmHg drop and unchanged/increased CO) — 52 -> 36 mmHg (drop 16 mmHg, CO up 4.6 -> 5.4) is a textbook POSITIVE response!',
      '2': 'Verapamil is avoided in PAH due to negative inotropic effects, and repeat clinical + RHC reassessment at 3–4 months is MANDATORY because ~50% of acute responders lose response and need standard PAH drugs.',
      '3': 'Empirical CCBs in vasoreactivity-negative PAH cause systemic hypotension, RV ischaemia, and fatal cardiogenic shock (Class III contraindicated!).',
      '4': 'NEVER use oral CCBs as the acute test agent, and vasoreactivity testing is NOT indicated in Group 2 left heart disease PH (risks acute flash pulmonary oedema!).',
    },
    pathophysiology:
      'A small subset (~10%) of IPAH patients exhibits predominant reversible pulmonary arteriolar smooth-muscle vasoconstriction rather than fixed obliterative plexiform arteriopathy, conferring exceptional long-term survival (>90% at 5 years) on high-dose L-type calcium channel blockade.',
    clinicalReasoning:
      'Lock in the Sitbon Vasoreactivity rules: (1) WHO gets tested? ONLY IPAH, HPAH, and drug/toxin-PAH! (2) HOW? Inhaled NO (or inhaled iloprost / IV epoprostenol) — NEVER oral CCB! (3) POSITIVE = mPAP drop >=10 mmHg AND absolute mPAP <=40 mmHg AND CO unchanged/increased! (4) TREATMENT = High-dose amlodipine/nifedipine/diltiazem (NO verapamil!) + MANDATORY 3–4 month repeat RHC!',
    clinicalManagementImplications:
      'Titrate amlodipine (or nifedipine/diltiazem) slowly to high tolerated doses, monitor closely for ankle oedema and systemic hypotension, and book 3–4 month reassessment RHC to verify durable haemodynamic normalisation.',
    examinationPearl:
      'Sitbon vasoreactivity (ONLY IPAH/HPAH/drug-PAH, via inhaled NO): Positive = mPAP drop >=10 to <=40 mmHg + CO unchanged/up -> high-dose amlodipine/nifedipine/diltiazem (NO verapamil!) + MANDATORY 3–4 mo repeat RHC! NEVER give empirical CCBs!',
    commonExaminationTrap:
      'Using empirical CCBs without a positive acute vasoreactivity test, forgetting the absolute <=40 mmHg criterion, or using verapamil.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-sitbon-2005-vasoreactivity'],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0187',
    batchId: 'phase-7a-batch-04',
    title: 'Activin signalling inhibitor sotatercept (STELLAR) and risk-guided escalation in Group 1 PAH',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1 PAH pharmacotherapy — upfront dual therapy and fourth-pathway sotatercept',
    learningObjective: 'Apply risk-stratified escalation in Group 1 PAH failing to reach low-risk status on dual ERA/PDE-5i therapy, incorporating the fourth-pathway activin signalling inhibitor sotatercept (STELLAR) and its haematological/vascular safety profile.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 105,
    patientDemographics: '48-year-old woman with idiopathic PAH remaining at intermediate-low risk despite 6 months of upfront dual oral therapy.',
    medicalHistory: 'Vasoreactivity-negative IPAH without cardiopulmonary comorbidities, started on upfront macitentan plus tadalafil (per AMBITION strategy). At 6-month 4-strata reassessment: WHO FC III, 6-minute walk distance 380 m, NT-proBNP 740 pg/mL (intermediate-low risk; not yet low risk).',
    clinicalExamination: 'BP 114/70 mmHg, HR 82 bpm, loud P2, no peripheral oedema, SpO2 96%.',
    clinicalVignette:
      'A 48-year-old woman with vasoreactivity-negative idiopathic PAH without cardiopulmonary comorbidities has been treated for 6 months with upfront dual oral combination therapy (macitentan plus tadalafil). At her 6-month 4-strata follow-up risk assessment, she remains at INTERMEDIATE-LOW risk (WHO functional class III, 6-minute walk distance 380 m, NT-proBNP 740 pg/mL) rather than achieving the guideline goal of LOW risk. Under the 7th World Symposium on Pulmonary Hypertension (2024 WSPH) treatment algorithm incorporating the landmark STELLAR trial, what is the mechanism, clinical trial impact, and mandatory safety monitoring of adding subcutaneous sotatercept as fourth-pathway therapy?',
    investigations: [
      { label: '6-month 4-strata PAH risk check', value: 'WHO FC III, 6MWD 380 m, NT-proBNP 740 pg/mL -> Intermediate-Low risk on macitentan + tadalafil', abnormal: true },
      { label: 'Baseline haematology', value: 'Haemoglobin 134 g/L, platelets 245 x 10^9/L', abnormal: false },
    ],
    options: [
      'Sotatercept is an oral guanylate cyclase stimulator that must replace tadalafil immediately to avoid fatal hypotension',
      'Sotatercept is a first-in-class subcutaneous activin signalling inhibitor (ActRIIA-Fc ligand trap) that rebalances anti-proliferative BMPR2 versus pro-proliferative activin/Smad2/3 pulmonary vascular remodelling; in STELLAR, adding sotatercept on top of background dual/triple PAH therapy improved 6MWD by +40.8 m, markedly lowered PVR (-235 dyn*s/cm^5) and NT-proBNP, and cut clinical worsening/death by 84% (HR 0.16), requiring routine monitoring of haemoglobin (erythrocytosis), platelet count (thrombocytopenia), telangiectasias, and epistaxis/bleeding',
      'Because she has reached intermediate-low risk on dual therapy, no treatment escalation is recommended until she deteriorates to high risk',
      'Add riociguat on top of tadalafil to achieve synergistic dual nitric oxide–cGMP pathway stimulation',
      'Discontinue both macitentan and tadalafil and switch to beta-blocker and ACE inhibitor monotherapy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The therapeutic goal in Group 1 PAH is reaching and maintaining LOW-RISK status (WHO FC I–II, 6MWD >440 m, NT-proBNP <300 pg/mL); remaining at intermediate-low or intermediate-high risk on upfront dual ERA + PDE-5i therapy (AMBITION) mandates prompt treatment escalation (options: adding prostacyclin pathway agent [oral selexipag per GRIPHON or parenteral prostacyclin], switching PDE-5i to riociguat, OR adding the revolutionary fourth-pathway agent SOTATERCEPT!). Incorporated into the 2024 WSPH treatment algorithm, SOTATERCEPT is a first-in-class subcutaneous ActRIIA-Fc fusion protein ("activin signalling inhibitor" / ligand trap) that traps excess activin A/B and GDF ligands, restoring equilibrium between pro-proliferative Smad2/3 and anti-proliferative BMPR2/Smad1/5/8 signalling to directly reverse pulmonary arterial wall remodelling! In the landmark STELLAR phase 3 trial (n = 323 on stable background dual/triple therapy), sotatercept every 3 weeks achieved a +40.8 m placebo-corrected 6MWD gain (p < 0.001), huge PVR reduction (-235 dyn*s/cm^5), NT-proBNP drop, and an extraordinary 84% relative reduction in time to death or clinical worsening (HR 0.16)! Because activin inhibition affects erythropoiesis and megakaryocytes/microvessels, clinicians MUST monitor haemoglobin (erythrocytosis — dose-adjust/hold if excess rise) and platelets (thrombocytopenia — hold if <50 x 10^9/L) before each dose and watch for mucocutaneous telangiectasias and epistaxis/gingival bleeding.',
    incorrectOptionExplanations: {
      '0': 'Riociguat (NOT sotatercept) is the oral soluble guanylate cyclase stimulator that cannot be combined with PDE-5 inhibitors; sotatercept is a subcutaneous ActRIIA-Fc activin ligand trap added ON TOP of background therapy.',
      '2': 'Intermediate-low risk still carries ~5–7% annual mortality; 2022 ESC/ERS and 2024 WSPH explicitly mandate escalation whenever a patient fails to achieve LOW risk.',
      '3': 'Combining a PDE-5 inhibitor (tadalafil/sildenafil) with soluble guanylate cyclase stimulator riociguat is STRICTLY Class III CONTRAINDICATED (PATENT PLUS: severe systemic hypotension!).',
      '4': 'Beta-blockers and ACEi are NOT PAH therapies and can precipitate acute RV decompensation in Group 1 PAH.',
    },
    pathophysiology:
      'Loss of BMPR2 signalling and unopposed activin/ActRIIA/Smad2/3 activation drive hyperproliferation and apoptosis resistance in pulmonary arterial endothelial and smooth-muscle cells; sotatercept traps activin ligands to restore vascular homeostasis and reverse remodelling.',
    clinicalReasoning:
      'Know all 4 Group 1 PAH pathways cleanly: (1) Endothelin (macitentan/ambrisentan/bosentan); (2) Nitric oxide (tadalafil/sildenafil OR riociguat — NEVER combine PDE-5i + riociguat, Class III!); (3) Prostacyclin (epoprostenol/treprostinil/selexipag); (4) NEW 4th pathway = Activin signalling inhibitor SOTATERCEPT (STELLAR: +40.8 m 6MWD, -84% clinical worsening; check Hb/erythrocytosis, platelets, telangiectasias, epistaxis)!',
    clinicalManagementImplications:
      'Check complete blood count before each 3-weekly subcutaneous sotatercept injection (especially during the first 5 doses) and continue regular 3–6 month 4-strata risk reassessment targeting LOW-risk status.',
    examinationPearl:
      'STELLAR trial (4th PAH pathway): Subcutaneous SOTATERCEPT (ActRIIA-Fc activin signalling inhibitor) +40.8 m 6MWD & -84% clinical worsening (HR 0.16) on background therapy! Monitor Hb (erythrocytosis), platelets (thrombocytopenia), telangiectasias & epistaxis! NEVER combine PDE-5i + riociguat!',
    commonExaminationTrap:
      'Combining tadalafil with riociguat (Class III contraindicated!) or failing to recognise erythrocytosis/thrombocytopenia/telangiectasias as sotatercept monitoring parameters.',
    guidelineIds: [
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-stellar', 'trial-ambition', 'trial-griphon'],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0188',
    batchId: 'phase-7a-batch-04',
    title: 'Diagnosis, intervention thresholds, and covered stenting in native adult aortic coarctation',
    category: 'Adult congenital heart disease',
    subcategory: 'Coarctation of the aorta — haemodynamic thresholds and lifelong surveillance',
    learningObjective: 'Recognise native adult coarctation of the aorta, apply Class I intervention thresholds (hypertension + >=20 mmHg gradient or >=50% narrowing), select covered transcatheter stenting, and maintain lifelong aortic/cerebrovascular surveillance.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '27-year-old man referred for newly diagnosed difficult-to-control hypertension and exertional calf fatigue.',
    medicalHistory: 'Hypertension diagnosed 1 year ago (BP 168/94 mmHg on amlodipine and lisinopril). Reports mild lower-limb fatigue when jogging.',
    clinicalExamination: 'Right arm BP 166/92 mmHg, left arm BP 162/90 mmHg, right leg BP 128/76 mmHg (arm-to-leg systolic gradient 38 mmHg), weak delayed femoral pulses (radio-femoral delay), soft continuous murmur heard over the interscapular back.',
    clinicalVignette:
      'A 27-year-old man with resistant upper-limb hypertension (right arm BP 166/92 mmHg, right leg BP 128/76 mmHg; radio-femoral delay) undergoes chest radiography showing inferior rib notching and cardiac CT angiography confirming a discrete 68% native juxtaductal coarctation of the descending thoracic aorta just distal to the left subclavian artery with extensive intercostal collaterals and a normally functioning bicuspid aortic valve (ascending aorta 36 mm). Invasive catheterisation measures a peak-to-peak systolic gradient of 34 mmHg across the coarctation. Under the 2020 ESC ACHD Guidelines, what is the preferred Class I treatment and essential lifelong follow-up?',
    investigations: [
      { label: 'Four-limb BP & CT angiography', value: 'Arm-leg systolic gradient 38 mmHg; discrete 68% juxtaductal aortic coarctation + intercostal collaterals + bicuspid AV', abnormal: true },
      { label: 'Invasive peak-to-peak gradient', value: '34 mmHg across coarctation (>=20 mmHg Class I threshold)', abnormal: true },
    ],
    options: [
      'Manage exclusively with beta-blockers and ACE inhibitors because intervention is contraindicated once intercostal collaterals have developed',
      'Perform plain balloon angioplasty without stenting as first-line therapy in native adult coarctation because bare balloon dilatation eliminates aneurysm risk',
      'Perform transcatheter COVERED STENT implantation (Class I preferred over open surgery in technically suitable native adult coarctation with hypertension and non-invasive/invasive gradient >=20 mmHg or >=50% narrowing), followed by LIFELONG ACHD surveillance (periodic aortic CMR/CT every 3–5 years for recoarctation, aneurysm/pseudoaneurysm, ascending aortopathy, bicuspid valve progression, and persistent systemic hypertension — plus screening for intracranial aneurysms if symptomatic/family history)',
      'Discharge permanently from cardiology follow-up 6 months after successful stenting because coarctation repair completely cures hypertension and eliminates late aortic complications',
      'Perform immediate mechanical aortic valve replacement for the normally functioning bicuspid aortic valve before addressing the coarctation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the 2020 ESC ACHD and 2018 AHA/ACC ACHD Guidelines, repair of native or recurrent aortic coarctation is Class I, Level C indicated in hypertensive patients with an increased non-invasive arm-to-leg systolic gradient (>=20 mmHg) confirmed by invasive peak-to-peak gradient >=20 mmHg (or Class IIa in hypertensive patients with >=50% aortic narrowing relative to the aorta at the diaphragm even if invasive gradient is <20 mmHg due to extensive collateral run-off!). In adults with anatomically suitable discrete native coarctation, TRANSCATHETER STENTING — specifically using a COVERED STENT (cheatham-platinum covered stent) to protect against catastrophic aortic wall tear/rupture and late pseudoaneurysm — is the Class I first-choice therapy over open surgical repair or plain balloon angioplasty (which carries high rates of recoil, dissection, and late aneurysm formation!). Crucially, coarctation is a lifelong systemic arteriopathy: even after anatomically perfect repair, patients require LIFELONG ACHD follow-up with regular BP control (exercise/24-h ABPM) and periodic CMR/CT imaging every 3–5 years to detect recoarctation, stent fracture, repair-site aneurysm, bicuspid aortic valve stenosis/regurgitation (present in >50%!), ascending aortic dilatation, and premature CAD (plus ~10% prevalence of intracranial berry aneurysms).',
    incorrectOptionExplanations: {
      '0': 'Extensive collaterals actually mask/blunt the measured pressure gradient while confirming haemodynamically severe obstruction requiring repair (NOT a contraindication!).',
      '1': 'Plain balloon angioplasty without a stent in native adult coarctation carries high rates of aortic wall dissection, late aneurysm formation, and elastic recoil; covered stenting is strongly preferred.',
      '3': 'Never discharge coarctation patients after repair — >30–50% have persistent/late hypertension, and late repair-site aneurysms, recoarctation, and bicuspid aortopathy mandate lifelong ACHD imaging surveillance.',
      '4': 'A normally functioning bicuspid aortic valve requires periodic echo surveillance, never prophylactic valve replacement.',
    },
    pathophysiology:
      'Discrete shelf-like narrowing near the ligamentum arteriosum elevates upper-body afterload, induces renal hypoperfusion-mediated RAS activation, drives collateral enlargement (producing posterior rib notching of ribs 3–8), and coexists with diffuse medial arteriopathy.',
    clinicalReasoning:
      'Remember the adult Coarctation triad: (1) Diagnosis -> Upper-limb HTN + arm-leg systolic drop >=20 mmHg + radio-femoral delay + rib notching + bicuspid AV (>50%!) + berry aneurysms (~10%); (2) Intervention (Class I) -> HTN + >=20 mmHg gradient (or >=50% narrowing even if collaterals blunt gradient) -> Transcatheter COVERED STENT (adult first choice!); (3) Follow-up -> LIFELONG ACHD + CMR/CT every 3–5 yrs + ABPM!',
    clinicalManagementImplications:
      'Measure BP always in the RIGHT arm (in case left subclavian origin is compromised/covered), plan covered stenting at a specialist ACHD interventional centre, and monitor for post-repair paradoxical hypertension.',
    examinationPearl:
      'Adult native aortic coarctation (HTN + >=20 mmHg arm-leg/invasive gradient or >=50% narrowing): Class I = Transcatheter COVERED STENT (avoids wall rupture/aneurysm!) + LIFELONG ACHD CMR/CT every 3–5 yrs (watch bicuspid AV >50%, recoarctation, aneurysm, persistent HTN)!',
    commonExaminationTrap:
      'Choosing plain balloon angioplasty over covered stenting in an adult, or discharging the patient after repair thinking hypertension and aortic risk are permanently cured.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ct', 'cmr', 'guidelines'],
  }),
];
