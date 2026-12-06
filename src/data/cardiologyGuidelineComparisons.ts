import type { CardiologyGuidelineComparison } from '../types/cardiology.ts';
import { CARDIOLOGY_GUIDELINES_VERIFIED_DATE } from './cardiologyGuidelinesRegistry.ts';
import { PHASE6_ADDITIONAL_COMPARISONS } from './cardiologyComparisonsPhase6Expansion.ts';

/**
 * Structured ESC vs ACC/AHA Comparison Engine Registry (Phases 2–6: 50 comparisons).
 * Explicitly highlights areas of genuine agreement and notes where no comparable counterpart exists.
 * Recommendation classes / levels are included only where verified from official sources.
 */
const BASE_CARDIOLOGY_GUIDELINE_COMPARISONS: readonly CardiologyGuidelineComparison[] = [
  {
    id: 'cmp-af-anticoagulation',
    topicTitle: 'Atrial Fibrillation & Oral Anticoagulation Strategy',
    categories: ['Arrhythmias', 'Cardiovascular pharmacology'],
    escGuidelineId: 'esc-2024-af',
    escPublicationYear: 2024,
    escRecommendation:
      'Organises care around AF-CARE; recommends DOACs over VKAs in eligible patients and initiates OAC based on non-sex-specific CHA2DS2-VA (recommended at ≥2, considered at 1) regardless of AF pattern (paroxysmal vs persistent).',
    accAhaGuidelineId: 'acc-aha-2023-af',
    accAhaPublicationYear: 2023,
    accAhaRecommendation:
      'Frames AF in Stages 1–4; recommends DOACs over warfarin for eligible patients when estimated annual stroke risk is ≥2% (typically CHA2DS2-VASc ≥2 men / ≥3 women) and consideration when 1–2% (1 men / 2 women).',
    clinicalDifferences:
      'Both guidelines strongly favour DOACs over VKAs (except mechanical valves or moderate-to-severe mitral stenosis) and base anticoagulation on thromboembolic risk rather than AF pattern; they differ chiefly in risk-score structure (CHA2DS2-VA vs CHA2DS2-VASc / annual risk thresholds).',
    patientSelectionDifferences:
      'Female sex as an isolated risk modifier no longer contributes a point in ESC 2024, whereas ACC/AHA 2023 retains sex-stratified CHA2DS2-VASc thresholds (while allowing other validated annual-risk scores).',
    examinationImplications:
      'In EECC questions follow 2024 ESC CHA2DS2-VA (≥2 recommend, 1 consider); in US board questions apply 2023 ACC/AHA CHA2DS2-VASc thresholds unless the stem specifies another validated score.',
    guidelinesAgree: false,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-cha2ds2-va-vs-vasc',
    topicTitle: 'CHA2DS2-VA versus CHA2DS2-VASc Risk Scoring',
    categories: ['Arrhythmias'],
    escGuidelineId: 'esc-2024-af',
    escPublicationYear: 2024,
    escRecommendation:
      'Replaces CHA2DS2-VASc with CHA2DS2-VA (maximum 8 points), removing female sex (Sc) to simplify decision-making and avoid treating female sex as an independent standalone risk factor.',
    accAhaGuidelineId: 'acc-aha-2023-af',
    accAhaPublicationYear: 2023,
    accAhaRecommendation:
      'Retains CHA2DS2-VASc (maximum 9 points) with sex-specific thresholds (≥2 in men, ≥3 in women for Class I OAC), while acknowledging that female sex acts as a risk modifier rather than an isolated trigger.',
    clinicalDifferences:
      'In practice, a woman with no other risk factors (CHA2DS2-VASc = 1, CHA2DS2-VA = 0) does NOT receive OAC under either guideline; both align closely for almost all patients, with ESC removing the sex-category complexity.',
    patientSelectionDifferences:
      'Both guidelines yield identical OAC eligibility for binary male/female patients at standard cut-offs, while CHA2DS2-VA also simplifies scoring for non-binary or transgender individuals.',
    examinationImplications:
      'Expect direct exam questions asking why ESC 2024 dropped "Sc" and testing whether a 55-year-old woman with lone AF (CHA2DS2-VASc 1 / CHA2DS2-VA 0) needs OAC (answer: No under both).',
    guidelinesAgree: false,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-hypertension-targets',
    topicTitle: 'Hypertension Diagnostic Definitions & Blood Pressure Targets',
    categories: ['Hypertension'],
    escGuidelineId: 'esc-2024-htn',
    escPublicationYear: 2024,
    escRecommendation:
      'Defines Hypertension at office BP ≥140/90 mmHg and introduces "Elevated BP" (120–139 / 70–89 mmHg), recommending pharmacotherapy in Elevated BP ≥130/80 mmHg when high CV risk persists after lifestyle measures. Target on-treatment SBP is 120–129 mmHg if tolerated.',
    accAhaGuidelineId: 'aha-acc-2025-htn',
    accAhaPublicationYear: 2025,
    accAhaRecommendation:
      'Defines Stage 1 Hypertension at 130–139 / 80–89 mmHg and Stage 2 at ≥140/90 mmHg; recommends BP target <130/80 mmHg for adults with hypertension, with encouragement toward <120 mmHg systolic when safely tolerated.',
    clinicalDifferences:
      'Diagnostic label differs between 130–139/80–89 mmHg ("Elevated BP" in 2024 ESC vs "Stage 1 Hypertension" in 2025 AHA/ACC), but both guidelines have converged closely on intensive systolic BP lowering into the 120s mmHg for most treated adults.',
    patientSelectionDifferences:
      'ESC uses SCORE2 / SCORE2-OP (≥10% 10-year CVD risk) or established CVD/CKD/DM to trigger medication at 130–139/80–89 mmHg; AHA/ACC 2025 uses PREVENT risk estimation.',
    examinationImplications:
      'Always check whether the vignette asks for the European (≥140/90 mmHg) or American (≥130/80 mmHg) diagnostic label for an office BP of 134/84 mmHg.',
    guidelinesAgree: false,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-ldl-targets',
    topicTitle: 'LDL-C Targets versus Threshold-Based Lipid Lowering',
    categories: ['Preventive cardiology and dyslipidaemia', 'Chronic coronary syndromes'],
    escGuidelineId: 'esc-eas-2025-dyslipidaemias',
    escPublicationYear: 2025,
    escRecommendation:
      'Uses absolute risk-stratified LDL-C targets alongside ≥50% reduction (e.g. <1.4 mmol/L [<55 mg/dL] for very high risk; <1.8 mmol/L [<70 mg/dL] for high risk) with early combination therapy (statin + ezetimibe, then PCSK9i/inclisiran/bempedoic acid as indicated).',
    accAhaGuidelineId: 'aha-acc-2018-cholesterol',
    accAhaPublicationYear: 2018,
    accAhaRecommendation:
      'Uses four statin-benefit groups and LDL-C thresholds to trigger add-on non-statin therapy (e.g. adding ezetimibe/PCSK9i when LDL-C remains ≥70 mg/dL [1.8 mmol/L] in very high-risk ASCVD in the 2018 guideline; later ACC consensus pathways also discuss 55 mg/dL thresholds).',
    clinicalDifferences:
      'ESC/EAS explicitly mandates treat-to-target absolute LDL-C goals (<1.4 mmol/L / <55 mg/dL in very high risk), whereas the formal 2018 AHA/ACC guideline focuses on statin intensity and ≥50% reduction with add-on thresholds.',
    patientSelectionDifferences:
      'European guidance triggers earlier non-statin intensification in patients with LDL-C 55–69 mg/dL (1.4–1.8 mmol/L) and established ASCVD.',
    examinationImplications:
      'Know both SI (mmol/L) and conventional (mg/dL) cut-offs (multiply mmol/L by 38.67) and verify whether the question specifies ESC/EAS targets or 2018 AHA/ACC thresholds.',
    guidelinesAgree: false,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-acs-management',
    topicTitle: 'Acute Coronary Syndromes Management & Reperfusion',
    categories: ['Acute coronary syndromes', 'Interventional cardiology'],
    escGuidelineId: 'esc-2023-acs',
    escPublicationYear: 2023,
    escRecommendation:
      'Treats STEMI and NSTE-ACS on a single clinical continuum; radial access, potent P2Y12 inhibitor (prasugrel preferred over ticagrelor in NSTE-ACS proceeding to PCI without pre-treatment), and complete revascularisation in stable multivessel MI.',
    accAhaGuidelineId: 'acc-aha-2025-acs',
    accAhaPublicationYear: 2025,
    accAhaRecommendation:
      'Similarly unifies STEMI and NSTE-ACS management; recommends radial access, intravascular imaging for complex PCI, complete revascularisation in stable multivessel MI, and selective microaxial flow pump consideration in STEMI cardiogenic shock.',
    clinicalDifferences:
      'Broad agreement across reperfusion timing, radial access, complete revascularisation in stable MI, and avoiding routine non-culprit PCI during cardiogenic shock; subtle nuances exist in routine P2Y12 pre-treatment and selective MCS framing post-DanGer Shock.',
    patientSelectionDifferences:
      'ESC 2023 explicitly advises against routine P2Y12 pre-treatment in NSTE-ACS when early invasive angiography (<24 h) is planned.',
    examinationImplications:
      'Focus on high-yield consensus principles (primary PCI timing, radial approach, culprit-only index PCI in shock) plus ESC preference against routine NSTE-ACS P2Y12 pre-treatment.',
    guidelinesAgree: true,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-ccs-management',
    topicTitle: 'Chronic Coronary Syndromes Diagnosis & Medical Therapy',
    categories: ['Chronic coronary syndromes'],
    escGuidelineId: 'esc-2024-ccs',
    escPublicationYear: 2024,
    escRecommendation:
      'Applies Risk-Factor-Weighted Clinical Likelihood (RF-CL) to guide CCTA vs functional testing, formally embeds ANOCA/INOCA invasive physiological endotyping, and uses step-wise anti-anginal + preventive therapy.',
    accAhaGuidelineId: 'aha-acc-2023-ccd',
    accAhaPublicationYear: 2023,
    accAhaRecommendation:
      'Emphasises foundational GDMT, recommends reassessing routine beta-blocker continuation >1 year after MI in patients without LVEF ≤50%, angina, or arrhythmias, and reserves revascularisation for prognostic anatomy or refractory symptoms.',
    clinicalDifferences:
      'Both guidelines align strongly on medical therapy first in uncomplicated stable CAD (ISCHEMIA) and Heart Team evaluation for left main/complex multivessel disease; ESC 2024 adds RF-CL likelihood scoring and structured ANOCA/INOCA algorithms.',
    patientSelectionDifferences:
      'Beta-blocker de-escalation beyond 1 year post-MI with preserved LVEF is highlighted prominently in 2023 AHA/ACC CCD.',
    examinationImplications:
      'Expect vignettes contrasting prognostic revascularisation indications (left main, 3VD + LV dysfunction) with stable single/two-vessel disease managed medically.',
    guidelinesAgree: true,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-dapt-duration',
    topicTitle: 'Duration of Dual Antiplatelet Therapy (DAPT) & De-Escalation',
    categories: ['Acute coronary syndromes', 'Interventional cardiology', 'Cardiovascular pharmacology'],
    escGuidelineId: 'esc-2023-acs',
    escPublicationYear: 2023,
    escRecommendation:
      'Default 12-month DAPT after ACS unless high bleeding risk (HBR), where abbreviation to 1–3 months followed by single antiplatelet therapy (preferably P2Y12 inhibitor monotherapy) or guided/unguided de-escalation is supported.',
    accAhaGuidelineId: 'acc-aha-2025-acs',
    accAhaPublicationYear: 2025,
    accAhaRecommendation:
      'Supports 12-month default DAPT in low-bleeding-risk ACS, while endorsing transition to ticagrelor monotherapy after 1–3 months of DAPT to reduce bleeding, or shortened DAPT in HBR patients.',
    clinicalDifferences:
      'Both European and American guidelines now strongly converge on bleeding-avoidance strategies (shortened DAPT or P2Y12 monotherapy after 1–3 months) and triple therapy limited to 1 week (up to 1 month in high thrombotic risk) in AF + PCI.',
    patientSelectionDifferences:
      'In patients requiring OAC + PCI, both frameworks favour early aspirin discontinuation with DOAC + clopidogrel dual therapy.',
    examinationImplications:
      'Know the default 12-month ACS / 6-month CCS baselines and when to shorten DAPT (ARC-HBR) or drop aspirin early (concomitant OAC for AF).',
    guidelinesAgree: true,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-hf-pharmacotherapy',
    topicTitle: 'Heart Failure Pharmacotherapy Across LVEF Phenotypes',
    categories: ['Heart failure', 'Cardiovascular pharmacology'],
    escGuidelineId: 'esc-2023-hf-update',
    escPublicationYear: 2023,
    escRecommendation:
      'Recommends rapid four-pillar therapy in HFrEF (ACEi/ARNI, beta-blocker, MRA, SGLT2i), upgrades SGLT2i to Class I Level A in both HFmrEF and HFpEF, and recommends intensive pre-discharge and 6-week post-hospitalisation uptitration.',
    escClass: 'Class I',
    escLevelOfEvidence: 'Level A',
    accAhaGuidelineId: 'aha-acc-hfsa-2022-hf',
    accAhaPublicationYear: 2022,
    accAhaRecommendation:
      'Recommends four-pillar HFrEF therapy with explicit preference for de novo ARNI over ACEi/ARB in NYHA II–III HFrEF, and recommends SGLT2i (Class 2a in 2022 prior to DELIVER publication) in HFmrEF/HFpEF alongside diuretics and comorbidity control.',
    clinicalDifferences:
      'Core HFrEF four-pillar therapy is closely aligned; timing differences explain why ESC 2023 Focused Update upgraded SGLT2i in HFmrEF/HFpEF to Class I Level A (incorporating both EMPEROR-Preserved and DELIVER), whereas ACC/AHA 2022 gave stronger first-line preference to ARNI over ACEi in HFrEF.',
    patientSelectionDifferences:
      'Both require a 36-hour ACEi washout before sacubitril/valsartan; IV ferric carboxymaltose/derisomaltose is highlighted in ESC 2023 for symptomatic iron-deficient HFrEF/HFmrEF.',
    examinationImplications:
      'Know both the 4 HFrEF mortality-reducing pillars and the Class I Level A status of SGLT2i in HFpEF/HFmrEF in the 2023 ESC Focused Update.',
    guidelinesAgree: false,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-icd-indications',
    topicTitle: 'Primary Prevention ICD Indications (Ischaemic vs Non-Ischaemic)',
    categories: ['Electrophysiology and cardiac devices', 'Heart failure', 'Cardiomyopathies'],
    escGuidelineId: 'esc-2022-va-scd',
    escPublicationYear: 2022,
    escRecommendation:
      'Class I primary prevention ICD in symptomatic ischaemic HFrEF (LVEF ≤35%, NYHA II–III) after ≥3 months GDMT (≥40 days post-MI); downgraded unselected non-ischaemic DCM (LVEF ≤35%) to Class IIa, emphasising genetic/CMR risk modifiers (e.g. LMNA, FLNC, extensive LGE).',
    accAhaGuidelineId: 'aha-acc-hfsa-2022-hf',
    accAhaPublicationYear: 2022,
    accAhaRecommendation:
      'Retains Class I primary prevention ICD recommendation for both ischaemic and non-ischaemic HFrEF with LVEF ≤35% and NYHA II–III symptoms after ≥3 months of GDMT (and ≥40 days post-MI / ≥90 days post-revascularisation) with >1 year expected survival.',
    clinicalDifferences:
      'Key transatlantic divergence after the DANISH trial: ESC 2022 assigns Class IIa to unselected non-ischaemic DCM (incorporating genetics/CMR), whereas AHA/ACC/HFSA 2022 retains Class I.',
    patientSelectionDifferences:
      'Both require ≥3 months of GDMT and ≥1 year meaningful survival, and neither recommends primary prevention ICD in refractory NYHA IV patients not eligible for advanced therapy/CRT.',
    examinationImplications:
      'A classic EECC vs ABIM comparison question: non-ischaemic DCM with LVEF 30% on GDMT (Class IIa in ESC 2022 vs Class I in AHA/ACC 2022).',
    guidelinesAgree: false,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-crt-indications',
    topicTitle: 'Cardiac Resynchronisation Therapy (CRT) Eligibility',
    categories: ['Electrophysiology and cardiac devices', 'Heart failure'],
    escGuidelineId: 'esc-2021-pacing-crt',
    escPublicationYear: 2021,
    escRecommendation:
      'Class I for symptomatic HFrEF (LVEF ≤35%) in sinus rhythm with LBBB and QRS ≥150 ms; Class IIa for LBBB with QRS 130–149 ms or non-LBBB with QRS ≥150 ms; Class III (contraindicated) if QRS <130 ms without pacing indication.',
    accAhaGuidelineId: 'aha-acc-hfsa-2022-hf',
    accAhaPublicationYear: 2022,
    accAhaRecommendation:
      'Class I for symptomatic HFrEF (LVEF ≤35%, NYHA II–IV ambulatory) in sinus rhythm with LBBB and QRS ≥150 ms; Class IIa for LBBB 120–149 ms or non-LBBB ≥150 ms; not recommended when QRS <120 ms.',
    clinicalDifferences:
      'Both agree on Class I for LBBB with QRS ≥150 ms; the lower QRS threshold for LBBB Class IIa differs slightly (130 ms in ESC 2021 vs 120 ms in AHA/ACC 2022).',
    patientSelectionDifferences:
      'Both endorse CRT in HFrEF patients with high anticipated RV pacing burden (e.g. AV block) regardless of baseline QRS morphology.',
    examinationImplications:
      'Remember 130 ms (ESC) vs 120 ms (ACC/AHA) as the lower QRS boundary for CRT consideration in LBBB.',
    guidelinesAgree: false,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-svt-ablation',
    topicTitle: 'SVT & Typical Atrial Flutter Acute Management, Cardioversion & Catheter Ablation',
    categories: ['Arrhythmias', 'Electrophysiology and cardiac devices'],
    escGuidelineId: 'esc-2019-svt',
    escPublicationYear: 2019,
    escRecommendation:
      'Recommends vagal manoeuvres (modified Valsalva) then IV adenosine for haemodynamically stable regular narrow-complex SVT, synchronised cardioversion if unstable, anticoagulation parallel to AF in atrial flutter, and catheter ablation as first-line curative therapy for recurrent symptomatic AVNRT, AVRT, and CTI-dependent flutter (noting high single-procedure success).',
    accAhaGuidelineId: 'acc-aha-hrs-2015-svt',
    accAhaPublicationYear: 2015,
    accAhaRecommendation:
      'Recommends vagal manoeuvres and IV adenosine acutely for regular SVT, synchronised cardioversion for instability, AF-equivalent stroke prophylaxis in atrial flutter, and catheter ablation as first-line therapy for symptomatic AVNRT, AVRT, and typical cavotricuspid isthmus-dependent atrial flutter.',
    clinicalDifferences:
      'Strong transatlantic concordance across acute termination, strict avoidance of AV-nodal blockers in pre-excited AF, AF-equivalent anticoagulation for atrial flutter, and first-line catheter ablation for typical flutter and re-entrant SVT.',
    patientSelectionDifferences:
      'Both frameworks individualise ablation versus beta-blocker/non-DHP CCB pharmacotherapy according to patient preference, symptom frequency, and occupation/high-risk pre-excitation status.',
    examinationImplications:
      'Always apply AF thromboembolic risk rules to atrial flutter and never give verapamil/diltiazem/adenosine/digoxin in pre-excited AF.',
    guidelinesAgree: true,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-bradycardia-pacing',
    topicTitle: 'AV Block, Bifascicular Block & Permanent Pacemaker Indications',
    categories: ['Electrophysiology and cardiac devices', 'Arrhythmias'],
    escGuidelineId: 'esc-2021-pacing-crt',
    escPublicationYear: 2021,
    escRecommendation:
      'Recommends permanent pacing for acquired third-degree AV block and Mobitz type II second-degree AV block irrespective of symptoms once reversible causes are excluded; recommends CRT rather than RV pacing in HFrEF (LVEF ≤40%) when high ventricular pacing burden is anticipated, and recommends EPS/ILR evaluation in syncope with bifascicular block.',
    accAhaGuidelineId: 'acc-aha-hrs-2018-bradycardia',
    accAhaPublicationYear: 2018,
    accAhaRecommendation:
      'Recommends permanent pacing for acquired third-degree or Mobitz II AV block regardless of symptoms after excluding reversible causes, recommends physiologic/biventricular pacing in patients with LVEF 36–50% expected to require >40% ventricular pacing, and recommends permanent pacing for alternating bundle branch block.',
    clinicalDifferences:
      'High alignment on mandatory permanent pacing for irreversible Mobitz II / complete AV block and alternating bundle branch block, and on avoiding pacing in asymptomatic isolated first-degree AV block or isolated asymptomatic bifascicular block; physiologic pacing LVEF thresholds differ slightly (ESC LVEF ≤40% for CRT vs ACC/AHA LVEF 36–50% for physiologic pacing).',
    patientSelectionDifferences:
      'Both mandate excluding reversible causes (hyperkalaemia, AV-nodal drug toxicity, acute inferior MI, Lyme carditis) before implanting a permanent pacemaker.',
    examinationImplications:
      'Distinguish benign asymptomatic first-degree AV block / isolated asymptomatic bifascicular block (no pacemaker) from Mobitz II, complete heart block, or alternating BBB (permanent pacing indicated).',
    guidelinesAgree: false,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-as-intervention',
    topicTitle: 'Severe Aortic Stenosis Intervention Triggers',
    categories: ['Valvular heart disease', 'Echocardiography principles'],
    escGuidelineId: 'esc-eacts-2025-vhd',
    escPublicationYear: 2025,
    escRecommendation:
      'Recommends intervention for symptomatic severe high-gradient AS, true-severe low-flow low-gradient AS, and asymptomatic severe AS with LVEF <50% (or <55% / high-risk features including very severe Vmax >5 m/s, marked progression, or severe valve calcification/BNP elevation per updated European criteria).',
    accAhaGuidelineId: 'acc-aha-2020-vhd',
    accAhaPublicationYear: 2020,
    accAhaRecommendation:
      'Recommends AVR for symptomatic severe AS, asymptomatic severe AS with LVEF <50%, or concurrent cardiac surgery; reasonable in asymptomatic low-surgical-risk patients with Vmax ≥5.0 m/s, BNP >3× normal, rapid progression ≥0.3 m/s/yr, or abnormal exercise test.',
    clinicalDifferences:
      'Both guidelines align closely on symptomatic severe AS and LVEF <50%, while 2025 ESC/EACTS reflects newer asymptomatic severe AS trial evidence (e.g. EARLY TAVR) published after the 2020 ACC/AHA guideline.',
    patientSelectionDifferences:
      'Accurate distinction between true-severe and pseudo-severe low-flow low-gradient AS (dobutamine stress echo or CT calcium score) is mandatory in both frameworks.',
    examinationImplications:
      'Know severe AS haemodynamic criteria (AVA ≤1.0 cm², Vmax ≥4.0 m/s, mean gradient ≥40 mmHg) and when to order dobutamine echo vs aortic valve CT calcium scoring.',
    guidelinesAgree: false,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-tavi-vs-savr',
    topicTitle: 'TAVI versus SAVR Lifetime Selection & Age Thresholds',
    categories: ['Valvular heart disease', 'Interventional cardiology'],
    escGuidelineId: 'esc-eacts-2025-vhd',
    escPublicationYear: 2025,
    escRecommendation:
      'Heart Team decision balancing age, life expectancy, surgical risk, transfemoral anatomy, valve durability, and coronary access; European guidance traditionally placed a higher age threshold (≥75 years in 2021, updated in 2025 with contemporary lifetime-management considerations) for routine transfemoral TAVI over SAVR.',
    accAhaGuidelineId: 'acc-aha-2020-vhd',
    accAhaPublicationYear: 2020,
    accAhaRecommendation:
      'Recommends SAVR for patients <65 years (or life expectancy >20 years), shared decision-making between SAVR and transfemoral TAVI for ages 65–80 years, and TAVI for patients >80 years (or life expectancy <10 years) when anatomy is suitable.',
    clinicalDifferences:
      'US guidance introduces shared SAVR/TAVI decision-making starting at age 65, whereas European guidance applies stricter Heart Team / older age thresholds alongside anatomical and lifetime valve-in-valve planning.',
    patientSelectionDifferences:
      'Bicuspid aortic valve, concomitant ascending aortopathy, endocarditis, or complex multivessel CAD favouring CABG shifts selection toward SAVR in both frameworks.',
    examinationImplications:
      'Always identify whether the question specifies the ESC/EACTS or ACC/AHA framework for a low-risk 70-year-old patient with tricuspid severe AS.',
    guidelinesAgree: false,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-mr-intervention',
    topicTitle: 'Primary and Secondary Mitral Regurgitation Intervention',
    categories: ['Valvular heart disease', 'Echocardiography principles', 'Heart failure'],
    escGuidelineId: 'esc-eacts-2025-vhd',
    escPublicationYear: 2025,
    escRecommendation:
      'In severe primary MR, recommends surgical repair for symptoms or asymptomatic LV dysfunction (LVEF ≤60% or LVESD ≥40 mm), and considers repair in low-risk centres with AF or PASP >50 mmHg. In severe secondary MR, mandates maximal GDMT + CRT first, then TEER in COAPT-like criteria.',
    accAhaGuidelineId: 'acc-aha-2020-vhd',
    accAhaPublicationYear: 2020,
    accAhaRecommendation:
      'In severe primary MR, recommends surgical repair for symptoms or LVEF ≤60% / LVESD ≥40 mm (and reasonable in asymptomatic patients with >95% likelihood of durable repair at a Heart Valve Centre of Excellence). In secondary MR, recommends GDMT first, then TEER in COAPT-like anatomy (LVEF 20–50%, LVESD ≤70 mm, PASP ≤70 mmHg).',
    clinicalDifferences:
      'Strong transatlantic alignment on primary MR LV thresholds (LVEF ≤60%, LVESD ≥40 mm), preference for surgical repair over replacement, and mandatory GDMT optimisation before TEER in secondary MR.',
    patientSelectionDifferences:
      'Both guidelines distinguish disproportionate/COAPT-like secondary MR from end-stage dilated ventricles unlikely to benefit from TEER.',
    examinationImplications:
      'Remember LVEF ≤60% (NOT 50%) and LVESD ≥40 mm as the primary MR LV dysfunction triggers because MR unloads the LV.',
    guidelinesAgree: true,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-coronary-revasc',
    topicTitle: 'Coronary Revascularisation (PCI vs CABG in Left Main & Multivessel CAD)',
    categories: ['Interventional cardiology', 'Chronic coronary syndromes'],
    escGuidelineId: 'esc-2024-ccs',
    escPublicationYear: 2024,
    escRecommendation:
      'Endorses Heart Team selection integrating SYNTAX complexity, diabetes, and LV dysfunction; CABG is favoured in complex multivessel CAD (especially with diabetes or LVEF ≤35%), while PCI is an established alternative in low-to-intermediate complexity left main disease.',
    accAhaGuidelineId: 'acc-aha-scai-2021-revasc',
    accAhaPublicationYear: 2021,
    accAhaRecommendation:
      'Recommends CABG for significant left main disease, multivessel CAD with diabetes, and multivessel CAD with LVEF ≤35% (Class I); PCI is reasonable in selected left main CAD where equivalent revascularisation is achievable.',
    clinicalDifferences:
      'Both guidelines closely align on CABG preference in multivessel CAD with diabetes and ischaemic LV dysfunction, and Heart Team shared decision-making in left main CAD.',
    patientSelectionDifferences:
      'Surgical risk (STS/EuroSCORE II), completeness of revascularisation, and ability to tolerate DAPT guide Heart Team selection in both frameworks.',
    examinationImplications:
      'Diabetes + complex 3-vessel CAD + acceptable surgical risk consistently favours CABG over PCI across both ESC and ACC/AHA.',
    guidelinesAgree: true,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'cmp-cv-prevention',
    topicTitle: 'Primary Cardiovascular Prevention & Risk Estimation Models',
    categories: ['Preventive cardiology and dyslipidaemia', 'Hypertension'],
    escGuidelineId: 'esc-eas-2025-dyslipidaemias',
    escPublicationYear: 2025,
    escRecommendation:
      'Uses SCORE2 (ages 40–69) and SCORE2-OP (≥70) calibrated across four European risk regions to estimate 10-year fatal and non-fatal CVD risk, integrating risk modifiers such as Lp(a) and coronary artery calcium.',
    accAhaGuidelineId: 'aha-acc-2025-htn',
    accAhaPublicationYear: 2025,
    accAhaRecommendation:
      'Transitions US primary risk estimation from Pooled Cohort Equations toward the race-free AHA PREVENT equations (incorporating eGFR, UACR, and optional HbA1c/SDI) estimating 10- and 30-year total CVD, ASCVD, and heart failure risk.',
    clinicalDifferences:
      'Europe uses geographically calibrated SCORE2 / SCORE2-OP while the US transitions to kidney-metabolic integrated PREVENT equations; both endorse CAC scoring in borderline/intermediate risk decisions.',
    patientSelectionDifferences:
      'PREVENT explicitly integrates kidney markers (eGFR/UACR) and predicts heart failure in addition to ASCVD.',
    examinationImplications:
      'Know SCORE2/SCORE2-OP for European questions and PREVENT (replacing race-based Pooled Cohort Equations) for contemporary US prevention questions.',
    guidelinesAgree: false,
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
];

export const CARDIOLOGY_GUIDELINE_COMPARISONS: readonly CardiologyGuidelineComparison[] = [
  ...BASE_CARDIOLOGY_GUIDELINE_COMPARISONS,
  ...PHASE6_ADDITIONAL_COMPARISONS,
];

export const CARDIOLOGY_COMPARISON_BY_ID: Record<string, CardiologyGuidelineComparison> =
  CARDIOLOGY_GUIDELINE_COMPARISONS.reduce(
    (acc, c) => {
      acc[c.id] = c;
      return acc;
    },
    {} as Record<string, CardiologyGuidelineComparison>
  );
