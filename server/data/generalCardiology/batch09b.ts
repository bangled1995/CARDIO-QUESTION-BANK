/**
 * Phase 7A General Cardiology Question Bank — Batch 9B (GC-0414 to GC-0425)
 * Categories: Arrhythmias (4), Electrophysiology and cardiac devices (3),
 * Valvular heart disease (5).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_09B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0414',
    batchId: 'phase-7a-batch-09',
    title: 'Typical AV nodal re-entrant tachycardia (AVNRT) — modified Valsalva manoeuvre (REVERT trial), adenosine, and curative slow-pathway ablation',
    category: 'Arrhythmias',
    subcategory: 'Paroxysmal SVT — AVNRT acute termination and definitive ablation',
    learningObjective: 'Diagnose typical slow-fast AVNRT (regular narrow-complex SVT with short RP <70 ms, pseudo-r\' in V1 and pseudo-S in II/III/aVF, neck "frog sign"), apply the postural modified Valsalva manoeuvre as Class I first-line termination (REVERT trial: 43% vs 17% cardioversion!), escalate to IV adenosine if needed, and offer Class I curative slow-pathway catheter ablation (>95% success).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '34-year-old previously healthy woman presenting with abrupt-onset rapid regular palpitations and pounding neck pulsations ("frog sign") lasting 40 minutes.',
    medicalHistory: 'Three similar self-limiting episodes over the past year; no asthma, no structural heart disease, normal resting baseline ECG without delta waves.',
    clinicalExamination: 'BP 118/74 mmHg, HR 182 bpm regular, alert, comfortable without chest pain or dyspnoea, visible rapid cannon-like jugular neck pulsations.',
    clinicalVignette:
      'A 34-year-old haemodynamically stable woman (BP 118/74 mmHg) presents with a regular narrow-complex tachycardia at 182 bpm (QRS 84 ms) showing a tiny positive terminal deflection ("pseudo-r\'") in lead V1 and subtle terminal "pseudo-S" waves in leads II, III, and aVF (not present on her baseline sinus ECG — representing retrograde P waves buried at the end of QRS, RP <70 ms). Under the 2019 ESC SVT Guidelines and the landmark REVERT randomised trial, what is the Class I FIRST-LINE acute termination manoeuvre — and what is the Class I definitive long-term therapy for recurrent episodes?',
    investigations: [
      { label: '12-Lead ECG (Tachycardia)', value: 'Regular narrow-complex SVT at 182 bpm, pseudo-r\' in V1 & pseudo-S in II/III/aVF (short RP <70 ms — typical slow-fast AVNRT!)', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 118/74 mmHg, fully conscious, zero instability', abnormal: false },
    ],
    options: [
      'Immediate unsynchronised 200 J defibrillation without attempting vagal manoeuvres',
      'Intravenous amiodarone 300 mg infusion over 60 minutes as first-line acute therapy',
      'Bilateral simultaneous carotid sinus massage for 30 seconds',
      'Perform a POSTURAL MODIFIED VALSALVA MANOEUVRE (15-second 40 mmHg forced expiration while semi-recumbent, followed IMMEDIATELY by laying flat supine with 45° passive leg elevation for 15 seconds — CLASS I first-line per 2019 ESC SVT & REVERT trial, boosting sinus conversion from 17% to 43% without drugs!), escalating to rapid IV ADENOSINE (6 mg -> 12 mg -> 18 mg) if vagal manoeuvres fail — and offer slow-pathway CATHETER ABLATION (CLASS I, Level B, >95% cure rate, <1% AV block risk!) for recurrent symptomatic AVNRT!',
      'Initiate chronic daily oral digoxin and aspirin as first-line definitive prevention',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Typical (slow-fast) AV NODAL RE-ENTRANT TACHYCARDIA (AVNRT) is the #1 most common paroxysmal regular SVT in adults (~60%), driven by dual AV nodal pathways (anterograde conduction down the slow pathway, rapid retrograde conduction up the fast pathway -> simultaneous atrial and ventricular activation!). Classic diagnostic clues: (1) Visible rhythmic neck pounding ("frog sign" — simultaneous RA contraction against a closed tricuspid valve!); (2) ECG showing regular narrow-complex SVT with P waves buried inside or right at the tail of the QRS (RP <70 ms -> "pseudo-r\'" in V1 and "pseudo-S" in II/III/aVF that vanish in sinus rhythm!). Under the 2019 ESC SVT Guidelines: (1) CLASS I FIRST-LINE ACUTE TERMINATION in haemodynamically stable patients = VAGAL MANOEUVRES — specifically the POSTURAL MODIFIED VALSALVA MANOEUVRE (Lancet REVERT RCT: 40 mmHg blow into a 10 mL syringe for 15 s semi-recumbent -> immediately drop flat supine + passive 45° leg raise to surge venous return & baroreceptor vagal tone -> 43% vs 17% conversion, NNT = 4!!); (2) If vagal manoeuvres fail -> CLASS I rapid IV ADENOSINE bolus (6 mg -> 12 mg -> 18 mg via large proximal vein with saline flush; caution in severe bronchospastic asthma -> use IV verapamil/diltiazem/esmolol instead!); (3) CLASS I DEFINITIVE LONG-TERM TREATMENT for recurrent symptomatic AVNRT = CATHETER ABLATION of the slow AV nodal pathway (>95% permanent cure, <0.5–1% risk of AV block)!',
    incorrectOptionExplanations: {
      '0': 'She is completely haemodynamically stable (BP 118/74); moreover, SVT requires SYNCHRONISED cardioversion (ONLY if unstable), NEVER unsynchronised defibrillation!',
      '1': 'IV amiodarone is slow, toxic, and NEVER first-line for uncomplicated typical AVNRT.',
      '2': 'BILATERAL simultaneous carotid sinus massage is ABSOLUTELY CONTRAINDICATED (causes bilateral cerebral hypoperfusion/stroke/asystole!), and modified Valsalva is far safer and more effective!',
      '4': 'Digoxin is neither effective nor recommended for young healthy AVNRT (slow-pathway catheter ablation is Class I curative!).',
    },
    pathophysiology:
      'In typical slow-fast AVNRT, a PAC encounters a refractory fast pathway, conducts slowly down the slow pathway, and re-enters retrogradely up the recovered fast pathway; sudden vagal baroreceptor surge during passive leg raise after Valsalva blocks slow-pathway conduction and breaks the re-entry loop.',
    clinicalReasoning:
      'Regular narrow SVT + frog sign + pseudo-r\' V1 / pseudo-S inferior (RP <70 ms) = Typical AVNRT -> Stable: (1) Modified Valsalva (REVERT: 43% success, Class I!) -> (2) IV Adenosine 6->12->18 mg (Class I) -> (3) Long-term: Slow-pathway Catheter Ablation (>95% cure, Class I)!',
    clinicalManagementImplications:
      'Teach the patient how to perform the modified Valsalva manoeuvre at home for acute episodes and refer to electrophysiology for definitive curative slow-pathway catheter ablation.',
    examinationPearl:
      'Typical Slow-Fast AVNRT: "Frog sign" neck pounding + pseudo-r\' in V1 / pseudo-S in II/III/aVF (RP <70 ms)! 1st line stable acute termination = MODIFIED VALSALVA (REVERT trial: 43% vs 17% conversion, Class I) -> IV Adenosine! Definitive cure = Slow-pathway Catheter Ablation (>95%, Class I)!',
    commonExaminationTrap:
      'Skipping the modified Valsalva manoeuvre to give IV amiodarone, or attempting bilateral carotid sinus massage.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0415',
    batchId: 'phase-7a-batch-09',
    title: 'Early rhythm control in recently diagnosed atrial fibrillation with cardiovascular risk factors (EAST-AFNET 4 trial)',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation — early rhythm control versus rate control (EAST-AFNET 4 vs AFFIRM)',
    learningObjective: 'Reconcile the historical neutrality of AFFIRM (rate vs rhythm control in chronic AF) with the modern landmark EAST-AFNET 4 trial proving that EARLY rhythm control (within 12 months of AF diagnosis, alongside uninterrupted guideline anticoagulation) significantly reduces cardiovascular death, stroke, and HF/ACS hospitalisation by 21% in patients with cardiovascular comorbidities — even when asymptomatic!',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '71-year-old man diagnosed 3 months ago with persistent atrial fibrillation (mild/minimal symptoms — EHRA Class I–IIa) with hypertension and prior transient ischaemic attack.',
    medicalHistory: 'Newly diagnosed AF 3 months ago; CHA2DS2-VA = 4 (already taking apixaban 5 mg twice daily); normal LVEF 58%, left atrial diameter 41 mm, resting HR 76 bpm on bisoprolol.',
    clinicalExamination: 'BP 128/76 mmHg, HR 76 bpm irregularly irregular, comfortable, clear lungs.',
    clinicalVignette:
      'A 71-year-old man diagnosed 3 months ago with atrial fibrillation (CHA2DS2-VA = 4, on apixaban 5 mg BD, LVEF 58%) has minimal symptoms (EHRA Class I–IIa) and asks whether pursuing early sinus rhythm restoration (via antiarrhythmic drug or catheter ablation) improves hard cardiovascular outcomes, or whether AFFIRM proved rate control is always equivalent. Based on the landmark EAST-AFNET 4 trial and the 2024 ESC / 2023 ACC/AHA AF Guidelines, what is the accurate contemporary answer?',
    investigations: [
      { label: 'AF Duration & Risk Profile', value: 'Recently diagnosed AF (3 months, <=12 months!); age >65 + HTN + prior TIA (CHA2DS2-VA 4); on apixaban', abnormal: true },
      { label: 'Echocardiography', value: 'LVEF 58%, only mildly enlarged LA (41 mm)', abnormal: false },
    ],
    options: [
      'AFFIRM definitively proved rhythm control increases mortality in all AF patients regardless of AF duration or anticoagulation',
      'Early rhythm control only reduces strokes if apixaban is stopped immediately once sinus rhythm is restored',
      'Early rhythm control is ONLY beneficial in severely symptomatic (EHRA Class III–IV) patients under age 50 without comorbidities',
      'Rhythm control should be delayed for at least 3 years until atrial fibrillation becomes permanent',
      'In patients with RECENTLY DIAGNOSED AF (<=12 months) and cardiovascular risk factors/comorbidities (age >75, prior stroke/TIA, OR >=2 of age >65, female, HF, HTN, DM, CAD, CKD, LVH), EARLY RHYTHM CONTROL (using modern safe AADs or catheter ablation WHILE CONTINUING UNINTERRUPTED ORAL ANTICOAGULATION!) significantly reduced the hard composite of CV death, stroke, or HF/ACS hospitalisation by 21% in EAST-AFNET 4 (3.9 vs 5.0/100 pt-yr, HR 0.79, p=0.005 — with consistent benefit EVEN IN ASYMPTOMATIC PATIENTS!), overturning legacy AFFIRM dogma (where warfarin was often prematurely stopped and older toxic AADs were used in long-standing AF!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'For nearly 20 years after the 2002 AFFIRM trial, cardiologists taught that rhythm control offered NO prognostic advantage over rate control and was strictly for symptom relief. The landmark EAST-AFNET 4 randomised trial (NEJM 2020, n=2,789 patients with RECENTLY DIAGNOSED AF <=12 months AND cardiovascular risk factors!) overturned that dogma — stopped early for efficacy at 5.1 years: EARLY RHYTHM CONTROL (flecainide, amiodarone, dronedarone, or catheter ablation, paired with mandatory uninterrupted guideline OAC!) SIGNIFICANTLY REDUCED the primary hard composite endpoint of CARDIOVASCULAR DEATH, STROKE, OR HF/ACS HOSPITALISATION by 21% (3.9 vs 5.0 per 100 person-years, HR 0.79, p=0.005!), including reductions in both CV death (HR 0.72) and stroke (HR 0.65)! Crucially, in pre-specified EAST-AFNET 4 sub-analyses, ASYMPTOMATIC patients (EHRA Class I, ~30% of the cohort!) derived the EXACT SAME 21% cardiovascular outcome benefit! Why did EAST-AFNET 4 succeed where AFFIRM failed? Three reasons: (1) EARLY intervention (<=12 months — BEFORE irreversible atrial electrical/structural fibrotic remodelling!); (2) UNINTERRUPTED guideline OAC even after restoring sinus rhythm (whereas in AFFIRM, clinicians stopped warfarin after restoring sinus rhythm, causing strokes during silent AF recurrences!); (3) Safer modern AAD selection + catheter ablation! Consequently, BOTH the 2024 ESC AF Guidelines (Class IIa) and 2023 ACC/AHA AF Guidelines (Class IIa) recommend considering EARLY RHYTHM CONTROL within 12 months of diagnosis in eligible patients with CV risk factors (even if minimally symptomatic) — while ALWAYS continuing OAC based on CHA2DS2-VA!',
    incorrectOptionExplanations: {
      '0': 'AFFIRM was neutral (not higher mortality) and enrolled older long-standing AF where warfarin was frequently stopped post-cardioversion; EAST-AFNET 4 proved modern EARLY rhythm control with uninterrupted OAC reduces CV death/stroke by 21%!',
      '1': 'CRITICAL AF RULE: Oral anticoagulation MUST BE CONTINUED INDEFINITELY based on CHA2DS2-VA score REGARDLESS of apparent restoration of sinus rhythm (stopping OAC caused the stroke excess in legacy AFFIRM!).',
      '2': 'EAST-AFNET 4 specifically enrolled older patients WITH CV comorbidities (mean age 70, CHA2DS2-VASc 3.4) and proved equal 21% benefit in ASYMPTOMATIC (EHRA I) patients!',
      '3': 'Delaying rhythm control for years allows progressive atrial fibrosis ("AF begets AF"), losing the early EAST-AFNET 4 therapeutic window.',
    },
    pathophysiology:
      'Sustained atrial fibrillation drives progressive atrial electrical and fibrotic remodelling, atrial cardiomyopathy, and ventricular dysfunction ("AF begets AF"); early sinus rhythm maintenance within 12 months interrupts remodelling and lowers CV death and stroke when paired with continuous OAC.',
    clinicalReasoning:
      'Newly diagnosed AF (<=12 months) + CV risk factors -> EAST-AFNET 4 (Class IIa in 2024 ESC & 2023 ACC/AHA): Early rhythm control (AAD or ablation) cuts CV death/stroke/HF-ACS hospitalisation by 21% (HR 0.79) — even if asymptomatic! ALWAYS keep OAC uninterrupted!',
    clinicalManagementImplications:
      'Discuss early rhythm control options (flecainide/dronedarone/amiodarone per structural safety, or catheter PVI) within the first year of AF diagnosis while strictly maintaining apixaban 5 mg BD.',
    examinationPearl:
      'EAST-AFNET 4 (overturned AFFIRM dogma!): Early rhythm control (within <=12 months of AF diagnosis) + CV risk factors cuts CV death/stroke/HF-ACS hospitalisation by 21% (HR 0.79) — EVEN IN ASYMPTOMATIC PATIENTS! Why it beat AFFIRM: Early intervention + safer AADs/ablation + UNINTERRUPTED OAC!',
    commonExaminationTrap:
      'Citing legacy AFFIRM to deny early rhythm control in newly diagnosed AF with CV comorbidities, or stopping apixaban after restoring sinus rhythm.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-east-afnet-4', 'trial-affirm'],
    relatedModuleLinks: ['ecg', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0416',
    batchId: 'phase-7a-batch-09',
    title: 'Catheter ablation of atrial fibrillation in HFrEF — survival and LVEF recovery benefits (CASTLE-AF and CASTLE-HTx)',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation in heart failure — catheter ablation prognostic evidence',
    learningObjective: 'Select catheter ablation (pulmonary vein isolation) for atrial fibrillation in patients with HFrEF (Class I when arrhythmia-induced cardiomyopathy is suspected; Class IIa to reduce mortality and HF hospitalisation in selected HFrEF patients based on CASTLE-AF and CASTLE-HTx, contrasting with neutral CABANA all-comers ITT mortality).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '61-year-old man with non-ischaemic HFrEF (LVEF 31%, NYHA Class II–III) and symptomatic persistent atrial fibrillation despite amiodarone intolerance and optimised quadruple GDMT.',
    medicalHistory: 'Dilated cardiomyopathy (LVEF 31%, mild LA enlargement 44 mm, minimal CMR LGE scar), persistent AF for 8 months, taking apixaban 5 mg BD + full quadruple HFrEF GDMT + ICD.',
    clinicalExamination: 'BP 118/72 mmHg, HR 84 bpm irregularly irregular, mild exertional dyspnoea.',
    clinicalVignette:
      'A 61-year-old man with HFrEF (LVEF 31%, NYHA Class II–III, minimal CMR fibrosis) and persistent atrial fibrillation on apixaban and full quadruple GDMT failed antiarrhythmic drug therapy (amiodarone-induced thyroiditis). Based on CASTLE-AF, CASTLE-HTx, and the 2024 ESC / 2023 ACC/AHA AF Guidelines, what is the impact of AF catheter ablation compared with medical rate/rhythm therapy in selected HFrEF patients?',
    investigations: [
      { label: 'Echo & CMR', value: 'LVEF 31%, mild LA dilation (44 mm), minimal ventricular myocardial fibrosis', abnormal: true },
      { label: 'Rhythm & GDMT', value: 'Persistent AF despite optimised quadruple GDMT; amiodarone-intolerant; on apixaban', abnormal: true },
    ],
    options: [
      'CATHETER ABLATION (pulmonary vein isolation) is strongly recommended (CLASS I in 2023 ACC/AHA AF & CLASS I [if tachycardia-induced cardiomyopathy] / CLASS IIa [selected HFrEF] in 2024 ESC AF Guidelines!), because CASTLE-AF proved a 38% reduction in all-cause mortality or HF hospitalisation (HR 0.62, p=0.007; all-cause death HR 0.53!) alongside significant LVEF recovery (+8%) and QoL improvement (further extended even to end-stage HFrEF in CASTLE-HTx, HR 0.24!) — while ALWAYS continuing lifelong apixaban post-ablation!',
      'Catheter ablation is Class III contraindicated whenever LVEF is <40% because it increases heart failure mortality',
      'Perform immediate AV node ablation with single-chamber RV apical VVI pacing as first-line therapy before considering PVI',
      'Start oral flecainide 100 mg twice daily and dronedarone 400 mg twice daily as safe alternatives in HFrEF (LVEF 31%)',
      'Stop apixaban 2 months after catheter ablation if sinus rhythm is maintained on 24-hour Holter',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Atrial fibrillation and HFrEF form a destructive bidirectional spiral (loss of atrial kick + irregular R-R cycles + rapid ventricular rates depress LVEF and worsen HF!). While the all-comers CABANA trial (predominantly preserved LVEF!) did not meet its primary ITT composite of death/stroke/bleeding/arrest (HR 0.86, p=0.30, though marked QoL/AF recurrence reduction & positive HFrEF subgroup!), TWO landmark trials specifically in HFrEF proved major survival and HF benefits for AF CATHETER ABLATION: (1) CASTLE-AF (NEJM 2018, n=363 HFrEF LVEF <=35% + paroxysmal/persistent AF + ICD): Catheter ablation vs medical therapy slashed all-cause death or HF hospitalisation by 38% (28.5% vs 44.6%, HR 0.62, p=0.007!), cut ALL-CAUSE MORTALITY by 47% (13.4% vs 25.0%, HR 0.53!), slashed AF burden, and boosted LVEF by +8%! (2) CASTLE-HTx (NEJM 2023, end-stage HFrEF referred for transplant!): Even in advanced HFrEF, catheter ablation cut death, LVAD, or urgent transplant dramatically (8% vs 30%, HR 0.24, p<0.001!). Guidelines: 2023 ACC/AHA AF upgraded catheter ablation in selected HFrEF on GDMT to CLASS I, Level A! 2024 ESC AF assigns CLASS I (Level B) when AF-induced cardiomyopathy is likely, and CLASS IIa (Level B) in selected HFrEF patients to reduce HF hospitalisations and prolong survival! (Notice best responders have less ventricular CMR scar, smaller LA, and younger age — and NEVER use flecainide or dronedarone in HFrEF [CAST/ANDROMEDA Class III HARM!], and ALWAYS continue OAC post-ablation based on CHA2DS2-VA!)',
    incorrectOptionExplanations: {
      '1': 'CASTLE-AF (HR 0.62) and CASTLE-HTx (HR 0.24) proved the exact opposite: catheter ablation significantly REDUCES mortality and HF hospitalisation and improves LVEF in selected HFrEF!',
      '2': '"Pace-and-ablate" (AV node ablation + CRT/conduction system pacing — APAF-CRT!) is a bailout strategy when PVI fails or is unsuitable (and MUST use CRT/CSP, NEVER dyssynchronous RV-only VVI pacing in HFrEF!).',
      '3': 'BOTH flecainide (CAST) AND dronedarone (ANDROMEDA — doubled HFrEF mortality!) are STRICTLY CLASS III CONTRAINDICATED in HFrEF (LVEF 31%)!',
      '4': 'Post-ablation OAC MUST continue indefinitely according to CHA2DS2-VA score (silent AF recurrences remain common!).',
    },
    pathophysiology:
      'Restoring durable sinus rhythm via pulmonary vein isolation eliminates beat-to-beat cycle length irregularity, restores atrial systolic kick (~20% of LV filling), and reverses tachycardia-mediated LV remodelling without the toxicities of antiarrhythmic drugs.',
    clinicalReasoning:
      'HFrEF (LVEF 31%) + persistent AF on GDMT (minimal CMR scar) -> AF Catheter Ablation (CASTLE-AF: -38% death/HF hosp, -47% all-cause death, +8% LVEF; CASTLE-HTx: HR 0.24!) -> Class I (ACC/AHA & ESC AF-CM) / Class IIa (ESC selected HFrEF)! Keep OAC indefinitely; NEVER give flecainide or dronedarone!',
    clinicalManagementImplications:
      'Perform uninterrupted apixaban-covered PVI at an experienced centre, continue quadruple GDMT and apixaban long-term, and reassess LVEF at 3–6 months post-ablation.',
    examinationPearl:
      'AF Catheter Ablation in HFrEF (CASTLE-AF: death/HF hosp HR 0.62, all-cause death HR 0.53; CASTLE-HTx: HR 0.24!): Class I in 2023 ACC/AHA AF (and 2024 ESC if AF-induced cardiomyopathy; Class IIa selected HFrEF)! NEVER give flecainide/dronedarone in HFrEF, and ALWAYS continue OAC per CHA2DS2-VA post-ablation!',
    commonExaminationTrap:
      'Prescribing flecainide or dronedarone in HFrEF (both Class III HARM!), or stopping anticoagulation after successful PVI.',
    guidelineIds: [
      { id: 'acc-aha-2023-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'ehra-hrs-2024-af-ablation', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-castle-af', 'trial-cabana'],
    relatedModuleLinks: ['ecg', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0417',
    batchId: 'phase-7a-batch-09',
    title: 'Antithrombotic strategy in atrial fibrillation after PCI/ACS — AUGUSTUS 2x2 factorial trial (DOAC + clopidogrel with brief aspirin)',
    category: 'Arrhythmias',
    subcategory: 'AF + CAD/PCI antithrombotic therapy — AUGUSTUS trial',
    learningObjective: 'Prescribe the Class I evidence-based antithrombotic regimen for patients with atrial fibrillation undergoing PCI for ACS/CCS based on the AUGUSTUS 2x2 factorial trial: full-dose DOAC (apixaban preferred over VKA) + clopidogrel (avoiding prasugrel/ticagrelor), with aspirin stopped early at hospital discharge/<=1 week (or up to 1 month ONLY if high stent-thrombosis/ischaemic risk outweighs bleeding risk), transitioning to OAC monotherapy at 6–12 months.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '73-year-old woman with persistent atrial fibrillation (CHA2DS2-VA = 4) who just underwent uncomplicated single-vessel LAD drug-eluting stent PCI for NSTEMI.',
    medicalHistory: 'Hypertension, type 2 diabetes mellitus, persistent AF on apixaban 5 mg twice daily; eGFR 64 mL/min/1.73 m^2, weight 68 kg, normal bleeding history.',
    clinicalExamination: 'BP 126/74 mmHg, HR 72 bpm irregularly irregular, uncomplicated radial access site, ready for hospital discharge on day 4 post-PCI.',
    clinicalVignette:
      'A 73-year-old woman with persistent atrial fibrillation (CHA2DS2-VA = 4, eGFR 64, weight 68 kg) underwent uncomplicated single-vessel mid-LAD DES PCI for NSTEMI 4 days ago (received aspirin + clopidogrel + apixaban peri-procedurally). She is now ready for discharge. Under the 2023 ESC ACS, 2024 ESC AF Guidelines, and the landmark AUGUSTUS 2x2 factorial trial, what is the Class I discharge antithrombotic regimen and 12-month de-escalation plan?',
    investigations: [
      { label: 'AF & PCI Context', value: 'Persistent AF (CHA2DS2-VA 4, normal weight/renal function -> full-dose apixaban 5 mg BD); uncomplicated mid-LAD DES for NSTEMI (day 4)', abnormal: true },
      { label: 'Bleeding Protection', value: 'Low-to-moderate bleeding risk; standard non-complex stent; PPI co-prescription planned', abnormal: false },
    ],
    options: [
      'Discharge on 12 full months of triple therapy with warfarin (INR 2–3) + aspirin 75 mg + ticagrelor 90 mg twice daily',
      'STOP ASPIRIN AT HOSPITAL DISCHARGE (<=1 week of peri-procedural triple therapy — CLASS I, Level A in 2023 ESC ACS & 2024 ESC AF!), discharge on DUAL ANTITHROMBOTIC THERAPY with FULL-DOSE APIXABAN 5 mg twice daily (preferred over VKA — AUGUSTUS proved apixaban cut major/CRNM bleeding by 31% AND cut death/hospitalisation vs warfarin!) PLUS CLOPIDOGREL 75 mg daily (avoiding ticagrelor/prasugrel in triple/dual OAC regimens!) plus PPI gastroprotection for 12 months (or 6 months in CCS / high bleeding risk), then transition to LIFELONG APIXABAN MONOTHERAPY (dropping clopidogrel at 12 months — AFIRE/EPIC-CAD!)',
      'Stop apixaban for 12 months and discharge on standard dual antiplatelet therapy (aspirin + ticagrelor) alone because DAPT prevents AF-related cardioembolic strokes equally to apixaban',
      'Reduce apixaban arbitrarily to 2.5 mg twice daily alongside aspirin + clopidogrel for 6 months despite not meeting apixaban dose-reduction criteria',
      'Continue dual therapy with apixaban + clopidogrel indefinitely for life after 12 months to prevent very late stent thrombosis',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Managing AF + PCI/ACS requires balancing stroke (OAC needed), stent thrombosis (P2Y12 needed), and major haemorrhage (triple therapy multiplies bleeding 2–3x!). The landmark AUGUSTUS 2x2 factorial RCT (NEJM 2019, n=4,614 AF + ACS/PCI!) uniquely isolated BOTH questions independently: (1) APIXABAN vs WARFARIN: Full-dose apixaban 5 mg BD slashed ISTH major/CRNM bleeding by 31% (10.5% vs 14.7%, HR 0.69, p<0.001!) AND significantly reduced death or hospitalisation (23.5% vs 27.4%, HR 0.83) AND stroke by 50%! (2) PLACEBO vs ASPIRIN (on top of OAC + P2Y12 [>92% clopidogrel]): Dropping aspirin early slashed major/CRNM bleeding by 47% (9.0% vs 16.1%, HR 0.53, p<0.001!) with similar death/ischaemic events (note a tiny numerical excess of early stent thrombosis in the first 30 days -> hence guidelines keep aspirin ONLY peri-procedurally for <=1 week [default Class I!], extending to 1 month ONLY when high anatomical stent-thrombosis risk [LM/complex bifurcation/prior ST] outweighs bleeding risk!). Complete timeline (2023 ESC ACS & 2024 ESC AF Class I): (a) Days 0–7 (up to discharge): Triple therapy (DOAC + Clopidogrel + Aspirin; NEVER prasugrel/ticagrelor in triple therapy — Class III!); (b) Week 1 to Month 12 (or Month 6 in elective CCS / HBR): Dual therapy (Full-dose DOAC + Clopidogrel 75 mg + PPI!); (c) After Month 12 (Month 6 in CCS): STOP CLOPIDOGREL -> LIFELONG OAC MONOTHERAPY (AFIRE & EPIC-CAD trials proved OAC alone cuts bleeding and mortality vs lifelong OAC + antiplatelet!)! NEVER inappropriately under-dose apixaban to 2.5 mg BD unless >=2 of 3 criteria (age >=80, weight <=60 kg, Cr >=133 micromol/L [1.5 mg/dL]) are met!',
    incorrectOptionExplanations: {
      '0': '12 months of warfarin + aspirin + ticagrelor causes catastrophic major/intracranial haemorrhage (Class III against ticagrelor/prasugrel in triple therapy and Class III against prolonged triple therapy!).',
      '2': 'ACTIVE-W proved DAPT (aspirin + clopidogrel) is vastly inferior to OAC for AF stroke prevention — OAC must NEVER be omitted in CHA2DS2-VA 4!',
      '3': 'Off-label arbitrary under-dosing of apixaban (2.5 mg BD when patient is 73 yr, 68 kg, normal Cr — 0 of 3 criteria!) dramatically increases ischaemic stroke without reducing bleeding!',
      '4': 'AFIRE and EPIC-CAD (NEJM 2024) proved continuing an antiplatelet past 12 months alongside OAC in stable CAD+AF INCREASES major bleeding and offers ZERO ischaemic benefit -> transition to OAC monotherapy!',
    },
    pathophysiology:
      'Combining VKA + aspirin + potent P2Y12 inhibition simultaneously blocks coagulation factors, platelet COX-1/gastric cytoprotection, and ADP receptors, producing exponential haemorrhage; targeted DOAC + clopidogrel preserves dual protection with >50% less bleeding.',
    clinicalReasoning:
      'AF + uncomplicated ACS/PCI timeline (AUGUSTUS + 2023/2024 ESC Class I): (1) <=1 week (to discharge; max 1 mo if high stent risk): Full-dose DOAC + Clopidogrel + Aspirin; (2) To 12 mo (6 mo CCS): Full-dose DOAC + Clopidogrel + PPI (NO prasugrel/ticagrelor, NO off-label DOAC under-dosing!); (3) >12 mo: LIFELONG DOAC MONOTHERAPY (AFIRE / EPIC-CAD)!',
    clinicalManagementImplications:
      'Prescribe PPI gastroprotection for the entire duration of combined OAC + antiplatelet therapy, verify apixaban 5 mg BD meets full-dose criteria (0 of 3 reduction factors), and clearly document the 12-month clopidogrel stop date.',
    examinationPearl:
      'AF + PCI/ACS (AUGUSTUS + 2023/2024 ESC Class I): <=1 week triple therapy (max 1 mo if high stent risk) -> Full-dose DOAC (apixaban > VKA) + CLOPIDOGREL (NO prasugrel/ticagrelor!) + PPI for 12 mo (6 mo CCS) -> LIFELONG DOAC MONOTHERAPY (AFIRE/EPIC-CAD)! NEVER off-label under-dose apixaban!',
    commonExaminationTrap:
      'Continuing triple therapy for 6–12 months, using ticagrelor/prasugrel with OAC, or off-label reducing apixaban to 2.5 mg BD.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-augustus', 'trial-aristotle'],
    relatedModuleLinks: ['angiography', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0418',
    batchId: 'phase-7a-batch-09',
    title: 'Primary prevention ICD eligibility in ischaemic versus non-ischaemic HFrEF — MADIT-II, SCD-HeFT, DANISH age interaction, and post-MI waiting periods',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Sudden cardiac death prevention — primary prevention ICD indications',
    learningObjective: 'Distinguish Class I primary prevention ICD indications in ischaemic HFrEF (LVEF <=35% after >=3 months GDMT, >=40 days post-MI and >=90 days post-revascularisation — MADIT-II, SCD-HeFT, DINAMIT/IRIS) from non-ischaemic DCM (Class IIa in 2022 ESC VA/SCD after DANISH showed overall mortality neutrality but clear SCD benefit in younger patients <70 years and CMR LGE/high-risk genotypes).',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '62-year-old man recovering 18 days after a large anterior STEMI treated with primary PCI (LVEF 29% on predischarge echo), with NO sustained VT/VF beyond the first 48 hours.',
    medicalHistory: 'Anterior STEMI 18 days ago; started on sacubitril/valsartan, bisoprolol, eplerenone, and dapagliflozin; NYHA Class II, zero syncope or late sustained VT.',
    clinicalExamination: 'BP 116/72 mmHg, HR 64 bpm, euvolaemic, healing radial site.',
    clinicalVignette:
      'A 62-year-old man is evaluated 18 days after a primary-PCI-treated anterior STEMI with LVEF 29% (NYHA Class II, zero sustained VT/VF after the first 48 hours). He asks why his cardiologist is NOT implanting a permanent primary-prevention ICD today, and when he should be reassessed. Based on DINAMIT, IRIS, MADIT-II, SCD-HeFT, and the 2022 ESC VA/SCD Guidelines, what is the accurate Class I timing rule — and how does primary prevention ICD evidence differ in non-ischaemic DCM (DANISH)?',
    investigations: [
      { label: 'Post-MI Timeline & LVEF', value: 'Day 18 post-anterior STEMI + primary PCI; LVEF 29%; zero late (>48 h) sustained VT/VF', abnormal: true },
      { label: 'GDMT Status', value: 'Recently initiated on quadruple HFrEF GDMT (18 days)', abnormal: false },
    ],
    options: [
      'Implant a permanent primary-prevention ICD immediately at day 18 because DINAMIT and IRIS proved early post-MI ICDs cut all-cause mortality by 40%',
      'Never implant a primary-prevention ICD in ischaemic cardiomyopathy because DANISH proved ICDs are completely ineffective in all heart failure patients',
      'DEFER PERMANENT PRIMARY-PREVENTION ICD IMPLANTATION UNTIL AT LEAST 40 DAYS POST-MI (and >=90 DAYS POST-REVASCULARISATION / >=3 MONTHS OF OPTIMISED GDMT — CLASS III against routine early <40-day post-MI ICD because DINAMIT and IRIS proved ZERO all-cause mortality reduction as non-arrhythmic/re-infarction deaths offset arrhythmic deaths AND stunned myocardium frequently recovers LVEF >35% on quadruple GDMT!); if LVEF remains <=35% (NYHA II–III, >1 yr survival) at reassessment -> CLASS I ICD (MADIT-II / SCD-HeFT)! Contrast with NON-ISCHAEMIC DCM: DANISH showed neutral overall all-cause death (HR 0.87, p=0.28) with a strong AGE INTERACTION (significant survival benefit in age <70 years, HR 0.70!), downgrading routine NICM primary ICD to CLASS IIa in 2022 ESC VA/SCD (guided by age, CMR LGE scar, and genotype!)',
      'Wait at least 2 full years after myocardial infarction before checking repeat LVEF for ICD candidacy',
      'Implant a permanent primary-prevention ICD ONLY in NYHA Class IV refractory end-stage patients with life expectancy <6 months',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Primary prevention ICD timing and ischaemic vs non-ischaemic distinctions are fundamental cardiology board staples! (1) MANDATORY POST-MI / POST-REVASC WAITING PERIOD (CLASS III if too early!): NEVER implant a routine primary-prevention ICD within <40 DAYS of acute MI (DINAMIT & IRIS trials showed ZERO overall survival gain — lower sudden death was completely cancelled out by higher non-arrhythmic HF/ischaemic death!) OR within <90 DAYS of PCI/CABG revascularisation OR before >=3 MONTHS OF OPTIMISED QUADRUPLE GDMT (because stunned myocardium + ARNI/BB/MRA/SGLT2i often recover LVEF above 35%!). (Exception: Sustained monomorphic VT/VF occurring >48 hours post-MI WITHOUT reversible ischaemia = SECONDARY prevention ICD, no 40-day wait!). (2) ISCHAEMIC HFrEF AFTER WAITING PERIOD (LVEF <=35%, NYHA II–III, >1 yr life expectancy): CLASS I (Level A — MADIT-II [LVEF <=30%, -31% death] & SCD-HeFT [LVEF <=35%, -23% death]!). (3) NON-ISCHAEMIC DCM (DANISH trial, NEJM 2016): On modern GDMT + CRT (58% had CRT!), primary ICD cut SCD by 50% (HR 0.50) but did NOT significantly cut all-cause mortality overall (HR 0.87, p=0.28) due to competing non-arrhythmic death in older patients — YET showed a major survival benefit in patients <70 YEARS OLD (HR 0.70)! Consequently, 2022 ESC VA/SCD downgraded routine NICM primary ICD (LVEF <=35%) to CLASS IIa (Level A), prioritising younger patients, CMR mid-wall LGE scar, and high-risk genotypes (LMNA/FLNC/PLN/DSP)! (4) NEVER implant primary prevention ICD in refractory NYHA Class IV (unless LVAD/transplant/CRT candidate) or <1 year life expectancy (Class III)!',
    incorrectOptionExplanations: {
      '0': 'DINAMIT and IRIS proved early (<40 days) post-MI primary prevention ICDs do NOT reduce all-cause mortality (Class III contraindicated!).',
      '1': 'DANISH studied NON-ISCHAEMIC cardiomyopathy only (and STILL showed survival benefit in NICM <70 yr!); ischaemic HFrEF LVEF <=35% remains solid CLASS I (Level A — MADIT-II / SCD-HeFT)!',
      '3': 'Reassessment is performed at 6–12 weeks (>=40 days post-MI / >=90 days post-revasc / >=3 months GDMT), NOT delayed 2 years!',
      '4': 'Refractory NYHA Class IV (without CRT/LVAD/transplant candidacy) and life expectancy <1 year are CLASS III CONTRAINDICATIONS to ICD implantation!',
    },
    pathophysiology:
      'Early post-MI LV dysfunction includes reversible myocardial stunning and remodelling responsive to quadruple GDMT, while early mortality is dominated by recurrent ischaemia/pump failure rather than isolated scar-mediated re-entrant VT; chronic scar (>40–90 d) confers sustained arrhythmic hazard.',
    clinicalReasoning:
      'Primary Prevention ICD rules (2022 ESC VA/SCD): Wait >=40 d post-MI & >=90 d post-revasc & >=3 mo GDMT (DINAMIT/IRIS Class III early!) -> Repeat LVEF <=35% + NYHA II–III + >1 yr survival: Ischaemic = CLASS I (MADIT-II/SCD-HeFT); Non-ischaemic = CLASS IIa (DANISH: best if age <70, CMR LGE, or high-risk gene)!',
    clinicalManagementImplications:
      'Up-titrate quadruple GDMT rapidly per STRONG-HF, repeat TTE at 3 months (>=90 days post-PCI), and implant primary-prevention ICD if LVEF persists <=35%.',
    examinationPearl:
      'Primary Prevention ICD Waiting Rule: Wait >=40 days post-MI, >=90 days post-PCI/CABG, & >=3 months GDMT (DINAMIT/IRIS = Class III early)! After wait (LVEF <=35%, NYHA II–III, >1 yr survival): Ischaemic = CLASS I (MADIT-II/SCD-HeFT); Non-ischaemic = CLASS IIa in ESC (DANISH: neutral overall, survival benefit in age <70 yr)!',
    commonExaminationTrap:
      'Implanting a primary prevention ICD at day 18 post-STEMI (Class III!), or quoting DANISH as invalidating ICDs in ischaemic cardiomyopathy.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-madit-ii', 'trial-scd-heft', 'trial-danish'],
    relatedModuleLinks: ['ecg', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0419',
    batchId: 'phase-7a-batch-09',
    title: 'Cardiac resynchronisation therapy (CRT) ECG selection — Class I true LBBB >=150 ms versus non-LBBB and Class III narrow QRS <130 ms',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Cardiac resynchronisation therapy — QRS morphology and width stratification',
    learningObjective: 'Stratify cardiac resynchronisation therapy (CRT) recommendation classes accurately by rhythm, QRS morphology, and QRS duration in symptomatic HFrEF (LVEF <=35% on GDMT): Class I (Level A) for sinus rhythm + LBBB + QRS >=150 ms (COMPANION, CARE-HF, MADIT-CRT, RAFT); Class IIa for LBBB 130–149 ms or non-LBBB >=150 ms; Class IIb for non-LBBB 130–149 ms; and Class III (HARM!) for QRS <130 ms without pacing indication (EchoCRT).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old woman with symptomatic non-ischaemic HFrEF (LVEF 27%, NYHA Class II–III) despite 6 months of maximally tolerated quadruple GDMT.',
    medicalHistory: 'Sinus rhythm on ECG with strict true left bundle branch block (QRS duration 164 ms — broad notched R waves in I, aVL, V5–V6); eGFR 72, no angina.',
    clinicalExamination: 'BP 114/68 mmHg, HR 66 bpm regular, mild exertional dyspnoea, clear chest.',
    clinicalVignette:
      'A 64-year-old woman with symptomatic non-ischaemic HFrEF (LVEF 27%, NYHA Class II–III) remains symptomatic after 6 months of optimised quadruple GDMT. Her 12-lead ECG shows sinus rhythm with a classic strict LBBB morphology and QRS duration of 164 ms. Under the 2021 ESC Pacing/CRT Guidelines and 2022 AHA/ACC/HFSA HF Guidelines (COMPANION, CARE-HF, MADIT-CRT, RAFT), what is her CRT recommendation class — and at what QRS duration does CRT become CLASS III (HARM — EchoCRT)?',
    investigations: [
      { label: '12-Lead ECG', value: 'Sinus rhythm, strict true LBBB morphology, QRS duration = 164 ms (>=150 ms!)', abnormal: true },
      { label: 'Transthoracic Echo', value: 'LVEF 27% despite 6 months of maximally tolerated quadruple GDMT', abnormal: true },
    ],
    options: [
      'CRT is Class IIb optional in LBBB >=150 ms, and Class I recommended when QRS is <120 ms with echocardiographic mechanical dyssynchrony',
      'CRT is indicated ONLY in patients with RBBB morphology and is ineffective in LBBB',
      'CRT is indicated ONLY in NYHA Class IV end-stage patients and has never shown benefit in NYHA Class II (MADIT-CRT / RAFT)',
      'CRT (CRT-D or CRT-P) IS CLASS I, LEVEL A RECOMMENDED (the single strongest CRT responder phenotype: SINUS RHYTHM + LVEF <=35% on GDMT + LBBB + QRS >=150 ms — proven in COMPANION, CARE-HF, MADIT-CRT, and RAFT to slash all-cause mortality, HF hospitalisation, and drive marked LV reverse remodelling across NYHA Class II, III, and ambulatory IV!), WHEREAS CRT IS CLASS III (HARM!) WHEN QRS IS <130 ms without a bradycardia pacing indication (EchoCRT proved an 81% INCREASE in all-cause mortality when implanting CRT in narrow QRS <130 ms even if echo showed mechanical dyssynchrony!)',
      'Implant a single-chamber RV apical pacemaker to narrow her LBBB QRS duration',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Memorising the EXACT 2021 ESC Pacing/CRT & 2022 AHA/ACC/HFSA CRT ECG stratification grid guarantees points on every cardiology examination! In symptomatic HFrEF (LVEF <=35%, NYHA II–IV ambulatory, optimised GDMT >=3 months, SINUS RHYTHM): (1) LBBB + QRS >=150 ms = CLASS I, LEVEL A (strongest survival & reverse-remodelling benefit across COMPANION, CARE-HF, MADIT-CRT [NYHA I–II!], and RAFT [NYHA II–III!] — especially super-responders in female NICM with wide true LBBB!); (2) LBBB + QRS 130–149 ms = CLASS IIa (Level B in ESC; Class IIa in ACC/AHA); (3) Non-LBBB (RBBB/IVCD) + QRS >=150 ms = CLASS IIa (Level B in ESC; Class IIa/IIb in ACC/AHA); (4) Non-LBBB + QRS 130–149 ms = CLASS IIb (Level B); (5) QRS <130 ms (WITHOUT a high-burden bradycardia pacing indication!) = CLASS III, LEVEL A (HARM!) — the landmark EchoCRT trial (NEJM 2013) was STOPPED EARLY FOR HARM because CRT in QRS <130 ms (despite echocardiographic dyssynchrony!) SIGNIFICANTLY INCREASED ALL-CAUSE MORTALITY (HR 1.81, p=0.02)! (Bonus nuance: If an HFrEF patient HAS a high-burden AV block pacing indication -> CRT is Class I REGARDLESS of baseline QRS width/NYHA class — BLOCK-HF!)',
    incorrectOptionExplanations: {
      '0': 'This reverses reality completely: LBBB >=150 ms is CLASS I (Level A), whereas QRS <130 ms with echo dyssynchrony is CLASS III (HARM — EchoCRT increased mortality 81%!)!',
      '1': 'TRUE LBBB derives by far the GREATEST benefit from CRT (Class I >=150 ms), whereas pure RBBB derives far less benefit (Class IIa/IIb)!',
      '2': 'MADIT-CRT and RAFT definitively proved CRT reduces HF events and mortality in mildly symptomatic NYHA Class II HFrEF!',
      '4': 'Single-chamber RV apical pacing creates WORSE LBBB-like dyssynchrony and worsens HFrEF!',
    },
    pathophysiology:
      'True LBBB delays lateral/posterolateral LV electrical activation by >150 ms, causing wasted early septal contraction against a relaxed lateral wall; biventricular CRT pre-excites the late lateral wall via the coronary sinus lead, restoring synchronous systole and driving dramatic LV reverse remodelling.',
    clinicalReasoning:
      'CRT ECG Grid (HFrEF LVEF <=35% on GDMT, Sinus Rhythm): LBBB >=150 ms = CLASS I (A)! LBBB 130–149 or non-LBBB >=150 = CLASS IIa! Non-LBBB 130–149 = CLASS IIb! QRS <130 ms (no AV block) = CLASS III HARM (EchoCRT: death HR 1.81)!',
    clinicalManagementImplications:
      'Implant CRT-D (or CRT-P after shared decision-making considering age 64, NICM super-responder potential, and DANISH/CMR LGE), ensure >98% biventricular pacing post-implant, and continue full quadruple GDMT.',
    examinationPearl:
      'CRT ECG Class Grid (Sinus rhythm, LVEF <=35% on GDMT): LBBB >=150 ms = CLASS I (Level A — COMPANION, CARE-HF, MADIT-CRT, RAFT)! LBBB 130–149 / non-LBBB >=150 = CLASS IIa! QRS <130 ms (no pacing need) = CLASS III HARM (EchoCRT: +81% mortality even with echo dyssynchrony)!',
    commonExaminationTrap:
      'Using echocardiographic mechanical dyssynchrony to justify CRT in narrow QRS <130 ms (Class III HARM — EchoCRT!), or forgetting NYHA Class II qualifies.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-companion', 'trial-care-hf', 'trial-madit-crt', 'trial-raft'],
    relatedModuleLinks: ['ecg', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0420',
    batchId: 'phase-7a-batch-09',
    title: 'Subcutaneous ICD (S-ICD) versus transvenous ICD selection — vascular/infection benefits and strict pacing/ATP contraindications',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Defibrillator selection — subcutaneous ICD eligibility and exclusions',
    learningObjective: 'Select a subcutaneous ICD (S-ICD — Class IIa in 2022 ESC VA/SCD & PRAETORIAN trial) for patients requiring defibrillation without pacing/ATP (young patients, channelopathies, difficult venous access, haemodialysis, prior CIED infection), while strictly excluding patients needing bradycardia pacing, CRT, or painless antitachycardia pacing (ATP) for recurrent monomorphic VT.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '68-year-old man with ischaemic cardiomyopathy (LVEF 28%) requiring an ICD after recurrent symptomatic monomorphic scar-related VT (175 bpm) and intermittent symptomatic second-degree Mobitz Type II AV block.',
    medicalHistory: 'Prior inferior-anterior MI, recurrent haemodynamically tolerated monomorphic VT at 175 bpm (previously terminated smoothly by burst pacing in the EP lab), intermittent Mobitz II AV block, QRS 158 ms (LBBB).',
    clinicalExamination: 'BP 116/70 mmHg, HR 52 bpm, mild dyspnoea.',
    clinicalVignette:
      'A 68-year-old man with ischaemic cardiomyopathy (LVEF 28%), LBBB (QRS 158 ms), intermittent Mobitz Type II AV block, and recurrent monomorphic scar-related VT (175 bpm) is referred for ICD implantation. A junior clinician suggests implanting a totally extrathoracic SUBCUTANEOUS ICD (S-ICD) to eliminate transvenous lead complications. Why is an S-ICD STRICTLY UNSUITABLE for this patient — and which exact patient phenotype IS the ideal Class IIa candidate for an S-ICD?',
    investigations: [
      { label: 'Conduction & Rhythm Needs', value: 'Intermittent Mobitz II AV block (needs bradycardia pacing!), LBBB QRS 158 ms (needs CRT!), recurrent monomorphic scar VT (needs painless ATP!)', abnormal: true },
      { label: 'Echocardiography', value: 'Ischaemic cardiomyopathy, LVEF 28%', abnormal: true },
    ],
    options: [
      'An S-ICD delivers superior painless antitachycardia pacing (ATP) and biventricular CRT pacing compared with transvenous ICDs',
      'An S-ICD is contraindicated solely because it cannot deliver high-energy 80-Joule defibrillation shocks for ventricular fibrillation',
      'An S-ICD requires an open thoracotomy and epicardial patches, making it unsuitable in patients over age 65',
      'An S-ICD is contraindicated in ALL patients with ischaemic heart disease regardless of pacing or ATP needs',
      'AN S-ICD IS STRICTLY CONTRAINDICATED / UNSUITABLE HERE BECAUSE IT CANNOT PROVIDE CHRONIC BRADYCARDIA PACING (only transient 30-second post-shock backup!), CANNOT PROVIDE CARDIAC RESYNCHRONISATION THERAPY (CRT!), AND CANNOT DELIVER PAINLESS ANTITACHYCARDIA PACING (ATP) FOR RECURRENT MONOMORPHIC VT (this patient needs a transvenous CRT-D!) — BY CONTRAST, S-ICD IS CLASS IIa RECOMMENDED (2022 ESC VA/SCD & PRAETORIAN trial) IN PATIENTS WITH AN ICD INDICATION WHO HAVE NO NEED FOR PACING, CRT, OR ATP — especially YOUNG PATIENTS (long lifetime lead-failure risk), CHANNELOPATHIES (Brugada/LQTS), DIFFICULT VENOUS ACCESS, HAEMODIALYSIS, OR PRIOR CIED INFECTION (after passing pre-implant ECG T-wave oversensing screening!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The SUBCUTANEOUS ICD (S-ICD — generator placed in the left mid-axillary pocket with a single parasternal subcutaneous shocking coil entirely OUTSIDE the heart and vasculature!) eliminates transvenous lead endocarditis, systemic bacteraemia, pneumothorax, cardiac perforation, and subclavian vein occlusion! In the landmark PRAETORIAN trial (NEJM 2020), S-ICD was NON-INFERIOR to transvenous ICD on the composite of device-related complications and inappropriate shocks (with markedly fewer lead-related complications!). Under the 2022 ESC VA/SCD Guidelines: S-ICD is CLASS IIa (Level B) as an alternative to a transvenous ICD WHEN PACING FOR BRADYCARDIA, CRT, OR ANTITACHYCARDIA PACING (ATP) IS NOT NEEDED — and is PARTICULARLY ADVANTAGEOUS (Class IIa) in: (1) Young patients (inherited channelopathies like Brugada/LQTS, HCM, idiopathic VF — avoiding decades of intravascular lead wear/fracture!); (2) Prior CIED endocarditis/infection; (3) Haemodialysis / immunosuppressed patients (high bacteraemia risk!); (4) Absent/occluded central venous access or congenital intracardiac shunts (paradoxical embolism risk from transvenous leads!). CONVERSELY, S-ICD IS STRICTLY UNSUITABLE whenever a patient needs: (a) CHRONIC BRADYCARDIA PACING (S-ICD only gives brief 30-second transcutaneous-like post-shock pacing!); (b) CRT (here LBBB 158 ms + LVEF 28% -> needs CRT-D!); (c) PAINLESS ATP for recurrent monomorphic VT (every S-ICD therapy is a painful 80 J shock!); OR (d) Fails pre-implant surface ECG screening (risk of T-wave oversensing -> inappropriate shocks!).',
    incorrectOptionExplanations: {
      '0': 'An S-ICD has ZERO intravascular leads inside the heart, so it CANNOT deliver chronic bradycardia pacing, CRT, or painless ATP!',
      '1': 'An S-ICD delivers reliable 80 J defibrillation shocks for VF — its limitation is lack of bradycardia pacing, CRT, and ATP, NOT inability to defibrillate VF!',
      '2': 'S-ICD implantation is entirely extrathoracic/subcutaneous (no thoracotomy or sternotomy!) — its exclusion here is pacing/CRT/ATP need, not age.',
      '3': 'Ischaemic cardiomyopathy patients WITHOUT pacing, CRT, or recurrent monomorphic VT/ATP needs CAN receive an S-ICD (nearly 70% of PRAETORIAN patients had ischaemic heart disease!).',
    },
    pathophysiology:
      'Because the S-ICD lead sits subcutaneously along the sternum without direct myocardial contact, pacing thresholds are too high for chronic bradycardia pacing, biventricular resynchronisation, or low-energy painless burst ATP.',
    clinicalReasoning:
      'S-ICD (PRAETORIAN / 2022 ESC Class IIa) vs Transvenous ICD/CRT-D: Ideal S-ICD = Young/channelopathy/dialysis/prior CIED infection/no venous access + NO pacing/CRT/ATP need + passes ECG T-wave screening! Absolute S-ICD exclusions = Needs bradycardia pacing, needs CRT, OR recurrent monomorphic VT needing painless ATP!',
    clinicalManagementImplications:
      'Implant a transvenous CRT-D for this patient (addressing Mobitz II AV block, LBBB 158 ms CRT Class I indication, and painless ATP + defibrillation for monomorphic scar VT simultaneously!).',
    examinationPearl:
      'Subcutaneous ICD (S-ICD — PRAETORIAN / 2022 ESC Class IIa): Zero intravascular leads -> Ideal for young/channelopathies, prior CIED infection, haemodialysis, occluded veins! STRICTLY EXCLUDED if patient needs (1) Bradycardia pacing, (2) CRT, or (3) Painless ATP for monomorphic VT (and must pass ECG T-wave oversensing screen)!',
    commonExaminationTrap:
      'Choosing an S-ICD in a patient with AV block, LBBB requiring CRT, or recurrent monomorphic scar VT needing painless ATP.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0421',
    batchId: 'phase-7a-batch-09',
    title: 'Classical low-flow, low-gradient severe aortic stenosis with reduced LVEF — low-dose dobutamine stress echo and CT aortic valve calcium scoring',
    category: 'Valvular heart disease',
    subcategory: 'Aortic stenosis — classical low-flow low-gradient AS workup (DSE & CT calcium)',
    learningObjective: 'Evaluate classical low-flow, low-gradient aortic stenosis (LVEF <50%, AVA <=1.0 cm^2, mean gradient <40 mmHg, SVi <=35 mL/m^2) using low-dose dobutamine stress echocardiography (<=20 mcg/kg/min) to separate TRUE severe AS (AVA <=1.0 cm^2, mean gradient >=40 mmHg / Vmax >=4.0 m/s) from PSEUDO-severe AS (AVA >1.0 cm^2), and apply non-contrast CT aortic valve calcium scoring (Men >=2,000 AU, Women >=1,200 AU) when contractile reserve (<20% SV rise) is absent.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '74-year-old man with NYHA Class III dyspnoea, calcific aortic valve disease, and reduced LVEF of 32%.',
    medicalHistory: 'Prior non-Q-wave MI, LVEF 32%, normal BP 118/72 mmHg; resting TTE shows AVA 0.78 cm^2, mean gradient ONLY 26 mmHg, peak velocity 3.2 m/s, and stroke volume index (SVi) 28 mL/m^2.',
    clinicalExamination: 'BP 118/72 mmHg, HR 74 bpm, soft grade 2/6 systolic ejection murmur at right upper sternal border, mild basal crackles.',
    clinicalVignette:
      'A 74-year-old symptomatic man with classical low-flow, low-gradient aortic stenosis (LVEF 32%, AVA 0.78 cm^2, mean gradient 26 mmHg, SVi 28 mL/m^2) undergoes a LOW-DOSE DOBUTAMINE STRESS ECHOCARDIOGRAM (up to 20 mcg/kg/min). At peak low-dose dobutamine, his LV stroke volume increases by ONLY 9% (<20% — ABSENT CONTRACTILE RESERVE!), mean gradient rises only to 31 mmHg, and AVA remains 0.80 cm^2. Under the 2025 ESC/EACTS VHD and ASE/EACVI Aortic Stenosis Guidelines, what is the NEXT DEFINITIVE TEST to prove TRUE severe calcific AS and what Agatston calcium score threshold confirms severe AS in a MAN versus a WOMAN?',
    investigations: [
      { label: 'Resting TTE', value: 'Classical LFLG AS: LVEF 32%, AVA 0.78 cm^2, mean gradient 26 mmHg (<40), SVi 28 mL/m^2 (<=35)', abnormal: true },
      { label: 'Low-Dose Dobutamine Stress Echo', value: 'Stroke volume rose only +9% (<20% -> ABSENT flow/contractile reserve -> indeterminate DSE!)', abnormal: true },
    ],
    options: [
      'Order a NON-CONTRAST ECG-GATED CARDIAC CT AORTIC VALVE CALCIUM SCORE (Agatston score — CLASS I/IIa in ESC & ACC/AHA VHD Guidelines whenever DSE is indeterminate/absent contractile reserve OR in paradoxical LFLG AS with preserved LVEF!): TRUE SEVERE AS IS LIKELY AT >=2,000 AU IN MEN AND >=1,200 AU IN WOMEN (and very likely at >=3,000 AU in men / >=1,600 AU in women!) — confirming TRUE severe AS eligible for TAVI/SAVR (remember absent contractile reserve increases surgical risk, favouring TAVI, yet patients STILL benefit dramatically from valve replacement compared with dismal medical survival!)',
      'Diagnose pseudo-severe aortic stenosis immediately because mean gradient failed to reach 40 mmHg on dobutamine, and withhold valve intervention permanently',
      'Escalate dobutamine infusion to 50 mcg/kg/min plus atropine 2 mg to force stroke volume above 20%',
      'Absent contractile reserve (<20% SV increase) is an absolute Class III contraindication to both SAVR and TAVI',
      'Perform exercise treadmill testing on a Bruce protocol to raise his transvalvular gradient above 40 mmHg',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CLASSICAL LOW-FLOW, LOW-GRADIENT AORTIC STENOSIS (LVEF <50%, AVA <=1.0 cm^2, mean gradient <40 mmHg, SVi <=35 mL/m^2) poses a crucial question: Is the valve TRULY severely stenotic (just unable to generate a 40 mmHg gradient because the weak LV has low flow?), OR is it PSEUDO-SEVERE AS (a mildly/moderately diseased valve that simply fails to open fully under weak LV output — treated with HFrEF GDMT, NOT AVR!)? Step 1: LOW-DOSE DOBUTAMINE STRESS ECHO (DSE — max 20 mcg/kg/min, NEVER high-dose 40–50 mcg/kg/min + atropine which induces dangerous ischaemia/arrhythmia!): (a) Flow reserve PRESENT (stroke volume increases >=20%) + AVA stays <=1.0 cm^2 & mean gradient >=40 mmHg (Vmax >=4.0 m/s) = TRUE SEVERE AS -> CLASS I AVR/TAVI! (b) Flow reserve PRESENT + AVA opens >1.0 cm^2 (gradient stays <40) = PSEUDO-SEVERE AS -> HFrEF GDMT (NO AVR)! (c) ABSENT FLOW RESERVE (stroke volume increases <20% — THIS PATIENT at +9%!) -> DSE is INDETERMINATE! Step 2: NON-CONTRAST ECG-GATED CT AORTIC VALVE CALCIUM SCORE (Agatston score — flow-independent anatomical gold standard!): SEX-SPECIFIC SEVERE AS THRESHOLDS (memorise cold!): MEN: Severe likely >=2,000 AU (very likely >=3,000 AU; unlikely <1,600 AU); WOMEN: Severe likely >=1,200 AU (very likely >=1,600 AU; unlikely <800 AU)! Crucially, ABSENT CONTRACTILE RESERVE DOES NOT CONTRAINDICATE INTERVENTION — it raises open surgical mortality (making transfemoral TAVI particularly attractive!), yet confirmed true severe AS patients with no flow reserve STILL achieve dramatic LVEF recovery and survival benefit after TAVI/SAVR vs medical therapy!',
    incorrectOptionExplanations: {
      '1': 'Pseudo-severe AS requires stroke volume to rise >=20% AND the valve to open up to AVA >1.0 cm^2; when SV rises only 9%, the low gradient simply reflects absent flow reserve (indeterminate DSE -> needs CT calcium score!).',
      '2': 'Low-dose DSE for AS stops strictly at <=20 mcg/kg/min WITHOUT atropine (high-dose dobutamine in severe AS + LVEF 32% precipitates lethal VT/VF and ischaemic collapse!).',
      '3': 'TOPAS and contemporary TAVI registries proved patients WITHOUT contractile reserve still derive huge LVEF improvement and survival benefit from TAVI/SAVR once true severe AS is confirmed by CT calcium score (Class IIa)!',
      '4': 'Exercise treadmill testing is strictly CONTRAINDICATED in SYMPTOMATIC severe AS (NYHA Class III here!).',
    },
    pathophysiology:
      'Transvalvular pressure gradient varies with the SQUARE of transvalvular flow (delta P ∝ Q^2); depressed LV stroke volume causes a deceptively low gradient (<40 mmHg) despite a critically narrowed calcific orifice — independently quantified by sex-specific CT Agatston valve calcium burden.',
    clinicalReasoning:
      'Classical LFLG AS (LVEF <50%, AVA <=1.0, MG <40, SVi <=35) -> Low-dose DSE (<=20 mcg/kg/min): SV >=20% & AVA <=1.0/MG >=40 = True severe (Class I AVR/TAVI); SV >=20% & AVA >1.0 = Pseudo-severe (GDMT); SV <20% (No flow reserve!) -> CT Aortic Valve Calcium Score (Severe: MEN >=2,000 AU, WOMEN >=1,200 AU!) -> TAVI/SAVR!',
    clinicalManagementImplications:
      'Perform non-contrast ECG-gated CT aortic valve calcium scoring (plus contrast TAVI CT planning simultaneously if feasible), evaluate coronary anatomy, and discuss TAVI vs SAVR at the Heart Team.',
    examinationPearl:
      'Classical LFLG AS (LVEF <50%, AVA <=1.0, MG <40): Low-dose DSE (<=20 mcg/kg/min) -> If NO contractile reserve (<20% SV rise) -> NON-CONTRAST CT AORTIC VALVE CALCIUM SCORE! Severe AS thresholds: MEN >=2,000 AU, WOMEN >=1,200 AU! Absent flow reserve does NOT contraindicate TAVI!',
    commonExaminationTrap:
      'Calling absent flow reserve "pseudo-severe AS" or assuming absent contractile reserve contraindicates TAVI, or mixing up the sex-specific CT calcium thresholds (Men 2,000 / Women 1,200 AU).',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['echo', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0422',
    batchId: 'phase-7a-batch-09',
    title: 'SAVR versus TAVI lifetime management in severe symptomatic aortic stenosis — ESC vs ACC/AHA age thresholds and PARTNER 3 / Evolut Low Risk',
    category: 'Valvular heart disease',
    subcategory: 'Aortic stenosis — Heart Team selection of SAVR versus TAVI',
    learningObjective: 'Compare 2025 ESC/EACTS versus 2020 ACC/AHA VHD age and anatomical criteria for SAVR versus transfemoral TAVI in severe symptomatic aortic stenosis (integrating PARTNER 3 and Evolut Low Risk 4–5 year outcomes), weighing lifetime durability, bicuspid anatomy, concomitant ascending aortopathy/multivessel CAD, and coronary re-access.',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '62-year-old active man with severe symptomatic bicuspid calcific aortic stenosis (AVA 0.70 cm^2, mean gradient 56 mmHg) and an ascending aortic aneurysm of 48 mm.',
    medicalHistory: 'Healthy, active 62-year-old (STS surgical risk 0.9%, life expectancy >20 years); Sievers Type 1 heavily calcified raphe bicuspid aortic valve, ascending aorta 48 mm, normal coronary arteries.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, robust physical habitus, grade 4/6 harsh aortic systolic murmur.',
    clinicalVignette:
      'A healthy, low-surgical-risk 62-year-old man (STS 0.9%, >20-year life expectancy) has severe symptomatic calcific aortic stenosis on a heavily calcified Sievers Type 1 BICUSPID aortic valve PLUS a concomitant 48 mm ASCENDING AORTIC ANEURYSM. He asks whether transfemoral TAVI (supported by PARTNER 3 and Evolut Low Risk in low-risk trileaflet patients) or Surgical Aortic Valve Replacement (SAVR) with ascending aortic repair is recommended under BOTH ESC and ACC/AHA VHD Guidelines?',
    investigations: [
      { label: 'Patient & Risk Profile', value: 'Age 62 years, STS 0.9% (low surgical risk), >20-year life expectancy', abnormal: false },
      { label: 'CT & Echo Anatomy', value: 'Severe AS (AVA 0.70 cm^2, MG 56 mmHg), heavily calcified Sievers Type 1 BICUSPID valve, ascending aortic aneurysm 48 mm (>=45 mm concurrent surgical threshold!)', abnormal: true },
    ],
    options: [
      'Transfemoral TAVI is Class I preferred over SAVR because PARTNER 3 and Evolut Low Risk enrolled predominantly 60-year-old bicuspid patients with ascending aortic aneurysms',
      'SURGICAL AORTIC VALVE REPLACEMENT (SAVR — with concomitant ascending aortic replacement, given ascending aorta >=45 mm during AVR!) IS CLEARLY CLASS I RECOMMENDED BY BOTH ESC AND ACC/AHA GUIDELINES! Across BOTH guidelines, SAVR is Class I preferred in younger low-risk patients (ESC <70–75 years; ACC/AHA <65 years or life expectancy >20 years — with mechanical valve strongly considered in age <60–65 for lifelong durability!), AND specifically when concomitant ASCENDING AORTOPATHY (>=45 mm), heavily calcified BICUSPID anatomy (excluded from PARTNER 3 & Evolut Low Risk!), complex multivessel CAD, or concomitant severe MV/TV disease is present — whereas transfemoral TAVI is Class I in older patients (ESC >=70–75 yr; ACC/AHA >80 yr; shared Heart Team decision in the intermediate age zone [65–80 yr ACC/AHA] for suitable trileaflet anatomy per PARTNER 3 & Evolut Low Risk!)',
      'Perform isolated transfemoral TAVI first and ignore the 48 mm ascending aortic aneurysm because TAVI regresses aortic dilatation',
      'Both ESC and ACC/AHA strictly prohibit transfemoral TAVI in all low-surgical-risk patients regardless of age',
      'Perform percutaneous balloon aortic valvuloplasty every 2 years until he reaches age 75',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Lifetime Heart Team management of severe symptomatic aortic stenosis balances SAVR vs transfemoral TAVI across age, life expectancy, and anatomy — with a subtle ESC vs ACC/AHA comparison that boards love! (1) LOW-RISK TAVI TRIALS (PARTNER 3 [SAPIEN 3] & EVOLUT LOW RISK [self-expanding]): Proved transfemoral TAVI was non-inferior/superior to SAVR on early death/stroke/rehospitalisation with durable 4–5 year outcomes — CRITICAL CAVEAT: Mean patient age was ~73–74 years AND both trials EXCLUDED BICUSPID VALVES, concomitant aortopathy >=45 mm, severe LVOT calcium, and complex CAD! (2) GUIDELINES COMPARISON: (a) ACC/AHA 2020 VHD: Age <65 yr (or life expectancy >20 yr) = SAVR Class I; Age >80 yr (or life expectancy <10 yr) = Transfemoral TAVI Class I; Age 65–80 yr (suitable TF anatomy) = SHARED HEART TEAM DECISION (Class I for EITHER SAVR or TAVI!); (b) ESC/EACTS VHD: Younger low-risk patients (<70–75 yr, low surgical risk) = SAVR Class I; Older patients (>=70–75 yr) or high surgical risk (STS/EuroSCORE II >=8%) = Transfemoral TAVI Class I! (3) ANATOMICAL FACTORS DECISIVELY FAVOURING SAVR (ALL PRESENT HERE!): Age 62 (<65 yr in BOTH guidelines!), heavily calcified BICUSPID valve (higher TAVI paravalvular leak, pacemaker, and annular rupture risk!), and CONCOMITANT ASCENDING AORTIC ANEURYSM 48 mm (>=45 mm is a Class IIa/I threshold for simultaneous ascending aortic replacement at the time of AVR!).',
    incorrectOptionExplanations: {
      '0': 'PARTNER 3 and Evolut Low Risk enrolled TRI-LEAFLET AS patients (mean age ~73–74 yr) and EXPLICITLY EXCLUDED bicuspid valves and ascending aortic aneurysms!',
      '2': 'TAVI does NOT treat a 48 mm ascending aortic aneurysm — leaving a 48 mm bicuspid aortopathy unaddressed at age 62 exposes him to progressive dilatation and future Type A dissection/redo open surgery!',
      '3': 'BOTH ESC and ACC/AHA give Class I recommendations for transfemoral TAVI in older low-surgical-risk patients (e.g. >=70–75 yr ESC; >=65–80+ yr ACC/AHA) with suitable trileaflet anatomy!',
      '4': 'Repeated balloon valvuloplasty has high restenosis/AR/stroke mortality and has no role in a healthy 62-year-old surgical candidate.',
    },
    pathophysiology:
      'Bicuspid aortic valves frequently associate with medial degeneration and ascending aortopathy plus eccentric bulky raphe calcification; open surgical replacement simultaneously resolves severe AS and replaces the 48 mm dilated ascending aorta with superior long-term durability.',
    clinicalReasoning:
      'SAVR vs TAVI Heart Team comparison: Age 62 (<65 yr in BOTH ACC/AHA & ESC!) + heavily calcified bicuspid valve (excluded from PARTNER 3 / Evolut Low Risk!) + 48 mm ascending aorta (>=45 mm concurrent surgical threshold!) = Unanimous CLASS I SAVR + ascending aortic replacement!',
    clinicalManagementImplications:
      'Engage in shared decision-making regarding mechanical (lifelong durability, VKA INR 2.0–3.0) versus tissue surgical prosthesis (considering future valve-in-valve TAVI feasibility and root enlargement if needed) alongside ascending aortic replacement.',
    examinationPearl:
      'SAVR vs TAVI Guidelines: ACC/AHA (<65 yr SAVR | 65–80 yr shared SAVR or TAVI | >80 yr TAVI); ESC (<70–75 yr low-risk SAVR | >=70–75 yr TAVI)! PARTNER 3 & Evolut Low Risk EXCLUDED bicuspid valves & aortopathy -> Age 62 + bicuspid + 48 mm ascending aorta (>=45 mm!) = Unanimous CLASS I SAVR + aorta!',
    commonExaminationTrap:
      'Extrapolating PARTNER 3 / Evolut Low Risk (mean age 73–74, trileaflet only) to a 62-year-old with a bicuspid valve and a 48 mm ascending aortic aneurysm.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-partner-3', 'trial-evolut-low-risk'],
    relatedModuleLinks: ['echo', 'ct', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0423',
    batchId: 'phase-7a-batch-09',
    title: 'Severe symptomatic tricuspid regurgitation — transcatheter edge-to-edge repair (TRILUMINATE Pivotal) and timely referral before irreversible RV/organ failure',
    category: 'Valvular heart disease',
    subcategory: 'Tricuspid regurgitation — T-TEER (TRILUMINATE Pivotal) and surgical timing',
    learningObjective: 'Interpret the landmark TRILUMINATE Pivotal trial (TriClip T-TEER in severe symptomatic TR: safe, dramatically lowers TR grade and improves KCCQ quality of life, without mortality/HF hospitalisation reduction at 1–2 years) and recognise why surgical or transcatheter TR intervention must occur BEFORE irreversible end-stage RV dysfunction, severe pre-capillary PH, or cardiac cirrhosis.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '78-year-old woman with long-standing persistent atrial fibrillation presenting with severe symptomatic atrial functional tricuspid regurgitation despite high-dose loop diuretics and spironolactone.',
    medicalHistory: 'Atrial fibrillation (rate-controlled), preserved LVEF 60%, normal left-sided valves, high open-surgical risk (TRI-SCORE 6); KCCQ score 42/100; persistent oedema and fatigue.',
    clinicalExamination: 'BP 118/72 mmHg, HR 72 bpm irregularly irregular, giant systolic c-v waves in the JVP, pulsatile hepatomegaly, pitting lower-extremity oedema.',
    clinicalVignette:
      'A 78-year-old high-surgical-risk woman with preserved LVEF (60%) and normal left-sided valves has severe symptomatic atrial functional tricuspid regurgitation (massive TR, vena contracta 11 mm, coaptation gap 5 mm, preserved RV function TAPSE 19 mm, normal invasive PVR 1.8 WU, mild liver congestion without cirrhosis) refractory to oral torsemide and spironolactone. Based on the TRILUMINATE Pivotal randomised trial (NEJM 2023) and the 2025 ESC/EACTS VHD Guidelines, what is the most accurate evidence-based expectation for tricuspid transcatheter edge-to-edge repair (T-TEER)?',
    investigations: [
      { label: 'Echo & RHC Evaluation', value: 'Massive atrial functional TR (VC 11 mm, coaptation gap 5 mm), preserved RV (TAPSE 19 mm), LVEF 60%, normal PVR 1.8 WU (no severe pre-capillary PH!)', abnormal: true },
      { label: 'Surgical Risk & Symptoms', value: 'High isolated TV surgical risk; severe refractory NYHA III symptoms (KCCQ 42/100)', abnormal: true },
    ],
    options: [
      'T-TEER proved a 50% reduction in 1-year all-cause mortality in TRILUMINATE Pivotal and is contraindicated when coaptation gap is 5 mm',
      'Isolated open surgical tricuspid valve replacement is low-risk (<1% mortality) and always mandatory ahead of T-TEER in 78-year-old high-risk patients',
      'TRICUSPID TRANSCATHETER EDGE-TO-EDGE REPAIR (T-TEER — Class IIa in 2025 ESC/EACTS VHD for symptomatic severe TR in inoperable/high-surgical-risk patients with suitable leaflet anatomy and WITHOUT severe pre-capillary PH or end-stage RV/organ failure!) is safe (~98% freedom from 30-day MAE!), markedly reduces TR to <=moderate (~87%), and produces a LARGE, CLINICALLY MEANINGFUL IMPROVEMENT IN KCCQ QUALITY OF LIFE (+12.3 points in TRILUMINATE Pivotal — the primary driver of its positive hierarchical win-ratio endpoint!), while accurately counselling the patient that TRILUMINATE did NOT demonstrate a reduction in all-cause mortality or HF hospitalisation at 1–2 years!',
      'Wait until she develops severe irreversible RV failure (TAPSE <10 mm) and decompensated cardiac cirrhosis before referring to the Heart Team',
      'Treat with oral sildenafil 50 mg three times daily to close the dilated tricuspid annulus',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Historically known as the "forgotten valve", severe TR carries high morbidity and late isolated tricuspid valve surgery carries ~8–12% operative mortality largely because patients are referred TOO LATE (after irreversible RV failure and hepatorenal cirrhosis — quantified by the TRI-SCORE!). In the landmark TRILUMINATE PIVOTAL randomised trial (NEJM 2023, n=350 severe symptomatic TR patients randomised to TriClip T-TEER vs medical therapy alone): (1) T-TEER met its primary hierarchical composite endpoint (win ratio 1.48, p=0.02!), DRIVEN OVERWHELMINGLY BY A LARGE IMPROVEMENT IN KCCQ QUALITY OF LIFE (+12.3 vs +0.6 points, closely tracking TR grade reduction to <=moderate in 87% vs 5%!); (2) Exceptional procedural safety (98.3% free of 30-day major adverse events!); (3) CRITICAL EXAM DISTINCTION: Unlike COAPT (which cut mortality & HF hospitalisation in mitral SMR!), TRILUMINATE PIVOTAL showed NO SIGNIFICANT DIFFERENCE IN ALL-CAUSE MORTALITY OR HF HOSPITALISATION AT 1–2 YEARS (and note the subsequent TRISCEND II transcatheter TV replacement [EVOQUE] trial also showed huge TR elimination and QoL/symptom gains — ideal when coaptation gaps are too wide >7–8 mm or pacemaker lead impingement precludes T-TEER!). Always perform RHC before TR intervention to exclude SEVERE PRE-CAPILLARY PULMONARY HYPERTENSION (PVR >5 WU -> closing the TR "pop-off valve" precipitates acute fatal RV failure!)!',
    incorrectOptionExplanations: {
      '0': 'TRILUMINATE Pivotal did NOT show a 50% mortality reduction — its positive hierarchical win ratio (1.48) was driven by large KCCQ quality-of-life gains (and a 5 mm coaptation gap is very favourable for T-TEER!).',
      '1': 'Isolated open surgical TV replacement in elderly frail patients carries high in-hospital mortality (~8–12%+), which is why T-TEER/TTVR is preferred in high-surgical-risk candidates.',
      '3': 'Late referral after irreversible RV failure and cirrhosis creates futility (high TRI-SCORE) — refer early while RV function (TAPSE 19 mm) and organs are still preserved!',
      '4': 'Sildenafil does not treat atrial functional tricuspid annular dilatation and is ineffective without Group 1 PAH (her PVR is normal at 1.8 WU!).',
    },
    pathophysiology:
      'Chronic atrial fibrillation dilates the right atrium and tricuspid annulus (atrial functional TR), creating massive regurgitant volume overload, hepatic/renal venous congestion, and low forward output; T-TEER restores leaflet coaptation and relieves venous congestion.',
    clinicalReasoning:
      'Symptomatic severe TR + high surgical risk + preserved RV + normal PVR (RHC rules out severe pre-capillary PH!) + favourable gap (5 mm) -> Heart Team T-TEER (TRILUMINATE Pivotal: safe, cuts TR to <=mod in 87%, large +12.3 KCCQ QoL gain, NO mortality drop at 1–2 yr!).',
    clinicalManagementImplications:
      'Always perform pre-procedural RHC (to verify no severe pre-capillary PH / PVR >5 WU), assess leaflet morphology/gap on 3D TOE (T-TEER if gap <=7–8 mm vs TTVR [EVOQUE] if wider gap), and continue optimised diuretics and AF anticoagulation.',
    examinationPearl:
      'TRILUMINATE Pivotal (TriClip T-TEER for severe symptomatic TR): Positive win ratio (1.48) driven by LARGE KCCQ QUALITY-OF-LIFE GAIN (+12.3 pts) & 87% TR reduction with 98% safety — NO mortality reduction at 1–2 yr! Always do RHC first to rule out severe pre-capillary PH (PVR >5 WU) & refer BEFORE cirrhosis/RV failure!',
    commonExaminationTrap:
      'Claiming TRILUMINATE Pivotal proved a major mortality reduction (like COAPT), or skipping RHC before transcatheter tricuspid intervention.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    trialIds: ['trial-triluminate'],
    relatedModuleLinks: ['echo', 'haemodynamics', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0424',
    batchId: 'phase-7a-batch-09',
    title: 'Asymptomatic severe primary (degenerative) mitral regurgitation — Class I LV triggers (LVEF <=60% or LVESD >=40 mm) and Class IIa early durable repair',
    category: 'Valvular heart disease',
    subcategory: 'Primary mitral regurgitation — Class I and Class IIa surgical repair timing',
    learningObjective: 'Apply Class I surgical mitral valve repair triggers in asymptomatic severe primary (degenerative) MR (LVEF <=60% OR LVESD >=40 mm — noticing that "normal" LVEF 55–60% already signals covert systolic dysfunction in severe MR due to low-impedance LA unloading!) and Class IIa early repair criteria (new AF, resting PASP >50 mmHg, or flail leaflet / LAVI >=60 mL/m^2 at an expert Heart Valve Centre with >95% durable repair likelihood and <1% operative mortality).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '59-year-old completely asymptomatic man with severe degenerative posterior leaflet (P2) flail primary mitral regurgitation undergoing 6-monthly surveillance echocardiography.',
    medicalHistory: 'Regularly cycles 30 km without dyspnoea; sinus rhythm, normal coronary CT angiogram, zero comorbidities (STS surgical mortality risk 0.4%).',
    clinicalExamination: 'BP 122/72 mmHg, HR 62 bpm regular, grade 4/6 pansystolic apical murmur radiating to axilla.',
    clinicalVignette:
      'A 59-year-old completely asymptomatic man with severe primary posterior-leaflet (P2) flail mitral regurgitation (EROA 0.56 cm^2, regurgitant volume 78 mL) undergoes surveillance TTE. Over the past year, his LVEF has drifted downward from 68% to 58%, and his LV end-systolic diameter (LVESD) has widened from 35 mm to 41 mm (sinus rhythm, PASP 34 mmHg, LAVI 58 mL/m^2). Under BOTH the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, what is the Class I recommendation?',
    investigations: [
      { label: 'Severe Primary MR', value: 'Isolated P2 posterior flail (>95% durable surgical repair likelihood!), EROA 0.56 cm^2, RVol 78 mL', abnormal: true },
      { label: 'LV Remodelling Thresholds', value: 'LVEF dropped 68% -> 58% (<=60% Class I trigger!) AND LVESD widened 35 -> 41 mm (>=40 mm Class I trigger!)', abnormal: true },
    ],
    options: [
      'Continue 6-monthly watchful waiting until LVEF drops below 50% or overt NYHA Class III symptoms develop',
      'Prescribe high-dose ramipril and sacubitril/valsartan to reduce primary flail mitral regurgitation and reverse LV dilatation',
      'Perform transcatheter edge-to-edge repair (M-TEER / MitraClip) as Class I first-line therapy over surgical repair in a healthy 59-year-old with STS risk 0.4%',
      'Recommend SURGICAL MITRAL VALVE REPAIR NOW (CLASS I, Level B in BOTH ESC and ACC/AHA VHD Guidelines!) — because in severe primary MR, an LVEF <=60% (58% here!) AND/OR an LVESD >=40 mm (41 mm here!) ALREADY SIGNIFY COVERT IRREVERSIBLE LV SYSTOLIC DYSFUNCTION (since low-impedance systolic unloading into the left atrium artificially inflates apparent LVEF by ~10%!) -> waiting for LVEF <50% leads to permanent post-operative LV failure and excess mortality, whereas timely surgical repair (strongly preferred over replacement for P2 flail!) restores normal age-matched life expectancy!',
      'Perform surgical mechanical mitral valve replacement rather than valve repair as first choice for isolated P2 flail',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A classic high-yield valvular physiology & guideline trap: WHY is the Class I LVEF surgical trigger HIGHER in severe primary MR (LVEF <=60%!) than in severe AS or AR (LVEF <=50–55%)? Because in severe MR, the LV ejects a huge fraction of its stroke volume backward into the LOW-PRESSURE LEFT ATRIUM — dramatically lowering systolic afterload and artificially INFLATING measured LVEF! Therefore, a truly healthy LV with severe MR should be hyperdynamic (LVEF 65–75%), and an apparently "normal" LVEF of 58% (<=60%) OR an LVESD >=40 mm ALREADY represents significant covert LV myocardial dysfunction! Under BOTH the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines: (1) CLASS I SURGICAL MITRAL VALVE REPAIR (strongly preferred over replacement whenever durable repair is feasible — especially isolated posterior P2 prolapse/flail with >95–98% repairability!): (a) Symptomatic severe primary MR; OR (b) ASYMPTOMATIC severe primary MR with LVEF <=60% AND/OR LVESD >=40 mm! (2) CLASS IIa EARLY REPAIR in asymptomatic severe primary MR EVEN WITH LVEF >60% & LVESD <40 mm: New-onset AF, resting PASP >50 mmHg, OR (at an expert Heart Valve Centre with >95% repair likelihood and <1% operative mortality!) significant LA dilatation (LAVI >=60 mL/m^2 or diameter >=55 mm) / flail leaflet / progressive LV dilatation or falling LVEF on serial studies! (3) M-TEER (MitraClip) in primary MR is reserved strictly for HIGH/PROHIBITIVE SURGICAL RISK patients (Class IIa/IIb), NEVER ahead of curative surgical repair in a healthy 59-year-old (STS 0.4%)! (4) Vasodilators/ACEi/ARNI have ZERO proven efficacy for preventing LV dilatation in normotensive primary MR (unlike secondary MR!).',
    incorrectOptionExplanations: {
      '0': 'Waiting for LVEF <50% in severe primary MR causes irreversible post-operative systolic dysfunction and markedly reduced long-term survival — the exact Class I trigger is LVEF <=60% OR LVESD >=40 mm!',
      '1': 'Medical vasodilators/GDMT do NOT reverse mechanical P2 chordal rupture/flail primary MR and must NEVER delay Class I surgical repair!',
      '2': 'M-TEER in degenerative primary MR is reserved for prohibitive/high surgical risk patients; in a healthy 59-year-old (STS 0.4%) with isolated P2 flail, surgical repair is curative and Class I superior!',
      '4': 'Surgical MITRAL VALVE REPAIR (preserving the native subvalvular apparatus and avoiding prosthesis anticoagulation/degeneration!) is universally Class I preferred over replacement for degenerative P2 flail!',
    },
    pathophysiology:
      'Regurgitant systolic unloading into the low-pressure left atrium masks failing LV contractility by inflating measured ejection fraction; once LVEF drops <=60% or LVESD reaches >=40 mm, subclinical myofibrillar loss has begun and mandates prompt surgical repair.',
    clinicalReasoning:
      'Asymptomatic severe PRIMARY MR (P2 flail): Class I Surgical Repair triggers = LVEF <=60% OR LVESD >=40 mm (BOTH met here: LVEF 58%, LVESD 41 mm!)! Class IIa early repair triggers = new AF, resting PASP >50 mmHg, or LAVI >=60 mL/m^2 / flail at >95% expert repair centre! Repair > Replacement; M-TEER only if prohibitive/high surgical risk!',
    clinicalManagementImplications:
      'Refer directly to a dedicated Heart Valve Centre of Excellence for durable surgical mitral valve repair (leaflet resection/neochordae + annuloplasty ring), restoring normal life expectancy.',
    examinationPearl:
      'Asymptomatic Severe PRIMARY MR Class I Surgical Repair thresholds (BOTH ESC & ACC/AHA): LVEF <=60% (NOT 50% — LA unloading masks systolic failure!) OR LVESD >=40 mm! Always REPAIR > Replace (P2 flail >95% repairable!), and NEVER use M-TEER ahead of surgery in a healthy low-risk 59-year-old!',
    commonExaminationTrap:
      'Being falsely reassured by an LVEF of 58% ("normal >55%!") and waiting for LVEF <50% or symptoms.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0425',
    batchId: 'phase-7a-batch-09',
    title: 'Bioprosthetic heart valve leaflet thrombosis (HALT / RELM) — 4D cardiac CT diagnosis and therapeutic anticoagulation reversal',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic heart valves — bioprosthetic valve thrombosis (HALT/RELM) vs structural degeneration',
    learningObjective: 'Diagnose clinically significant bioprosthetic valve thrombosis (progressive rise in transprosthetic mean gradient >=10 mmHg with hypo-attenuated leaflet thickening [HALT] and reduced leaflet motion [RELM] on 4D cardiac CT or TOE, distinguishing it from late calcific structural valve degeneration) and treat with therapeutic oral anticoagulation (VKA or DOAC — Class I/IIa in ESC & ACC/AHA VHD Guidelines) before considering redo intervention.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '76-year-old man who underwent uncomplicated transfemoral TAVI (balloon-expandable bioprosthesis) 9 months ago presenting with new exertional dyspnoea.',
    medicalHistory: 'TAVI 9 months ago with immediate post-implant baseline mean aortic gradient of 9 mmHg; currently taking single antiplatelet therapy (aspirin 75 mg daily, sinus rhythm); afebrile with negative blood cultures.',
    clinicalExamination: 'BP 126/74 mmHg, HR 72 bpm, new harsh grade 3/6 systolic ejection murmur over the aortic area.',
    clinicalVignette:
      'Nine months after an uncomplicated transfemoral TAVI (baseline post-implant mean gradient 9 mmHg), a 76-year-old afebrile man in sinus rhythm on aspirin 75 mg daily develops recurrent exertional dyspnoea. Repeat TTE shows his transprosthetic mean aortic gradient has jumped sharply from 9 mmHg to 34 mmHg (DVI dropped from 0.54 to 0.27) with thickened, poorly mobile leaflets and NO paravalvular leak. Blood cultures are negative. Four-dimensional ECG-gated cardiac CT reveals classic meniscus-shaped HYPO-ATTENUATED LEAFLET THICKENING (HALT) involving two cusps with >50% REDUCED LEAFLET MOTION (RELM) and ZERO leaflet calcification. Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, what is the diagnosis and Class I/IIa first-line therapy?',
    investigations: [
      { label: 'Serial TTE Hemodynamics', value: 'Mean transprosthetic gradient surged 9 -> 34 mmHg (+25 mmHg in 9 months!); DVI fell 0.54 -> 0.27', abnormal: true },
      { label: '4D ECG-Gated Cardiac CT', value: 'Meniscus-shaped hypo-attenuated leaflet thickening (HALT) + >50% reduced leaflet motion (RELM), zero calcification', abnormal: true },
    ],
    options: [
      'Irreversible calcific structural valve degeneration (SVD) requiring immediate emergency open surgical TAVI explantation',
      'Routine lifelong anticoagulation should have been given to ALL post-TAVI sinus-rhythm patients (GALILEO trial proved rivaroxaban superiority in sinus-rhythm TAVI!)',
      'Increase aspirin from 75 mg to 300 mg daily plus add clopidogrel 75 mg daily without oral anticoagulation',
      'Initiate 6 weeks of intravenous vancomycin and gentamicin for presumed bioprosthetic endocarditis despite negative cultures and classic meniscus HALT',
      'Diagnose CLINICALLY SIGNIFICANT BIOPROSTHETIC VALVE LEAFLET THROMBOSIS (HALT + RELM causing symptomatic haemodynamic obstruction at 9 months — reversible, non-calcific!) -> INITIATE THERAPEUTIC ORAL ANTICOAGULATION (VKA [warfarin INR 2.0–3.0] OR DOAC — CLASS I in 2025 ESC/EACTS VHD / Class IIa in ACC/AHA!) for 3–6 months (achieving >80–90% complete gradient normalisation and leaflet mobility recovery on follow-up TTE/4D CT!), while remembering that PROPHYLACTIC routine OAC in sinus-rhythm TAVI without HALT/AF is CLASS III HARM (GALILEO trial — excess death and bleeding!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'BIOPROSTHETIC VALVE THROMBOSIS (affecting both surgical bioprostheses AND TAVI valves, peaking in the first 3–24 months post-implant!) is a critical REVERSIBLE mimic of early structural valve degeneration (SVD)! Classic recognition: (1) Significant rise in mean transprosthetic gradient (>=10 mmHg from baseline post-implant echo, or >20 mmHg absolute with reduced DVI/EOA) occurring TOO EARLY (<2–5 years) for calcific SVD; (2) 4D ECG-GATED CARDIAC CT (gold standard!) showing low-attenuation meniscus-shaped HYPO-ATTENUATED LEAFLET THICKENING (HALT) + REDUCED LEAFLET MOTION (RELM) WITHOUT leaflet calcification (and excluding endocarditis clinically/microbiologically). CRITICAL MANAGEMENT NUANCE (2025 ESC/EACTS & 2020 ACC/AHA VHD + ASE 2024 Prosthetic Valves): (1) OVERT / CLINICALLY SIGNIFICANT BIOPROSTHETIC VALVE THROMBOSIS (symptomatic OR elevated mean gradient >=10 mmHg rise -> THIS PATIENT, gradient jumped 9 -> 34 mmHg!): THERAPEUTIC ORAL ANTICOAGULATION (VKA INR 2.0–3.0 or DOAC!) is CLASS I/IIa FIRST-LINE — dissolving the leaflet thrombus and restoring normal gradients in ~80–90% of patients within 1–3 months (re-evaluate with TTE/4D CT to confirm resolution, avoiding unnecessary high-risk redo surgery or valve-in-valve TAVI!); (2) Contrast with ASYMPTOMATIC SUBCLINICAL HALT WITH NORMAL GRADIENTS (routine screening CT is NOT indicated, and routine prophylactic OAC in sinus-rhythm TAVI WITHOUT AF or overt thrombosis is STRICTLY CLASS III HARM — GALILEO trial [rivaroxaban 10 mg vs antiplatelet in sinus-rhythm TAVI] was STOPPED EARLY due to HIGHER ALL-CAUSE DEATH, thromboembolism, and major bleeding -> single antiplatelet [aspirin] is Class I default in sinus-rhythm TAVI!)!',
    incorrectOptionExplanations: {
      '0': 'Non-calcific meniscus HALT/RELM 9 months after TAVI is REVERSIBLE leaflet thrombosis (NOT late calcific SVD!) — therapeutic anticoagulation resolves it in >80–90% of patients without risky explantation!',
      '1': 'GALILEO (NEJM 2020) showed the EXACT OPPOSITE: routine prophylactic rivaroxaban in sinus-rhythm TAVI caused HIGHER mortality and major bleeding (Class III HARM -> single antiplatelet therapy is Class I default unless AF or proven valve thrombosis exists!).',
      '2': 'Antiplatelet therapy (aspirin/DAPT) fails to dissolve established fibrin-rich bioprosthetic leaflet thrombosis (only therapeutic OAC [VKA/DOAC] resolves HALT/RELM!).',
      '3': 'Afebrile presentation, negative blood cultures, absence of mobile vegetations/abscess, and classic meniscus HALT on 4D CT point directly to leaflet thrombosis, not infective endocarditis.',
    },
    pathophysiology:
      'Low-shear neo-sinus flow stasis behind bioprosthetic/TAVI leaflets promotes fibrin-rich meniscus thrombus deposition (HALT) that restricts cusp opening (RELM) and spikes transvalvular gradients — yet remains completely dissolvable by therapeutic anticoagulation before chronic fibrotic/calcific degeneration ensues.',
    clinicalReasoning:
      'Post-TAVI/bioprosthesis gradient jump (+25 mmHg at 9 mo) + 4D CT non-calcific meniscus HALT + RELM = Overt Bioprosthetic Valve Thrombosis -> Therapeutic OAC (VKA or DOAC, Class I/IIa -> >80–90% resolution!) + repeat TTE/CT! (Remember: Default sinus-rhythm TAVI = SAPT; prophylactic OAC = Class III HARM per GALILEO!)',
    clinicalManagementImplications:
      'Start therapeutic VKA (INR 2.0–3.0) or DOAC immediately, repeat TTE at 1–3 months to document gradient normalisation (<15–20 mmHg), and discuss duration of ongoing anticoagulation (since HALT can recur after stopping OAC).',
    examinationPearl:
      'Bioprosthetic/TAVI Valve Thrombosis: Gradient jump (>=10 mmHg) + 4D CT non-calcific HALT & RELM -> Therapeutic OAC (VKA/DOAC, >80–90% reversible — avoid premature redo surgery!)! Contrast: Routine prophylactic OAC in sinus-rhythm TAVI = CLASS III HARM (GALILEO trial -> default is SAPT)!',
    commonExaminationTrap:
      'Sending a 9-month post-TAVI HALT/RELM patient for urgent surgical explantation, or claiming GALILEO supports routine prophylactic DOACs in all sinus-rhythm TAVI patients.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'echo', 'guidelines'],
  }),
];
