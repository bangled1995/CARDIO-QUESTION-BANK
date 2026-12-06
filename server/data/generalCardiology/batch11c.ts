/**
 * Phase 7A General Cardiology Question Bank — Batch 11C (GC-0526 to GC-0538)
 * Categories: Echocardiography principles (1), Advanced cardiac imaging (2),
 * Interventional cardiology (3), Preventive cardiology and dyslipidaemia (3),
 * Hypertension (2), Pulmonary hypertension (1), Adult congenital heart disease (1).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_11C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0526',
    batchId: 'phase-7a-batch-11',
    title: 'Mitral regurgitation PISA calculation pitfalls in eccentric and late-systolic jets',
    category: 'Echocardiography principles',
    subcategory: 'Quantitative mitral regurgitation severity assessment (PISA / EROA / RVol)',
    learningObjective: 'Recognize the major technical pitfalls of single-frame PISA in mitral regurgitation—including overestimation in non-holosystolic (mid-to-late systolic) mitral valve prolapse and underestimation/distortion in elliptical orifices or eccentric wall-hugging jets.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '48-year-old woman with bileaflet mitral valve prolapse undergoing quantitative TTE for asymptomatic mitral regurgitation.',
    medicalHistory: 'Incidental mid-to-late systolic click and late-systolic murmur; normal exercise tolerance.',
    clinicalExamination: 'BP 118/72 mmHg, HR 66 bpm, mid-systolic click followed by a soft late-systolic apical murmur.',
    clinicalVignette:
      'An asymptomatic 48-year-old woman with bileaflet mitral valve prolapse undergoes TTE. Colour M-mode and CW Doppler reveal that her mitral regurgitation occurs exclusively during the final 35% of systole (late-systolic MR). A single mid-to-late systolic frame PISA measurement yields an instantaneous EROA of 0.44 cm² (suggesting severe MR ≥0.40 cm²). However, her LV dimensions are completely normal (LVEDD 46 mm, LVEF 64%), left atrial volume index is normal (26 mL/m²), mitral inflow is A-wave dominant (E 0.65 m/s), pulmonary vein flow is normal systolic-dominant, and volumetric regurgitant volume is only 26 mL. Why did single-frame PISA overestimate MR severity?',
    investigations: [
      { label: 'Quantitative MR Assessment', value: 'Late-systolic MR only; single-frame PISA EROA 0.44 cm², volumetric RVol 26 mL, LAVI 26 mL/m², LVEDD 46 mm', abnormal: true },
    ],
    options: [
      'PISA cannot be applied to any primary mitral regurgitation caused by leaflet prolapse',
      'Single-frame peak PISA assumes a constant holosystolic orifice; in late-systolic mitral valve prolapse it severely OVERESTIMATES total regurgitant volume because regurgitation occurs over only a brief fraction of systole—making volumetric regurgitant volume/fraction (and CMR if needed) essential',
      'The normal left atrial volume proves she has severe acute mitral regurgitation requiring urgent surgery',
      'A-wave dominant mitral inflow (E 0.65 m/s) is a specific sign of severe chronic mitral regurgitation',
      'Nyquist limit shifting toward the jet direction always reduces the calculated PISA radius',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Under the 2017 ASE Native Valvular Regurgitation guidelines, single-frame PISA calculates an instantaneous peak EROA and multiplies it by the full holosystolic CW VTI, implicitly assuming the orifice remains open throughout all of systole. In mid-to-late systolic mitral valve prolapse, the orifice only opens in late systole—so peak single-frame EROA dramatically OVERESTIMATES true regurgitant burden! Corroborating markers here (normal LV size, normal LAVI 26 mL/m², low mitral E velocity 0.65 m/s, normal systolic-dominant PV flow, and volumetric RVol 26 mL) confirm mild-to-moderate MR rather than severe MR.',
    incorrectOptionExplanations: {
      '0': 'PISA is well-validated for holosystolic central/prolapse MR when hemispherical convergence is present and corroborated by integrated parameters.',
      '2': 'She is asymptomatic with a chronic click-murmur and volumetric RVol of only 26 mL (severe MR requires RVol ≥60 mL).',
      '3': 'Severe MR typically produces E-wave dominance (E >1.2 m/s) due to elevated LA volume/pressure, NOT low E 0.65 m/s.',
      '4': 'Lowering the Nyquist limit (baseline shift in the direction of the jet) ENLARGES the hemispheric PISA radius so it can be measured more accurately.',
    },
    pathophysiology:
      'In non-holosystolic prolapse, leaflet coaptation remains intact during early-to-mid systole and fails only in late systole, limiting total regurgitant volume despite a transiently wide late-systolic orifice.',
    clinicalReasoning:
      'Late-systolic MVP + peak PISA EROA 0.44 cm² discordant with normal LV/LA, E 0.65 m/s, and RVol 26 mL -> classic non-holosystolic PISA overestimation trap -> integrate volumetric RVol (or CMR) rather than relying on single-frame PISA.',
    clinicalManagementImplications:
      'Always integrate qualitative, semi-quantitative, and quantitative parameters (and cardiac MRI when echo parameters remain discordant) before referring asymptomatic MVP patients for surgery.',
    examinationPearl:
      'MR PISA Pitfalls (2017 ASE): (1) Non-holosystolic (late-systolic) MVP -> single-frame PISA OVERESTIMATES severity! (2) Elliptical/crescentic orifice in secondary MR -> PISA UNDERESTIMATES EROA! Always corroborate with LV/LA size, E velocity (>1.2 m/s), PV systolic reversal, and RVol/CMR!',
    commonExaminationTrap:
      'Referring an asymptomatic patient with late-systolic MVP for mitral surgery based solely on a single-frame PISA EROA ≥0.40 cm² despite normal LV/LA and low regurgitant volume.',
    guidelineIds: [
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0527',
    batchId: 'phase-7a-batch-11',
    title: 'Updated Lake Louise Criteria (2018) for acute myocarditis on cardiac MRI',
    category: 'Advanced cardiac imaging',
    subcategory: 'Cardiac MRI tissue characterization in myocarditis',
    learningObjective: 'Apply the 2018 Updated Lake Louise Criteria requiring BOTH a T2-based myocardial oedema criterion (T2-weighted imaging or elevated T2 mapping) AND a T1-based non-ischaemic myocardial injury criterion (elevated native T1, elevated ECV, or non-ischaemic LGE).',
    difficulty: 'Advanced',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '27-year-old man presenting with chest pain, elevated hs-cTnT (980 ng/L), and unobstructed coronary arteries 5 days after viral gastroenteritis.',
    medicalHistory: 'Previously healthy; normal resting echocardiography.',
    clinicalExamination: 'BP 120/74 mmHg, HR 78 bpm, afebrile, normal cardiac exam.',
    clinicalVignette:
      'A 27-year-old man with recent viral gastroenteritis presents with acute chest pain, hs-cTnT 980 ng/L, and unobstructed epicardial coronary arteries on CT angiography. He undergoes 1.5 T cardiac MRI on day 3. Parametric mapping reveals regionally elevated native T2 (62 ms, lab upper limit 54 ms) and regional subepicardial hyperintensity on T2-STIR in the basal inferolateral wall, alongside elevated native T1 (1,140 ms), ECV 34%, and patchy subepicardial/mid-wall late gadolinium enhancement in the basal-to-mid inferolateral wall sparing the subendocardium. How do these findings satisfy the 2018 Updated Lake Louise Criteria?',
    investigations: [
      { label: 'Cardiac MRI (1.5 T)', value: 'Regional ↑T2 (62 ms) & T2-STIR oedema + ↑native T1 (1,140 ms), ECV 34%, subepicardial inferolateral LGE', abnormal: true },
    ],
    options: [
      'They diagnose acute transmural circumflex myocardial infarction because inferolateral LGE is present',
      'They are non-diagnostic because endomyocardial biopsy is mandatory before CMR can identify acute myocarditis',
      'They exclude acute myocarditis because subendocardial sparing rules out myocardial injury',
      'They meet the 2018 Updated Lake Louise Criteria ("2-out-of-2" main criteria): BOTH a T2-based criterion (myocardial oedema on T2 mapping/T2-STIR) AND a T1-based criterion (non-ischaemic myocardial injury on native T1/ECV/subepicardial LGE) are positive',
      'They satisfy the Lake Louise Criteria only because a large pericardial effusion is present',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The 2018 Updated Lake Louise Criteria increased diagnostic accuracy for acute myocarditis by integrating quantitative parametric mapping into a streamlined "2-of-2" framework: (1) At least ONE T2-based criterion indicating myocardial OEDEMA (regional/global elevated T2 mapping OR regional T2-weighted signal intensity increase), AND (2) At least ONE T1-based criterion indicating NON-ISCHAEMIC MYOCARDIAL INJURY (elevated native T1, elevated ECV, OR non-ischaemic subepicardial/mid-wall LGE). Supportive criteria (pericardial effusion/enhancement or regional LV dysfunction) increase specificity but are not mandatory. Subepicardial inferolateral LGE sparing the subendocardium is the hallmark non-ischaemic myocarditis pattern.',
    incorrectOptionExplanations: {
      '0': 'Ischaemic infarction ALWAYS involves the subendocardium first (wavefront phenomenon); subepicardial LGE sparing the subendocardium is classic non-ischaemic myocarditis.',
      '1': 'In clinically stable uncomplicated myocarditis, CMR is the non-invasive diagnostic gold standard; EMB is reserved for fulminant, haemodynamically unstable, refractory arrhythmic, or suspected giant-cell/eosinophilic/ICI myocarditis.',
      '2': 'Subendocardial sparing is the signature feature distinguishing non-ischaemic myocarditis from ischaemic MI.',
      '4': 'Pericardial effusion is a supportive finding, not one of the two mandatory primary tissue criteria.',
    },
    pathophysiology:
      'Viral-triggered immune inflammation causes interstitial myocardial oedema (prolonging T2 relaxation time) and myocyte necrosis/extracellular expansion (prolonging native T1, raising ECV, and retaining gadolinium in a subepicardial/mid-wall pattern).',
    clinicalReasoning:
      'Young man + viral prodrome + troponin rise + normal coronaries + CMR showing T2 oedema (↑T2 map/STIR) AND T1 non-ischaemic injury (↑T1/ECV + subepicardial LGE) -> positive 2018 Updated Lake Louise Criteria.',
    clinicalManagementImplications:
      'Advise abstinence from strenuous/competitive exercise for 3–6 months (with repeat CMR/Holter/exercise testing prior to return to sport) and follow LVEF and arrhythmias closely.',
    examinationPearl:
      '2018 Updated Lake Louise Criteria = "T2 + T1" (1 T2-based oedema marker [T2 map or T2-STIR] + 1 T1-based non-ischaemic injury marker [T1 map, ECV, or subepicardial/mid-wall LGE])! Subepicardial inferolateral LGE = classic viral myocarditis!',
    commonExaminationTrap:
      'Confusing subepicardial LGE (non-ischaemic myocarditis) with subendocardial LGE (ischaemic MI), or citing the outdated 2009 2-of-3 EGE rule.',
    guidelineIds: [
      { id: 'lake-louise-2018-myocarditis-cmr', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0528',
    batchId: 'phase-7a-batch-11',
    title: 'CAD-RADS 2.0 reporting on coronary CT angiography: plaque burden (P1–P4) and high-risk plaque (HRP) modifiers',
    category: 'Advanced cardiac imaging',
    subcategory: 'Coronary CT angiography (CAD-RADS 2.0)',
    learningObjective: 'Interpret CAD-RADS 2.0 stenosis categories, plaque burden P-modifiers (P1–P4), high-risk plaque (HRP: ≥2 vulnerable features), and ischaemia (I) modifiers to guide preventive therapy and functional testing.',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '56-year-old man with atypical exertional chest discomfort undergoing coronary CT angiography.',
    medicalHistory: 'Former smoker, mild hypercholesterolaemia (LDL-C 3.8 mmol/L), currently on no medications.',
    clinicalExamination: 'BP 130/78 mmHg, HR 64 bpm, normal cardiopulmonary examination.',
    clinicalVignette:
      'A 56-year-old man with atypical exertional chest discomfort undergoes coronary CT angiography, which is reported as "CAD-RADS 3 / P3 / HRP". Specifically, there is a 55% proximal LAD stenosis containing positive arterial remodelling, a low-attenuation lipid-rich core (<30 HU), and spotty calcification, with extensive overall atherosclerotic plaque burden across all three vessels (segment involvement score 7). Under the 2022 SCCT/ACC/AHA CAD-RADS 2.0 consensus, what does this standardized report indicate and require?',
    investigations: [
      { label: 'CCTA Report', value: 'CAD-RADS 3 (50–69% stenosis) / P3 (severe plaque burden) / HRP (≥2 high-risk plaque features)', abnormal: true },
    ],
    options: [
      'Normal coronary arteries requiring reassurance without lipid-lowering therapy',
      'Critical ≥90% left main stenosis mandating emergency CABG tonight',
      'Non-diagnostic CT scan due to severe motion artefact requiring immediate repeat CT',
      'Moderate (50–69%) epicardial stenosis (CAD-RADS 3) with severe overall plaque burden (P3) and high-risk vulnerable plaque features (HRP: ≥2 of positive remodelling, low-attenuation plaque <30 HU, spotty calcification, napkin-ring sign); initiate aggressive preventive pharmacotherapy (high-intensity statin) and consider functional ischaemia assessment (CT-FFR or stress imaging)',
      'Total chronic occlusion (100%) requiring immediate retrograde CTO PCI',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under CAD-RADS 2.0 (2022 SCCT/ACC/AHA): CAD-RADS 3 denotes moderate maximal stenosis (50–69%); P3 denotes severe overall coronary plaque burden (e.g., CAC 301–999 or SIS 5–7); and the HRP modifier signifies ≥2 high-risk ("vulnerable") plaque features out of four: (1) positive remodelling, (2) low-attenuation plaque (<30 HU), (3) spotty calcification, and (4) napkin-ring sign. Management of CAD-RADS 3 / P3 / HRP combines aggressive preventive pharmacotherapy (high-intensity statin, risk-factor control, consideration of aspirin/antianginals) PLUS functional assessment (CT-FFR, stress echo, CMR, or PET/SPECT) to determine whether the 50–69% lesion is flow-limiting.',
    incorrectOptionExplanations: {
      '0': 'Normal coronaries are CAD-RADS 0; CAD-RADS 3/P3/HRP carries substantial future ACS risk without aggressive prevention.',
      '1': 'Left main ≥50% or 3-vessel ≥70% corresponds to CAD-RADS 4B, not CAD-RADS 3.',
      '2': 'Non-diagnostic studies are coded CAD-RADS N.',
      '4': 'Total occlusion (100%) is coded CAD-RADS 5.',
    },
    pathophysiology:
      'Thin-cap fibroatheromas with large necrotic lipid cores (<30 HU), outward positive remodelling, microcalcification, and napkin-ring attenuation are prone to fibrous cap rupture and acute coronary thrombosis even when luminal stenosis is only moderate (50–69%).',
    clinicalReasoning:
      'CAD-RADS 3 (50–69%) + P3 (severe plaque burden) + HRP (≥2 vulnerable plaque features) -> aggressive prevention (high-intensity statin) + functional testing (CT-FFR or stress imaging) before considering invasive angiography.',
    clinicalManagementImplications:
      'Start high-intensity statin immediately (targeting aggressive LDL-C reduction) and perform CT-FFR or non-invasive stress imaging rather than reflexive PCI of a 55% stenosis.',
    examinationPearl:
      'CAD-RADS 2.0 Essentials: 3 = 50–69% (functional test + aggressive prevention); 4A = 1–2 vessel 70–99%; 4B = LM ≥50% or 3V ≥70%; 5 = 100% occlusion! HRP = ≥2 of: Positive remodelling, Low-attenuation (<30 HU), Spotty calcium, Napkin-ring sign!',
    commonExaminationTrap:
      'Sending a CAD-RADS 3 (50–69%) lesion straight to stenting without functional/CT-FFR verification, or ignoring the P3/HRP modifiers for aggressive statin therapy.',
    guidelineIds: [
      { id: 'scct-acc-aha-2022-cadrads2', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scct-2021-plaque-cac-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0529',
    batchId: 'phase-7a-batch-11',
    title: 'Intravascular imaging (IVUS/OCT) guidance for complex PCI (2024 ESC CCS & Kang et al. Left Main MSA Criteria)',
    category: 'Interventional cardiology',
    subcategory: 'Intracoronary imaging-guided PCI',
    learningObjective: 'Apply the 2024 ESC CCS Class I, Level A recommendation for intravascular imaging (IVUS or OCT) guidance during complex PCI, and distinguish observational Kang et al. (2011) IVUS MSA segment cutoffs from formal guideline recommendations.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '67-year-old man scheduled for PCI of a distal unprotected left main bifurcation lesion (Medina 1,1,1).',
    medicalHistory: 'Low-to-intermediate SYNTAX score (21), severe COPD making CABG high-risk; Heart Team recommends PCI.',
    clinicalExamination: 'BP 128/74 mmHg, HR 66 bpm, stable CCS class III angina.',
    clinicalVignette:
      'A 67-year-old man with severe COPD and a distal unprotected left main true bifurcation stenosis (Medina 1,1,1; SYNTAX score 21) is selected by the Heart Team for complex PCI. Under the 2024 ESC Chronic Coronary Syndromes guidelines (incorporating RENOVATE-COMPLEX-PCI, OCTOBER, and ILUMIEN IV evidence), what is the class of recommendation for intravascular imaging guidance (IVUS or OCT) during this procedure, and how are the observational Kang et al. (2011) post-stent IVUS minimum stent area (MSA) cutoffs correctly mapped across left main bifurcation segments?',
    investigations: [
      { label: 'Coronary Anatomy', value: 'Distal unprotected left main true bifurcation (Medina 1,1,1), SYNTAX score 21', abnormal: true },
    ],
    options: [
      'Intravascular imaging is Class I, Level A recommended in 2024 ESC CCS for anatomically complex lesions (left main stem, true bifurcations, long lesions); in observational IVUS data (Kang et al., 2011), segment MSA cutoffs predicting lower restenosis were >8.2 mm² in the proximal left main above the polygon of confluence (POC), >7.2 mm² at the POC, >6.3 mm² at the ostial LAD, and >5.0 mm² at the ostial LCx',
      'Intravascular imaging is Class III contraindicated in left main PCI because the catheter occludes left main flow',
      'Angiography-only guidance is equivalent to IVUS/OCT in distal left main bifurcations with zero difference in target-vessel failure or stent thrombosis',
      'OCT is preferred over IVUS specifically for aorto-ostial left main lesions because blood clearance is easiest at the aortic ostium',
      'Routine distal left main MSA of 3.5 mm² is sufficient to prevent restenosis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Distinguish the formal guideline recommendation from observational IVUS optimization cutoffs. First, the 2024 ESC Chronic Coronary Syndromes Guidelines (Section 4.4.3) give a Class I, Level A recommendation for intracoronary imaging guidance (IVUS or OCT) during PCI of anatomically complex lesions—specifically left main stem, true bifurcations, and long lesions—supported by randomised trials including RENOVATE-COMPLEX-PCI and OCTOBER showing reductions in target-vessel failure, stent thrombosis, and cardiac death (IVUS is preferred over OCT for aorto-ostial left main lesions where contrast blood clearance for OCT is technically limited). Second, the widely taught "5-6-7-8" left main MSA cutoffs derive from the observational IVUS cohort of Kang et al. (Circ Cardiovasc Interv 2011;4:562-569, PMID 22045969) rather than mandatory guideline cutoffs, with segment-specific thresholds of 8.2 mm² in the proximal left main stem above the polygon of confluence (POC), 7.2 mm² at the POC, 6.3 mm² at the ostial LAD, and 5.0 mm² at the ostial LCx.',
    incorrectOptionExplanations: {
      '1': 'IVUS is the gold-standard safety and efficacy tool for unprotected left main PCI, lowering mortality and stent thrombosis.',
      '2': 'RENOVATE-COMPLEX-PCI, OCTOBER, and large network meta-analyses proved intravascular imaging significantly reduces cardiac death, TV-MI, and stent thrombosis vs angiography alone.',
      '3': 'OCT requires complete contrast flushing to clear blood, making IVUS (not OCT) the modality of choice for aorto-ostial left main lesions.',
      '4': 'An MSA of 3.5 mm² in the left main represents catastrophic underexpansion with extreme risk of fatal stent thrombosis.',
    },
    pathophysiology:
      'Angiography provides only a 2D luminogram that misses vessel remodelling, severe calcification, stent underexpansion, and geographic miss—the dominant mechanical drivers of stent thrombosis and in-stent restenosis.',
    clinicalReasoning:
      'Guideline recommendation (2024 ESC CCS): Class I, Level A for IVUS/OCT in complex PCI (LM, true bifurcations, long lesions; IVUS preferred for aorto-ostial LM). Observational IVUS segment benchmarks (Kang et al., 2011): proximal LM above POC 8.2 mm², POC 7.2 mm², ostial LAD 6.3 mm², ostial LCx 5.0 mm².',
    clinicalManagementImplications:
      'Perform pre-PCI IVUS to assess plaque calcium and true vessel reference diameters, select optimal lesion preparation, and verify adequate stent expansion across proximal LM, POC, ostial LAD, and ostial LCx without major edge dissection.',
    examinationPearl:
      '2024 ESC CCS: Intravascular imaging (IVUS/OCT) for complex PCI (LM, true bifurcations, long lesions) = Class I, Level A. Observational Kang et al. (2011) IVUS MSA cutoffs ("5-6-7-8"): ostial LCx 5.0 mm², ostial LAD 6.3 mm², POC 7.2 mm², proximal LM above POC 8.2 mm². Use IVUS (not OCT) for aorto-ostial LM.',
    commonExaminationTrap:
      'Swapping the proximal LM above POC (8.2 mm²) and POC (7.2 mm²) labels in the Kang et al. criteria, treating observational Kang cutoffs as formal ESC guideline mandates, or selecting OCT over IVUS for aorto-ostial left main assessment.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ebc-2024-bifurcation-18th', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio'],
    version: 2,
    workflowStatus: 'Specialist Review',
    dateOfEvidenceVerification: '2026-12-06',
    flaggedForAudit: true,
    reviewNotes: 'Audit revision v2 (pending specialist review): Corrected swapped Kang et al. (2011; Circ Cardiovasc Interv 2011;4:562-569, PMID 22045969, Table 4) IVUS MSA segment labels to proximal LM above POC 8.2 mm2, POC 7.2 mm2, ostial LAD 6.3 mm2, and ostial LCx 5.0 mm2; explicitly distinguished these observational study-derived cutoffs from the 2024 ESC CCS Guidelines Class I, Level A recommendation for intracoronary imaging in complex PCI (Section 4.4.3).',
    additionalApprovalHistory: [
      {
        action: 'edited',
        fromStatus: 'Draft',
        toStatus: 'Specialist Review',
        timestampIso: '2026-12-06T09:18:00.000Z',
        notes: 'v2 audit correction routed to Specialist Review (excluded from guest practice pending specialist sign-off). Sources: Kang et al. (Circ Cardiovasc Interv 2011;4:562-569, PMID 22045969); 2024 ESC CCS Guidelines (Eur Heart J 2024;45:3415-3537, Section 4.4.3).',
      },
    ],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0530',
    batchId: 'phase-7a-batch-11',
    title: 'Severe circumferential coronary calcification on IVUS/OCT: intravascular lithotripsy (IVL) and atherectomy lesion preparation',
    category: 'Interventional cardiology',
    subcategory: 'Calcified plaque modification prior to stenting',
    learningObjective: 'Apply the OCT "Rule of 5s" (calcium arc >180°, thickness >0.5 mm, length >5 mm) to identify high risk of stent underexpansion and choose dedicated calcium modification (intravascular lithotripsy, rotational/orbital atherectomy) BEFORE stent deployment.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Coronary angiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '75-year-old man with stable angina undergoing PCI of a heavily calcified proximal LAD stenosis.',
    medicalHistory: 'Longstanding diabetes and stage 4 CKD (eGFR 24 mL/min/1.73 m²); pre-PCI OCT imaging performed.',
    clinicalExamination: 'BP 134/78 mmHg, HR 64 bpm, stable angina.',
    clinicalVignette:
      'During PCI of a severely calcified proximal LAD lesion in a 75-year-old man, pre-intervention OCT reveals a 270° circumferential arc of deep intimal/medial calcium with maximum calcium thickness of 0.95 mm and longitudinal length of 11 mm, with a crossable 1.4 mm minimum lumen diameter. Attempting direct non-compliant balloon inflation yields persistent focal dog-boning at 18 atm. What is the most appropriate next interventional step BEFORE deploying a drug-eluting stent?',
    investigations: [
      { label: 'Pre-PCI OCT', value: 'Calcium arc 270° (>180°), thickness 0.95 mm (>0.5 mm), length 11 mm (>5 mm); crossable 1.4 mm lumen', abnormal: true },
    ],
    options: [
      'Deploy the drug-eluting stent immediately and attempt very high-pressure post-dilatation at 30 atm afterwards',
      'Perform dedicated calcium modification BEFORE stent implantation—specifically intravascular lithotripsy (IVL, which fractures both superficial and deep circumferential calcium via acoustic pressure waves) or rotational/orbital atherectomy—and confirm calcium fracture/full balloon expansion prior to stenting',
      'Leave the stenosis untreated with aspirin monotherapy because calcified lesions cannot be stented',
      'Deploy a bare-metal stent instead of a drug-eluting stent because bare-metal stents resist underexpansion',
      'Perform thrombus aspiration with a manual export catheter',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'This lesion meets ALL THREE criteria of the Fujino OCT "Rule of 5s" calcium score (arc >180° [2 points], thickness >0.5 mm [1 point], length >5 mm [1 point] -> score 4/4), predicting severe stent underexpansion if stented without dedicated plaque modification. Deploying a stent into an unyielding calcified ring traps the underexpanded stent permanently and causes catastrophic restenosis/stent thrombosis. Because the lesion is balloon-crossable with deep thick circumferential calcium (270°, 0.95 mm), intravascular lithotripsy (IVL — Disrupt CAD trials, delivering sonic pressure waves that fracture both intimal and deep medial calcium safely with low perforation/slow-flow risk) or atherectomy is indicated BEFORE stent implantation.',
    incorrectOptionExplanations: {
      '0': 'Never deploy a stent before confirming full balloon expansion and calcium fracture; underexpanded stents inside rigid calcium rings are extremely difficult and dangerous to rescue.',
      '2': 'Contemporary calcium modification (IVL, rotational/orbital atherectomy, cutting/scoring balloons) achieves excellent stent expansion and outcomes.',
      '3': 'Bare-metal stents have no radial advantage over DES and carry much higher restenosis rates.',
      '4': 'Manual aspiration removes soft thrombus, not dense circumferential arterial calcification.',
    },
    pathophysiology:
      'Circumferential rigid intimal/medial calcium (>180° arc, >0.5 mm thick) resists standard hydraulic balloon inflation; sonic pressure waves (IVL) induce selective shear microfractures in calcified plates while sparing compliant soft tissue.',
    clinicalReasoning:
      'OCT calcium score 4/4 (arc 270° >180°, thickness 0.95 >0.5 mm, length 11 >5 mm) + NC balloon dog-boning -> NEVER stent yet -> IVL (ideal for crossable deep circumferential calcium) or atherectomy -> verify expansion -> DES.',
    clinicalManagementImplications:
      'Confirm full 1:1 non-compliant balloon expansion and/or OCT calcium fracture lines BEFORE delivering the drug-eluting stent, and remember rotational atherectomy is especially needed when lesions are balloon-uncrossable.',
    examinationPearl:
      'OCT Calcium "Rule of 5s" (Score 4/4 = High Underexpansion Risk): Arc >180° (2 pts) + Thickness >0.5 mm (1 pt) + Length >5 mm (1 pt)! Rule: NEVER deploy a stent into an unyielding balloon indentation! IVL excels in crossable deep/thick circumferential calcium; rotational atherectomy excels in uncrossable superficial stenosis!',
    commonExaminationTrap:
      'Implanting a DES before fracturing severe circumferential calcium and hoping high-pressure post-dilatation will rescue it.',
    guidelineIds: [
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0531',
    batchId: 'phase-7a-batch-11',
    title: 'Coronary artery perforation (Ellis Grade III) during PCI: immediate balloon tamponade and covered stent',
    category: 'Interventional cardiology',
    subcategory: 'Catheterisation laboratory emergencies — coronary perforation',
    learningObjective: 'Manage Ellis Grade III free-jet coronary perforation during PCI immediately with prolonged proximal balloon tamponade, echocardiographic tamponade surveillance/pericardiocentesis, ping-pong guide technique for covered stent delivery, and cautious anticoagulation management.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '72-year-old woman undergoing high-pressure post-dilatation of a calcified mid-LAD stent.',
    medicalHistory: 'Elective PCI on unfractionated heparin (ACT 285 s) and DAPT.',
    clinicalExamination: 'BP drops abruptly from 132/76 to 88/54 mmHg, HR rises to 114 bpm, sudden severe chest pain.',
    clinicalVignette:
      'Immediately following 20-atm post-dilatation of a calcified mid-LAD stent, angiography shows brisk contrast extravasation streaming freely into the pericardial space through a >1 mm arterial wall disruption (Ellis Grade III coronary perforation). Blood pressure falls to 88/54 mmHg. What is the SINGLE MOST IMPORTANT immediate first action in the catheter laboratory?',
    investigations: [
      { label: 'Coronary Angiography', value: 'Ellis Grade III mid-LAD perforation with free contrast jet streaming into pericardial space', abnormal: true },
    ],
    options: [
      'Remove the coronary guidewire immediately so heparin can be reversed',
      'Administer full-dose intravenous protamine sulfate immediately BEFORE inflating a balloon while intracoronary gear remains in place',
      'Immediately inflate a 1:1 sized balloon across the perforation site at low pressure (4–6 atm) to achieve haemostatic tamponade while simultaneously mobilizing bedside echocardiography/pericardiocentesis and preparing a polytetrafluoroethylene (PTFE)-covered stent (ideally via dual-guide "ping-pong" technique)',
      'Inject intracoronary adenosine and nitroglycerin to dilate the distal LAD bed',
      'Transfer the patient to the ward for serial troponin monitoring and repeat angiography tomorrow',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Ellis Grade III coronary perforation (free contrast jet into the pericardial space through a ≥1 mm tear) rapidly causes fatal cardiac tamponade within minutes. The ABSOLUTE FIRST manoeuvre (within seconds) is inflating a 1:1 balloon across the perforation site at low pressure (to stop pericardial bleeding immediately without enlarging the tear) while KEEPING wire position! Simultaneously: call for emergency TTE/pericardiocentesis tray for tamponade drainage, stop GP IIb/IIIa inhibitors, and prepare a covered stent (using a second "ping-pong" guiding catheter so the tamponade balloon stays inflated until the exact second the covered stent crosses). Reversing heparin with protamine while balloons/wires/stents are still in the coronary artery risks catastrophic acute main-vessel thrombosis and is generally deferred until gear is removed or bleeding remains refractory despite sealing.',
    incorrectOptionExplanations: {
      '0': 'Losing coronary guidewire access during an Ellis III perforation is catastrophic—it prevents balloon tamponade and covered stent delivery.',
      '1': 'Premature protamine reversal while intracoronary catheters/wires/stents remain inside the vessel triggers massive acute coronary thrombosis.',
      '3': 'Vasodilators do not seal a free arterial wall rupture and worsen hypotension.',
      '4': 'Ellis III perforation is an immediate life-threatening emergency requiring on-table sealing.',
    },
    pathophysiology:
      'High-pressure rupture of a calcified arterial wall allows systemic arterial blood to pour directly into the fixed-volume pericardial sac, raising intrapericardial pressure above right/left ventricular filling pressures (obstructive shock).',
    clinicalReasoning:
      'Ellis Grade III LAD perforation + BP drop -> SECONDS COUNT -> immediate low-pressure 1:1 balloon tamponade (KEEP WIRE!) -> urgent echo/pericardiocentesis -> covered stent (ping-pong dual guide if needed).',
    clinicalManagementImplications:
      'Remember distal small-vessel wire perforations (different from large-vessel Ellis III) are treated with fat/coil/microsphere embolization rather than covered stents.',
    examinationPearl:
      'Ellis Grade III Large-Vessel Perforation Sequence: (1) IMMEDIATE 1:1 low-pressure balloon tamponade (NEVER lose the wire!), (2) Echo + Pericardiocentesis if tamponade, (3) Covered stent (dual-guide "ping-pong" minimizes re-bleeding), (4) Avoid premature protamine while gear is intracoronary!',
    commonExaminationTrap:
      'Giving protamine before balloon tamponade/covered stenting or pulling the coronary wire out during a perforation.',
    guidelineIds: [
      { id: 'esc-eacts-2018-myocardial-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['angio', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0532',
    batchId: 'phase-7a-batch-11',
    title: 'Lipoprotein(a) [Lp(a)] risk stratification and universal once-in-a-lifetime measurement (2025 ESC/EAS)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Lipoprotein(a) assessment and residual ASCVD risk',
    learningObjective: 'Apply ESC/EAS dyslipidaemia guidelines recommending once-in-a-lifetime Lp(a) measurement in all adults, recognizing >50 mg/dL (>105–125 nmol/L) as a major genetic risk enhancer and >180 mg/dL (>430 nmol/L) as conferring ASCVD risk equivalent to heterozygous FH.',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '46-year-old man with premature calcific aortic stenosis and a father who died of MI at age 51.',
    medicalHistory: 'Non-smoker, normotensive, BMI 24 kg/m², LDL-C 2.9 mmol/L, HDL-C 1.4 mmol/L, triglycerides 1.1 mmol/L.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm, mild systolic ejection murmur, no tendon xanthomas.',
    clinicalVignette:
      'A 46-year-old man with a strong family history of premature MI (father died at age 51) and early calcific aortic valve sclerosis has a routine lipid profile showing modest LDL-C (2.9 mmol/L) and normal triglycerides. A once-in-a-lifetime Lipoprotein(a) measurement returns markedly elevated at 215 mg/dL (~515 nmol/L). Under the ESC/EAS Dyslipidaemia guidelines, what is the clinical significance of an Lp(a) >180 mg/dL (>430 nmol/L) and the current guideline-recommended management strategy?',
    investigations: [
      { label: 'Lipid & Lp(a) Panel', value: 'LDL-C 2.9 mmol/L, Triglycerides 1.1 mmol/L, Lipoprotein(a) 215 mg/dL (~515 nmol/L)', abnormal: true },
    ],
    options: [
      'Lp(a) is fully normalized by a low-saturated-fat diet and high-dose fish oil within 8 weeks',
      'Lp(a) levels fluctuate dramatically with fasting status and must be repeated monthly',
      'An Lp(a) >180 mg/dL (>430 nmol/L) confers a lifetime ASCVD risk equivalent to untreated heterozygous familial hypercholesterolaemia (and accelerates calcific aortic stenosis); until dedicated Lp(a)-lowering nucleic acid therapies complete outcomes trials, manage via aggressive intensification of ALL modifiable risk factors—especially marked LDL-C lowering (high-intensity statin +/- ezetimibe/PCSK9i) and cascade family screening',
      'High-intensity statin therapy is contraindicated because statins reduce Lp(a) excessively',
      'Isolated elevated Lp(a) has no independent causal link to myocardial infarction or calcific aortic stenosis',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Lipoprotein(a) is >80–90% genetically determined by the LPA gene (stable across life and unaffected by fasting or standard diet/exercise), making once-in-a-lifetime measurement recommended in all adults by ESC/EAS guidelines. Levels >50 mg/dL (>105–125 nmol/L) substantially increase ASCVD and calcific aortic valve stenosis risk, and levels >180 mg/dL (>430 nmol/L) identify individuals whose lifetime ASCVD risk equals heterozygous familial hypercholesterolaemia! Because dedicated RNA therapeutics (pelacarsen, olpasiran, lepodisiran) are still completing Phase 3 CV outcomes trials, current management centres on aggressive global risk reduction—especially intensive LDL-C lowering (statin + ezetimibe +/- PCSK9i, which also lowers Lp(a) ~20–25%)—and family cascade screening.',
    incorrectOptionExplanations: {
      '0': 'Diet, exercise, and omega-3 fatty acids have minimal or zero clinically meaningful effect on genetically determined Lp(a).',
      '1': 'Because Lp(a) is ~90% genetically determined, once-in-a-lifetime measurement suffices in most adults.',
      '3': 'Statins do NOT contraindicate use in high Lp(a); despite a minor ~10% assay rise in Lp(a), intensive LDL-C reduction powerfully lowers absolute ASCVD risk in high-Lp(a) patients.',
      '4': 'Mendelian randomization and GWAS prove Lp(a) is strongly and independently causal for both ASCVD and calcific aortic valve stenosis.',
    },
    pathophysiology:
      'Lp(a) consists of an LDL-like apoB-100 particle covalently linked to apolipoprotein(a) carrying pro-inflammatory oxidized phospholipids (OxPL), promoting atherogenesis, endothelial calcification of aortic valve leaflets, and impaired fibrinolysis (plasminogen homology).',
    clinicalReasoning:
      'Lp(a) 215 mg/dL (>180 mg/dL / >430 nmol/L) + premature family MI + early aortic sclerosis -> lifetime ASCVD risk equivalent to HeFH -> aggressive LDL-C/global risk reduction + cascade family screening.',
    clinicalManagementImplications:
      'Avoid niacin (HPS2-THRIVE/AIM-HIGH showed harm without CV benefit despite modest Lp(a) drop); remember apheresis may be considered in progressive recurrent ASCVD with very high Lp(a) in specialized centres.',
    examinationPearl:
      'ESC/EAS Lp(a) Cut-offs: Measure ONCE in every adult’s lifetime! >50 mg/dL (>105–125 nmol/L) = risk enhancer; >180 mg/dL (>430 nmol/L) = lifetime ASCVD risk equivalent to Heterozygous FH! Causal for BOTH ASCVD and Calcific Aortic Stenosis!',
    commonExaminationTrap:
      'Prescribing niacin for high Lp(a) or withholding statins because statins slightly raise measured Lp(a) by ~10%.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-eas-2019-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0533',
    batchId: 'phase-7a-batch-11',
    title: 'Bempedoic acid mechanism (liver-specific ACLY inhibition) and gout/urate risk in statin-intolerant patients (CLEAR Outcomes)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Non-statin lipid-lowering therapy in statin intolerance',
    learningObjective: 'Explain why bempedoic acid avoids skeletal muscle myopathy (prodrug activated exclusively by hepatic ACSVL1), its proven MACE reduction in CLEAR Outcomes, and its key adverse effects (hyperuricaemia/gout, cholelithiasis, tendon rupture).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '65-year-old man with established CAD and documented complete statin intolerance (reproducible severe myalgias on three different statins including low-dose rosuvastatin).',
    medicalHistory: 'Current LDL-C 3.1 mmol/L on ezetimibe 10 mg monotherapy; no history of gout or tendon rupture.',
    clinicalExamination: 'BP 124/74 mmHg, HR 64 bpm, normal exam.',
    clinicalVignette:
      'A 65-year-old man with established coronary artery disease has documented complete statin intolerance across three statins and remains with an LDL-C of 3.1 mmol/L on ezetimibe 10 mg daily. Bempedoic acid 180 mg daily is added based on the CLEAR Outcomes trial. Why does bempedoic acid carry minimal risk of skeletal myopathy compared with statins, and which specific metabolic adverse effect requires monitoring?',
    investigations: [
      { label: 'Lipid Profile', value: 'LDL-C 3.1 mmol/L on ezetimibe 10 mg daily; normal uric acid and LFTs', abnormal: true },
    ],
    options: [
      'It is a prodrug activated by very-long-chain acyl-CoA synthetase-1 (ACSVL1)—an enzyme expressed in the LIVER but ABSENT in skeletal muscle—inhibiting ATP-citrate lyase (ACLY) upstream of HMG-CoA reductase; it lowered 4-point MACE by 13% in CLEAR Outcomes, while increasing serum uric acid/gout and cholelithiasis via renal OAT2 inhibition',
      'It selectively inhibits intestinal NPC1L1 cholesterol absorption and causes severe vitamin K malabsorption',
      'It activates skeletal muscle HMG-CoA reductase and causes severe hypoglycaemia',
      'It is a monoclonal antibody against ANGPTL3 that causes severe hypokalaemia',
      'It completely prevents tendon rupture and lowers serum uric acid by 50%',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Bempedoic acid is an oral prodrug that inhibits ATP-citrate lyase (ACLY)—two steps upstream of HMG-CoA reductase in the cholesterol synthesis pathway, thereby upregulating hepatic LDL receptors. Crucially, conversion to its active CoA thioester requires ACSVL1, which is abundant in hepatocytes but ABSENT in skeletal myocytes—explaining its minimal myopathy rate! In CLEAR Outcomes (13,970 statin-intolerant patients), bempedoic acid lowered LDL-C by ~21% and reduced 4-point MACE by 13% (HR 0.87, p=0.004). Its key class adverse effects are hyperuricaemia/gout (due to weak inhibition of renal OAT2 uric acid transporter), cholelithiasis, modest reversible creatinine rise, and rare tendon rupture (and never combine with simvastatin >20 mg or pravastatin >40 mg).',
    incorrectOptionExplanations: {
      '1': 'NPC1L1 intestinal cholesterol transport inhibition is the mechanism of ezetimibe, not bempedoic acid.',
      '2': 'Bempedoic acid inhibits ACLY upstream of HMG-CoA reductase in hepatocytes and does not cause hypoglycaemia (it is actually neutral on new-onset diabetes).',
      '3': 'Evinacumab (not bempedoic acid) is the anti-ANGPTL3 monoclonal antibody used in homozygous FH.',
      '4': 'Bempedoic acid RAISES serum uric acid/gout risk and carries a warning for rare tendon rupture (especially with fluoroquinolones/steroids).',
    },
    pathophysiology:
      'Hepatocyte-restricted activation via ACSVL1 confines ACLY inhibition and LDL-receptor upregulation to the liver while sparing skeletal muscle isoprenoid synthesis; weak OAT2 inhibition in the renal proximal tubule reduces tubular urate excretion.',
    clinicalReasoning:
      'Complete statin intolerance + CAD + LDL-C 3.1 on ezetimibe -> bempedoic acid (CLEAR Outcomes: 13% MACE RRR; hepatic ACSVL1 activation spares muscle; watch for gout/uric acid & cholelithiasis).',
    clinicalManagementImplications:
      'Monitor serum uric acid (caution in prior gout) and consider fixed-dose bempedoic acid + ezetimibe (~38% LDL-C reduction) or PCSK9 inhibitor/inclisiran to reach <1.4 mmol/L.',
    examinationPearl:
      'Bempedoic Acid (CLEAR Outcomes: 13% MACE RRR): Inhibits ACLY upstream of HMG-CoA reductase; activated ONLY in LIVER (ACSVL1 absent in muscle -> minimal myopathy)! Key side effects: Hyperuricaemia / Gout (OAT2 inhibition) + Cholelithiasis + Rare tendon rupture!',
    commonExaminationTrap:
      'Confusing bempedoic acid’s target (ACLY) with ezetimibe (NPC1L1) or overlooking gout/hyperuricaemia as its signature metabolic adverse effect.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-2022-nonstatin-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0534',
    batchId: 'phase-7a-batch-11',
    title: 'Icosapent ethyl (REDUCE-IT) versus mixed EPA/DHA omega-3 fatty acids (STRENGTH) in hypertriglyceridaemia',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Residual triglyceride-rich lipoprotein risk',
    learningObjective: 'Distinguish high-dose purified EPA (icosapent ethyl 2 g twice daily, REDUCE-IT: 25% MACE RRR with small AF/bleeding increase) from mixed EPA/DHA formulations (STRENGTH: neutral) in statin-treated patients with triglycerides 1.5–5.6 mmol/L (135–499 mg/dL).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '62-year-old man with type 2 diabetes and prior PCI on atorvastatin 80 mg.',
    medicalHistory: 'LDL-C well controlled at 1.3 mmol/L, fasting triglycerides persistently elevated at 2.8 mmol/L (248 mg/dL), HbA1c 6.9%, no atrial fibrillation.',
    clinicalExamination: 'BP 124/76 mmHg, HR 68 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 62-year-old man with type 2 diabetes and prior coronary stenting has achieved an LDL-C of 1.3 mmol/L on atorvastatin 80 mg daily, but his fasting triglycerides remain persistently elevated at 2.8 mmol/L (248 mg/dL) despite lifestyle optimization and glycaemic control. Based on the REDUCE-IT, STRENGTH, and PROMINENT trials and ESC/EAS guidelines, which targeted therapy has demonstrated randomized cardiovascular event reduction in this setting?',
    investigations: [
      { label: 'Fasting Lipid Panel', value: 'LDL-C 1.3 mmol/L, Fasting Triglycerides 2.8 mmol/L (248 mg/dL), HDL-C 1.0 mmol/L', abnormal: true },
    ],
    options: [
      'Pemafibrate 0.2 mg twice daily (proven to reduce MACE in PROMINENT)',
      'Over-the-counter mixed EPA/DHA omega-3 capsules 1 g daily',
      'Fenofibrate added to atorvastatin 80 mg as Class I therapy for MACE reduction',
      'High-dose purified eicosapentaenoic acid — icosapent ethyl 2 g twice daily (REDUCE-IT: 25% relative reduction in MACE, balanced against a modest increase in atrial fibrillation and minor bleeding)',
      'Oral niacin extended-release 2 g nightly',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In REDUCE-IT (8,179 statin-treated patients with established CVD or diabetes + additional risk factors and fasting triglycerides 1.5–5.6 mmol/L [135–499 mg/dL]), high-dose purified EPA (icosapent ethyl 2 g BD) reduced the 5-point MACE composite by 25% (HR 0.75, p<0.001), with a modest rise in atrial fibrillation hospitalization (3.1% vs 2.1%) and mild bleeding. Crucially, this benefit is NOT a class effect: mixed EPA/DHA omega-3 carboxylic acids (STRENGTH trial) and the selective PPAR-α modulator pemafibrate (PROMINENT trial) both FAILED to reduce MACE (and fibrates like fenofibrate in ACCORD/FIELD did not reduce primary MACE on top of statins).',
    incorrectOptionExplanations: {
      '0': 'PROMINENT (10,497 diabetic patients) was completely neutral (HR 1.03) despite a 26% triglyceride reduction, with higher VTE and renal adverse events.',
      '1': 'Both low-dose omega-3 (ASCEND/VITAL) and high-dose mixed EPA/DHA (STRENGTH, HR 0.99) failed to reduce cardiovascular events.',
      '2': 'Adding fenofibrate to statins failed to reduce primary MACE in ACCORD-Lipid and is not Class I for CV prevention (reserved for severe TG >5.6–10 mmol/L to prevent pancreatitis).',
      '4': 'Niacin failed to reduce CV events on top of statins (AIM-HIGH, HPS2-THRIVE) and increased myopathy, bleeding, infection, and diabetes.',
    },
    pathophysiology:
      'Purified EPA integrates into endothelial/plaque lipid bilayers to reduce oxidative stress, endothelial dysfunction, platelet aggregation, and inflammatory mediators beyond simple triglyceride lowering.',
    clinicalReasoning:
      'Statin-treated CAD + diabetes + controlled LDL-C (1.3) + elevated TG (2.8 mmol/L) -> REDUCE-IT -> Icosapent ethyl 2 g BD (ESC Class IIa); NOT mixed EPA/DHA (STRENGTH neutral) and NOT pemafibrate (PROMINENT neutral).',
    clinicalManagementImplications:
      'Screen for history/risk of atrial fibrillation and bleeding before starting icosapent ethyl 2 g BD alongside lifestyle triglyceride reduction (alcohol/refined carbohydrate restriction).',
    examinationPearl:
      'Hypertriglyceridaemia CV Trials Scorecard: REDUCE-IT (Icosapent ethyl 2g BD = POSITIVE, 25% MACE RRR; small ↑AF) vs STRENGTH (Mixed EPA/DHA = NEUTRAL) vs PROMINENT (Pemafibrate = NEUTRAL)!',
    commonExaminationTrap:
      'Substituting over-the-counter mixed EPA/DHA fish oil or a fibrate for prescription purified icosapent ethyl.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-diabetes-cvd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0535',
    batchId: 'phase-7a-batch-11',
    title: '2024 ESC Hypertension Guidelines: new "Elevated BP" category (120–139 / 70–89 mmHg) and 120–129 mmHg treatment target',
    category: 'Hypertension',
    subcategory: '2024 ESC BP classification and systolic treatment targets',
    learningObjective: 'Apply the 2024 ESC Hypertension Guidelines’ three-tier BP classification (Non-elevated <120/70, Elevated BP 120–139/70–89, Hypertension ≥140/90 mmHg) and the unified target systolic BP of 120–129 mmHg in most treated adults.',
    difficulty: 'Foundation',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '58-year-old man with established stable coronary artery disease and office BP 134/82 mmHg.',
    medicalHistory: 'Prior NSTEMI 3 years ago; already adhering to low-sodium diet, regular aerobic exercise, and taking atorvastatin and aspirin, but not yet on antihypertensive medication.',
    clinicalExamination: 'Confirmed home BP average 133/80 mmHg, HR 66 bpm, non-frail, no orthostatic hypotension.',
    clinicalVignette:
      'A non-frail 58-year-old man with established coronary artery disease (prior NSTEMI) has confirmed office BP 134/82 mmHg and 7-day home BP 133/80 mmHg despite 3 months of lifestyle modification. Under the 2024 ESC Guidelines for the Management of Elevated Blood Pressure and Hypertension, how is his BP classified, should pharmacological BP-lowering therapy be initiated, and what is the primary systolic BP target?',
    investigations: [
      { label: 'Blood Pressure Profile', value: 'Office BP 134/82 mmHg, Home BP 133/80 mmHg; established CAD (very high CVD risk)', abnormal: true },
    ],
    options: [
      'Classified as "Elevated BP" (120–139 / 70–89 mmHg); because he has established CVD (high risk) and BP remains ≥130/80 mmHg after 3 months of lifestyle measures, initiate pharmacological BP-lowering therapy (Class I) targeting a systolic BP of 120–129 mmHg (provided well tolerated)',
      'Classified as completely normal BP; withhold antihypertensive drugs unless office BP exceeds 150/95 mmHg',
      'Classified as Grade 2 Hypertension; immediately start triple-combination therapy targeting systolic BP <100 mmHg',
      'Classified as Elevated BP; lifestyle therapy alone is recommended indefinitely regardless of established CAD',
      'Target systolic BP should be kept strictly between 140 and 149 mmHg to avoid the J-curve in CAD',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The 2024 ESC Hypertension Guidelines introduced a simplified 3-category system: (1) Non-elevated BP (<120/70 mmHg), (2) Elevated BP (120–139 / 70–89 mmHg), and (3) Hypertension (≥140/90 mmHg). In adults with "Elevated BP" AND sufficiently high CVD risk (established CVD, moderate-to-severe CKD, diabetes, familial hypercholesterolaemia, HMOD, or 10-year SCORE2 ≥10%) whose BP remains ≥130/80 mmHg after 3 months of lifestyle intervention, BP-lowering drugs are Class I recommended! Furthermore, for most treated adults (including CAD), the primary target systolic BP is 120–129 mmHg (Class I, Level A) if tolerated (using ALARA—"as low as reasonably achievable"—only in frail/elderly ≥85 y or symptomatic orthostasis).',
    incorrectOptionExplanations: {
      '1': 'Waiting for 150/95 mmHg in established CAD ignores SPRINT, STEP, and ESPRIT trial evidence.',
      '2': 'Grade 2 hypertension is ≥160/100 mmHg, and targeting <100 mmHg causes syncope and organ hypoperfusion.',
      '3': 'With established CAD and BP ≥130/80 mmHg after lifestyle measures, pharmacological therapy is Class I under both 2024 ESC and 2025 AHA/ACC guidelines.',
      '4': '140–149 mmHg is undertreatment; 2024 ESC targets 120–129 mmHg (and 2025 AHA/ACC targets <130/80 mmHg, with <120 mmHg encouraged).',
    },
    pathophysiology:
      'Lower achieved systolic BP (120–129 mmHg) reduces pulsatile arterial wall shear stress, LV afterload, and stroke/MI/HF incidence in high-risk atherosclerotic patients without impairing diastolic coronary perfusion when diastolic BP stays ≥70 mmHg.',
    clinicalReasoning:
      'CAD (very high risk) + confirmed BP 134/82 mmHg (Elevated BP ≥130/80) after 3 months lifestyle -> 2024 ESC Class I initiate drug therapy -> target SBP 120–129 mmHg.',
    clinicalManagementImplications:
      'Start first-line low-dose single-pill combination or monotherapy appropriate for CAD (e.g., ACEi/ARB +/- beta-blocker or CCB) and verify home BP reaches 120–129 / 70–79 mmHg without orthostatic symptoms.',
    examinationPearl:
      '2024 ESC Hypertension Revolution: 3 Categories = Non-elevated (<120/70), Elevated BP (120–139 / 70–89), Hypertension (≥140/90)! Treat Elevated BP ≥130/80 if High CVD Risk (CAD, CKD, DM, SCORE2 ≥10%)! Universal Target SBP = 120–129 mmHg (Class I, Level A)!',
    commonExaminationTrap:
      'Using the outdated 2018 ESC "High-Normal" / "<140 then <130" stepwise rules instead of the 2024 ESC "Elevated BP" category and direct 120–129 mmHg target.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0536',
    batchId: 'phase-7a-batch-11',
    title: 'Primary aldosteronism screening (aldosterone-to-renin ratio) and adrenal vein sampling (AVS) before adrenalectomy',
    category: 'Hypertension',
    subcategory: 'Secondary hypertension — primary aldosteronism work-up',
    learningObjective: 'Identify indications for primary aldosteronism screening (resistant HTN, hypokalaemia, adrenal incidentaloma, early-onset HTN) and mandate adrenal vein sampling (AVS) prior to unilateral adrenalectomy in patients >35 years to avoid operating on non-functioning incidentalomas.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '54-year-old man with resistant hypertension on three antihypertensives and mild spontaneous hypokalaemia (K+ 3.3 mmol/L).',
    medicalHistory: 'Confirmed primary aldosteronism with markedly elevated ARR and positive saline infusion confirmatory test.',
    clinicalExamination: 'BP 158/94 mmHg on amlodipine, perindopril, and indapamide; HR 74 bpm.',
    clinicalVignette:
      'A 54-year-old man with resistant hypertension and spontaneous hypokalaemia (K+ 3.3 mmol/L) has biochemically confirmed primary aldosteronism (high aldosterone-to-renin ratio and non-suppressible aldosterone after intravenous saline loading). Adrenal CT demonstrates a 1.1 cm homogeneous lipid-rich nodule in the left adrenal gland and a normal-appearing right adrenal gland. He is keen for potential curative laparoscopic adrenalectomy. What is the most appropriate next diagnostic step BEFORE scheduling surgery?',
    investigations: [
      { label: 'Biochemistry & CT', value: 'Confirmed primary aldosteronism (failed saline suppression); CT shows 1.1 cm left adrenal nodule', abnormal: true },
    ],
    options: [
      'Proceed directly to left laparoscopic adrenalectomy because adrenal CT is 100% accurate in patients aged >35 years',
      'Perform bilateral adrenal vein sampling (AVS) to confirm true unilateral left-sided aldosterone lateralization, because in patients >35 years adrenal CT alone misclassifies lateralization in ~35–40% of cases (due to non-functioning incidentalomas or bilateral hyperplasia)',
      'Perform bilateral total adrenalectomy to guarantee cure',
      'Order 24-hour urinary 5-HIAA to confirm Conn syndrome',
      'Start high-dose oral potassium chloride alone without aldosterone blockade or lateralization',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In patients >35 years of age with confirmed primary aldosteronism who are surgical candidates, adrenal CT alone has a ~35–40% discordance rate with true functional aldosterone secretion (non-functioning adrenal adenomas are common after age 35, and microadenomas on the contralateral side can be invisible on CT). Therefore, bilateral adrenal vein sampling (AVS) is mandatory before unilateral adrenalectomy in patients >35 years (the rare exception being young patients <35 years with florid spontaneous hypokalaemia, marked hyperaldosteronism, and a clear solitary unilateral adenoma >1 cm on CT).',
    incorrectOptionExplanations: {
      '0': 'Operating based on CT alone in a 54-year-old risks removing a harmless non-functioning adenoma while leaving behind a contralateral aldosterone-producing microadenoma or bilateral hyperplasia.',
      '2': 'Bilateral adrenalectomy causes lifelong adrenal insufficiency and is never performed for primary aldosteronism (bilateral disease is treated medically with MRA).',
      '3': 'Urinary 5-HIAA diagnoses carcinoid syndrome, not primary aldosteronism.',
      '4': 'Potassium alone does not block mineralocorticoid-receptor-mediated cardiac fibrosis, AF, stroke, or hypertension.',
    },
    pathophysiology:
      'Autonomous aldosterone excess drives ENaC-mediated sodium retention, volume-expanded hypertension, renal potassium wasting, and direct mineralocorticoid-receptor-induced myocardial and vascular fibrosis disproportionate to BP level.',
    clinicalReasoning:
      'Age 54 (>35 y) + biochemically confirmed primary aldosteronism + 1.1 cm left CT nodule + surgical candidate -> MUST perform bilateral adrenal vein sampling (AVS) before adrenalectomy.',
    clinicalManagementImplications:
      'If AVS proves unilateral lateralization, laparoscopic unilateral adrenalectomy cures or markedly improves HTN; if bilateral idiopathic hyperaldosteronism, treat lifelong with MRA (spironolactone or eplerenone).',
    examinationPearl:
      'Primary Aldosteronism Lateralization Rule: Age >35 years + surgical candidate -> ALWAYS perform Adrenal Vein Sampling (AVS) before adrenalectomy (CT alone is wrong in ~35–40% of cases)! Only skip AVS if age <35 + florid hypokalaemia + clear solitary unilateral adenoma!',
    commonExaminationTrap:
      'Sending a 54-year-old straight to unilateral adrenalectomy based solely on a 1.1 cm CT adrenal nodule without AVS.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0537',
    batchId: 'phase-7a-batch-11',
    title: 'Chronic thromboembolic pulmonary hypertension (CTEPH): V/Q scan as screening gold standard and PEA/riociguat',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 4 pulmonary hypertension (CTEPH) screening and management',
    learningObjective: 'Identify ventilation–perfusion (V/Q) lung scintigraphy (NOT CTPA alone) as the mandatory Class I screening test to exclude CTEPH in unexplained PH, and recognize lifelong anticoagulation plus surgical pulmonary endarterectomy (PEA) as potentially curative.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old woman with persistent WHO FC III dyspnoea and confirmed pre-capillary pulmonary hypertension (mPAP 42 mmHg, PAWP 9 mmHg, PVR 6.4 WU).',
    medicalHistory: 'Unprovoked submassive pulmonary embolism 14 months ago (completed 6 months of apixaban); standard CTPA performed locally was reported as "no acute central PE".',
    clinicalExamination: 'BP 118/74 mmHg, HR 86 bpm, loud P2, mild right ventricular heave.',
    clinicalVignette:
      'A 58-year-old woman who had an unprovoked pulmonary embolism 14 months ago presents with progressive exertional dyspnoea. RHC confirms pre-capillary pulmonary hypertension (mPAP 42 mmHg, PAWP 9 mmHg, PVR 6.4 WU). A routine CT pulmonary angiogram at a local hospital was read as "no acute central thrombus". Under the 2022 ESC/ERS PH guidelines, what is the SINGLE MOST SENSITIVE screening investigation required to exclude chronic thromboembolic pulmonary hypertension (CTEPH) before diagnosing Group 1 PAH?',
    investigations: [
      { label: 'RHC & Local CTPA', value: 'mPAP 42, PAWP 9, PVR 6.4 WU; local CTPA read as "no acute central PE"', abnormal: true },
    ],
    options: [
      'Serum D-dimer level to exclude chronic pulmonary thromboembolism',
      'Repeat transthoracic echocardiography with agitated saline bubble study',
      'Routine exercise stress electrocardiography',
      'No further thromboembolic imaging because a negative routine CTPA has 100% sensitivity for CTEPH',
      'Planar or SPECT ventilation–perfusion (V/Q) lung scintigraphy (Class I screening test of choice; sensitivity 96–97% vs CTPA which frequently misses distal webs/bands), followed by expert CTEPH team assessment for lifelong anticoagulation and potentially curative pulmonary endarterectomy (PEA)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Ventilation–perfusion (V/Q) scintigraphy is the Class I, Level C screening test of choice to exclude CTEPH in EVERY patient with unexplained pulmonary hypertension! While routine CTPA often misses organized chronic distal webs, bands, and recanalized thrombi (sensitivity ~50–85% outside expert centres), a normal V/Q scan effectively rules out CTEPH (sensitivity ~96–97%, NPV >98%). Recognizing CTEPH is crucial because it is the ONLY potentially CURABLE form of pulmonary hypertension via surgical pulmonary endarterectomy (PEA), alongside mandatory lifelong anticoagulation (and balloon pulmonary angioplasty [BPA] / riociguat for inoperable or residual disease).',
    incorrectOptionExplanations: {
      '0': 'D-dimer is frequently completely normal in chronic organized thromboembolic disease (CTEPH).',
      '1': 'Bubble echocardiography screens for intracardiac/intrapulmonary shunts, not chronic pulmonary vascular obstruction.',
      '2': 'Exercise ECG does not evaluate pulmonary arterial thromboembolism.',
      '3': 'Standard CTPA misses a substantial proportion of distal/organized CTEPH webs and CANNOT be used alone to exclude CTEPH.',
    },
    pathophysiology:
      'Incomplete fibrinolysis of pulmonary emboli transforms acute fibrin clots into fibrotic intravascular webs, bands, and stenoses that obstruct pulmonary perfusion (mismatched V/Q defects) and trigger secondary distal small-vessel vasculopathy.',
    clinicalReasoning:
      'Pre-capillary PH + prior PE + negative routine CTPA -> V/Q scan is Class I gold-standard screening test (96–97% sensitivity) -> if mismatched perfusion defects -> CTEPH team for lifelong anticoagulation + surgical PEA (curative) / BPA / riociguat.',
    clinicalManagementImplications:
      'All confirmed CTEPH patients require lifelong therapeutic anticoagulation (VKA preferred over DOACs especially if antiphospholipid syndrome is present) and referral to an expert multidisciplinary CTEPH centre to assess operability.',
    examinationPearl:
      'CTEPH Screening Rule (2022 ESC/ERS PH): V/Q Scan = Class I Gold Standard (sensitivity ~97%; normal V/Q rules out CTEPH)! Routine CTPA misses distal chronic webs! Treatment: Lifelong Anticoagulation + Surgical PEA (potentially curative!) — or BPA + Riociguat (sGC stimulator) if inoperable!',
    commonExaminationTrap:
      'Accepting a "normal" local CTPA as ruling out CTEPH without performing a V/Q scan.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2019-acute-pe', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0538',
    batchId: 'phase-7a-batch-11',
    title: 'Eisenmenger syndrome: strict contraindication to shunt closure and avoidance of iron-deficiency phlebotomy',
    category: 'Adult congenital heart disease',
    subcategory: 'Eisenmenger syndrome and cyanotic ACHD management',
    learningObjective: 'Recognize Eisenmenger syndrome (irreversible severe PAH with right-to-left shunt reversal, PVR ≥5 WU), identifying shunt closure as strictly Class III contraindicated and routine phlebotomy for secondary erythrocytosis as harmful unless true hyperviscosity symptoms occur.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '37-year-old man with an unrepaired large perimembranous VSD and longstanding central cyanosis.',
    medicalHistory: 'Resting SpO2 84%, haemoglobin 19.6 g/dL, ferritin 14 µg/L (iron deficient), PVR 11.4 WU with bidirectional/predominantly right-to-left shunt.',
    clinicalExamination: 'BP 112/70 mmHg, HR 78 bpm, digital clubbing, central cyanosis, loud single P2, no VSD murmur.',
    clinicalVignette:
      'A 37-year-old man with Eisenmenger syndrome secondary to an unrepaired large VSD has resting oxygen saturation 84%, haemoglobin 19.6 g/dL, haematocrit 61%, ferritin 14 µg/L, and PVR 11.4 WU with right-to-left shunting. He feels mildly fatigued but has NO headache, visual blurring, or hyperviscosity symptoms. Which two management interventions are STRICTLY CONTRAINDICATED (harmful) in this patient under the 2020 ESC ACHD guidelines?',
    investigations: [
      { label: 'Cyanotic ACHD Profile', value: 'SpO2 84%, Hb 19.6 g/dL, Hct 61%, Ferritin 14 µg/L (iron deficient), PVR 11.4 WU', abnormal: true },
    ],
    options: [
      'Oral bosentan (endothelin receptor antagonist) and cautious oral iron supplementation',
      'Endocarditis antibiotic prophylaxis before high-risk dental procedures and air filters on IV lines',
      'Surgical/transcatheter closure of the VSD (Class III — precipitates acute fatal RV failure by removing the RV "pop-off" valve) AND routine venesection/phlebotomy in an asymptomatic patient (worsens iron deficiency, microcytosis, and stroke risk)',
      'Pneumococcal/influenza vaccination and multidisciplinary ACHD/PH clinic follow-up',
      'Contraception counselling and avoidance of high-altitude travel without supplemental oxygen',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In Eisenmenger syndrome (severe irreversible pulmonary vascular disease, PVR ≥5 WU with right-to-left shunting): (1) Closing the VSD/ASD/PDA is STRICTLY Class III contraindicated because the shunt acts as a vital right-ventricular decompression ("pop-off") valve maintaining systemic cardiac output—closing it precipitates acute fatal RV failure! (2) Routine phlebotomy for secondary erythrocytosis (even when Hct >60%) is harmful and contraindicated in the absence of definite moderate-to-severe hyperviscosity symptoms (with normal iron stores and adequate hydration), because repeated phlebotomy induces iron deficiency and rigid microcytic RBCs that paradoxically INCREASE blood viscosity and stroke risk! Instead, treat his iron deficiency (ferritin 14 µg/L) carefully and initiate PAH vasodilators (bosentan — BREATHE-5 Class I).',
    incorrectOptionExplanations: {
      '0': 'Bosentan is Class I recommended in symptomatic Eisenmenger syndrome (BREATHE-5 improved 6MWD and lowered PVR without worsening cyanosis), and iron deficiency should be cautiously corrected.',
      '1': 'Cyanotic unrepaired CHD requires IE prophylaxis for high-risk dental procedures and strict air-bubble filters on all IV lines to prevent paradoxical air embolism.',
      '3': 'Vaccination and specialist ACHD/PH care are Class I standard of care.',
      '4': 'Pregnancy carries ~30–50% maternal mortality in Eisenmenger syndrome (strictly contraindicated, mWHO Class IV), and high altitude worsens hypoxic pulmonary vasoconstriction.',
    },
    pathophysiology:
      'Secondary erythrocytosis is an adaptive physiological compensation preserving tissue oxygen delivery in chronic hypoxaemia; depleting iron via unnecessary phlebotomy produces poorly deformable microcytes that impair microvascular rheology and raise stroke risk.',
    clinicalReasoning:
      'Eisenmenger VSD (PVR 11.4 WU, SpO2 84%, Hb 19.6, ferritin 14, asymptomatic for hyperviscosity) -> NEVER close the VSD (Class III) + NEVER perform routine phlebotomy (worsens iron deficiency/stroke) -> treat iron deficiency + bosentan (BREATHE-5).',
    clinicalManagementImplications:
      'Prescribe iron replacement cautiously (monitoring haemoglobin rise), start bosentan (Class I in WHO FC III), use IV air filters, and strongly advise against pregnancy and dehydration/systemic vasodilator hypotension.',
    examinationPearl:
      'Eisenmenger Syndrome 4 "NEVERS": (1) NEVER close the shunt (Class III — removes RV pop-off), (2) NEVER do routine phlebotomy without true hyperviscosity symptoms (causes iron deficiency -> microcytosis -> stroke!), (3) NEVER allow pregnancy (mWHO IV, 30–50% mortality), (4) NEVER infuse IV fluids without air-bubble filters! First-line PAH drug: Bosentan (BREATHE-5, Class I)!',
    commonExaminationTrap:
      'Ordering therapeutic phlebotomy for a haematocrit of 61% in an iron-deficient Eisenmenger patient without hyperviscosity symptoms.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),
];
