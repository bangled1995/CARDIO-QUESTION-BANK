/**
 * Phase 7A General Cardiology Question Bank — Batch 8C (GC-0376 to GC-0388)
 * Categories: Echocardiography principles (2), Advanced cardiac imaging (2),
 * Interventional cardiology (3), Preventive cardiology and dyslipidaemia (2),
 * Hypertension (2), Pulmonary hypertension (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_08C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0376',
    batchId: 'phase-7a-batch-08',
    title: 'Continuity equation aortic valve area calculation and dimensionless velocity index (DVI) to eliminate LVOT diameter squaring error',
    category: 'Echocardiography principles',
    subcategory: 'Doppler quantification — aortic stenosis continuity equation and DVI',
    learningObjective: 'Calculate aortic valve area using the continuity equation (AVA = [0.785 x LVOTd^2 x VTI_LVOT] / VTI_AV) and apply the dimensionless velocity index (DVI = VTI_LVOT / VTI_AV <0.25) to confirm severe aortic stenosis independently of LVOT diameter measurement error.',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '76-year-old woman undergoing transthoracic echocardiography for evaluation of a harsh systolic ejection murmur and exertional dyspnoea.',
    medicalHistory: 'Hypertension, calcific aortic valve disease, normal LVEF 62%.',
    clinicalExamination: 'BP 132/76 mmHg, HR 68 bpm, grade 4/6 late-peaking systolic murmur at right upper sternal border.',
    clinicalVignette:
      'During transthoracic echocardiography of a 76-year-old woman with calcific aortic stenosis, zoomed parasternal long-axis mid-systolic LVOT diameter measures 2.0 cm, pulsed-wave Doppler LVOT VTI measures 20 cm, and continuous-wave Doppler aortic valve VTI measures 100 cm (peak aortic velocity 4.4 m/s). What are her calculated continuity-equation aortic valve area (AVA) and dimensionless velocity index (DVI), and which single continuity-equation measurement introduces the largest potential mathematical error?',
    investigations: [
      { label: 'Parasternal Long-Axis LVOT', value: 'LVOT diameter = 2.0 cm (CSA_LVOT = 0.785 x 2.0^2 = 3.14 cm^2)', abnormal: false },
      { label: 'Doppler VTI Measurements', value: 'PW LVOT VTI = 20 cm; CW Aortic Valve VTI = 100 cm', abnormal: true },
    ],
    options: [
      'AVA = 0.63 cm^2 ([0.785 x 2.0^2 x 20] / 100 = 62.8 / 100 = 0.63 cm^2; severe <=1.0 cm^2) and DVI = 0.20 (20 / 100 = 0.20; severe <0.25); LVOT DIAMETER is the greatest source of error because it is SQUARED (d^2) in the cross-sectional area calculation — making DVI (VTI_LVOT / VTI_AV) an indispensable diameter-independent cross-check!',
      'AVA = 1.26 cm^2 (moderate AS) and DVI = 0.40; CW aortic VTI is the greatest source of error because it is squared',
      'AVA = 0.31 cm^2 and DVI = 0.50; heart rate is the greatest source of error in the continuity equation',
      'AVA = 1.57 cm^2 (mild AS) and DVI = 0.20; continuity equation is invalid whenever LVEF is >60%',
      'AVA = 0.85 cm^2 and DVI = 0.35; mitral E/A ratio is required to calculate continuity-equation AVA',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The CONTINUITY EQUATION is grounded in conservation of stroke volume (Stroke Volume_LVOT = Stroke Volume_AV -> CSA_LVOT x VTI_LVOT = AVA x VTI_AV). Let\'s calculate step-by-step: (1) Cross-sectional area of circular LVOT = pi x r^2 = 0.785 x d^2 = 0.785 x (2.0 cm)^2 = 3.14 cm^2; (2) Stroke volume = 3.14 cm^2 x 20 cm = 62.8 mL; (3) AVA = 62.8 / 100 = 0.63 cm^2 (unequivocally severe AS <=1.0 cm^2!). (4) Because LVOT diameter (d) is SQUARED (d^2), even a tiny 2 mm (10%) error in measuring LVOT diameter produces a massive ~21% error in calculated AVA — making LVOT diameter the #1 source of echocardiographic AVA error (especially with heavy septal/annular calcium or elliptical LVOTs!). (5) The DIMENSIONLESS VELOCITY INDEX (DVI = VTI_LVOT / VTI_AV, or V_LVOT / V_AV = 20 / 100 = 0.20) completely cancels out LVOT diameter! Under the ASE/EACVI 2017 Aortic Stenosis Guidelines, DVI <0.25 strongly confirms SEVERE aortic stenosis independently of LVOT measurement!',
    incorrectOptionExplanations: {
      '1': 'Arithmetic error: (3.14 x 20) / 100 = 0.63 cm^2 (not 1.26 cm^2) and 20 / 100 = 0.20 (not 0.40); LVOT diameter — NOT CW VTI — is the squared term!',
      '2': 'Arithmetic error (AVA = 0.63 cm^2, DVI = 0.20), and heart rate does not appear in the continuity equation.',
      '3': 'Arithmetic error (0.785 x 4 x 20 / 100 = 0.63 cm^2), and the continuity equation works accurately regardless of LVEF (including normal LVEF 62%!).',
      '4': 'Both AVA (0.63 cm^2) and DVI (0.20) are miscalculated, and mitral E/A ratio is unrelated to aortic valve area.',
    },
    pathophysiology:
      'Because blood is incompressible, the systolic volume passing through the subvalvular LVOT must equal the volume passing through the narrowed aortic orifice; velocity accelerates inversely with orifice area (VTI_AV >> VTI_LVOT -> DVI <0.25).',
    clinicalReasoning:
      'Continuity Equation: AVA = (0.785 x d^2 x VTI_LVOT) / VTI_AV = (3.14 x 20) / 100 = 0.63 cm^2. DVI = VTI_LVOT / VTI_AV = 20 / 100 = 0.20 (<0.25 = severe AS, immune to LVOT diameter squaring error!).',
    clinicalManagementImplications:
      'Always cross-check continuity-equation AVA against DVI (<0.25) and peak/mean gradient (and verify LVOT alignment/non-aliasing by checking PW sample volume placement 0.5–1.0 cm below the annulus).',
    examinationPearl:
      'Continuity equation: AVA = (0.785 x LVOTd^2 x VTI_LVOT) / VTI_AV! Because LVOT diameter is SQUARED, it is the #1 error source -> ALWAYS cross-check with Dimensionless Velocity Index (DVI = VTI_LVOT / VTI_AV; <0.25 = severe AS)!',
    commonExaminationTrap:
      'Forgetting to square LVOT diameter (or forgetting pi/4 = 0.785), or failing to use DVI <0.25 when LVOT imaging is suboptimal.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'calculators', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0377',
    batchId: 'phase-7a-batch-08',
    title: 'Echocardiographic grading of LV diastolic dysfunction — differentiating pseudonormal (Grade II) filling from normal filling (ASE 2025)',
    category: 'Echocardiography principles',
    subcategory: 'Diastolic function echocardiography — Grade I, II (pseudonormal), and III',
    learningObjective: 'Differentiate Grade II ("pseudonormal") diastolic dysfunction with elevated LA filling pressure from normal diastolic filling using tissue Doppler e\' (<7 cm/s septal / <10 cm/s lateral), elevated average E/e\' (>14), enlarged LAVI (>34 mL/m^2), elevated TR velocity (>2.8 m/s), and reversal of E/A ratio during Valsalva manoeuvre (ASE 2025 Diastolic Function Guidelines).',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '68-year-old woman with long-standing hypertension and exertional dyspnoea undergoing transthoracic echocardiography.',
    medicalHistory: 'Hypertension, concentric LV hypertrophy (septal thickness 13 mm), preserved LVEF 60%, sinus rhythm.',
    clinicalExamination: 'BP 142/82 mmHg, HR 70 bpm, mild bibasilar rales, S4 gallop.',
    clinicalVignette:
      'A 68-year-old woman with concentric LV hypertrophy and exertional dyspnoea (LVEF 60%, sinus rhythm) has a resting mitral inflow E/A ratio of 1.3 (E = 104 cm/s, A = 80 cm/s), which superficially resembles a normal E/A pattern. However, tissue Doppler reveals septal e\' = 5.0 cm/s and lateral e\' = 7.0 cm/s (average E/e\' = 17.3), left atrial volume index (LAVI) is 44 mL/m^2, peak TR velocity is 3.2 m/s, and during a Valsalva manoeuvre the E/A ratio drops sharply from 1.3 to 0.7 (delta E/A >=0.5). Under the ASE 2025 Diastolic Function Guidelines, what is her diastolic dysfunction grade and left atrial pressure status?',
    investigations: [
      { label: 'Mitral Inflow & Valsalva', value: 'Resting E = 104 cm/s, A = 80 cm/s (E/A = 1.3); drops to E/A = 0.7 during Valsalva (unmasking impaired relaxation!)', abnormal: true },
      { label: 'Tissue Doppler, LA & TR', value: 'Septal e\' 5 cm/s, lateral e\' 7 cm/s -> Average E/e\' = 17.3 (>14); LAVI = 44 mL/m^2 (>34); TR Vmax = 3.2 m/s (>2.8)', abnormal: true },
    ],
    options: [
      'Normal LV diastolic function with normal left atrial filling pressure because the resting E/A ratio is 1.3 (between 0.8 and 2.0)',
      'GRADE II ("PSEUDONORMAL") DIASTOLIC DYSFUNCTION WITH ELEVATED LEFT ATRIAL FILLING PRESSURE — confirmed by reduced annular tissue Doppler velocities (septal e\' <7, lateral e\' <10 -> average E/e\' = 17.3 >14), dilated LA (LAVI 44 >34 mL/m^2), elevated TR velocity (3.2 >2.8 m/s), and unmasking of impaired relaxation (E/A dropping >=0.5 from 1.3 -> 0.7) during preload reduction with Valsalva!',
      'Grade I diastolic dysfunction (impaired relaxation) with normal left atrial filling pressure',
      'Grade III (restrictive) diastolic dysfunction, which is defined by E/A ratio >=2.0 with short deceleration time',
      'Constrictive pericarditis (annulus reversus), because septal e\' is lower than lateral e\'',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Grade II ("PSEUDONORMAL") diastolic dysfunction is a classic echocardiography trap: as impaired myocardial relaxation worsens, LEFT ATRIAL PRESSURE RISES to force blood across the mitral valve in early diastole, pushing the E wave back up so E/A superficially mimics normal (0.8–2.0)! Four key objective clues instantly unmask Grade II pseudonormal filling with ELEVATED LA PRESSURE (ASE Diastolic Function Guidelines): (1) TISSUE DOPPLER e\' IS REDUCED (septal e\' <7 cm/s, lateral e\' <10 cm/s — reflecting true impaired relaxation independent of high LA pressure!), driving AVERAGE E/e\' >14 (here 104 / 6 = 17.3!); (2) LEFT ATRIAL ENLARGEMENT (LAVI >34 mL/m^2 — the "HbA1c of chronic LA pressure"!, here 44 mL/m^2); (3) ELEVATED TR VELOCITY >2.8 m/s (passive post-capillary pulmonary hypertension, here 3.2 m/s); (4) VALSALVA MANOEUVRE (preload reduction temporarily lowers LA pressure, unmasking the underlying impaired relaxation -> E/A drops by >=0.5, here 1.3 -> 0.7!), plus pulmonary vein S < D reversal or LA reservoir strain <18%! Contrast all three grades cleanly: Grade I = E/A <=0.8 + E <=50 cm/s (normal LAP); Grade II (Pseudonormal) = E/A 0.8–2.0 + >=2 elevated LAP markers (E/e\' >14, LAVI >34, TR >2.8 m/s); Grade III (Restrictive) = E/A >=2.0 (severely elevated LAP)!',
    incorrectOptionExplanations: {
      '0': 'Normal filling requires normal e\' (septal >=7, lateral >=10), low E/e\' (<14), normal LAVI (<=34 mL/m^2), and TR <=2.8 m/s; calling E/A 1.3 "normal" misses pseudonormalisation!',
      '2': 'Grade I impaired relaxation with normal LAP shows E/A <=0.8 (with E <=50 cm/s) and normal E/e\'/LAVI/TR velocity.',
      '3': 'Grade III restrictive filling is defined by E/A >=2.0 (with steep short deceleration time <150 ms); here resting E/A is 1.3 (Grade II pseudonormal).',
      '4': 'In normal hearts and myocardial stiffness, lateral e\' > septal e\' (7 > 5 cm/s here); CONSTRICTIVE PERICARDITIS shows ANNULUS REVERSUS where SEPTAL e\' > LATERAL e\' (and septal e\' is preserved/exaggerated >=8–9 cm/s)!',
    },
    pathophysiology:
      'Progressive LV stiffness elevates left atrial driving pressure, restoring a tall early mitral E wave despite impaired active myocardial relaxation (low tissue Doppler e\'), yielding high E/e\', chronic LA remodelling, and elevated pulmonary venous pressure.',
    clinicalReasoning:
      'Resting E/A 0.8–2.0 -> Check 3 LAP criteria (Average E/e\' >14, LAVI >34 mL/m^2, TR Vmax >2.8 m/s) -> >=2 positive (all 3 here! + Valsalva drops E/A >=0.5) = Grade II Pseudonormal Diastolic Dysfunction with ELEVATED LA PRESSURE (supports HFpEF)!',
    clinicalManagementImplications:
      'Diagnose HFpEF (elevated filling pressure + symptoms + preserved LVEF), initiate SGLT2 inhibitor + loop diuretics for decongestion + strict BP control, and treat comorbidities.',
    examinationPearl:
      'Diastolic dysfunction grading: Grade I = E/A <=0.8 & E <=50 (normal LAP); Grade II (Pseudonormal) = E/A 0.8–2.0 + >=2 of [Avg E/e\' >14, LAVI >34, TR >2.8 m/s] (+ Valsalva flips E/A >=0.5 -> Elevated LAP!); Grade III (Restrictive) = E/A >=2.0 (High LAP)!',
    commonExaminationTrap:
      'Calling a resting E/A ratio of 1.3 "normal" without checking tissue Doppler e\', E/e\', LAVI, and TR velocity.',
    guidelineIds: [
      { id: 'ase-2025-diastolic-function', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0378',
    batchId: 'phase-7a-batch-08',
    title: 'Cardiac MRI T2* mapping for myocardial iron-overload quantification in transfusion-dependent thalassaemia major',
    category: 'Advanced cardiac imaging',
    subcategory: 'Cardiac MRI parametric mapping — T2* myocardial iron overload',
    learningObjective: 'Interpret cardiac MRI myocardial T2* values (>20 ms normal, 10–20 ms mild-to-moderate iron loading, <10 ms severe myocardial iron overload carrying high 1-year risk of heart failure and fatal arrhythmias) to guide urgent intensification of iron chelation therapy (Kirk et al. 2009 / SCMR Mapping Consensus).',
    difficulty: 'Advanced',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '24-year-old man with transfusion-dependent beta-thalassaemia major presenting for annual cardiac surveillance despite feeling completely asymptomatic.',
    medicalHistory: 'Monthly packed red blood cell transfusions since infancy; poor adherence to oral deferasirox over the past 18 months; resting LVEF on TTE is still preserved at 58%.',
    clinicalExamination: 'BP 112/68 mmHg, HR 78 bpm, bronze skin hue, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 24-year-old asymptomatic man with transfusion-dependent beta-thalassaemia major (normal resting TTE LVEF 58%) undergoes surveillance cardiac MRI with mid-ventricular septal T2* (T2-star) relaxometry. His myocardial T2* measures 7.2 ms (normal >20 ms), while cardiac CMR LVEF is borderline at 54%. Based on the landmark Kirk et al. (Circulation 2009) study and SCMR/EACVI Mapping Consensus, what does a myocardial T2* of 7.2 ms signify and what action is required immediately?',
    investigations: [
      { label: 'Myocardial T2* (1.5T CMR)', value: '7.2 ms (<10 ms — severe myocardial iron overload!)', abnormal: true },
      { label: 'LV Systolic Function', value: 'TTE LVEF 58%, CMR LVEF 54% (still asymptomatic)', abnormal: false },
    ],
    options: [
      'Reassure and repeat echocardiography in 12 months because his LVEF is still >50% and he is asymptomatic',
      'T2* <10 ms indicates myocardial oedema from acute viral myocarditis requiring high-dose prednisolone',
      'Myocardial T2* <10 ms (7.2 ms) proves SEVERE MYOCARDIAL IRON OVERLOAD carrying a dramatically elevated 1-year risk (~47%!) of acute heart failure and lethal arrhythmias EVEN BEFORE LVEF DROPS — requiring IMMEDIATE INTENSIVE IRON CHELATION THERAPY (e.g. combined continuous IV/SC deferoxamine + oral deferiprone) and close cardiac monitoring!',
      'Serum ferritin alone accurately rules out cardiac iron deposition whenever ferritin is <2,500 ng/mL, making cardiac T2* unreliable',
      'Perform urgent endomyocardial biopsy to confirm iron loading before modifying iron chelation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Cardiac siderosis (iron-overload cardiomyopathy) was historically the #1 cause of death in beta-thalassaemia major — until CARDIAC MRI T2* MAPPING revolutionised survival (>70% reduction in cardiac mortality!) by detecting myocardial iron LONG BEFORE LVEF falls! Paramagnetic haemosiderin/ferritin iron stores create local magnetic field inhomogeneities that dramatically shorten T2* relaxation time (at 1.5 Tesla): (1) T2* >20 ms = Normal (virtually zero cardiac iron); (2) T2* 10–20 ms = Mild-to-moderate myocardial iron loading; (3) T2* <10 ms = SEVERE MYOCARDIAL IRON OVERLOAD! In the landmark prospective study by Kirk et al. (Circulation 2009, n=652 thalassaemia major patients), 98% of patients who developed heart failure within 1 year had a baseline T2* <10 ms — with a relative risk of 160 (47% 1-year HF incidence when T2* <6 ms!) and ~19% 1-year arrhythmia risk! Crucially, neither serum ferritin nor liver iron concentration reliably predicts cardiac iron (iron clears from the heart much more slowly than from the liver!), AND once LVEF drops overtly, deterioration can be rapidly fatal. Therefore, T2* <10 ms (even with preserved LVEF!) is an immediate mandate for INTENSIFIED COMBINATION IRON CHELATION (e.g. deferoxamine + oral deferiprone, which penetrates cardiomyocytes exceptionally well) and repeat T2* CMR in 6–12 months!',
    incorrectOptionExplanations: {
      '0': 'Waiting for LVEF to fall or symptoms to appear misses the preventive window — 98% of iron-overload heart failure occurs in patients with T2* <10 ms, and overt iron-overload HF has high early mortality!',
      '1': 'Acute myocardial oedema INCREASES (lengthens) T2/T2* values (>55–60 ms on T2 mapping), whereas paramagnetic iron SHORTENS T2* dramatically (<10–20 ms)!',
      '3': 'Serum ferritin and liver iron correlate POORLY with cardiac iron loading — patients can have normal liver iron yet lethal cardiac T2* <10 ms!',
      '4': 'Cardiac MRI T2* is the non-invasive gold standard (and biopsy is patchy and completely unnecessary for cardiac iron quantification).',
    },
    pathophysiology:
      'Excess non-transferrin-bound iron enters cardiomyocytes via L-type calcium channels, generating Fenton-reaction free radicals that impair mitochondrial respiration and excitation-contraction coupling; paramagnetic iron accelerates T2* proton dephasing (<10 ms).',
    clinicalReasoning:
      'CMR 1.5T T2* iron cut-offs: >20 ms = normal; 10–20 ms = mild-moderate cardiac iron; <10 ms = SEVERE cardiac iron overload (high 1-yr HF/arrhythmia risk even if LVEF >50% — Kirk 2009) -> Intensify iron chelation IMMEDIATELY (deferoxamine + deferiprone)!',
    clinicalManagementImplications:
      'Perform baseline and annual CMR T2* surveillance in transfusion-dependent thalassaemia/MDS/sickle-cell patients and hereditary haemochromatosis, intensifying chelation immediately whenever T2* falls <10 ms.',
    examinationPearl:
      'CMR Myocardial T2* (1.5T) iron thresholds (Kirk 2009): >20 ms = Normal; 10–20 ms = Mild-moderate iron; <10 ms = SEVERE iron overload (98% of HF cases! Intensify iron chelation IMMEDIATELY even when LVEF is normal!) — Serum ferritin & liver iron do NOT predict cardiac iron!',
    commonExaminationTrap:
      'Waiting for LVEF to drop below 50% before escalating chelation, or thinking iron INCREASES T2* rather than dramatically SHORTENING it.',
    guidelineIds: [
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-kirk-2009-t2star'],
    relatedModuleLinks: ['cmr', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0379',
    batchId: 'phase-7a-batch-08',
    title: 'Cardiac MRI native T1 and extracellular volume (ECV) mapping — differentiating Anderson-Fabry disease from cardiac amyloidosis',
    category: 'Advanced cardiac imaging',
    subcategory: 'Cardiac MRI parametric mapping — native T1 and ECV tissue characterisation',
    learningObjective: 'Differentiate unexplained LV hypertrophy phenotypes using CMR native T1 and ECV mapping: markedly LOW native T1 (with normal ECV and classic basal inferolateral mid-wall LGE) in Anderson-Fabry disease versus markedly HIGH native T1 AND markedly HIGH ECV (>=40%) in cardiac amyloidosis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '46-year-old man evaluated for unexplained concentric left ventricular hypertrophy (max wall thickness 17 mm) discovered on ECG and echocardiography.',
    medicalHistory: 'Mild proteinuria, childhood burning acroparaesthesias in hands and feet, angiokeratomas on flanks, normal blood pressure; ECG shows short PR interval (112 ms) and tall voltage LVH.',
    clinicalExamination: 'BP 122/74 mmHg, HR 62 bpm, small dark-red periumbilical angiokeratomas, normal heart sounds.',
    clinicalVignette:
      'A 46-year-old normotensive man with concentric LV hypertrophy (17 mm), mild proteinuria, and short PR interval undergoes 1.5-Tesla cardiac MRI with native T1 mapping, ECV quantification, and LGE (local normal 1.5T native T1 reference = 970–1030 ms; normal ECV = 25 ± 3%). His global septal native T1 is strikingly LOW at 855 ms, global ECV is normal at 26%, and LGE reveals a focal mid-wall scar specifically in the BASAL INFEROLATERAL wall. What is the unifying diagnosis and how does its CMR T1/ECV signature contrast with cardiac amyloidosis?',
    investigations: [
      { label: '1.5T CMR Native T1 & ECV', value: 'Markedly LOW septal native T1 = 855 ms (normal 970–1030 ms); normal global ECV = 26%', abnormal: true },
      { label: 'LGE Distribution', value: 'Focal mid-wall LGE in the basal inferolateral wall (classic Fabry pseudonormalised T1 zone)', abnormal: true },
    ],
    options: [
      'Wild-type transthyretin cardiac amyloidosis, which characteristically lowers native T1 below 880 ms and leaves ECV normal at 26%',
      'Sarcomeric hypertrophic cardiomyopathy, which is the sole cause of globally lowered myocardial native T1',
      'Acute viral myocarditis, which produces diffusely lowered native T1 and normal ECV',
      'ANDERSON-FABRY DISEASE (X-linked alpha-galactosidase A deficiency — intracellular cardiomyocyte glycosphingolipid [Gb3] fat accumulation uniquely LOWERS native T1 with NORMAL ECV [~25–28%] and classic BASAL INFEROLATERAL mid-wall LGE!), contrasting sharply with CARDIAC AMYLOIDOSIS, which produces VERY HIGH native T1 AND massively EXPANDED ECV (>=40%) due to extracellular amyloid fibril infiltration — confirm with leukocyte alpha-galactosidase A activity + GLA genetic testing and treat with enzyme replacement therapy (agalsidase) or migalastat!',
      'Cardiac haemochromatosis, because Fabry disease always elevates native T1 above 1,150 ms',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'CMR PARAMETRIC MAPPING (Native T1 + Extracellular Volume [ECV]) acts as a "virtual myocardial biopsy" for unexplained LV hypertrophy (SCMR/EACVI Mapping Consensus & 2023 ESC Cardiomyopathies Guidelines)! Memorise the exact T1/ECV diagnostic matrix: (1) LOW NATIVE T1 + NORMAL ECV: Only TWO major myocardial conditions lower native T1 — (a) ANDERSON-FABRY DISEASE (X-linked GLA mutation -> intracellular sphingolipid/fat accumulation shortens T1 markedly! Look for concentric LVH + short PR + proteinuria + acroparaesthesias + angiokeratomas + classic BASAL INFEROLATERAL mid-wall LGE [where local fibrosis "pseudonormalises" T1!]), and (b) IRON OVERLOAD (distinguished immediately by low T2* <20 ms!). (2) VERY HIGH NATIVE T1 + MASSIVELY ELEVATED ECV (>=40%): CARDIAC AMYLOIDOSIS (extracellular interstitial amyloid fibrils expand ECV dramatically to 40–60%+, accompanied by diffuse subendocardial/transmural LGE and abnormal gadolinium blood-pool nulling kinetics!). (3) MILDLY ELEVATED NATIVE T1 + MILDLY ELEVATED ECV (28–35%) + patchy RV insertion-point LGE: Hypertrophic cardiomyopathy / hypertensive heart disease. (4) HIGH NATIVE T1 + HIGH T2: Acute myocarditis/oedema/acute MI! Confirm male Fabry with low alpha-galactosidase A enzyme activity + GLA gene sequencing (in females, enzyme activity can be normal due to X-inactivation -> GLA genetics is mandatory!), and start disease-modifying therapy (agalsidase alfa/beta ERT or oral chaperone migalastat for amenable variants)!',
    incorrectOptionExplanations: {
      '0': 'Cardiac amyloidosis causes the EXACT OPPOSITE pattern: markedly ELEVATED native T1 AND massively elevated ECV (>=40–60%)!',
      '1': 'Sarcomeric HCM causes normal-to-mildly ELEVATED native T1 (interstitial fibrosis), NEVER globally lowered native T1!',
      '2': 'Acute myocarditis causes myocardial oedema, which ELEVATES both native T1 and T2 values!',
      '4': 'While cardiac iron overload also lowers native T1 (alongside low T2* <20 ms), this patient has classic Anderson-Fabry systemic stigmata (short PR, proteinuria, acroparaesthesias, angiokeratomas, basal inferolateral LGE) — and Fabry LOWERS (not elevates) native T1!',
    },
    pathophysiology:
      'Lipids/sphingolipids possess very short intrinsic T1 relaxation times; intracellular globotriaosylceramide (Gb3) storage inside cardiomyocytes globally lowers myocardial native T1 without expanding the extracellular space (normal ECV), whereas progressive basal inferolateral replacement fibrosis creates classic focal LGE.',
    clinicalReasoning:
      'Unexplained LVH CMR T1/ECV fingerprint: LOW Native T1 + normal ECV + basal inferolateral LGE (+ short PR/proteinuria/angiokeratomas) = ANDERSON-FABRY DISEASE! HIGH Native T1 + VERY HIGH ECV (>=40%) = CARDIAC AMYLOIDOSIS! LOW Native T1 + LOW T2* (<20 ms) = IRON OVERLOAD!',
    clinicalManagementImplications:
      'Order alpha-galactosidase A enzyme assay (men) and GLA genetic testing (mandatory in both sexes, especially women), screen family members across the X-linked pedigree, and initiate ERT or migalastat early before irreversible cardiac/renal fibrosis.',
    examinationPearl:
      'CMR Native T1 / ECV LVH cheat sheet: LOW Native T1 + normal ECV + basal inferolateral LGE = ANDERSON-FABRY DISEASE (intracellular fat Gb3!). LOW Native T1 + LOW T2* (<20 ms) = IRON OVERLOAD. VERY HIGH Native T1 + ECV >=40% = CARDIAC AMYLOIDOSIS!',
    commonExaminationTrap:
      'Thinking Fabry disease raises native T1 (it LOWERS native T1 because Gb3 is a lipid!) or failing to use GLA genetics in female carriers.',
    guidelineIds: [
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0380',
    batchId: 'phase-7a-batch-08',
    title: 'Coronary bifurcation PCI strategy — default provisional single-stent technique versus upfront DK-Crush in complex true left main bifurcations',
    category: 'Interventional cardiology',
    subcategory: 'Complex PCI — coronary bifurcation strategy (EBC 18th Consensus)',
    learningObjective: 'Apply the European Bifurcation Club (EBC) consensus: default to stepwise provisional single-stent implantation (with POT) for most non-left-main and simple bifurcations, while favouring planned upfront two-stent DK-Crush specifically in complex true distal left main bifurcations (Medina 1,1,1 with severe side-branch lesion >=10 mm length and large side-branch diameter >=2.75 mm — DEFINITION II / DKCRUSH-V).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '74-year-old man with prohibitive surgical risk (severe pulmonary fibrosis, EuroSCORE II 12%) presenting with symptomatic severe distal left main bifurcation disease.',
    medicalHistory: 'Heart Team recommends PCI over CABG due to prohibitive surgical risk; preserved LVEF 55%, eGFR 68.',
    clinicalExamination: 'BP 128/74 mmHg, HR 66 bpm, stable exertional CCS Class III angina.',
    clinicalVignette:
      'A 74-year-old Heart-Team-approved PCI candidate has a true distal left main bifurcation stenosis (Medina 1,1,1) with a large 3.5 mm dominant left circumflex (LCx) side branch harbouring a heavily calcified 85% ostial stenosis extending 16 mm into the proximal LCx (angle 75°), plus an 80% proximal LAD stenosis. Based on the EBC 18th Consensus (2024), DKCRUSH-V, and DEFINITION II trials, how should bifurcation stent strategy be selected here versus in a simple non-left-main bifurcation with a short (<5 mm) minor side-branch stenosis?',
    investigations: [
      { label: 'Distal Left Main Bifurcation', value: 'True Medina 1,1,1; dominant LCx (3.5 mm) with calcified 85% stenosis extending 16 mm (>10 mm DEFINITION complex criteria)', abnormal: true },
      { label: 'Intracoronary Imaging Plan', value: 'IVUS guidance mandatory (Class I in 2024 ESC CCS for left main PCI)', abnormal: false },
    ],
    options: [
      'Always perform an upfront two-stent culotte or crush strategy in EVERY coronary bifurcation regardless of side-branch length or calibre',
      'Never use two stents in a left main bifurcation even when a dominant 3.5 mm LCx has a 16 mm calcified 85% stenosis',
      'Perform bare-metal balloon angioplasty of the distal left main without stenting to avoid jailing the circumflex ostium',
      'Deploy a single stent across the LAD without proximal optimisation technique (POT) and avoid IVUS guidance',
      'While STEPWISE PROVISIONAL SINGLE-STENTING (with mandatory Proximal Optimisation Technique [POT]) remains the DEFAULT FIRST-LINE strategy for most coronary bifurcations (and simple distal LM bifurcations with short <10 mm SB disease — EBC MAIN!), THIS complex true distal left main bifurcation meets DEFINITION II / DKCRUSH-V criteria (large dominant SB >=2.75 mm with >=70% stenosis extending >=10 mm length -> 16 mm here!), where an UPFRONT TWO-STENT DK-CRUSH STRATEGY (guided by IVUS/OCT with mandatory final kissing balloon inflation and POT!) significantly reduces target lesion failure and stent thrombosis!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Coronary bifurcation PCI strategy is elegantly summarised by the 18th European Bifurcation Club (EBC 2024) Consensus and 2024 ESC CCS Guidelines: (1) DEFAULT STRATEGY FOR MOST BIFURCATIONS (including most non-LM bifurcations and simpler LM bifurcations with short <10 mm / non-calcified side-branch lesions — supported by EBC MAIN & NORDIC trials): STEPWISE PROVISIONAL SINGLE-STENTING (main-vessel stent sized 1:1 to the DISTAL main vessel diameter -> mandatory PROXIMAL OPTIMISATION TECHNIQUE [POT] with a short non-compliant balloon sized 1:1 to the PROXIMAL main vessel right at the carina -> side-branch bailout stenting ONLY if impaired TIMI flow, dissection, or severe residual ostial compromise!). (2) COMPLEX TRUE BIFURCATIONS (DEFINITION II & DKCRUSH-V trials!): When a true bifurcation (Medina 1,1,1 or 0,1,1) involves a LARGE essential side branch (>=2.5–2.75 mm — especially a dominant LCx in distal left main!) WITH a SEVERE (>=70%) LONG (>=10 mm) side-branch lesion (and/or heavy calcification/high risk of SB occlusion), an UPFRONT PLANNED TWO-STENT STRATEGY — specifically DOUBLE-KISSING CRUSH (DK-CRUSH) — proved superior to provisional stenting on 1- and 3-year target lesion failure and stent thrombosis! Regardless of technique, INTRACORONARY IMAGING (IVUS/OCT) is CLASS I (Level A) in 2024 ESC CCS for left main and complex bifurcation PCI!',
    incorrectOptionExplanations: {
      '0': 'Routine two-stent strategies across ALL bifurcations increase procedural complexity, contrast/radiation, periprocedural MI, and stent thrombosis without benefit over provisional single-stenting in simple lesions.',
      '1': 'In a complex true Medina 1,1,1 LM bifurcation with a 16 mm calcified 85% stenosis in a dominant 3.5 mm LCx (DEFINITION criteria), DKCRUSH-V and DEFINITION II proved upfront DK-Crush significantly beats provisional stenting!',
      '2': 'Plain balloon angioplasty of the distal left main carries prohibitive acute recoil/dissection and restenosis mortality.',
      '3': 'Omitting POT leaves the proximal main-vessel stent severely malapposed (since proximal LM diameter >> distal LAD diameter!), and IVUS/OCT is Class I mandatory for left main PCI!',
    },
    pathophysiology:
      'By Murray\'s law, the proximal main vessel (LM) is substantially wider than the distal branches (LAD/LCx); sizing the stent to the distal vessel and performing POT prevents carinal shift and proximal stent malapposition, while DK-Crush guarantees side-branch ostial scaffolding in long complex true bifurcations.',
    clinicalReasoning:
      'Bifurcation PCI algorithm (EBC 2024): Simple / SB lesion <10 mm -> Stepwise PROVISIONAL single-stent + POT (EBC MAIN); Complex true LM/bifurcation (Medina 1,1,1 + large SB >=2.75 mm + severe SB length >=10 mm) -> Upfront DK-CRUSH + final kissing + POT + Class I IVUS/OCT (DKCRUSH-V / DEFINITION II)!',
    clinicalManagementImplications:
      'Always wire both branches, perform pre-PCI IVUS to measure true reference diameters/calcification (prepare calcium with IVL/atherectomy if concentric!), execute POT meticulously, and verify final minimal stent areas on IVUS/OCT.',
    examinationPearl:
      'Bifurcation PCI (EBC 2024): Default = Stepwise PROVISIONAL single-stent + POT (sized to distal MV, then POT to proximal MV!). Exception (DEFINITION II / DKCRUSH-V) = Complex true LM bifurcation (Medina 1,1,1 + dominant SB + severe SB lesion >=10 mm) -> Upfront DK-CRUSH + Class I IVUS/OCT!',
    commonExaminationTrap:
      'Choosing routine upfront two-stent PCI for every bifurcation, OR failing to recognise DEFINITION/DKCRUSH-V complex true LM criteria (>=10 mm severe dominant LCx disease).',
    guidelineIds: [
      { id: 'ebc-2024-bifurcation-18th', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0381',
    batchId: 'phase-7a-batch-08',
    title: 'Class I intracoronary imaging (IVUS / OCT) guidance in complex PCI — IVUS-XPL, ULTIMATE, RENOVATE-COMPLEX-PCI, and OCTOBER',
    category: 'Interventional cardiology',
    subcategory: 'Intracoronary imaging — IVUS and OCT optimisation criteria in complex PCI',
    learningObjective: 'Apply the 2024 ESC CCS Class I (Level A) recommendation for IVUS or OCT guidance during complex PCI (left main, true bifurcations, long lesions), referencing IVUS-XPL, ULTIMATE, RENOVATE-COMPLEX-PCI, and OCTOBER, and distinguish key technical strengths of IVUS (no contrast flush, deep penetration for ostial LM/CKD) versus OCT (10x higher spatial resolution for calcium thickness, dissection, and malapposition).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '68-year-old man with Stage 4 CKD (eGFR 22 mL/min/1.73 m^2) undergoing complex PCI of an ostial left main and long heavily calcified proximal LAD lesion.',
    medicalHistory: 'Prohibitive surgical risk for CABG (porcelain aorta and severe COPD); LVEF 48%; severe CKD requiring ultra-low contrast strategy.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, stable angina.',
    clinicalVignette:
      'A 68-year-old man with Stage 4 CKD (eGFR 22 mL/min/1.73 m^2) and prohibitive surgical risk undergoes PCI of an OSTIAL LEFT MAIN and long calcified proximal LAD stenosis. Under the 2024 ESC CCS Guidelines (integrating IVUS-XPL, ULTIMATE, RENOVATE-COMPLEX-PCI, and OCTOBER), what is the recommendation class for intracoronary imaging in complex left main/long-lesion PCI — and why is IVUS specifically preferred over OCT in THIS patient?',
    investigations: [
      { label: 'Coronary Anatomy', value: 'Ostial left main + long 44 mm heavily calcified proximal LAD stenosis', abnormal: true },
      { label: 'Renal Function', value: 'Stage 4 CKD (eGFR 22 mL/min/1.73 m^2 — strict contrast minimisation mandatory)', abnormal: true },
    ],
    options: [
      'Intracoronary imaging (IVUS or OCT) is upgraded to CLASS I (Level A) in the 2024 ESC CCS Guidelines for anatomically complex PCI (specifically LEFT MAIN, true bifurcations, and long lesions — proven in IVUS-XPL, ULTIMATE, RENOVATE-COMPLEX-PCI, OCTOBER, and network meta-analyses to reduce target vessel failure, stent thrombosis, MI, and cardiac death!), AND IVUS IS SPECIFICALLY PREFERRED OVER OCT HERE because IVUS requires ZERO iodinated contrast flush (protecting his eGFR 22 CKD!), penetrates deeply to measure the full external elastic lamina in large left main vessels, and accurately images the AORTO-OSTIAL LEFT MAIN (where blood clearance for OCT is poor!)',
      'Intracoronary imaging remains Class IIb optional and has never been shown to reduce target vessel failure or stent thrombosis compared with angiography alone',
      'OCT is strictly superior to IVUS specifically for ostial left main lesions in Stage 4 CKD because OCT requires zero blood clearance or contrast flushing',
      'Intracoronary imaging should only be used after stent thrombosis has already occurred, never during index complex PCI',
      'IVUS and OCT replace the need for dual antiplatelet therapy after left main stenting',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'One of the biggest evidence upgrades in the 2024 ESC Chronic Coronary Syndromes Guidelines is elevating INTRACORONARY IMAGING (IVUS or OCT) to CLASS I, Level A for guiding PCI in anatomically COMPLEX lesions — specifically LEFT MAIN stem, TRUE BIFURCATIONS, and LONG lesions! This upgrade rests on a powerful series of randomised trials: IVUS-XPL (long lesions -> ~50% lower MACE at 1 & 5 yr), ULTIMATE (all-comers -> 47% lower TVF at 1 & 3 yr), RENOVATE-COMPLEX-PCI (NEJM 2023 -> 36% lower TVF/cardiac death/MI!), OCTOBER (NEJM 2023 -> OCT-guided complex bifurcation PCI beat angiography!), and a 2024 Lancet network meta-analysis (n=15,964) proving significant reductions in ALL-CAUSE/CARDIAC DEATH, MI, STENT THROMBOSIS, and TLR! Choosing IVUS vs OCT is a favourite interventional board question: (1) IVUS strengths = ZERO contrast needed (ideal in CKD!), deeper tissue penetration (4–8 mm, ideal for large-calibre Left Main and EEL sizing), and accurate AORTO-OSTIAL LM/RCA imaging (since OCT needs complete blood clearance with contrast/dextran flush, which is very difficult at the aorto-ostium!); (2) OCT strengths = ~10x higher axial resolution (10–20 micrometres vs 100–150 micrometres!), superior visualisation of calcium THICKNESS (crucial for calcium modification!), stent strut malapposition, edge dissections, thin-cap fibroatheroma, and SCAD/thrombus!',
    incorrectOptionExplanations: {
      '1': 'Multiple landmark NEJM/Lancet RCTs (RENOVATE-COMPLEX-PCI, OCTOBER, IVUS-XPL, ULTIMATE) definitively proved intracoronary imaging reduces TVF, stent thrombosis, MI, and cardiac death -> upgraded to CLASS I (Level A) in 2024 ESC CCS!',
      '2': 'OCT requires high-pressure contrast (or dextran/saline) flushing to clear RBCs, which increases contrast load in CKD and fails to clear blood cleanly at an aorto-ostial left main lesion — making IVUS clearly preferred here!',
      '3': 'Prospective guidance during index PCI prevents under-expansion (the #1 driver of stent thrombosis/restenosis) BEFORE complications happen!',
      '4': 'Optimal stent expansion reduces stent thrombosis risk but NEVER eliminates mandatory DAPT after complex left main DES implantation.',
    },
    pathophysiology:
      '2D angiography is merely a luminogram that frequently underestimates true vessel size, concentric calcium, stent under-expansion, and edge dissection; IVUS/OCT optimises minimal stent area (MSA >=5.5 mm^2 non-LM; >=7–8 mm^2 LM) and full apposition.',
    clinicalReasoning:
      'Complex PCI (Left Main / true bifurcation / long lesion) -> CLASS I (Level A) Intracoronary Imaging (2024 ESC CCS: IVUS-XPL, ULTIMATE, RENOVATE-COMPLEX-PCI, OCTOBER)! Choose IVUS for CKD & aorto-ostial LM (zero contrast, deep penetration); choose OCT for ultra-high resolution (calcium thickness, subtle dissection, SCAD, thrombus)!',
    clinicalManagementImplications:
      'Use IVUS pre-PCI to size the vessel/plan calcium modification and post-PCI to confirm optimal MSA (proximal LM >=8 mm^2, distal LM >=7 mm^2, ostial LAD >=6 mm^2), full expansion (>80–90%), and zero major edge dissection.',
    examinationPearl:
      '2024 ESC CCS Class I (Level A): Use IVUS or OCT in complex PCI (Left Main, true bifurcations, long lesions — RENOVATE-COMPLEX-PCI / OCTOBER / IVUS-XPL / ULTIMATE)! IVUS wins in CKD & AORTO-OSTIAL LM (zero contrast, deep penetration); OCT wins for 10x resolution (calcium thickness, edge dissection, malapposition)!',
    commonExaminationTrap:
      'Choosing OCT over IVUS in an aorto-ostial left main lesion with Stage 4 CKD (eGFR 22), or quoting outdated Class IIa/IIb recommendations.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2019-intracoronary-imaging-p2', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-ivus-xpl', 'trial-ultimate', 'trial-october', 'trial-renovate-complex-pci'],
    relatedModuleLinks: ['angiography', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0382',
    batchId: 'phase-7a-batch-08',
    title: 'Emergency management of Ellis Type III coronary artery perforation with tamponade during PCI',
    category: 'Interventional cardiology',
    subcategory: 'Cath-lab emergencies — Ellis Type III coronary perforation',
    learningObjective: 'Execute the life-saving emergency algorithm for Ellis Type III large-vessel coronary perforation during PCI: IMMEDIATE prolonged low-pressure balloon tamponade across the perforation site, call for urgent echocardiography and pericardiocentesis if tamponade develops, deploy a covered stent (using ping-pong dual-guide technique if needed), and NEVER reverse heparin prematurely while guidewires/equipment remain in the coronary tree.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '75-year-old woman undergoing high-pressure post-dilatation of a heavily calcified mid-LAD drug-eluting stent.',
    medicalHistory: 'Heavily calcified proximal-mid LAD stenosis; received 7,000 IU IV unfractionated heparin (ACT 295 s) plus aspirin and ticagrelor.',
    clinicalExamination: 'Seconds after 20-atmosphere non-compliant balloon inflation, she complains of sudden severe chest pain and her arterial BP plunges from 134/78 to 74/46 mmHg with HR 122 bpm.',
    clinicalVignette:
      'Immediately after high-pressure (20 atm) post-dilatation of a heavily calcified mid-LAD stent, angiography shows a large, brisk jet of free contrast extravasation streaming directly into the pericardial space (Ellis Type III coronary perforation!). Within 45 seconds, aortic pressure drops to 74/46 mmHg and fluoroscopy shows a rapidly widening immobile cardiac silhouette. What is the SINGLE MOST CRITICAL FIRST ACTION (within seconds) before preparing definitive sealing and pericardiocentesis?',
    investigations: [
      { label: 'Emergency Angiography', value: 'Ellis Type III mid-LAD perforation (>1 mm jet of brisk contrast extravasation into pericardial space)', abnormal: true },
      { label: 'Haemodynamics', value: 'BP plunged 134/78 -> 74/46 mmHg, HR 122 bpm, fluoroscopic cardiac border immobility (acute tamponade)', abnormal: true },
    ],
    options: [
      'Immediately pull out the coronary guidewire and guide catheter, administer 100 mg IV protamine sulphate immediately, and transfer to the ward',
      'IMMEDIATELY RE-ADVANCE AND INFLATE A BALLOON (1:1 vessel size at low pressure 6–8 atm) ACROSS OR JUST PROXIMAL TO THE PERFORATION SITE FOR PROLONGED BALLOON TAMPONADE (instantly stopping active pericardial haemorrhage!), keep wire position intact, perform urgent PERICARDIOCENTESIS (with autologous blood re-infusion if haemodynamic collapse/tamponade), prepare a COVERED STENT (PTFE/polyurethane — ideally via "ping-pong" second guide catheter so haemostasis is never lost during delivery!), and withhold protamine reversal until after equipment is removed/sealing secured (to avoid catastrophic acute stent/coronary thrombosis!)',
      'Inject 500 mcg intracoronary adenosine and perform a 15 mL power-injected cine angiogram to measure the exact tear length',
      'Administer intravenous tenecteplase to dissolve intrapericardial clot before attempting pericardiocentesis',
      'Deploy a distal coil embolisation in the proximal LAD, intentionally sacrificing the entire anterior left ventricular wall',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'ELLIS TYPE III CORONARY PERFORATION (frank jet of contrast extravasation >=1 mm directly into the pericardial space or cardiac chamber!) is the most lethal acute mechanical emergency in the catheterisation laboratory (mortality ~20–40% if delayed!). Every second counts: (1) STEP 1 (WITHIN SECONDS!): IMMEDIATELY INFLATE A BALLOON (the balloon already on the wire or a 1:1 balloon at low pressure 6–8 atm) AT OR JUST PROXIMAL TO THE PERFORATION SITE to halt torrential arterial bleeding into the pericardium! NEVER lose guidewire access! (2) STEP 2: Simultaneous team resuscitation — IV fluids/vasopressors, urgent bedside echo + EMERGENCY PERICARDIOCENTESIS (pigtail catheter + autologous blood return if needed) to relieve acute cardiac tamponade! (3) STEP 3 (DEFINITIVE SEALING): For LARGE-VESSEL proximal/mid-vessel perforation (like mid-LAD here), deploy a COVERED STENT (PTFE or polyurethane membrane) — ideally using the DUAL-GUIDE ("PING-PONG") TECHNIQUE (a second guide catheter engages the ostium to advance the covered stent right up to the inflated tamponade balloon, which is deflated/pulled back for only 2–3 seconds while the covered stent slides across and seals the hole!). (By contrast, DISTAL WIRE-TIP perforations in tiny terminal branches are sealed with fat/microcoil/thrombin embolisation via microcatheter!) (4) ANTICOAGULATION NUANCE: Avoid reflexive immediate protamine WHILE wires/balloons/fresh stents remain in the artery (causes catastrophic diffuse coronary thrombosis!), reserving cautious protamine ONLY after balloon/wire removal or persistent refractory bleeding despite sealing (or in distal wire perforation once covered/coiled)!',
    incorrectOptionExplanations: {
      '0': 'Pulling the wire out loses coronary access completely while leaving a wide-open arterial jet pouring into the pericardium (fatal tamponade within 2 minutes!), AND giving 100 mg protamine acutely thromboses the fresh LAD stent!',
      '2': 'High-pressure contrast injection into an active Ellis Type III perforation widens the tear and blasts fluid into the pericardium!',
      '3': 'Thrombolysis during active intrapericardial arterial haemorrhage is catastrophically lethal!',
      '4': 'Coils/fat embolisation are used ONLY for tiny DISTAL guidewire-tip perforations, NEVER to sacrifice the entire proximal/mid LAD where a covered stent preserves vessel patency!',
    },
    pathophysiology:
      'Oversized or high-pressure balloon expansion in rigid calcified plaque fractures the arterial adventitia, creating a high-pressure systemic arterial jet directly into the non-compliant pericardial sac causing rapid lethal tamponade unless mechanically occluded within seconds.',
    clinicalReasoning:
      'Ellis Type III large-vessel perforation emergency sequence: (1) IMMEDIATE BALLOON TAMPONADE (keep wire in!) -> (2) Echo + EMERGENCY PERICARDIOCENTESIS -> (3) COVERED STENT (ping-pong dual-guide technique!) -> (4) Protamine ONLY cautiously after sealing/equipment removal (never prematurely!). (Distal wire perforation -> microcoil/fat embolisation!)',
    clinicalManagementImplications:
      'Stock covered stents, pericardiocentesis kits, and microcoils inside every cath lab, verify echo clearance of pericardial re-accumulation for 24–48 h post-sealing, and maintain prolonged DAPT after covered stent implantation (high restenosis/thrombosis risk).',
    examinationPearl:
      'Ellis Type III Coronary Perforation survival reflex: (1) IMMEDIATE PROLONGED BALLOON TAMPONADE (NEVER lose wire!); (2) Emergency pericardiocentesis if tamponade; (3) Large vessel -> COVERED STENT (ping-pong dual guide); Distal wire tip -> microcoil/fat embolisation; (4) Avoid premature protamine while gear is inside the artery!',
    commonExaminationTrap:
      'Pulling the guidewire out or giving immediate protamine before establishing balloon tamponade and sealing.',
    guidelineIds: [
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['angiography', 'cases'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0383',
    batchId: 'phase-7a-batch-08',
    title: 'Statin-associated muscle symptoms (SAMS) — CK stratification, SAMSON nocebo evidence, structured rechallenge, and bempedoic acid (CLEAR Outcomes)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Lipid-lowering pharmacology — statin intolerance and non-statin alternatives',
    learningObjective: 'Manage statin-associated muscle symptoms systematically: differentiate benign mild myalgia with normal CK (largely nocebo per SAMSON) from severe myopathy/rhabdomyolysis (CK >10x ULN), execute a structured washout and multi-statin rechallenge (alternative statin / lower or intermittent dosing), and add ezetimibe, bempedoic acid (CLEAR Outcomes — zero skeletal muscle activation!), or PCSK9i to achieve target LDL-C.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man with established coronary artery disease (prior NSTEMI stenting 1 year ago) complaining of mild symmetric thigh aching 3 weeks after starting atorvastatin 80 mg.',
    medicalHistory: 'Prior NSTEMI (target LDL-C <1.4 mmol/L [<55 mg/dL] and >=50% reduction); no dark urine, no proximal muscle weakness, normal TSH and vitamin D.',
    clinicalExamination: 'BP 126/74 mmHg, HR 66 bpm, full 5/5 proximal hip flexor strength, no muscle tenderness.',
    clinicalVignette:
      'A 64-year-old man with prior NSTEMI (LDL-C 3.1 mmol/L before therapy) reports mild bilateral thigh aching 3 weeks after starting atorvastatin 80 mg daily. Strength is normal (5/5), urine is clear, TSH is normal, and serum creatine kinase (CK) is 160 U/L (normal <200 U/L; <4x ULN). He insists he wants to stop cholesterol treatment permanently because he read statins cause muscle damage. Based on the 2025 ESC/EAS Dyslipidaemia Update, SAMSON trial, and CLEAR Outcomes trial, what is the most appropriate evidence-based strategy?',
    investigations: [
      { label: 'Muscle & Safety Labs', value: 'CK 160 U/L (normal, <4x ULN); normal TSH; normal renal function; clear urine (zero rhabdomyolysis)', abnormal: false },
      { label: 'Baseline LDL-C & Target', value: 'Untreated LDL-C 3.1 mmol/L; very-high-risk ASCVD target <1.4 mmol/L (<55 mg/dL)', abnormal: true },
    ],
    options: [
      'Permanently label him completely statin-intolerant and discontinue all lipid-lowering pharmacotherapy indefinitely',
      'Prescribe coenzyme Q10 monotherapy 200 mg daily to lower LDL-C below 1.4 mmol/L without statins or non-statins',
      'Reassure him that normal CK excludes myopathy/rhabdomyolysis (noting ~90% of mild myalgia burden on blinded N-of-1 testing in SAMSON is nocebo!), perform a brief 2–4 week washout followed by a STRUCTURED RECHALLENGE with a lower-dose or ALTERNATIVE STATIN (e.g. rosuvastatin 5–10 mg daily or even twice-weekly, or pitavastatin/fluvastatin), combine early with EZETIMIBE 10 mg, and if true complete statin intolerance persists across >=2–3 statins, add BEMPEDOIC ACID (activated exclusively in liver — ZERO skeletal muscle activation; 13% MACE reduction in CLEAR Outcomes!) and/or a PCSK9 inhibitor to achieve LDL-C <1.4 mmol/L!',
      'Switch immediately to simvastatin 80 mg daily plus gemfibrozil 600 mg twice daily',
      'Order an urgent quadriceps muscle biopsy and anti-HMGCR antibody panel before stopping atorvastatin 80 mg',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'True complete statin intolerance affects <5–10% of patients, yet premature statin discontinuation after mild normal-CK myalgia causes thousands of preventable myocardial infarctions and strokes! Evidence-based stepwise SAMS management (2025 ESC/EAS Dyslipidaemia Update & 2022 ACC Nonstatin ECDP): (1) EXCLUDE RED FLAGS: Measure CK, TSH (hypothyroidism mimics/triggers SAMS!), renal/liver function, and check CYP3A4 interactions (clarithromycin, cyclosporine, gemfibrozil!). If CK >10x ULN (or severe weakness/dark urine -> rhabdomyolysis) -> STOP STATIN IMMEDIATELY and hydrate! If CK is normal (<4x ULN) with mild symptoms, explain the reassuring SAMSON N-of-1 trial (NEJM 2020: ~90% of symptom burden induced by statin tablets was equally induced by identical PLACEBO tablets — nocebo effect!). (2) STRUCTURED RECHALLENGE (succeeds in >70–80% of SAMS patients!): Brief 2–4 week washout until symptoms clear -> try a LOWER DOSE or DIFFERENT STATIN (e.g. hydrophilic rosuvastatin/pravastatin, or low-myalgia pitavastatin/fluvastatin, or even intermittent 2–3x/week long-half-life rosuvastatin!). (3) COMBINATION NON-STATINS TO REACH TARGET LDL-C (<1.4 mmol/L): Add EZETIMIBE early (Class I), and if truly statin-intolerant (failing >=2–3 statins including lowest daily/intermittent dose), prescribe BEMPEDOIC ACID (ATP-citrate lyase prodrug activated ONLY by hepatic ACSVL1 — completely absent in skeletal muscle, so ZERO statin-like myalgia! Proven in CLEAR Outcomes [NEJM 2023] to cut 4-point MACE by 13% [HR 0.87] and MI by 23% — note mild gout/hyperuricaemia risk!) and/or a PCSK9 INHIBITOR (evolocumab/alirocumab/inclisiran)!',
    incorrectOptionExplanations: {
      '0': 'Abandoning lipid lowering after a single high-dose statin trial with normal CK leaves a very-high-risk post-NSTEMI patient exposed to recurrent MI and death.',
      '1': 'Coenzyme Q10 neither reliably prevents statin myalgia in RCTs nor lowers LDL-C.',
      '3': 'Simvastatin 80 mg + gemfibrozil is the MOST MYOTOXIC combination in cardiology (Class III contraindicated — high risk of fatal rhabdomyolysis!).',
      '4': 'Immune-mediated necrotising myopathy (anti-HMGCR antibodies) is exceedingly rare (~1 in 100,000) and presents with severe progressive proximal weakness and CK massively elevated (>10–50x ULN) persisting months after statin cessation — NOT mild aches with normal CK 160 U/L!',
    },
    pathophysiology:
      'Most mild normal-CK SAMS reflect nocebo anticipation or transient dose-dependent myocyte stress; bempedoic acid is a prodrug requiring hepatic very-long-chain acyl-CoA synthetase-1 (ACSVL1) for activation, sparing skeletal muscle completely.',
    clinicalReasoning:
      'Normal-CK SAMS (<4x ULN) -> Exclude hypothyroidism/interactions -> Educate (SAMSON nocebo!) -> 2–4 wk washout + rechallenge with lower/alternative/intermittent statin -> Add Ezetimibe + Bempedoic Acid (CLEAR Outcomes — liver-only activation, watch uric acid/gout!) and/or PCSK9i to hit LDL-C <1.4 mmol/L!',
    clinicalManagementImplications:
      'Engage patients empathetically without dismissing their symptoms, document true intolerance only after >=2 statins (including a lowest-dose alternative), and remember bempedoic acid raises uric acid slightly (caution in gout) and interacts with simvastatin >20 mg / pravastatin >40 mg.',
    examinationPearl:
      'SAMS management: Check CK & TSH! Normal CK -> SAMSON (~90% nocebo!) -> washout & rechallenge lower/alternative/intermittent statin + Ezetimibe! True statin intolerance -> BEMPEDOIC ACID (CLEAR Outcomes: HR 0.87 MACE; liver-only activation = zero myalgia, watch gout!) + PCSK9i! NEVER combine simvastatin + gemfibrozil!',
    commonExaminationTrap:
      'Permanently stopping all lipid therapy after mild normal-CK myalgia on atorvastatin 80 mg, or pairing a statin with gemfibrozil.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-2022-nonstatin-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-clear-outcomes', 'trial-improve-it'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0384',
    batchId: 'phase-7a-batch-08',
    title: 'Lipoprotein(a) [Lp(a)] once-in-a-lifetime measurement — causal risk for ASCVD and calcific aortic stenosis and management of extreme elevation',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Residual lipid risk — Lipoprotein(a) screening and risk reclassification',
    learningObjective: 'Implement once-in-a-lifetime Lipoprotein(a) screening (2025 ESC/EAS Dyslipidaemia Update), recognise its >90% genetic determination and causal link to premature ASCVD AND calcific aortic valve stenosis, recognise extreme Lp(a) >180 mg/dL (>430 nmol/L) as HeFH-equivalent lifetime CV risk, and manage currently via aggressive global risk/LDL-C lowering (noting statins do NOT lower Lp(a), whereas PCSK9i lowers Lp(a) ~20–25%).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '44-year-old fit, non-smoking woman attending preventive cardiology clinic because her father suffered an acute MI at age 47 and severe calcific aortic stenosis at age 58.',
    medicalHistory: 'Normotensive, non-diabetic, BMI 22 kg/m^2, normal LDL-C 2.9 mmol/L (112 mg/dL), HDL-C 1.8 mmol/L, triglycerides 0.9 mmol/L.',
    clinicalExamination: 'BP 114/70 mmHg, HR 62 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 44-year-old apparently healthy woman with a strong family history of premature MI and premature calcific aortic stenosis (father MI at 47, severe AS at 58) has a routine lipid panel showing LDL-C 2.9 mmol/L (112 mg/dL) and a low calculated 10-year SCORE2 risk of 1.8%. Per the 2025 ESC/EAS Dyslipidaemia Update, a once-in-a-lifetime Lipoprotein(a) [Lp(a)] assay is ordered and returns severely elevated at 215 mg/dL (510 nmol/L; normal <30 mg/dL / <75 nmol/L). Which statement accurately summarises the clinical significance and current evidence-based management of her extreme Lp(a)?',
    investigations: [
      { label: 'Lipoprotein(a)', value: '215 mg/dL (510 nmol/L — >180 mg/dL / >430 nmol/L extreme elevation!)', abnormal: true },
      { label: 'Standard Lipid Panel', value: 'LDL-C 2.9 mmol/L (112 mg/dL), HDL-C 1.8 mmol/L, TG 0.9 mmol/L', abnormal: false },
    ],
    options: [
      'Lp(a) is purely a lifestyle-driven biomarker that normalises completely with a strict low-fat diet and regular aerobic exercise',
      'High-intensity statin therapy directly reduces plasma Lp(a) levels by 50–60% and completely eliminates Lp(a)-mediated risk',
      'Lp(a) levels >180 mg/dL (>430 nmol/L) are benign in premenopausal women and require no cardiovascular risk reclassification',
      'Lp(a) is >90% GENETICALLY DETERMINED (requiring measurement AT LEAST ONCE IN EVERY ADULT\'S LIFETIME per 2025 ESC/EAS!), is CAUSALLY linked to BOTH premature ASCVD AND CALCIFIC AORTIC VALVE STENOSIS (via oxidised phospholipids!), and an extreme value >180 mg/dL (>430 nmol/L) confers a lifetime ASCVD risk EQUIVALENT TO HETEROZYGOUS FAMILIAL HYPERCHOLESTEROLAEMIA (HeFH) — reclassifying her into a much higher risk tier requiring early aggressive global risk-factor and LDL-C lowering (noting statins do NOT lower Lp(a) — they may slightly nudge it up 10–15% — yet STILL markedly reduce total absolute CV risk, while PCSK9 inhibitors lower Lp(a) ~20–25% and cascade family testing is advised!)',
      'Initiate oral niacin 2 g daily as Class I therapy because niacin proved mortality benefit in elevated Lp(a)',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'LIPOPROTEIN(a) [Lp(a)] — an LDL-like apoB particle covalently linked to apolipoprotein(a) carrying pro-inflammatory OXIDISED PHOSPHOLIPIDS — is one of the hottest modern preventive cardiology exam topics! Five core facts from the 2025 ESC/EAS Dyslipidaemia Update: (1) >90% GENETICALLY DETERMINED (LPA gene) and minimally influenced by diet/exercise -> THEREFORE MEASURE AT LEAST ONCE IN EVERY ADULT\'S LIFETIME (Class IIa/I in ESC/EAS — no need to repeat serially unless post-menopause or CKD/nephrotic syndrome develops!); (2) CAUSAL RISK FACTOR (proven by Mendelian randomisation) for BOTH premature ASCVD (MI, stroke, PAD) AND CALCIFIC AORTIC VALVE STENOSIS (oxidised phospholipids trigger valvular interstitial cell osteogenic calcification!); (3) THRESHOLDS: <30 mg/dL (<75 nmol/L) = low/rule-out; >50 mg/dL (>125 nmol/L) = elevated risk modifier (~20% of population); EXTREME >180 mg/dL (>430 nmol/L) = LIFETIME ASCVD RISK EQUIVALENT TO HETEROZYGOUS FAMILIAL HYPERCHOLESTEROLAEMIA (HeFH)! (4) CURRENT MANAGEMENT (while awaiting Phase 3 outcomes of RNA-silencing drugs pelacarsen/olpasiran/lepodisiran!): Intensively lower OVERALL modifiable CV risk and aggressively lower LDL-C/apoB! Crucially, STATINS DO NOT LOWER Lp(a) (and can slightly increase measured Lp(a) ~10–15%), yet MUST NOT be withheld because lowering LDL-C still powerfully cuts absolute CV events! PCSK9 inhibitors lower Lp(a) modestly (~20–25%, contributing to incremental benefit in FOURIER/ODYSSEY OUTCOMES high-Lp(a) subgroups); lipoprotein apheresis is reserved for progressive ASCVD despite maximal therapy; NIACIN IS NOT RECOMMENDED (failed in AIM-HIGH & HPS2-THRIVE with excess harm!). (5) Recommend cascade Lp(a) testing of first-degree relatives!',
    incorrectOptionExplanations: {
      '0': 'Lp(a) is >90% genetically determined by LPA copy-number variants and is essentially unresponsive to diet or exercise!',
      '1': 'CRITICAL EXAM FACT: Statins do NOT lower Lp(a) (they can mildly increase Lp(a) by ~10–15%!), although statins still dramatically reduce overall ASCVD risk by lowering LDL-C!',
      '2': 'Lp(a) >180 mg/dL (>430 nmol/L) confers an HeFH-equivalent lifetime risk of MI and calcific AS in BOTH men and women and markedly upgrades risk classification!',
      '4': 'Although niacin lowers Lp(a) ~20–25%, AIM-HIGH and HPS2-THRIVE proved ZERO cardiovascular benefit and significant harm (diabetes, infections, bleeding, myopathy) -> niacin is NOT recommended!',
    },
    pathophysiology:
      'Apolipoprotein(a) shares structural homology with plasminogen (pro-thrombotic/antifibrinolytic) and binds pro-inflammatory oxidised phospholipids that infiltrate arterial intima and aortic valve cusps, driving accelerated atherothrombosis and valvular calcification.',
    clinicalReasoning:
      'Lp(a) clinical pillars (2025 ESC/EAS): >90% genetic -> measure ONCE in every adult\'s lifetime -> causal for ASCVD + CALCIFIC AORTIC STENOSIS -> >50 mg/dL (>125 nmol/L) high risk; >180 mg/dL (>430 nmol/L) = HeFH-equivalent risk -> Statins do NOT lower Lp(a) (but still give aggressively to lower LDL-C!), PCSK9i lowers ~20–25%, avoid niacin, test family!',
    clinicalManagementImplications:
      'Perform coronary artery calcium scoring (if borderline) to refine preventive statin/aspirin decisions, target stringent LDL-C and BP control, perform cascade Lp(a) screening in first-degree relatives, and avoid falsely reassuring normal standard LDL-C panels.',
    examinationPearl:
      'Lipoprotein(a) [2025 ESC/EAS]: Measure ONCE in every adult\'s lifetime (>90% genetic)! Causal for ASCVD + CALCIFIC AORTIC STENOSIS! >180 mg/dL (>430 nmol/L) = HeFH-equivalent lifetime risk! Statins do NOT lower Lp(a) (still give for LDL-C!); PCSK9i lowers Lp(a) ~20–25%; NEVER use niacin!',
    commonExaminationTrap:
      'Believing statins lower Lp(a) by 50%, or prescribing niacin despite AIM-HIGH/HPS2-THRIVE harm.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-cvd-prevention', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    trialIds: ['trial-fourier', 'trial-odyssey-outcomes'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0385',
    batchId: 'phase-7a-batch-08',
    title: 'True resistant hypertension confirmation and Class I fourth-line spironolactone therapy (PATHWAY-2)',
    category: 'Hypertension',
    subcategory: 'Resistant hypertension — pseudo-resistance exclusion and PATHWAY-2 fourth-line therapy',
    learningObjective: 'Confirm true resistant hypertension (office BP >=140/90 mmHg despite maximally tolerated triple therapy including a RAS blocker, CCB, and thiazide/thiazide-like diuretic, AFTER excluding white-coat effect via ABPM/HBPM, poor adherence, and secondary causes) and prescribe spironolactone as Class I/IIa preferred fourth-line agent (PATHWAY-2 trial) when eGFR >=30 and K+ <=4.5 mmol/L.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '61-year-old man with uncontrolled hypertension (24-hour ABPM daytime mean 154/94 mmHg) despite verified 100% adherence to maximal triple therapy.',
    medicalHistory: 'Taking perindopril 8 mg + amlodipine 10 mg + indapamide 2.5 mg (verified by pharmacy refill and witnessed dosing); sleep apnoea, primary aldosteronism, renal artery stenosis, and phaeochromocytoma excluded.',
    clinicalExamination: 'Office BP 158/96 mmHg, HR 72 bpm, BMI 29 kg/m^2, normal heart and lungs.',
    clinicalVignette:
      'A 61-year-old man has confirmed TRUE resistant hypertension (daytime ABPM 154/94 mmHg, verified adherence to full-dose perindopril 8 mg, amlodipine 10 mg, and indapamide 2.5 mg; secondary causes excluded). His serum potassium is 4.1 mmol/L and eGFR is 68 mL/min/1.73 m^2. Based on the landmark PATHWAY-2 trial and the 2024 ESC / 2025 AHA/ACC Hypertension Guidelines, which fourth-line pharmacological agent achieves the greatest proven blood pressure reduction?',
    investigations: [
      { label: '24-Hour ABPM & Adherence', value: 'Daytime mean 154/94 mmHg on full triple therapy (ACEi + CCB + thiazide-like diuretic); verified adherence', abnormal: true },
      { label: 'Renal & Potassium', value: 'eGFR 68 mL/min/1.73 m^2; K+ 4.1 mmol/L (safe for MRA)', abnormal: false },
    ],
    options: [
      'Add losartan 100 mg daily on top of perindopril 8 mg to achieve dual RAS blockade',
      'Add doxazosin 8 mg daily as the superior fourth-line agent over spironolactone in PATHWAY-2',
      'Add bisoprolol 10 mg daily as the superior fourth-line agent over spironolactone in PATHWAY-2',
      'Stop indapamide and switch to oral minoxidil monotherapy immediately',
      'Add low-dose SPIRONOLACTONE (25–50 mg daily — proven in the landmark PATHWAY-2 crossover RCT to lower home systolic BP by ~8.7 mmHg MORE than placebo and ~4–4.5 mmHg MORE than BOTH doxazosin AND bisoprolol, establishing spironolactone as the CLEAR #1 PREFERRED FOURTH-LINE DRUG in true resistant hypertension whenever eGFR >=30 mL/min/1.73 m^2 and K+ <=4.5 mmol/L; use eplerenone if gynaecomastia occurs, or chlorthalidone/amiloride/doxazosin/beta-blocker or renal denervation [Class IIb] if spironolactone is contraindicated/intolerant!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Before diagnosing TRUE resistant hypertension (BP >=140/90 despite maximally tolerated triple therapy including an ACEi/ARB + dihydropyridine CCB + thiazide/thiazide-like diuretic), ALWAYS exclude PSEUDO-RESISTANCE (~50% of referred cases!): (1) White-coat hypertension (confirm with 24-h ABPM/HBPM); (2) Medication non-adherence (#1 single cause!); (3) Improper cuff technique or interfering substances (NSAIDs, liquorice, decongestants, alcohol, OCPs); (4) Secondary hypertension (primary aldosteronism, OSA, CKD, RAS). Once TRUE resistant hypertension is confirmed, the landmark PATHWAY-2 double-blind crossover trial (Lancet 2015) definitively solved fourth-line therapy: SPIRONOLACTONE (25–50 mg daily) crushed BOTH DOXAZOSIN and BISOPROLOL (lowering home SBP by -8.70 mmHg vs placebo, -4.03 mmHg vs doxazosin [p<0.0001], and -4.48 mmHg vs bisoprolol [p<0.0001]!), achieving BP control in ~60% of patients — proving resistant hypertension is predominantly a state of occult sodium-volume retention and aldosterone excess! Under 2024 ESC HTN Guidelines: SPIRONOLACTONE is the preferred fourth-line drug (if eGFR >=30 and K+ <=4.5; substitute EPLERENONE if anti-androgenic gynaecomastia develops; if eGFR <30 -> chlorthalidone [CLICK trial!] or loop diuretic/doxazosin/beta-blocker; catheter renal denervation is Class IIb at expert centres in resistant HTN with eGFR >=40!).',
    incorrectOptionExplanations: {
      '0': 'Dual RAS blockade (perindopril + losartan) is CLASS III (HARM — ONTARGET trial: excess AKI, hyperkalaemia, and hypotension without extra CV protection!).',
      '1': 'In PATHWAY-2, spironolactone beat doxazosin by >4 mmHg (p<0.0001); doxazosin is reserved if spironolactone/eplerenone cannot be used.',
      '2': 'In PATHWAY-2, spironolactone beat bisoprolol by ~4.5 mmHg (p<0.0001); beta-blockers are added as fourth-line only if spironolactone is not tolerated/contraindicated or a compelling cardiac indication exists.',
      '3': 'Minoxidil causes severe reflex tachycardia, sodium retention, pericardial effusion, and hirsutism — strictly a last-resort agent, never a replacement for indapamide + spironolactone.',
    },
    pathophysiology:
      'True resistant hypertension is driven predominantly by inappropriate aldosterone-mediated distal nephron sodium retention (often with low-normal plasma renin), explaining why mineralocorticoid receptor blockade with spironolactone outperforms alpha- and beta-blockers.',
    clinicalReasoning:
      'Uncontrolled BP on triple therapy (ACEi/ARB + CCB + thiazide-like) -> Exclude pseudo-resistance (ABPM, adherence, NSAIDs, secondary HTN) -> Confirmed true resistant HTN + eGFR >=30 + K+ <=4.5 -> SPIRONOLACTONE 25–50 mg OD (#1 fourth-line per PATHWAY-2 & 2024 ESC)!',
    clinicalManagementImplications:
      'Recheck serum potassium and creatinine 2–4 weeks after starting spironolactone; if gynaecomastia develops, swap to eplerenone 50–100 mg daily (selective MRA without anti-androgen side effects).',
    examinationPearl:
      'True Resistant HTN (triple therapy incl. diuretic + ABPM + adherence verified): #1 Fourth-Line Drug = SPIRONOLACTONE (PATHWAY-2: beat BOTH doxazosin & bisoprolol by >4 mmHg!) if eGFR >=30 & K+ <=4.5! Swap to EPLERENONE if gynaecomastia; if eGFR <30 -> chlorthalidone (CLICK trial)!',
    commonExaminationTrap:
      'Adding an ARB onto an ACE inhibitor (Class III HARM) or choosing doxazosin/bisoprolol ahead of spironolactone when eGFR is 68 and K+ is 4.1.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0386',
    batchId: 'phase-7a-batch-08',
    title: 'Primary aldosteronism diagnostic pathway — interfering drug washout, aldosterone-to-renin ratio, and mandatory adrenal venous sampling (AVS)',
    category: 'Hypertension',
    subcategory: 'Secondary hypertension — primary aldosteronism workup and lateralisation',
    learningObjective: 'Execute the complete diagnostic pathway for primary aldosteronism (screening with elevated ARR + suppressed renin while replacing interfering drugs with verapamil SR/doxazosin/hydralazine, biochemical confirmation, adrenal CT, and mandatory adrenal venous sampling [AVS] prior to unilateral adrenalectomy in patients >=35 years to distinguish unilateral aldosterone-producing adenoma from bilateral idiopathic hyperplasia).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '54-year-old man with resistant hypertension and mild unprovoked hypokalaemia (K+ 3.2 mmol/L) referred for suspected primary aldosteronism.',
    medicalHistory: 'Hypertension for 8 years; after switching interfering antihypertensives to slow-release verapamil + doxazosin and correcting hypokalaemia, morning plasma aldosterone is 680 pmol/L (24.5 ng/dL) with suppressed plasma renin activity <0.2 ng/mL/h (markedly elevated ARR), confirmed non-suppressible on a seated saline infusion test.',
    clinicalExamination: 'BP 154/92 mmHg, HR 72 bpm, no Cushingoid features, no abdominal bruit.',
    clinicalVignette:
      'A 54-year-old man has biochemically CONFIRMED primary aldosteronism (markedly elevated ARR with suppressed renin and positive seated saline suppression test). Dedicated adrenal CT demonstrates a 1.3 cm lipid-rich left adrenal nodule and a normal-appearing right adrenal gland. He desires potentially curative unilateral laparoscopic adrenalectomy. What is the MANDATORY NEXT DIAGNOSTIC STEP before sending this 54-year-old man to surgery?',
    investigations: [
      { label: 'Biochemical Confirmation', value: 'Elevated plasma aldosterone (680 pmol/L), suppressed renin (<0.2 ng/mL/h), non-suppressible aldosterone after 2 L IV saline infusion', abnormal: true },
      { label: 'Adrenal CT Scan', value: '1.3 cm left adrenal nodule; normal-appearing right adrenal gland (patient age 54 years)', abnormal: true },
    ],
    options: [
      'Perform ADRENAL VENOUS SAMPLING (AVS) to definitively confirm unilateral left-sided aldosterone lateralisation BEFORE laparoscopic adrenalectomy — because in adults >=35 years old, non-functioning adrenal incidentalomas are common (~5–10%) and CT/MRI misclassifies lateralisation in ~30–40% of primary aldosteronism cases (either removing a non-functioning incidentaloma in bilateral adrenal hyperplasia OR removing the WRONG adrenal gland!), reserving CT-alone surgery ONLY for young patients (<35 years) with florid hypokalaemia, marked hyperaldosteronism, and a clear solitary unilateral adenoma!',
      'Proceed directly to left laparoscopic adrenalectomy based on the adrenal CT alone because CT has >99% specificity for lateralising aldosterone secretion at age 54',
      'Restart spironolactone 100 mg daily for 4 weeks and then repeat the aldosterone-to-renin ratio to confirm lateralisation',
      'Perform a 123I-MIBG scintigraphy scan to lateralise the aldosterone-producing adenoma',
      'Exclude primary aldosteronism if serum potassium normalises with oral potassium chloride supplementation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'PRIMARY ALDOSTERONISM (PA) is the #1 MOST COMMON ENDOCRINE CAUSE of secondary hypertension (~5–10% of all hypertensives and up to ~20% of resistant hypertension — and MOST PA patients are NORMOKALAEMIC, not hypokalaemic!!). Crucially, aldosterone excess causes far greater LVH, atrial fibrillation, myocardial fibrosis, and stroke than equivalent essential hypertension! Master the 4-step PA workup (2024 ESC HTN & Endocrine Society Guidelines): (1) SCREENING (Aldosterone-to-Renin Ratio [ARR] — Class IIa in ALL adults with confirmed HTN in 2024 ESC!): Correct hypokalaemia first (low K+ suppresses aldosterone -> false negative!) and replace interfering drugs (MRAs spironolactone/eplerenone MUST be stopped >=4–6 weeks prior; beta-blockers suppress renin -> false positive; ACEi/ARB/diuretics raise renin -> false negative!) with minimal-interference agents: SLOW-RELEASE VERAPAMIL + DOXAZOSIN (or hydralazine)! (2) CONFIRMATORY TEST (seated saline infusion, oral salt load, or captopril challenge — may skip ONLY if florid spontaneous hypokalaemia + undetectable renin + aldosterone >20 ng/dL). (3) ADRENAL CT (excludes large >=4 cm adrenocortical carcinoma). (4) SUBTYPE LATERALISATION VIA ADRENAL VENOUS SAMPLING (AVS): MANDATORY in surgical candidates >=35 YEARS OLD! Why? CT alone is discordant with true hormonal lateralisation in ~35–40% of patients over 35 (non-functioning incidentalomas are common, and micro-adenomas may be invisible on CT!). Only unilateral lateralisation on AVS cures PA via laparoscopic adrenalectomy; bilateral idiopathic hyperplasia is treated medically with MRA (spironolactone/eplerenone)!',
    incorrectOptionExplanations: {
      '1': 'CT/MRI alone has ~35–40% discordance with AVS in adults >=35 years (often mistaking a benign non-functioning incidentaloma for the culprit while the contralateral gland or both glands secrete aldosterone!).',
      '2': 'MRAs (spironolactone/eplerenone) elevate renin and completely invalidate ARR and AVS interpretation (must be withheld 4–6 weeks before hormonal testing!), and ARR can never determine left-vs-right lateralisation!',
      '3': '123I-MIBG / 68Ga-DOTATATE scintigraphy is for PHAEOCHROMOCYTOMA/paraganglioma, NOT aldosterone-producing adenomas.',
      '4': 'Over 50–60% of primary aldosteronism patients are NORMOKALAEMIC — normal serum potassium NEVER excludes primary aldosteronism!',
    },
    pathophysiology:
      'Autonomous adrenal zona glomerulosa aldosterone secretion suppresses plasma renin via renal sodium retention and volume expansion while inducing potassium wasting and direct mineralocorticoid-receptor-mediated cardiac and vascular fibrosis.',
    clinicalReasoning:
      'PA workup: (1) Screen ARR on Verapamil SR + Doxazosin/Hydralazine (NO spironolactone for 4–6 wk; fix K+ first!); (2) Confirm (saline infusion); (3) Adrenal CT (exclude carcinoma); (4) ADRENAL VENOUS SAMPLING (AVS) MANDATORY before surgery if age >=35 (CT misses/misclassifies ~35–40%!) -> Unilateral = Adrenalectomy; Bilateral = Spironolactone/Eplerenone!',
    clinicalManagementImplications:
      'Ensure cortisol-corrected selectivity and lateralisation indices during AVS at an experienced centre; if AVS confirms left lateralisation, laparoscopic left adrenalectomy normalises hypokalaemia in ~98% and cures or markedly improves hypertension.',
    examinationPearl:
      'Primary Aldosteronism board traps: (1) >50% are NORMOKALAEMIC! (2) Cleanest screening drugs = VERAPAMIL SR + DOXAZOSIN/HYDRALAZINE (stop MRA 4–6 wk prior; fix K+ first!); (3) Age >=35 surgical candidate -> ADRENAL VENOUS SAMPLING (AVS) IS MANDATORY before surgery (CT misclassifies ~35–40%!)!',
    commonExaminationTrap:
      'Sending a 54-year-old directly to unilateral adrenalectomy based solely on a 1.3 cm adrenal nodule on CT without performing AVS.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0387',
    batchId: 'phase-7a-batch-08',
    title: 'Acute pulmonary vasoreactivity testing in idiopathic PAH — Sitbon responder criteria and high-dose CCB therapy',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1 PAH — acute vasoreactivity testing (Sitbon criteria)',
    learningObjective: 'Apply acute pulmonary vasoreactivity testing (inhaled nitric oxide, inhaled iloprost, or IV epoprostenol) strictly in idiopathic, heritable, or drug/toxin-associated PAH, recognise exact Sitbon positive responder criteria (mPAP fall >=10 mmHg to an absolute mPAP <=40 mmHg with unchanged/increased cardiac output), and treat true responders with high-dose calcium-channel blockers with mandatory 3–4 month RHC reassessment.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '37-year-old woman newly diagnosed with idiopathic pulmonary arterial hypertension (IPAH, WHO Functional Class II) undergoing diagnostic right heart catheterisation.',
    medicalHistory: 'No connective tissue disease, HIV, portal hypertension, congenital shunt, or thromboembolism; baseline RHC shows mPAP 52 mmHg, PAWP 9 mmHg, cardiac output 4.8 L/min, PVR 9.0 WU.',
    clinicalExamination: 'BP 114/70 mmHg, HR 82 bpm, SpO2 97% on air, loud P2, no peripheral oedema.',
    clinicalVignette:
      'During diagnostic right heart catheterisation for newly confirmed idiopathic PAH (baseline mPAP 52 mmHg, PAWP 9 mmHg, CO 4.8 L/min, PVR 9.0 WU), a 37-year-old woman undergoes acute vasoreactivity testing with inhaled nitric oxide (20 ppm). Her mPAP drops from 52 mmHg to 36 mmHg (delta = -16 mmHg), PAWP remains 9 mmHg, and cardiac output rises slightly to 5.2 L/min. Under the 2022 ESC/ERS PH Guidelines (Sitbon criteria), how is this response classified and what is the Class I initial pharmacological treatment?',
    investigations: [
      { label: 'Baseline RHC', value: 'mPAP 52 mmHg, PAWP 9 mmHg, CO 4.8 L/min, PVR 9.0 WU', abnormal: true },
      { label: 'Post-Inhaled NO (20 ppm)', value: 'mPAP fell 52 -> 36 mmHg (drop 16 mmHg >=10 AND absolute mPAP <=40 mmHg!); CO rose 4.8 -> 5.2 L/min', abnormal: false },
    ],
    options: [
      'Negative vasoreactivity test because mPAP did not fall below 20 mmHg; start upfront intravenous epoprostenol immediately',
      'POSITIVE ACUTE VASOREACTIVITY TEST meeting ALL THREE SITBON CRITERIA (mPAP decrease >=10 mmHg to an ABSOLUTE VALUE <=40 mmHg with UNCHANGED OR INCREASED cardiac output — seen in ~10% of IPAH!) -> initiate HIGH-DOSE CALCIUM-CHANNEL BLOCKER THERAPY (nifedipine, amlodipine, or diltiazem if HR >80 — CLASS I, Level C!) with mandatory clinical and REPEAT RIGHT HEART CATHETERISATION reassessment at 3–4 months to confirm sustained long-term response (WHO FC I–II & near-normal mPAP <30 mmHg / PVR <4 WU; if lost -> switch immediately to standard PAH therapy!)',
      'Positive vasoreactivity test; prescribe verapamil 240 mg daily as first-line calcium-channel blocker in IPAH',
      'Acute vasoreactivity testing is indicated equally in Group 2 left-heart PH and Group 3 lung-disease PH to select patients for high-dose nifedipine',
      'High-dose CCBs should be started empirically in all IPAH patients without performing vasoreactivity testing',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Identifying the ~10% of patients with IDIOPATHIC, HERITABLE, or DRUG/TOXIN-ASSOCIATED PAH who are true acute vasodilator responders is crucial because long-term responders (~5% overall!) achieve an extraordinary ~95% 5-year survival on simple, inexpensive HIGH-DOSE CALCIUM-CHANNEL BLOCKERS (Sitbon et al., Circulation 2005)! Master every exact rule from the 2022 ESC/ERS PH Guidelines: (1) WHO TO TEST: Perform acute vasoreactivity testing ONLY in IDIOPATHIC, HERITABLE, or DRUG-INDUCED PAH (Class I — NOT in connective tissue disease/SSc-PAH, portal PH, HIV, CHD, PVOD, or Groups 2/3/4/5 where true long-term CCB response is virtually zero and empiric CCBs can be fatal!); (2) AGENTS FOR TESTING: Short-acting INHALED NITRIC OXIDE (preferred!), inhaled iloprost, or IV epoprostenol (NEVER test using oral CCBs — prolonged refractory shock!); (3) EXACT SITBON POSITIVE CRITERIA (ALL 3 REQUIRED!): (a) Drop in mPAP >=10 mmHg, (b) Reaching an ABSOLUTE mPAP <=40 mmHg (so 65 -> 50 mmHg is NEGATIVE even though drop is 15 mmHg!), AND (c) UNCHANGED OR INCREASED cardiac output! (4) TREATMENT: High-dose NIFEDIPINE, AMLODIPINE (preferred if resting HR <80), or DILTIAZEM (preferred if resting HR >80) — NEVER VERAPAMIL (excess negative inotropy in RV strain!) — with MANDATORY REPEAT RHC AT 3–4 MONTHS to verify sustained long-term response (WHO FC I–II + mPAP <30 mmHg & PVR <4 WU)!',
    incorrectOptionExplanations: {
      '0': 'Sitbon criteria require mPAP drop >=10 mmHg to an ABSOLUTE mPAP <=40 mmHg (NOT <20 mmHg) with unchanged/increased CO — here 52 -> 36 mmHg with CO 4.8 -> 5.2 is a textbook POSITIVE responder!',
      '2': 'VERAPAMIL is specifically AVOIDED in PAH vasoreactivity responders because of its strong negative inotropic effect on the pressure-loaded right ventricle (use nifedipine, amlodipine, or diltiazem)!',
      '3': 'Vasoreactivity testing for CCB therapy is indicated ONLY in idiopathic, heritable, and drug-induced Group 1 PAH — NOT in SSc-PAH, Group 2, Group 3, or CTEPH!',
      '4': 'Giving high-dose CCBs empirically to non-vasoreactive PAH patients causes catastrophic systemic hypotension, RV ischaemia, and death (Class III contraindicated without a positive vasoreactivity test!).',
    },
    pathophysiology:
      'A small distinct IPAH subphenotype is driven predominantly by reversible pulmonary arteriolar smooth-muscle vasoconstriction rather than fixed plexiform obliteration, responding dramatically to L-type calcium-channel blockade.',
    clinicalReasoning:
      'IPAH/HPAH/drug-PAH ONLY -> Inhaled NO vasoreactivity test -> Positive Sitbon Criteria = (1) delta mPAP >=10 mmHg + (2) final mPAP <=40 mmHg + (3) CO unchanged/up -> High-dose Nifedipine/Amlodipine/Diltiazem (NO Verapamil!) -> Mandatory repeat RHC at 3–4 months!',
    clinicalManagementImplications:
      'Titrate CCB progressively to high target doses (e.g. amlodipine 20 mg, nifedipine 120–240 mg, or diltiazem 240–720 mg/day) as systemic BP tolerates, and transition immediately to standard dual ERA+PDE5i PAH therapy if 3–4 month RHC fails to confirm sustained response.',
    examinationPearl:
      'PAH Acute Vasoreactivity Testing (IPAH / Heritable / Drug-induced ONLY — Inhaled NO): Sitbon Positive = mPAP falls >=10 mmHg TO <=40 mmHg + CO unchanged/up! Treat with high-dose NIFEDIPINE / AMLODIPINE / DILTIAZEM (NEVER Verapamil!) + mandatory repeat RHC at 3–4 months!',
    commonExaminationTrap:
      'Calling a drop from 68 -> 52 mmHg positive (must reach <=40 mmHg!), choosing verapamil, or testing SSc-PAH / Group 2 PH.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-sitbon-2005-vasoreactivity'],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0388',
    batchId: 'phase-7a-batch-08',
    title: 'Sotatercept (activin signalling inhibitor) in Group 1 PAH — BMPR2 pathway rebalancing, STELLAR trial, and haematological monitoring',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1 PAH — novel disease-modifying activin signalling inhibition (STELLAR)',
    learningObjective: 'Describe the novel mechanism of sotatercept (first-in-class activin signalling inhibitor / ActRIIA-Fc ligand trap rebalancing pro-proliferative Smad2/3 versus antiproliferative BMPR2/Smad1/5/8 vascular remodelling), interpret STELLAR trial efficacy (+40.8 m 6MWD, 84% reduction in clinical worsening, marked PVR/mPAP fall), and monitor its signature adverse effects (erythrocytosis/elevated haemoglobin, thrombocytopenia, epistaxis/bleeding, telangiectasias).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '46-year-old woman with idiopathic PAH remaining in WHO Functional Class III (intermediate-high risk, PVR 7.8 WU, 6MWD 360 m) despite triple background therapy.',
    medicalHistory: 'Already taking macitentan 10 mg, tadalafil 40 mg, and subcutaneous treprostinil for 18 months; persistent exertional limitation.',
    clinicalExamination: 'BP 112/68 mmHg, HR 80 bpm, SpO2 95% on air, haemoglobin 13.4 g/dL, platelets 220 x 10^9/L.',
    clinicalVignette:
      'A 46-year-old woman with idiopathic PAH remains symptomatic in WHO Functional Class III (6MWD 360 m, PVR 7.8 WU, NT-proBNP 1,180 pg/mL) despite maximally tolerated triple vasodilator therapy (macitentan + tadalafil + subcutaneous treprostinil). Her specialist initiates subcutaneous SOTATERCEPT every 3 weeks based on the landmark STELLAR trial (NEJM 2023) and 2024 World Symposium on PH recommendations. What is sotatercept\'s unique fourth-pathway mechanism of action — and which specific laboratory parameters MUST be monitored prior to each dose for its signature adverse effects?',
    investigations: [
      { label: 'Background Triple PAH Therapy', value: 'ERA (macitentan) + PDE5i (tadalafil) + Prostacyclin (treprostinil); residual WHO FC III, PVR 7.8 WU', abnormal: true },
      { label: 'Baseline Haematology', value: 'Haemoglobin 13.4 g/dL; Platelets 220 x 10^9/L', abnormal: false },
    ],
    options: [
      'Sotatercept is a selective prostacyclin IP-receptor agonist requiring monitoring for severe hepatic transaminitis',
      'Sotatercept is a soluble guanylate cyclase stimulator whose primary toxicity is severe systemic hypotension and syncope',
      'Sotatercept is a first-in-class ACTIVIN SIGNALLING INHIBITOR (ActRIIA-Fc fusion protein trapping activins/GDFs to suppress pro-proliferative Smad2/3 signalling and restore antiproliferative BMPR2/Smad1/5/8 vascular homeostasis — targeting vascular REMODELLING rather than pure vasodilatation! Proven in STELLAR to boost 6MWD by +40.8 m, cut PVR sharply, and slash time to death or clinical worsening by 84% [HR 0.16]!) — mandating regular pre-dose monitoring of HAEMOGLOBIN (risk of erythrocytosis/hyperviscosity!) AND PLATELET COUNT (risk of thrombocytopenia & bleeding/epistaxis, alongside mucocutaneous telangiectasias!)',
      'Sotatercept is a dual endothelin receptor antagonist whose mandatory monthly safety check is liver enzymes and teratogenicity only',
      'Sotatercept is contraindicated on top of triple background PAH therapy and may only be given as standalone monotherapy',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Historically, ALL approved PAH drugs targeted three vasodilator pathways (Endothelin, Nitric Oxide-cGMP, and Prostacyclin). SOTATERCEPT opened an entirely new FOURTH PATHWAY directly targeting pulmonary arterial smooth-muscle/endothelial hyperproliferation! Mechanism: In PAH (especially with BMPR2 loss-of-function), antiproliferative BMPR2/Smad1/5/8 signalling collapses while pro-proliferative activin/ActRIIA/Smad2/3 signalling runs rampant, obliterating pulmonary arterioles. Sotatercept is an ActRIIA-Fc ligand trap ("activin signalling inhibitor") that sequesters excess activins/GDFs and REBALANCES proliferative vs antiproliferative vascular signalling (reverse pulmonary vascular remodelling!). In the landmark STELLAR Phase 3 trial (NEJM 2023, n=323 WHO FC II–III PAH on stable double/triple therapy — ~60% on triple therapy & ~40% on parenteral prostacyclin!): subcutaneous sotatercept q3weeks achieved +40.8 m placebo-corrected 6MWD gain (p<0.001), dramatic PVR reduction (-235 dyn*s*cm^-5!), mPAP drop (~14 mmHg!), NT-proBNP plunge, and an extraordinary 84% REDUCTION IN DEATH OR CLINICAL WORSENING (HR 0.16, p<0.001!) — recently reinforced by ZENITH (high-risk PAH stopped early for overwhelming efficacy!). SIGNATURE ADVERSE EFFECTS REQUIRING MONITORING (must check CBC before each of the first 5 doses & periodically thereafter!): (1) INCREASED HAEMOGLOBIN / ERYTHROCYTOSIS (do not initiate/hold if Hb rises excessively -> risk of thromboembolism/hyperviscosity!); (2) THROMBOCYTOPENIA (do not initiate if platelets <50 x 10^9/L!) & epistaxis/gingival/GI bleeding (especially on prostacyclins + anticoagulants!); (3) Mucocutaneous TELANGIECTASIAS (10% vs 3%) and mild BP increase!',
    incorrectOptionExplanations: {
      '0': 'Selexipag (GRIPHON) is the oral selective prostacyclin IP-receptor agonist — sotatercept acts on the TGF-beta/activin/BMPR2 vascular remodelling pathway!',
      '1': 'Riociguat (PATENT-1 / CHEST-1) is the soluble guanylate cyclase stimulator; sotatercept actually tends to mildly INCREASE (not drop) systemic BP and acts via ActRIIA ligand trapping!',
      '3': 'Bosentan/ambrisentan/macitentan are endothelin receptor antagonists (bosentan requires monthly LFTs); sotatercept requires CBC monitoring for erythrocytosis (high Hb) and thrombocytopenia!',
      '4': 'In STELLAR, sotatercept was specifically tested and approved as ADD-ON therapy ON TOP OF background monotherapy, double, or triple PAH therapy (~61% of STELLAR patients were already on triple therapy!).',
    },
    pathophysiology:
      'Loss of antiproliferative BMPR2/Smad1/5/8 tone allows unopposed activin/Smad2/3 signalling to drive pulmonary arteriolar medial hypertrophy and plexiform occlusion; ActRIIA-Fc ligand trapping reverses this signalling imbalance while also stimulating erythropoiesis.',
    clinicalReasoning:
      'PAH fourth pathway = SOTATERCEPT (ActRIIA-Fc activin signalling inhibitor -> rebalances Smad2/3 vs BMPR2 -> STELLAR: +40.8 m 6MWD, 84% lower clinical worsening [HR 0.16] on top of double/triple therapy!) -> Monitor HAEMOGLOBIN (erythrocytosis!) + PLATELETS (thrombocytopenia/bleeding!) + watch telangiectasias!',
    clinicalManagementImplications:
      'Check haemoglobin and platelet count before each of the first 5 doses (every 3 weeks) and periodically thereafter, withhold/reduce dose per label if excessive Hb rise or platelets <50 x 10^9/L occur, and monitor carefully for epistaxis/bleeding in patients also on prostacyclins or anticoagulants.',
    examinationPearl:
      'Sotatercept (STELLAR trial — 4th PAH pathway!): ActRIIA-Fc activin signalling inhibitor rebalancing Smad2/3 vs BMPR2 (+40.8 m 6MWD, 84% less clinical worsening [HR 0.16] on top of double/triple therapy)! Mandatory safety monitoring = HAEMOGLOBIN (erythrocytosis!), PLATELETS (thrombocytopenia/bleeding!), and TELANGIECTASIAS!',
    commonExaminationTrap:
      'Confusing sotatercept with a vasodilator (sGC stimulator/prostacyclin agonist) or forgetting to monitor haemoglobin (erythrocytosis) and platelets before dosing.',
    guidelineIds: [
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-stellar'],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'trials'],
  }),
];
