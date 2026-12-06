/**
 * Phase 7A General Cardiology Question Bank — Batch 9C (GC-0426 to GC-0438)
 * Categories: Echocardiography principles (4), Advanced cardiac imaging (2),
 * Interventional cardiology (3), Preventive cardiology and dyslipidaemia (4).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_09C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0426',
    batchId: 'phase-7a-batch-09',
    title: 'Mitral valve area by pressure half-time (PHT) — confounding effect of severe aortic regurgitation',
    category: 'Echocardiography principles',
    subcategory: 'Mitral stenosis Doppler pitfalls and alternative planimetry',
    learningObjective: 'Recognise that concomitant moderate-to-severe aortic regurgitation accelerates LV diastolic filling, artificially shortening mitral pressure half-time and overestimating mitral valve area, requiring 3D/2D planimetry or continuity equation.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '52-year-old woman with rheumatic heart disease and progressive exertional dyspnoea.',
    medicalHistory: 'Childhood rheumatic fever; mixed mitral stenosis and moderate-to-severe aortic regurgitation.',
    clinicalExamination: 'BP 148/56 mmHg, mid-diastolic apical rumble, early diastolic decrescendo murmur at left sternal edge.',
    clinicalVignette:
      'A 52-year-old woman with rheumatic mitral stenosis and concomitant severe aortic regurgitation undergoes transthoracic echocardiography. Continuous-wave Doppler across the mitral valve shows mean transmitral gradient 11 mmHg at HR 68 bpm and pressure half-time (PHT) 110 ms (calculated MVA 220/110 = 2.0 cm²), whereas 3D transoesophageal planimetry measures MVA 1.1 cm². Why does PHT overestimate her mitral valve area, and what is the gold-standard method here?',
    investigations: [
      { label: 'Transmitral CW Doppler', value: 'Mean gradient 11 mmHg at HR 68 bpm; PHT 110 ms (apparent MVA 2.0 cm²)', abnormal: true },
      { label: 'Aortic Regurgitation', value: 'Severe AR (vena contracta 7 mm, holodiastolic descending aortic flow reversal)', abnormal: true },
      { label: '3D TOE Planimetry', value: 'True anatomic MVA 1.1 cm² with commissural fusion', abnormal: true },
    ],
    options: [
      'Regurgitant aortic flow enters the LV in diastole, causing rapid rise in LVEDP that prematurely shrinks the LA–LV gradient, artificially shortening PHT and overestimating MVA; direct 3D/2D planimetry is preferred',
      'Aortic regurgitation lowers LV diastolic compliance, which prolongs PHT and underestimates mitral valve area',
      'PHT remains the gold standard regardless of concomitant valve lesions because 220/PHT is independent of LV compliance',
      'The continuity equation using LVOT stroke volume is preferred over planimetry when severe AR coexists',
      'Severe AR elevates LA pressure so PHT should be recalculated using 300/PHT instead of 220/PHT',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Pressure half-time (MVA = 220 / PHT) assumes the LV fills solely across the stenotic mitral valve. When significant aortic regurgitation coexists, regurgitant blood rapidly enters the LV during diastole, accelerating LVEDP rise and shortening the time required for the transmitral pressure gradient to halve. This shortens PHT and falsely overestimates MVA. Moreover, LVOT stroke volume exceeds transmitral flow in severe AR, invalidating the standard LVOT continuity equation. Direct 2D/3D planimetry (especially 3D TOE) at the leaflet tips is the reference method.',
    incorrectOptionExplanations: {
      '1': 'Rapid LV filling from AR shortens (not prolongs) PHT, overestimating rather than underestimating MVA.',
      '2': 'PHT is highly dependent on net atrioventricular compliance, LV diastolic pressure rise, and concomitant AR or severe MR.',
      '3': 'Continuity equation using LVOT stroke volume is invalid when significant AR or MR causes unequal transmitral and LVOT stroke volumes.',
      '4': 'There is no 300/PHT correction factor; direct planimetry or proximal isovelocity surface area (PISA) must be used.',
    },
    pathophysiology:
      'Diastolic aortic regurgitant volume elevates LVEDP independently of transmitral inflow, hastening pressure equalisation between LA and LV and shortening PHT.',
    clinicalReasoning:
      'Severe AR + rheumatic MS -> shortened PHT -> falsely large MVA; LVOT continuity equation also invalid -> rely on direct 3D/2D mitral leaflet-tip planimetry.',
    clinicalManagementImplications:
      'Do not misclassify severe rheumatic MS (MVA <=1.5 cm²) as mild based on PHT in mixed valve disease; use 3D planimetry to guide PMC versus double-valve surgery.',
    examinationPearl:
      'Conditions that shorten mitral PHT (falsely OVERESTIMATING MVA): severe AR, stiff/non-compliant LV, post-balloon valvuloplasty (first 72 h), and large ASD.',
    commonExaminationTrap:
      'Trusting 220/PHT or LVOT continuity equation when moderate-to-severe AR coexists with mitral stenosis.',
    guidelineIds: [
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0427',
    batchId: 'phase-7a-batch-09',
    title: 'Nyquist limit and colour-flow Doppler aliasing in mitral regurgitation PISA quantification',
    category: 'Echocardiography principles',
    subcategory: 'Doppler physics — Nyquist limit, baseline shifting, and PISA radius',
    learningObjective: 'Apply Doppler aliasing principles to properly optimise proximal isovelocity surface area (PISA) measurement by shifting the colour baseline in the direction of regurgitant flow to 30–40 cm/s.',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old man with flail posterior mitral leaflet evaluated for mitral valve repair.',
    medicalHistory: 'Primary degenerative mitral regurgitation, NYHA class II.',
    clinicalExamination: 'Pansystolic apical murmur radiating to the axilla.',
    clinicalVignette:
      'During apical 4-chamber transthoracic echocardiography to quantify primary mitral regurgitation by PISA, the colour Doppler scale is initially set at a Nyquist limit of 65 cm/s, making the proximal flow convergence shell very small and difficult to measure accurately. Which machine adjustment is required to generate a well-defined hemispheric convergence zone for accurate EROA calculation?',
    investigations: [
      { label: 'Initial Colour Baseline', value: 'Nyquist limit 65 cm/s; tiny indistinct proximal convergence zone', abnormal: true },
      { label: 'MR CW Peak Velocity', value: '5.2 m/s (520 cm/s)', abnormal: true },
    ],
    options: [
      'Increase the Nyquist limit to 100 cm/s to eliminate colour aliasing',
      'Shift the colour baseline downward (in the direction of the MR jet away from the apex) to an aliasing velocity of approximately 30–40 cm/s and zoom on the mitral orifice',
      'Switch from colour Doppler to M-mode across the aortic root',
      'Shift the colour baseline upward (opposite the direction of the MR jet) to 80 cm/s',
      'Turn off wall-filter and lower transducer frequency to 1.0 MHz while keeping Nyquist at 65 cm/s',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In an apical view, systolic mitral regurgitant flow moves away from the transducer (into the LA, displayed in blue). Shifting the colour baseline downward (in the direction of the regurgitant jet) lowers the aliasing velocity (Va) to 30–40 cm/s, enlarging the hemispheric convergence shell so the PISA radius (r) can be measured accurately from the first aliasing boundary to the regurgitant orifice. Regurgitant flow rate is then 2πr² × Va, and EROA = (2πr² × Va) / Vmax(MR).',
    incorrectOptionExplanations: {
      '0': 'Increasing the Nyquist limit shrinks the convergence shell further and impairs accurate radius measurement.',
      '2': 'M-mode cannot quantify regurgitant flow convergence or EROA.',
      '3': 'Shifting the baseline opposite to the direction of flow raises the effective aliasing velocity for the MR jet instead of lowering it.',
      '4': 'Transducer frequency changes do not replace baseline shifting to optimise the PISA hemisphere.',
    },
    pathophysiology:
      'By conservation of mass, blood accelerating toward a regurgitant orifice forms concentric isovelocity shells whose radius expands inversely with the square root of the chosen aliasing velocity.',
    clinicalReasoning:
      'Apical MR flows away from probe -> shift colour baseline in direction of flow (downward) to Va 30–40 cm/s -> measure hemispheric PISA radius r at peak systole.',
    clinicalManagementImplications:
      'Accurate PISA EROA (>=0.40 cm² in primary MR) directly informs timing of surgical mitral repair.',
    examinationPearl:
      'PISA rule: shift baseline IN THE DIRECTION OF THE REGURGITANT JET to Va 30–40 cm/s (downward for apical MR, upward for apical AR).',
    commonExaminationTrap:
      'Shifting the colour baseline in the wrong direction or measuring PISA radius at an arbitrary frame instead of peak MR velocity.',
    guidelineIds: [
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0428',
    batchId: 'phase-7a-batch-09',
    title: '2025 ASE Diastolic Function assessment — left atrial reservoir strain and multiparametric LAP grading',
    category: 'Echocardiography principles',
    subcategory: 'Diastolic dysfunction and non-invasive left atrial pressure estimation',
    learningObjective: 'Apply the 2025 ASE diastolic function recommendations integrating e\' velocities, average E/e\', TR velocity, LA volume index, pulmonary vein S/D ratio, and LA reservoir strain when standard indices are indeterminate.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '69-year-old woman with exertional dyspnoea, hypertension, obesity, and preserved LVEF 62%.',
    medicalHistory: 'Hypertension, type 2 diabetes, normal sinus rhythm; BNP 145 pg/mL.',
    clinicalExamination: 'BP 136/80 mmHg, HR 72 bpm, JVP not elevated at rest, clear lungs.',
    clinicalVignette:
      'A 69-year-old woman with unexplained exertional dyspnoea and LVEF 62% has septal e\' 5.8 cm/s, lateral e\' 7.2 cm/s, mitral E/A 1.1, average E/e\' 13.0 (borderline), LAVI 36 mL/m², and an incomplete/unmeasurable tricuspid regurgitation envelope. Under the 2025 ASE Diastolic Function guidelines, which supplementary echocardiographic finding most strongly supports ELEVATED left atrial pressure (LAP) rather than normal resting LAP?',
    investigations: [
      { label: 'Mitral & Tissue Doppler', value: 'E/A 1.1; septal e\' 5.8 cm/s; lateral e\' 7.2 cm/s; average E/e\' 13.0', abnormal: true },
      { label: 'LA Size & TR Jet', value: 'LAVI 36 mL/m²; TR jet inadequate for peak velocity', abnormal: true },
    ],
    options: [
      'A normal pulmonary venous S/D ratio of 1.4 with normal LA reservoir strain of 34%',
      'Isolated mild concentric LV remodelling without any Doppler abnormalities',
      'Markedly reduced left atrial reservoir strain (<18%) combined with pulmonary venous systolic blunting (S/D ratio <1.0) and prolonged Ar-A duration >30 ms',
      'E-wave deceleration time of 240 ms with normal isovolumic relaxation time of 95 ms',
      'Preserved global longitudinal strain (-21%) automatically excludes elevated LAP and HFpEF',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'When primary diastolic indices leave resting left atrial pressure indeterminate (for example missing TR velocity and borderline average E/e\'), the 2025 ASE Diastolic Function guidelines recommend supplementary parameters: reduced LA reservoir strain (<18%), pulmonary venous S/D ratio <1.0 (in older adults/reduced compliance), Ar-A duration >30 ms, and IVRT <=70 ms. Conversely, normal LA reservoir strain (>=24–30%) and S/D >1 favour normal resting LAP (with diastolic stress echo considered if exertional HFpEF remains suspected).',
    incorrectOptionExplanations: {
      '0': 'S/D ratio 1.4 and LA reservoir strain 34% support normal resting left atrial pressure.',
      '1': 'Concentric remodelling reflects chronic afterload but does not confirm elevated filling pressures.',
      '3': 'Prolonged deceleration time (240 ms) and IVRT (95 ms) indicate impaired relaxation (Grade I) with normal rather than elevated LAP.',
      '4': 'Normal resting GLS does not exclude elevated LAP or HFpEF.',
    },
    pathophysiology:
      'Elevated LA pressure blunts systolic pulmonary venous inflow (reducing S/D <1.0), impairs LA reservoir expansion during ventricular systole (lowering LA reservoir strain <18%), and prolongs retrograde atrial contraction flow into pulmonary veins relative to mitral A duration.',
    clinicalReasoning:
      'Indeterminate resting LAP (missing TR jet, borderline E/e\') -> apply supplementary 2025 ASE indices -> LA reservoir strain <18% + PV S/D <1 + Ar-A >30 ms confirms elevated LAP.',
    clinicalManagementImplications:
      'Documenting elevated LAP supports HFpEF diagnosis and initiation of SGLT2 inhibitor therapy and diuretic titration.',
    examinationPearl:
      '2025 ASE Diastolic Function supplementary markers of elevated LAP when TR velocity is missing: LA reservoir strain <18%, PV S/D <1, Ar-A >30 ms, IVRT <=70 ms.',
    commonExaminationTrap:
      'Assuming missing TR velocity means normal pulmonary and left atrial pressures instead of integrating LA reservoir strain and pulmonary venous Doppler.',
    guidelineIds: [
      { id: 'ase-2025-diastolic-function', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0429',
    batchId: 'phase-7a-batch-09',
    title: 'Prosthetic aortic valve patient-prosthesis mismatch (PPM) versus structural valve obstruction',
    category: 'Echocardiography principles',
    subcategory: 'Prosthetic valve haemodynamics — Doppler velocity index and acceleration time',
    learningObjective: 'Differentiate patient-prosthesis mismatch (PPM) from acquired prosthetic aortic valve obstruction using Doppler velocity index (DVI), jet contour/acceleration time (AT), and comparison with indexed EOA reference tables.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '73-year-old man with a 19 mm surgical stented bioprosthetic aortic valve implanted 5 years ago.',
    medicalHistory: 'BSA 2.05 m², BMI 27 kg/m²; recent exertional fatigue; baseline post-op mean gradient was 22 mmHg.',
    clinicalExamination: 'BP 132/76 mmHg, HR 70 bpm, ejection systolic murmur at right upper sternal border.',
    clinicalVignette:
      'A 73-year-old man (BSA 2.05 m²) with a 19 mm surgical aortic bioprosthesis implanted 5 years ago undergoes follow-up TTE. Mean gradient has risen from 22 mmHg post-operatively to 44 mmHg today, peak velocity is 4.2 m/s, Doppler velocity index (DVI = VTI_LVOT / VTI_PrAV) is 0.21, acceleration time (AT) is 118 ms with a rounded late-peaking CW envelope, and AT/ET ratio is 0.42. Which diagnosis best explains these findings?',
    investigations: [
      { label: 'Prosthetic AV Doppler', value: 'Mean gradient 44 mmHg (baseline 22 mmHg), Vmax 4.2 m/s, DVI 0.21', abnormal: true },
      { label: 'Jet Timing & Contour', value: 'Rounded late-peaking jet; AT 118 ms; AT/ET ratio 0.42', abnormal: true },
    ],
    options: [
      'Stable benign patient-prosthesis mismatch requiring routine 3-year surveillance only',
      'High-flow state from mild anaemia because prosthetic mean gradients above 40 mmHg occur normally in 19 mm valves',
      'Pressure recovery artefact exclusive to small aortic roots without true leaflet pathology',
      'Acquired intrinsic prosthetic valve obstruction (structural valve degeneration, pannus, or leaflet thrombosis), warranting cardiac CT / TOE evaluation',
      'Paravalvular aortic regurgitation without stenosis because DVI <0.25 indicates pure regurgitant flow',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under the 2024 ASE Prosthetic Valve guidelines, a progressive rise in mean gradient (>10–20 mmHg above post-operative baseline) combined with DVI <0.25, prolonged acceleration time (AT >100 ms), rounded late-peaking CW contour, and AT/ET ratio >0.37 strongly indicates true acquired prosthetic aortic valve obstruction (SVD, thrombus, or pannus) rather than isolated patient-prosthesis mismatch (where gradient is elevated immediately post-op and remains stable, with normal triangular early-peaking contour and AT <100 ms). 4D cardiac CT or TOE is indicated to distinguish leaflet thrombosis (potentially reversible with anticoagulation) from calcific SVD or pannus.',
    incorrectOptionExplanations: {
      '0': 'PPM is present from implantation with stable gradients and normal early-peaking contour (AT <100 ms); a doubling of gradient with AT 118 ms and DVI 0.21 indicates acquired obstruction.',
      '1': 'High-flow states raise both LVOT and prosthetic velocities proportionally, keeping DVI normal (>=0.30) and AT <100 ms.',
      '2': 'Pressure recovery does not produce a late-peaking rounded CW jet with AT 118 ms and AT/ET 0.42.',
      '4': 'DVI <0.25 with high forward gradient and prolonged AT denotes prosthetic stenosis/obstruction, not isolated paravalvular AR.',
    },
    pathophysiology:
      'Fixed leaflet restriction narrows the effective prosthetic orifice, delaying peak systolic ejection (prolonged AT >100 ms, AT/ET >0.37) and lowering the ratio of LVOT to transprosthetic velocity-time integral (DVI <0.25).',
    clinicalReasoning:
      'Rising mean gradient (22 -> 44 mmHg) + DVI 0.21 (<0.25) + AT 118 ms (>100 ms) + AT/ET 0.42 (>0.37) -> acquired prosthetic stenosis -> image leaflets with 4D CT/TOE.',
    clinicalManagementImplications:
      'Perform 4D cardiac CT or TOE promptly to exclude bioprosthetic valve thrombosis (treatable with VKA) versus irreversible SVD requiring valve-in-valve TAVI or redo SAVR.',
    examinationPearl:
      'Prosthetic AV obstruction triad (2024 ASE): DVI <0.25, AT >100 ms (rounded jet), AT/ET >0.37 — differentiates true stenosis from high flow or isolated PPM.',
    commonExaminationTrap:
      'Attributing a newly elevated gradient in a 19 mm valve solely to PPM without checking baseline gradients, DVI, and acceleration time.',
    guidelineIds: [
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0430',
    batchId: 'phase-7a-batch-09',
    title: 'Cardiac MRI T2* quantification for myocardial iron overload in transfusion-dependent thalassaemia',
    category: 'Advanced cardiac imaging',
    subcategory: 'CMR parametric mapping — myocardial T2* iron chelation thresholds',
    learningObjective: 'Interpret cardiac MRI myocardial T2* values (<20 ms indicates myocardial iron overload; <10 ms defines severe iron overload carrying high 1-year risk of heart failure requiring intensive iron chelation).',
    difficulty: 'Advanced',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '24-year-old man with beta-thalassaemia major on chronic red cell transfusions.',
    medicalHistory: 'Suboptimal adherence to oral deferasirox; asymptomatic at rest with LVEF 58% on TTE.',
    clinicalExamination: 'BP 114/68 mmHg, HR 78 bpm, normal S1/S2, no peripheral oedema.',
    clinicalVignette:
      'A 24-year-old asymptomatic man with transfusion-dependent beta-thalassaemia major undergoes 1.5 T cardiac MRI for iron surveillance. LVEF is preserved at 57%, but mid-ventricular septal T2* measures 8.2 ms (normal >20 ms). Based on the landmark Kirk et al. prospective validation and SCMR mapping standards, how should this T2* value be interpreted and acted upon?',
    investigations: [
      { label: '1.5 T CMR Septal T2*', value: '8.2 ms (severe myocardial iron overload <10 ms)', abnormal: true },
      { label: 'CMR LVEF', value: '57% (preserved systolic function at rest)', abnormal: false },
    ],
    options: [
      'Reassure and repeat CMR in 3 years because preserved LVEF 57% excludes imminent cardiac risk',
      'Severe myocardial iron overload (<10 ms) conferring a markedly elevated 1-year risk of overt heart failure (~47%) and arrhythmia despite preserved LVEF; urgently intensify iron chelation therapy and repeat CMR T2* in 6 months',
      'Mild non-significant iron deposition because severe myocardial siderosis only begins below 3 ms',
      'Artifactual finding because myocardial T2* is unaffected by iron and only evaluates myocardial oedema',
      'Proceed directly to endomyocardial biopsy before modifying chelation because CMR T2* cannot guide therapy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Myocardial T2* on 1.5 T CMR is the non-invasive gold standard for quantifying cardiac iron deposition because paramagnetic iron accelerates T2* decay. Normal myocardial T2* is >20 ms; 10–20 ms indicates mild-to-moderate cardiac iron loading; and T2* <10 ms signifies SEVERE myocardial iron overload. In Kirk et al. (Circulation 2009), 98% of thalassaemia patients developing heart failure had T2* <10 ms (with a ~47% 1-year risk of HF at T2* <6 ms and high risk <10 ms), even when baseline LVEF is still preserved. Immediate intensification of chelation (e.g., continuous IV/SC deferoxamine plus oral deferiprone) with close CMR monitoring is mandatory.',
    incorrectOptionExplanations: {
      '0': 'LVEF declines late in myocardial siderosis; waiting for LVEF to fall risks fulminant heart failure and malignant arrhythmias.',
      '2': 'Severe myocardial iron overload is defined as T2* <10 ms (and <6 ms represents extreme risk).',
      '3': 'T2* is exquisitely sensitive to paramagnetic iron (and intramyocardial haemorrhage); T2-weighted/T2 mapping evaluates oedema.',
      '4': 'CMR T2* has replaced endomyocardial biopsy as the validated clinical standard for diagnosing and monitoring cardiac siderosis.',
    },
    pathophysiology:
      'Paramagnetic intracellular haemosiderin and ferritin create local magnetic field inhomogeneities that shorten T2* relaxation time well before cardiomyocyte systolic failure manifests on LVEF.',
    clinicalReasoning:
      'Thalassaemia + 1.5 T CMR T2* 8.2 ms (<10 ms) -> severe cardiac siderosis with high 1-year HF/arrhythmia hazard despite normal LVEF -> intensify chelation immediately.',
    clinicalManagementImplications:
      'Initiate intensive combination chelation (deferoxamine + deferiprone) and arrange haematology–cardiology co-management with 6-month repeat T2* CMR.',
    examinationPearl:
      'CMR myocardial T2* thresholds (1.5 T): >20 ms normal, 10–20 ms mild/moderate iron overload, <10 ms SEVERE iron overload (high 1-year HF risk even if LVEF is normal!).',
    commonExaminationTrap:
      'Being falsely reassured by a preserved LVEF (57%) when myocardial T2* is <10 ms.',
    guidelineIds: [
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-kirk-2009-t2star'],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0431',
    batchId: 'phase-7a-batch-09',
    title: 'Pre-TAVI cardiac CT annular sizing — systolic phase acquisition and coronary ostial height assessment',
    category: 'Advanced cardiac imaging',
    subcategory: 'Structural cardiac CT — TAVI annular sizing and coronary obstruction risk',
    learningObjective: 'Apply SCCT pre-TAVI CT protocol principles: measure the virtual basal ring (aortic annulus) in mid-systole (20–40% R-R interval) when annular dimensions are maximal, and recognise low coronary ostial height (<10–12 mm) plus shallow sinuses of Valsalva (<30 mm) as high risk for coronary obstruction.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '81-year-old woman with severe symptomatic calcific aortic stenosis referred for transfemoral TAVI.',
    medicalHistory: 'AV mean gradient 49 mmHg, AVA 0.7 cm², small body habitus (BSA 1.56 m²).',
    clinicalExamination: 'BP 126/72 mmHg, HR 70 bpm, harsh late-peaking systolic murmur.',
    clinicalVignette:
      'An 81-year-old woman undergoes ECG-gated pre-TAVI cardiac CT angiography. The aortic annulus perimeter and area are 8% larger at 30% of the R-R interval (systole) than at 75% (diastole). Additionally, the left main coronary ostial height above the basal annular plane is 8.5 mm, the sinus of Valsalva diameter is 26 mm, and a bulky calcific nodule sits on the left coronary cusp tip. Which interpretation is correct under SCCT TAVI CT standards?',
    investigations: [
      { label: 'Annular Sizing', value: 'Area 392 mm² at 30% R-R (systole) vs 361 mm² at 75% R-R (diastole)', abnormal: true },
      { label: 'Coronary Height & Sinus', value: 'Left main height 8.5 mm; sinus of Valsalva 26 mm; bulky LCC calcium', abnormal: true },
    ],
    options: [
      'Size the transcatheter valve using the 75% diastolic phase to minimise annular rupture risk; left main height of 8.5 mm poses no procedural hazard',
      'Use systolic-phase (20–40% R-R) annular measurements for prosthesis sizing because the annulus expands maximally in systole, AND flag high risk of left main coronary obstruction (ostial height <10 mm, shallow sinus <30 mm, bulky LCC calcium) for Heart Team planning (e.g., SAVR or BASILICA/chimney protection)',
      'Average the systolic and diastolic annular diameters and ignore sinus of Valsalva dimensions',
      'Coronary obstruction during TAVI occurs only in valve-in-valve procedures and never in native aortic stenosis',
      'Avoid contrast CT and rely solely on 2D TTE parasternal long-axis LVOT diameter for TAVI sizing',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'During ventricular systole (20–40% R-R), the elliptical aortic annulus becomes more circular and reaches maximal area and perimeter; sizing from diastolic phases risks prosthesis undersizing, paravalvular leak, or embolisation. Equally vital, pre-TAVI CT identifies high-risk anatomy for catastrophic coronary ostial obstruction when the displaced native leaflet seals the ostium: coronary height <10–12 mm, narrow sinus of Valsalva (<30 mm), and bulky leaflet-tip calcium. Such findings mandate Heart Team consideration of surgical AVR or protective strategies (coronary wire protection, BASILICA leaflet laceration).',
    incorrectOptionExplanations: {
      '0': 'Diastolic sizing underestimates true annular area (risking PVL/embolisation), and LM height 8.5 mm with 26 mm sinus carries major risk of fatal LM obstruction.',
      '2': 'Averaging systolic and diastolic measurements is incorrect; maximal systolic dimensions govern TAVI sizing, and sinus dimensions are critical.',
      '3': 'While higher in valve-in-valve TAVI, coronary obstruction is a well-recognised life-threatening complication in native TAVI with low ostia and narrow sinuses.',
      '4': '2D TTE measures a single minor-axis plane of an elliptical annulus and systematically underestimates annular dimensions compared with 3D ECG-gated CT.',
    },
    pathophysiology:
      'Annular conformational change in systole increases cross-sectional area; balloon- or self-expanding frame deployment displaces calcified native cusps outward toward the sinotubular junction and coronary ostia.',
    clinicalReasoning:
      'Pre-TAVI CT -> always size virtual basal ring in mid-systole (20–40% R-R) + screen coronary height (<10–12 mm) and sinus width (<30 mm) -> high LM obstruction risk.',
    clinicalManagementImplications:
      'Escalate to the Heart Team to evaluate SAVR versus transfemoral TAVI with BASILICA leaflet modification or chimney coronary protection.',
    examinationPearl:
      'Pre-TAVI CT rules: (1) Size the annulus in SYSTOLE (20–40% R-R); (2) Coronary obstruction red flags = coronary height <10–12 mm + sinus of Valsalva <30 mm + bulky cusp calcium.',
    commonExaminationTrap:
      'Sizing TAVI valves from diastolic phases (75% R-R) used for coronary artery CTA instead of systolic phases.',
    guidelineIds: [
      { id: 'scct-2019-tavi-ct-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'eacvi-scct-2020-structural-ct', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0432',
    batchId: 'phase-7a-batch-09',
    title: 'Intravascular imaging (IVUS/OCT) guidance for complex PCI — RENOVATE-COMPLEX-PCI and OCTOBER trials',
    category: 'Interventional cardiology',
    subcategory: 'Intracoronary imaging guidance in complex coronary lesions',
    learningObjective: 'Apply contemporary RCT evidence (RENOVATE-COMPLEX-PCI, OCTOBER, IVUS-XPL, ULTIMATE) and 2024 ESC CCS / 2025 ACC/AHA ACS recommendations endorsing Class I intravascular imaging (IVUS or OCT) for complex PCI such as left main, true bifurcations, and long lesions.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '66-year-old man with chronic coronary syndrome and true distal left main / LAD-LCx bifurcation stenosis.',
    medicalHistory: 'Hypertension, hyperlipidaemia; Heart Team selected PCI for Medina 1,1,1 distal left main lesion (low SYNTAX score 19).',
    clinicalExamination: 'BP 130/78 mmHg, HR 64 bpm, unremarkable cardiopulmonary exam.',
    clinicalVignette:
      'A 66-year-old man with a Medina 1,1,1 distal left main bifurcation lesion and low SYNTAX score (19) is scheduled for PCI after Heart Team discussion. Based on RENOVATE-COMPLEX-PCI, OCTOBER, and the 2024 ESC Chronic Coronary Syndromes guidelines, what is the role of intracoronary imaging (IVUS or OCT) during this procedure?',
    investigations: [
      { label: 'Coronary Angiogram', value: 'Medina 1,1,1 distal left main bifurcation stenosis; SYNTAX score 19', abnormal: true },
      { label: 'LV Systolic Function', value: 'LVEF 58%, no significant valve disease', abnormal: false },
    ],
    options: [
      'Intravascular imaging is optional (Class IIb) and only increases contrast load without improving clinical outcomes',
      'Intracoronary imaging guidance with IVUS or OCT is recommended (Class I, Level A) for complex PCI including left main stem, true bifurcations, and long lesions, significantly reducing target-vessel failure and cardiac death/target-vessel MI',
      'OCT is strictly superior to IVUS for ostial left main lesions because blood clearance is unnecessary at the aorto-ostial junction',
      'Intravascular imaging should be reserved solely for treating in-stent restenosis after stent failure has occurred',
      'FFR alone replaces intravascular imaging for optimising stent expansion and apposition in distal left main PCI',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Multiple large randomised trials (IVUS-XPL, ULTIMATE, RENOVATE-COMPLEX-PCI, and OCTOBER for complex bifurcations) demonstrated that intravascular imaging-guided PCI significantly reduces target-vessel failure, cardiac death, target-vessel MI, and stent thrombosis compared with angiography guidance alone. Consequently, the 2024 ESC CCS guidelines upgraded IVUS/OCT guidance to Class I, Level A for anatomically complex lesions — specifically left main stem, true bifurcations, and long lesions — to ensure accurate vessel sizing, adequate stent expansion, and absence of edge dissections.',
    incorrectOptionExplanations: {
      '0': 'Meta-analyses and landmark RCTs (RENOVATE-COMPLEX-PCI, OCTOBER) proved hard clinical outcome benefit, earning a Class I recommendation.',
      '2': 'OCT requires complete blood clearance with contrast flush, making IVUS (not OCT) the preferred modality for aorto-ostial left main lesions.',
      '3': 'Upfront imaging during index complex PCI prevents malapposition and underexpansion that cause stent thrombosis and restenosis.',
      '4': 'FFR assesses physiological ischaemia, not lumen dimensions, calcium arc, stent underexpansion, or edge dissection.',
    },
    pathophysiology:
      'Angiography provides only a 2D lumenogram and frequently underestimates true reference vessel size and stent underexpansion; IVUS/OCT optimise minimal stent area (MSA), reducing stent thrombosis and restenosis.',
    clinicalReasoning:
      'Distal LM true bifurcation PCI -> Class I, Level A recommendation for IVUS/OCT guidance (RENOVATE-COMPLEX-PCI, OCTOBER, 2024 ESC CCS).',
    clinicalManagementImplications:
      'Use IVUS (especially for ostial/distal LM) to size stents accurately, verify POT and side-branch ostial clearance, and confirm optimal minimal stent area.',
    examinationPearl:
      '2024 ESC CCS upgraded IVUS/OCT to CLASS I, Level A for complex PCI (left main, true bifurcations, long lesions); prefer IVUS for aorto-ostial LM where blood clearance limits OCT.',
    commonExaminationTrap:
      'Treating intravascular imaging as merely optional in left main or complex bifurcation PCI, or choosing OCT for an aorto-ostial left main lesion.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-renovate-complex-pci', 'trial-october', 'trial-ultimate'],
    relatedModuleLinks: ['angiography', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0433',
    batchId: 'phase-7a-batch-09',
    title: 'Short DAPT (1 month) in high bleeding risk (HBR) patients after modern DES — MASTER DAPT trial',
    category: 'Interventional cardiology',
    subcategory: 'Antiplatelet duration in ARC-HBR patients post-PCI',
    learningObjective: 'Apply ARC-HBR criteria and the MASTER DAPT trial demonstrating that abbreviated 1-month DAPT followed by single antiplatelet therapy after biodegradable-polymer sirolimus-eluting stent implantation is non-inferior for net/major adverse cardiac events and significantly reduces major or clinically relevant non-major bleeding.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '79-year-old man with chronic kidney disease (eGFR 38 mL/min/1.73 m²) and prior upper GI bleed undergoing PCI for NSTEMI.',
    medicalHistory: 'Haemoglobin 10.6 g/dL, age >=75 years, eGFR 38, prior peptic ulcer bleed 8 months ago (multiple ARC-HBR criteria).',
    clinicalExamination: 'BP 128/74 mmHg, HR 68 bpm, no active bleeding.',
    clinicalVignette:
      'A 79-year-old man with multiple ARC-HBR criteria (age >=75, haemoglobin 10.6 g/dL, eGFR 38 mL/min/1.73 m², prior upper GI bleed) undergoes uncomplicated PCI of the proximal RCA with a modern biodegradable-polymer sirolimus-eluting stent and completes 1 event-free month of DAPT with a PPI. Based on the MASTER DAPT trial and 2023 ESC ACS guidelines, what is the optimal antiplatelet strategy after 1 month?',
    investigations: [
      { label: 'ARC-HBR Criteria', value: '1 major (Hb <11 g/dL) + 3 minor (age >=75, eGFR 38, prior GI bleed 8 mo ago)', abnormal: true },
      { label: '1-Month Follow-Up', value: 'Event-free post-PCI; no ischaemic or bleeding events', abnormal: false },
    ],
    options: [
      'Mandatory 12 months of aspirin plus prasugrel regardless of bleeding risk',
      'De-escalate after 1 month of event-free DAPT to single antiplatelet therapy (e.g., clopidogrel or aspirin monotherapy), which in MASTER DAPT was non-inferior for net/ischaemic adverse events while significantly reducing major or clinically relevant non-major bleeding',
      'Discontinue all antiplatelet therapy completely at 1 month',
      'Switch to triple therapy with rivaroxaban 20 mg daily plus DAPT for 6 months',
      'Replace the drug-eluting stent with a bare-metal stent because DES cannot tolerate <12 months DAPT',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the MASTER DAPT randomised trial (NEJM 2021, n=4,579 ARC-HBR patients who completed 1 month of event-free DAPT after biodegradable-polymer sirolimus-eluting stent implantation), abbreviated 1-month DAPT followed by single antiplatelet therapy (SAPT) was non-inferior to standard prolonged DAPT for both net adverse clinical events (7.5% vs 7.7%) and major adverse cardiac/cerebral events (6.1% vs 5.9%), while significantly lowering major or clinically relevant non-major bleeding (6.5% vs 9.4%, p<0.001). Under the 2023 ESC ACS guidelines, abbreviated 1-month DAPT followed by SAPT is an established HBR strategy (Class IIb in ACS, Class I/IIa in CCS depending on risk profile), alongside mandatory PPI gastroprotection.',
    incorrectOptionExplanations: {
      '0': 'Prasugrel is generally avoided in age >=75/HBR, and mandatory 12-month potent DAPT dramatically increases fatal/major GI bleeding.',
      '2': 'Stopping all antiplatelet therapy at 1 month exposes the freshly implanted stent to catastrophic stent thrombosis.',
      '3': 'Full-dose anticoagulation plus DAPT without an OAC indication causes severe bleeding excess.',
      '4': 'Contemporary thin-strut DES are superior to bare-metal stents even with 1-month DAPT; BMS are no longer recommended for HBR.',
    },
    pathophysiology:
      'Modern thin-strut biocompatible/biodegradable-polymer DES re-endothelialise rapidly, decoupling early thrombotic protection from late bleeding hazard in high-bleeding-risk patients.',
    clinicalReasoning:
      'Multiple ARC-HBR criteria + event-free 1-month DAPT on modern DES -> MASTER DAPT -> abbreviate DAPT to 1 month then SAPT (clopidogrel or aspirin) + PPI.',
    clinicalManagementImplications:
      'Transition to SAPT (clopidogrel monotherapy is commonly favoured) at 1 month, maintain PPI therapy, and avoid bare-metal stents.',
    examinationPearl:
      'MASTER DAPT (ARC-HBR patients): 1-month DAPT -> SAPT is non-inferior for ischaemic events and cuts major/CRNM bleeding by ~30% (6.5% vs 9.4%).',
    commonExaminationTrap:
      'Selecting a bare-metal stent for HBR patients or insisting on 12 months of potent DAPT despite multiple ARC-HBR criteria.',
    guidelineIds: [
      { id: 'arc-hbr-2019-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-acs', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-master-dapt', 'trial-twilight'],
    relatedModuleLinks: ['angiography', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0434',
    batchId: 'phase-7a-batch-09',
    title: 'Coronary bifurcation provisional stenting and proximal optimisation technique (POT) — 18th EBC Consensus',
    category: 'Interventional cardiology',
    subcategory: 'Coronary bifurcation PCI — provisional strategy and POT',
    learningObjective: 'Apply the 18th European Bifurcation Club (EBC) consensus favouring provisional single-stent strategy (main-vessel stent sized to distal main-vessel reference diameter followed by immediate POT with a short non-compliant balloon sized to the proximal main vessel) for the majority of non-left-main bifurcations.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '62-year-old man undergoing PCI for a Medina 1,1,0 mid-LAD / first diagonal bifurcation stenosis.',
    medicalHistory: 'Refractory CCS angina despite optimal medical therapy; diagonal branch diameter 2.5 mm with mild ostial disease (<50% stenosis, short lesion length 3 mm).',
    clinicalExamination: 'BP 124/72 mmHg, HR 62 bpm.',
    clinicalVignette:
      'A 62-year-old man with refractory angina undergoes PCI of a Medina 1,1,0 mid-LAD / first diagonal (D1) bifurcation. Proximal LAD reference diameter is 3.5 mm, distal LAD is 3.0 mm, and D1 (2.5 mm) has minimal non-significant ostial disease. Under the 18th European Bifurcation Club (EBC) consensus, how should the main-vessel stent be sized and optimised?',
    investigations: [
      { label: 'Bifurcation Anatomy', value: 'Medina 1,1,0; proximal LAD 3.5 mm, distal LAD 3.0 mm, D1 2.5 mm (ostium <50%)', abnormal: true },
    ],
    options: [
      'Upfront mandatory two-stent DK-crush technique regardless of side-branch disease severity',
      'Size the main-vessel stent 1:1 to the PROXIMAL LAD (3.5 mm) to avoid post-dilatation',
      'Perform provisional single-stent strategy: size the main-vessel stent 1:1 to the DISTAL LAD (3.0 mm) to prevent distal edge dissection/carina shift, then perform immediate Proximal Optimisation Technique (POT) using a short non-compliant balloon (3.5 mm) positioned just proximal to the carina',
      'Predilate the undiseased diagonal branch aggressively with a 3.0 mm cutting balloon before stenting the LAD',
      'Avoid wiring the side branch and deploy a 2.5 mm stent across the bifurcation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'By Murray\'s law, the proximal main vessel (3.5 mm) is significantly larger than the distal main vessel (3.0 mm). The 18th EBC consensus recommends provisional single-stent PCI as the default strategy for most bifurcations without complex long side-branch disease: (1) wire both branches; (2) size the main-vessel stent 1:1 to the DISTAL main-vessel reference (3.0 mm) to avoid distal dissection and carina shift; (3) immediately perform Proximal Optimisation Technique (POT) with a short non-compliant balloon sized 1:1 to the PROXIMAL main vessel (3.5 mm) with its distal marker at the carina — ensuring proximal strut apposition and facilitating distal-cell side-branch rewiring if needed.',
    incorrectOptionExplanations: {
      '0': 'Upfront two-stent strategies (like DK-crush) are reserved for complex true bifurcations (e.g., long >10 mm significant side-branch lesions or complex distal LM), not Medina 1,1,0.',
      '1': 'Sizing to the proximal main vessel (3.5 mm) risks distal edge dissection in the 3.0 mm distal LAD and severe carina shift occluding the side branch.',
      '3': 'Routine aggressive predilation of a healthy side branch risks side-branch dissection and converts a simple provisional case into an unnecessary two-stent procedure.',
      '4': 'Leaving a significant side branch unwired removes protection/landmarking if side-branch compromise occurs, and a 2.5 mm stent severely under-expands the LAD.',
    },
    pathophysiology:
      'Fractal bifurcation geometry (Murray\'s/Finet\'s law) creates a step-down in diameter across the carina; distal sizing plus POT restores physiological tapering while minimising carina shift.',
    clinicalReasoning:
      'Medina 1,1,0 bifurcation -> default provisional stenting -> size stent to DISTAL MV (3.0 mm) -> perform POT with short NC balloon sized to PROXIMAL MV (3.5 mm) at carina.',
    clinicalManagementImplications:
      'Avoid unnecessary two-stent complexity; only escalate to side-branch rewiring/kissing/second stent if TIMI <3 flow, severe ostial dissection, or haemodynamically significant compromise occurs.',
    examinationPearl:
      'EBC bifurcation rule: Size MV stent to DISTAL reference -> immediate POT with short NC balloon sized to PROXIMAL reference positioned just proximal to the carina!',
    commonExaminationTrap:
      'Sizing the main-vessel stent to the proximal vessel diameter (causing distal dissection and carina shift) or performing routine two-stent PCI on simple Medina 1,1,0 lesions.',
    guidelineIds: [
      { id: 'ebc-2024-bifurcation-18th', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-eacts-2018-myocardial-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angiography'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0435',
    batchId: 'phase-7a-batch-09',
    title: 'Bempedoic acid for statin-intolerant high-risk cardiovascular prevention — CLEAR Outcomes trial',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Non-statin LDL-C lowering in statin-intolerant patients',
    learningObjective: 'Apply the CLEAR Outcomes trial and 2025 ESC/EAS dyslipidaemia guidance for bempedoic acid (ATP-citrate lyase inhibitor activated only in liver, minimising myalgia) including its 13% MACE reduction and known adverse effects (hyperuricaemia/gout and cholelithiasis).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old woman with prior NSTEMI and documented complete statin intolerance across three different statins.',
    medicalHistory: 'CAD with PCI 2 years ago; taking ezetimibe 10 mg daily; LDL-C remains 2.9 mmol/L (112 mg/dL); history of mild hyperuricaemia without gout.',
    clinicalExamination: 'BP 124/76 mmHg, HR 68 bpm, BMI 29 kg/m².',
    clinicalVignette:
      'A 64-year-old woman with prior NSTEMI and documented intolerance to three statins (severe myalgia) has an LDL-C of 2.9 mmol/L (112 mg/dL) despite ezetimibe 10 mg daily. Bempedoic acid 180 mg daily is considered. Based on the CLEAR Outcomes trial and 2025 ESC/EAS Dyslipidaemia update, which statement about bempedoic acid is most accurate?',
    investigations: [
      { label: 'Lipid Panel on Ezetimibe', value: 'LDL-C 2.9 mmol/L (112 mg/dL); target <1.4 mmol/L (<55 mg/dL)', abnormal: true },
      { label: 'Serum Urate', value: '410 µmol/L (6.9 mg/dL); normal eGFR 74 mL/min/1.73 m²', abnormal: true },
    ],
    options: [
      'Bempedoic acid has high rates of skeletal muscle myopathy because it is activated predominantly in skeletal muscle myocytes',
      'Bempedoic acid inhibits hepatic ATP-citrate lyase (prodrug activated selectively in liver, avoiding skeletal muscle activation), reduced 4-component MACE by 13% in statin-intolerant patients in CLEAR Outcomes (HR 0.87), and requires monitoring for hyperuricaemia/gout and cholelithiasis',
      'Bempedoic acid failed to reduce myocardial infarction or coronary revascularisation in CLEAR Outcomes',
      'Bempedoic acid reduces LDL-C by 70% as monotherapy and replaces PCSK9 inhibitors in homozygous FH',
      'Bempedoic acid is strictly contraindicated with ezetimibe due to severe hepatotoxicity',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Bempedoic acid is an oral prodrug converted to its active CoA form by very-long-chain acyl-CoA synthetase-1 (ACSVL1), an enzyme expressed in the liver but absent in skeletal muscle — explaining its low myopathy rate. It inhibits ATP-citrate lyase upstream of HMG-CoA reductase, lowering LDL-C by ~21% alone (~38% combined with ezetimibe). In CLEAR Outcomes (NEJM 2023, n=13,970 statin-intolerant patients), bempedoic acid significantly reduced 4-point MACE (CV death, non-fatal MI, non-fatal stroke, or coronary revascularisation) by 13% (11.7% vs 13.3%, HR 0.87, p=0.004). Clinicians must monitor for higher rates of gout/hyperuricaemia (inhibition of renal OAT2) and cholelithiasis.',
    incorrectOptionExplanations: {
      '0': 'Skeletal muscle lacks the activating enzyme ACSVL1, which is why bempedoic acid causes minimal muscle symptoms.',
      '2': 'CLEAR Outcomes demonstrated significant reductions in 4-point MACE (HR 0.87), fatal/non-fatal MI (HR 0.77), and coronary revascularisation (HR 0.81).',
      '3': 'Bempedoic acid lowers LDL-C by ~17–25% (not 70%); PCSK9 inhibitors lower LDL-C by ~50–60% and remain indicated if LDL-C stays above target.',
      '4': 'Fixed-dose bempedoic acid + ezetimibe is safe, additive (~38% LDL-C reduction), and guideline-endorsed.',
    },
    pathophysiology:
      'Liver-selective ACSVL1 activation converts bempedoic acid to bempedoyl-CoA, inhibiting ATP-citrate lyase, upregulating hepatic LDL receptors, while renal OAT2 competition modestly elevates serum urate.',
    clinicalReasoning:
      'Statin-intolerant ASCVD patient -> bempedoic acid (CLEAR Outcomes HR 0.87, Class I/IIa in statin intolerance) + monitor urate/gout & gallstones; add PCSK9i if LDL-C remains >1.4 mmol/L.',
    clinicalManagementImplications:
      'Add bempedoic acid (and consider PCSK9 inhibitor if LDL-C fails to reach <1.4 mmol/L) while counselling on gout symptoms and checking urate.',
    examinationPearl:
      'CLEAR Outcomes (bempedoic acid): hepatic ATP-citrate lyase inhibitor (no muscle activation -> low myalgia), 13% MACE reduction (HR 0.87), watch for GOUT and CHOLELITHIASIS!',
    commonExaminationTrap:
      'Confusing bempedoic acid with statins regarding muscle activation or forgetting its gout/hyperuricaemia and cholelithiasis side-effect profile.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-2022-nonstatin-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-clear-outcomes'],
    relatedModuleLinks: ['trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0436',
    batchId: 'phase-7a-batch-09',
    title: 'Semaglutide cardiovascular risk reduction in overweight/obesity with established ASCVD without diabetes — SELECT trial',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Cardiometabolic prevention — GLP-1 receptor agonists without diabetes',
    learningObjective: 'Apply the SELECT trial showing that weekly subcutaneous semaglutide 2.4 mg reduces 3-point MACE by 20% (HR 0.80) in patients with established ASCVD and BMI >=27 kg/m² WITHOUT diabetes mellitus.',
    difficulty: 'Foundation',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '59-year-old man with prior anterior STEMI, BMI 31.4 kg/m², and no history of diabetes mellitus.',
    medicalHistory: 'STEMI 18 months ago; on aspirin, atorvastatin 80 mg, ezetimibe 10 mg, ramipril, bisoprolol; LDL-C 1.2 mmol/L, HbA1c 39 mmol/mol (5.7%).',
    clinicalExamination: 'BP 122/74 mmHg, HR 62 bpm, waist circumference 108 cm.',
    clinicalVignette:
      'A 59-year-old man with prior STEMI, BMI 31.4 kg/m², and HbA1c 5.7% (no diabetes) is already achieving LDL-C 1.2 mmol/L and BP 122/74 mmHg on guideline therapy. Based on the landmark SELECT trial and 2024 ESC Chronic Coronary Syndromes guidelines, which additional pharmacotherapy has randomised proof of reducing cardiovascular death, non-fatal MI, or non-fatal stroke in this non-diabetic patient?',
    investigations: [
      { label: 'Glycaemic & Lipid Profile', value: 'HbA1c 5.7% (non-diabetic); LDL-C 1.2 mmol/L; TG 1.5 mmol/L', abnormal: false },
      { label: 'Anthropometrics', value: 'BMI 31.4 kg/m² (Class I obesity)', abnormal: true },
    ],
    options: [
      'Oral phentermine monotherapy',
      'Subcutaneous semaglutide 2.4 mg once weekly (GLP-1 receptor agonist — 20% MACE reduction in SELECT, HR 0.80, even without diabetes!)',
      'Metformin 1000 mg twice daily',
      'Omega-3 acid ethyl esters (EPA + DHA) 1 g daily',
      'Orlistat 120 mg three times daily',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the landmark SELECT trial (NEJM 2023, n=17,604 patients with established CVD, BMI >=27 kg/m², and NO diabetes), once-weekly semaglutide 2.4 mg significantly reduced the primary 3-point MACE endpoint (CV death, non-fatal MI, or non-fatal stroke) by 20% (6.5% vs 8.0%, HR 0.80, p<0.001), with early separation of event curves suggesting anti-inflammatory and vascular mechanisms beyond weight loss alone. The 2024 ESC CCS guidelines recommend semaglutide (Class IIa, Level B) in overweight/obese CCS patients without diabetes to reduce CV events.',
    incorrectOptionExplanations: {
      '0': 'Sympathomimetic agents like phentermine raise heart rate and BP and are contraindicated in established coronary disease.',
      '2': 'Metformin lacks randomised MACE reduction proof in non-diabetic patients with established ASCVD.',
      '3': 'Mixed EPA+DHA 1 g supplements failed to reduce MACE in ASCEND, VITAL, and STRENGTH (only high-dose pure icosapent ethyl 4 g/day reduced MACE in hypertriglyceridaemia in REDUCE-IT).',
      '4': 'Orlistat produces modest weight loss without proven cardiovascular outcome reduction.',
    },
    pathophysiology:
      'GLP-1 receptor activation reduces visceral adiposity, hs-CRP vascular inflammation, blood pressure, and atherogenic remnant lipoproteins, lowering recurrent plaque rupture events.',
    clinicalReasoning:
      'Established ASCVD + BMI >=27 kg/m² + NO diabetes -> SELECT trial -> semaglutide 2.4 mg weekly cuts MACE by 20% (HR 0.80).',
    clinicalManagementImplications:
      'Titrate semaglutide gradually over 16 weeks to 2.4 mg weekly to minimise GI side effects alongside structured lifestyle intervention.',
    examinationPearl:
      'SELECT trial: Semaglutide 2.4 mg weekly in ASCVD + BMI >=27 WITHOUT diabetes -> 20% MACE reduction (HR 0.80, 2024 ESC CCS Class IIa).',
    commonExaminationTrap:
      'Assuming GLP-1 receptor agonists only reduce cardiovascular events in patients with type 2 diabetes mellitus.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-cvd-prevention', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-select'],
    relatedModuleLinks: ['trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0437',
    batchId: 'phase-7a-batch-09',
    title: 'Low-dose colchicine for residual inflammatory risk in chronic coronary syndrome — LoDoCo2 and COLCOT',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Anti-inflammatory secondary prevention in atherosclerosis',
    learningObjective: 'Apply LoDoCo2 and COLCOT evidence and the 2024 ESC CCS Class IIa recommendation for low-dose colchicine (0.5 mg once daily) in atherosclerotic coronary disease while checking renal function (avoid if eGFR <30 mL/min/1.73 m²) and strong CYP3A4/P-gp drug interactions.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '63-year-old man with recurrent multivessel CAD despite LDL-C 1.1 mmol/L and optimal BP control.',
    medicalHistory: 'Two prior NSTEMIs, non-smoker, eGFR 78 mL/min/1.73 m², hs-CRP 4.2 mg/L; on aspirin, rosuvastatin 40 mg, ezetimibe 10 mg, perindopril, bisoprolol.',
    clinicalExamination: 'BP 118/72 mmHg, HR 58 bpm, normal exam.',
    clinicalVignette:
      'A 63-year-old man with recurrent atherosclerotic coronary events despite LDL-C 1.1 mmol/L, HbA1c 5.4%, BP 118/72 mmHg, and eGFR 78 mL/min/1.73 m² has persistent residual inflammatory risk (hs-CRP 4.2 mg/L). Under the 2024 ESC Chronic Coronary Syndromes guidelines and the LoDoCo2/COLCOT trials, which therapy is recommended (Class IIa, Level A) to reduce recurrent MI, ischaemic stroke, and ischaemia-driven revascularisation?',
    investigations: [
      { label: 'Risk Factor Control', value: 'LDL-C 1.1 mmol/L; hs-CRP 4.2 mg/L; eGFR 78 mL/min/1.73 m²', abnormal: true },
    ],
    options: [
      'Low-dose oral methotrexate 15 mg weekly',
      'Oral prednisolone 10 mg daily long-term',
      'Low-dose oral colchicine 0.5 mg once daily (confirming preserved renal function and absence of strong CYP3A4/P-gp inhibitors such as clarithromycin or ciclosporin)',
      'Celecoxib 200 mg twice daily',
      'Azithromycin 500 mg weekly for 1 year',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In LoDoCo2 (NEJM 2020, chronic coronary disease, HR 0.69) and COLCOT (NEJM 2019, post-MI, HR 0.77), low-dose colchicine 0.5 mg once daily significantly reduced recurrent CV death, MI, ischaemic stroke, and ischaemia-driven coronary revascularisation by ~23–31% on top of high-intensity statins and antiplatelets. The 2024 ESC CCS guidelines elevated low-dose colchicine 0.5 mg daily to Class IIa, Level A for atherosclerotic CAD. It must be avoided in severe CKD (eGFR <30 mL/min/1.73 m²) or with strong CYP3A4/P-gp inhibitors (clarithromycin, ketoconazole, ciclosporin) due to myopathy/cytopenia toxicity.',
    incorrectOptionExplanations: {
      '0': 'Low-dose methotrexate failed to lower inflammatory biomarkers or cardiovascular events in the CIRT trial.',
      '1': 'Systemic corticosteroids increase hypertension, diabetes, and atherosclerotic cardiovascular risk.',
      '3': 'NSAIDs/COX-2 inhibitors increase atherothrombotic events and heart failure hospitalisations.',
      '4': 'Antibiotic trials against Chlamydia pneumoniae were uniformly neutral in secondary CAD prevention.',
    },
    pathophysiology:
      'Colchicine inhibits tubulin polymerisation and NLRP3 inflammasome assembly in neutrophils and macrophages within atherosclerotic plaques, suppressing IL-1beta and IL-6 mediated plaque destabilisation.',
    clinicalReasoning:
      'Recurrent CAD + optimal LDL-C + normal eGFR -> LoDoCo2/COLCOT (2024 ESC CCS Class IIa, Level A) -> low-dose colchicine 0.5 mg daily.',
    clinicalManagementImplications:
      'Screen baseline renal function, liver enzymes, and CYP3A4/P-gp interactions before initiating colchicine 0.5 mg daily.',
    examinationPearl:
      'LoDoCo2 (HR 0.69) & COLCOT (HR 0.77): Colchicine 0.5 mg daily is Class IIa, Level A in 2024 ESC CCS; AVOID if eGFR <30 or with clarithromycin/ciclosporin.',
    commonExaminationTrap:
      'Choosing methotrexate (neutral in CIRT) or forgetting to check eGFR and CYP3A4/P-gp interactions before starting colchicine.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-lodoco2', 'trial-colcot'],
    relatedModuleLinks: ['trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0438',
    batchId: 'phase-7a-batch-09',
    title: 'Lipoprotein(a) measurement, genetic risk, and management of elevated Lp(a) (>125 nmol/L)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Lipoprotein(a) screening and risk intensification',
    learningObjective: 'Apply ESC/EAS consensus recommending at least once-in-a-lifetime Lp(a) measurement in all adults, recognise >125 nmol/L (>50 mg/dL) as a causal risk enhancer for ASCVD and calcific aortic stenosis, and manage via aggressive global LDL-C and risk-factor intensification (noting statins do not lower Lp(a)).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '46-year-old asymptomatic man whose father died of MI at age 51 and older brother underwent aortic valve replacement at age 56.',
    medicalHistory: 'Non-smoker, normotensive (122/76 mmHg), LDL-C 3.2 mmol/L, HDL-C 1.4 mmol/L, fasting glucose normal.',
    clinicalExamination: 'Normal cardiovascular exam, no tendon xanthomas.',
    clinicalVignette:
      'A 46-year-old man with a striking family history of premature MI and premature calcific aortic stenosis has a standard lipid panel showing LDL-C 3.2 mmol/L and normal triglycerides, but his lipoprotein(a) measures 240 nmol/L (105 mg/dL; high risk >125 nmol/L). Which statement regarding Lp(a) biology and current clinical management is most accurate?',
    investigations: [
      { label: 'Lipoprotein(a)', value: '240 nmol/L (markedly elevated; high-risk threshold >125 nmol/L / >50 mg/dL)', abnormal: true },
      { label: 'Standard Lipids', value: 'LDL-C 3.2 mmol/L, HDL-C 1.4 mmol/L, TG 1.1 mmol/L', abnormal: false },
    ],
    options: [
      'Strict low-fat diet and marathon training reliably normalise Lp(a) levels by >60%',
      'High-intensity statins directly lower serum Lp(a) by 50% and should be titrated to an Lp(a) target <50 nmol/L',
      'Lp(a) is >80–90% genetically determined (requiring at least once-in-a-lifetime measurement per ESC/EAS), causally accelerates both ASCVD and calcific aortic valve stenosis, and is currently managed by aggressive overall risk-factor control and intensified LDL-C lowering (plus cascade family screening)',
      'Oral niacin 2 g daily is Class I first-line therapy to lower Lp(a) and reduce mortality',
      'Elevated Lp(a) only increases venous thromboembolism risk and has no causal link to aortic stenosis or coronary disease',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Lipoprotein(a) consists of an LDL-like particle covalently bound to apolipoprotein(a), carrying oxidised phospholipids that promote atherogenesis, vascular inflammation, and calcific aortic valve disease. Because plasma Lp(a) is ~80–90% genetically determined by the LPA gene and minimally altered by diet or exercise, ESC/EAS guidelines recommend measuring Lp(a) at least once in every adult\'s lifetime. Levels >125 nmol/L (>50 mg/dL) substantially reclassify cardiovascular risk upward (and >430 nmol/L confers risk comparable to heterozygous FH). Although statins do not lower Lp(a) (and may slightly raise it by ~10%), intensifying LDL-C lowering with high-intensity statin/ezetimibe (and PCSK9 inhibitors when indicated) substantially mitigates overall absolute ASCVD risk, alongside cascade family screening.',
    incorrectOptionExplanations: {
      '0': 'Diet and exercise improve overall metabolic health but have minimal effect (<5–10%) on genetically determined Lp(a) concentrations.',
      '1': 'Statins lower LDL-C powerfully but do NOT lower Lp(a) (in fact they may cause a modest ~10% rise); therapy targets overall absolute CV risk and LDL-C reduction.',
      '3': 'Niacin lowers Lp(a) modestly by ~20% but failed to reduce CV events and increased adverse effects in AIM-HIGH and HPS2-THRIVE.',
      '4': 'Mendelian randomisation proves Lp(a) is strongly causal for both ASCVD (MI, stroke, PAD) and calcific aortic valve stenosis.',
    },
    pathophysiology:
      'Oxidised phospholipids carried on apo(a) penetrate the arterial intima and aortic valve cusps, triggering osteogenic valve calcification and prothrombotic/pro-inflammatory plaque progression.',
    clinicalReasoning:
      'Premature family CAD + calcific AS + Lp(a) 240 nmol/L -> genetically determined causal risk enhancer -> measure once in lifetime -> intensify LDL-C & global CV risk reduction + cascade screen relatives.',
    clinicalManagementImplications:
      'Initiate high-intensity statin therapy to markedly lower LDL-C, optimise lifestyle/BP, consider CAC scoring if risk uncertainty persists, and offer family Lp(a) screening.',
    examinationPearl:
      'Lp(a): >80–90% genetic -> measure ONCE in every adult\'s lifetime (ESC/EAS). High risk >125 nmol/L (>50 mg/dL). Causes BOTH ASCVD and calcific aortic stenosis. Statins do NOT lower Lp(a), but aggressive LDL-C lowering cuts total risk!',
    commonExaminationTrap:
      'Prescribing niacin to lower Lp(a) or believing statins directly reduce Lp(a) concentrations.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-eas-2019-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),
];
