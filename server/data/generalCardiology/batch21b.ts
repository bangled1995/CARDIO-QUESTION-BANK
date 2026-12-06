import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_21B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    "id": "GC-1014",
    "batchId": "phase-7a-batch-21",
    "title": "PVC-induced cardiomyopathy recognition and catheter ablation",
    "category": "Arrhythmias",
    "subcategory": "PVC-induced cardiomyopathy recognition and catheter ablation",
    "learningObjective": "Identify reversible PVC-induced cardiomyopathy (>10–15% monomorphic PVC burden without scar) and refer for Class I catheter ablation.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 51-year-old man presents with 6 months of exertional dyspnoea and newly reduced LVEF of 38% without prior myocardial infarction.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 51-year-old man presents with 6 months of exertional dyspnoea and newly reduced LVEF of 38% without prior myocardial infarction. Coronary angiography is normal and cardiac MRI shows mild global LV dilatation without any late gadolinium enhancement (no scar). A 7-day ambulatory ECG monitor reveals a monomorphic premature ventricular complex (PVC) burden of 24% of all heartbeats, originating from the right ventricular outflow tract (LBBB morphology, inferior axis). Which targeted intervention carries a Class I recommendation under the 2022 ESC VA/SCD Guidelines to reverse his left ventricular systolic dysfunction?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "PVC-induced cardiomyopathy recognition and catheter ablation (2022 ESC Guidelines for ventricular arrhythmias and SCD prevention)",
        "abnormal": true
      }
    ],
    "options": [
      "Implant a primary-prevention ICD immediately before treating the PVCs",
      "Prescribe oral flecainide 150 mg twice daily despite LVEF 38%",
      "Reassure the patient because PVC burdens below 50% cannot cause cardiomyopathy",
      "Perform urgent endomyocardial biopsy and start high-dose corticosteroids",
      "Refer for catheter ablation of the monomorphic RVOT PVC focus (alongside GDMT), as PVC-induced cardiomyopathy (>10–15% burden without scar) is typically reversible after PVC elimination"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "A frequent monomorphic PVC burden (typically >10–15%, and especially >20%) can induce reversible dyssynchrony-mediated left ventricular systolic dysfunction (\"PVC-induced cardiomyopathy\"), classically characterised by absence of focal scar on cardiac MRI. Under the 2022 ESC VA/SCD Guidelines, catheter ablation is a Class I, Level C recommendation as first-line therapy in patients with cardiomyopathy suspected to be caused by frequent and predominantly monomorphic PVCs (especially easily accessible RVOT foci), frequently restoring LVEF to normal and obviating permanent ICD implantation.",
    "incorrectOptionExplanations": {
      "0": "ICD implantation is premature (LVEF is 38% >35%, and treating the reversible PVC burden usually normalises LVEF).",
      "1": "Class IC antiarrhythmics (flecainide) are contraindicated in reduced LVEF/cardiomyopathy; amiodarone or ablation are used, with catheter ablation preferred as curative Class I therapy.",
      "2": "PVC burdens exceeding 10–15% (and particularly >20%) are well-established triggers of reversible cardiomyopathy.",
      "3": "Absence of LGE and a 24% monomorphic RVOT PVC burden point to PVC-induced cardiomyopathy rather than inflammatory myocarditis."
    },
    "pathophysiology": "A frequent monomorphic PVC burden (typically >10–15%, and especially >20%) can induce reversible dyssynchrony-mediated left ventricular systolic dysfunction (\"PVC-induced cardiomyopathy\"), classically characterised by absence of focal scar on cardiac MRI. Under the 2022 ESC VA/SCD Guidelines, catheter ablation is a Class I, Level C recommendation as first-line therapy in patients with cardiomyopathy suspected to be caused by frequent and predominantly monomorphic PVCs (especially easily accessible RVOT foci), frequently restoring LVEF to normal and obviating permanent ICD implantation.",
    "clinicalReasoning": "Identify reversible PVC-induced cardiomyopathy (>10–15% monomorphic PVC burden without scar) and refer for Class I catheter ablation. Unexplained non-ischaemic LVEF drop + zero scar on CMR + monomorphic PVC burden >10–15% = PVC-induced cardiomyopathy; catheter ablation (Class I) frequently restores LVEF completely!",
    "clinicalManagementImplications": "Unexplained non-ischaemic LVEF drop + zero scar on CMR + monomorphic PVC burden >10–15% = PVC-induced cardiomyopathy; catheter ablation (Class I) frequently restores LVEF completely! (2022 ESC Guidelines for ventricular arrhythmias and SCD prevention).",
    "examinationPearl": "Unexplained non-ischaemic LVEF drop + zero scar on CMR + monomorphic PVC burden >10–15% = PVC-induced cardiomyopathy; catheter ablation (Class I) frequently restores LVEF completely!",
    "commonExaminationTrap": "ICD implantation is premature (LVEF is 38% >35%, and treating the reversible PVC burden usually normalises LVEF).",
    "guidelineIds": [
      {
        "id": "esc-2022-va-scd"
      },
      {
        "id": "aha-acc-hrs-2017-va-scd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1015",
    "batchId": "phase-7a-batch-21",
    "title": "Typical cavotricuspid isthmus-dependent atrial flutter anticoagulation and ablation",
    "category": "Arrhythmias",
    "subcategory": "Typical cavotricuspid isthmus-dependent atrial flutter anticoagulation and ablation",
    "learningObjective": "Apply AF-equivalent anticoagulation and first-line CTI catheter ablation for recurrent symptomatic typical atrial flutter.",
    "difficulty": "Foundation",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 75,
    "patientDemographics": "A 67-year-old man with hypertension and type 2 diabetes mellitus (CHA2DS2-VA score 2) presents with recurrent symptomatic episodes of typical counterclockwise atrial flutter (negative sawtooth flutter waves in II, III, aVF; positive in V1; ventricular rate 145 bpm with 2:1 conduction).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 67-year-old man with hypertension and type 2 diabetes mellitus (CHA2DS2-VA score 2) presents with recurrent symptomatic episodes of typical counterclockwise atrial flutter (negative sawtooth flutter waves in II, III, aVF; positive in V1; ventricular rate 145 bpm with 2:1 conduction). Rate control with metoprolol has been difficult to maintain consistently. What are the two Class I pillars of definitive management for recurrent symptomatic typical atrial flutter in this patient?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Typical cavotricuspid isthmus-dependent atrial flutter anticoagulation and ablation (2019 ESC SVT Guidelines; 2024 ESC AF Guidelines; 2023 ACC/AHA AF Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Oral anticoagulation guided by the exact same thromboembolic risk criteria as atrial fibrillation (CHA2DS2-VA >=2 -> Class I OAC) PLUS referral for cavotricuspid isthmus (CTI) catheter ablation (success rate >95%)",
      "No anticoagulation is required because atrial flutter carries zero stroke risk; start digoxin alone",
      "Start oral flecainide monotherapy without any AV nodal blocking drug",
      "Perform immediate AV node ablation and permanent VVI pacemaker as first-line therapy",
      "Discontinue anticoagulation permanently on the day after CTI ablation regardless of stroke risk score"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Typical cavotricuspid isthmus (CTI)-dependent atrial flutter (sawtooth negative F waves in inferior leads, positive in V1) carries substantial thromboembolic risk and frequently coexists with or progresses to atrial fibrillation (up to 50% over follow-up). Both ESC and ACC/AHA guidelines mandate identical stroke-prevention anticoagulation rules to AF (Class I OAC for CHA2DS2-VA >=2) AND recommend CTI catheter ablation (Class I) as first-line curative rhythm therapy for recurrent symptomatic typical atrial flutter (>95% acute and long-term cure rate with low risk). Importantly, avoid Class IC drugs without an AV nodal blocker because slowing flutter rate can precipitate 1:1 AV conduction at >220 bpm!",
    "incorrectOptionExplanations": {
      "1": "Atrial flutter carries significant thromboembolic risk and requires full AF-equivalent anticoagulation.",
      "2": "Flecainide without an AV nodal blocker slows atrial flutter cycle length and risks catastrophic 1:1 AV conduction (ventricular rate ~200–240 bpm).",
      "3": "Curative CTI ablation preserves native AV conduction; AV node ablation is never first-line.",
      "4": "Because many atrial flutter patients subsequently develop silent AF, anticoagulation should generally be continued long-term based on CHA2DS2-VA risk."
    },
    "pathophysiology": "Typical cavotricuspid isthmus (CTI)-dependent atrial flutter (sawtooth negative F waves in inferior leads, positive in V1) carries substantial thromboembolic risk and frequently coexists with or progresses to atrial fibrillation (up to 50% over follow-up). Both ESC and ACC/AHA guidelines mandate identical stroke-prevention anticoagulation rules to AF (Class I OAC for CHA2DS2-VA >=2) AND recommend CTI catheter ablation (Class I) as first-line curative rhythm therapy for recurrent symptomatic typical atrial flutter (>95% acute and long-term cure rate with low risk). Importantly, avoid Class IC drugs without an AV nodal blocker because slowing flutter rate can precipitate 1:1 AV conduction at >220 bpm!",
    "clinicalReasoning": "Apply AF-equivalent anticoagulation and first-line CTI catheter ablation for recurrent symptomatic typical atrial flutter. Typical atrial flutter: anticoagulate exactly like AF, cure the flutter circuit with CTI ablation (>95% success), and NEVER give flecainide/propafenone without an AV nodal blocker (risk of 1:1 conduction!).",
    "clinicalManagementImplications": "Typical atrial flutter: anticoagulate exactly like AF, cure the flutter circuit with CTI ablation (>95% success), and NEVER give flecainide/propafenone without an AV nodal blocker (risk of 1:1 conduction!). (2019 ESC SVT Guidelines; 2024 ESC AF Guidelines; 2023 ACC/AHA AF Guideline).",
    "examinationPearl": "Typical atrial flutter: anticoagulate exactly like AF, cure the flutter circuit with CTI ablation (>95% success), and NEVER give flecainide/propafenone without an AV nodal blocker (risk of 1:1 conduction!).",
    "commonExaminationTrap": "Atrial flutter carries significant thromboembolic risk and requires full AF-equivalent anticoagulation.",
    "guidelineIds": [
      {
        "id": "esc-2019-svt"
      },
      {
        "id": "esc-2024-af"
      },
      {
        "id": "acc-aha-2023-af"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1016",
    "batchId": "phase-7a-batch-21",
    "title": "Subcutaneous ICD (S-ICD) limitations versus transvenous ICD",
    "category": "Electrophysiology and cardiac devices",
    "subcategory": "Subcutaneous ICD (S-ICD) limitations versus transvenous ICD",
    "learningObjective": "Identify the three absolute exclusions for subcutaneous ICD implantation: need for bradycardia pacing, CRT, or ATP for monomorphic VT.",
    "difficulty": "Advanced",
    "questionType": "Treatment contraindication",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 64-year-old man with ischaemic cardiomyopathy (LVEF 28%) has documented recurrent haemodynamically tolerated monomorphic ventricular tachycardia (rate 172 bpm) previously terminated painlessly by antitachycardia pacing (ATP), plus sinus node dysfunction with resting sinus bradycardia at 44 bpm and LBBB with QRS duration 158 ms.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 64-year-old man with ischaemic cardiomyopathy (LVEF 28%) has documented recurrent haemodynamically tolerated monomorphic ventricular tachycardia (rate 172 bpm) previously terminated painlessly by antitachycardia pacing (ATP), plus sinus node dysfunction with resting sinus bradycardia at 44 bpm and LBBB with QRS duration 158 ms. He asks whether he can receive a completely extravascular subcutaneous ICD (S-ICD) to avoid transvenous leads. Why is a subcutaneous ICD (S-ICD) inappropriate for this patient?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Subcutaneous ICD (S-ICD) limitations versus transvenous ICD (2022 ESC VA/SCD Guidelines; 2021 ESC Pacing and CRT Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "An S-ICD cannot deliver 80-Joule defibrillation shocks for ventricular fibrillation",
      "An S-ICD is contraindicated solely because he has ischaemic rather than non-ischaemic cardiomyopathy",
      "An S-ICD requires open median sternotomy for generator implantation",
      "An S-ICD cannot provide permanent bradycardia pacing, cannot deliver cardiac resynchronisation therapy (CRT), and cannot deliver painless antitachycardia pacing (ATP) for recurrent monomorphic VT",
      "An S-ICD interferes with standard transthoracic echocardiography"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "While a subcutaneous ICD (S-ICD) is an excellent Class IIa option in younger patients, patients with difficult venous access, or those at high infection risk (e.g., dialysis, prior CIED infection) who require defibrillation ONLY, it has three absolute functional limitations compared with transvenous systems: an S-ICD CANNOT deliver (1) chronic bradycardia pacing, (2) biventricular cardiac resynchronisation therapy (CRT), or (3) painless antitachycardia pacing (ATP) for monomorphic VT. This patient requires ALL THREE (bradycardia pacing, CRT for LBBB >=150 ms, and ATP for monomorphic VT) and should receive a transvenous CRT-D.",
    "incorrectOptionExplanations": {
      "0": "S-ICDs deliver 80 J defibrillation shocks very effectively for VF.",
      "1": "Ischaemic cardiomyopathy without pacing/CRT/ATP needs IS an eligible indication for S-ICD.",
      "2": "S-ICDs are implanted subcutaneously in the left lateral chest/parasternal tunnel without sternotomy or vascular entry.",
      "4": "S-ICDs do not prohibit echocardiography."
    },
    "pathophysiology": "While a subcutaneous ICD (S-ICD) is an excellent Class IIa option in younger patients, patients with difficult venous access, or those at high infection risk (e.g., dialysis, prior CIED infection) who require defibrillation ONLY, it has three absolute functional limitations compared with transvenous systems: an S-ICD CANNOT deliver (1) chronic bradycardia pacing, (2) biventricular cardiac resynchronisation therapy (CRT), or (3) painless antitachycardia pacing (ATP) for monomorphic VT. This patient requires ALL THREE (bradycardia pacing, CRT for LBBB >=150 ms, and ATP for monomorphic VT) and should receive a transvenous CRT-D.",
    "clinicalReasoning": "Identify the three absolute exclusions for subcutaneous ICD implantation: need for bradycardia pacing, CRT, or ATP for monomorphic VT. S-ICD eligibility checklist — verify the patient needs NONE of the \"3 Ps\": no bradycardia Pacing, no biventricular resynchronisation Pacing (CRT), and no antitachycardia Pacing (ATP) for monomorphic VT.",
    "clinicalManagementImplications": "S-ICD eligibility checklist — verify the patient needs NONE of the \"3 Ps\": no bradycardia Pacing, no biventricular resynchronisation Pacing (CRT), and no antitachycardia Pacing (ATP) for monomorphic VT. (2022 ESC VA/SCD Guidelines; 2021 ESC Pacing and CRT Guidelines).",
    "examinationPearl": "S-ICD eligibility checklist — verify the patient needs NONE of the \"3 Ps\": no bradycardia Pacing, no biventricular resynchronisation Pacing (CRT), and no antitachycardia Pacing (ATP) for monomorphic VT.",
    "commonExaminationTrap": "S-ICDs deliver 80 J defibrillation shocks very effectively for VF.",
    "guidelineIds": [
      {
        "id": "esc-2022-va-scd"
      },
      {
        "id": "esc-2021-pacing-crt"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1017",
    "batchId": "phase-7a-batch-21",
    "title": "Primary-prevention ICD 40-day post-MI / 90-day post-revascularisation waiting period",
    "category": "Electrophysiology and cardiac devices",
    "subcategory": "Primary-prevention ICD 40-day post-MI / 90-day post-revascularisation waiting period",
    "learningObjective": "Apply the mandatory 40-day post-MI / 90-day post-revascularisation waiting window before primary-prevention ICD implantation (DINAMIT/IRIS).",
    "difficulty": "Advanced",
    "questionType": "Guideline indication",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 60-year-old man underwent successful primary PCI of an occluded proximal LAD 10 days ago for an acute anterior STEMI.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 60-year-old man underwent successful primary PCI of an occluded proximal LAD 10 days ago for an acute anterior STEMI. Predischarge transthoracic echocardiography shows LVEF 30% with anterior akinesis. He has had NO sustained ventricular tachycardia or fibrillation beyond the first 48 hours of infarction and is being discharged on quadruple GDMT. What is the guideline-recommended timing for reassessing LVEF before implanting a primary-prevention ICD?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Primary-prevention ICD 40-day post-MI / 90-day post-revascularisation waiting period (2022 ESC VA/SCD Guidelines; 2017 AHA/ACC/HRS VA/SCD Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Implant a permanent transvenous ICD immediately on day 10 before hospital discharge",
      "Implant a permanent ICD only after 2 full years of GDMT",
      "Defer permanent primary-prevention ICD implantation and reassess LVEF on optimal GDMT after at least 40 days post-MI (and >=90 days after coronary revascularisation per ACC/AHA; >=6 weeks post-MI per ESC), because early ICD trials (DINAMIT/IRIS) showed no all-cause mortality reduction and LV stunning often recovers",
      "Permanent ICD is never indicated after anterior STEMI regardless of follow-up LVEF",
      "Implant a single-chamber VVI pacemaker immediately to prevent sudden death"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "In both DINAMIT and IRIS randomised trials, implanting a primary-prevention ICD early (<40 days) after acute MI reduced arrhythmic death but failed to reduce all-cause mortality due to competing non-arrhythmic death and surgical/device risk, while many stunned ventricles recover LVEF >35% on GDMT. Accordingly, ESC (2022 VA/SCD) and ACC/AHA (2017 VA/SCD) guidelines mandate a Class I waiting period of at least 40 days (6 weeks) post-MI (and >=90 days post-revascularisation under ACC/AHA) on optimal GDMT before reassessing LVEF for primary-prevention ICD eligibility (LVEF <=35% with NYHA II–III, or <=30% with NYHA I). A wearable cardioverter-defibrillator (WCD) may be considered selectively in very-high-risk bridging scenarios.",
    "incorrectOptionExplanations": {
      "0": "Early (<40 days post-MI) primary-prevention ICD implantation is Class III (No Benefit / Harm) based on DINAMIT and IRIS.",
      "1": "Waiting 2 years leaves persistently impaired patients unprotected long past the 40-to-90-day remodelling window.",
      "3": "If LVEF remains <=35% (NYHA II–III) or <=30% (NYHA I) after the waiting period, primary-prevention ICD carries a Class I survival indication (MADIT-II, SCD-HeFT).",
      "4": "A VVI pacemaker cannot terminate VF or sustained VT."
    },
    "pathophysiology": "In both DINAMIT and IRIS randomised trials, implanting a primary-prevention ICD early (<40 days) after acute MI reduced arrhythmic death but failed to reduce all-cause mortality due to competing non-arrhythmic death and surgical/device risk, while many stunned ventricles recover LVEF >35% on GDMT. Accordingly, ESC (2022 VA/SCD) and ACC/AHA (2017 VA/SCD) guidelines mandate a Class I waiting period of at least 40 days (6 weeks) post-MI (and >=90 days post-revascularisation under ACC/AHA) on optimal GDMT before reassessing LVEF for primary-prevention ICD eligibility (LVEF <=35% with NYHA II–III, or <=30% with NYHA I). A wearable cardioverter-defibrillator (WCD) may be considered selectively in very-high-risk bridging scenarios.",
    "clinicalReasoning": "Apply the mandatory 40-day post-MI / 90-day post-revascularisation waiting window before primary-prevention ICD implantation (DINAMIT/IRIS). Primary-prevention ICD waiting rules: >=40 days post-MI (DINAMIT/IRIS), >=90 days post-revascularisation (CABG/PCI), and >=3 months of optimal GDMT in newly diagnosed non-ischaemic cardiomyopathy — UNLESS secondary-prevention sustained VT/VF >48h post-MI occurs!",
    "clinicalManagementImplications": "Primary-prevention ICD waiting rules: >=40 days post-MI (DINAMIT/IRIS), >=90 days post-revascularisation (CABG/PCI), and >=3 months of optimal GDMT in newly diagnosed non-ischaemic cardiomyopathy — UNLESS secondary-prevention sustained VT/VF >48h post-MI occurs! (2022 ESC VA/SCD Guidelines; 2017 AHA/ACC/HRS VA/SCD Guideline).",
    "examinationPearl": "Primary-prevention ICD waiting rules: >=40 days post-MI (DINAMIT/IRIS), >=90 days post-revascularisation (CABG/PCI), and >=3 months of optimal GDMT in newly diagnosed non-ischaemic cardiomyopathy — UNLESS secondary-prevention sustained VT/VF >48h post-MI occurs!",
    "commonExaminationTrap": "Early (<40 days post-MI) primary-prevention ICD implantation is Class III (No Benefit / Harm) based on DINAMIT and IRIS.",
    "guidelineIds": [
      {
        "id": "esc-2022-va-scd"
      },
      {
        "id": "aha-acc-hrs-2017-va-scd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1018",
    "batchId": "phase-7a-batch-21",
    "title": "Pacemaker troubleshooting: failure to capture versus undersensing vs oversensing",
    "category": "Electrophysiology and cardiac devices",
    "subcategory": "Pacemaker troubleshooting: failure to capture versus undersensing vs oversensing",
    "learningObjective": "Differentiate pacemaker undersensing from oversensing and failure to capture, and adjust sensitivity thresholds correctly.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "ECG interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 79-year-old woman with a single-chamber VVI pacemaker set at a lower rate limit of 60 bpm (1,000 ms interval) presents with dizziness.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 79-year-old woman with a single-chamber VVI pacemaker set at a lower rate limit of 60 bpm (1,000 ms interval) presents with dizziness. Her rhythm strip shows intrinsic QRS complexes occurring at 78 bpm, interspersed with inappropriate ventricular pacing spikes marching through regularly every 1,000 ms — including a pacing spike falling directly onto the downslope of an intrinsic T wave (creating an R-on-T risk) and another pacing spike producing capture only 250 ms after an intrinsic QRS. Which pacemaker malfunction is demonstrated, and what is the primary programming/clinical fix?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Pacemaker troubleshooting: failure to capture versus undersensing vs oversensing (2021 ESC Pacing Guidelines; 2018 ACC/AHA/HRS Bradycardia Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Ventricular oversensing; decrease ventricular sensitivity (raise the mV sensing threshold number)",
      "Failure to capture; increase ventricular pacing output voltage",
      "Normal hysteresis mode requiring no intervention",
      "Battery end-of-life causing complete absence of pacing spikes",
      "Ventricular undersensing (failure to sense intrinsic R waves, causing asynchronous VOO-like competition); increase ventricular sensitivity (LOWER the mV sensing threshold number) and evaluate lead position/integrity/R-wave amplitude"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "When pacing spikes fire inappropriately during an intrinsic rhythm faster than the lower rate limit (e.g., falling on T waves or immediately after intrinsic QRS complexes without being inhibited), the pacemaker is failing to \"see\" the native ventricular depolarisation — this is UNDERSENSING. Because a higher mV sensitivity number means a taller signal is needed to be detected (LESS sensitive), fixing undersensing requires making the pacemaker MORE sensitive by LOWERING the sensitivity threshold (e.g., from 5.0 mV down to 2.0 mV), while checking for lead dislodgement, myocardial infarction at the lead tip, fibrosis, or magnet interference.",
    "incorrectOptionExplanations": {
      "0": "Oversensing causes PAUSES (inappropriate inhibition of pacing due to misinterpreting noise/T waves/myopotentials as R waves), not extra inappropriate pacing spikes.",
      "1": "Failure to capture shows pacing spikes NOT followed by a depolarisation outside the myocardial refractory period; here spikes capture when outside refractoriness.",
      "2": "Hysteresis allows a slower intrinsic rate before pacing initiates, never firing pacing spikes onto intrinsic T waves.",
      "3": "End-of-life battery depletion does not produce asynchronous competitive spikes during sinus rhythm."
    },
    "pathophysiology": "When pacing spikes fire inappropriately during an intrinsic rhythm faster than the lower rate limit (e.g., falling on T waves or immediately after intrinsic QRS complexes without being inhibited), the pacemaker is failing to \"see\" the native ventricular depolarisation — this is UNDERSENSING. Because a higher mV sensitivity number means a taller signal is needed to be detected (LESS sensitive), fixing undersensing requires making the pacemaker MORE sensitive by LOWERING the sensitivity threshold (e.g., from 5.0 mV down to 2.0 mV), while checking for lead dislodgement, myocardial infarction at the lead tip, fibrosis, or magnet interference.",
    "clinicalReasoning": "Differentiate pacemaker undersensing from oversensing and failure to capture, and adjust sensitivity thresholds correctly. Pacemaker troubleshooting golden rule: Undersensing = \"too many spikes\" (device is blind -> LOWER the mV number to make it MORE sensitive); Oversensing = \"too few spikes / pauses\" (device sees ghosts -> RAISE the mV number to make it LESS sensitive).",
    "clinicalManagementImplications": "Pacemaker troubleshooting golden rule: Undersensing = \"too many spikes\" (device is blind -> LOWER the mV number to make it MORE sensitive); Oversensing = \"too few spikes / pauses\" (device sees ghosts -> RAISE the mV number to make it LESS sensitive). (2021 ESC Pacing Guidelines; 2018 ACC/AHA/HRS Bradycardia Guideline).",
    "examinationPearl": "Pacemaker troubleshooting golden rule: Undersensing = \"too many spikes\" (device is blind -> LOWER the mV number to make it MORE sensitive); Oversensing = \"too few spikes / pauses\" (device sees ghosts -> RAISE the mV number to make it LESS sensitive).",
    "commonExaminationTrap": "Oversensing causes PAUSES (inappropriate inhibition of pacing due to misinterpreting noise/T waves/myopotentials as R waves), not extra inappropriate pacing spikes.",
    "guidelineIds": [
      {
        "id": "esc-2021-pacing-crt"
      },
      {
        "id": "acc-aha-hrs-2018-bradycardia"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1019",
    "batchId": "phase-7a-batch-21",
    "title": "2025 ESC/EACTS versus 2020 ACC/AHA TAVI versus SAVR age threshold comparison",
    "category": "Valvular heart disease",
    "subcategory": "2025 ESC/EACTS versus 2020 ACC/AHA TAVI versus SAVR age threshold comparison",
    "learningObjective": "Compare the 2025 ESC/EACTS (>=70 years) and 2020 ACC/AHA (65–80 years shared decision-making) TAVI versus SAVR age recommendations.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "ESC versus ACC/AHA recommendation comparison",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 71-year-old man with symptomatic severe calcific trileaflet aortic stenosis (AVA 0.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 71-year-old man with symptomatic severe calcific trileaflet aortic stenosis (AVA 0.72 cm2, mean gradient 48 mmHg, LVEF 62%), suitable transfemoral anatomy, no concomitant coronary artery disease or aortopathy, and low surgical risk (STS-PROM 1.5%, EuroSCORE II 1.6%) is reviewed by the multidisciplinary Heart Team. How do the 2025 ESC/EACTS VHD Guidelines compare with the 2020 ACC/AHA VHD Guideline regarding age-guided TAVI versus SAVR selection in low-risk trileaflet severe aortic stenosis?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "2025 ESC/EACTS versus 2020 ACC/AHA TAVI versus SAVR age threshold comparison (2025 ESC/EACTS Guidelines for the management of valvular heart disease; 2020 ACC/AHA VHD Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Both ESC and ACC/AHA strictly prohibit TAVI in all patients younger than 80 years",
      "Under the 2025 ESC/EACTS VHD Guidelines, the age threshold favouring transfemoral TAVI in suitable trileaflet AS was lowered to >=70 years (from >=75 years in 2021) — aligning closely with the 2020 ACC/AHA shared decision-making window of 65–80 years where either TAVI or SAVR is Class I after Heart Team discussion",
      "ACC/AHA recommends SAVR exclusively for all patients aged 65–85 years regardless of anatomy",
      "Both ESC and ACC/AHA recommend mechanical SAVR for all patients aged >70 years",
      "Neither guideline requires multidisciplinary Heart Team evaluation for low-risk aortic stenosis"
    ],
    "correctIndex": 1,
    "correctAnswerExplanation": "Following landmark low-risk long-term TAVI trials (PARTNER 3, Evolut Low Risk, NOTION, DEDICATE), the 2025 ESC/EACTS VHD Guidelines lowered the age cut-off favouring transfemoral TAVI in anatomically suitable trileaflet severe AS from >=75 years (2021) to >=70 years (Class I, Level A), while retaining SAVR preference in younger patients (<70 years) with low surgical risk and long life expectancy. Meanwhile, the 2020 ACC/AHA VHD Guideline places patients aged 65–80 years in a Class I shared decision-making window for either SAVR or transfemoral TAVI (SAVR <65 yrs; TAVI >80 yrs). Multidisciplinary Heart Team assessment remains Class I in both.",
    "incorrectOptionExplanations": {
      "0": "Both guidelines endorse TAVI well below age 80 in suitable patients (ESC >=70 yrs in 2025; ACC/AHA 65–80 yrs shared decision-making).",
      "2": "ACC/AHA gives Class I to EITHER TAVI or SAVR in ages 65–80 years and favours TAVI over 80 years.",
      "3": "Bioprosthetic valves (or TAVI), not mechanical valves, are generally preferred in patients >65–70 years.",
      "4": "Heart Team evaluation is a Class I cornerstone in both ESC and ACC/AHA VHD guidelines."
    },
    "pathophysiology": "Following landmark low-risk long-term TAVI trials (PARTNER 3, Evolut Low Risk, NOTION, DEDICATE), the 2025 ESC/EACTS VHD Guidelines lowered the age cut-off favouring transfemoral TAVI in anatomically suitable trileaflet severe AS from >=75 years (2021) to >=70 years (Class I, Level A), while retaining SAVR preference in younger patients (<70 years) with low surgical risk and long life expectancy. Meanwhile, the 2020 ACC/AHA VHD Guideline places patients aged 65–80 years in a Class I shared decision-making window for either SAVR or transfemoral TAVI (SAVR <65 yrs; TAVI >80 yrs). Multidisciplinary Heart Team assessment remains Class I in both.",
    "clinicalReasoning": "Compare the 2025 ESC/EACTS (>=70 years) and 2020 ACC/AHA (65–80 years shared decision-making) TAVI versus SAVR age recommendations. 2025 ESC/EACTS VHD update lowered the trileaflet transfemoral TAVI age threshold from 75 to >=70 years (after DEDICATE, PARTNER 3, Evolut Low Risk) — bringing ESC closer to ACC/AHA (65–80 years shared decision-making).",
    "clinicalManagementImplications": "2025 ESC/EACTS VHD update lowered the trileaflet transfemoral TAVI age threshold from 75 to >=70 years (after DEDICATE, PARTNER 3, Evolut Low Risk) — bringing ESC closer to ACC/AHA (65–80 years shared decision-making). (2025 ESC/EACTS Guidelines for the management of valvular heart disease; 2020 ACC/AHA VHD Guideline).",
    "examinationPearl": "2025 ESC/EACTS VHD update lowered the trileaflet transfemoral TAVI age threshold from 75 to >=70 years (after DEDICATE, PARTNER 3, Evolut Low Risk) — bringing ESC closer to ACC/AHA (65–80 years shared decision-making).",
    "commonExaminationTrap": "Both guidelines endorse TAVI well below age 80 in suitable patients (ESC >=70 yrs in 2025; ACC/AHA 65–80 yrs shared decision-making).",
    "guidelineIds": [
      {
        "id": "esc-eacts-2025-vhd"
      },
      {
        "id": "acc-aha-2020-vhd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1020",
    "batchId": "phase-7a-batch-21",
    "title": "Percutaneous mitral commissurotomy (PMC) Wilkins score eligibility in rheumatic mitral stenosis",
    "category": "Valvular heart disease",
    "subcategory": "Percutaneous mitral commissurotomy (PMC) Wilkins score eligibility in rheumatic mitral stenosis",
    "learningObjective": "Select percutaneous mitral balloon commissurotomy for symptomatic severe rheumatic mitral stenosis with favourable Wilkins score, absent LA thrombus, and no significant MR.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 41-year-old woman with rheumatic severe mitral stenosis (mitral valve area 1.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 41-year-old woman with rheumatic severe mitral stenosis (mitral valve area 1.1 cm2 by planimetry, mean diastolic transmitral gradient 12 mmHg at HR 72/min) experiences NYHA class III exertional dyspnoea despite metoprolol and furosemide. Transoesophageal echocardiography shows pliable non-calcified mitral leaflets, minimal subvalvular thickening (Wilkins score 6/16), trivial (1+) mitral regurgitation, and NO left atrial appendage thrombus. Which definitive intervention carries a Class I, Level A recommendation?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Percutaneous mitral commissurotomy (PMC) Wilkins score eligibility in rheumatic mitral stenosis (2025 ESC/EACTS VHD Guidelines; 2020 ACC/AHA VHD Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Immediate mechanical mitral valve replacement via median sternotomy",
      "Transcatheter edge-to-edge mitral repair (MitraClip)",
      "Lifelong oral apixaban monotherapy without valve intervention",
      "Percutaneous mitral balloon commissurotomy (PMC / PMBV)",
      "Surgical tricuspid valve replacement alone"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "In symptomatic severe rheumatic mitral stenosis (MVA <=1.5 cm2) with favourable valve morphology (Wilkins score <=8/16: pliable leaflets, minimal calcification/subvalvular fusion), absence of left atrial thrombus on TEE, and no more than mild (<=1+/2+) mitral regurgitation, percutaneous mitral balloon commissurotomy (PMC / PMBV) is the Class I, Level A treatment of choice under both ESC/EACTS and ACC/AHA VHD guidelines, avoiding open-heart surgery and prosthetic valve morbidity. Note also that if anticoagulation is required for AF in moderate-to-severe rheumatic MS, warfarin (NOT DOACs — INVICTUS trial) is mandatory.",
    "incorrectOptionExplanations": {
      "0": "Surgical MVR is reserved for unfavourable anatomy (Wilkins >8–10, heavy commissural calcium), persistent LA thrombus, or >=moderate MR.",
      "1": "M-TEER (MitraClip) treats mitral regurgitation, never mitral stenosis (it would catastrophically worsen stenosis!).",
      "2": "Medical therapy does not relieve fixed mechanical obstruction, and DOACs are inferior to VKA in rheumatic mitral stenosis (INVICTUS).",
      "4": "Isolated tricuspid surgery does not relieve severe mitral stenosis."
    },
    "pathophysiology": "In symptomatic severe rheumatic mitral stenosis (MVA <=1.5 cm2) with favourable valve morphology (Wilkins score <=8/16: pliable leaflets, minimal calcification/subvalvular fusion), absence of left atrial thrombus on TEE, and no more than mild (<=1+/2+) mitral regurgitation, percutaneous mitral balloon commissurotomy (PMC / PMBV) is the Class I, Level A treatment of choice under both ESC/EACTS and ACC/AHA VHD guidelines, avoiding open-heart surgery and prosthetic valve morbidity. Note also that if anticoagulation is required for AF in moderate-to-severe rheumatic MS, warfarin (NOT DOACs — INVICTUS trial) is mandatory.",
    "clinicalReasoning": "Select percutaneous mitral balloon commissurotomy for symptomatic severe rheumatic mitral stenosis with favourable Wilkins score, absent LA thrombus, and no significant MR. PMC (balloon valvuloplasty) prerequisites in severe rheumatic MS (MVA <=1.5 cm2): Favourable morphology (Wilkins <=8), NO LA thrombus on TEE, and NO >mild MR.",
    "clinicalManagementImplications": "PMC (balloon valvuloplasty) prerequisites in severe rheumatic MS (MVA <=1.5 cm2): Favourable morphology (Wilkins <=8), NO LA thrombus on TEE, and NO >mild MR. (2025 ESC/EACTS VHD Guidelines; 2020 ACC/AHA VHD Guideline).",
    "examinationPearl": "PMC (balloon valvuloplasty) prerequisites in severe rheumatic MS (MVA <=1.5 cm2): Favourable morphology (Wilkins <=8), NO LA thrombus on TEE, and NO >mild MR.",
    "commonExaminationTrap": "Surgical MVR is reserved for unfavourable anatomy (Wilkins >8–10, heavy commissural calcium), persistent LA thrombus, or >=moderate MR.",
    "guidelineIds": [
      {
        "id": "esc-eacts-2025-vhd"
      },
      {
        "id": "acc-aha-2020-vhd"
      },
      {
        "id": "eae-ase-2009-valve-stenosis"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1021",
    "batchId": "phase-7a-batch-21",
    "title": "Pressure half-time (PHT) calculation of mitral valve area and pitfalls in severe AR",
    "category": "Echocardiography principles",
    "subcategory": "Pressure half-time (PHT) calculation of mitral valve area and pitfalls in severe AR",
    "learningObjective": "Calculate MVA via 220/PHT and recognise that concomitant severe AR shortens PHT and falsely overestimates MVA.",
    "difficulty": "Advanced",
    "questionType": "Clinical calculation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 90,
    "patientDemographics": "During transthoracic echocardiography in a 52-year-old woman with rheumatic mitral stenosis, continuous-wave Doppler across the mitral valve shows a deceleration time of 640 ms, corresponding to a pressure half-time (PHT) of 185 ms (0.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "During transthoracic echocardiography in a 52-year-old woman with rheumatic mitral stenosis, continuous-wave Doppler across the mitral valve shows a deceleration time of 640 ms, corresponding to a pressure half-time (PHT) of 185 ms (0.29 x deceleration time). However, colour Doppler also reveals concomitant severe aortic regurgitation directed along the anterior mitral leaflet. What is the PHT-derived mitral valve area, and how does concomitant severe aortic regurgitation bias the PHT method?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Pressure half-time (PHT) calculation of mitral valve area and pitfalls in severe AR (EAE/ASE Recommendations for Clinical Practice on Valve Stenosis Assessment)",
        "abnormal": true
      }
    ],
    "options": [
      "1.19 cm2; concomitant severe aortic regurgitation rapidly raises LV diastolic pressure, shortening PHT and leading to OVERESTIMATION of true mitral valve area (making MS appear less severe than it truly is)",
      "1.19 cm2; concomitant severe aortic regurgitation prolongs PHT and severely underestimates mitral valve area",
      "2.45 cm2; severe aortic regurgitation has zero effect on transmitral pressure half-time",
      "0.85 cm2; PHT is the single most accurate method in the presence of severe aortic regurgitation",
      "1.85 cm2; PHT equals deceleration time divided by 220"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Using the Hatle formula, MVA = 220 / PHT = 220 / 185 = 1.19 cm2. However, PHT relies on the assumption that transmitral gradient decay reflects mitral orifice resistance alone. In concomitant moderate-to-severe aortic regurgitation, regurgitant blood rapidly fills the left ventricle from the aorta during diastole, accelerating the rise in LV diastolic pressure and rapidly equalising the LA-to-LV gradient. This artificially SHORTENS the PHT — causing MVA = 220 / PHT to OVERESTIMATE true mitral valve area (underestimating MS severity)! Direct 3D/2D planimetry is therefore mandatory when severe AR coexists (as well as immediately after PMC or with abnormal LV/LA compliance).",
    "incorrectOptionExplanations": {
      "1": "Severe AR shortens (not prolongs) PHT, thereby falsely increasing (overestimating) calculated MVA.",
      "2": "220 / 185 = 1.19 cm2 (not 2.45 cm2), and severe AR strongly invalidates PHT.",
      "3": "Direct 3D/2D planimetry — not PHT — is the reference method when severe AR coexists.",
      "4": "PHT = 0.29 x deceleration time, and MVA = 220 / PHT."
    },
    "pathophysiology": "Using the Hatle formula, MVA = 220 / PHT = 220 / 185 = 1.19 cm2. However, PHT relies on the assumption that transmitral gradient decay reflects mitral orifice resistance alone. In concomitant moderate-to-severe aortic regurgitation, regurgitant blood rapidly fills the left ventricle from the aorta during diastole, accelerating the rise in LV diastolic pressure and rapidly equalising the LA-to-LV gradient. This artificially SHORTENS the PHT — causing MVA = 220 / PHT to OVERESTIMATE true mitral valve area (underestimating MS severity)! Direct 3D/2D planimetry is therefore mandatory when severe AR coexists (as well as immediately after PMC or with abnormal LV/LA compliance).",
    "clinicalReasoning": "Calculate MVA via 220/PHT and recognise that concomitant severe AR shortens PHT and falsely overestimates MVA. MVA = 220 / PHT, but PHT is unreliable in severe AR, stiff LV, large ASD, or immediately post-PMC — in severe AR, LV fills fast from the aorta, shortening PHT and making MS look MILDER than it really is (use 3D planimetry!).",
    "clinicalManagementImplications": "MVA = 220 / PHT, but PHT is unreliable in severe AR, stiff LV, large ASD, or immediately post-PMC — in severe AR, LV fills fast from the aorta, shortening PHT and making MS look MILDER than it really is (use 3D planimetry!). (EAE/ASE Recommendations for Clinical Practice on Valve Stenosis Assessment).",
    "examinationPearl": "MVA = 220 / PHT, but PHT is unreliable in severe AR, stiff LV, large ASD, or immediately post-PMC — in severe AR, LV fills fast from the aorta, shortening PHT and making MS look MILDER than it really is (use 3D planimetry!).",
    "commonExaminationTrap": "Severe AR shortens (not prolongs) PHT, thereby falsely increasing (overestimating) calculated MVA.",
    "guidelineIds": [
      {
        "id": "eae-ase-2009-valve-stenosis"
      },
      {
        "id": "esc-eacts-2025-vhd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1022",
    "batchId": "phase-7a-batch-21",
    "title": "Aortic regurgitation holodiastolic flow reversal in the descending thoracic/abdominal aorta",
    "category": "Echocardiography principles",
    "subcategory": "Aortic regurgitation holodiastolic flow reversal in the descending thoracic/abdominal aorta",
    "learningObjective": "Use holodiastolic flow reversal in the descending thoracic and abdominal aorta as a high-specificity Doppler marker of severe aortic regurgitation.",
    "difficulty": "Advanced",
    "questionType": "Echocardiography interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 63-year-old man with a bicuspid aortic valve undergoes transthoracic echocardiography for suspected severe aortic regurgitation.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 63-year-old man with a bicuspid aortic valve undergoes transthoracic echocardiography for suspected severe aortic regurgitation. Parasternal windows are limited by obesity, making vena contracta width difficult to measure accurately. However, pulsed-wave Doppler sampled in the proximal descending thoracic aorta (suprasternal notch view) and proximal abdominal aorta (subcostal view) demonstrates prominent holodiastolic flow reversal with an end-diastolic reversal velocity of 26 cm/s. Which diagnostic conclusion is strongly supported by holodiastolic flow reversal in the descending thoracic and abdominal aorta (end-diastolic velocity >=20 cm/s)?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Aortic regurgitation holodiastolic flow reversal in the descending thoracic/abdominal aorta (2017 ASE Recommendations for Noninvasive Evaluation of Native Valvular Regurgitation)",
        "abnormal": true
      }
    ],
    "options": [
      "Mild physiological aortic regurgitation seen in normal elderly subjects",
      "Severe chronic aortic stenosis without regurgitation",
      "Isolated mitral annular calcification",
      "Pulmonary embolism causing reversed venous return",
      "Severe aortic regurgitation (a specific haemodynamic hallmark of large diastolic regurgitant runoff, provided non-valvular runoff shunts such as PDA or large AV fistula are excluded)"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Holodiastolic flow reversal in the descending thoracic aorta with end-diastolic velocity >=20 cm/s (and especially extending into the abdominal aorta) is one of the most specific, view-independent Doppler signs of severe aortic regurgitation (reflecting large backward diastolic runoff into the left ventricle), once rare extracardiac aortic runoff lesions (patent ductus arteriosus, large arteriovenous fistula, aortic dissection) are excluded.",
    "incorrectOptionExplanations": {
      "0": "Brief early-diastolic flow reversal can be normal in young elastic aortas, whereas HOLODIASTOLIC reversal with end-diastolic velocity >=20 cm/s (and abdominal aortic reversal) specifically indicates severe AR.",
      "1": "Aortic stenosis is a systolic obstruction and does not produce holodiastolic aortic flow reversal.",
      "2": "Holodiastolic flow reversal in the abdominal aorta is a high-specificity sign of severe AR, not a normal variant.",
      "3": "Pulmonary embolism affects pulmonary arterial/venous haemodynamics, not descending systemic aortic diastolic runoff."
    },
    "pathophysiology": "Holodiastolic flow reversal in the descending thoracic aorta with end-diastolic velocity >=20 cm/s (and especially extending into the abdominal aorta) is one of the most specific, view-independent Doppler signs of severe aortic regurgitation (reflecting large backward diastolic runoff into the left ventricle), once rare extracardiac aortic runoff lesions (patent ductus arteriosus, large arteriovenous fistula, aortic dissection) are excluded.",
    "clinicalReasoning": "Use holodiastolic flow reversal in the descending thoracic and abdominal aorta as a high-specificity Doppler marker of severe aortic regurgitation. When parasternal colour jets are eccentric or shadowed in AR, always interrogate the suprasternal descending aorta and subcostal abdominal aorta — holodiastolic flow reversal (end-diastolic velocity >=20 cm/s) confirms severe AR.",
    "clinicalManagementImplications": "When parasternal colour jets are eccentric or shadowed in AR, always interrogate the suprasternal descending aorta and subcostal abdominal aorta — holodiastolic flow reversal (end-diastolic velocity >=20 cm/s) confirms severe AR. (2017 ASE Recommendations for Noninvasive Evaluation of Native Valvular Regurgitation).",
    "examinationPearl": "When parasternal colour jets are eccentric or shadowed in AR, always interrogate the suprasternal descending aorta and subcostal abdominal aorta — holodiastolic flow reversal (end-diastolic velocity >=20 cm/s) confirms severe AR.",
    "commonExaminationTrap": "Brief early-diastolic flow reversal can be normal in young elastic aortas, whereas HOLODIASTOLIC reversal with end-diastolic velocity >=20 cm/s (and abdominal aortic reversal) specifically indicates severe AR.",
    "guidelineIds": [
      {
        "id": "ase-2017-native-regurgitation"
      },
      {
        "id": "esc-eacts-2025-vhd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1023",
    "batchId": "phase-7a-batch-21",
    "title": "Global longitudinal strain (GLS) apical sparing pattern and subclinical cardiotoxicity",
    "category": "Echocardiography principles",
    "subcategory": "Global longitudinal strain (GLS) apical sparing pattern and subclinical cardiotoxicity",
    "learningObjective": "Calculate relative GLS decline (>15% threshold) to diagnose mild subclinical CTRCD before LVEF drops.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Echocardiography interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 57-year-old woman receiving epirubicin-based anthracycline chemotherapy for breast cancer undergoes serial 2D speckle-tracking echocardiography.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 57-year-old woman receiving epirubicin-based anthracycline chemotherapy for breast cancer undergoes serial 2D speckle-tracking echocardiography. Before chemotherapy, her 3D LVEF was 63% and global longitudinal strain (GLS) was -21.0%. After completing her fourth cycle, she remains asymptomatic with normal 3D LVEF (58%), but her GLS has declined to -16.8% (a 20% relative reduction from baseline) and high-sensitivity troponin I has risen above the 99th percentile. How is this relative GLS drop of >=15% with preserved LVEF classified under the 2022 ESC Cardio-Oncology and EACVI/ASE Strain Guidelines, and what action is recommended?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Global longitudinal strain (GLS) apical sparing pattern and subclinical cardiotoxicity (2022 ESC Cardio-Oncology Guidelines; 2015 EACVI/ASE Strain Standardization Consensus)",
        "abnormal": true
      }
    ],
    "options": [
      "Normal measurement noise requiring no clinical action because LVEF remains >=50%",
      "Severe irreversible end-stage heart failure requiring immediate transplant listing",
      "Technical artefact caused by using 3D LVEF instead of M-mode fractional shortening",
      "Mild asymptomatic cancer therapy-related cardiac dysfunction (subclinical myocardial injury: >15% relative GLS drop from baseline +/- troponin rise despite preserved LVEF >=50%); initiate cardioprotective therapy (ACEi/ARB and/or beta-blocker) and closely monitor while continuing cancer therapy",
      "Pathognomonic of wild-type ATTR cardiac amyloidosis"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Under the 2022 ESC Cardio-Oncology Guidelines and EACVI/ASE Strain Standardisation Task Force, a relative percentage drop in global longitudinal strain (GLS) of >15% from baseline (here [21.0 - 16.8] / 21.0 = 20% relative decline — note: relative %, NOT absolute percentage points!) and/or a new rise in cardiac biomarkers with preserved LVEF >=50% defines MILD asymptomatic cancer therapy-related cardiac dysfunction (CTRCD). GLS detects subclinical longitudinal subendocardial fibre injury weeks to months before LVEF declines, prompting cardioprotective therapy (ACEi/ARB +/- beta-blocker) and heightened surveillance without prematurely halting cancer treatment.",
    "incorrectOptionExplanations": {
      "0": "A 20% relative reduction in GLS (>15% threshold) paired with troponin elevation represents true subclinical cardiotoxicity, not normal variability.",
      "1": "Preserved LVEF (58%) in an asymptomatic patient is mild subclinical CTRCD, not end-stage heart failure.",
      "2": "3D LVEF and 2D speckle-tracking GLS are the preferred gold-standard reproducible echo modalities for cardio-oncology surveillance (superior to M-mode).",
      "4": "Diffuse GLS decline during anthracycline chemotherapy reflects anthracycline subclinical cardiotoxicity, not ATTR amyloidosis (which displays focal basal-to-mid impairment with preserved apex)."
    },
    "pathophysiology": "Under the 2022 ESC Cardio-Oncology Guidelines and EACVI/ASE Strain Standardisation Task Force, a relative percentage drop in global longitudinal strain (GLS) of >15% from baseline (here [21.0 - 16.8] / 21.0 = 20% relative decline — note: relative %, NOT absolute percentage points!) and/or a new rise in cardiac biomarkers with preserved LVEF >=50% defines MILD asymptomatic cancer therapy-related cardiac dysfunction (CTRCD). GLS detects subclinical longitudinal subendocardial fibre injury weeks to months before LVEF declines, prompting cardioprotective therapy (ACEi/ARB +/- beta-blocker) and heightened surveillance without prematurely halting cancer treatment.",
    "clinicalReasoning": "Calculate relative GLS decline (>15% threshold) to diagnose mild subclinical CTRCD before LVEF drops. Cardio-oncology GLS cut-off is a >15% RELATIVE reduction from baseline (e.g., -21% -> -16.8% is a 20% relative drop, NOT a 4.2% drop!) — always use the same vendor/software for serial GLS.",
    "clinicalManagementImplications": "Cardio-oncology GLS cut-off is a >15% RELATIVE reduction from baseline (e.g., -21% -> -16.8% is a 20% relative drop, NOT a 4.2% drop!) — always use the same vendor/software for serial GLS. (2022 ESC Cardio-Oncology Guidelines; 2015 EACVI/ASE Strain Standardization Consensus).",
    "examinationPearl": "Cardio-oncology GLS cut-off is a >15% RELATIVE reduction from baseline (e.g., -21% -> -16.8% is a 20% relative drop, NOT a 4.2% drop!) — always use the same vendor/software for serial GLS.",
    "commonExaminationTrap": "A 20% relative reduction in GLS (>15% threshold) paired with troponin elevation represents true subclinical cardiotoxicity, not normal variability.",
    "guidelineIds": [
      {
        "id": "esc-2022-cardio-oncology"
      },
      {
        "id": "eacvi-ase-2015-strain-standardization"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1024",
    "batchId": "phase-7a-batch-21",
    "title": "Gadolinium-based contrast agent (GBCA) safety in severe CKD (Group II macrocyclic agents)",
    "category": "Advanced cardiac imaging",
    "subcategory": "Gadolinium-based contrast agent (GBCA) safety in severe CKD (Group II macrocyclic agents)",
    "learningObjective": "Apply the 2021 ACR-NKF consensus permitting Group II macrocyclic GBCAs in severe CKD when contrast CMR is clinically indicated.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Guideline indication",
    "guidelineFramework": "ACC/AHA",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 64-year-old man with Stage 5 chronic kidney disease (eGFR 12 mL/min/1.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 64-year-old man with Stage 5 chronic kidney disease (eGFR 12 mL/min/1.73m2, not yet on dialysis) has unexplained left ventricular hypertrophy and recurrent ventricular tachycardia. His cardiologist requests a contrast-enhanced cardiac MRI with late gadolinium enhancement to differentiate cardiac sarcoidosis, amyloidosis, and ischaemic scar. According to the 2021 ACR and National Kidney Foundation (ACR-NKF) Consensus Statement on intravenous gadolinium-based contrast media in kidney disease, how should GBCA administration be approached?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Gadolinium-based contrast agent (GBCA) safety in severe CKD (Group II macrocyclic agents) (2021 ACR-NKF Consensus Statements on Use of Intravenous Gadolinium-Based Contrast Media in Patients with Kidney Disease)",
        "abnormal": true
      }
    ],
    "options": [
      "All gadolinium-based contrast agents carry a 50% risk of nephrogenic systemic fibrosis (NSF) and are strictly prohibited in every CKD Stage 4–5 patient",
      "Administer a linear Group I gadolinium agent (gadodiamide) at triple dose to maximise myocardial scar brightness",
      "The risk of nephrogenic systemic fibrosis with modern Group II macrocyclic GBCAs (e.g., gadobutrol, gadoterate meglumine, gadoteridol) is extraordinarily low (<0.07%); standard-dose Group II GBCA should NOT be withheld when clinically necessary for high-impact diagnosis, and routine prophylactic haemodialysis solely to prevent NSF is NOT required",
      "Administer 100 mL of iodinated CT contrast immediately before MRI to chelate free gadolinium",
      "Require mandatory emergency haemodialysis within 1 hour of Group II GBCA in every non-dialysis CKD patient"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "The 2021 ACR-NKF Consensus Statement fundamentally updated renal safety policy for cardiac MRI: nearly all historical cases of nephrogenic systemic fibrosis (NSF) occurred with unstable linear Group I agents (gadodiamide, gadopentetate, gadoversetamide), which are contraindicated in severe CKD. By contrast, macrocyclic / high-stability Group II agents (gadobutrol, gadoterate meglumine, gadoteridol, gadobenate) exhibit an extraordinarily low risk of NSF (<0.07% across >4,900 CKD 4–5 exposures). When contrast-enhanced CMR provides crucial clinical information, standard-dose Group II GBCA may be administered safely without withholding necessary imaging and without initiating unindicated haemodialysis.",
    "incorrectOptionExplanations": {
      "0": "That outdated prohibition applies to linear Group I GBCAs, NOT modern macrocyclic Group II GBCAs.",
      "1": "Linear Group I agents (gadodiamide) are strictly contraindicated in severe CKD due to high NSF risk.",
      "3": "Iodinated contrast does not chelate gadolinium and carries acute kidney injury risk.",
      "4": "Initiating dialysis solely after Group II GBCA carries catheter/procedural hazards far exceeding the negligible NSF risk (patients already on chronic HD can simply undergo scheduled HD as convenient)."
    },
    "pathophysiology": "The 2021 ACR-NKF Consensus Statement fundamentally updated renal safety policy for cardiac MRI: nearly all historical cases of nephrogenic systemic fibrosis (NSF) occurred with unstable linear Group I agents (gadodiamide, gadopentetate, gadoversetamide), which are contraindicated in severe CKD. By contrast, macrocyclic / high-stability Group II agents (gadobutrol, gadoterate meglumine, gadoteridol, gadobenate) exhibit an extraordinarily low risk of NSF (<0.07% across >4,900 CKD 4–5 exposures). When contrast-enhanced CMR provides crucial clinical information, standard-dose Group II GBCA may be administered safely without withholding necessary imaging and without initiating unindicated haemodialysis.",
    "clinicalReasoning": "Apply the 2021 ACR-NKF consensus permitting Group II macrocyclic GBCAs in severe CKD when contrast CMR is clinically indicated. Never deny a high-impact contrast CMR in Stage 4–5 CKD out of outdated NSF fear — avoid linear Group I agents, use a standard-dose macrocyclic Group II agent (gadobutrol/gadoterate), and skip prophylactic dialysis!",
    "clinicalManagementImplications": "Never deny a high-impact contrast CMR in Stage 4–5 CKD out of outdated NSF fear — avoid linear Group I agents, use a standard-dose macrocyclic Group II agent (gadobutrol/gadoterate), and skip prophylactic dialysis! (2021 ACR-NKF Consensus Statements on Use of Intravenous Gadolinium-Based Contrast Media in Patients with Kidney Disease).",
    "examinationPearl": "Never deny a high-impact contrast CMR in Stage 4–5 CKD out of outdated NSF fear — avoid linear Group I agents, use a standard-dose macrocyclic Group II agent (gadobutrol/gadoterate), and skip prophylactic dialysis!",
    "commonExaminationTrap": "That outdated prohibition applies to linear Group I GBCAs, NOT modern macrocyclic Group II GBCAs.",
    "guidelineIds": [
      {
        "id": "acr-nkf-2021-gbca-kidney"
      },
      {
        "id": "scmr-2020-standardized-protocols"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1025",
    "batchId": "phase-7a-batch-21",
    "title": "Fractional flow reserve (FFR) versus non-hyperaemic pressure ratios (iFR / RFR / dPR) cut-offs",
    "category": "Interventional cardiology",
    "subcategory": "Fractional flow reserve (FFR) versus non-hyperaemic pressure ratios (iFR / RFR / dPR) cut-offs",
    "learningObjective": "Apply standard invasive coronary physiology cut-offs (FFR <=0.80 and iFR/NHPR <=0.89) to guide PCI decisions.",
    "difficulty": "Advanced",
    "questionType": "Investigation interpretation",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 62-year-old man with chronic exertional angina undergoes coronary angiography revealing an angiographically intermediate (60%) focal stenosis in the mid-LAD.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 62-year-old man with chronic exertional angina undergoes coronary angiography revealing an angiographically intermediate (60%) focal stenosis in the mid-LAD. Resting full-cycle/wave-free non-hyperaemic pressure ratio (iFR) is measured at 0.86, and following intravenous adenosine hyperaemia (140 mcg/kg/min), fractional flow reserve (FFR) is measured at 0.76. Which physiological thresholds define haemodynamically significant flow-limiting coronary stenosis requiring revascularisation (Class I in FAME / DEFINE-FLAIR / iFR-SWEDEHEART)?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Fractional flow reserve (FFR) versus non-hyperaemic pressure ratios (iFR / RFR / dPR) cut-offs (2024 ESC CCS Guidelines; 2021 ACC/AHA/SCAI Revascularization Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "FFR <=0.90 and iFR <=0.95",
      "FFR <=0.70 and iFR <=0.80",
      "FFR >=0.80 and iFR >=0.89",
      "FFR <=0.50 only; non-hyperaemic ratios are invalid in the LAD",
      "FFR <=0.80 and iFR (or equivalent resting NHPR) <=0.89 — both values here (FFR 0.76 and iFR 0.86) concordantly confirm haemodynamically significant ischaemia warranting PCI"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "In invasive coronary physiology (FAME, FAME 2, DEFINE-FLAIR, iFR-SWEDEHEART, 2024 ESC CCS, and 2021 ACC/AHA/SCAI Revascularisation Guidelines), the validated ischaemic thresholds indicating haemodynamically significant epicardial stenosis are hyperaemic FFR <=0.80 and resting non-hyperaemic pressure ratio (iFR, RFR, dPR) <=0.89. Deferring PCI when FFR >0.80 or iFR >0.89 is safe and reduces unnecessary stenting; here both FFR (0.76 <=0.80) and iFR (0.86 <=0.89) concordantly confirm flow-limiting stenosis.",
    "incorrectOptionExplanations": {
      "0": "0.90 and 0.95 are well above the ischaemic thresholds and represent non-flow-limiting lesions.",
      "1": "0.70 and 0.80 are overly strict and would miss genuinely flow-limiting lesions between 0.71–0.80 (FFR) and 0.81–0.89 (iFR).",
      "2": "Values GREATER than 0.80 (FFR) and 0.89 (iFR) indicate ABSENCE of flow limitation (defer PCI).",
      "3": "Both FFR and iFR are fully validated in the LAD (and across all epicardial vessels)."
    },
    "pathophysiology": "In invasive coronary physiology (FAME, FAME 2, DEFINE-FLAIR, iFR-SWEDEHEART, 2024 ESC CCS, and 2021 ACC/AHA/SCAI Revascularisation Guidelines), the validated ischaemic thresholds indicating haemodynamically significant epicardial stenosis are hyperaemic FFR <=0.80 and resting non-hyperaemic pressure ratio (iFR, RFR, dPR) <=0.89. Deferring PCI when FFR >0.80 or iFR >0.89 is safe and reduces unnecessary stenting; here both FFR (0.76 <=0.80) and iFR (0.86 <=0.89) concordantly confirm flow-limiting stenosis.",
    "clinicalReasoning": "Apply standard invasive coronary physiology cut-offs (FFR <=0.80 and iFR/NHPR <=0.89) to guide PCI decisions. Coronary physiology cut-offs to memorise: Hyperaemic FFR <=0.80 and resting iFR/RFR/dPR <=0.89 = haemodynamically significant (stent); above cut-offs = safely defer!",
    "clinicalManagementImplications": "Coronary physiology cut-offs to memorise: Hyperaemic FFR <=0.80 and resting iFR/RFR/dPR <=0.89 = haemodynamically significant (stent); above cut-offs = safely defer! (2024 ESC CCS Guidelines; 2021 ACC/AHA/SCAI Revascularization Guideline).",
    "examinationPearl": "Coronary physiology cut-offs to memorise: Hyperaemic FFR <=0.80 and resting iFR/RFR/dPR <=0.89 = haemodynamically significant (stent); above cut-offs = safely defer!",
    "commonExaminationTrap": "0.90 and 0.95 are well above the ischaemic thresholds and represent non-flow-limiting lesions.",
    "guidelineIds": [
      {
        "id": "esc-2024-ccs"
      },
      {
        "id": "acc-aha-scai-2021-revasc"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1026",
    "batchId": "phase-7a-batch-21",
    "title": "Mechanisms of drug-eluting stent thrombosis and restenosis on OCT",
    "category": "Interventional cardiology",
    "subcategory": "Mechanisms of drug-eluting stent thrombosis and restenosis on OCT",
    "learningObjective": "Recognise in-stent neoatherosclerosis with plaque rupture on OCT as a primary mechanism of very late drug-eluting stent thrombosis.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Investigation interpretation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 65-year-old man presents with an acute anterior STEMI 5 years after implantation of a second-generation drug-eluting stent in the proximal LAD (very late stent thrombosis).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 65-year-old man presents with an acute anterior STEMI 5 years after implantation of a second-generation drug-eluting stent in the proximal LAD (very late stent thrombosis). After restoring TIMI 3 flow with thrombus aspiration, optical coherence tomography (OCT) shows lipid-rich calcified plaque with thin-cap fibroatheroma rupture INSIDE the previously stented segment alongside well-expanded stent struts. Which distinct vascular pathology within an old stent is demonstrated on OCT, and what is the primary management implication?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Mechanisms of drug-eluting stent thrombosis and restenosis on OCT (2019 EAPCI Expert Consensus Document on Clinical Use of Intracoronary Imaging Part 2: ACS & Stent Failure)",
        "abnormal": true
      }
    ],
    "options": [
      "In-stent neoatherosclerosis with intra-stent plaque rupture (a leading cause of very late stent thrombosis >1 year post-DES); requires intravascular imaging-guided lesion treatment (repeat DES or drug-coated balloon after optimal preparation) PLUS aggressive lifelong lipid-lowering/secondary prevention",
      "Acute mechanical stent fracture solely due to insufficient balloon inflation at day 1",
      "Hypersensitivity eosinophilic Kounis syndrome requiring no lipid-lowering therapy",
      "Benign physiological endothelialisation requiring immediate cessation of all antiplatelet drugs",
      "Guidewire-induced pseudolesion artefact"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Very late stent thrombosis (>1 year after DES implantation) has two dominant mechanisms revealed by high-resolution OCT: (1) uncovered/malapposed struts (often from late acquired positive remodelling) and (2) accelerated in-stent NEOATHEROSCLEROSIS — formation of lipid-rich foamy macrophage neointima and thin-cap fibroatheroma inside the stent that ruptures exactly like native vulnerable plaque! Per the EAPCI Intracoronary Imaging Part 2 Consensus, OCT is the gold-standard modality to diagnose stent failure mechanisms, guiding both mechanical correction and aggressive systemic LDL-C/risk-factor modification.",
    "incorrectOptionExplanations": {
      "1": "The stent struts here are explicitly well-expanded without fracture; the culprit is intra-stent lipid plaque rupture.",
      "2": "Kounis syndrome is allergic coronary vasospasm/thrombosis, not lipid-rich TCFA neoatherosclerotic plaque rupture.",
      "3": "Physiological neointimal healing appears homogeneous and bright on OCT without lipid pool or fibrous cap rupture.",
      "4": "Intracoronary lipid-rich plaque rupture on OCT represents true atherothrombosis, not wire artefact."
    },
    "pathophysiology": "Very late stent thrombosis (>1 year after DES implantation) has two dominant mechanisms revealed by high-resolution OCT: (1) uncovered/malapposed struts (often from late acquired positive remodelling) and (2) accelerated in-stent NEOATHEROSCLEROSIS — formation of lipid-rich foamy macrophage neointima and thin-cap fibroatheroma inside the stent that ruptures exactly like native vulnerable plaque! Per the EAPCI Intracoronary Imaging Part 2 Consensus, OCT is the gold-standard modality to diagnose stent failure mechanisms, guiding both mechanical correction and aggressive systemic LDL-C/risk-factor modification.",
    "clinicalReasoning": "Recognise in-stent neoatherosclerosis with plaque rupture on OCT as a primary mechanism of very late drug-eluting stent thrombosis. In stent failure (ISR or stent thrombosis), ALWAYS perform intracoronary imaging (OCT/IVUS) to find the mechanism: under-expansion, malapposition, uncovered struts, or ruptured in-stent neoatherosclerosis!",
    "clinicalManagementImplications": "In stent failure (ISR or stent thrombosis), ALWAYS perform intracoronary imaging (OCT/IVUS) to find the mechanism: under-expansion, malapposition, uncovered struts, or ruptured in-stent neoatherosclerosis! (2019 EAPCI Expert Consensus Document on Clinical Use of Intracoronary Imaging Part 2: ACS & Stent Failure).",
    "examinationPearl": "In stent failure (ISR or stent thrombosis), ALWAYS perform intracoronary imaging (OCT/IVUS) to find the mechanism: under-expansion, malapposition, uncovered struts, or ruptured in-stent neoatherosclerosis!",
    "commonExaminationTrap": "The stent struts here are explicitly well-expanded without fracture; the culprit is intra-stent lipid plaque rupture.",
    "guidelineIds": [
      {
        "id": "eapci-2019-intracoronary-imaging-p2"
      },
      {
        "id": "esc-2023-acs"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1027",
    "batchId": "phase-7a-batch-21",
    "title": "Preventing contrast-associated acute kidney injury (CA-AKI) during coronary angiography",
    "category": "Interventional cardiology",
    "subcategory": "Preventing contrast-associated acute kidney injury (CA-AKI) during coronary angiography",
    "learningObjective": "Apply Class I CA-AKI prevention (isotonic saline hydration, contrast volume minimisation, low/iso-osmolar contrast) and avoid ineffective NAC/bicarbonate protocols.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate immediate management",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 74-year-old man with diabetic chronic kidney disease (eGFR 26 mL/min/1.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 74-year-old man with diabetic chronic kidney disease (eGFR 26 mL/min/1.73m2) and preserved LVEF (58%) requires diagnostic coronary angiography and likely PCI for high-risk NSTEMI. He is euvolaemic with normal filling pressures. Which evidence-based preventive protocol holds a Class I recommendation for reducing contrast-associated acute kidney injury (CA-AKI) during coronary angiography/PCI?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Preventing contrast-associated acute kidney injury (CA-AKI) during coronary angiography (2021 ACC/AHA/SCAI Revascularization Guideline; 2024 ACR Manual on Contrast Media; PRESERVE Trial)",
        "abnormal": true
      }
    ],
    "options": [
      "Routine oral N-acetylcysteine plus intravenous sodium bicarbonate as superior to normal saline",
      "Prophylactic haemodialysis immediately after angiography in all non-dialysis CKD patients",
      "Aggressive intravenous furosemide bolus immediately before contrast injection to induce dehydration",
      "Peri-procedural isotonic crystalloid hydration (0.9% normal saline, guided by volume status/LVEDP), minimising total contrast volume (e.g., targeting contrast volume / eGFR ratio <2–3 using ultra-low-contrast techniques and IVUS), and using low-osmolar or iso-osmolar contrast media",
      "Routine intravenous mannitol and dopamine infusion during PCI"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "In the landmark PRESERVE trial (5,177 high-risk CKD patients), neither intravenous sodium bicarbonate nor oral N-acetylcysteine showed ANY benefit over standard isotonic 0.9% normal saline in preventing death, dialysis, or persistent kidney injury! Consequently, ESC, ACC/AHA/SCAI, and ACR (2024) guidelines designate ONLY three Class I pillars for CA-AKI prevention: (1) adequate isotonic crystalloid hydration (0.9% NaCl, tailored to LVEDP/volume status as in POSEIDON), (2) strict contrast volume minimisation (ultra-low contrast protocols, biplane, IVUS guidance; keeping contrast volume / eGFR <3.7, ideally <2), and (3) low-osmolar or iso-osmolar non-ionic contrast media (avoiding nephrotoxins like NSAIDs).",
    "incorrectOptionExplanations": {
      "0": "PRESERVE definitively disproved superiority of sodium bicarbonate and N-acetylcysteine over isotonic saline.",
      "1": "Prophylactic post-contrast haemodialysis does NOT prevent CA-AKI and may worsen renal outcomes.",
      "2": "Dehydration via loop diuretics increases intratubular contrast viscosity and markedly worsens CA-AKI.",
      "4": "Mannitol and dopamine have no benefit and can worsen renal ischaemia."
    },
    "pathophysiology": "In the landmark PRESERVE trial (5,177 high-risk CKD patients), neither intravenous sodium bicarbonate nor oral N-acetylcysteine showed ANY benefit over standard isotonic 0.9% normal saline in preventing death, dialysis, or persistent kidney injury! Consequently, ESC, ACC/AHA/SCAI, and ACR (2024) guidelines designate ONLY three Class I pillars for CA-AKI prevention: (1) adequate isotonic crystalloid hydration (0.9% NaCl, tailored to LVEDP/volume status as in POSEIDON), (2) strict contrast volume minimisation (ultra-low contrast protocols, biplane, IVUS guidance; keeping contrast volume / eGFR <3.7, ideally <2), and (3) low-osmolar or iso-osmolar non-ionic contrast media (avoiding nephrotoxins like NSAIDs).",
    "clinicalReasoning": "Apply Class I CA-AKI prevention (isotonic saline hydration, contrast volume minimisation, low/iso-osmolar contrast) and avoid ineffective NAC/bicarbonate protocols. PRESERVE settled CA-AKI prophylaxis: skip N-acetylcysteine and bicarbonate — focus on isotonic saline (guided by LVEDP/volume), ultra-low contrast volume (<2–3x eGFR), and low/iso-osmolar contrast!",
    "clinicalManagementImplications": "PRESERVE settled CA-AKI prophylaxis: skip N-acetylcysteine and bicarbonate — focus on isotonic saline (guided by LVEDP/volume), ultra-low contrast volume (<2–3x eGFR), and low/iso-osmolar contrast! (2021 ACC/AHA/SCAI Revascularization Guideline; 2024 ACR Manual on Contrast Media; PRESERVE Trial).",
    "examinationPearl": "PRESERVE settled CA-AKI prophylaxis: skip N-acetylcysteine and bicarbonate — focus on isotonic saline (guided by LVEDP/volume), ultra-low contrast volume (<2–3x eGFR), and low/iso-osmolar contrast!",
    "commonExaminationTrap": "PRESERVE definitively disproved superiority of sodium bicarbonate and N-acetylcysteine over isotonic saline.",
    "guidelineIds": [
      {
        "id": "acc-aha-scai-2021-revasc"
      },
      {
        "id": "acr-2024-contrast-media-safety"
      },
      {
        "id": "esc-2023-acs"
      }
    ]
  }),
];
