/**
 * Phase 7A General Cardiology Question Bank — Batch 6A (GC-0251 to GC-0263)
 * Categories: Acute Coronary Syndromes (4), Chronic Coronary Syndromes (3),
 * Heart Failure (3), Cardiomyopathies (3).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_06A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0251',
    batchId: 'phase-7a-batch-06',
    title: 'Smith-modified Sgarbossa criteria for acute coronary occlusion in pre-existing LBBB',
    category: 'Acute coronary syndromes',
    subcategory: 'STEMI diagnosis in left bundle branch block — Sgarbossa criteria',
    learningObjective: 'Apply concordant ST-elevation/ST-depression and Smith-modified excessive discordant ST/S ratio (>=25%) criteria to identify acute myocardial infarction in pre-existing LBBB.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '71-year-old man with known chronic left bundle branch block presenting with 40 minutes of severe crushing substernal chest pain and diaphoresis.',
    medicalHistory: 'Hypertension, chronic LBBB documented on a clinic ECG 1 year ago.',
    clinicalExamination: 'BP 118/72 mmHg, HR 96 bpm, pale and diaphoretic, mild bibasal crackles.',
    clinicalVignette:
      'A 71-year-old man with known chronic left bundle branch block (QRS 152 ms) arrives with 40 minutes of crushing central chest pain. Comparison with his ECG from 1 year ago shows LBBB was already present. Today’s 12-lead ECG reveals 2.0 mm CONCORDANT ST-segment elevation in leads V5 and V6 (same direction as the positive QRS complex) and 1.5 mm CONCORDANT ST-segment depression in leads V2 and V3 (same direction as the deep negative S wave), plus 5.0 mm discordant ST elevation in lead V1 where the S wave measures 14 mm (ST/S ratio 0.36). What is the most appropriate immediate action?',
    investigations: [
      { label: 'Arrival 12-lead ECG', value: 'LBBB (QRS 152 ms) with 2 mm concordant STE in V5–V6, 1.5 mm concordant STD in V2–V3, and discordant STE/S ratio 0.36 in V1', abnormal: true },
      { label: 'Prior ECG (1 year ago)', value: 'Baseline LBBB with normal appropriate discordant ST-T changes', abnormal: false },
    ],
    options: [
      'Recognise positive Sgarbossa and Smith-modified Sgarbossa criteria indicating acute transmural coronary occlusion and activate the primary PCI catheterisation laboratory immediately',
      'Rule out STEMI because LBBB was already present on his ECG 1 year ago and await 3-hour serial troponins',
      'Classify as routine NSTEMI because ST elevation cannot be interpreted in the presence of left bundle branch block',
      'Order an urgent outpatient myocardial perfusion scan once pain settles',
      'Administer intravenous beta-blockers and repeat the ECG in 6 hours',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In uncomplicated LBBB, the ST segment and T wave are normally DISCORDANT (directed opposite to the terminal QRS deflection). Acute transmural coronary occlusion in LBBB (whether new or PRE-EXISTING!) is identified with >90% specificity by the Sgarbossa and Smith-modified Sgarbossa criteria: (1) >=1 mm CONCORDANT ST elevation in ANY lead with a positive QRS (5 points); (2) >=1 mm CONCORDANT ST depression in leads V1, V2, or V3 (3 points); OR (3) EXCESSIVELY DISCORDANT ST elevation (original Sgarbossa >=5 mm [2 points]; Smith-modified ratio of ST elevation to preceding S-wave depth >=25% [ST/S <= -0.25], which markedly improves sensitivity). Furthermore, modern ESC 2023 and ACC/AHA 2025 ACS guidelines note that "new LBBB" alone without ischaemic symptoms/Sgarbossa positivity is no longer an automatic cath-lab trigger — conversely, a PRE-EXISTING LBBB WITH positive Sgarbossa criteria IS a Class I STEMI-equivalent mandating immediate primary PCI!',
    incorrectOptionExplanations: {
      '1': 'Pre-existing LBBB does NOT rule out acute STEMI; positive concordant ST changes or excessive discordance (ST/S >=25%) confirm acute occlusion regardless of LBBB chronicity.',
      '2': 'Sgarbossa / Smith-modified criteria specifically enable rapid, highly accurate STEMI diagnosis in LBBB and RV-paced rhythms.',
      '3': 'Delaying acute coronary occlusion for an outpatient stress scan causes massive myocardial loss and death.',
      '4': 'Waiting 6 hours for serial ECGs violates primary PCI reperfusion targets.',
    },
    pathophysiology:
      'Transmural epicardial injury currents override the secondary repolarisation discordance of LBBB, shifting the ST segment concordantly with the dominant QRS axis or exaggerating discordant ST elevation beyond 25% of S-wave depth.',
    clinicalReasoning:
      'Remember all 3 Smith-modified Sgarbossa criteria (any ONE positive in ischaemic pain = cath lab NOW): (1) Concordant STE >=1 mm in any lead; (2) Concordant STD >=1 mm in V1–V3; (3) Discordant STE / S-wave depth >=25% (0.25) in any lead with >=1 mm STE.',
    clinicalManagementImplications:
      'Activate emergency primary PCI immediately, give aspirin and parenteral anticoagulation, and do not delay for troponin turnaround.',
    examinationPearl:
      'Positive Sgarbossa / Smith-modified criteria (concordant STE >=1 mm, concordant STD >=1 mm in V1–V3, or discordant STE/S >=25%) confirm STEMI even in CHRONIC pre-existing LBBB -> immediate primary PCI.',
    commonExaminationTrap:
      'Dismissing STEMI because LBBB was documented on an older ECG.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0252',
    batchId: 'phase-7a-batch-06',
    title: 'Differentiating post-MI left ventricular pseudoaneurysm from true aneurysm',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-MI structural complications — LV pseudoaneurysm rupture hazard',
    learningObjective: 'Distinguish a post-MI left ventricular pseudoaneurysm (contained free-wall rupture with narrow neck <40% and pericardial wall) requiring urgent surgical repair from a wide-necked true aneurysm.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '68-year-old man evaluated 3 weeks after a delayed-presentation inferior-lateral STEMI with persistent dyspnoea and a new soft systolic-diastolic to-and-fro murmur.',
    medicalHistory: 'Presented 36 hours after inferior-lateral STEMI 3 weeks ago; managed with late LCx PCI.',
    clinicalExamination: 'BP 114/72 mmHg, HR 86 bpm, subtle pericardial rub and to-and-fro murmur.',
    clinicalVignette:
      'Three weeks after a late-presenting inferolateral STEMI, a 68-year-old man undergoes transthoracic echocardiography and cardiac MRI for persistent chest discomfort and dyspnoea. Imaging demonstrates a large 4.8 cm outpouching arising from the basal inferior-posterior LV wall communicating with the LV cavity through a NARROW orifice neck measuring 1.4 cm (neck-to-maximal-sac-diameter ratio 0.29), with abrupt discontinuity of the normal myocardial layer at the neck and a wall composed solely of adherent pericardium and layered mural thrombus (marked pericardial LGE). What is the diagnosis and mandatory management?',
    investigations: [
      { label: 'Cardiac MRI & TTE', value: 'Inferoposterior outpouching (4.8 cm) with narrow neck 1.4 cm (neck/sac ratio 0.29 <0.4), abrupt myocardial discontinuation, pericardium-only wall', abnormal: true },
    ],
    options: [
      'True left ventricular aneurysm; manage conservatively with oral anticoagulation and annual echocardiography',
      'Left ventricular pseudoaneurysm (contained free-wall rupture); refer for URGENT SURGICAL REPAIR (Class I) regardless of symptom severity because of the high risk (30–45%) of sudden fatal free rupture into the pericardial space',
      'Benign congenital left ventricular diverticulum; reassure with no follow-up needed',
      'Post-infarction Dressler syndrome effusion; treat with ibuprofen and colchicine alone',
      'Hypertrophic apical pouch; initiate mavacamten therapy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'A post-MI left ventricular PSEUDOANEURYSM (false aneurysm) represents a contained myocardial free-wall rupture sealed only by adherent pericardium, scar tissue, and thrombus (ZERO true myocardium in its wall). Hallmarks distinguishing pseudoaneurysm from true aneurysm: (1) LOCATION: classically INFERIOR / POSTEROLATERAL wall (true aneurysms are usually anterior/apical — anterior free-wall ruptures are usually immediately fatal rather than contained!); (2) GEOMETRY: NARROW neck (orifice-to-maximal-diameter ratio <0.4–0.5) with abrupt discontinuation of the myocardial wall; (3) CMR: intense pericardial late gadolinium enhancement; (4) NATURAL HISTORY: 30–45% risk of catastrophic sudden fatal rupture -> MANDATES URGENT SURGICAL REPAIR even if asymptomatic or small! Conversely, a true LV aneurysm has a wide neck (>0.5), continuous thinned scarred myocardial wall, low late rupture risk, and is usually managed medically unless causing refractory HF, thromboembolism, or refractory VT.',
    incorrectOptionExplanations: {
      '0': 'True LV aneurysms have a wide neck (neck/sac >0.5), intact thinned scarred myocardial wall, and typically occur at the anterior apex — managing a pseudoaneurysm conservatively risks sudden fatal rupture.',
      '2': 'Congenital LV diverticula contain all three contractile myocardial layers and contract synchronously in systole.',
      '3': 'NSAIDs/corticosteroids impair myocardial scar healing and are contraindicated in acute post-MI free-wall rupture/pseudoaneurysm.',
      '4': 'This is an inferolateral post-MI contained rupture, not hypertrophic cardiomyopathy.',
    },
    pathophysiology:
      'Transmural inferoposterior necrosis ruptures through the epicardium but is temporarily tamponaded by pre-existing or reactive posterior pericardial adhesions, creating an unstable high-pressure false sac prone to sudden rupture.',
    clinicalReasoning:
      'Compare True Aneurysm vs Pseudoaneurysm: True = Anterior/Apex + WIDE neck (>0.5) + thinned myocardium + low rupture risk (medical therapy default); Pseudoaneurysm = Inferior/Posterior + NARROW neck (<0.4) + pericardium only + 30–45% fatal rupture risk -> URGENT SURGERY!',
    clinicalManagementImplications:
      'Admit immediately for strict BP/heart-rate control (avoid hypertension/straining), withhold NSAIDs, and arrange urgent cardiothoracic surgical patch repair.',
    examinationPearl:
      'Inferior/posterior LV outpouching + narrow neck (<0.4 ratio) + abrupt myocardial cutoff = LV PSEUDOANEURYSM (contained free-wall rupture) -> URGENT SURGICAL REPAIR (30–45% rupture mortality if unoperated).',
    commonExaminationTrap:
      'Treating a narrow-necked inferoposterior LV pseudoaneurysm conservatively like a wide-necked apical true aneurysm.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['cmr', 'echo', 'cases'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0253',
    batchId: 'phase-7a-batch-06',
    title: 'Acute management of cocaine-associated acute coronary syndrome and vasospasm',
    category: 'Acute coronary syndromes',
    subcategory: 'Sympathomimetic coronary vasospasm and thrombosis — cocaine ACS',
    learningObjective: 'Manage cocaine-associated ACS with intravenous benzodiazepines, nitroglycerin, and aspirin while avoiding unopposed non-selective beta-blockers and preferring primary PCI over fibrinolysis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 90,
    patientDemographics: '34-year-old man brought to the emergency department agitated and diaphoretic with crushing chest pain 1 hour after intranasal cocaine use.',
    medicalHistory: 'Active smoker; no known congenital heart disease.',
    clinicalExamination: 'Agitated, BP 186/108 mmHg, HR 122 bpm, dilated pupils, diaphoretic, normal heart sounds.',
    clinicalVignette:
      'A 34-year-old agitated man presents 1 hour after snorting cocaine with severe crushing substernal chest pain, BP 186/108 mmHg, and HR 122 bpm. His 12-lead ECG reveals 2.5 mm ST-segment elevation in leads V2–V4. Which immediate first-line pharmacological regimen is MOST APPROPRIATE prior to urgent coronary angiography if ST elevation persists?',
    investigations: [
      { label: 'Vital signs', value: 'BP 186/108 mmHg, HR 122 bpm, severe psychomotor agitation', abnormal: true },
      { label: '12-lead ECG', value: '2.5 mm ST-segment elevation in V2–V4', abnormal: true },
    ],
    options: [
      'Intravenous propranolol 5 mg immediately to rapidly lower heart rate and blood pressure',
      'Immediate systemic intravenous tenecteplase fibrinolysis before any vasodilator trial',
      'Intravenous benzodiazepines (e.g., diazepam/lorazepam) to blunt central sympathetic outflow, intravenous/sublingual nitroglycerin (and phentolamine or calcium channel blocker if refractory vasospasm), plus aspirin — proceeding directly to primary PCI if ST elevation persists (strictly avoiding unopposed beta-blockers such as propranolol)',
      'Intravenous adrenaline infusion to stabilise myocardial perfusion pressure',
      'High-dose oral ergonovine to confirm coronary vasospasm before treatment',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Cocaine inhibits presynaptic reuptake of norepinephrine and dopamine, driving intense alpha-adrenergic epicardial coronary vasospasm, endothelial platelet aggregation/thrombosis, tachycardia, and severe hypertension. First-line immediate therapy consists of: (1) INTRAVENOUS BENZODIAZEPINES (Class I — directly abolish central sympathetic surge, calming agitation, hypertension, and tachycardia); (2) NITROGLYCERIN (sublingual/IV, Class I — directly reverses coronary vasospasm and lowers BP); (3) ASPIRIN; and (4) Non-dihydropyridine CCB or IV phentolamine (alpha-antagonist) if refractory vasospasm. If ST elevation persists despite benzodiazepines and nitrates, PRIMARY PCI is strongly preferred over fibrinolysis (high haemorrhagic stroke/aortic dissection risk with severe cocaine hypertension and frequent transient non-occlusive spasm). Unopposed beta-blockers (especially non-selective propranolol) are CLASSICALLY CONTRAINDICATED (Class III) during acute cocaine intoxication because blocking beta-2 vasodilation leaves unopposed alpha-1 coronary vasoconstriction, worsening coronary spasm and hypertension!',
    incorrectOptionExplanations: {
      '0': 'Non-selective beta-blockers (propranolol) block beta-2-mediated coronary vasodilation, causing unopposed alpha-1 vasoconstriction that worsens coronary vasospasm and hypertension.',
      '1': 'Fibrinolysis carries high risk of intracranial haemorrhage (severe cocaine hypertension) and unnecessary lysis if ST elevation is pure spasm; primary PCI is strongly preferred if STE persists after nitrates/benzodiazepines.',
      '3': 'Exogenous catecholamines catastrophically intensify cocaine-mediated vasospasm and ventricular fibrillation.',
      '4': 'Ergonovine provokes severe coronary vasospasm and is strictly contraindicated in acute ACS.',
    },
    pathophysiology:
      'Presynaptic catecholamine reuptake blockade stimulates vascular alpha-1 receptors (vasospasm) and cardiac beta-1 receptors (increased myocardial O2 demand) while promoting endothelin-1 release and platelet activation.',
    clinicalReasoning:
      'Acute cocaine chest pain sequence: Benzodiazepines + Nitroglycerin + Aspirin -> repeat ECG -> if persistent STE, Primary PCI (NOT fibrinolysis!) -> avoid acute unopposed beta-blockers (especially propranolol).',
    clinicalManagementImplications:
      'Give IV lorazepam/diazepam + IV/SL nitroglycerin + aspirin immediately, exclude acute aortic dissection if back pain/pulse deficit, and activate PCI if ST elevation does not rapidly resolve.',
    examinationPearl:
      'Cocaine ACS first-line = IV benzodiazepines + nitroglycerin + aspirin (primary PCI if persistent STE); AVOID acute unopposed beta-blockers (alpha-1 vasospasm worsening) and avoid fibrinolysis.',
    commonExaminationTrap:
      'Giving intravenous propranolol or metoprolol first to treat tachycardia and hypertension in acute cocaine chest pain.',
    guidelineIds: [
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' },
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'cases', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0254',
    batchId: 'phase-7a-batch-06',
    title: 'Contraindications to early intravenous beta-blockade in acute STEMI (COMMIT trial)',
    category: 'Acute coronary syndromes',
    subcategory: 'Acute STEMI haemodynamic pharmacotherapy — early beta-blocker safety',
    learningObjective: 'Identify high-risk predictors of cardiogenic shock (Killip class >=II–III, SBP <120 mmHg, HR >110 bpm, age >70) where early intravenous beta-blockers are contraindicated in acute STEMI based on COMMIT.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '76-year-old woman 2 hours after successful primary PCI for an extensive anterior STEMI with bibasal crackles and borderline blood pressure.',
    medicalHistory: 'Hypertension; extensive proximal LAD infarction with bedside TTE LVEF 32%.',
    clinicalExamination: 'BP 98/64 mmHg, HR 116 bpm, RR 24/min, crackles halfway up both lung fields (Killip class III), cool fingers.',
    clinicalVignette:
      'Two hours after primary PCI for a large anterior STEMI (bedside LVEF 32%), a 76-year-old woman has sinus tachycardia at 116 bpm, BP 98/64 mmHg, and pulmonary crackles halfway up both lung fields (Killip class III acute heart failure). A junior clinician proposes administering 15 mg intravenous metoprolol immediately to slow her sinus tachycardia and limit infarct size. According to the COMMIT trial and 2023 ESC / 2025 ACC/AHA ACS Guidelines, what is the correct decision?',
    investigations: [
      { label: 'Clinical status', value: 'Age 76, BP 98/64 mmHg, HR 116 bpm, Killip class III acute pulmonary congestion', abnormal: true },
      { label: 'Bedside TTE', value: 'Extensive anterior akinesis, LVEF 32%', abnormal: true },
    ],
    options: [
      'Administer 15 mg intravenous metoprolol immediately because early IV beta-blockers reduce 30-day mortality in all Killip classes',
      'Administer oral propranolol 80 mg immediately to suppress compensatory tachycardia',
      'Give intravenous verapamil instead of metoprolol to slow sinus tachycardia safely',
      'WITHHOLD early intravenous and oral beta-blockers acutely (Class III contraindication in acute heart failure, hypotension/SBP <120 mmHg, or risk factors for cardiogenic shock per COMMIT), stabilise pulmonary congestion/haemodynamics first, and initiate low-dose oral beta-blocker only once euvolaemic and haemodynamically stable',
      'Never prescribe beta-blockers permanently even after full haemodynamic recovery because LVEF is <40%',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In the landmark COMMIT/CCS-2 randomised trial (45,852 acute MI patients), early intravenous followed by high-dose oral metoprolol reduced reinfarction and ventricular fibrillation, BUT caused a highly significant 30% RELATIVE EXCESS IN CARDIOGENIC SHOCK (5.0% vs 3.9%, p<0.00001) during days 0–1, completely offsetting mortality benefit! Shock risk was concentrated in patients with Killip class >=II–III heart failure, age >70, SBP <120 mmHg, or sinus tachycardia >110 bpm (where tachycardia is vital compensation maintaining cardiac output!). Both the 2023 ESC and 2025 ACC/AHA ACS Guidelines designate early IV beta-blockade as Class III (HARM / CONTRAINDICATED) in patients with signs of acute heart failure, low-output state, cardiogenic shock risk factors, PR >240 ms, or 2nd/3rd-degree AV block. Once congestion resolves and haemodynamics stabilise (usually >24–48 h), low-dose oral beta-blocker is Class I initiated before discharge for LVEF <=40%.',
    incorrectOptionExplanations: {
      '0': 'COMMIT proved early IV metoprolol markedly increases acute cardiogenic shock and early death in Killip class II–III patients.',
      '1': 'Immediate high-dose oral propranolol removes essential sympathetic compensation and precipitates overt cardiogenic shock.',
      '2': 'Verapamil is negatively inotropic and strictly contraindicated in acute HF with LVEF 32%.',
      '4': 'Long-term oral beta-blocker therapy AFTER haemodynamic stabilisation is Class I mortality-reducing therapy when LVEF <=40%.',
    },
    pathophysiology:
      'In acute extensive anterior infarction with impaired stroke volume (LVEF 32%), compensatory sinus tachycardia sustains cardiac output (CO = SV x HR); abrupt beta-1 blockade blunts contractility and heart rate simultaneously, plunging cardiac output into cardiogenic shock.',
    clinicalReasoning:
      'Remember the COMMIT shock-risk quartet (avoid acute IV beta-blockers if present!): (1) Killip class >=II–III HF, (2) Age >70, (3) SBP <120 mmHg, (4) HR >110 bpm. Stabilise first -> start low-dose oral beta-blocker once euvolaemic!',
    clinicalManagementImplications:
      'Withhold IV/oral beta-blockers acutely, treat pulmonary congestion carefully (IV loop diuretics, oxygen/NIV), monitor perfusion closely, and start gentle low-dose oral bisoprolol/carvedilol/metoprolol succinate once clinically stable.',
    examinationPearl:
      'COMMIT trial: Early IV beta-blockers in acute STEMI with Killip II–III HF, age >70, SBP <120, or HR >110 significantly INCREASE cardiogenic shock -> Class III contraindicated acutely; start low-dose oral beta-blocker only after stabilisation.',
    commonExaminationTrap:
      'Trying to blunt compensatory sinus tachycardia (116 bpm) with IV metoprolol in an acute STEMI patient with Killip III pulmonary congestion.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0255',
    batchId: 'phase-7a-batch-06',
    title: 'Symptomatic LAD myocardial bridging pharmacotherapy and nitrate avoidance',
    category: 'Chronic coronary syndromes',
    subcategory: 'Non-atherosclerotic coronary syndromes — myocardial bridging',
    learningObjective: 'Manage symptomatic deep LAD myocardial bridging with beta-blockers (or non-DHP CCBs) to prolong diastolic perfusion and avoid nitrates which paradoxically worsen systolic compression.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '45-year-old man with exertional angina whose coronary angiography and CCTA reveal an isolated deep mid-LAD myocardial bridge with marked systolic "milking" compression and no atherosclerosis.',
    medicalHistory: 'No traditional cardiovascular risk factors; angina paradoxically worsens every time he takes sublingual glyceryl trinitrate.',
    clinicalExamination: 'BP 126/78 mmHg, HR 82 bpm, normal cardiovascular examination, LVEF 62%.',
    clinicalVignette:
      'A 45-year-old man presents with typical exertional angina that paradoxically WORSENS whenever he uses sublingual nitroglycerin. Coronary CT angiography and invasive angiography show normal coronary arteries except for a long, deep (3.5 mm) intramyocardial tunnelled segment (myocardial bridge) in the mid-LAD exhibiting >75% systolic luminal compression ("milking" effect) with diastolic dynamic dFR/iFR drop to 0.81 during dobutamine stress. What is the first-line pharmacological treatment and why did nitrates worsen his symptoms?',
    investigations: [
      { label: 'Coronary angiography / CCTA', value: 'Deep 3.5 mm mid-LAD myocardial bridge with >75% systolic milking; no epicardial atherosclerosis', abnormal: true },
      { label: 'Stress physiology', value: 'Dobutamine diastolic pressure ratio (dPR/iFR) 0.81 (ischaemic)', abnormal: true },
    ],
    options: [
      'Routine drug-eluting stent implantation across the tunnelled mid-LAD segment as first-line therapy',
      'High-dose long-acting isosorbide mononitrate plus sublingual nitroglycerin',
      'Dihydropyridine calcium channel blocker (nifedipine) to induce reflex tachycardia',
      'High-dose aspirin plus ticagrelor without any rate-control medication',
      'First-line beta-blocker therapy (e.g., bisoprolol or metoprolol — or non-DHP CCB/ivabradine if beta-blocker intolerant) to reduce systolic compression and prolong diastolic coronary filling; strictly AVOID nitrates because vasodilatation increases arterial compliance and reflex sympathetic tone, paradoxically intensifying systolic bridge compression',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'A myocardial bridge occurs when a segment of an epicardial coronary artery (almost always the mid-LAD) dives intramuscularly beneath myocardial fibres, causing systolic compression ("milking") that extends into early diastole and impairs diastolic coronary perfusion during tachycardia. FIRST-LINE therapy is NEGATIVE INOTROPIC / NEGATIVE CHRONOTROPIC medication — specifically BETA-BLOCKERS (or non-DHP CCBs such as diltiazem/verapamil, or ivabradine if bradycardia/BP limits) — which directly reduce systolic milking force and lengthen diastole when 85% of LAD flow occurs. Conversely, NITRATES are CLASSICALLY AVOIDED because they increase coronary vessel wall compliance, lower intrinsic intraluminal distending pressure, and trigger reflex sympathetic tachycardia, PARADOXICALLY EXACERBATING systolic luminal compression and angina! Furthermore, coronary stenting inside a myocardial bridge is strongly discouraged due to extreme rates of stent fracture, restenosis, and coronary perforation (surgical unroofing/myotomy is reserved for truly drug-refractory deep bridges).',
    incorrectOptionExplanations: {
      '0': 'PCI stenting of a myocardial bridge carries high rates of mechanical stent fracture, in-stent restenosis (>20–30%), and perforation, and is avoided.',
      '1': 'Nitrates paradoxically WORSEN systolic compression and angina in myocardial bridging.',
      '2': 'Reflex tachycardia from short-acting nifedipine shortens diastole and exacerbates bridge-related ischaemia.',
      '3': 'Antiplatelets alone do not address dynamic systolic compression or diastolic flow impairment.',
    },
    pathophysiology:
      'Systolic external myocardial squeezing delays early-diastolic luminal re-expansion; vasodilating the tunnelled segment with nitrates reduces luminal stiffness and triggers reflex tachycardia, compounding dynamic narrowing.',
    clinicalReasoning:
      'Remember two classic angina conditions where NITRATES WORSEN symptoms: (1) Myocardial bridging (accentuates systolic milking + reflex tachycardia); (2) Obstructive HCM (reduces preload, worsens LVOT gradient/SAM). Both respond first-line to BETA-BLOCKERS!',
    clinicalManagementImplications:
      'Initiate a cardioselective beta-blocker (or diltiazem/verapamil if coexisting vasospasm), discontinue nitrates, and reserve surgical supra-arterial myotomy (unroofing) strictly for severe objective ischaemia refractory to optimal medical therapy.',
    examinationPearl:
      'Symptomatic LAD myocardial bridge -> First-line BETA-BLOCKER (prolongs diastole, reduces systolic squeezing); AVOID NITRATES (worsen systolic milking!) and AVOID PCI stenting (high stent fracture/restenosis).',
    commonExaminationTrap:
      'Prescribing nitrates for exertional angina or stenting a deep LAD myocardial bridge.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C-LD' },
    ],
    relatedModuleLinks: ['angiography', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0256',
    batchId: 'phase-7a-batch-06',
    title: 'Prophylactic coronary revascularisation before elective non-cardiac surgery (CARP)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Perioperative cardiovascular assessment for non-cardiac surgery',
    learningObjective: 'Avoid routine prophylactic coronary angiography and PCI before elective non-cardiac surgery in stable chronic coronary syndrome without independent prognostic revascularisation indications.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '69-year-old man with mild stable CCS class I exertional angina scheduled for urgent resection of a resectable stage II colon carcinoma in 3 weeks.',
    medicalHistory: 'Known stable two-vessel CAD (75% mid-RCA and 70% obtuse marginal on CCTA 6 months ago; NO left main disease), preserved LVEF 58%, on aspirin, atorvastatin, and bisoprolol.',
    clinicalExamination: 'BP 126/74 mmHg, HR 62 bpm, able to climb two flights of stairs (>4 METs) without chest pain or dyspnoea.',
    clinicalVignette:
      'A 69-year-old man with known stable two-vessel CAD (75% mid-RCA, 70% obtuse marginal; NO left main disease; LVEF 58%) is scheduled for curative laparoscopic resection of a stage II colon cancer in 3 weeks. He takes aspirin, atorvastatin, and bisoprolol, has good functional capacity (>4 METs — climbs two flights of stairs effortlessly), and has only rare CCS class I angina on vigorous exertion. The surgical team asks whether he should undergo "prophylactic" PCI of the RCA and OM before cancer surgery to prevent perioperative MI. What is the correct guideline recommendation?',
    investigations: [
      { label: 'Prior CCTA (6 months ago)', value: '75% mid-RCA and 70% OM stenosis; normal left main and proximal LAD; LVEF 58%', abnormal: true },
      { label: 'Functional capacity', value: '>4 METs (climbs 2 flights of stairs without angina or dyspnoea)', abnormal: false },
    ],
    options: [
      'Proceed with timely cancer surgery on continued chronic aspirin, statin, and beta-blocker WITHOUT prophylactic coronary PCI (Class III against routine prophylactic revascularisation solely to reduce perioperative events — CARP trial)',
      'Delay cancer surgery for 6 months to perform prophylactic multivessel DES PCI and complete 6 months of DAPT',
      'Perform bare-metal stenting of the RCA tomorrow so DAPT can be stopped in 7 days before colectomy',
      'Discontinue his chronic beta-blocker and statin 5 days before surgery to prevent perioperative bradycardia',
      'Start high-dose metoprolol 200 mg on the morning of surgery to drop his heart rate below 45 bpm',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the landmark CARP trial (NEJM 2004), prophylactic coronary revascularisation prior to major vascular surgery did NOT reduce perioperative myocardial infarction or long-term mortality compared with optimal medical therapy in stable non-left-main CAD. Both the 2022 ESC Non-Cardiac Surgery Guidelines and the 2024 AHA/ACC Perioperative Guidelines give a Class III (NO BENEFIT / HARM) recommendation AGAINST routine coronary angiography or prophylactic PCI solely to lower perioperative cardiac risk in stable chronic coronary syndrome — particularly when performing PCI would dangerously delay time-sensitive cancer surgery and introduce perioperative stent thrombosis/bleeding hazards from DAPT! Revascularisation before non-cardiac surgery is ONLY indicated if the patient already has an INDEPENDENT non-surgical Class I indication (e.g., acute coronary syndrome, unstable/refractory angina, or unprotected left main disease). Chronic beta-blockers and statins MUST be continued perioperatively (Class I).',
    incorrectOptionExplanations: {
      '1': 'Unnecessary prophylactic PCI delays curative cancer resection and introduces severe DAPT bleeding and stent thrombosis risks without improving perioperative survival.',
      '2': 'Prophylactic stenting (whether DES or BMS) is not indicated, and stopping DAPT at 7 days causes catastrophic perioperative stent thrombosis.',
      '3': 'Abruptly withdrawing chronic beta-blockers or statins before surgery causes rebound tachycardia, ischaemia, and higher perioperative mortality (Class III — NEVER stop chronic beta-blockers/statins!).',
      '4': 'Initiating high-dose beta-blocker on the day of surgery increases perioperative stroke and all-cause mortality (POISE trial — Class III!).',
    },
    pathophysiology:
      'Approximately half of perioperative myocardial infarctions arise from demand-supply mismatch (Type 2 MI) or rupture of non-flow-limiting vulnerable plaques rather than fixed focal stenoses, explaining why prophylactic focal stenting fails to protect while adding stent-thrombosis vulnerability.',
    clinicalReasoning:
      'Remember the three big perioperative cardiology rules (ESC 2022 / AHA-ACC 2024): (1) NO prophylactic PCI in stable CCS without independent ACS/left-main indication (CARP); (2) CONTINUE chronic beta-blockers and statins (Class I); (3) NEVER start high-dose de novo beta-blocker on the day of surgery (POISE harm — Class III).',
    clinicalManagementImplications:
      'Clear for timely colectomy, continue chronic bisoprolol, atorvastatin, and aspirin (assessing surgical bleeding risk; generally continue aspirin in established CAD when haemostasis permits), and monitor postoperative hs-cTnT per high-risk surveillance protocol.',
    examinationPearl:
      'Stable CCS before non-cardiac surgery: NO prophylactic PCI (CARP — Class III); CONTINUE chronic beta-blocker & statin (Class I); NEVER initiate day-of-surgery high-dose beta-blocker (POISE — Class III).',
    commonExaminationTrap:
      'Delaying curative cancer surgery for prophylactic PCI in a patient with good functional capacity (>4 METs) and no left main or unstable coronary disease.',
    guidelineIds: [
      { id: 'esc-2022-noncardiac-surgery', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2024-perioperative', recommendationClass: 'Class III', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['guidelines', 'angiography'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0257',
    batchId: 'phase-7a-batch-06',
    title: 'Low-dose colchicine contraindications and drug interactions in secondary prevention (COLCOT)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Anti-inflammatory coronary therapy — colchicine renal and CYP3A4 safety',
    learningObjective: 'Identify absolute safety contraindications to low-dose colchicine (0.5 mg daily) in secondary ASCVD prevention, specifically severe CKD (eGFR <30 mL/min/1.73 m2) and potent CYP3A4/P-gp inhibitors (clarithromycin, ciclosporin).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '71-year-old man with chronic coronary syndrome and recent NSTEMI being evaluated for low-dose colchicine 0.5 mg daily for anti-inflammatory secondary prevention.',
    medicalHistory: 'Established CAD, stage 4 chronic kidney disease (eGFR 22 mL/min/1.73 m2), renal transplant recipient on ciclosporin and atorvastatin.',
    clinicalExamination: 'BP 132/76 mmHg, HR 66 bpm, euvolaemic.',
    clinicalVignette:
      'A 71-year-old man with established atherosclerotic chronic coronary syndrome (NSTEMI 2 months ago) has stage 4 chronic kidney disease (eGFR 22 mL/min/1.73 m2) and takes ciclosporin for a remote renal transplant. His colleague suggests adding low-dose colchicine 0.5 mg daily based on COLCOT and the 2024 ESC CCS Guidelines (Class IIa). Why must low-dose colchicine be STRICTLY AVOIDED in this patient?',
    investigations: [
      { label: 'Renal function', value: 'eGFR 22 mL/min/1.73 m2 (Stage 4 CKD — below 30 mL/min/1.73 m2 threshold)', abnormal: true },
      { label: 'Concomitant drug', value: 'Ciclosporin (potent P-glycoprotein and CYP3A4 inhibitor)', abnormal: true },
    ],
    options: [
      'Colchicine causes severe hyperkalaemia whenever combined with aspirin',
      'Low-dose colchicine is STRICTLY CONTRAINDICATED in severe renal impairment (eGFR <30 mL/min/1.73 m2) AND with potent CYP3A4/P-glycoprotein inhibitors (such as ciclosporin, clarithromycin, ketoconazole, or ritonavir) due to severe drug accumulation causing fatal pancytopenia, neuromyopathy, and rhabdomyolysis',
      'Colchicine is ineffective after myocardial infarction and only works in acute pericarditis',
      'Colchicine antagonises the LDL-lowering effect of atorvastatin',
      'Colchicine requires an INR >2.0 before it can be prescribed safely',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In COLCOT (recent MI within 30 days) and LoDoCo2 (stable CCS), low-dose colchicine 0.5 mg once daily reduced recurrent cardiovascular events by 23–31%, earning a Class IIa (Level A) upgrade in the 2024 ESC CCS Guidelines for atherosclerotic CAD. HOWEVER, colchicine has a NARROW therapeutic index and is eliminated via renal excretion plus hepatic CYP3A4 and P-glycoprotein transport. Combining colchicine with severe renal impairment (eGFR <30 mL/min/1.73 m2) or strong CYP3A4/P-gp inhibitors (clarithromycin, erythromycin, ciclosporin, azole antifungals, ritonavir/nirmatrelvir) causes massive toxic drug accumulation leading to fatal bone-marrow aplasia/pancytopenia, severe rhabdomyolysis, and multiorgan failure! (All major trials — COLCOT, LoDoCo2 — strictly excluded patients with severe CKD / eGFR <30).',
    incorrectOptionExplanations: {
      '0': 'Colchicine does not cause hyperkalaemia with aspirin.',
      '2': 'COLCOT and LoDoCo2 proved major ischaemic CV event reductions in both post-MI and stable CCS patients with preserved renal function.',
      '3': 'Colchicine does not diminish statin LDL-C lowering (though both share CYP3A4/myopathy synergy when combined with strong inhibitors/CKD).',
      '4': 'Colchicine has no requirement for warfarin/INR monitoring.',
    },
    pathophysiology:
      'Colchicine binds tubulin and inhibits microtubule polymerisation (blocking NLRP3 inflammasome assembly in neutrophils); toxic over-accumulation arrests mitosis across bone marrow, gut epithelium, and skeletal myocytes.',
    clinicalReasoning:
      'Before prescribing colchicine 0.5 mg OD in CCS/ACS/pericarditis, always run a 2-item safety check: (1) eGFR >=30 mL/min/1.73 m2 (and no severe hepatic failure); (2) Zero strong CYP3A4/P-gp inhibitors (clarithromycin, ciclosporin, ritonavir, ketoconazole).',
    clinicalManagementImplications:
      'Withhold colchicine in this patient with eGFR 22 and ciclosporin; optimise alternative safe secondary prevention (e.g., ezetimibe/PCSK9i, BP control, safe statin selection avoiding ciclosporin interaction — fluvastatin/pravastatin/low-dose rosuvastatin).',
    examinationPearl:
      'Low-dose colchicine 0.5 mg OD (Class IIa in 2024 ESC CCS; COLCOT/LoDoCo2) is STRICTLY CONTRAINDICATED in severe CKD (eGFR <30) or with strong CYP3A4/P-gp inhibitors (clarithromycin, ciclosporin, ritonavir) -> risk of fatal pancytopenia/rhabdomyolysis.',
    commonExaminationTrap:
      'Prescribing colchicine blindly from the 2024 ESC CCS Class IIa guideline without checking eGFR <30 or ciclosporin/clarithromycin interactions.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-colcot', 'trial-lodoco2'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0258',
    batchId: 'phase-7a-batch-06',
    title: 'Interpreting the expected early eGFR dip after initiating SGLT2 inhibitors in HF',
    category: 'Heart failure',
    subcategory: 'SGLT2 inhibitor haemodynamic physiology — tubuloglomerular feedback',
    learningObjective: 'Recognise an initial 10–25% reversible eGFR dip 2–4 weeks after starting dapagliflozin or empagliflozin as a benign renoprotective haemodynamic effect and continue therapy uninterrupted.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '68-year-old man with HFrEF (LVEF 34%) returning for routine blood tests 3 weeks after initiating dapagliflozin 10 mg daily.',
    medicalHistory: 'Non-ischaemic HFrEF, baseline eGFR 54 mL/min/1.73 m2, taking bisoprolol, sacubitril/valsartan, spironolactone, and dapagliflozin.',
    clinicalExamination: 'Completely asymptomatic, euvolaemic, BP 118/74 mmHg, HR 64 bpm.',
    clinicalVignette:
      'Three weeks after starting dapagliflozin 10 mg daily for HFrEF (LVEF 34%), an asymptomatic euvolaemic 68-year-old man has routine blood tests showing a decline in eGFR from 54 mL/min/1.73 m2 to 46 mL/min/1.73 m2 (a 15% decrease; serum creatinine rose from 118 to 136 µmol/L). Serum potassium is 4.6 mmol/L, BP is 118/74 mmHg, and he has no hypotension or volume depletion. What is the most appropriate clinical action?',
    investigations: [
      { label: 'Renal panel (3 weeks)', value: 'eGFR 46 mL/min/1.73 m2 (15% dip from baseline 54); K+ 4.6 mmol/L', abnormal: true },
      { label: 'Clinical status', value: 'Asymptomatic, euvolaemic, BP 118/74 mmHg', abnormal: false },
    ],
    options: [
      'Permanently discontinue dapagliflozin immediately because any decline in eGFR indicates SGLT2 inhibitor nephrotoxicity',
      'Discontinue both dapagliflozin and sacubitril/valsartan and refer for urgent renal biopsy',
      'Continue dapagliflozin 10 mg daily uninterrupted and reassure the patient — an initial reversible 10–25% (<30%) eGFR dip reflects beneficial afferent arteriolar vasoconstriction (tubuloglomerular feedback) that lowers intraglomerular hyperfiltration and slows long-term kidney decline',
      'Halve dapagliflozin to 5 mg every other day until eGFR returns above 60 mL/min/1.73 m2',
      'Administer 2 litres of intravenous normal saline to flush the kidneys',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Initiating an SGLT2 inhibitor (dapagliflozin or empagliflozin) blocks proximal tubular sodium-glucose reabsorption, increasing distal sodium chloride delivery to the macula densa. This restores physiological TUBULOGLOMERULAR FEEDBACK, constricting the afferent glomerular arteriole and reducing maladaptive intraglomerular hypertension/hyperfiltration. Clinically, this produces a benign, expected, reversible initial "eGFR dip" of ~3–6 mL/min/1.73 m2 (or up to ~20–30%) during the first 2–4 weeks — followed by marked LONG-TERM SLOWER eGFR SLOPE decline and major reductions in renal failure and cardiovascular death (DAPA-HF, EMPEROR-Reduced, EMPEROR-Preserved, DAPA-CKD, EMPA-KIDNEY). An initial eGFR drop <30% in a stable, euvolaemic patient is NOT acute kidney injury and MUST NOT trigger drug discontinuation!',
    incorrectOptionExplanations: {
      '0': 'Stopping SGLT2 inhibitors for an expected <30% haemodynamic eGFR dip deprives the patient of proven cardiovascular mortality and long-term renoprotective benefits.',
      '1': 'Both ARNI and SGLT2i reduce intraglomerular pressure beneficially; an isolated 15% eGFR dip requires neither drug cessation nor renal biopsy.',
      '3': 'Dapagliflozin 10 mg daily is a fixed evidence-based dose for HFrEF/HFpEF/CKD and should not be underdosed for a 15% dip.',
      '4': 'Giving 2 L IV normal saline to an euvolaemic HFrEF patient risks precipitating acute pulmonary oedema.',
    },
    pathophysiology:
      'Increased macula densa NaCl sensing triggers local adenosine release, constricting the afferent glomerular arteriole -> lowers glomerular capillary pressure -> transient reversible dip in filtration fraction with long-term nephron preservation.',
    clinicalReasoning:
      'Apply the 30% rule for both RAAS inhibitors and SGLT2 inhibitors: an early asymptomatic eGFR fall <30% (and creatinine rise <30%) without hyperkalaemia or hypovolaemia = EXPECTED haemodynamic protection -> CONTINUE therapy (evaluate volume status/NSAIDs only if decline exceeds >=30%).',
    clinicalManagementImplications:
      'Continue dapagliflozin 10 mg daily without interruption, educate the patient on temporary "sick-day" pausing during severe vomiting/dehydration/fasting (to prevent euglycaemic DKA), and recheck renal panel at routine follow-up.',
    examinationPearl:
      'Early eGFR dip (<30%) after starting SGLT2i (or ACEi/ARB/ARNI) = expected renoprotective haemodynamic reduction in intraglomerular pressure -> DO NOT STOP the drug!',
    commonExaminationTrap:
      'Discontinuing dapagliflozin or empagliflozin when eGFR dips 10–20% in the first month.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-dapa-hf', 'trial-emperor-reduced'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0259',
    batchId: 'phase-7a-batch-06',
    title: 'Acetazolamide add-on to IV loop diuretics in acute decompensated HF congestion (ADVOR)',
    category: 'Heart failure',
    subcategory: 'Acute heart failure decongestion — sequential nephron blockade',
    learningObjective: 'Apply sequential proximal-tubule nephron blockade (IV acetazolamide per ADVOR or thiazide-like diuretic per CLOROTIC) on top of IV loop diuretics to accelerate decongestion in volume-overloaded acute heart failure.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '74-year-old man admitted with acute decompensated heart failure, marked pitting oedema to the thighs, pleural effusions, and elevated JVP despite doubling his home loop diuretic.',
    medicalHistory: 'Chronic HFmrEF (LVEF 44%), baseline oral furosemide 80 mg twice daily, eGFR 44 mL/min/1.73 m2, serum bicarbonate 29 mmol/L, K+ 4.1 mmol/L.',
    clinicalExamination: 'BP 128/76 mmHg, HR 84 bpm, JVP +10 cm above sternal angle, bilateral pleural effusions, severe thigh oedema.',
    clinicalVignette:
      'A 74-year-old man on chronic oral furosemide 80 mg twice daily is admitted with severe hypervolaemic acute decompensated heart failure (elevated JVP, bilateral pleural effusions, thigh oedema, NT-proBNP 6,800 pg/mL). Baseline serum bicarbonate is 29 mmol/L, K+ 4.1 mmol/L, and eGFR 44 mL/min/1.73 m2. He is started on high-dose intravenous loop diuretics (furosemide 160 mg IV twice daily). Based on the ADVOR trial and 2023 ESC Acute HF Decongestion guidance, which adjunctive pharmacological intervention most effectively accelerates complete clinical decongestion within 72 hours?',
    investigations: [
      { label: 'Volume status', value: 'Severe congestion (thigh oedema, pleural effusions, high JVP), NT-proBNP 6,800 pg/mL', abnormal: true },
      { label: 'Electrolytes', value: 'HCO3- 29 mmol/L (metabolic alkalosis), K+ 4.1 mmol/L, Na+ 138 mmol/L, eGFR 44', abnormal: false },
    ],
    options: [
      'Switch from IV furosemide to oral spironolactone 25 mg daily alone',
      'Add intravenous tolvaptan plus 3% hypertonic saline routinely to all acute HF patients',
      'Initiate immediate ultrafiltration (aquapheresis) on day 1 before optimising pharmacological diuresis',
      'Add short-course intravenous acetazolamide (500 mg IV once daily for 3 days, ADVOR trial) — or a thiazide-like diuretic (e.g., metolazone/hydrochlorothiazide, CLOROTIC) — alongside IV loop diuretic to achieve sequential nephron blockade and greater natriuresis',
      'Add intravenous dopamine low-dose ("renal dose") infusion to protect glomerular filtration rate',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Chronic loop diuretic exposure triggers compensatory sodium avid reabsorption in BOTH the proximal convoluted tubule (~60–70% of filtered Na+) and the distal convoluted tubule. In the landmark ADVOR randomised trial (NEJM 2022, 519 patients with acute decompensated HF and volume overload), adding intravenous ACETAZOLAMIDE 500 mg once daily (a carbonic anhydrase inhibitor blocking proximal tubular sodium-bicarbonate reabsorption) on top of standardised IV loop diuretics for 3 days increased successful complete decongestion within 3 days from 30.5% to 42.2% (RR 1.46, p<0.001) with higher cumulative urine output and natriuresis, shorter hospital stay, and particular benefit when baseline bicarbonate is elevated (>=27 mmol/L), without excess hypokalaemia or worsening kidney injury. Distal nephron blockade with thiazide/metolazone (CLOROTIC) is an alternative step (especially in diuretic resistance, though with greater hypokalaemia/hyponatraemia monitoring needed).',
    incorrectOptionExplanations: {
      '0': 'Standard-dose spironolactone (25 mg) is a weak diuretic that cannot substitute for IV loop diuretics in severe hypervolaemic acute HF.',
      '1': 'Tolvaptan is reserved strictly for refractory severe hyponatraemia (EVEREST showed no survival or standard decongestion advantage in normonatraemic HF).',
      '2': 'CARRESS-HF showed routine upfront ultrafiltration caused MORE worsening renal function and adverse events than stepped pharmacological diuretic therapy.',
      '4': 'ROSE-AHF proved "renal-dose" low-dose dopamine fails to improve urine volume, renal function, or outcomes in acute heart failure.',
    },
    pathophysiology:
      'Carbonic anhydrase inhibition blocks Na+/H+ exchange in the proximal tubule, delivering a larger sodium and bicarbonate load to the loop of Henle (where IV furosemide blocks NKCC2) and correcting loop-induced contraction metabolic alkalosis.',
    clinicalReasoning:
      'Remember the stepped acute HF decongestion algorithm: (1) IV loop diuretic (2x home oral daily dose) -> check 2-hour spot urine Na+ (<50–70 mmol/L) or 6-hour urine output (<100–150 mL/h); (2) Double IV loop dose; (3) Sequential nephron blockade: IV acetazolamide 500 mg OD x 3 days (ADVOR, great if high HCO3-!) OR thiazide/metolazone (CLOROTIC) + continue/start SGLT2i.',
    clinicalManagementImplications:
      'Administer IV acetazolamide 500 mg OD for 3 days alongside IV loop diuretic (noting ADVOR excluded patients already on SGLT2i, though real-world and guideline practice integrates both with electrolyte monitoring), track daily weights and spot urine sodium, and optimise quadruple GDMT before discharge.',
    examinationPearl:
      'ADVOR trial: Adding IV acetazolamide 500 mg OD x 3 days to IV loop diuretics accelerates complete acute HF decongestion (RR 1.46) via proximal tubular natriuresis, especially helpful with contraction alkalosis (high HCO3-).',
    commonExaminationTrap:
      'Choosing low-dose "renal-dose" dopamine (disproven in ROSE-AHF) or upfront ultrafiltration (inferior in CARRESS-HF).',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0260',
    batchId: 'phase-7a-batch-06',
    title: 'Heart transplant candidacy and irreversible pulmonary hypertension threshold (RHC)',
    category: 'Heart failure',
    subcategory: 'Advanced heart failure — heart transplantation vs durable LVAD evaluation',
    learningObjective: 'Identify fixed irreversible severe pulmonary hypertension (PVR >5 WU and/or TPG >15 mmHg unresponsive to vasodilators/inotropes) as a contraindication to direct orthotopic heart transplantation requiring durable LVAD bridge-to-candidacy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '54-year-old man with Stage D refractory HFrEF (LVEF 18%, peak VO2 10.2 mL/kg/min, recurrent hospitalisations, intolerant of ARNI/beta-blocker) undergoing right heart catheterisation for heart transplant workup.',
    medicalHistory: 'Non-ischaemic DCM for 8 years, CRT-D in situ, persistent NYHA IIIB–IV symptoms ("I NEED HELP" positive).',
    clinicalExamination: 'BP 90/62 mmHg, HR 96 bpm, mild JVP elevation, cool extremities.',
    clinicalVignette:
      'A 54-year-old man with Stage D HFrEF (LVEF 18%, peak VO2 10.2 mL/kg/min on cardiopulmonary exercise testing, two HF hospitalisations in 6 months) undergoes right heart catheterisation for orthotopic heart transplantation candidacy. Baseline haemodynamics show mPAP 54 mmHg, PAWP 26 mmHg (transpulmonary gradient [TPG] 28 mmHg), cardiac output 3.5 L/min, and calculated PVR 8.0 Wood units. Following maximal vasodilator and inotrope challenge (IV sodium nitroprusside + milrinone, maintaining SBP 88 mmHg), mPAP remains 46 mmHg, PAWP 20 mmHg (TPG 26 mmHg), CO 4.2 L/min, and PVR remains 6.2 Wood units. What is the most appropriate advanced heart failure strategy?',
    investigations: [
      { label: 'Baseline RHC', value: 'mPAP 54 mmHg, PAWP 26 mmHg, TPG 28 mmHg, CO 3.5 L/min, PVR 8.0 WU', abnormal: true },
      { label: 'Post-vasodilator RHC', value: 'mPAP 46 mmHg, PAWP 20 mmHg, TPG 26 mmHg, CO 4.2 L/min, PVR 6.2 WU (FIXED severe PH)', abnormal: true },
    ],
    options: [
      'List immediately for standard direct orthotopic heart transplantation because a donor right ventricle rapidly adapts to PVR 6.2 Wood units',
      'Refer immediately for palliative hospice care alone because fixed pulmonary hypertension can never be reversed mechanically',
      'Start oral ambrisentan plus sildenafil indefinitely and cancel all advanced mechanical therapies',
      'Perform transcatheter tricuspid edge-to-edge repair to normalise pulmonary vascular resistance',
      'Defer direct orthotopic heart transplantation (fixed severe PH with PVR >5 WU and TPG >15 mmHg despite vasodilator challenge carries prohibitive risk of acute fatal donor RV failure) and evaluate for durable continuous-flow left ventricular assist device (LVAD) implantation as "bridge to candidacy" to chronically unload the LA and remodel PVR below 3–5 WU',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'A freshly transplanted healthy donor right ventricle is thin-walled and completely unconditioned to high pulmonary vascular resistance; implanting a donor heart into a recipient with FIXED SEVERE PULMONARY HYPERTENSION (ISHLT relative/absolute contraindication thresholds: PVR >5 Wood units, or PVR index >6 WU·m2, or transpulmonary gradient [TPG = mPAP - PAWP] >15 mmHg, or PASP >50–60 mmHg that fails to fall below PVR <3–4 WU / TPG <12–15 mmHg on vasodilator challenge without systemic hypotension SBP <85 mmHg) precipitates catastrophic acute donor right ventricular failure and early graft death! However, in Stage D HFrEF, sustained chronic left atrial/pulmonary venous unloading with a durable LEFT VENTRICULAR ASSIST DEVICE (LVAD — HeartMate 3) progressively reverses reactive pulmonary arteriolar remodelling over 3–6 months, lowering PVR below 3 WU and converting the patient into an eligible heart transplant candidate ("Bridge to Candidacy" — Class IIa)!',
    incorrectOptionExplanations: {
      '0': 'Direct transplantation into fixed PVR 6.2 WU / TPG 26 mmHg causes lethal acute right ventricular failure of the unconditioned donor heart.',
      '1': 'Chronic LV unloading via durable LVAD reliably reverses post-capillary reactive PH in the majority of Stage D HFrEF patients within 3–6 months.',
      '2': 'Endothelin receptor antagonists (ambrisentan/bosentan) and routine PAH vasodilators are contraindicated/harmful in Group 2 HF-related PH (worsen fluid retention and pulmonary oedema).',
      '3': 'Tricuspid clip does not unload left atrial pressure or reverse pulmonary arteriolar resistance.',
    },
    pathophysiology:
      'Long-standing severe left atrial hypertension (PAWP 26 mmHg) induces both passive venous congestion and chronic muscularisation/remodelling of small pulmonary arteries (combined post- and pre-capillary PH); sustained LVAD unloading restores normal LA pressure and induces reverse pulmonary vascular remodelling.',
    clinicalReasoning:
      'Know the classic heart transplant RHC cut-offs: TPG = mPAP - PAWP (normal <=12, contraindication if fixed >15 mmHg); PVR = TPG / CO (contraindication if fixed >5 WU despite vasodilator challenge) -> LVAD Bridge-to-Candidacy!',
    clinicalManagementImplications:
      'Present at the multidisciplinary Advanced Heart Failure / Mechanical Circulatory Support committee for durable LVAD (HeartMate 3) implantation as bridge-to-candidacy, then repeat RHC at 3–6 months to confirm PVR <3 WU for transplant listing.',
    examinationPearl:
      'Heart transplant contraindication on RHC: Fixed PVR >5 WU or TPG >15 mmHg unresponsive to vasodilators (acute donor RV failure risk) -> implant durable LVAD as "Bridge to Candidacy" to reverse PVR!',
    commonExaminationTrap:
      'Listing directly for heart transplant despite fixed PVR 6.2 WU, or giving ERAs (ambrisentan) for Group 2 PH.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0261',
    batchId: 'phase-7a-batch-06',
    title: 'Apical hypertrophic cardiomyopathy (Yamaguchi syndrome) and apical aneurysm risk',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy — apical variant and contrast/CMR evaluation',
    learningObjective: 'Diagnose apical hypertrophic cardiomyopathy from giant symmetric precordial T-wave inversions and "ace-of-spades" cavity geometry, and use contrast echo/CMR to detect high-risk apical aneurysms.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '52-year-old East Asian man referred after an abnormal pre-employment ECG showing massive anterolateral T-wave inversions and high QRS voltages.',
    medicalHistory: 'Occasional palpitations, no chest pain, no hypertension; normal coronary CT angiogram.',
    clinicalExamination: 'BP 122/74 mmHg, HR 64 bpm, forceful apex beat, no systolic murmur.',
    clinicalVignette:
      'A 52-year-old man undergoes evaluation for an abnormal ECG showing marked left ventricular hypertrophy voltages and GIANT, deep, symmetric T-wave inversions (>12 mm deep) across leads V3–V6. Coronary CT angiography shows completely normal coronary arteries. Unenhanced transthoracic echocardiography has suboptimal apical endocardial definition and is initially reported as "normal wall thickness, LVEF 65%." What is the most likely diagnosis and the essential next diagnostic investigation to avoid missing both the diagnosis and a critical high-risk arrhythmic/thromboembolic complication?',
    investigations: [
      { label: '12-lead ECG', value: 'Marked LVH voltages with giant deep symmetric T-wave inversions (>12 mm) in V3–V6', abnormal: true },
      { label: 'Unenhanced TTE', value: 'Poor apical endocardial definition, reported grossly normal basal walls', abnormal: false },
    ],
    options: [
      'Apical hypertrophic cardiomyopathy (Yamaguchi syndrome); perform contrast-enhanced echocardiography and/or cardiac MRI (CMR) to visualise the classic "ace-of-spades" diastolic apical obliteration AND exclude an LV apical aneurysm (a major sudden cardiac death and mural thrombus risk factor)',
      'Wellens Type B syndrome; perform immediate emergency primary PCI despite the normal coronary CT angiogram',
      'Arrhythmogenic right ventricular cardiomyopathy; perform right ventricular endomyocardial biopsy',
      'Benign athlete’s heart variant; discharge with no further cardiac imaging',
      'Brugada syndrome Type 1; perform an ajmaline provocation test',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Apical hypertrophic cardiomyopathy (ApHCM / Yamaguchi syndrome) accounts for ~15–25% of HCM in East Asian populations (~3–10% in Western cohorts) and classically presents with striking ECG LVH + GIANT deep symmetric T-wave inversions (>=10 mm) in precordial leads V3–V6 (frequently misdiagnosed as acute coronary syndrome/Wellens!). Standard unenhanced TTE misses apical HCM in up to 30–40% of cases due to apical foreshortening and near-field dropout. Performing CONTRAST-ENHANCED TTE and/or CARDIAC MRI (Class I) clearly delineates apical wall thickness >=15 mm, the classic end-diastolic "ace-of-spades" cavity silhouette, and critically detects LV APICAL ANEURYSMS (often missed on non-contrast TTE!) — which carry a high risk of sustained monomorphic VT/SCD (Class IIa ICD indication in 2024 AHA/ACC HCM Guidelines) and apical mural thrombus requiring anticoagulation!',
    incorrectOptionExplanations: {
      '1': 'Normal coronary CT angiography excludes proximal LAD Wellens stenosis; giant LVH voltages + >10 mm V3–V6 TWI point directly to apical HCM.',
      '2': 'ARVC shows T-wave inversion in right precordial leads V1–V3 (not giant LVH + V3–V6 TWI).',
      '3': 'Giant >10 mm deep precordial T-wave inversions are NEVER a benign physiological athlete’s heart finding.',
      '4': 'Brugada syndrome exhibits coved ST elevation in V1–V2, not giant anterolateral LVH/T-wave inversions.',
    },
    pathophysiology:
      'Predominant sarcomeric hypertrophy confined to the LV apex produces massive local repolarisation gradients (giant negative T waves); mid-cavitary systolic obliteration creates high apical wall stress, microvascular ischaemia, apical scarring, and secondary thin-walled apical aneurysm formation.',
    clinicalReasoning:
      'Whenever you see giant (>10 mm) symmetric precordial T-wave inversions with normal coronaries and a "normal" unenhanced TTE -> think APICAL HCM -> immediately order Contrast Echo + Cardiac MRI (specifically hunting for an apical aneurysm and apical LGE!).',
    clinicalManagementImplications:
      'Perform cardiac MRI with LGE to confirm ApHCM and screen for apical aneurysm/scar, perform 48-hour Holter + family genetic cascade screening, and calculate HCM SCD risk (considering ICD and anticoagulation if an apical aneurysm is discovered).',
    examinationPearl:
      'Giant deep symmetric TWI (>10 mm) in V3–V6 + "normal" unenhanced TTE = Apical HCM (Yamaguchi syndrome) -> ALWAYS order Contrast Echo / CMR ("ace-of-spades") to catch a high-risk LV apical aneurysm!',
    commonExaminationTrap:
      'Accepting a "normal" unenhanced TTE report without contrast or CMR in a patient with giant anterolateral T-wave inversions.',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'ecg', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0262',
    batchId: 'phase-7a-batch-06',
    title: 'HCM metabolic phenocopies with ventricular pre-excitation (Danon and PRKAG2)',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy phenocopies — glycogen storage diseases',
    learningObjective: 'Recognise the "red-flag" triad of massive concentric LVH, short PR interval / ventricular pre-excitation (WPW), and progressive conduction/skeletal muscle disease as signalling glycogen storage HCM phenocopies (Danon/LAMP2 or PRKAG2) requiring urgent targeted genetic testing.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '19-year-old man presenting with exertional syncope, extreme concentric LV hypertrophy (31 mm), mild skeletal muscle weakness, elevated CK/transaminases, and ventricular pre-excitation on ECG.',
    medicalHistory: 'Mild learning difficulties and proximal thigh weakness since adolescence; maternal uncle died of heart failure at age 23.',
    clinicalExamination: 'BP 112/70 mmHg, HR 74 bpm, mild proximal skeletal myopathy, mild retinal pigmentary changes.',
    clinicalVignette:
      'A 19-year-old man presents with exertional syncope. His 12-lead ECG demonstrates extreme QRS voltages (Sokolow-Lyon 62 mm) AND a short PR interval (98 ms) with clear delta waves (ventricular pre-excitation / WPW pattern). Echocardiography shows massive concentric LV hypertrophy (wall thickness 31 mm) with rapidly declining LVEF (46%). Laboratory tests show persistently elevated serum CK (890 U/L) and AST/ALT (3x ULN). His maternal uncle died of refractory heart failure at age 23. Which diagnosis best explains this systemic "HCM phenocopy" and its critical prognostic implication?',
    investigations: [
      { label: '12-lead ECG', value: 'Extreme LVH voltages + short PR interval (98 ms) with delta waves (ventricular pre-excitation)', abnormal: true },
      { label: 'Echo & Labs', value: 'Massive concentric LVH (31 mm), LVEF 46%; elevated CK 890 U/L and transaminases', abnormal: true },
    ],
    options: [
      'Classic autosomal-dominant MYBPC3 sarcomeric hypertrophic cardiomyopathy with benign prognosis',
      'X-linked Danon disease (LAMP2 deficiency — or related glycogen storage phenocopy such as PRKAG2), characterised by massive LVH + WPW pre-excitation + skeletal myopathy/cognitive/retinal features, carrying a malignant rapidly progressive course in young males that frequently requires early heart transplantation evaluation (standard HCM risk calculators do NOT apply)',
      'Wild-type transthyretin (ATTRwt) cardiac amyloidosis',
      'Hypertensive heart disease secondary to adolescent essential hypertension',
      'Physiological athlete’s heart hypertrophy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Under the 2023 ESC Cardiomyopathies Guidelines, identifying NON-SARCOMERIC HCM PHENOCOPIES via clinical "red flags" is paramount because their prognosis, therapy, and SCD risk stratification differ radically from sarcomeric HCM! The combination of MASSIVE concentric LVH + SHORT PR INTERVAL / VENTRICULAR PRE-EXCITATION (WPW) is the classic ECG red flag for GLYCOGEN STORAGE CARDIOMYOPATHIES: (1) DANON DISEASE (X-linked dominant LAMP2 deficiency — triad of massive hypertrophic cardiomyopathy progressing rapidly to dilated HF, skeletal myopathy with elevated CK/AST/ALT, and mild intellectual disability/retinopathy; affected young MALES carry an extremely malignant prognosis with lethal arrhythmias and progressive HF often necessitating heart transplantation in their 20s); (2) PRKAG2 SYNDROME (autosomal dominant AMPK gamma-2 subunit — LVH + WPW + progressive sinus node/AV block requiring early pacing); and (3) POMPE DISEASE (GAA deficiency, infantile/late-onset). Crucially, the ESC HCM Risk-SCD calculator MUST NOT be used in Danon/Fabry/amyloid phenocopies!',
    incorrectOptionExplanations: {
      '0': 'Sarcomeric MYBPC3 HCM does not cause skeletal myopathy (elevated CK/AST/ALT), intellectual disability, X-linked inheritance, or WPW pre-excitation.',
      '2': 'Wild-type ATTR amyloidosis affects older adults (>65–70 years), displays LOW QRS voltages (not extreme 62 mm LVH voltages), and never causes adolescent WPW/skeletal CK elevation.',
      '3': 'Essential hypertension never causes 31 mm concentric LVH, WPW, elevated CK, and X-linked family death at age 23.',
      '4': 'Athlete’s heart wall thickness rarely exceeds 13–15 mm and never exhibits 31 mm LVH or pre-excitation/myopathy.',
    },
    pathophysiology:
      'LAMP2 deficiency disrupts lysosomal autophagy, causing massive intramyocyte glycogen and autophagic vacuole accumulation that disrupts the fibrous annulus fibrosus (producing fasciculoventricular/WPW pre-excitation) and causes rapid cardiomyocyte death and fibrosis.',
    clinicalReasoning:
      'Match the HCM phenocopy to its ECG/systemic red flag: (1) Massive LVH + WPW + high CK + X-linked young male = Danon (LAMP2); (2) LVH + WPW + progressive AV block (normal CK) = PRKAG2; (3) LVH + angiokeratomas/acroparesthesias + LOW native T1 on CMR = Fabry (GLA); (4) LVH + LOW ECG voltage + carpal tunnel + HIGH ECV = Amyloidosis!',
    clinicalManagementImplications:
      'Order comprehensive cardiomyopathy genetic panel including LAMP2, PRKAG2, and GLA immediately, avoid applying standard HCM Risk-SCD calculator, arrange early referral to an advanced heart failure/transplant centre, and perform cascade testing of maternal relatives (female carriers often develop dilated cardiomyopathy later in life).',
    examinationPearl:
      'Massive LVH + short PR/WPW + elevated CK/AST + young male = Danon disease (X-linked LAMP2) -> rapidly progressive malignant HF requiring early transplant evaluation; NEVER use the standard ESC HCM Risk-SCD calculator in phenocopies!',
    commonExaminationTrap:
      'Treating Danon disease as routine sarcomeric HCM and applying the standard ESC HCM Risk-SCD score.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0263',
    batchId: 'phase-7a-batch-06',
    title: '2023 ESC reclassification of LV hypertrabeculation and avoiding overdiagnosis',
    category: 'Cardiomyopathies',
    subcategory: 'Left ventricular hypertrabeculation (formerly LVNC) — 2023 ESC paradigm',
    learningObjective: 'Apply the 2023 ESC Cardiomyopathies Guidelines reclassification of left ventricular non-compaction as a phenotypic trait ("hypertrabeculation") rather than a standalone cardiomyopathy, managing patients based on actual LV dysfunction, fibrosis, or thromboembolic risk.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '27-year-old asymptomatic marathon runner undergoing a screening cardiac MRI after an incidental TTE mention of prominent apical LV trabeculations.',
    medicalHistory: 'Completely healthy endurance runner, no family history of cardiomyopathy or sudden cardiac death.',
    clinicalExamination: 'BP 116/70 mmHg, HR 48 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 27-year-old completely asymptomatic marathon runner with no family history of cardiomyopathy or sudden cardiac death undergoes cardiac MRI after prominent LV apical trabeculations were noted on an echocardiogram. CMR demonstrates a non-compacted-to-compacted myocardial ratio of 2.4 in the apex (meeting Petersen >2.3 criteria), BUT completely normal LV systolic function (LVEF 61%), normal indexed volumes for an endurance athlete, ZERO late gadolinium enhancement (no scar), normal 12-lead ECG, and zero ventricular arrhythmias on 7-day Holter. Under the 2023 ESC Cardiomyopathies Guidelines, what is the most appropriate classification and management?',
    investigations: [
      { label: 'Cardiac MRI', value: 'Apical NC/C ratio 2.4, LVEF 61%, normal athletic volumes, ZERO LGE fibrosis', abnormal: false },
      { label: 'ECG & 7-day Holter', value: 'Normal athletic sinus bradycardia, zero ectopy/arrhythmias', abnormal: false },
    ],
    options: [
      'Diagnose fatal left ventricular non-compaction cardiomyopathy, ban all exercise permanently, and implant a primary prevention ICD',
      'Initiate lifelong warfarin anticoagulation immediately because any NC/C ratio >2.3 mandates OAC even with normal LVEF and sinus rhythm',
      'Reclassify isolated hypertrabeculation with normal LVEF, normal ECG, absent LGE, and negative family history as a benign physiological/phenotypic trait (NOT a distinct cardiomyopathy per 2023 ESC Guidelines); reassure, allow unrestricted exercise, and avoid unnecessary anticoagulation or ICD',
      'Initiate quadruple HFrEF guideline-directed medical therapy immediately to compact the trabeculations',
      'Perform surgical endocardial resection of the apical trabeculations',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A landmark paradigm shift in the 2023 ESC Guidelines for the Management of Cardiomyopathies was retiring "left ventricular non-compaction (LVNC)" as a standalone primary cardiomyopathy diagnosis and reclassifying it as a PHENOTYPIC TRAIT ("hypertrabeculation") that can occur EITHER as a completely benign, reversible physiological adaptation to increased preload (seen in up to 8% of healthy athletes, 25% of normal pregnancies, and sickle cell anaemia!) OR alongside an underlying true cardiomyopathy (DCM, NDLVC, HCM, or neuromuscular disease). In an asymptomatic individual with ISOLATED hypertrabeculation, normal LVEF (>50%), normal ECG, ZERO CMR LGE, and negative family history, prognosis is benign (comparable to the general population) — requiring NO anticoagulation, NO ICD, and NO sport restriction! Conversely, therapeutic anticoagulation is considered ONLY when atrial fibrillation, prior thromboembolism, intracardiac thrombus, or severe LV systolic dysfunction (LVEF <35–40%) is present.',
    incorrectOptionExplanations: {
      '0': 'Implanting an ICD or banning exercise in an asymptomatic healthy athlete with normal LVEF, zero LGE, and isolated hypertrabeculation causes severe iatrogenic harm.',
      '1': 'Prophylactic anticoagulation is NOT indicated in isolated hypertrabeculation with normal LVEF, sinus rhythm, and no intracardiac thrombus.',
      '3': 'HFrEF GDMT is not indicated with normal LVEF 61% and does not alter normal trabecular anatomy.',
      '4': 'Surgical resection of benign apical trabeculations is never performed.',
    },
    pathophysiology:
      'Chronic physiological volume loading (endurance training, pregnancy) increases LV chamber size and unmasks prominent apical trabeculations without myocardial fibrosis, systolic impairment, or arrhythmogenic substrate.',
    clinicalReasoning:
      '2023 ESC Cardiomyopathies rule for hypertrabeculation: Treat the underlying CARDIOMYOPATHY PHENOTYPE (LVEF, LGE fibrosis, arrhythmia, genetics, family history), NOT an isolated NC/C >2.3 ratio in a healthy athlete or pregnant woman!',
    clinicalManagementImplications:
      'Reassure the athlete, permit continued competitive sport participation, avoid prophylactic OAC/ICD, and reserve routine follow-up only if new symptoms, abnormal ECG, or family history emerge.',
    examinationPearl:
      '2023 ESC Cardiomyopathies Guidelines: "LVNC" is no longer a standalone cardiomyopathy — it is a phenotypic trait ("hypertrabeculation"). Isolated hypertrabeculation + normal LVEF + zero LGE + normal ECG in athletes/pregnancy is BENIGN -> NO OAC, NO ICD, NO sport ban.',
    commonExaminationTrap:
      'Starting lifelong warfarin or banning sports purely because CMR shows a Petersen NC/C ratio of 2.4 in an asymptomatic athlete with LVEF 61%.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2020-sports-cardiology', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),
];
