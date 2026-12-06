/**
 * Phase 7D — Coronary Angiography & PCI Expansion Batch 05 (Items 57–70 of 70)
 * Topics: Intracoronary imaging (IVUS & OCT) (+2), Revascularisation strategy (PCI vs CABG) (+4),
 *         Antithrombotic & HBR management (+4), Interventional complications & bailout (+4)
 */

import type { AngioPilotQuestionRecord } from '../../../src/types/angiography.ts';
import { buildAngioExpansionQuestion } from './helpers.ts';

export const ANGIO_EXPANSION_BATCH_05: AngioPilotQuestionRecord[] = [
  buildAngioExpansionQuestion({
    num: 57,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Intracoronary imaging (IVUS & OCT)',
    subcategory: 'Stent Sizing Protocol (EEL vs Lumen)',
    difficulty: 'Advanced',
    questionType: 'Quantitative IVUS/OCT stent sizing',
    diagnosticTitle: 'EEL-Guided vs Lumen-Guided Stent Sizing (ILUMIEN III / EAPCI Consensus)',
    clinicalVignette:
      'Prior to stenting a mid-LAD lesion, pre-PCI OCT visualises >180° of the distal reference external elastic lamina (EEL) clearly, showing a mean distal reference EEL diameter of 3.45 mm and a mean distal reference lumen diameter of 2.85 mm. According to the ILUMIEN III / EAPCI 2018 EEL-guided sizing algorithm, what nominal stent diameter should be selected?',
    options: [
      '3.25 mm — round the mean distal reference EEL diameter DOWN to the nearest 0.25 mm stent size (maximising lumen gain safely without EEL rupture)',
      '3.75 mm — round the distal EEL diameter UP by 0.25 mm',
      '2.50 mm — always undersize below the reference lumen diameter by 0.25 mm',
      '4.00 mm — match the proximal EEL diameter regardless of distal vessel taper',
      '2.25 mm — ignore EEL measurements completely whenever plaque is visible',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the validated ILUMIEN III and EAPCI 2018 EEL-guided sizing strategy, when ≥180° of the distal reference EEL is visible, the operator measures the mean distal reference EEL diameter and ROUNDS DOWN to the nearest available 0.25 mm stent size (3.45 mm -> 3.25 mm). This achieves significantly larger MSA than angiography-guided sizing while avoiding distal edge dissection or vessel perforation. If the EEL is NOT clearly visible (<180°), size 1:1 (or +0–0.25 mm) to the mean distal reference LUMEN diameter.',
    incorrectOptionExplanations: {
      '0': 'Correct — mean distal EEL rounded DOWN to the nearest 0.25 mm (3.45 -> 3.25 mm) is the standard ILUMIEN III / EAPCI EEL sizing rule.',
      '1': 'Rounding EEL diameter UP (to 3.75 mm) overstretches the distal media/adventitia and markedly increases edge dissection and coronary perforation risk.',
      '2': 'Undersizing below the lumen diameter guarantees stent under-expansion and malapposition.',
      '3': 'Sizing the entire stent to the larger proximal reference diameter causes distal edge dissection in tapered arteries (use distal sizing + POT instead).',
      '4': 'EEL-guided sizing accounts for positive arterial remodelling and achieves superior stent expansion safely.',
    },
    pathophysiology:
      'Glagov positive remodelling conceals substantial reference-segment plaque on luminography; using distal EEL rounded down captures true vessel capacity while keeping stretch within medial elastic limits.',
    clinicalManagementImplications:
      'Always measure both proximal and distal reference segments in relatively healthy landing zones (<50% plaque burden) before choosing stent length and diameter.',
    examinationPearl:
      'ILUMIEN III sizing rule: EEL visible (≥180°) -> Round mean distal EEL DOWN to nearest 0.25 mm. EEL not visible -> Match mean distal LUMEN (1:1).',
    commonExaminationTrap:
      'Rounding the EEL diameter UP instead of DOWN, precipitating a catastrophic distal edge perforation.',
    guidelineIds: ['eapci-2018-intracoronary-imaging-p1'],
    trialReferenceIds: ['trial-ilumien-iv'],
  }),

  buildAngioExpansionQuestion({
    num: 58,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Intracoronary imaging (IVUS & OCT)',
    subcategory: 'Vulnerable Plaque & Preventive PCI',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Interpreting high-risk plaque features on OCT/IVUS',
    diagnosticTitle: 'Intracoronary Imaging Features of Vulnerable Thin-Cap Fibroatheroma (CLIMA / PROSPECT II / PREVENT)',
    clinicalVignette:
      'During OCT imaging of a non-culprit intermediate LAD lesion (FFR 0.85), you identify four simultaneous plaque characteristics: fibrous cap thickness 52 µm, lipid arc 215°, macrophage infiltration at the cap shoulder, and minimum lumen area 3.1 mm². What does this constellation represent?',
    options: [
      'A high-risk vulnerable thin-cap fibroatheroma (TCFA — CLIMA high-risk quartet) strongly associated with future spontaneous plaque rupture and non-culprit ACS events',
      'A completely benign healed fibrous plaque with zero risk of future cardiovascular events',
      'Spontaneous coronary artery dissection with medial haematoma',
      'Calcified nodule with intact thick fibrous cap (>200 µm)',
      'Normal coronary wall intima-media thickness',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The CLIMA study defined four simultaneous OCT vulnerability criteria that conferred a >7-fold higher risk of cardiac death or target-segment MI: (1) MLA <3.5 mm², (2) fibrous cap thickness <75 µm (classic histological TCFA <65 µm), (3) lipid arc >180°, and (4) macrophage accumulation. Similarly, PROSPECT II (NIRS-IVUS high lipid core burden + plaque burden ≥70%) and the PREVENT trial (2024) demonstrated that non-flow-limiting vulnerable plaques drive substantial late events—reinforcing aggressive systemic LDL-C lowering (<1.4 mmol/L, PCSK9i cap thickening as in HUYGENS/PACMAN-AMI) and emerging research into preventive focal therapy.',
    incorrectOptionExplanations: {
      '0': 'Correct — MLA <3.5 mm², cap <75 µm, lipid arc >180°, and macrophages comprise the exact CLIMA vulnerable TCFA high-risk profile.',
      '1': 'Healed fibrous plaques have thick, homogeneous, signal-rich layered caps without thin-cap lipid cores.',
      '2': 'SCAD demonstrates an intramural haematoma compressing the true lumen without a lipid-rich TCFA.',
      '3': 'Calcified nodules display sharply bordered protruding calcium, not a 52 µm thin-cap lipid pool.',
      '4': 'Normal intima-media is thin and uniform without a 215° lipid arc or macrophages.',
    },
    pathophysiology:
      'Macrophage metalloproteinases digest collagen in the thin (<65–75 µm) fibrous cap overlying a large necrotic lipid core, predisposing to fissuring, tissue factor exposure, and acute thrombosis.',
    clinicalManagementImplications:
      'In HUYGENS and PACMAN-AMI, adding evolocumab or alirocumab to high-intensity statins significantly increased fibrous cap thickness and reduced lipid arc/atheroma volume on serial OCT/IVUS.',
    examinationPearl:
      'CLIMA OCT vulnerable plaque quartet: MLA <3.5 mm² + Cap <75 µm + Lipid arc >180° + Macrophages.',
    commonExaminationTrap:
      'Assuming a normal FFR (0.85) guarantees a lipid-rich thin-cap fibroatheroma requires no aggressive secondary prevention (statin/PCSK9i).',
    guidelineIds: ['eapci-2019-intracoronary-imaging-p2', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 59,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Revascularisation strategy (PCI vs CABG)',
    subcategory: 'Diabetic Multivessel CAD (FREEDOM Trial)',
    difficulty: 'Foundation',
    questionType: 'Heart Team modality selection',
    diagnosticTitle: 'CABG vs PCI in Patients with Diabetes Mellitus and Multivessel CAD (FREEDOM)',
    clinicalVignette:
      'A 64-year-old man with type 2 diabetes mellitus (HbA1c 7.9%), LVEF 52%, and exertional angina has three-vessel CAD involving the proximal LAD, proximal LCx, and mid-RCA (SYNTAX score 26), with low surgical risk (STS score 1.4%). Based on the FREEDOM trial and ESC 2024 CCS / ESC-EACTS guidelines, what is the Class I recommended revascularisation modality?',
    options: [
      'Coronary artery bypass grafting (CABG) over PCI (Class I, LOE A) due to significantly lower all-cause mortality and myocardial infarction',
      'Multivessel PCI with drug-eluting stents as Class I preferred over CABG in diabetes',
      'Optimal medical therapy alone with absolute prohibition of CABG',
      'Staged plain balloon angioplasty of the RCA only',
      'PCI and CABG have identical Class I recommendations in diabetic three-vessel disease with SYNTAX score 26',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The FREEDOM trial (and FREEDOM Follow-On 8-year survival data) definitively demonstrated that CABG significantly reduced the composite of death, MI, and stroke—and specifically reduced all-cause mortality and myocardial infarction—compared with PCI in diabetic patients with multivessel CAD (despite a small excess in early stroke). ESC 2024 CCS and ESC/EACTS guidelines assign Class I (LOE A) to CABG over PCI in diabetic patients with multivessel CAD amenable to surgery.',
    incorrectOptionExplanations: {
      '0': 'Correct — CABG is Class I (LOE A) preferred over PCI for diabetic multivessel CAD (FREEDOM trial).',
      '1': 'PCI is inferior to CABG for mortality and MI in diabetic multivessel CAD, particularly with intermediate/high SYNTAX scores.',
      '2': 'CABG is recommended to improve survival and reduce MI/revascularisation in symptomatic diabetic 3-vessel CAD involving the proximal LAD.',
      '3': 'POBA of a single vessel leaves severe proximal LAD and LCx disease untreated.',
      '4': 'In diabetes + 3-vessel CAD + SYNTAX 26, CABG is Class I whereas PCI is discouraged (Class III in SYNTAX >22 / diabetic 3VD when surgically eligible).',
    },
    pathophysiology:
      'Diabetic CAD is typically diffuse and rapidly progressive; bypass grafting (especially LIMA-to-LAD) protects the entire distal myocardial territory against future proximal plaque ruptures, whereas focal stents only scaffold discrete lesions.',
    clinicalManagementImplications:
      'Always convene a multidisciplinary Heart Team (interventionalist, cardiac surgeon, non-invasive cardiologist) incorporating SYNTAX II / surgical risk, diabetes, LVEF, and patient preference.',
    examinationPearl:
      'Diabetes + Multivessel CAD + surgical candidate = CABG (Class I, LOE A — FREEDOM trial).',
    commonExaminationTrap:
      'Choosing PCI in a low-surgical-risk diabetic patient with 3-vessel CAD and SYNTAX 26.',
    guidelineIds: ['esc-2024-ccs', 'esc-eacts-2018-myocardial-revasc'],
    trialReferenceIds: ['trial-freedom', 'trial-syntax'],
  }),

  buildAngioExpansionQuestion({
    num: 60,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Revascularisation strategy (PCI vs CABG)',
    subcategory: 'Left Main Disease (EXCEL / NOBLE / SYNTAX)',
    difficulty: 'Advanced',
    questionType: 'Heart Team modality selection in LMCA',
    diagnosticTitle: 'PCI vs CABG in Unprotected Left Main Coronary Artery Disease Across SYNTAX Scores',
    clinicalVignette:
      'A 66-year-old non-diabetic man with stable angina and LVEF 58% has an isolated 75% ostial/shaft left main coronary artery (LMCA) stenosis with no significant downstream disease (SYNTAX score 16, low surgical risk). Based on the 5-year EXCEL, NOBLE, SYNTAX, and Sabatine individual-patient-data meta-analysis (and ESC 2024 CCS guidelines), which statement accurately summarises CABG vs PCI for low-complexity LMCA disease?',
    options: [
      'Both CABG (Class I) and PCI (Class I in low SYNTAX score ≤22 per ESC 2024 CCS) are valid options after Heart Team discussion, with no statistically significant difference in 5-year all-cause mortality, though CABG yields lower spontaneous MI and repeat revascularisation while PCI offers faster recovery and lower early stroke/AF',
      'PCI is strictly Class III contraindicated in all left main coronary artery disease regardless of SYNTAX score',
      'PCI proved statistically superior to CABG for reducing 5-year repeat revascularisation in NOBLE',
      'CABG is Class III contraindicated in isolated ostial left main disease',
      'Optimal medical therapy alone has identical survival to revascularisation in >70% unprotected left main stenosis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The 2021 Lancet IPD meta-analysis of SYNTAX, PRECOMBAT, NOBLE, and EXCEL (4,394 patients) showed NO statistically significant difference in 5-year all-cause mortality between PCI and CABG (11.2% vs 10.2%, HR 1.10, p=0.33), while CABG reduced spontaneous MI and repeat revascularisation and PCI lowered periprocedural stroke/atrial fibrillation and recovery time. ESC 2024 CCS assigns Class I to CABG across all SYNTAX scores and Class I to PCI in low-complexity LMCA (SYNTAX ≤22) when comparable completeness of revascularisation is achievable (with Heart Team shared decision-making).',
    incorrectOptionExplanations: {
      '0': 'Correct — low-complexity LMCA (SYNTAX ≤22) has Class I support for both CABG and PCI (ESC 2024 CCS), balancing equivalent 5-year survival against lower spontaneous MI/TVR with CABG vs lower early morbidity with PCI.',
      '1': 'PCI is Class I for low SYNTAX (≤22) LMCA and Class III only for high SYNTAX (>32) when surgically eligible.',
      '2': 'Both NOBLE and EXCEL showed higher repeat revascularisation with PCI than with CABG.',
      '3': 'CABG remains Class I across all left main anatomies in surgically eligible patients.',
      '4': 'Significant unprotected LMCA stenosis (≥50%) is a classic survival indication for revascularisation over medical therapy alone.',
    },
    pathophysiology:
      'Ostial and mid-shaft LMCA lesions lack bifurcation complexity and have excellent long-term DES durability when optimised with IVUS/OCT, unlike heavily calcified high-SYNTAX multivessel LMCA disease.',
    clinicalManagementImplications:
      'In contrast, when LMCA is paired with complex multivessel disease (SYNTAX ≥33), CABG is strongly favoured (Class I) and PCI is Class III in surgically eligible patients.',
    examinationPearl:
      'LMCA + Low SYNTAX (≤22) = CABG or PCI (both Class I in ESC 2024 CCS); LMCA + High SYNTAX (>32) = CABG (Class I), PCI (Class III if surgical candidate).',
    commonExaminationTrap:
      'Claiming EXCEL/NOBLE proved a huge survival difference between PCI and CABG in low-SYNTAX LMCA, or claiming PCI has lower repeat revascularisation.',
    guidelineIds: ['esc-2024-ccs', 'esc-eacts-2018-myocardial-revasc'],
    trialReferenceIds: ['trial-excel', 'trial-noble', 'trial-syntax'],
  }),

  buildAngioExpansionQuestion({
    num: 61,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Revascularisation strategy (PCI vs CABG)',
    subcategory: 'Ischaemic Cardiomyopathy Revascularisation',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation (REVIVED-BCIS2 vs STICHES)',
    diagnosticTitle: 'PCI vs CABG vs OMT in Severe Ischaemic Left Ventricular Dysfunction (REVIVED-BCIS2 & STICHES)',
    clinicalVignette:
      'A 68-year-old man with ischaemic cardiomyopathy (LVEF 28%), NYHA class II dyspnoea, NO limiting angina, and viable myocardium across 5 dysfunctional segments has severe two-vessel CAD (proximal LAD and RCA) without left main stenosis. He is on full quadruple GDMT (ARNI, beta-blocker, MRA, SGLT2i) plus ICD. He asks whether multivessel PCI will improve his survival or LVEF compared with continued OMT alone. Which evidence-based statement is accurate?',
    options: [
      'In REVIVED-BCIS2, multivessel PCI added to OMT in severe ischaemic LV dysfunction (LVEF ≤35% with viability, minimal angina) did NOT reduce all-cause death/HF hospitalisation and did NOT improve LVEF compared with OMT alone, whereas CABG (STICHES 10-year data) reduced long-term all-cause mortality in surgically eligible multivessel ischaemic HFrEF',
      'REVIVED-BCIS2 proved multivessel PCI improved LVEF by +15% and halved mortality compared with OMT',
      'Viability testing in REVIVED-BCIS2 strongly predicted LVEF recovery exclusively after PCI',
      'Neither CABG nor GDMT reduces mortality in severe ischaemic cardiomyopathy',
      'Routine PCI is Class I recommended solely to improve LVEF in asymptomatic ischaemic HFrEF',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In REVIVED-BCIS2 (2022), PCI plus OMT in patients with severe ischaemic LV dysfunction (LVEF ≤35%), extensive CAD, and demonstrable myocardial viability failed to reduce all-cause mortality or HF hospitalisation (37.2% vs 38.0%, HR 0.99) and produced NO incremental LVEF improvement over OMT alone (though quality of life improved transiently at 6–12 months). Conversely, STICH/STICHES showed CABG significantly reduced 10-year all-cause mortality (58.9% vs 66.1%) in surgically eligible patients with LVEF ≤35% and multivessel CAD—so ESC 2024 CCS assigns Class I to CABG (in surgical candidates) and only Class IIb to PCI as an alternative in high-surgical-risk/inoperable patients.',
    incorrectOptionExplanations: {
      '0': 'Correct — synthesises REVIVED-BCIS2 (neutral PCI for death/HF/LVEF vs modern GDMT) and STICHES (10-year CABG survival benefit in surgical candidates).',
      '1': 'REVIVED-BCIS2 showed zero difference in LVEF recovery or mortality/HF hospitalisation between PCI and OMT.',
      '2': 'The REVIVED-BCIS2 viability substudy showed scar burden—not viable hibernating myocardium—predicted prognosis, and viability did NOT identify patients benefiting from PCI.',
      '3': 'Both modern quadruple GDMT and CABG (STICHES) reduce mortality in ischaemic HFrEF.',
      '4': 'PCI solely to raise LVEF without angina/ACS/LMCA is NOT Class I after REVIVED-BCIS2.',
    },
    pathophysiology:
      'Modern quadruple heart failure GDMT drives potent reverse remodelling; unlike CABG (which shields distal beds from future proximal plaque ruptures), focal PCI in hibernating myocardium without ACS/angina did not add incremental survival benefit in REVIVED-BCIS2.',
    clinicalManagementImplications:
      'In surgically eligible patients with LVEF ≤35% and multivessel CAD, discuss CABG at the Heart Team; if inoperable/high surgical risk, optimise quadruple GDMT and reserve PCI primarily for refractory angina, ACS, or left main disease.',
    examinationPearl:
      'Ischaemic HFrEF (LVEF ≤35%): CABG = 10-yr survival benefit (STICHES, Class I); PCI = Neutral for death/HF/LVEF vs OMT (REVIVED-BCIS2, Class IIb if high surgical risk).',
    commonExaminationTrap:
      'Extrapolating STICHES (CABG) survival benefit directly to multivessel PCI in asymptomatic ischaemic HFrEF.',
    guidelineIds: ['esc-2024-ccs'],
    trialReferenceIds: ['trial-revived-bcis2'],
  }),

  buildAngioExpansionQuestion({
    num: 62,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Revascularisation strategy (PCI vs CABG)',
    subcategory: 'Complete Revascularisation in Chronic MVD',
    difficulty: 'Advanced',
    questionType: 'Functional vs anatomical completeness',
    diagnosticTitle: 'FFR-Guided PCI vs CABG in Three-Vessel CAD (FAME 3 Trial)',
    clinicalVignette:
      'A 67-year-old man with non-LMCA three-vessel CAD (SYNTAX score 28) is evaluated by the Heart Team. He asks whether using FFR guidance with modern second-generation drug-eluting stents makes PCI equal to CABG in three-vessel disease. What did the FAME 3 randomised trial demonstrate?',
    options: [
      'FFR-guided PCI did NOT meet non-inferiority compared with CABG for the 1-year composite of death, MI, stroke, or repeat revascularisation (and CABG had lower MI and repeat revascularisation at 3 years), though outcomes were comparable specifically in low-complexity SYNTAX (<23) subgroups',
      'FFR-guided PCI was statistically superior to CABG across all SYNTAX scores including >33',
      'FFR-guided PCI met non-inferiority at 1 year with lower myocardial infarction than CABG',
      'FAME 3 enrolled exclusively patients with acute STEMI cardiogenic shock',
      'FAME 3 proved FFR is unnecessary during multivessel PCI',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In FAME 3 (comparing FFR-guided current-generation DES PCI vs CABG in 1,500 patients with 3-vessel CAD without LMCA), FFR-guided PCI failed to meet non-inferiority to CABG at 1 year (10.6% vs 6.9%, HR 1.5), and at 3 years CABG maintained significantly lower myocardial infarction and repeat revascularisation (while death/MI/stroke difference narrowed and outcomes in low SYNTAX <23 favoured/matched PCI). Thus CABG remains preferred for intermediate/high-complexity 3-vessel CAD.',
    incorrectOptionExplanations: {
      '0': 'Correct — FAME 3 did NOT show non-inferiority of FFR-guided PCI vs CABG overall in 3VD, reinforcing CABG in intermediate/high SYNTAX scores.',
      '1': 'High SYNTAX (>32) strongly favours CABG over PCI.',
      '2': 'CABG—not PCI—achieved lower MI and repeat revascularisation rates in FAME 3.',
      '3': 'FAME 3 enrolled stable/NSTE-ACS three-vessel CAD patients without cardiogenic shock or STEMI.',
      '4': 'FFR still reduces unnecessary stenting and cost within PCI, even though CABG remained superior overall in complex 3VD.',
    },
    pathophysiology:
      'Surgical arterial conduits bypass long segments of proximal vulnerable plaque, reducing late spontaneous MI in diffuse three-vessel atherosclerosis compared with segmental stenting.',
    clinicalManagementImplications:
      'Use FAME 3 alongside SYNTAX and FREEDOM during Heart Team discussions to provide transparent, evidence-based informed consent for three-vessel CAD.',
    examinationPearl:
      'FAME 3 (3-vessel CAD, no LMCA): FFR-guided DES PCI did NOT meet non-inferiority vs CABG overall (CABG superior in SYNTAX ≥23; PCI competitive only in low SYNTAX <23).',
    commonExaminationTrap:
      'Assuming modern DES + FFR eliminated the clinical advantage of CABG in intermediate/high-SYNTAX three-vessel CAD.',
    guidelineIds: ['esc-2024-ccs', 'esc-eacts-2018-myocardial-revasc'],
    trialReferenceIds: ['trial-fame', 'trial-syntax'],
  }),

  buildAngioExpansionQuestion({
    num: 63,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Antithrombotic & HBR management',
    subcategory: 'ARC-HBR Criteria & Short DAPT (MASTER DAPT)',
    difficulty: 'Advanced',
    questionType: 'High bleeding risk DAPT duration',
    diagnosticTitle: 'Defining ARC-HBR and Abbreviated 1-Month DAPT After PCI (MASTER DAPT)',
    clinicalVignette:
      'A 79-year-old man with chronic kidney disease (eGFR 28 mL/min/1.73 m²), haemoglobin 10.4 g/dL, and a history of upper GI bleeding 4 months ago undergoes uncomplicated drug-eluting stent PCI of a mid-RCA lesion for chronic coronary syndrome. According to ARC-HBR consensus criteria and the MASTER DAPT trial / ESC 2024 CCS guidelines, how is his bleeding risk classified and what DAPT duration is appropriate?',
    options: [
      'High Bleeding Risk (ARC-HBR — meets ≥1 major criterion: haemoglobin <11 g/dL, spontaneous bleeding within 6 months, and eGFR <30 mL/min/1.73 m²) — abbreviated 1–3 months of DAPT followed by single antiplatelet therapy (clopidogrel or aspirin) is recommended',
      'Low Bleeding Risk — mandatory 12–36 months of prasugrel plus aspirin',
      'Not ARC-HBR because age ≥75 years is excluded from ARC-HBR criteria',
      'Stop all antiplatelet drugs immediately on day 1 after DES implantation',
      'Add low-dose rivaroxaban 2.5 mg twice daily on top of aspirin and ticagrelor',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under ARC-HBR 2019 consensus, High Bleeding Risk (≥4% 1-year BARC 3–5 bleeding) is defined by ≥1 MAJOR criterion (e.g., OAC use, severe CKD eGFR <30, Hb <11 g/dL, spontaneous bleeding <6 mo, thrombocytopenia <100×10⁹/L, active malignancy, recent ICH/ischaemic stroke) OR ≥2 MINOR criteria (age ≥75, eGFR 30–59, Hb 11–12.9 M / 11–11.9 F, spontaneous bleed 6–12 mo, chronic NSAID/steroids). This patient meets THREE major criteria plus one minor criterion! In MASTER DAPT (and ESC 2024 CCS), abbreviated 1-month DAPT (or 1–3 months) followed by SAPT significantly reduced major/clinically relevant non-major bleeding without increasing net adverse cardiac/cerebral events.',
    incorrectOptionExplanations: {
      '0': 'Correct — meets multiple ARC-HBR major criteria; abbreviated 1–3 month DAPT followed by SAPT (MASTER DAPT) reduces major bleeding without excess ischaemic harm.',
      '1': 'Prolonged potent DAPT (prasugrel) in an elderly patient with severe CKD, anaemia, and recent GI bleed poses catastrophic bleeding risk.',
      '2': 'Age ≥75 years is explicitly a MINOR ARC-HBR criterion (two minor or one major = HBR).',
      '3': 'Discontinuing all antiplatelet therapy on day 1 post-DES causes extreme risk of acute stent thrombosis; at least 1 month of DAPT (plus PPI gastroprotection) is standard.',
      '4': 'Adding vascular-dose rivaroxaban to DAPT causes excessive severe bleeding in HBR patients.',
    },
    pathophysiology:
      'Second-generation thin-strut biocompatible DES endothelialise rapidly, allowing safe early P2Y12 or aspirin de-escalation in HBR patients whose fatal/major bleeding hazard exceeds late stent thrombosis risk.',
    clinicalManagementImplications:
      'Always co-prescribe a proton pump inhibitor (Class I in all patients on DAPT at increased GI bleed risk; prefer pantoprazole/rabeprazole over omeprazole when using clopidogrel).',
    examinationPearl:
      'ARC-HBR = ≥1 Major (OAC, eGFR <30, Hb <11, bleed <6 mo, Plt <100k, active cancer) OR ≥2 Minor (Age ≥75, eGFR 30–59, mild anaemia) -> Short DAPT (1–3 mo, MASTER DAPT) + PPI!',
    commonExaminationTrap:
      'Treating a clear ARC-HBR patient with routine 12 months of potent ticagrelor/prasugrel DAPT.',
    guidelineIds: ['arc-hbr-2019-consensus', 'esc-2024-ccs', 'esc-2023-acs'],
    trialReferenceIds: ['trial-master-dapt'],
  }),

  buildAngioExpansionQuestion({
    num: 64,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Antithrombotic & HBR management',
    subcategory: 'Aspirin-Free P2Y12 Monotherapy (TWILIGHT)',
    difficulty: 'Advanced',
    questionType: 'Antiplatelet de-escalation post-PCI',
    diagnosticTitle: 'Ticagrelor Monotherapy After 3 Months of DAPT in High-Risk PCI (TWILIGHT)',
    clinicalVignette:
      'A 63-year-old man with diabetes underwent successful complex proximal LAD PCI for NSTEMI and has completed 3 months of aspirin + ticagrelor without ischaemic or bleeding events. Based on the TWILIGHT trial and ESC 2023 ACS / ACC-AHA 2025 ACS guidelines, what is the clinical effect of discontinuing aspirin at 3 months and continuing ticagrelor monotherapy through 12 months compared with 12 months of aspirin + ticagrelor?',
    options: [
      'Significantly reduces clinically relevant bleeding (BARC 2, 3, or 5) by ~44% with NO increase in all-cause death, myocardial infarction, or stroke (supported as a Class IIa / ACC-AHA Class I option after 1–3 months event-free DAPT)',
      'Triples the rate of subacute and late stent thrombosis',
      'Significantly increases all-cause mortality compared with 12 months of DAPT',
      'Requires doubling the ticagrelor maintenance dose to 180 mg twice daily',
      'Applies only to bare-metal stents and is contraindicated with drug-eluting stents',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the double-blind TWILIGHT trial (7,119 high-risk PCI patients event-free after 3 months of ticagrelor + aspirin), dropping aspirin and continuing ticagrelor 90 mg twice daily monotherapy reduced BARC 2, 3, or 5 bleeding from 7.1% to 4.0% (HR 0.56, p<0.001) with identical rates of death, MI, or stroke (3.9% vs 3.9%, p<0.001 for non-inferiority) and identical stent thrombosis (0.4% vs 0.6%). Both ESC 2023 ACS (Class IIa) and ACC/AHA 2025 ACS (Class I for ≥1 month DAPT -> ticagrelor monotherapy) endorse this strategy.',
    incorrectOptionExplanations: {
      '0': 'Correct — TWILIGHT proved ~44% lower BARC 2/3/5 bleeding with non-inferior death/MI/stroke and stent thrombosis when dropping aspirin after 3 months.',
      '1': 'Stent thrombosis rates were identically low (~0.4% vs 0.6%) with ticagrelor monotherapy.',
      '2': 'Death, MI, and stroke were strictly non-inferior (3.9% vs 3.9%), with no excess mortality.',
      '3': 'Standard maintenance ticagrelor 90 mg twice daily is continued (never doubled).',
      '4': 'TWILIGHT specifically enrolled patients receiving modern drug-eluting stents.',
    },
    pathophysiology:
      'Potent P2Y12 inhibition (ticagrelor) already suppresses thromboxane-dependent platelet aggregation substantially; removing aspirin spares gastric mucosal COX-1 prostaglandins and cuts GI bleeding nearly in half.',
    clinicalManagementImplications:
      'Note the key nuance from STOPDAPT-2 ACS: early drop to CLOPIDOGREL monotherapy at 1 month in ACS did NOT meet non-inferiority for ischaemic events (higher MI), whereas TICAGRELOR monotherapy (TWILIGHT / TICO / ULTIMATE-DAPT) preserved full ischaemic protection!',
    examinationPearl:
      'ACS early aspirin-drop (1–3 mo): Ticagrelor monotherapy = SAFE & cuts bleeding ~44% (TWILIGHT / TICO / ULTIMATE-DAPT); 1-month Clopidogrel monotherapy in ACS = higher MI (STOPDAPT-2 ACS).',
    commonExaminationTrap:
      'Assuming clopidogrel monotherapy at 1 month in non-HBR ACS has the same ischaemic safety as ticagrelor monotherapy.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
    trialReferenceIds: ['trial-twilight'],
  }),

  buildAngioExpansionQuestion({
    num: 65,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Antithrombotic & HBR management',
    subcategory: 'Atrial Fibrillation + PCI Antithrombotic Therapy',
    difficulty: 'Foundation',
    questionType: 'Triple vs dual antithrombotic therapy duration',
    diagnosticTitle: 'Antithrombotic Regimen in Patients with Atrial Fibrillation Undergoing PCI (AUGUSTUS / ESC 2024 AF)',
    clinicalVignette:
      'A 71-year-old man with persistent non-valvular atrial fibrillation (CHA₂DS₂-VA score 4) taking apixaban 5 mg twice daily undergoes uncomplicated PCI of a single mid-LAD lesion for NSTEMI. His stent thrombosis risk is average and bleeding risk is standard. According to the AUGUSTUS trial, ESC 2023 ACS, and ESC 2024 AF guidelines, what is the default antithrombotic strategy after PCI?',
    options: [
      'Short triple therapy (apixaban + clopidogrel + aspirin) for up to 1 week (in-hospital / discharge), then dual antithrombotic therapy (apixaban + clopidogrel) through 12 months, then apixaban monotherapy lifelong',
      'Triple therapy with warfarin + prasugrel + aspirin for a full 12 months',
      'Stop apixaban for 12 months and prescribe aspirin + ticagrelor alone',
      'Triple therapy with apixaban + ticagrelor + aspirin for 6 months routinely',
      'Apixaban + aspirin lifelong without ever using a P2Y12 inhibitor',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Across AUGUSTUS, RE-DUAL PCI, ENTRUST-AF PCI, and PIONEER AF-PCI, DOAC (at full stroke-prevention dose, e.g., apixaban 5 mg BID) + P2Y12 inhibitor (CLOPIDOGREL preferred; avoid prasugrel/ticagrelor in triple therapy due to severe bleeding) dramatically cuts major and intracranial bleeding versus VKA triple therapy. ESC 2023 ACS and ESC 2024 AF recommend default triple therapy (DOAC + clopidogrel + aspirin) for ≤1 week (extending up to 1 month ONLY in very high stent thrombosis risk), followed by DOAC + clopidogrel up to 12 months (6 months in CCS), then DOAC monotherapy alone lifelong (AFIRE / EPIC-CAD).',
    incorrectOptionExplanations: {
      '0': 'Correct — default ≤1 week triple therapy (DOAC + clopidogrel + aspirin), then DOAC + clopidogrel to 12 mo (ACS) or 6 mo (CCS), then DOAC monotherapy.',
      '1': 'Warfarin + prasugrel + aspirin for 12 months carries an unacceptable risk of fatal/intracranial haemorrhage (prasugrel/ticagrelor are Class III in triple therapy).',
      '2': 'Stopping OAC in AF with CHA₂DS₂-VA 4 exposes the patient to high cardioembolic stroke risk; DAPT does NOT substitute for OAC.',
      '3': 'Ticagrelor as part of triple therapy is Class III contraindicated due to extreme major bleeding.',
      '4': 'A P2Y12 inhibitor (clopidogrel) is mandatory after coronary stenting to prevent acute/subacute stent thrombosis.',
    },
    pathophysiology:
      'Dual pathway therapy (Factor Xa/IIa inhibition + P2Y12 blockade) prevents both left atrial fibrin-rich thromboembolism and coronary platelet-rich stent thrombosis while removing aspirin-mediated GI mucosal injury.',
    clinicalManagementImplications:
      'Remember to drop antiplatelet therapy completely after 12 months (or 6 months in stable CCS) and continue DOAC MONOTHERAPY (AFIRE and EPIC-CAD proved adding aspirin beyond 1 year increases bleeding without reducing ischaemic events).',
    examinationPearl:
      'AF + PCI default: ≤1 wk Triple (DOAC + Clopidogrel + Aspirin) -> Dual (DOAC + Clopidogrel) for 6 mo (CCS) or 12 mo (ACS) -> DOAC alone lifelong. NEVER prasugrel/ticagrelor in triple therapy!',
    commonExaminationTrap:
      'Leaving a patient with AF on DOAC + aspirin indefinitely beyond 1 year after PCI or combining ticagrelor with a DOAC and aspirin.',
    guidelineIds: ['esc-2024-af', 'esc-2023-acs', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 66,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Antithrombotic & HBR management',
    subcategory: 'P2Y12 Selection & Contraindications',
    difficulty: 'Foundation',
    questionType: 'Pharmacology and safety in ACS PCI',
    diagnosticTitle: 'Prasugrel vs Ticagrelor Selection and Contraindications in ACS PCI (ISAR-REACT 5 / TRITON-TIMI 38)',
    clinicalVignette:
      'A 62-year-old man (weight 82 kg) with a history of ischaemic stroke 3 years ago presents with acute anterior STEMI undergoing primary PCI. He has no history of intracranial haemorrhage or recent major bleeding. Which P2Y12 inhibitor is strictly CONTRAINDICATED in this patient, and which potent P2Y12 inhibitor is preferred?',
    options: [
      'Prasugrel is strictly CONTRAINDICATED (prior stroke/TIA = Class III Harm due to excess intracranial bleeding); Ticagrelor (180 mg load, 90 mg BID) is the preferred potent P2Y12 inhibitor',
      'Ticagrelor is strictly contraindicated due to prior ischaemic stroke; Prasugrel 10 mg daily is preferred',
      'Prasugrel 5 mg daily is safe and Class I recommended in patients with prior ischaemic stroke',
      'Both prasugrel and ticagrelor are contraindicated in prior ischaemic stroke; only aspirin monotherapy may be used',
      'Prasugrel should be routinely loaded pre-hospital in all NSTE-ACS patients before coronary angiography',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In TRITON-TIMI 38, prasugrel caused net clinical HARM (markedly increased fatal and intracranial bleeding) in patients with ANY history of prior stroke or TIA — making prior stroke/TIA an absolute Class III contraindication to prasugrel (even at reduced 5 mg dose!). By contrast, prior ischaemic stroke is NOT a contraindication to ticagrelor (only prior intracranial haemorrhage is contraindicated), making ticagrelor the preferred potent P2Y12 inhibitor here.',
    incorrectOptionExplanations: {
      '0': 'Correct — prior stroke/TIA is an absolute contraindication to prasugrel; ticagrelor is preferred when no prior ICH exists.',
      '1': 'Reverses the contraindication: prasugrel—not ticagrelor—is contraindicated in prior ischaemic stroke/TIA.',
      '2': 'Dose reduction to prasugrel 5 mg applies to age ≥75 years or weight <60 kg WITHOUT stroke/TIA; prior stroke/TIA remains an absolute contraindication to ANY prasugrel dose.',
      '3': 'Ticagrelor (or clopidogrel if HBR) is appropriate with prior ischaemic stroke; aspirin alone post-STEMI stenting causes acute stent thrombosis.',
      '4': 'ACCOAST proved routine prasugrel pretreatment in NSTE-ACS prior to knowing coronary anatomy increases major bleeding without ischaemic benefit (Class III Harm).',
    },
    pathophysiology:
      'Prasugrel is an irreversible thienopyridine prodrug achieving intense platelet inhibition; cerebrovascular microangiopathy in prior stroke/TIA patients confers extreme vulnerability to intracerebral haemorrhage.',
    clinicalManagementImplications:
      'Note that in NSTE-ACS patients WITHOUT stroke/TIA proceeding to PCI once anatomy is defined, ESC 2023 ACS gives Class IIa preference to prasugrel over ticagrelor based on ISAR-REACT 5 (lower death/MI/stroke without excess bleeding).',
    examinationPearl:
      'Prasugrel "Never / Half / Never-pre-cath": NEVER in prior stroke/TIA; HALF dose (5 mg) if ≥75 yr or <60 kg; NEVER pretreat NSTE-ACS before angiography (ACCOAST).',
    commonExaminationTrap:
      'Prescribing reduced-dose prasugrel 5 mg to a patient with a history of ischaemic stroke or TIA.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 67,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Interventional complications & bailout',
    subcategory: 'Coronary Perforation (Ellis Classification)',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Emergency cath-lab bailout',
    diagnosticTitle: 'Immediate Management of Ellis Type III Large-Vessel Coronary Perforation',
    clinicalVignette:
      'During high-pressure non-compliant post-dilatation (20 atm) of a heavily calcified mid-LAD stent, angiography suddenly reveals a free jet of contrast extravasating rapidly into the pericardial space through a >1 mm tear (Ellis Type III perforation). Within 60 seconds, the patient’s blood pressure drops to 76/48 mmHg with pulsus paradoxus and fluoroscopic loss of cardiac border motion. What is the single most important IMMEDIATE first manoeuvre?',
    options: [
      'Immediately inflate a 1:1 sized semi-compliant balloon right at the perforation site at low pressure (6–8 atm) to achieve haemostasis while simultaneously preparing a covered stent (using ping-pong dual-guide technique if needed) and emergent pericardiocentesis',
      'Immediately withdraw the coronary guidewire completely from the LAD so the perforation can clot spontaneously',
      'Administer full-dose intravenous protamine immediately while the guidewire and deflated balloon remain across the newly deployed stent before achieving balloon tamponade',
      'Inject 500 mcg intracoronary adenosine to vasodilate the vessel',
      'Wait 15 minutes for surgical backup before inflating a balloon at the perforation site',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'An Ellis Type III coronary perforation causes rapid cardiac tamponade and death within minutes. The absolute #1 immediate life-saving step is IMMEDIATE low-pressure (6–8 atm) 1:1 balloon inflation directly over the perforation site to halt intrapericardial bleeding—NEVER pull the guidewire! Simultaneously call for echocardiography/pericardiocentesis (autotransfusing pericardial blood if needed), stop anticoagulants (reserve protamine ONLY after equipment is out or if bleeding persists refractory to mechanical sealing, to avoid thrombosing the entire coronary/guide), and deliver a PTFE/polyurethane covered stent (often via a second "ping-pong" guide catheter to minimise balloon deflation time).',
    incorrectOptionExplanations: {
      '0': 'Correct — immediate 1:1 low-pressure balloon tamponade over the perforation (never losing wire!) + emergent pericardiocentesis + covered stent delivery (ping-pong guide technique).',
      '1': 'Pulling the guidewire destroys your only track to tamponade the bleed or deliver a covered stent—a fatal error.',
      '2': 'Giving protamine prematurely while catheters and wires sit in the coronary tree can cause catastrophic global coronary/stent thrombosis; mechanical balloon tamponade MUST come first.',
      '3': 'Vasodilators worsen extravasation and hypotension.',
      '4': 'Waiting 15 minutes during an active Ellis Type III jet causes fatal tamponade arrest.',
    },
    pathophysiology:
      'Ellis classification: Type I = extraluminal crater without extravasation; Type II = pericardial/myocardial blush without ≥1 mm jet; Type III = frank extravasation through ≥1 mm frank perforation (highest tamponade/mortality); Type III-CS = cavity spilling into a cardiac chamber.',
    clinicalManagementImplications:
      'Distinguish large proximal vessel Ellis III perforation (treated with covered stent) from distal small-vessel wire perforation (treated with prolonged balloon occlusion + fat/microcoil/thrombin embolisation via microcatheter).',
    examinationPearl:
      'Ellis III perforation reflex: (1) BALLOON UP IMMEDIATELY (never lose wire!), (2) Pericardiocentesis if tamponade, (3) Covered stent via ping-pong dual guide for large proximal vessel (or coils/fat for distal wire perf), (4) Protamine cautiously only once safe.',
    commonExaminationTrap:
      'Giving protamine BEFORE inflating a haemostatic balloon or pulling the guidewire out in panic.',
    guidelineIds: ['esc-2024-ccs', 'esc-2023-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 68,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Interventional complications & bailout',
    subcategory: 'Iatrogenic Aortocoronary Dissection',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Emergency bailout (Dunning Classification)',
    diagnosticTitle: 'Dunning Classification and Bailout Management of Iatrogenic Aortocoronary Dissection',
    clinicalVignette:
      'During aggressive deep intubation of the right coronary artery ostium with an Amplatz Left 1 (AL1) guiding catheter, a forceful contrast injection creates an ostial RCA dissection that extends retrogradely 25 mm into the right sinus of Valsalva and proximal ascending aorta (Dunning Class II, <40 mm). The guidewire remains safely inside the true distal RCA lumen and the patient is haemodynamically stable without aortic regurgitation. What is the most appropriate immediate management?',
    options: [
      'Stop ALL further contrast injections immediately, confirm true-lumen wire position (e.g., IVUS), and promptly seal the coronary ostial entry tear with a drug-eluting stent protruding 1–2 mm into the aorta, followed by urgent CT aortography and close ICU monitoring',
      'Perform repeated large-volume aortic root contrast injections every 2 minutes to monitor flap progression',
      'Pull the guidewire out immediately and observe medically without sealing the ostial entry tear',
      'Administer intravenous fibrinolysis to dissolve the intramural haematoma',
      'Advance the AL1 catheter deeper into the RCA ostium to compress the flap',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In Dunning classification of iatrogenic aortocoronary dissection: Class I = confined to ipsilateral sinus of Valsalva; Class II = extends into ascending aorta <40 mm; Class III = extends ≥40 mm up the ascending aorta. Stopping ALL contrast injections immediately prevents hydraulic propagation up the aorta. For Class I and stable Class II dissections with true-lumen wire access, rapid ostial coronary stenting seals the retrograde entry tear—halting progression and avoiding open surgery—followed by urgent CT aortography to track healing. Class III (>40 mm), haemodynamic instability, acute severe AR, or inability to seal the entry tear mandates urgent cardiac surgery.',
    incorrectOptionExplanations: {
      '0': 'Correct — halt contrast immediately, seal the ostial entry tear with a stent (confirming true lumen), and monitor closely with urgent CT aortography.',
      '1': 'Every additional contrast injection pressurises the false lumen and drives a Class II dissection into a lethal Class III/Type A aortic dissection.',
      '2': 'Losing true-lumen wire access prevents ostial sealing and risks acute RCA occlusion plus aortic propagation.',
      '3': 'Fibrinolysis is strictly contraindicated in aortic dissection and causes catastrophic rupture.',
      '4': 'Deeper AL1 engagement mechanically extends the ostial tear.',
    },
    pathophysiology:
      'Aggressive catheter tip trauma (classically AL1/EBU in the RCA ostium) plus high-pressure hydraulic contrast injection shears the ostial media and propagates retrogradely into the aortic root wall.',
    clinicalManagementImplications:
      'Once the ostial entry port is sealed by a stent, systemic blood pressure control (target SBP 100–120 mmHg) and serial CTA confirm complete resolution of the aortic intramural haematoma over days.',
    examinationPearl:
      'Dunning aortocoronary dissection: I = Sinus only; II = Ascending aorta <40 mm -> STOP contrast + SEAL ostium with stent! III = ≥40 mm -> Urgent surgery (still seal ostium if wire in true lumen).',
    commonExaminationTrap:
      'Taking extra cine runs ("just to see how far it went") which hydraulically blasts the dissection into the aortic arch.',
    guidelineIds: ['esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 69,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Interventional complications & bailout',
    subcategory: 'Retroperitoneal Haematoma',
    difficulty: 'Advanced',
    questionType: 'Vascular access complication management',
    diagnosticTitle: 'High Femoral Puncture and Retroperitoneal Haematoma Recognition & Management',
    clinicalVignette:
      'Two hours after transfemoral complex PCI (8 Fr sheath) in a 72-year-old woman on heparin and DAPT, she develops severe lower abdominal/flank pain, diaphoresis, tachycardia (118 bpm), and hypotension (78/46 mmHg). Her haemoglobin drops by 3.4 g/dL, yet physical examination of the groin shows NO visible external haematoma or bruit. Review of the femoral angiogram reveals the arteriotomy was placed ABOVE the inferior epigastric artery and above the femoral head. What is the diagnosis and immediate management?',
    options: [
      'Retroperitoneal haemorrhage from a high external iliac arteriotomy — immediately administer IV crystalloids/blood transfusion, stop/reverse anticoagulation, obtain urgent CT abdomen/pelvis (or contralateral femoral angiography), and perform endovascular balloon tamponade / covered stenting if unstable despite resuscitation',
      'Vagal sheath-removal reaction — administer 0.5 mg IV atropine alone and observe',
      'Benign superficial groin bruising — apply a tight sandbag over the inguinal ligament and discharge',
      'Contrast anaphylaxis — administer subcutaneous epinephrine alone without fluids or crossmatch',
      'Isolated femoral pseudoaneurysm — treat immediately with blind ultrasound-guided thrombin injection',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A high puncture ABOVE the inguinal ligament / inferior epigastric artery enters the external iliac artery, where there is no bony femoral head behind the vessel to allow manual compression—causing silent, massive bleeding into the retroperitoneal space with NO external groin swelling. Immediate volume/blood resuscitation, reversing anticoagulation, and urgent contralateral angiography with endovascular balloon tamponade/covered stent (or surgical repair if refractory) are life-saving.',
    incorrectOptionExplanations: {
      '0': 'Correct — high puncture above the inferior epigastric artery causes retroperitoneal bleed (hypotension + flank pain + Hb drop without groin swelling); resuscitate + endovascular balloon/covered stent if unstable.',
      '1': 'Vasovagal reactions present with BRADYCARDIA (not tachycardia 118 bpm) and no 3.4 g/dL haemoglobin drop.',
      '2': 'External groin pressure cannot compress the external iliac artery above the pelvic brim and delays life-saving resuscitation.',
      '3': 'Haemoglobin drop of 3.4 g/dL with flank pain after a high femoral stick is haemorrhagic shock, not anaphylaxis.',
      '4': 'Pseudoaneurysm causes a pulsatile groin mass/bruit, typically from a LOW puncture (SFA/profunda), not silent massive retroperitoneal bleeding from a high external iliac puncture.',
    },
    pathophysiology:
      'The ideal femoral puncture zone is the middle third of the femoral head (common femoral artery, BELOW the inferior epigastric artery and ABOVE the CFA bifurcation) so manual compression presses the artery directly against bone.',
    clinicalManagementImplications:
      'Always use real-time ultrasound guidance + fluoroscopic femoral head localisation whenever femoral access is required, and prefer radial access as default (Class I).',
    examinationPearl:
      'High femoral stick (above inferior epigastric artery) = Retroperitoneal bleed (tachycardia, flank pain, falling Hb, clean groin). Low stick (below CFA bifurcation) = Pseudoaneurysm / AV fistula.',
    commonExaminationTrap:
      'Excluding major access-site bleeding simply because the anterior groin looks flat and soft.',
    guidelineIds: ['esc-2023-acs', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 70,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'Interventional complications & bailout',
    subcategory: 'Coronary Air Embolism',
    difficulty: 'Foundation',
    questionType: 'Acute cath-lab complication bailout',
    diagnosticTitle: 'Immediate Management of Massive Iatrogenic Coronary Air Embolism',
    clinicalVignette:
      'Immediately after exchanging an intravascular imaging catheter through the guiding catheter into the right coronary artery, the next contrast puff reveals a column of multiple round, mobile radiolucent bubbles stalling in the mid-RCA with abrupt TIMI 0 flow, inferior ST elevation, severe chest pain, and hypotension (74/48 mmHg). What is the most appropriate immediate management?',
    options: [
      'Administer 100% high-flow inspired oxygen (accelerates nitrogen washout), support blood pressure with IV vasopressors/atropine, and attempt targeted air aspiration via an aspiration catheter/microcatheter (or forceful saline/heparinised blood flush and wire fragmentation if persistent)',
      'Immediately deploy a covered stent over the radiolucent air bubbles',
      'Administer intravenous protamine and wait 30 minutes without oxygen',
      'Reduce inspired oxygen to room air (21%) to prevent hyperoxic vasoconstriction',
      'Perform emergency pericardiocentesis for presumed Ellis Type III perforation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Massive coronary air embolism causes acute mechanical microvascular air-lock and ischaemic/arrhythmic collapse (most commonly in the RCA because the right coronary ostium lies anteriorly/superiorly in the supine patient!). Immediate management includes: (1) 100% FiO₂ (creates a steep nitrogen diffusion gradient that rapidly shrinks air bubbles), (2) aggressive haemodynamic/rhythm support (vasopressors, atropine/pacing for RCA bradycardia/HB, defibrillation if VF), and (3) mechanical air clearance by direct suction via an aspiration catheter or over-the-wire balloon/microcatheter, or wire agitation/heparinised saline flushing to disperse bubbles distally.',
    incorrectOptionExplanations: {
      '0': 'Correct — 100% O₂ (nitrogen washout) + haemodynamic support + direct catheter aspiration/mechanical dispersion rapidly restores coronary flow.',
      '1': 'Deploying a stent does nothing to clear intraluminal air and adds permanent thrombogenic metal.',
      '2': 'Protamine does not treat air embolism and risks coronary thrombosis; omitting 100% O₂ delays bubble resorption.',
      '3': 'Room air contains ~79% nitrogen, preventing rapid diffusion-driven shrinkage of nitrogen-rich air emboli; 100% O₂ is mandatory.',
      '4': 'Round mobile intraluminal bubbles without pericardial contrast extravasation are air embolism, not perforation.',
    },
    pathophysiology:
      'Air emboli consist of ~78% nitrogen, which dissolves slowly in blood; breathing 100% oxygen washes nitrogen out of pulmonary capillary blood, establishing a steep partial-pressure gradient that rapidly extracts nitrogen from the coronary bubbles.',
    clinicalManagementImplications:
      'Prevent air embolism strictly by allowing passive back-bleeding from the Y-connector after every catheter/balloon/IVUS withdrawal, inspecting the manifold/power injector line before every injection, and never aspirating rapidly with a closed Tuohy valve.',
    examinationPearl:
      'Supine cath lab -> RCA ostium sits highest anteriorly -> most common site of air embolism -> 100% O₂ (washes out N₂) + Pressors/Atropine + Aspiration catheter!',
    commonExaminationTrap:
      'Withholding 100% oxygen due to routine STEMI normoxia rules (air embolism is a mandatory indication for 100% FiO₂!).',
    guidelineIds: ['esc-2023-acs', 'esc-2024-ccs'],
  }),
];
