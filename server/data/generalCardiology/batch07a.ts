/**
 * Phase 7A General Cardiology Question Bank — Batch 7A (GC-0301 to GC-0313)
 * Categories: Acute Coronary Syndromes (4), Chronic Coronary Syndromes (3),
 * Heart Failure (4), Cardiomyopathies (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_07A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0301',
    batchId: 'phase-7a-batch-07',
    title: 'ESC 0 h / 1 h high-sensitivity cardiac troponin rapid triage algorithm',
    category: 'Acute coronary syndromes',
    subcategory: 'NSTE-ACS rapid diagnostic biomarkers — 0 h / 1 h hs-cTn protocol',
    learningObjective: 'Apply the 2023 ESC ACS Class I 0 h / 1 h high-sensitivity cardiac troponin algorithm, recognising the mandatory >3-hour chest pain onset rule for single-sample rule-out and clinical/ECG override requirements.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '52-year-old man presenting to the emergency department 45 minutes after the onset of central chest tightness that has now resolved.',
    medicalHistory: 'Hypertension and hyperlipidaemia; no prior coronary intervention.',
    clinicalExamination: 'Pain-free, BP 132/80 mmHg, HR 72 bpm, normal examination.',
    clinicalVignette:
      'A 52-year-old man presents to the emergency department just 45 MINUTES after the onset of a 15-minute episode of central chest heaviness. His arrival 12-lead ECG is completely normal without ischaemic changes, and his arrival (0-hour) high-sensitivity cardiac troponin T (hs-cTnT) is very low at 4 ng/L (below the assay-specific single-sample rule-out threshold of 5 ng/L). Under the 2023 ESC ACS 0 h / 1 h algorithm, what is the correct next step?',
    investigations: [
      { label: '0-hour hs-cTnT (45 min post-onset)', value: '4 ng/L (very low, <5 ng/L single-sample cut-off)', abnormal: false },
      { label: '12-lead ECG', value: 'Normal sinus rhythm, no ST-T abnormalities', abnormal: false },
    ],
    options: [
      'Obtain a repeat 1-hour hs-cTnT sample before ruling out myocardial infarction, because single-sample 0-hour rule-out is ONLY validated when chest pain onset occurred MORE THAN 3 HOURS prior to blood sampling',
      'Discharge home immediately based on the single 0-hour hs-cTnT <5 ng/L because time from symptom onset never affects early troponin sensitivity',
      'Activate emergency primary PCI immediately because chest pain onset was <1 hour ago',
      'Wait 12 hours before checking a second troponin because 1-hour algorithms are not validated for hs-cTnT',
      'Administer intravenous fibrinolysis while awaiting the 1-hour troponin',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The 2023 ESC ACS Guidelines give a CLASS I (Level B) recommendation to the rapid 0 h / 1 h high-sensitivity cardiac troponin (hs-cTn) algorithm (preferred over 0 h / 2 h or 0 h / 3 h) for suspected NSTE-ACS. Single-sample immediate 0-hour rule-out (using an assay-specific "very low" cut-off such as hs-cTnT <5 ng/L) achieves >99.5% negative predictive value ONLY IF: (1) Symptom onset was >3 HOURS prior to the 0-hour blood draw (allowing sufficient time for troponin release into peripheral circulation); AND (2) The ECG is non-ischaemic and clinical suspicion does not indicate unstable angina! Because this patient presented only 45 MINUTES after symptom onset ("early presenter"), a single 0-hour sample CANNOT safely exclude evolving NSTEMI — a second hs-cTnT sample MUST be drawn at 1 hour (checking both absolute value and 1-hour delta change).',
    incorrectOptionExplanations: {
      '1': 'Discharging an early presenter (<3 hours from onset) on a single 0-hour troponin risks missing a rising acute MI before circulating troponin elevates.',
      '2': 'He is pain-free with a normal ECG and normal troponin; emergency primary PCI is inappropriate.',
      '3': 'Modern hs-cTnT and hs-cTnI assays are extensively validated for 0 h / 1 h triage (Class I) — 12-hour serial waits are obsolete.',
      '4': 'Fibrinolysis is strictly contraindicated in non-STEMI presentations.',
    },
    pathophysiology:
      'Following acute cardiomyocyte necrosis, cytosolic cardiac troponin requires 1–3 hours to wash out into systemic venous blood in detectable concentrations even with high-sensitivity assays.',
    clinicalReasoning:
      '2023 ESC 0 h / 1 h hs-cTn safety checklist: Single 0-hour rule-out requires BOTH (1) very low assay cut-off AND (2) symptom onset >3 hours ago! If <3 hours -> ALWAYS draw the 1-hour repeat sample (and remember: hs-cTn rules out MI, NOT high-risk unstable angina!).',
    clinicalManagementImplications:
      'Keep the patient monitored, repeat 1-hour hs-cTnT and repeat ECG; if both remain below rule-out/delta cut-offs and clinical probability is low, arrange appropriate outpatient evaluation (e.g., CCTA if suspected CCS).',
    examinationPearl:
      'ESC 0 h / 1 h hs-cTn algorithm (Class I): Single-sample 0-hour rule-out is ONLY valid if chest pain began >3 HOURS before the blood draw! Early presenters (<3 h) ALWAYS require a 1-hour repeat sample.',
    commonExaminationTrap:
      'Discharging an early presenter (<3 h from pain onset) after a single very-low 0-hour troponin.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0302',
    batchId: 'phase-7a-batch-07',
    title: 'Differentiating Type 2 myocardial infarction from acute non-ischaemic myocardial injury',
    category: 'Acute coronary syndromes',
    subcategory: 'Fourth Universal Definition of Myocardial Infarction — Type 1 vs Type 2 vs injury',
    learningObjective: 'Apply the Fourth Universal Definition of Myocardial Infarction to distinguish Type 2 MI (rise/fall of troponin PLUS ischaemic symptoms/ECG/imaging driven by supply-demand mismatch) from Type 1 plaque rupture MI and acute non-ischaemic myocardial injury.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '78-year-old woman admitted with acute upper gastrointestinal bleeding (melena, haemoglobin drop from 12.6 to 6.8 g/dL) and rapid atrial fibrillation at 152 bpm.',
    medicalHistory: 'Peptic ulcer disease, persistent AF; known mild non-obstructive coronary plaque.',
    clinicalExamination: 'Pale, BP 92/56 mmHg, HR 152 bpm irregularly irregular, reporting transient dull chest heaviness during tachycardia.',
    clinicalVignette:
      'A 78-year-old woman is admitted with acute upper gastrointestinal haemorrhage (haemoglobin acutely dropped from 12.6 to 6.8 g/dL), hypotension (BP 92/56 mmHg), and rapid atrial fibrillation at 152 bpm. She develops transient central chest heaviness accompanied by diffuse 1.5 mm horizontal ST-segment depression in V3–V6 that resolves completely once her ventricular rate slows to 84 bpm and she receives 2 units of packed red blood cells. Serial hs-cTnI rises from 22 ng/L to 380 ng/L and falls to 190 ng/L. How is this cardiac event classified under the Fourth Universal Definition of MI, and what is the primary management?',
    investigations: [
      { label: 'Serial hs-cTnI & ECG', value: 'Rise/fall 22 -> 380 -> 190 ng/L with transient diffuse ST depression during HR 152 & Hb 6.8 g/dL', abnormal: true },
      { label: 'Triggering pathology', value: 'Acute upper GI haemorrhage (Hb 6.8 g/dL) + hypotension + rapid AF (152 bpm)', abnormal: true },
    ],
    options: [
      'Type 1 myocardial infarction requiring immediate dual antiplatelet loading (aspirin + ticagrelor), therapeutic enoxaparin, and emergency coronary angiography',
      'Type 2 myocardial infarction (myocardial oxygen supply-demand mismatch caused by acute severe anaemia, hypotension, and rapid AF, meeting MI criteria via rising/falling troponin PLUS ischaemic chest pain and reversible ST depression); primary management is treating the underlying triggers (transfusion, urgent GI endoscopy, rate control) while AVOIDING routine potent DAPT/anticoagulation that would worsen catastrophic GI haemorrhage',
      'Chronic myocardial injury because high-sensitivity troponin exceeded 100 ng/L',
      'Acute non-ischaemic myocardial injury because chest pain and ST-segment depression were present',
      'Type 4a procedural myocardial infarction',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Under the Fourth Universal Definition of Myocardial Infarction: (1) MYOCARDIAL INJURY = elevated cTn >99th percentile WITHOUT acute ischaemic evidence (acute if rising/falling, e.g., sepsis/myocarditis/PE; chronic if flat/stable, e.g., CKD/LVH); (2) TYPE 1 MI = acute atherothrombotic plaque rupture/erosion with intracoronary thrombus -> treated with DAPT, anticoagulation, and invasive PCI; (3) TYPE 2 MI = rising/falling cTn >99th percentile PLUS clinical evidence of acute myocardial ischaemia (ischaemic symptoms, new ischaemic ECG changes, or new wall motion abnormality) caused by an acute MYOCARDIAL OXYGEN SUPPLY-DEMAND MISMATCH (severe anaemia, tachyarrhythmia, hypotension/shock, severe hypertension, hypoxia, coronary spasm/SCAD/embolism) rather than atherothrombosis! Treating Type 2 MI from acute GI bleeding reflexively as Type 1 NSTEMI with potent DAPT/heparin causes FATAL haemorrhage! First-line treatment is correcting the supply-demand mismatch (blood transfusion — note MINT trial supported a liberal Hb target ~10 g/dL in acute MI with anaemia when bleeding is controlled, urgent GI endoscopy, gentle rate control), followed by selective outpatient CAD evaluation once stabilised.',
    incorrectOptionExplanations: {
      '0': 'Loading ticagrelor and therapeutic enoxaparin during active upper GI haemorrhage (Hb 6.8 g/dL) causes lethal exsanguination.',
      '2': 'Chronic myocardial injury has stable (<20% variation) troponin without ischaemic symptoms or ECG changes.',
      '3': 'Because she had BOTH rising/falling troponin AND objective acute ischaemia (chest pain + reversible ST depression), it meets criteria for Type 2 MI (not non-ischaemic myocardial injury).',
      '4': 'Type 4a MI is specifically PCI-related myocardial infarction.',
    },
    pathophysiology:
      'Severe acute anaemia drops arterial oxygen-carrying capacity while rapid AF (152 bpm) drastically shortens diastolic coronary filling time and hikes myocardial oxygen consumption, inducing global subendocardial necrosis.',
    clinicalReasoning:
      'Master the Fourth Universal Definition triad: (1) Troponin rise/fall ONLY (no ischaemia) = Acute Myocardial Injury; (2) Troponin + ischaemia from plaque rupture = Type 1 MI (DAPT + heparin + angiography); (3) Troponin + ischaemia from anaemia/tachycardia/shock/sepsis = Type 2 MI (treat underlying cause first — do NOT blindly give DAPT/heparin in GI bleed!).',
    clinicalManagementImplications:
      'Transfuse packed red cells, control GI bleeding endoscopically, control AF ventricular rate carefully, avoid therapeutic heparin/DAPT during active GI bleed, and reassess for underlying obstructive CAD electively after recovery.',
    examinationPearl:
      'Type 2 MI = troponin rise/fall + ischaemic symptoms/ECG driven by supply-demand mismatch (anaemia, rapid AF, hypotension) -> Treat the underlying trigger FIRST and avoid reflex DAPT/heparin during active bleeding!',
    commonExaminationTrap:
      'Reflexively administering full NSTEMI DAPT and therapeutic anticoagulation to a Type 2 MI triggered by active upper GI bleeding.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'cases'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0303',
    batchId: 'phase-7a-batch-07',
    title: 'Complete AV block pathophysiology and pacing prognosis in inferior versus anterior STEMI',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-MI conduction disturbances — nodal vs infra-Hisian AV block',
    learningObjective: 'Contrast complete AV block in acute inferior STEMI (AV nodal ischaemia/vagotonia, narrow junctional escape, atropine-responsive, usually transient after RCA reperfusion) with complete AV block in anterior STEMI (extensive septal/infra-Hisian necrosis, wide slow escape, atropine-resistant, poor prognosis).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old man presenting 90 minutes into an acute inferior ST-elevation myocardial infarction with complete AV block and a narrow-complex escape rhythm at 46 bpm.',
    medicalHistory: 'Hypertension, smoker; right coronary artery occlusion anticipated.',
    clinicalExamination: 'Alert, BP 102/66 mmHg, HR 46 bpm regular, clear lung fields.',
    clinicalVignette:
      'Ninety minutes after onset of chest pain, a 64-year-old man presents with an acute inferior STEMI (ST elevation in II, III, aVF; STE III > II) complicated by complete (third-degree) atrioventricular block with a narrow-complex junctional escape rhythm (QRS 92 ms) at 46 bpm and BP 102/66 mmHg. How does the mechanism and prognosis of complete AV block in acute inferior STEMI differ from acute anterior STEMI, and what is the most appropriate immediate management?',
    investigations: [
      { label: '12-lead ECG', value: 'Acute inferior STEMI (II, III, aVF; STE III > II) with complete AV block and narrow-complex junctional escape at 46 bpm', abnormal: true },
      { label: 'Haemodynamics', value: 'Alert, BP 102/66 mmHg, clear lungs', abnormal: false },
    ],
    options: [
      'Implant a permanent dual-chamber pacemaker immediately BEFORE coronary angiography because AV block in inferior STEMI is almost always permanent',
      'Withhold emergency primary PCI until a surgical epicardial pacing wire is placed',
      'Recognise that inferior STEMI complete AV block is typically supra-Hisian (AV nodal ischaemia from RCA AV nodal artery + Bezold-Jarisch vagal tone, narrow junctional escape, often atropine-responsive and usually transient within 5–7 days); proceed IMMEDIATELY to emergency primary PCI (using IV atropine or temporary pacing ONLY if symptomatic/haemodynamically unstable) and defer permanent pacemaker evaluation for >=5–7 days post-reperfusion',
      'Administer intravenous beta-blocker to suppress the junctional escape rhythm',
      'Administer high-dose intravenous adenosine to restore 1:1 AV nodal conduction',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Complete AV block complicating acute STEMI behaves completely differently depending on the infarct territory! (1) INFERIOR STEMI (RCA occlusion — supplies the AV nodal artery in ~90% of people): AV block is SUPRA-HISIAN (at the AV node), driven by reversible AV nodal ischaemia, local adenosine release, and intense vagal reflex (Bezold-Jarisch). It features a stable NARROW-complex junctional escape (40–60 bpm), often responds to IV ATROPINE, and RESOLVES SPONTANEOUSLY in >85–90% of patients within 5–7 days after urgent RCA primary PCI! Therefore, expedite immediate primary PCI, use IV atropine (or temporary pacing backup ONLY if unstable/refractory), and WAIT AT LEAST 5–7 DAYS before considering a permanent pacemaker (Class I in 2021 ESC Pacing Guidelines)! (2) ANTERIOR STEMI (proximal LAD occlusion): AV block is INFRA-HISIAN (massive septal necrosis destroying both bundle branches), features an unstable slow WIDE-complex ventricular escape (<40 bpm), does NOT respond to atropine (can even worsen!), carries very high in-hospital mortality (>50% from huge infarct/shock), and frequently requires immediate temporary pacing and subsequent permanent pacing/CRT-D!',
    incorrectOptionExplanations: {
      '0': 'Permanent pacing is NEVER implanted on day 1 of an acute inferior STEMI — >85–90% of inferior STEMI AV block recovers spontaneously within 5–7 days after primary PCI (ESC 2021 Pacing Class I waiting period!).',
      '1': 'Immediate primary PCI restoring AV nodal artery perfusion is the single most effective treatment to reverse AV block.',
      '3': 'Beta-blockers are Class III contraindicated in 2nd/3rd-degree AV block and will induce asystole.',
      '4': 'Adenosine blocks the AV node and causes prolonged ventricular standstill/asystole in complete heart block!',
    },
    pathophysiology:
      'The right coronary artery gives rise to the AV nodal artery in ~85–90% of individuals; proximal RCA occlusion induces reversible AV nodal ischaemia and vagal hypertonia that recover once antegrade flow is restored by primary PCI.',
    clinicalReasoning:
      'Compare Inferior vs Anterior STEMI AV Block: Inferior = AV node (supra-Hisian), narrow escape 45–55 bpm, atropine works, usually TRANSIENT -> Primary PCI first, wait >=5 days before PPM! Anterior = Infra-Hisian (septal necrosis), wide slow escape <40 bpm, atropine fails, high mortality -> Urgent temporary pacing + PCI!',
    clinicalManagementImplications:
      'Apply transcutaneous pacing pads as standby, give IV atropine (0.5–1 mg) if symptomatic hypotension develops, perform immediate primary PCI of the RCA, and observe for >=5 days before deciding on permanent pacing.',
    examinationPearl:
      'Inferior STEMI complete AV block = supra-Hisian AV nodal (narrow junctional escape, atropine-responsive, transient in >85%) -> IMMEDIATE Primary PCI and WAIT >=5 days before considering permanent pacemaker (Class I ESC 2021)!',
    commonExaminationTrap:
      'Implanting a permanent pacemaker on day 1 of an inferior STEMI instead of waiting >=5 days after RCA reperfusion.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0304',
    batchId: 'phase-7a-batch-07',
    title: 'Post-ACS cardiac rehabilitation, sexual activity timing, and PDE5i-nitrate safety',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-MI secondary prevention — cardiac rehabilitation and safe sexual counselling',
    learningObjective: 'Enrol all post-ACS patients in exercise-based cardiac rehabilitation (Class I), counsel safe return to sexual activity when able to achieve >=3–5 METs without angina, and enforce the absolute 24–48 hour contraindication between PDE5 inhibitors and organic nitrates.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '58-year-old man recovering 3 weeks after uncomplicated primary PCI for an inferior STEMI (preserved LVEF 56%, complete revascularisation) asking about returning to sexual activity and taking sildenafil or tadalafil.',
    medicalHistory: 'Uncomplicated inferior STEMI 3 weeks ago; climbs two flights of stairs briskly without angina or dyspnoea; takes aspirin, prasugrel, atorvastatin, bisoprolol, ramipril, AND daily long-acting isosorbide mononitrate 60 mg.',
    clinicalExamination: 'BP 122/74 mmHg, HR 62 bpm, completely asymptomatic.',
    clinicalVignette:
      'Three weeks after uncomplicated completely revascularised inferior STEMI (LVEF 56%), a 58-year-old man climbs two flights of stairs briskly (>4 METs) without angina or dyspnoea. He is enrolled in comprehensive exercise-based cardiac rehabilitation. His medications include aspirin, prasugrel, atorvastatin, bisoprolol, ramipril, and daily oral isosorbide mononitrate 60 mg (despite being completely free of angina). He asks when he can safely resume sexual activity and whether he can resume using tadalafil for erectile dysfunction. What is the most accurate guideline counselling?',
    investigations: [
      { label: 'Functional capacity & LVEF', value: 'Climbs 2 flights of stairs (>4 METs) pain-free; LVEF 56%, completely revascularised', abnormal: false },
      { label: 'Medication review', value: 'Taking daily oral isosorbide mononitrate 60 mg despite having zero angina', abnormal: true },
    ],
    options: [
      'Sexual activity is strictly forbidden for 12 months after any myocardial infarction regardless of LVEF or revascularisation',
      'He may safely take tadalafil alongside his daily isosorbide mononitrate as long as his resting BP is >110 mmHg',
      'If chest pain occurs 6 hours after taking tadalafil, administer sublingual glyceryl trinitrate immediately',
      'Resuming sexual activity is safe now (>=1–2 weeks post-uncomplicated revascularised MI once able to climb two flights of stairs / >=3–5 METs without symptoms), BUT PDE5 inhibitors are ABSOLUTELY CONTRAINDICATED with any organic nitrate (severe fatal hypotension: require >=24 hours after sildenafil/vardenafil and >=48 hours after long-acting tadalafil before any nitrate!); since he is completely angina-free, discontinue the unnecessary daily isosorbide mononitrate BEFORE considering a PDE5 inhibitor',
      'Discontinue prasugrel and bisoprolol immediately to cure erectile dysfunction',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Comprehensive exercise-based cardiac rehabilitation is a CLASS I (Level A) post-ACS intervention that significantly reduces cardiovascular mortality and hospitalisations. Regarding sexual activity (~3–5 METs metabolic demand — equivalent to briskly climbing two flights of stairs): patients with uncomplicated, completely revascularised MI who are asymptomatic at >=3–5 METs may safely resume sexual activity as early as 1–2 weeks post-MI (Class IIa). Crucially, organic nitrates (GTN, isosorbide mononitrate/dinitrate, nicorandil) and PDE5 inhibitors (sildenafil, vardenafil, tadalafil) act synergistically on the NO–cGMP pathway (nitrates stimulate cGMP production; PDE5 inhibitors block cGMP breakdown) causing profound, potentially FATAL refractory vasoplegic shock! Absolute washout intervals before ANY nitrate may be given are >=24 HOURS after sildenafil/vardenafil and >=48 HOURS after long-acting tadalafil (half-life ~17.5 hours)! Because long-acting nitrates offer NO mortality benefit in asymptomatic completely revascularised patients, stopping unnecessary daily isosorbide mononitrate safely enables PDE5 inhibitor use (and counselling the patient never to take sublingual GTN within 24 h of sildenafil / 48 h of tadalafil).',
    incorrectOptionExplanations: {
      '0': 'Restricting sexual activity for 12 months in an uncomplicated revascularised patient achieving >4 METs is unjustified and harms quality of life.',
      '1': 'Co-administering daily isosorbide mononitrate with tadalafil is an ABSOLUTE Class III contraindication causing profound refractory shock.',
      '2': 'Sublingual GTN is strictly contraindicated for at least 48 hours after tadalafil (24 hours after sildenafil).',
      '4': 'Stopping prasugrel at 3 weeks post-STEMI stenting causes fatal acute stent thrombosis!',
    },
    pathophysiology:
      'Organic nitrates donate nitric oxide to activate guanylate cyclase (increasing cGMP), while PDE5 inhibitors inhibit cGMP degradation; simultaneous exposure causes massive synergistic smooth muscle relaxation and circulatory collapse.',
    clinicalReasoning:
      'Post-MI sexual safety rules: (1) Can climb 2 flights of stairs (3–5 METs) pain-free -> safe to resume sexual activity (~1–2 wk post-uncomplicated revasc MI); (2) NEVER combine PDE5i + nitrates/nicorandil/riociguat (minimum 24 h gap for sildenafil/vardenafil; 48 h gap for tadalafil!); (3) Stop unnecessary routine nitrates in angina-free patients.',
    clinicalManagementImplications:
      'Enrol in Class I cardiac rehabilitation, discontinue unnecessary daily isosorbide mononitrate since he is completely pain-free, educate clearly on the 24 h (sildenafil) / 48 h (tadalafil) nitrate embargo, and maintain DAPT/statin/ACEi/beta-blocker.',
    examinationPearl:
      'Sexual activity (~3–5 METs = 2 flights of stairs) is safe >=1–2 weeks after uncomplicated revascularised MI. Absolute nitrate washout after PDE5i: >=24 h (sildenafil/vardenafil) and >=48 h (tadalafil)!',
    commonExaminationTrap:
      'Confusing the 24-hour sildenafil window with the 48-hour tadalafil window, or co-prescribing a PDE5 inhibitor alongside daily isosorbide mononitrate.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2021-cvd-prevention', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0305',
    batchId: 'phase-7a-batch-07',
    title: 'Giant coronary artery aneurysms (Kawasaki sequelae) thrombosis and anticoagulation',
    category: 'Chronic coronary syndromes',
    subcategory: 'Non-atherosclerotic coronary disease — coronary artery aneurysms and ectasia',
    learningObjective: 'Recognise giant coronary artery aneurysms (>=8 mm diameter or Z-score >=10) from childhood Kawasaki disease as carrying an extreme lifelong thrombosis/MI risk requiring dual antiplatelet plus oral anticoagulation and careful stress-imaging surveillance.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 90,
    patientDemographics: '29-year-old man who had untreated Kawasaki disease at age 4 presenting for adult cardiology transition with known giant calcified proximal LAD and RCA aneurysms.',
    medicalHistory: 'Childhood Kawasaki disease complicated by persistent giant proximal LAD (11 mm diameter) and proximal RCA (9.5 mm diameter) fusiform aneurysms with sluggish swirling contrast flow; currently asymptomatic.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 29-year-old man with a childhood history of Kawasaki disease transitions to adult cardiology care. Coronary CT angiography confirms persistent calcified GIANT coronary artery aneurysms measuring 11 mm in the proximal LAD and 9.5 mm in the proximal RCA (both >=8 mm) with markedly sluggish swirling flow and layered mural thrombus, but no flow-limiting exit stenosis on stress perfusion CMR. What is the most critical long-term antithrombotic strategy to prevent sudden fatal myocardial infarction?',
    investigations: [
      { label: 'Coronary CT Angiography', value: 'Giant calcified proximal LAD (11 mm) and RCA (9.5 mm) aneurysms (>=8 mm) with sluggish flow and mural thrombus', abnormal: true },
      { label: 'Stress Perfusion CMR', value: 'No inducible myocardial ischaemia, normal LVEF 60%', abnormal: false },
    ],
    options: [
      'Discontinue all antithrombotic therapy because childhood Kawasaki aneurysms never thrombose in adulthood',
      'Perform immediate prophylactic oversized covered stenting of both giant aneurysms despite absence of ischaemia',
      'Start low-dose aspirin 75 mg monotherapy alone without systemic anticoagulation',
      'Perform urgent prophylactic CABG on the asymptomatic non-stenotic aneurysms',
      'Maintain lifelong systemic ANTICOAGULATION (warfarin INR 2.0–3.0 or appropriately selected DOAC per updated specialist guidance) PLUS low-dose aspirin (antiplatelet + anticoagulant combination for giant aneurysms >=8 mm), alongside strict atherosclerosis risk-factor control (statin) and periodic functional ischaemia surveillance',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Giant coronary artery aneurysms (>=8 mm absolute internal diameter or Z-score >=10 — most classically sequelae of childhood Kawasaki disease, though also seen in atherosclerotic ectasia or vasculitis) exhibit profound laminar flow stagnation, swirling eddy turbulence, endothelial dysfunction, and severe mural thrombosis! Unlike small (<5 mm) aneurysms (which often regress and need aspirin alone), GIANT aneurysms (>=8 mm) NEVER spontaneously regress, frequently develop severe calcified exit stenoses, and carry a very high lifelong risk of catastrophic occlusive coronary thrombosis and sudden death — often in young adulthood! Therefore, AHA Kawasaki and adult coronary aneurysm guidelines recommend COMBINATION ANTIPLATELET (low-dose aspirin) PLUS SYSTEMIC ANTICOAGULATION (warfarin target INR 2.0–3.0, with emerging DOAC alternatives in selected adults) for giant aneurysms (>=8 mm) or aneurysms with mural thrombus! Routine prophylactic PCI stenting of giant aneurysms is AVOIDED due to severe malapposition, stent thrombosis, and failure to exclude large ectatic walls (revascularisation — typically CABG or specialised PCI — is reserved for documented obstructive ischaemia or acute MI).',
    incorrectOptionExplanations: {
      '0': 'Giant Kawasaki aneurysms (>=8 mm) carry a major lifelong risk of abrupt coronary thrombosis and sudden death throughout adulthood.',
      '1': 'Covered stents inside giant 11 mm calcified aneurysms suffer severe malapposition, side-branch occlusion, and extreme stent thrombosis rates.',
      '2': 'Aspirin monotherapy alone is inadequate for giant (>=8 mm) aneurysms with sluggish flow and mural thrombus; systemic anticoagulation must be added.',
      '3': 'Prophylactic CABG in non-obstructive aneurysms without ischaemia causes competitive flow and early internal mammary graft atresia ("string sign").',
    },
    pathophysiology:
      'Necrotising pan-arteritis destroys the internal elastic lamina and tunica media, creating rigid >8 mm aneurysmal sacs where shear-rate drops promote fibrin-rich mural thrombosis alongside progressive fibrointimal proliferation at the aneurysm exit.',
    clinicalReasoning:
      'Kawasaki adult transition rules: Small/medium aneurysm (<8 mm) -> Aspirin; GIANT aneurysm (>=8 mm / Z >=10) or mural thrombus -> Aspirin + Systemic Anticoagulation (warfarin INR 2–3) + statin + serial stress imaging (avoid competitive-flow CABG or oversized PCI unless obstructive ischaemia exists)!',
    clinicalManagementImplications:
      'Initiate/continue systemic anticoagulation (warfarin INR 2.0–3.0) plus low-dose aspirin, add high-intensity statin therapy, counsel strict smoking avoidance, and schedule periodic non-invasive stress imaging (stress CMR/echo).',
    examinationPearl:
      'Giant coronary artery aneurysms (>=8 mm, e.g., adult Kawasaki sequelae) -> Aspirin PLUS systemic anticoagulation (warfarin INR 2–3) to prevent catastrophic stagnant-flow thrombosis; avoid prophylactic stenting or competitive-flow CABG without ischaemia.',
    commonExaminationTrap:
      'Using aspirin monotherapy alone for an 11 mm giant aneurysm with mural thrombus, or attempting prophylactic PCI/CABG without flow-limiting stenosis.',
    guidelineIds: [
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C-LD' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ct', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0306',
    batchId: 'phase-7a-batch-07',
    title: 'Ranolazine mechanism, haemodynamic neutrality, QTc caveat, and contraindications',
    category: 'Chronic coronary syndromes',
    subcategory: 'Antianginal pharmacology — ranolazine mechanism and safety profile',
    learningObjective: 'Describe ranolazine’s inhibition of the late inward sodium current (INaL), its unique blood-pressure and heart-rate neutrality, and its contraindications (hepatic cirrhosis, strong CYP3A4 inhibitors, marked QT prolongation).',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '68-year-old man with refractory diffuse microvascular and epicardial angina (BP 102/62 mmHg, HR 54 bpm on low-dose bisoprolol) being evaluated for second-line ranolazine.',
    medicalHistory: 'Diffuse non-graftable CAD, resting hypotension and sinus bradycardia precluding nitrates/CCBs/ivabradine; also has Child-Pugh Class B hepatic cirrhosis and takes ketoconazole for fungal infection.',
    clinicalExamination: 'BP 102/62 mmHg, HR 54 bpm, mild palmar erythema, baseline QTc 455 ms.',
    clinicalVignette:
      'A 68-year-old man with diffuse non-revascularisable CAD has refractory CCS class III angina with low resting BP (102/62 mmHg) and sinus bradycardia (54 bpm). You consider adding ranolazine because it inhibits the late inward sodium current (INaL), reduces intracellular calcium overload and LV diastolic wall tension, and lowers angina frequency WITHOUT lowering blood pressure or heart rate. However, his medication list and comorbidities include Child-Pugh B hepatic cirrhosis and systemic oral ketoconazole. Which statement regarding ranolazine safety is TRUE?',
    investigations: [
      { label: 'Haemodynamics & ECG', value: 'BP 102/62 mmHg, HR 54 bpm, QTc 455 ms', abnormal: true },
      { label: 'Hepatic & Drug screen', value: 'Child-Pugh B hepatic cirrhosis + strong CYP3A4 inhibitor (ketoconazole)', abnormal: true },
    ],
    options: [
      'Ranolazine is CONTRAINDICATED in hepatic cirrhosis (Child-Pugh B/C) and with strong CYP3A4 inhibitors (ketoconazole, clarithromycin, ritonavir) because ranolazine is predominantly metabolised by CYP3A4 and causes dose-dependent QTc prolongation (via IKr inhibition) — and if prescribed in eligible patients, simvastatin must be capped at 20 mg daily',
      'Ranolazine is completely safe in hepatic cirrhosis and with ketoconazole because it is 100% excreted unchanged in urine',
      'Ranolazine reduces all-cause mortality by 30% in chronic coronary syndromes (MERLIN-TIMI 36)',
      'Ranolazine is contraindicated whenever resting heart rate is below 70 bpm or systolic BP is below 110 mmHg',
      'Ranolazine shortens the QTc interval and is used as first-line therapy for congenital Long QT Syndrome Type 2',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Ranolazine is an invaluable add-on antianginal (Class IIa in 2024 ESC CCS & 2023 AHA/ACC CCD) specifically when LOW BLOOD PRESSURE or BRADYCARDIA restricts beta-blockers, CCBs, nitrates, or ivabradine — because inhibiting the late sodium current (INaL) lowers intracellular Na+ and Ca2+ overload, improving diastolic relaxation and microvascular perfusion with ZERO reduction in heart rate or blood pressure (and modestly lowers HbA1c!). HOWEVER, boards test FOUR critical ranolazine caveats: (1) Primarily metabolised by hepatic CYP3A4 -> STRICTLY CONTRAINDICATED in LIVER CIRRHOSIS (even mild-moderate Child-Pugh A–C in FDA/EMA labels!) and with STRONG CYP3A4 INHIBITORS (ketoconazole, itraconazole, clarithromycin, ritonavir); (2) Mild dose-dependent QTc PROLONGATION (via IKr blockade — avoid in baseline long QT or with QT-prolonging drugs, though MERLIN-TIMI 36 showed no excess Torsades when used safely); (3) CYP3A4/P-gp interaction limits simvastatin to <=20 mg/day and requires digoxin/metformin dose caution; and (4) Purely SYMPTOMATIC antianginal (MERLIN-TIMI 36 showed NO mortality/MI reduction!).',
    incorrectOptionExplanations: {
      '1': 'Ranolazine undergoes extensive hepatic CYP3A4 metabolism and is strictly contraindicated in cirrhosis and with strong CYP3A4 inhibitors.',
      '2': 'MERLIN-TIMI 36 showed neutral mortality/MI outcomes (ranolazine reduces recurrent ischaemia/angina symptoms only).',
      '3': 'Haemodynamic neutrality (safe in BP 102/62 and HR 54 bpm!) is actually ranolazine’s greatest clinical strength — the contraindication here is cirrhosis + ketoconazole!',
      '4': 'Ranolazine PROLONGS QTc mildly via IKr inhibition (note: though it paradoxically shortens LQT3 late Na+ currents experimentally, clinically it prolongs QTc in general populations and is NOT LQT2 therapy!).',
    },
    pathophysiology:
      'Myocardial ischaemia activates persistent late inward Na+ current (INaL), driving reverse Na+/Ca2+ exchange -> intracellular Ca2+ overload -> impaired diastolic relaxation -> microvascular compression; ranolazine selectively blocks INaL to break this ischaemic cycle without lowering BP or HR.',
    clinicalReasoning:
      'Ranolazine exam summary: PRO = No HR/BP drop (ideal in hypotension/bradycardia/HFrEF/microvascular angina) + lowers HbA1c; CON = Purely symptomatic (no survival gain), prolongs QTc, CONTRAINDICATED in hepatic cirrhosis & with strong CYP3A4 inhibitors (ketoconazole/clarithromycin/ritonavir), cap simvastatin <=20 mg!',
    clinicalManagementImplications:
      'Avoid ranolazine while cirrhosis and ketoconazole are present; consider trimetazidine (another haemodynamically neutral metabolic antianginal without CYP3A4/QTc interaction, checking eGFR >30 and absence of Parkinsonism) once ketoconazole is completed.',
    examinationPearl:
      'Ranolazine (late INaL blocker) does NOT lower HR or BP, BUT prolongs QTc and is STRICTLY CONTRAINDICATED in liver cirrhosis and with strong CYP3A4 inhibitors (ketoconazole/clarithromycin/ritonavir); cap simvastatin at 20 mg.',
    commonExaminationTrap:
      'Assuming ranolazine is contraindicated by bradycardia (54 bpm) instead of recognising cirrhosis and ketoconazole as the true contraindications.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0307',
    batchId: 'phase-7a-batch-07',
    title: 'Coronary sinus reducer for refractory angina unsuitable for revascularisation (COSIRA)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Refractory angina management — coronary sinus narrowing physiology',
    learningObjective: 'Identify the physiological mechanism, patient eligibility (refractory CCS III–IV angina with reversible left-coronary ischaemia unsuitable for PCI/CABG), and sham-controlled evidence (COSIRA/ORBITA-COSMIC) for the percutaneous coronary sinus reducer.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '72-year-old man with severe debilitating CCS class III–IV angina despite maximally tolerated four-drug antianginal therapy and two prior CABG operations, with diffuse small-vessel LAD/LCx disease completely unsuitable for further PCI or redo surgery.',
    medicalHistory: 'Prior CABG x2 (occluded vein grafts, patent LIMA to distal LAD), diffuse small-vessel disease unsuitable for further revascularisation; stress perfusion CMR shows significant inducible subendocardial ischaemia in the anterolateral LV wall; normal LVEF 55%, normal RA pressure 6 mmHg.',
    clinicalExamination: 'BP 112/68 mmHg, HR 56 bpm on bisoprolol, long-acting nitrate, ranolazine, and amlodipine.',
    clinicalVignette:
      'A 72-year-old man with prior CABG has severe refractory CCS class III–IV angina despite maximally tolerated four-drug antianginal therapy (bisoprolol, isosorbide mononitrate, ranolazine, amlodipine). Heart Team review confirms his diffuse small-vessel LAD/LCx disease is technically unsuitable for any further PCI or surgical revascularisation, while stress perfusion CMR confirms objective reversible ischaemia in the left coronary territory (normal right atrial pressure 6 mmHg, no CRT pacing lead). Under the 2024 ESC Chronic Coronary Syndromes Guidelines (supported by COSIRA and ORBITA-COSMIC), which device-based symptom therapy may be considered?',
    investigations: [
      { label: 'Heart Team & CMR', value: 'Refractory CCS III–IV angina on 4 antianginals; objective reversible LV anterolateral ischaemia; unsuitable for PCI/CABG; normal RAP 6 mmHg', abnormal: true },
    ],
    options: [
      'Transcatheter aortic valve implantation (TAVI) despite a normal aortic valve',
      'Percutaneous implantation of a coronary sinus reducer (hourglass-shaped balloon-expandable stainless-steel stent creating controlled focal coronary sinus narrowing — Class IIb, Level B in 2024 ESC CCS; COSIRA & ORBITA-COSMIC) to modestly elevate coronary venous backpressure, recruit subendocardial collateral perfusion, and reduce refractory angina',
      'Surgical transmyocardial laser revascularisation (TMLR) as a Class I first-line procedure',
      'Routine implantation of a biventricular CRT pacemaker despite normal LVEF 55% and narrow QRS',
      'High-dose intravenous inotropic dobutamine infusion at home',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Refractory angina affects 5–10% of advanced chronic coronary syndrome patients who have severe limiting angina (CCS III–IV) and objective reversible ischaemia despite maximally tolerated medical therapy yet are unsuitable for further PCI or CABG ("no-option" patients). The percutaneous CORONARY SINUS REDUCER (an hourglass-shaped metallic mesh implanted via the right internal jugular vein into the coronary sinus) induces gradual endothelialisation that creates a controlled focal lumen narrowing over 4–6 weeks. This modestly elevates coronary venous pressure, dilating subendocardial arterioles, reducing subendocardial resistance, and redistributing myocardial blood flow from relatively well-perfused epicardium into ischaemic subendocardium! In BOTH sham-controlled trials — COSIRA (NEJM 2015: >=2 CCS class improvement in 35% vs 15%, p=0.02) and ORBITA-COSMIC (Lancet 2024: significant placebo-controlled reduction in daily angina episodes + improved subendocardial-to-epicardial perfusion ratio on CMR!) — the coronary sinus reducer improved angina symptoms, supporting its Class IIb (Level B) inclusion in the 2024 ESC CCS Guidelines! (Key exclusions: elevated mean RA pressure >15 mmHg, existing/planned CRT LV lead in coronary sinus, or isolated RCA ischaemia draining via anterior cardiac veins directly into RA rather than coronary sinus!).',
    incorrectOptionExplanations: {
      '0': 'TAVI has zero role in a normal non-stenotic aortic valve.',
      '2': 'Transmyocardial laser revascularisation (TMLR) showed high operative mortality and lack of sham-controlled benefit — it is Class III (NOT recommended).',
      '3': 'CRT has no indication in normal LVEF 55% with narrow QRS and would occupy the coronary sinus.',
      '4': 'Chronic dobutamine increases myocardial oxygen demand, triggers severe angina/arrhythmias, and raises mortality.',
    },
    pathophysiology:
      'Controlled focal coronary sinus narrowing elevates coronary venous backpressure, dilating ischaemic subendocardial microvessels and shifting collateral flow transmurally from subepicardium into the vulnerable ischaemic subendocardium.',
    clinicalReasoning:
      'Coronary Sinus Reducer 4-point checklist: (1) Refractory CCS III–IV angina despite maximal medical therapy; (2) Unsuitable for PCI/CABG ("no-option"); (3) Objective reversible LEFT coronary (LAD/LCx) ischaemia; (4) Mean RAP <15 mmHg & NO CRT LV lead needed -> Class IIb symptom relief (COSIRA / ORBITA-COSMIC)!',
    clinicalManagementImplications:
      'Verify absence of elevated RA pressure (<15 mmHg) and absence of CRT need, discuss coronary sinus reducer implantation within a refractory angina multidisciplinary clinic, and prescribe 6 months of DAPT post-implantation.',
    examinationPearl:
      'Refractory "no-option" angina with left coronary ischaemia -> Coronary sinus reducer (COSIRA & ORBITA-COSMIC sham-controlled trials; Class IIb ESC 2024) redistributes epicardial-to-subendocardial perfusion; avoid if RAP >15 mmHg or CRT lead needed!',
    commonExaminationTrap:
      'Recommending outdated TMLR (Class III) or trying a coronary sinus reducer for isolated RCA ischaemia / high RAP >15 mmHg.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angiography', 'cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0308',
    batchId: 'phase-7a-batch-07',
    title: 'Diagnosing HFpEF in obesity despite normal resting NT-proBNP (H2FPEF score)',
    category: 'Heart failure',
    subcategory: 'HFpEF diagnostic scoring — natriuretic peptide pitfalls in obesity',
    learningObjective: 'Recognise that obesity falsely suppresses resting BNP/NT-proBNP concentrations and use the H2FPEF score plus diastolic stress echo or exercise RHC rather than ruling out HFpEF on a normal resting NT-proBNP.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '69-year-old woman with obesity (BMI 36 kg/m2), paroxysmal atrial fibrillation, and treated hypertension presenting with progressive exertional dyspnoea.',
    medicalHistory: 'Hypertension on two drugs, paroxysmal AF, BMI 36 kg/m2; normal spirometry, normal haemoglobin, no coronary stenosis on CCTA.',
    clinicalExamination: 'BP 134/78 mmHg, HR 72 bpm, clear lungs at rest, trace ankle oedema.',
    clinicalVignette:
      'A 69-year-old woman with BMI 36 kg/m2, hypertension on two antihypertensives, and paroxysmal atrial fibrillation presents with progressive exertional dyspnoea (NYHA class III). Resting TTE shows LVEF 62%, concentric LV remodelling, mild LA enlargement, E/e’ ratio 11, and estimated PASP 38 mmHg. Resting NT-proBNP is 98 pg/mL (below standard 125 pg/mL threshold). Her calculated H2FPEF score is 8 out of 9 points (Heavy BMI >30 = 2 pts; >=2 HTN drugs = 1 pt; AF = 3 pts; PASP >35 = 1 pt; Age >60 = 1 pt; E/e’ >9 = 1 pt -> actually 9/9!). Why is her resting NT-proBNP deceptively low, and what is the correct diagnostic conclusion?',
    investigations: [
      { label: 'H2FPEF Score', value: '9/9 points (BMI 36, 2 HTN meds, paroxysmal AF, PASP 38, age 69, E/e’ 11) -> >95% HFpEF probability', abnormal: true },
      { label: 'Resting NT-proBNP', value: '98 pg/mL (falsely suppressed in severe obesity)', abnormal: false },
    ],
    options: [
      'A resting NT-proBNP <125 pg/mL completely excludes HFpEF with 100% certainty; attribute dyspnoea purely to deconditioning',
      'Diagnose HFrEF and implant a primary prevention ICD immediately',
      'Recognise that OBESITY markedly suppresses circulating BNP/NT-proBNP levels (increased adipocyte NPR-C clearance, higher epicardial constraint, and lower LV transmural wall stress); a high H2FPEF score (>=6–9) strongly confirms probable HFpEF (or perform diastolic stress echo / exercise RHC if intermediate), warranting Class I SGLT2 inhibitor therapy plus obesity/comorbidity management',
      'Start high-dose beta-blocker monotherapy immediately to raise her resting NT-proBNP',
      'Diagnose idiopathic pulmonary arterial hypertension because PASP is 38 mmHg',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Up to 20–30% of patients with invasively proven HFpEF — ESPECIALLY OBESE PATIENTS (BMI >30–35 kg/m2) — have completely NORMAL resting BNP (<35 pg/mL) or NT-proBNP (<125 pg/mL)! Obesity suppresses natriuretic peptides via three mechanisms: (1) Increased adipose tissue expression of natriuretic peptide clearance receptor-C (NPR-C); (2) Pericardial/epicardial fat constraint lowering LV transmural distending wall stress (Laplace’s law); and (3) Reduced natriuretic peptide synthesis in insulin resistance. Therefore, the 2023 ACC HFpEF Expert Consensus Decision Pathway and 2019 HFA-ESC Consensus explicitly warn NOT to exclude HFpEF on a normal resting NT-proBNP in obesity! The validated H2FPEF score (Heavy BMI >30 [2 pts], Hypertension >=2 meds [1], Atrial Fibrillation [3], Pulmonary hypertension PASP >35 [1], Elder >60 [1], Filling pressure E/e’ >9 [1]; total 0–9) yields >90–95% probability of HFpEF at scores >=6 (her score is 9/9!). If score is intermediate (2–5), confirm with exercise stress echo or supine exercise RHC (exercise PAWP >=25 mmHg).',
    incorrectOptionExplanations: {
      '0': 'Normal resting NT-proBNP NEVER excludes HFpEF in obese patients (false-negative rate ~25–30%!).',
      '1': 'LVEF is 62% (preserved, HFpEF — not HFrEF).',
      '3': 'Beta-blockers have no proven benefit in uncomplicated HFpEF and can worsen chronotropic incompetence.',
      '4': 'Mild PASP 38 mmHg with BMI 36, AF, HTN, and E/e’ 11 reflects Group 2 HFpEF, not Group 1 IPAH.',
    },
    pathophysiology:
      'Increased adipocyte NPR-C clearance and external epicardial/pericardial restraint blunt LV transmural wall stretch despite markedly elevated intracavitary filling pressures during exertion, producing falsely low resting NT-proBNP.',
    clinicalReasoning:
      'Memorise the H2FPEF mnemonic (max 9 pts): H2 (BMI >30 = 2 pts; >=2 HTN drugs = 1 pt), F (AF = 3 pts — biggest single weight!), P (PASP >35 = 1), E (Age >60 = 1), F (E/e’ >9 = 1). Score 0–1 = unlikely; 2–5 = exercise testing (diastolic stress echo / exercise RHC); 6–9 = high probability HFpEF!',
    clinicalManagementImplications:
      'Diagnose obesity-related HFpEF, initiate an SGLT2 inhibitor (empagliflozin/dapagliflozin — Class I), consider finerenone (FINEARTS-HF) and semaglutide/tirzepatide (STEP-HFpEF/SUMMIT) for BMI 36, control AF/BP, and add loop diuretic if congested.',
    examinationPearl:
      'Obesity falsely LOWERS resting NT-proBNP in ~25–30% of true HFpEF patients! Use the H2FPEF score (AF = 3 pts, BMI >30 = 2 pts; >=6 = high probability HFpEF; 2–5 = exercise echo/RHC).',
    commonExaminationTrap:
      'Ruling out HFpEF in an obese patient with AF, HTN, and E/e’ 11 solely because resting NT-proBNP is 98 pg/mL.',
    guidelineIds: [
      { id: 'acc-2023-hfpef-ecdp', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-emperor-preserved', 'trial-step-hfpef'],
    relatedModuleLinks: ['echo', 'calculators', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0309',
    batchId: 'phase-7a-batch-07',
    title: 'High-output heart failure haemodynamics and shunt-targeted management',
    category: 'Heart failure',
    subcategory: 'High-output heart failure — dialysis AV fistula and vasodilator trap',
    learningObjective: 'Diagnose high-output heart failure (cardiac index >4.0 L/min/m2, markedly low SVR, elevated filling pressures) caused by a high-flow brachiocephalic haemodialysis AV fistula and recognise why conventional vasodilators worsen hypotension.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '58-year-old man on chronic haemodialysis presenting with worsening dyspnoea, elevated JVP, warm bounding pulses, wide pulse pressure, and progressive biventricular dilatation 18 months after creation of a large upper-arm brachiocephalic arteriovenous fistula.',
    medicalHistory: 'ESKD on haemodialysis; upper-arm brachiocephalic AV fistula with huge aneurysmal dilatation (Doppler fistula flow measured at 3.4 L/min); preserved LVEF 66%.',
    clinicalExamination: 'BP 138/54 mmHg (wide pulse pressure), HR 98 bpm, warm flushed skin, brisk bounding carotid pulses, elevated JVP, pulmonary crackles; manual compression of the AV fistula slows heart rate immediately from 98 to 76 bpm (Nicoladoni-Branham sign).',
    clinicalVignette:
      'A 58-year-old man on haemodialysis develops worsening dyspnoea, orthopnoea, warm flushed extremities, a wide pulse pressure (138/54 mmHg), and progressive 4-chamber cardiac dilatation 18 months after upper-arm brachiocephalic AV fistula creation. Manual compression of his large aneurysmal AV fistula immediately drops his heart rate from 98 to 76 bpm (positive Nicoladoni-Branham sign). Duplex ultrasound shows a fistula flow (Qa) of 3.4 L/min. Right heart catheterisation shows cardiac output 10.2 L/min (cardiac index 5.4 L/min/m2), markedly LOW SVR (560 dynes·s·cm^-5), PAWP 22 mmHg, and mPAP 38 mmHg. What is the diagnosis and definitive treatment?',
    investigations: [
      { label: 'Right heart catheterisation', value: 'CO 10.2 L/min (CI 5.4 L/min/m2), SVR 560 dynes·s·cm^-5 (very low), PAWP 22 mmHg, mPAP 38 mmHg', abnormal: true },
      { label: 'AV Fistula Doppler & Exam', value: 'Fistula flow Qa = 3.4 L/min (>2.0 L/min / >30% of CO); positive Nicoladoni-Branham sign', abnormal: true },
    ],
    options: [
      'Classic low-output HFrEF; initiate aggressive high-dose hydralazine plus nitroglycerin vasodilator therapy',
      'Constrictive pericarditis; perform urgent surgical pericardiectomy',
      'Group 1 idiopathic PAH; start oral ambrisentan plus tadalafil',
      'High-output heart failure secondary to a massive arteriovenous shunt (high-flow brachiocephalic dialysis fistula Qa >2.0 L/min or >20–30% of CO); treat the underlying reversible shunt via surgical flow-reduction banding or ligation/revision of the AV fistula (plus ultrafiltration/diuresis) — AVOIDING pure arterial vasodilators (hydralazine/minoxidil/nitrates) which further drop SVR and worsen neurohormonal activation',
      'Severe calcific aortic stenosis; refer for urgent TAVI',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'High-output heart failure (HOHF) is defined haemodynamically by overt congestion (high PAWP/RAP, dyspnoea, oedema) paired with a SUPRANORMAL resting cardiac output (>8 L/min or cardiac index >3.9–4.0 L/min/m2) and PROFOUNDLY LOW systemic vascular resistance (SVR <800 dynes·s·cm^-5)! Classic causes include: (1) Large ARTERIOVENOUS SHUNTS (especially upper-arm brachiocephalic dialysis AV fistulas with flow Qa >2.0 L/min or Qa/CO >20–30% — look for positive Nicoladoni-Branham reflex slowing HR upon manual fistula compression!); (2) Severe obesity (most common cause in modern cohorts); (3) Cirrhosis/liver disease; (4) Severe chronic anaemia; (5) Thyrotoxicosis; (6) Myeloproliferative disorders / Paget disease of bone; and (7) Wet beriberi (thiamine deficiency — rapidly cured by IV thiamine!). Crucially, unlike standard low-output HFrEF (high SVR), HOHF already suffers from severe systemic vasodilation -> ARTERIAL VASODILATORS (hydralazine, ACEi/ARB if hypotensive, minoxidil, CCBs) WORSEN vasoplegia and renal salt retention! Definitive therapy ALWAYS targets the underlying aetiology — here, surgical AV fistula flow-reduction banding or revision/ligation alongside careful ultrafiltration!',
    incorrectOptionExplanations: {
      '0': 'His cardiac output is 10.2 L/min and SVR is 560 dynes (high-output, vasodilated); adding arterial vasodilators like hydralazine catastrophically worsens vasoplegia and hypotension.',
      '1': 'Constrictive pericarditis causes low-normal cardiac output and high SVR, not CI 5.4 L/min/m2 with bounding warm pulses and positive Branham sign.',
      '2': 'Elevated PAWP 22 mmHg + CO 10.2 L/min indicates high-output / post-capillary PH, NOT Group 1 PAH; PAH vasodilators would worsen pulmonary oedema.',
      '4': 'Wide pulse pressure, bounding pulses, and hyperdynamic LVEF 66% with high CO exclude severe AS.',
    },
    pathophysiology:
      'A low-resistance upper-arm AV fistula shunts 3.4 L/min directly from brachial artery to vein, plunging effective SVR; baroreceptor unloading activates sympathetic/RAAS retention, expanding blood volume until biventricular filling pressures rise into overt congestion despite CO >10 L/min.',
    clinicalReasoning:
      'High-output HF diagnostic signature: Warm skin + wide pulse pressure + CI >4.0 L/min/m2 + SVR <800 + high PAWP. Always hunt for reversible causes: AV fistula (Branham sign, Qa >2 L/min), obesity, cirrhosis, severe anaemia, thyrotoxicosis, Paget disease, wet beriberi (give IV thiamine!). Avoid pure vasodilators!',
    clinicalManagementImplications:
      'Optimise dialysis ultrafiltration carefully and refer to vascular surgery for AV fistula flow-reduction banding or ligation/alternative access creation, after which cardiac output and pulmonary pressures rapidly normalise.',
    examinationPearl:
      'High-output HF (CI >4.0 L/min/m2, low SVR <800, warm skin, wide pulse pressure): dialysis AV fistula (Qa >2 L/min, positive Nicoladoni-Branham sign), thyrotoxicosis, anaemia, cirrhosis, wet beriberi -> Fix the underlying cause (band/ligate fistula) and AVOID vasodilators!',
    commonExaminationTrap:
      'Treating high-output HF with aggressive arterial vasodilators (hydralazine/nitrates), worsening systemic vasoplegia.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' },
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0310',
    batchId: 'phase-7a-batch-07',
    title: 'Novel potassium binders (patiromer/SZC) to enable RAASi/MRA optimisation in HFrEF (DIAMOND)',
    category: 'Heart failure',
    subcategory: 'HFrEF GDMT optimisation — managing RAASi-associated hyperkalaemia',
    learningObjective: 'Use novel gastrointestinal potassium binders (patiromer or sodium zirconium cyclosilicate) to maintain target-dose Class I RAAS inhibitors and MRAs in HFrEF patients with recurrent hyperkalaemia rather than permanently discontinuing life-saving GDMT.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '71-year-old man with ischaemic HFrEF (LVEF 29%) and stage 3b CKD (eGFR 36 mL/min/1.73 m2) whose serum potassium repeatedly rises to 5.6 mmol/L whenever spironolactone 25 mg is added to sacubitril/valsartan.',
    medicalHistory: 'Ischaemic HFrEF, diabetes, stage 3b CKD; on sacubitril/valsartan, bisoprolol, dapagliflozin, and low-potassium diet; no NSAIDs or potassium supplements.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm, euvolaemic, normal ECG without peaked T waves.',
    clinicalVignette:
      'A 71-year-old man with ischaemic HFrEF (LVEF 29%) and CKD stage 3b (eGFR 36 mL/min/1.73 m2) is taking sacubitril/valsartan, bisoprolol, and dapagliflozin while adhering strictly to a low-potassium diet (no NSAIDs). On two separate attempts to reintroduce spironolactone 25 mg daily, his serum potassium rose reproducibly to 5.6–5.7 mmol/L (ECG normal). Based on the DIAMOND trial and 2021 ESC / 2022 AHA/ACC/HFSA HF Guidelines, what is the most appropriate strategy to preserve mortality-reducing quadruple GDMT?',
    investigations: [
      { label: 'Electrolytes & Renal', value: 'Recurrent K+ 5.6–5.7 mmol/L on sacubitril/valsartan + spironolactone; eGFR 36 mL/min/1.73 m2', abnormal: true },
      { label: '12-lead ECG', value: 'Normal T waves, narrow QRS (no hyperkalaemic ECG toxicity)', abnormal: false },
    ],
    options: [
      'Permanently discontinue BOTH sacubitril/valsartan AND spironolactone forever',
      'Prescribe daily oral sodium polystyrene sulfonate (Kayexalate) long-term for chronic potassium control',
      'Stop dapagliflozin immediately because SGLT2 inhibitors cause severe hyperkalaemia',
      'Ignore serum potassium of 5.7 mmol/L and double spironolactone to 50 mg daily without any monitoring or intervention',
      'Initiate a modern gastrointestinal potassium binder — PATIROMER or SODIUM ZIRCONIUM CYCLOSILICATE (SZC) (Class IIa/IIb in ESC/ACC-AHA HF Guidelines; DIAMOND trial) — to safely control serum potassium and ENABLE maintenance/uptitration of Class I mortality-reducing RAAS inhibitor and MRA therapy',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Down-titration or permanent discontinuation of RAAS inhibitors (ARNI/ACEi/ARB) and MRAs (spironolactone/eplerenone) due to hyperkalaemia (K+ >5.5 mmol/L) is one of the commonest reasons HFrEF patients lose mortality-reducing therapy, doubling subsequent cardiovascular death! In the landmark DIAMOND randomised trial (878 HFrEF patients with current or prior RAASi-related hyperkalaemia), PATIROMER maintained significantly lower serum potassium, cut severe hyperkalaemia (K+ >5.5 mmol/L) by 37%, and enabled 85% of patients to sustain target-dose MRA + RAASi therapy! Similarly, SODIUM ZIRCONIUM CYCLOSILICATE (SZC — HARMONIZE/ZS-005) rapidly and selectively exchanges H+/Na+ for K+ in the GI lumen without causing colonic necrosis (unlike outdated sodium polystyrene sulfonate / Kayexalate, which is AVOIDED chronically!). Note also that SGLT2 inhibitors (dapagliflozin/empagliflozin) and ARNI (vs ACEi) independently LOWER hyperkalaemia risk! Both ESC 2021 (Class IIa) and AHA/ACC/HFSA 2022 (Class IIb) recommend modern potassium binders (patiromer or SZC) specifically to enable continued target-dose RAASi/MRA therapy.',
    incorrectOptionExplanations: {
      '0': 'Permanently abandoning both ARNI and MRA dramatically increases HFrEF mortality when a modern potassium binder can safely enable continuation.',
      '1': 'Sodium polystyrene sulfonate (Kayexalate) carries a serious risk of fatal intestinal necrosis and is NOT recommended for chronic outpatient hyperkalaemia.',
      '2': 'SGLT2 inhibitors actually REDUCE the risk of severe hyperkalaemia on MRAs (proven in DAPA-HF/EMPEROR-Reduced/FIDELIO)!',
      '3': 'Doubling spironolactone at K+ 5.7 mmol/L without potassium lowering risks lethal hyperkalaemic cardiac arrest.',
    },
    pathophysiology:
      'Patiromer (non-absorbed calcium-exchange polymer in colon) and SZC (selective microporous zirconium crystal trapping K+ across the entire GI tract) increase faecal potassium excretion, preventing hyperkalaemia while preserving myocardial antifibrotic MRA/RAAS blockade.',
    clinicalReasoning:
      'HFrEF Hyperkalaemia Ladder (K+ 5.1–5.5 -> >5.5 mmol/L): (1) Check diet, stop NSAIDs/trimethoprim/K+ salt substitutes; (2) Ensure SGLT2i and loop/thiazide diuretic optimised (both lower K+); (3) Start PATIROMER or SZC (DIAMOND trial) -> KEEP target-dose ARNI & MRA rather than stopping them! (Note: Patiromer requires 3-hour spacing from other oral meds; SZC contains modest sodium ~400 mg/5 g -> watch volume status).',
    clinicalManagementImplications:
      'Initiate patiromer 8.4 g daily (spaced 3 h from other oral drugs) or SZC 5–10 g daily, re-establish spironolactone 25 mg daily alongside full quadruple therapy, and recheck serum K+ and creatinine within 1–2 weeks.',
    examinationPearl:
      'DIAMOND trial: Modern GI potassium binders (patiromer or SZC — NEVER chronic Kayexalate!) safely lower K+ and ENABLE continuation of Class I mortality-reducing ARNI and MRA in HFrEF + CKD; SGLT2i also lowers hyperkalaemia risk!',
    commonExaminationTrap:
      'Stopping SGLT2 inhibitors for hyperkalaemia (they actually LOWER K+!) or permanently withdrawing both ARNI and MRA instead of using patiromer/SZC.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0311',
    batchId: 'phase-7a-batch-07',
    title: 'Continuous-flow LVAD (HeartMate 3) GI bleeding and Doppler MAP measurement',
    category: 'Heart failure',
    subcategory: 'Durable mechanical circulatory support — LVAD physiology and complications',
    learningObjective: 'Manage continuous-flow LVAD haemodynamics (Doppler opening pressure = MAP target 70–80 mmHg) and recognise acquired von Willebrand syndrome plus GI arteriovenous malformations as the mechanism of mucosal GI bleeding.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Complication recognition',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old man supported on a fully magnetically levitated continuous-flow LVAD (HeartMate 3) for 14 months presenting with melena and a haemoglobin drop from 12.1 to 7.8 g/dL.',
    medicalHistory: 'Destination-therapy HeartMate 3 LVAD on warfarin (INR 2.3; aspirin was previously stopped per ARIES-HM3), normal pump parameters (flow 4.8 L/min, power 4.2 W, no alarms).',
    clinicalExamination: 'Awake and talking, NO palpable radial pulse, continuous mechanical hum over precordium; handheld Doppler over brachial artery hears first flow return at 76 mmHg during cuff deflation.',
    clinicalVignette:
      'A 64-year-old man with a destination-therapy continuous-flow LVAD (HeartMate 3) presents alert with melena (haemoglobin 7.8 g/dL, INR 2.3). His LVAD controller shows completely normal parameters (flow 4.8 L/min, power 4.2 W, zero high-power alarms, normal LDH). He has NO palpable radial pulse; manual brachial cuff deflation using a handheld Doppler detects the first arterial return signal at 76 mmHg. Which statement accurately describes BOTH his blood pressure interpretation AND the primary pathophysiology of recurrent non-surgical GI bleeding in continuous-flow LVAD recipients?',
    investigations: [
      { label: 'LVAD interrogation & Labs', value: 'Normal flow 4.8 L/min, normal power 4.2 W, normal LDH; Hb 7.8 g/dL, INR 2.3', abnormal: true },
      { label: 'Doppler BP measurement', value: 'Non-pulsatile radial artery; brachial Doppler opening pressure = 76 mmHg', abnormal: false },
    ],
    options: [
      'The brachial Doppler opening pressure (76 mmHg) represents his MEAN ARTERIAL PRESSURE (MAP — optimally targeted at 70–80 mmHg, strictly <85–90 mmHg to prevent haemorrhagic stroke and pump afterload mismatch!), and recurrent GI bleeding is driven primarily by continuous-flow shear stress degrading high-molecular-weight von Willebrand factor multimers (acquired von Willebrand syndrome) PLUS reduced arterial pulsatility inducing mucosal GI arteriovenous malformations (AVMs / angiodysplasia)',
      'An absent radial pulse with Doppler pressure 76 mmHg indicates immediate cardiac arrest requiring urgent chest compressions and CPR',
      'High-power pump thrombosis is the cause of his GI bleeding and requires immediate systemic alteplase thrombolysis',
      'A Doppler opening pressure of 76 mmHg represents severe systolic hypotension requiring high-dose norepinephrine to push Doppler MAP above 115 mmHg',
      'Continuous-flow LVAD GI bleeding is caused exclusively by aspirin, so adding dual antiplatelet therapy cures acquired von Willebrand syndrome',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Continuous-flow LVADs (like the magnetically levitated HeartMate 3 — MOMENTUM 3) pump blood continuously with minimal or zero arterial pulsatility, so awake stable patients routinely have NO palpable pulse and automated oscillometric cuffs frequently fail! Blood pressure is measured using a manual sphygmomanometer and HANDHELD DOPPLER probe over the brachial/radial artery: the Doppler opening pressure approximates the MEAN ARTERIAL PRESSURE (MAP), optimally maintained between 70–80 mmHg (strictly <85–90 mmHg, because uncontrolled hypertension increases pump afterload, aortic regurgitation, and haemorrhagic stroke!). NEVER start chest compressions on an awake/talking pulseless LVAD patient with a normal mechanical hum and MAP 76 mmHg! Non-surgical mucosal GI bleeding occurs in ~20–30% of continuous-flow LVAD patients due to the "double hit" of: (1) ACQUIRED VON WILLEBRAND SYNDROME (rotary impeller shear stress cleaves high-molecular-weight vWF multimers via ADAMTS13 — similar to Heyde syndrome in severe AS!), PLUS (2) Narrow pulse pressure causing mucosal hypoxia and angiodysplastic GI ARTERIOVENOUS MALFORMATIONS (AVMs)! Notably, the ARIES-HM3 trial (JAMA 2023) proved that OMITTING aspirin (using warfarin alone without aspirin) in HeartMate 3 significantly reduced nonsurgical bleeding by 34% without increasing pump thrombosis!',
    incorrectOptionExplanations: {
      '1': 'An awake, talking LVAD patient with a normal precordial hum and Doppler MAP 76 mmHg is haemodynamically perfused — chest compressions could dislodge the LVAD inflow/outflow cannulas!',
      '2': 'Normal pump power (4.2 W) and normal LDH completely exclude pump thrombosis (and giving alteplase during active melena would be fatal!).',
      '3': 'Doppler opening pressure is MAP (76 mmHg = right in the optimal 70–80 mmHg target!), NOT systolic BP; pushing MAP >115 mmHg risks fatal haemorrhagic stroke and reduces forward LVAD flow.',
      '4': 'ARIES-HM3 proved removing aspirin reduces bleeding in HeartMate 3; adding DAPT would severely worsen GI haemorrhage.',
    },
    pathophysiology:
      'High rotary impeller shear unfolds high-molecular-weight vWF multimers for ADAMTS13 proteolysis (impairing primary platelet haemostasis), while low-pulsatility splanchnic perfusion promotes angiopoietin-2-mediated mucosal AVMs.',
    clinicalReasoning:
      'LVAD ICU/ED 4-point essentials: (1) Pulseless + awake + normal hum -> check Doppler MAP (target 70–80 mmHg, NEVER >90!); (2) GI bleed = Acquired vWF deficiency + GI AVMs (ARIES-HM3: avoid aspirin in HeartMate 3!); (3) Pump thrombosis = High power spikes + soaring LDH (>2.5x ULN) + dark haemolytic urine (rare in HeartMate 3); (4) Suction event (dehydration/RV failure) = low flow + PVC/VT -> give cautious fluids/lower speed!',
    clinicalManagementImplications:
      'Transfuse packed red blood cells, temporarily pause/cautiously adjust warfarin in collaboration with the VAD team (avoiding aggressive over-reversal unless life-threatening haemorrhage), perform upper/lower endoscopy (consider push/capsule enteroscopy for small-bowel AVMs), and consider octreotide/thalidomide for refractory AVM bleeding.',
    examinationPearl:
      'Continuous-flow LVAD: Doppler opening pressure = MAP (target 70–80 mmHg, strictly <90 mmHg); GI bleeding = Acquired von Willebrand syndrome + low-pulsatility GI AVMs; ARIES-HM3 showed aspirin can be safely omitted in HeartMate 3!',
    commonExaminationTrap:
      'Mistaking a Doppler MAP of 76 mmHg for severe systolic hypotension (<80 mmHg) or attempting CPR on an awake pulseless LVAD patient.',
    guidelineIds: [
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['haemodynamics', 'cases', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0312',
    batchId: 'phase-7a-batch-07',
    title: 'Alcoholic cardiomyopathy reversal with complete abstinence versus moderate reduction',
    category: 'Cardiomyopathies',
    subcategory: 'Toxic dilated cardiomyopathy — alcohol-induced cardiomyopathy',
    learningObjective: 'Diagnose alcohol-induced dilated cardiomyopathy, initiate quadruple HFrEF GDMT plus thiamine supplementation, and emphasise that complete sustained alcohol abstinence achieves dramatic LVEF recovery (while screening for underlying TTN genetic susceptibility).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '49-year-old man presenting with newly diagnosed dilated cardiomyopathy (LVEF 28%, LVEDD 65 mm) and a 12-year history of drinking >100 g of alcohol daily (roughly 10–12 standard drinks/day).',
    medicalHistory: 'Heavy daily alcohol consumption for 12 years; normal coronary angiography, elevated GGT and MCV (104 fL), normal ferritin/TSH; CMR shows diffuse LV dilatation with NO late gadolinium enhancement.',
    clinicalExamination: 'BP 118/74 mmHg, HR 88 bpm, mild bilateral ankle oedema, mild hepatomegaly.',
    clinicalVignette:
      'A 49-year-old man with a 12-year history of consuming >100 g/day of alcohol presents with newly diagnosed NYHA class III dilated cardiomyopathy (LVEF 28%, LVEDD 65 mm). Coronary angiography is normal, and cardiac MRI shows zero late gadolinium enhancement (no replacement scar). He has macrocytosis (MCV 104 fL) and elevated GGT. Alongside initiating quadruple HFrEF GDMT and oral thiamine supplementation, what is the SINGLE most decisive prognostic intervention and critical genetic counselling consideration under the 2023 ESC Cardiomyopathies Guidelines?',
    investigations: [
      { label: 'Coronary Angio & CMR', value: 'Normal coronaries, dilated LV (LVEDD 65 mm), LVEF 28%, ZERO late gadolinium enhancement', abnormal: true },
      { label: 'Alcohol & Labs', value: '>100 g/day alcohol for 12 years; MCV 104 fL, elevated GGT', abnormal: true },
    ],
    options: [
      'Implant a primary prevention ICD immediately today because alcoholic cardiomyopathy never recovers LVEF above 35%',
      'Recommend COMPLETE SUSTAINED ALCOHOL ABSTINENCE (which yields dramatic reverse remodelling and LVEF recovery in >50% of non-scarred patients — markedly superior to continued heavy drinking) alongside quadruple GDMT, thiamine/electrolyte repletion, and deferral of primary-prevention ICD for >=3–6 months to allow recovery; ALSO consider genetic testing (e.g., TTN truncating variants), as alcohol acts as a potent "second hit" in genetically predisposed DCM',
      'Advise switching from spirits to red wine (4 glasses daily) because red wine is cardioprotective in alcoholic cardiomyopathy',
      'Withhold beta-blockers and ARNI because GDMT is ineffective in toxic cardiomyopathies',
      'Perform immediate endomyocardial biopsy to confirm ethanol crystals inside cardiomyocytes',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Alcohol-induced cardiomyopathy (typically requiring >80 g/day of ethanol for >=5 years, though lower doses suffice in genetically susceptible individuals!) is a diagnosis of exclusion after ruling out CAD, valvular disease, and myocarditis. Its prognosis hinges overwhelmingly on COMPLETE, PERMANENT ALCOHOL ABSTINENCE: abstinent patients (especially without CMR LGE scar) frequently experience remarkable LV reverse remodelling and LVEF recovery (>15–25% absolute gain within 3–12 months) and near-normal transplant-free survival, whereas continued heavy drinking carries ~40–50% 4-year mortality! Therefore, NEVER implant a primary-prevention ICD prematurely at initial diagnosis — wait at least 3–6 months of optimal quadruple GDMT + complete abstinence + thiamine/magnesium/folate repletion and reassess LVEF! Furthermore, a key modern insight in the 2023 ESC Cardiomyopathies Guidelines is the GENE–ENVIRONMENT "SECOND-HIT" INTERACTION: ~13–15% of patients with alcoholic cardiomyopathy harbour pathogenic TITIN (TTN) truncating variants (compared with <1% of controls), so targeted cardiomyopathy genetic testing should be considered!',
    incorrectOptionExplanations: {
      '0': 'Alcoholic cardiomyopathy without CMR LGE scar has one of the highest rates of complete LVEF recovery once alcohol is stopped; premature ICD implantation exposes the patient to lifelong lead complications unnecessarily.',
      '2': 'Red wine contains ethanol and perpetuates direct alcoholic cardiotoxicity (zero safe "cardioprotective" threshold in established alcoholic cardiomyopathy!).',
      '3': 'Quadruple HFrEF GDMT (ARNI/ACEi, beta-blocker, MRA, SGLT2i) is Class I indicated alongside abstinence to drive reverse remodelling.',
      '4': 'Ethanol does not form diagnostic crystals on biopsy; biopsy is unnecessary in uncomplicated alcoholic DCM.',
    },
    pathophysiology:
      'Ethanol and its toxic metabolite acetaldehyde impair mitochondrial oxidative phosphorylation, disrupt myofibrillar protein synthesis and Ca2+ handling, and accelerate oxidative cardiomyocyte apoptosis — synergising with underlying titin (TTN) sarcomeric haploinsufficiency.',
    clinicalReasoning:
      'Reversible DCM checklist (Wait >=3–6 months on GDMT before primary-prevention ICD!): (1) Alcoholic CM -> Complete abstinence + thiamine + check TTN genetics; (2) Tachycardia-induced CM -> Restore rhythm/rate; (3) PVC-induced CM -> Catheter ablation; (4) Peripartum CM -> GDMT + bromocriptine considerations; (5) Thyroid/iron/selenium deficiency -> Correct!',
    clinicalManagementImplications:
      'Refer to structured alcohol cessation support, start quadruple HFrEF GDMT + thiamine/folate/magnesium, consider genetic panel (TTN), and repeat echocardiography at 3–6 months to evaluate reverse remodelling before considering ICD.',
    examinationPearl:
      'Alcoholic cardiomyopathy: Complete abstinence + quadruple GDMT + thiamine -> high rate of LVEF recovery (defer primary-prevention ICD >=3–6 months!); remember ~13–15% carry TTN truncating variants ("second-hit" gene-environment interaction in 2023 ESC CM Guidelines)!',
    commonExaminationTrap:
      'Implanting an ICD immediately at presentation or telling the patient that switching to moderate red wine is acceptable.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0313',
    batchId: 'phase-7a-batch-07',
    title: 'Arrhythmia-induced cardiomyopathy differentiation via CMR and rhythm restoration',
    category: 'Cardiomyopathies',
    subcategory: 'Reversible systolic dysfunction — tachycardia-induced cardiomyopathy',
    learningObjective: 'Diagnose tachycardia-induced cardiomyopathy from persistent rapid atrial fibrillation/flutter with non-dilated/mildly dilated LV and absent CMR LGE scar, and prioritise definitive rhythm restoration (catheter ablation) alongside GDMT.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '57-year-old man presenting with new-onset heart failure (LVEF 29%) and persistent rapid atrial fibrillation at 138 bpm of unknown duration.',
    medicalHistory: 'No prior cardiac history, normal coronary arteries on CCTA, minimal alcohol use.',
    clinicalExamination: 'BP 116/76 mmHg, HR 138 bpm irregularly irregular, bibasal crackles, mild ankle oedema.',
    clinicalVignette:
      'A 57-year-old man presents with newly diagnosed heart failure (LVEF 29%) and uncontrolled persistent atrial fibrillation with a resting ventricular rate of 138 bpm. Coronary CT angiography shows completely normal coronary arteries. Cardiac MRI shows globally hypokinetic LV (LVEF 29%) with only MILD LV end-diastolic dilatation (LVEDD 57 mm) and ZERO late gadolinium enhancement (no ventricular myocardial fibrosis). What is the most likely diagnosis and the CLASS I rhythm-management strategy under the 2024 ESC AF Guidelines?',
    investigations: [
      { label: '12-lead ECG', value: 'Persistent atrial fibrillation with rapid resting ventricular rate 138 bpm', abnormal: true },
      { label: 'Cardiac MRI', value: 'LVEF 29%, only mild LV dilatation (LVEDD 57 mm), ZERO late gadolinium enhancement', abnormal: true },
    ],
    options: [
      'End-stage irreversible idiopathic DCM; perform immediate AV node ablation and VVI pacemaker implantation today',
      'Start flecainide 150 mg twice daily to rapidly cardiovert the atrial fibrillation',
      'Suspected tachycardia-/arrhythmia-induced cardiomyopathy (TIC — classic clues: rapid persistent AF + relatively small/mildly dilated LV + ZERO CMR LGE scar); initiate HFrEF GDMT + therapeutic anticoagulation AND pursue definitive RHYTHM RESTORATION — specifically CATHETER ABLATION (Class I, Level B in 2024 ESC AF Guidelines when tachycardia-induced cardiomyopathy is strongly suspected!) — while deferring primary-prevention ICD pending LVEF recovery',
      'Accept lenient rate control targeting resting heart rate <110 bpm permanently without attempting sinus rhythm restoration',
      'Implant a primary prevention dual-chamber ICD before achieving rate or rhythm control',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Tachycardia-induced (arrhythmia-induced) cardiomyopathy (TIC / AIC) is a critically important REVERSIBLE cause of HFrEF triggered by persistent rapid atrial fibrillation, atrial flutter, incessant atrial tachycardia, or high-burden PVCs. Three clinical/imaging clues strongly predict TIC with near-complete LVEF normalisation upon sinus rhythm restoration: (1) Persistent tachycardia >100–120 bpm (or irregular AF); (2) Relatively NORMAL OR ONLY MILDLY DILATED LV cavity (LVEDD typically <60 mm, unlike chronic primary DCM which is severely dilated >65–70 mm); and (3) ABSENCE OF LATE GADOLINIUM ENHANCEMENT (ZERO SCAR) on cardiac MRI (CAMERA-MRI trial proved LGE-negative AF+HFrEF patients achieved dramatic LVEF recovery with catheter ablation — +22% LVEF gain, normalising >70%!). Under the 2024 ESC Atrial Fibrillation Guidelines, CATHETER ABLATION carries a CLASS I (Level B) recommendation in AF patients with HFrEF when tachycardia-induced cardiomyopathy is highly probable, completely independent of symptom status! Crucially, continue HFrEF GDMT long-term even after LVEF recovers (HFimpEF relapse risk!) and watch vigilantly for AF recurrence (which causes rapid recurrent LV collapse!).',
    incorrectOptionExplanations: {
      '0': 'Absence of CMR LGE scar and mild LV size predict complete reversible TIC — irreversible AV node ablation + VVI pacing is inappropriate in a 57-year-old.',
      '1': 'Class IC antiarrhythmics (flecainide) are strictly contraindicated (Class III) in HFrEF (LVEF 29%).',
      '3': 'Lenient rate control (<110 bpm) leaves irregular AF-mediated TIC untreated and prevents complete LVEF normalisation (CAMERA-MRI).',
      '4': 'Primary-prevention ICD must be deferred during optimal GDMT and rhythm restoration because LVEF typically recovers well above 35–50% within 3–6 months.',
    },
    pathophysiology:
      'Sustained rapid irregular ventricular depolarisation depletes myocardial high-energy phosphates (ATP/creatine phosphate), impairs sarcoplasmic Ca2+ reuptake, and induces reversible myocyte elongation without collagenous replacement scar.',
    clinicalReasoning:
      'CAMERA-MRI + 2024 ESC AF Guidelines takeaway: Unexplained HFrEF + persistent AF + ZERO CMR LGE scar -> Catheter Ablation is CLASS I (Level B) to reverse tachycardia-induced cardiomyopathy!',
    clinicalManagementImplications:
      'Anticoagulate immediately, control acute ventricular rate (beta-blocker/digoxin) + initiate quadruple HFrEF GDMT, perform cardioversion/catheter ablation (PVI), defer ICD while monitoring LVEF recovery over 3–6 months, and maintain GDMT lifelong even after LVEF normalises.',
    examinationPearl:
      'HFrEF + persistent AF + relatively small LV + ZERO CMR LGE scar = Tachycardia-induced cardiomyopathy -> Catheter ablation is CLASS I (2024 ESC AF / CAMERA-MRI) with dramatic LVEF recovery; NEVER give flecainide in HFrEF!',
    commonExaminationTrap:
      'Giving flecainide for AF with LVEF 29%, or implanting an ICD before restoring sinus rhythm and reassessing LVEF.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-castle-af'],
    relatedModuleLinks: ['cmr', 'ecg', 'guidelines'],
  }),
];
