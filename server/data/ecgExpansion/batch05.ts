import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 05 (15 questions: ECG-EXP-061 to ECG-EXP-075)
 * Cases covered: ECG_006 (12 questions -> 12/12) & ECG_007 (3 questions)
 * Difficulty balance: 2 Foundation, 8 Advanced, 5 Specialist
 * Option balance: [3, 3, 3, 3, 3] across indices 0–4
 */
export const ECG_EXPANSION_BATCH_05: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-061',
    caseKey: 'ECG_006',
    ecgDomain: 'diagnosis',
    title: 'Regular Narrow-Complex SVT with Diffuse ST Depression — Significance of Secondary ST Changes & Troponin',
    scenarioBody:
      'A healthy 32-year-old woman with no cardiovascular risk factors presents with sudden-onset regular palpitations at 188 bpm. Her 12-lead ECG (linked SVT recording) shows regular narrow-complex tachycardia with 2.0 mm horizontal ST-segment depression in V3–V6 and II/aVF. After a modified Valsalva manoeuvre restores sinus rhythm at 68 bpm, her ST segments normalise completely and she feels entirely well, though a junior doctor sent a high-sensitivity troponin T which returns mildly elevated at 34 ng/L (URL 14 ng/L). What is the single most appropriate clinical interpretation?',
    patientDemographics: '32-year-old healthy female with paroxysmal SVT and mild hs-cTnT rise',
    medicalHistory: 'Recurrent paroxysmal palpitations since age 22; non-smoker, normal lipids, no family history of premature CAD.',
    clinicalExamination: 'In sinus rhythm: HR 68 bpm, BP 116/72 mmHg, completely asymptomatic.',
    investigations: [
      { parameter: 'Post-conversion 12-lead ECG', siValue: 'Normal sinus rhythm, complete resolution of ST depression', flag: 'Normal' },
      { parameter: 'hs-cTnT', siValue: '34 ng/L', referenceRange: '<14 ng/L', flag: 'High' },
    ],
    options: [
      'Rate-related ST depression during SVT and mild troponin elevation are common physiological consequences of extreme tachycardia in young low-risk patients and do NOT indicate obstructive CAD; refer for EP study/ablation rather than invasive coronary angiography',
      'Mandatory emergency invasive coronary angiography within 24 hours for NSTEMI',
      'Initiate lifelong dual antiplatelet therapy (aspirin + ticagrelor) and high-intensity statin',
      'Diagnostic of spontaneous coronary artery dissection (SCAD) requiring immediate fibrinolysis',
      'Confirmed proximal LAD stenosis requiring bypass grafting',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Up to 30–50% of young patients with structurally normal hearts and unobstructed coronary arteries exhibit rate-related ST-segment depression during rapid SVT (and up to 30% have mild troponin elevation due to tachycardia-induced myocardial stretch/demand). In a young low-risk patient whose symptoms and ST changes resolve completely upon termination of SVT, routine troponin testing and invasive coronary angiography are unnecessary and lead to false-positive cascades; the priority is definitive EP referral for SVT catheter ablation.',
    incorrectOptionExplanations: {
      '0': 'Correct: transient ST depression during rapid SVT (188 bpm) and mild troponin release in a healthy 32-year-old have very low positive predictive value for CAD; treat the SVT definitively.',
      '1': 'Invasive angiography is NOT indicated in a low-risk 32-year-old whose ST changes occurred strictly during 188 bpm SVT and normalised immediately in sinus rhythm.',
      '2': 'Dual antiplatelet therapy exposes a healthy young woman to bleeding risk without Type 1 ACS.',
      '3': 'Fibrinolysis is strictly contraindicated in both SVT and SCAD (causes intramural haematoma expansion in SCAD!).',
      '4': 'Diffuse rate-related ST depression during SVT does not localise to LAD stenosis.',
    },
    pathophysiology:
      'At 188 bpm (RR 319 ms), retrograde P waves superimposed on the ST segment plus shortened diastolic coronary filling and atrial stretch cause transient benign ST depression and minor troponin leak without coronary plaque rupture.',
    clinicalManagementImplications:
      'Avoid reflexive troponin ordering in classic uncomplicated SVT in young low-risk adults; focus on documenting the post-conversion sinus ECG (checking for WPW delta waves) and referring for curative catheter ablation.',
    examinationPearl:
      'ST depression during rapid SVT (180–220 bpm) in a young low-risk adult has VERY LOW predictive value for CAD (~5%) — often driven by retrograde P waves + rapid rate! Always check the POST-CONVERSION sinus ECG for delta waves!',
    commonExaminationTrap:
      'Admitting a healthy 32-year-old post-SVT conversion for NSTEMI anticoagulation and coronary angiography solely because of intra-SVT ST depression and a mild hs-cTnT of 34 ng/L.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'ST depression during SVT and post-conversion evaluation' },
      { id: 'acc-aha-hrs-2015-svt', section: 'Evaluation after acute SVT termination' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Transient rate-related ST depression during rapid SVT resolving completely in sinus rhythm.',
      nextManagementStep: 'Inspect post-conversion ECG for WPW pre-excitation and refer for definitive SVT catheter ablation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-062',
    caseKey: 'ECG_006',
    ecgDomain: 'management',
    title: 'Modified Valsalva Manoeuvre (REVERT Trial) — First-Line Vagal Termination of Regular SVT',
    scenarioBody:
      'A 39-year-old man presents haemodynamically stable with regular narrow-complex SVT at 192 bpm (linked ECG). According to the 2019 ESC SVT Guidelines and the landmark REVERT randomised trial, which acute vagal manoeuvre achieves the highest conversion rate to sinus rhythm (~43% vs ~17% for standard Valsalva) as first-line intervention?',
    patientDemographics: '39-year-old male with haemodynamically stable regular narrow-complex SVT',
    medicalHistory: 'Paroxysmal palpitations, structurally normal heart, no carotid bruits.',
    clinicalExamination: 'BP 124/78 mmHg, HR 192 bpm regular, alert and comfortable.',
    investigations: [
      { parameter: 'ECG rhythm', siValue: 'Regular narrow-complex SVT at 192 bpm', flag: 'High' },
    ],
    options: [
      'Standard seated Valsalva strain for 5 seconds only',
      'Modified Valsalva manoeuvre: 15-second semi-recumbent strain against 40 mmHg pressure (blowing into a 10 mL syringe) followed immediately by laying the patient flat supine with passive leg elevation to 45° for 15 seconds',
      'Bilateral simultaneous carotid sinus massage for 30 seconds',
      'Direct eyeball pressure (oculocardiac reflex)',
      'Immediate unsynchronised 200 J defibrillation before vagal manoeuvres',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The REVERT randomised controlled trial proved that the MODIFIED Valsalva manoeuvre (40 mmHg strain for 15 s in semi-recumbent position, immediately followed by supine repositioning + 45° passive leg raise for 15 s) more than doubled SVT cardioversion rates (43% vs 17% standard Valsalva, NNT = 4) by amplifying venous return and baroreceptor-mediated vagal surge during Phase IV. It is Class I first-line therapy in the 2019 ESC SVT Guidelines.',
    incorrectOptionExplanations: {
      '0': 'Standard seated Valsalva achieves only ~15–17% conversion and 5 seconds is too brief.',
      '1': 'Correct: REVERT modified Valsalva (15 s strain at 40 mmHg -> immediate supine + 45° passive leg raise) is Class I first-line with ~43% success.',
      '2': 'Bilateral carotid sinus massage is strictly contraindicated due to risk of cerebral ischaemia/stroke and asystole.',
      '3': 'Eyeball pressure is obsolete and dangerous (retinal detachment/globe injury).',
      '4': 'Unsynchronised defibrillation is NEVER used for stable SVT (causes R-on-T VF!).',
    },
    pathophysiology:
      'Passive leg elevation immediately after releasing intrathoracic strain augments right atrial preload and aortic pulse pressure, triggering a potent carotid/aortic baroreceptor vagal reflex that blocks AV nodal re-entry.',
    clinicalManagementImplications:
      'Perform modified Valsalva first (Class I); if unsuccessful, administer rapid IV adenosine (6 mg -> 12 mg -> 18 mg via large proximal vein with saline flush) while recording a continuous 12-lead ECG.',
    examinationPearl:
      'REVERT Modified Valsalva: 15 s blow at 40 mmHg (move plunger of 10 mL syringe) -> immediately lay flat + legs up 45° for 15 s -> 43% conversion (NNT = 4)!',
    commonExaminationTrap:
      'Skipping the modified Valsalva postural repositioning or administering IV adenosine slowly through a tiny distal hand cannula.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Modified Valsalva manoeuvre as Class I first-line acute SVT therapy' },
      { id: 'acc-aha-hrs-2015-svt', section: 'Acute vagal manoeuvres and adenosine' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Modified Valsalva manoeuvre (Class I), then rapid IV adenosine with continuous 12-lead recording if needed.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-063',
    caseKey: 'ECG_006',
    ecgDomain: 'measurement',
    title: 'Short-RP vs Long-RP Regular Narrow-Complex Tachycardia — Measuring the RP Interval Cutoff',
    scenarioBody:
      'A 44-year-old woman presents with a regular narrow-complex SVT at 176 bpm (RR interval 340 ms, linked SVT recording concept). Careful inspection of lead V1 and lead II reveals a discrete inverted retrograde P wave located 110 ms after QRS onset (RP interval = 110 ms; PR interval = 230 ms). How is this tachycardia classified by RP/PR ratio, and which mechanism is MOST strongly favoured by an RP interval of 110 ms (RP >70–90 ms yet RP < PR)?',
    patientDemographics: '44-year-old female with regular short-RP SVT (RP 110 ms)',
    medicalHistory: 'Recurrent sudden-onset palpitations terminated by vagal manoeuvres.',
    clinicalExamination: 'BP 118/74 mmHg, HR 176 bpm regular.',
    investigations: [
      { parameter: 'RR / RP / PR intervals', siValue: 'RR 340 ms; RP 110 ms; PR 230 ms (RP < PR, RP >90 ms)', flag: 'High' },
    ],
    options: [
      'Long-RP tachycardia (RP > PR) favouring permanent junctional reciprocating tachycardia (PJRT)',
      'Short-RP tachycardia (RP < PR) with measurable RP >=90–110 ms, strongly favouring orthodromic atrioventricular re-entrant tachycardia (AVRT) over a concealed accessory pathway (whereas typical slow-fast AVNRT typically has RP <70–90 ms with P buried in/at end of QRS)',
      'Sinus tachycardia with physiological PR shortening',
      'Typical 2:1 counterclockwise atrial flutter',
      'Accelerated idioventricular rhythm',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Regular SVTs are systematically divided into Short-RP (RP < PR, i.e. RP < 50% of RR) and Long-RP (RP > PR). Within Short-RP tachycardias: (1) Very short RP (<70–90 ms — P buried in QRS or appearing as pseudo-r′ in V1 / pseudo-s in II/III/aVF) strongly favours TYPICAL (slow-fast) AVNRT because atria and ventricles activate almost simultaneously; (2) Short RP >=90 ms (e.g. 110 ms, with discrete retrograde P visible in the early ST segment) strongly favours ORTHODROMIC AVRT because the impulse must first travel down the ventricles to reach the accessory pathway before activating the atria.',
    incorrectOptionExplanations: {
      '0': 'Long-RP requires RP > PR (e.g. atypical fast-slow AVNRT, PJRT, or focal atrial tachycardia); here RP (110 ms) < PR (230 ms).',
      '1': 'Correct: Short-RP with RP >=90–110 ms strongly favours orthodromic AVRT over typical slow-fast AVNRT (which usually has RP <70–90 ms).',
      '2': 'Sinus tachycardia is a long-RP rhythm with upright sinus P waves in II/III/aVF.',
      '3': '2:1 flutter has two flutter waves per QRS at ~300/min without a single 1:1 retrograde P wave.',
      '4': 'AIVR is a wide-complex ventricular rhythm at 50–110 bpm.',
    },
    pathophysiology:
      'In orthodromic AVRT, obligatory sequential ventricular activation before retrograde accessory pathway conduction introduces a >=70–90 ms ventriculoatrial (VA) delay, separating the retrograde P wave cleanly into the ST segment.',
    clinicalManagementImplications:
      'Guides EP lab pre-procedure counselling (assessing potential transseptal access if left-sided accessory pathway is suspected) and ensures inspection of post-conversion sinus ECG for subtle manifest pre-excitation.',
    examinationPearl:
      'Short-RP SVT rule: RP <70–90 ms (buried P, pseudo-r′ in V1, pseudo-s in inferior leads) = Typical AVNRT; RP >=90–100 ms (discrete P in ST segment, still RP < PR) = Orthodromic AVRT!',
    commonExaminationTrap:
      'Calling any regular SVT with an inverted P wave "long-RP" without verifying whether RP is actually shorter than PR (here 110 ms < 230 ms = still Short-RP!).',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Short-RP vs Long-RP differential diagnosis of narrow-complex SVT' }],
    structuredOverrides: {
      pWaveMorphology: 'Discrete retrograde P wave at RP 110 ms (RP < PR, RP >=90 ms) strongly favours orthodromic AVRT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-064',
    caseKey: 'ECG_006',
    ecgDomain: 'diagnosis',
    title: 'Long-RP Regular Narrow-Complex Tachycardia Differential — PJRT, Atypical AVNRT & Focal AT',
    scenarioBody:
      'A 27-year-old woman presents with incessant regular narrow-complex tachycardia at 138 bpm (RR 435 ms; compare linked SVT recording) associated with progressive mild LV systolic dysfunction (LVEF 42%). Her 12-lead ECG reveals deeply inverted P waves in leads II, III, and aVF with a LONG RP interval (RP = 285 ms, PR = 150 ms; RP > PR). Which three diagnoses comprise the classic differential diagnosis of a Long-RP tachycardia, and which specific entity is notorious for incessant tachycardia-induced cardiomyopathy in young adults?',
    patientDemographics: '27-year-old female with incessant Long-RP tachycardia and LVEF 42%',
    medicalHistory: 'Months of persistent exertional fatigue and intermittent palpitations; normal coronary arteries.',
    clinicalExamination: 'BP 110/70 mmHg, HR 138 bpm regular, mild JVP elevation.',
    investigations: [
      { parameter: 'RP / PR intervals', siValue: 'RP 285 ms / PR 150 ms (Long-RP, negative P in II/III/aVF)', flag: 'High' },
      { parameter: 'LVEF', siValue: '42%', referenceRange: '>=55%', flag: 'Low' },
    ],
    options: [
      'Focal atrial tachycardia, atypical (fast-slow) AVNRT, and permanent junctional reciprocating tachycardia (PJRT — slow decremental posteroseptal accessory pathway, notorious for incessant tachycardia-induced cardiomyopathy)',
      'Typical slow-fast AVNRT, typical counterclockwise atrial flutter, and junctional bradycardia',
      'Atrial fibrillation, multifocal atrial tachycardia, and pre-excited AF',
      'Antidromic AVRT, fascicular VT, and hyperkalaemia',
      'Sinus bradycardia, Mobitz II block, and complete heart block',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The classic triad of Long-RP narrow-complex tachycardias (RP > PR) is: (1) Focal Atrial Tachycardia (AT), (2) Atypical (fast-slow) AVNRT, and (3) Permanent Junctional Reciprocating Tachycardia (PJRT, mediated by a concealed, slowly conducting, decremental posteroseptal accessory pathway). PJRT classically exhibits deeply negative P waves in II, III, aVF with RP > PR and is famously incessant, causing reversible tachycardia-induced cardiomyopathy in children and young adults!',
    incorrectOptionExplanations: {
      '0': 'Correct: Long-RP triad = Focal AT, Atypical AVNRT, and PJRT (the classic cause of incessant tachycardia-induced cardiomyopathy with deeply negative inferior P waves).',
      '1': 'Typical slow-fast AVNRT is a SHORT-RP tachycardia, and flutter shows ~300/min sawtooth waves.',
      '2': 'AF and MAT are irregular rhythms.',
      '3': 'Antidromic AVRT and fascicular VT are wide-complex tachycardias.',
      '4': 'Bradyarrhythmias do not cause 138 bpm tachycardia.',
    },
    pathophysiology:
      'In PJRT, retrograde conduction over a slow, decremental, concealed posteroseptal accessory pathway delays atrial activation (creating a long RP interval with inferior-to-superior atrial activation -> negative inferior P waves) and sustains nearly continuous tachycardia that remodels the LV.',
    clinicalManagementImplications:
      'Refer promptly for catheter ablation of the posteroseptal accessory pathway (Class I in tachycardia-induced cardiomyopathy); successful ablation almost uniformly normalises LVEF completely.',
    examinationPearl:
      'Long-RP (RP > PR) Triad = "A-A-P": (1) Atrial tachycardia, (2) Atypical (fast-slow) AVNRT, (3) PJRT (incessant, deeply inverted inferior P waves, reversible cardiomyopathy — cure with ablation!).',
    commonExaminationTrap:
      'Treating incessant PJRT purely as "idiopathic dilated cardiomyopathy with compensatory sinus tachycardia" instead of noticing the deeply negative inferior P waves and curing LVEF with catheter ablation.',
    difficulty: 'Specialist',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Long-RP tachycardia differential and PJRT-induced cardiomyopathy' }],
    structuredOverrides: {
      pWaveMorphology: 'Deeply inverted P waves in II, III, aVF with RP (285 ms) > PR (150 ms) = classic Long-RP PJRT.',
      nextManagementStep: 'Refer for Class I catheter ablation to cure incessant PJRT and reverse tachycardia-induced cardiomyopathy.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-065',
    caseKey: 'ECG_006',
    ecgDomain: 'management',
    title: 'Adenosine Safety & Contraindications in Acute Regular Narrow-Complex SVT — Asthma & Heart Transplant',
    scenarioBody:
      'A 54-year-old man who underwent orthotopic heart transplantation 4 years ago presents with haemodynamically stable regular narrow-complex SVT at 172 bpm (linked ECG) refractory to modified Valsalva manoeuvre. You are considering IV adenosine. What is the critical pharmacological hazard of standard-dose IV adenosine (6–12 mg) in a heart transplant recipient?',
    patientDemographics: '54-year-old male orthotopic heart transplant recipient with stable SVT',
    medicalHistory: 'Orthotopic heart transplant 4 years ago, stable graft function, no asthma.',
    clinicalExamination: 'BP 122/76 mmHg, HR 172 bpm regular, comfortable.',
    investigations: [
      { parameter: 'ECG rhythm', siValue: 'Regular narrow-complex SVT at 172 bpm', flag: 'High' },
    ],
    options: [
      'Heart transplant recipients are completely resistant to adenosine and require 36 mg initial boluses',
      'Denervation supersensitivity of the transplanted cardiac graft markedly exaggerates the A1-receptor response, risking prolonged severe asystole/complete AV block; if used at all, reduce initial dose dramatically (e.g. 1–3 mg) with pacing pads ready, or prefer alternative therapy (e.g. IV diltiazem/verapamil or synchronised cardioversion)',
      'Adenosine causes acute hyperacute cellular graft rejection within 10 minutes',
      'Adenosine accelerates heart rate to 300 bpm in transplanted hearts via sympathetic denervation',
      'Standard 6 mg -> 12 mg -> 18 mg adenosine dosing has identical safety in transplanted and native hearts',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In orthotopic heart transplant recipients, surgical autonomic denervation causes profound upregulation / supersensitivity of cardiac adenosine A1 receptors (3–5x increased sensitivity), which can trigger prolonged symptomatic asystole (>10–20 seconds) after standard 6–12 mg boluses! Similarly, patients on dipyridamole (blocks adenosine reuptake) or carbamazepine experience severe potentiation. Guidelines recommend avoiding standard doses (or starting with tiny 1–3 mg doses with transcutaneous pacing ready) or choosing an alternative agent.',
    incorrectOptionExplanations: {
      '0': 'Transplanted hearts are HYPERSENSITIVE (not resistant) to adenosine; methylxanthines (theophylline/caffeine) cause resistance, whereas dipyridamole and heart transplant cause profound supersensitivity.',
      '1': 'Correct: denervation supersensitivity risks prolonged asystole; dramatically reduce dose (1–3 mg) with backup pacing or use an alternative.',
      '2': 'Adenosine has a ~10-second half-life and does not induce immune rejection.',
      '3': 'Adenosine slows SA/AV nodal conduction; it does not accelerate rate to 300 bpm in narrow SVT.',
      '4': 'Standard 6–12 mg dosing is hazardous in denervated heart transplants.',
    },
    pathophysiology:
      'Cardiac autonomic denervation upregulates myocardial A1 adenosine receptor density and G-protein coupling, dramatically amplifying hyperpolarising IK,Ado currents in the SA and AV nodes.',
    clinicalManagementImplications:
      'Always check the 4 key adenosine modifiers before pushing 6 mg: (1) Severe asthma/bronchospasm -> avoid (bronchospasm); (2) Heart transplant / dipyridamole / central line -> reduce dose sharply (1–3 mg); (3) Theophylline/caffeine -> competitive antagonism (higher dose needed); (4) Pre-excited AF -> strictly contraindicated!',
    examinationPearl:
      'Adenosine dose rules: Reduce to 1–3 mg in Heart Transplant, Dipyridamole, or Central Venous Line! Avoid in severe bronchospastic Asthma and Pre-excited AF! Antagonised by Theophylline/Caffeine.',
    commonExaminationTrap:
      'Pushing a standard 6 mg or 12 mg IV adenosine bolus through a central line or in a heart transplant patient without anticipating prolonged asystole.',
    difficulty: 'Specialist',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ACC/AHA',
    guidelineIds: [
      { id: 'acc-aha-hrs-2015-svt', section: 'Adenosine dosing modifications in heart transplant and drug interactions' },
      { id: 'esc-2019-svt', section: 'Acute pharmacological termination of SVT' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Avoid standard 6–12 mg adenosine in heart transplant (denervation supersensitivity); use tiny dose (1–3 mg) with pads ready or alternative.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-066',
    caseKey: 'ECG_006',
    ecgDomain: 'diagnosis',
    title: 'ST-Segment Elevation in Lead aVR During Narrow-Complex SVT — Clue to Orthodromic AVRT',
    scenarioBody:
      'A 36-year-old man presents with a regular narrow-complex SVT at 198 bpm (linked SVT recording concept). In addition to diffuse lateral ST depression in V4–V6, lead aVR shows distinct 1.5 mm ST-segment elevation. After adenosine terminates the tachycardia to sinus rhythm, all ST changes disappear completely and there are no delta waves. In electrophysiological correlation studies of regular narrow-complex SVT, what does ST elevation in lead aVR (together with QRS alternans) help differentiate?',
    patientDemographics: '36-year-old male with regular SVT at 198 bpm and aVR ST elevation',
    medicalHistory: 'Recurrent sudden-onset rapid palpitations since adolescence; healthy, no CAD risk factors.',
    clinicalExamination: 'BP 116/72 mmHg, HR 198 bpm regular.',
    investigations: [
      { parameter: 'Intra-SVT lead aVR', siValue: '1.5 mm ST-segment elevation resolving immediately in sinus rhythm', flag: 'High' },
    ],
    options: [
      'It strongly favours orthodromic AVRT (often over a left-sided concealed accessory pathway) over typical AVNRT, and in a healthy 36-year-old does NOT prove left main coronary artery occlusion',
      'It is 100% specific for acute left main stem coronary artery occlusion even in a 36-year-old whose ECG normalises immediately upon SVT termination',
      'It is diagnostic of typical cavotricuspid isthmus atrial flutter',
      'It proves acute pericarditis requiring colchicine',
      'It indicates irreversible myocardial necrosis requiring primary PCI',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Several validated ECG studies (and ESC SVT teaching) show that ST-segment elevation in lead aVR (>=1 mm) during narrow-complex SVT — along with electrical QRS alternans and visible retrograde P waves in the ST segment (RP >=90 ms) — has ~70–85% specificity for ORTHODROMIC AVRT (often via a left-sided accessory pathway) compared with typical AVNRT. Importantly, in a young low-risk patient with complete normalisation upon cardioversion, intra-SVT aVR STE reflects retrograde atrial activation + rapid rate rather than acute LMS occlusion.',
    incorrectOptionExplanations: {
      '0': 'Correct: intra-SVT ST elevation in aVR (with QRS alternans) favours orthodromic AVRT over AVNRT and reflects rate/retrograde P superimposition rather than LMS occlusion in a healthy 36-year-old.',
      '1': 'While aVR STE + diffuse STD in an older patient with resting chest pain signifies LMS/3VD, during a 198 bpm SVT in a healthy 36-year-old it is a classic SVT mimic (AVRT clue) that resolves instantly in sinus rhythm.',
      '2': 'Typical flutter has ~300/min sawtooth waves, not aVR STE as a discriminator.',
      '3': 'Pericarditis causes ST DEPRESSION (not elevation) in lead aVR.',
      '4': 'Complete instant normalisation upon SVT termination rules out acute transmural myocardial necrosis.',
    },
    pathophysiology:
      'Retrograde atrial depolarisation from a left-sided accessory pathway plus extreme tachycardia-induced subendocardial stress projects positively onto lead aVR during the ST segment.',
    clinicalManagementImplications:
      'Terminate the SVT acutely, inspect the sinus ECG for pre-excitation, and refer for curative catheter ablation (anticipating a concealed accessory pathway) rather than unnecessary emergency coronary angiography in low-risk young patients.',
    examinationPearl:
      'Three surface ECG clues favouring Orthodromic AVRT over Typical AVNRT during narrow SVT: (1) Discrete P in ST segment (RP >=90 ms), (2) ST elevation in lead aVR, (3) QRS electrical alternans!',
    commonExaminationTrap:
      'Activating the STEMI/LMS cath lab for a healthy 30-something presenting with 200 bpm SVT because lead aVR shows transient ST elevation during the tachycardia.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'ECG clues differentiating AVRT from AVNRT' }],
    structuredOverrides: {
      stSegmentAbnormalities: 'Transient ST elevation in aVR during rapid narrow SVT is a validated clue favouring orthodromic AVRT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-067',
    caseKey: 'ECG_006',
    ecgDomain: 'management',
    title: 'Second-Line Acute IV Therapy for Adenosine-Refractory Stable Regular Narrow-Complex SVT',
    scenarioBody:
      'A 47-year-old woman with preserved LV systolic function (LVEF 62%) and no history of pre-excitation presents with regular narrow-complex SVT at 182 bpm (linked ECG). Modified Valsalva and sequential IV adenosine boluses (6 mg, 12 mg, 18 mg) briefly slow the rhythm or fail to sustain sinus rhythm (immediate re-initiation by PACs). She remains haemodynamically stable (BP 126/78 mmHg). According to the 2019 ESC SVT Guidelines, what is the recommended next-line intravenous pharmacological option?',
    patientDemographics: '47-year-old female with adenosine-refractory stable SVT and normal LVEF',
    medicalHistory: 'Paroxysmal SVT, structurally normal heart (LVEF 62%), no WPW.',
    clinicalExamination: 'BP 126/78 mmHg, HR 182 bpm regular, alert and comfortable.',
    investigations: [
      { parameter: 'LVEF', siValue: '62%', flag: 'Normal' },
    ],
    options: [
      'Intravenous verapamil or diltiazem (Class IIa) OR intravenous beta-blocker (esmolol/metoprolol, Class IIa), followed by synchronised DC cardioversion if pharmacological therapy fails',
      'Intravenous digoxin loading over 24 hours as rapid first-line termination',
      'Intravenous lidocaine 100 mg bolus',
      'Intravenous atropine 1 mg to accelerate sinus node capture',
      'Intravenous magnesium sulfate as definitive monotherapy for AVNRT',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'When vagal manoeuvres and IV adenosine fail to terminate (or prevent immediate re-initiation of) haemodynamically stable regular narrow-complex SVT in a patient with preserved LVEF and no pre-excitation, the 2019 ESC SVT Guidelines and 2015 ACC/AHA/HRS SVT Guidelines recommend IV non-dihydropyridine calcium channel blockers (verapamil or diltiazem — Class IIa, high efficacy) OR IV beta-blockers (esmolol/metoprolol — Class IIa), reserving synchronised DC cardioversion if medications fail or hypotension develops.',
    incorrectOptionExplanations: {
      '0': 'Correct: IV verapamil/diltiazem or IV beta-blocker (Class IIa) in stable preserved-LVEF narrow SVT after adenosine fails.',
      '1': 'IV digoxin has a slow onset of action (hours) and poor acute termination efficacy for re-entrant SVT.',
      '2': 'Lidocaine (Class IB) acts on ventricular Purkinje/myocardium and has no efficacy on AV nodal re-entrant SVT.',
      '3': 'Atropine blocks vagal tone and would worsen/accelerate SVT.',
      '4': 'IV magnesium is first-line for torsades de pointes, not AVNRT/AVRT.',
    },
    pathophysiology:
      'L-type calcium channel blockers (verapamil/diltiazem) and beta-blockers prolong AV nodal effective refractory period steadily over minutes to hours, terminating re-entry and suppressing immediate PAC-triggered re-initiation.',
    clinicalManagementImplications:
      'Verify narrow QRS (excluding pre-excited AF/antidromic AVRT) and preserved LVEF before giving IV verapamil/diltiazem, and NEVER combine IV verapamil and IV beta-blocker simultaneously (risk of profound bradycardia/asystole/hypotension).',
    examinationPearl:
      'Stable narrow SVT escalation ladder (ESC 2019): (1) Modified Valsalva (Class I) -> (2) IV Adenosine 6–12–18 mg (Class I) -> (3) IV Verapamil/Diltiazem OR IV Beta-blocker (Class IIa — NEVER combine IV CCB + IV BB!) -> (4) Synchronised DC shock (Class I).',
    commonExaminationTrap:
      'Administering IV verapamil immediately after IV metoprolol, causing severe hypotension, complete AV block, or sinus arrest.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Acute management of regular narrow-complex SVT' },
      { id: 'acc-aha-hrs-2015-svt', section: 'IV diltiazem/verapamil and beta-blockers in acute SVT' },
    ],
    structuredOverrides: {
      nextManagementStep: 'IV verapamil/diltiazem OR IV beta-blocker (never combined IV); synchronised cardioversion if refractory.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-068',
    caseKey: 'ECG_006',
    ecgDomain: 'diagnosis',
    title: 'QRS Electrical Alternans During Narrow-Complex Tachycardia — Mechanism vs Pericardial Effusion',
    scenarioBody:
      'A 31-year-old man presents with a regular narrow-complex tachycardia at 208 bpm (linked SVT recording). On the rhythm strip, the QRS amplitude alternates cleanly beat-by-beat (tall–short–tall–short by >2 mm in V2–V4) without haemodynamic compromise, normal JVP, and clear lung fields. Bedside point-of-care ultrasound confirms ZERO pericardial effusion. What is the correct interpretation of QRS electrical alternans in this context?',
    patientDemographics: '31-year-old male with 208 bpm SVT and beat-to-beat QRS alternans',
    medicalHistory: 'Recurrent paroxysmal palpitations; no malignancy, trauma, or pericarditis.',
    clinicalExamination: 'BP 118/74 mmHg, HR 208 bpm regular, normal JVP, clear heart sounds.',
    investigations: [
      { parameter: 'Bedside POCUS', siValue: 'No pericardial effusion; normal hyperdynamic ventricles', flag: 'Normal' },
    ],
    options: [
      'Electrical alternans is pathognomonic exclusively for massive cardiac tamponade and implies the ultrasound missed a loculated effusion',
      'Beat-to-beat QRS alternans during very rapid narrow-complex SVT (>180–200 bpm) is a benign rate-related repolarisation/refractoriness phenomenon (often associated with orthodromic AVRT) and does NOT indicate tamponade when echocardiography is normal',
      'It indicates alternating right and left bundle branch block requiring urgent dual-chamber pacemaker',
      'It represents ventricular bigeminy with alternating PVCs',
      'It confirms acute myocardial infarction with impending free-wall rupture',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Although total electrical alternans (P-QRS-T alternans at normal/modest rates) is classic for massive pericardial effusion/tamponade ("swinging heart"), isolated QRS alternans during VERY RAPID narrow-complex SVT (>180–200 bpm) is a well-known electrophysiological phenomenon caused by cycle-length-dependent oscillation in His-Purkinje refractoriness and action potential duration — seen most commonly in orthodromic AVRT (~35%) and rapid AVNRT (~10–15%).',
    incorrectOptionExplanations: {
      '0': 'POCUS immediately excluded pericardial effusion; isolated QRS alternans in rapid SVT is electrophysiological, not mechanical heart swinging.',
      '1': 'Correct: rate-dependent His-Purkinje oscillation during rapid SVT causes QRS alternans (favouring AVRT) without pericardial effusion.',
      '2': 'Alternating BBB produces alternating wide QRS morphologies (>120 ms), not narrow-complex amplitude alternans at 208 bpm.',
      '3': 'Ventricular bigeminy is irregular (short-long coupling) with wide ectopic beats.',
      '4': 'Free-wall rupture presents with shock/PEA, not stable narrow SVT in a 31-year-old.',
    },
    pathophysiology:
      'At extreme heart rates (>200 bpm), action potential duration restitution steepens so alternating beats encounter slightly different conduction/repolarisation states in the His-Purkinje network, modulating QRS height beat-to-beat.',
    clinicalManagementImplications:
      'Terminate the SVT with modified Valsalva/adenosine and refer for electrophysiology study/ablation; do not perform pericardiocentesis or unnecessary pericardial imaging when POCUS is clean.',
    examinationPearl:
      'Electrical alternans has TWO board causes: (1) Slow/normal HR + low voltage + P-QRS-T alternans = Massive Pericardial Effusion/Tamponade; (2) Very fast narrow SVT (~200 bpm) + QRS-only alternans = Rapid SVT (especially Orthodromic AVRT)!',
    commonExaminationTrap:
      'Equating every case of QRS alternans solely with cardiac tamponade while forgetting rapid-SVT electrophysiological alternans.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'ECG features of rapid AVRT and AVNRT' }],
    structuredOverrides: {
      qrsMorphology: 'Rate-dependent QRS amplitude alternans at 208 bpm favours rapid orthodromic AVRT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-069',
    caseKey: 'ECG_006',
    ecgDomain: 'measurement',
    title: 'SVT in Pregnancy — Acute Safe Termination & Avoiding Foetal/Maternal Harm',
    scenarioBody:
      'A 29-year-old woman at 26 weeks of gestation presents with a 2-hour episode of haemodynamically stable regular narrow-complex SVT at 186 bpm (linked ECG) that fails two attempts at modified Valsalva manoeuvre. According to the 2025 ESC Guidelines on Cardiovascular Diseases during Pregnancy and 2019 ESC SVT Guidelines, what is the Class I first-line intravenous medication to terminate acute SVT in pregnancy?',
    patientDemographics: '29-year-old pregnant female at 26 weeks gestation with stable SVT',
    medicalHistory: 'Healthy G1P0 at 26 weeks gestation; normal foetal heart rate.',
    clinicalExamination: 'BP 112/68 mmHg, HR 186 bpm regular, comfortable, normal obstetric exam.',
    investigations: [
      { parameter: 'ECG rhythm', siValue: 'Regular narrow-complex SVT at 186 bpm', flag: 'High' },
    ],
    options: [
      'Intravenous amiodarone loading infusion',
      'Intravenous atenolol bolus',
      'Intravenous adenosine (6 mg -> 12 mg rapid bolus) — Class I first-line drug in pregnancy due to its <10-second half-life and minimal transplacental foetal exposure',
      'Oral dronedarone loading',
      'Immediate emergency Caesarean section at 26 weeks before attempting medical cardioversion',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'After vagal manoeuvres, IV adenosine is the Class I drug of choice for acute termination of regular narrow-complex SVT during pregnancy. Its ultra-short half-life (<10 seconds, rapidly cleared by maternal erythrocytes/endothelium) prevents clinically meaningful foetal transfer and achieves >90% termination. If adenosine fails, IV metoprolol (beta-1 selective; avoid atenolol!) is Class IIa, and synchronised DC cardioversion is safe at any gestational age if unstable (Class I).',
    incorrectOptionExplanations: {
      '0': 'Amiodarone crosses the placenta and causes foetal hypothyroidism, bradycardia, and neurodevelopmental toxicity (strictly avoided in pregnancy except life-threatening refractory arrhythmias).',
      '1': 'Atenolol is specifically avoided in pregnancy (Class III) due to intrauterine growth restriction (IUGR); metoprolol or propranolol are preferred beta-blockers.',
      '2': 'Correct: IV adenosine is Class I first-line in pregnancy after vagal manoeuvres due to its ultra-short <10 s half-life.',
      '3': 'Dronedarone is strictly teratogenic and contraindicated in pregnancy.',
      '4': 'Emergency preterm delivery at 26 weeks is completely unnecessary for easily treatable maternal SVT.',
    },
    pathophysiology:
      'Pregnancy increases blood volume, heart rate, and sympathetic tone, frequently unmasking latent AVNRT or AVRT; adenosine terminates AV-nodal re-entry instantaneously before reaching the uteroplacental circulation in active concentration.',
    clinicalManagementImplications:
      'Perform modified Valsalva (left lateral tilt to avoid aortocaval compression) -> IV adenosine (Class I) -> IV metoprolol (Class IIa) -> synchronised DC cardioversion if unstable (safe for mother and foetus at all trimesters).',
    examinationPearl:
      'Pregnancy SVT drugs: Vagal -> IV Adenosine (Class I, <10 s half-life) -> IV Metoprolol (Class IIa). NEVER give Atenolol (IUGR) or Amiodarone (foetal thyroid) or Dronedarone (teratogenic)! DC shock is SAFE in pregnancy!',
    commonExaminationTrap:
      'Withholding IV adenosine or synchronised DC cardioversion in a pregnant patient out of unfounded fear of foetal harm, or choosing atenolol/amiodarone instead of metoprolol.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', section: 'Acute SVT management in pregnancy' },
      { id: 'esc-2019-svt', section: 'SVT in pregnant patients' },
    ],
    structuredOverrides: {
      nextManagementStep: 'IV adenosine (Class I in pregnancy); avoid atenolol, amiodarone, and dronedarone.',
    },
    categoryOverride: 'Pregnancy and heart disease',
    subcategoryOverride: 'Arrhythmia Management in Pregnancy',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-070',
    caseKey: 'ECG_006',
    ecgDomain: 'diagnosis',
    title: 'Wide-Complex Regular SVT with Aberrancy vs Ventricular Tachycardia — When to Default to VT',
    scenarioBody:
      'A 68-year-old man with a history of prior anterior myocardial infarction (LVEF 34%) presents with a regular WIDE-complex tachycardia at 178 bpm (QRS duration 154 ms, monophasic R wave in V1, concordant positive precordial QRS across V1–V6, and independent P waves marching through at 84/min). Comparing this trace against narrow-complex SVT (linked recording), why is IV verapamil STRICTLY CONTRAINDICATED even if someone initially suspected "SVT with RBBB aberrancy"?',
    patientDemographics: '68-year-old male with prior MI and regular wide-complex tachycardia at 178 bpm',
    medicalHistory: 'Prior anterior STEMI 5 years ago, LVEF 34%, ischaemic cardiomyopathy.',
    clinicalExamination: 'BP 98/62 mmHg, HR 178 bpm regular, mild dyspnoea.',
    investigations: [
      { parameter: 'QRS duration & morphology', siValue: '154 ms, positive precordial concordance V1–V6, AV dissociation', flag: 'Critical' },
    ],
    options: [
      'Positive precordial concordance + AV dissociation + prior MI is diagnostic of ventricular tachycardia (>95% likelihood); IV verapamil in VT causes catastrophic vasodilatory hypotension and degeneration into VF/cardiac arrest (Class III: Harm)',
      'IV verapamil is safe in VT and terminates >80% of post-infarct monomorphic VT',
      'Positive concordance across V1–V6 proves typical AVNRT with benign functional aberrancy',
      'AV dissociation proves atrial fibrillation with RBBB',
      'Adenosine 18 mg should be repeated five times before considering VT',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In a patient with prior myocardial infarction and LVEF 34%, >90–95% of regular wide-complex tachycardias are VENTRICULAR TACHYCARDIA — here confirmed definitively by AV dissociation (independent slower P waves) and positive precordial concordance (Brugada criteria!). Administering IV verapamil (or diltiazem) to VT causes profound myocardial depression and systemic vasodilation, frequently triggering refractory cardiogenic shock, VF, and cardiac arrest (Class III: Harm).',
    incorrectOptionExplanations: {
      '0': 'Correct: confirmed post-MI VT (AV dissociation + positive concordance); IV verapamil is lethal/Class III Harm in VT.',
      '1': 'Verapamil only terminates rare idiopathic left posterior fascicular VT (Belhassen VT in structurally normal young hearts — RBBB + LAD); it is LETHAL in ischaemic scar VT!',
      '2': 'Positive precordial concordance (all R waves V1–V6) never occurs in simple RBBB aberrancy — it strongly indicates basal/posterior LV VT (or left-sided antidromic WPW).',
      '3': 'AF has NO P waves; visible independent slower P waves marching through a wide tachycardia = AV dissociation = pathognomonic for VT!',
      '4': 'Wait-and-see repeated adenosine in a prior-MI patient with AV dissociation and BP 98/62 mmHg delays definitive cardioversion/antiarrhythmic therapy.',
    },
    pathophysiology:
      'Scar-related re-entrant VT in an ischaemic ventricle with LVEF 34% depends on fragile sympathetic compensation; verapamil blocks L-type Ca2+ channels in myocardium and arterioles, collapsing arterial pressure and coronary perfusion.',
    clinicalManagementImplications:
      'Default rule: ANY regular wide-complex tachycardia of uncertain mechanism — especially with prior MI/structural heart disease — MUST be treated as VT (synchronised DC cardioversion if unstable or low threshold even if stable; IV procainamide/amiodarone if stable). NEVER give verapamil/diltiazem!',
    examinationPearl:
      'Prior MI + Regular Wide-Complex Tachycardia = VT until proven otherwise (>95%)! AV dissociation = 100% specific for VT! NEVER give IV verapamil/diltiazem to a wide-complex tachycardia!',
    commonExaminationTrap:
      'Calling a haemodynamically tolerated wide-complex tachycardia "SVT with aberrancy" simply because the patient is awake and talking — VT can be well-tolerated initially yet still collapse fatally if given verapamil!',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Acute management of sustained monomorphic VT and WCT' },
      { id: 'esc-2019-svt', section: 'Wide-complex tachycardia default-to-VT safety rule' },
    ],
    structuredOverrides: {
      rhythm: 'Wide-complex tachycardia with AV dissociation and positive precordial concordance = post-MI monomorphic VT.',
      nextManagementStep: 'Treat as VT (synchronised DC cardioversion / IV procainamide or amiodarone); strictly avoid IV verapamil.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-071',
    caseKey: 'ECG_006',
    ecgDomain: 'measurement',
    title: 'Inappropriate Sinus Tachycardia vs Postural Orthostatic Tachycardia Syndrome (POTS) — ECG & Rate Criteria',
    scenarioBody:
      'A 28-year-old woman presents with chronic fatigue, lightheadedness, and palpitations strictly upon standing. Her baseline resting supine 12-lead ECG shows normal sinus rhythm at 74 bpm (compare linked regular SVT trace). Within 4 minutes of quiet standing, her heart rate rises cleanly to 118 bpm (+44 bpm increment) with IDENTICAL upright sinus P-wave morphology in leads I, II, aVF, and NO drop in blood pressure (supine 112/70 -> standing 114/72 mmHg). Which diagnosis and non-pharmacological first-line therapy are most accurate?',
    patientDemographics: '28-year-old female with orthostatic sinus tachycardia (+44 bpm on standing)',
    medicalHistory: '6 months of orthostatic lightheadedness, fatigue, palpitations; normal thyroid, Hb, and echo.',
    clinicalExamination: 'Supine HR 74 bpm (BP 112/70) -> Standing 4 min HR 118 bpm (BP 114/72 mmHg).',
    investigations: [
      { parameter: 'Orthostatic HR increment', siValue: '+44 bpm (74 -> 118 bpm) without orthostatic hypotension', flag: 'High' },
      { parameter: 'Standing P-wave morphology', siValue: 'Identical upright sinus P waves in I, II, aVF', flag: 'Normal' },
    ],
    options: [
      'Postural Orthostatic Tachycardia Syndrome (POTS: sustained HR rise >=30 bpm within 10 min of standing without orthostatic hypotension); first-line therapy is structured graded recumbent exercise training, increased fluid (2–3 L/day) and salt intake, and compression garments (NOT catheter ablation)',
      'Paroxysmal typical AVNRT requiring urgent slow-pathway catheter ablation',
      'Sinus node modification ablation is Class I first-line therapy for POTS',
      'Classic orthostatic hypotension requiring discontinuation of all dietary sodium',
      'Incessant atrial flutter requiring pulmonary vein isolation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'POTS is defined by a sustained heart rate increase of >=30 bpm (>=40 bpm in ages 12–19) within 10 minutes of standing/head-up tilt, WITHOUT orthostatic hypotension (SBP drop <20 mmHg), accompanied by chronic orthostatic symptoms (>=3–6 months) and normal sinus P-wave morphology. Per 2019 ESC SVT Guidelines, non-pharmacological volume expansion (2–3 L water + salt), lower-body compression, and graded recumbent-to-upright exercise training are Class I/IIa first-line (plus ivabradine/propranolol/midodrine if needed), whereas sinus node catheter ablation is Class III (NOT recommended — high risk of pacemaker dependence and symptom persistence!).',
    incorrectOptionExplanations: {
      '0': 'Correct: POTS (>=30 bpm standing HR rise without hypotension, sinus P waves); treat with exercise conditioning, fluids/salt, compression (and avoid ablation!).',
      '1': 'AVNRT has abrupt on/off paroxysms with retrograde P waves, not gradual postural sinus rate acceleration.',
      '2': 'Catheter ablation of the sinus node in POTS/IST is explicitly Class III (Harm / Not Recommended) in both ESC 2019 and ACC/AHA/HRS SVT guidelines.',
      '3': 'Blood pressure did NOT fall (112/70 -> 114/72 mmHg), excluding orthostatic hypotension.',
      '4': 'Sinus P waves identical to resting baseline exclude atrial flutter.',
    },
    pathophysiology:
      'Peripheral venous pooling, mild hypovolaemia, and autonomic dysregulation trigger exaggerated compensatory sympathetic sinus tachycardia on standing while preserving upright sinus P-wave vectors.',
    clinicalManagementImplications:
      'Exclude secondary causes (anaemia, hyperthyroidism, dehydration, phaeochromocytoma), institute fluids/salt/compression/graded recumbent exercise first, consider ivabradine or low-dose propranolol if refractory, and NEVER refer POTS for sinus node ablation.',
    examinationPearl:
      'POTS = Sustained standing HR rise >=30 bpm (>=40 bpm if age <20) WITHOUT BP drop >=20/10 mmHg + Sinus P waves! Sinus node ablation is Class III (Harm)!',
    commonExaminationTrap:
      'Referring a patient with POTS or Inappropriate Sinus Tachycardia for radiofrequency sinus node ablation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'POTS and Inappropriate Sinus Tachycardia (Class III against ablation)' },
      { id: 'acc-aha-hrs-2015-svt', section: 'Postural orthostatic tachycardia syndrome' },
    ],
    structuredOverrides: {
      pWaveMorphology: 'Normal upright sinus P waves during orthostatic tachycardia (+44 bpm) confirm POTS rather than re-entrant SVT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-072',
    caseKey: 'ECG_006',
    ecgDomain: 'management',
    title: 'Chronic Prophylactic Therapy in Recurrent Symptomatic SVT — Ablation vs Antiarrhythmic Drugs',
    scenarioBody:
      'A 41-year-old commercial airline pilot experiences his third documented episode of symptomatic paroxysmal regular narrow-complex SVT (linked ECG) within 12 months, each terminating promptly with adenosine. His resting sinus ECG shows no pre-excitation and his echocardiogram is structurally normal. According to the 2019 ESC SVT Guidelines, what is the preferred definitive Class I long-term management recommendation?',
    patientDemographics: '41-year-old male commercial pilot with recurrent symptomatic SVT',
    medicalHistory: 'Three documented symptomatic SVT episodes in 12 months; structurally normal heart.',
    clinicalExamination: 'Normal cardiovascular examination in sinus rhythm.',
    investigations: [
      { parameter: 'Resting sinus ECG & Echo', siValue: 'No delta waves; normal LVEF 62%', flag: 'Normal' },
    ],
    options: [
      'Electrophysiology study and curative catheter ablation (Class I recommended; >95% success rate with <1% risk of AV block in AVNRT and restores full occupational medical fitness)',
      'Lifelong oral amiodarone 200 mg daily as first-line prophylaxis',
      'Lifelong digoxin monotherapy as Class I first-line prophylaxis',
      'Single-chamber pacemaker implantation to override SVT',
      'Observation only without offering ablation because occupational safety is unaffected by recurrent SVT',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both the 2019 ESC SVT Guidelines and 2015 ACC/AHA/HRS SVT Guidelines assign a Class I recommendation for catheter ablation as first-line definitive therapy for symptomatic recurrent AVNRT or AVRT — especially in high-risk occupations (pilots, commercial drivers, competitive athletes). Success rates exceed 95% with minimal complication risk (<0.5–1% AV block for slow-pathway AVNRT modification). Amiodarone and digoxin are NOT recommended for benign paroxysmal SVT.',
    incorrectOptionExplanations: {
      '0': 'Correct: catheter ablation is Class I curative first-line therapy for recurrent symptomatic SVT and critical for high-risk occupations like pilots.',
      '1': 'Amiodarone carries severe long-term thyroid/pulmonary/hepatic toxicity and is Class III / avoided for benign paroxysmal SVT.',
      '2': 'Digoxin has poor efficacy for preventing paroxysmal AVNRT/AVRT and is not recommended.',
      '3': 'Permanent pacing does not cure paroxysmal SVT.',
      '4': 'High-risk occupations (aviation/driving) strongly favour curative ablation to eliminate sudden incapacitation risk.',
    },
    pathophysiology:
      'Targeted radiofrequency or cryoablation of the AV nodal slow pathway (in AVNRT) or accessory pathway (in AVRT) permanently interrupts the re-entrant loop.',
    clinicalManagementImplications:
      'Offer Class I curative catheter ablation upfront rather than committing a young adult to lifelong daily suppressive drugs.',
    examinationPearl:
      'Symptomatic recurrent AVNRT / AVRT / Typical Flutter = Catheter Ablation is Class I (>95% cure)! Amiodarone is NEVER first-line for benign paroxysmal SVT!',
    commonExaminationTrap:
      'Requiring years of failed daily beta-blockers or prescribing amiodarone before offering Class I curative catheter ablation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Catheter ablation in symptomatic AVNRT/AVRT and high-risk occupations' },
      { id: 'acc-aha-hrs-2015-svt', section: 'Ongoing management of AVNRT and AVRT' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Refer for Class I electrophysiology study and curative catheter ablation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-073',
    caseKey: 'ECG_007',
    ecgDomain: 'diagnosis',
    title: 'Pseudo-r′ in V1 & Pseudo-s in II/III/aVF — Pathognomonic Surface Clues for Typical Slow-Fast AVNRT',
    scenarioBody:
      'A 34-year-old woman presents with sudden-onset regular narrow-complex SVT at 184 bpm (linked paroxysmal SVT recording). You place her tachycardia 12-lead ECG directly beside her baseline sinus rhythm ECG recorded 30 minutes later. During tachycardia ONLY, there is a small sharp positive notch at the very end of the QRS in lead V1 (pseudo-r′) and a small terminal negative notch in leads II, III, and aVF (pseudo-s), BOTH of which vanish completely in sinus rhythm. What do these terminal QRS notches represent?',
    patientDemographics: '34-year-old female with paroxysmal SVT (184 bpm)',
    medicalHistory: 'Recurrent "neck pounding" (frog sign) during abrupt palpitations.',
    clinicalExamination: 'BP 116/74 mmHg, HR 184 bpm regular, prominent rapid jugular venous pulsations ("frog sign").',
    investigations: [
      { parameter: 'Tachycardia vs Sinus ECG comparison', siValue: 'Terminal r′ in V1 and terminal s in II/III/aVF present ONLY during tachycardia', flag: 'High' },
    ],
    options: [
      'Incomplete right bundle branch block that persists permanently in sinus rhythm',
      'Retrograde P waves emerging immediately at the tail of the QRS complex (RP <70 ms) from near-simultaneous atrial and ventricular activation — highly specific (>90%) for typical slow-fast AVNRT',
      'Pathological Osborn J waves of severe hypothermia',
      'Epsilon waves of arrhythmogenic right ventricular cardiomyopathy',
      'Manifest delta waves of anterograde pre-excitation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Comparing tachycardia vs baseline sinus ECG is the single best bedside diagnostic tool in SVT! A terminal pseudo-r′ in V1 (and/or aVR) paired with a terminal pseudo-s in II, III, and aVF — ABSENT in sinus rhythm — represents the retrograde P wave emerging right at the end of the QRS complex (RP <70 ms) due to near-simultaneous atrial and ventricular activation in TYPICAL (slow-fast) AVNRT (specificity >90%). Clinically, simultaneous atrial contraction against closed tricuspid/mitral valves causes classic neck pounding ("frog sign" / cannon A waves)!',
    incorrectOptionExplanations: {
      '0': 'True baseline iRBBB persists in sinus rhythm; disappearance in sinus rhythm proves it was a superimposed retrograde P wave.',
      '1': 'Correct: pseudo-r′ in V1 + pseudo-s in II/III/aVF absent in sinus rhythm + "frog sign" is classic typical slow-fast AVNRT.',
      '2': 'Osborn J waves occur at the J-point in hypothermia (<34°C), not transient SVT.',
      '3': 'Epsilon waves are fixed structural post-excitation potentials in ARVC that remain present in sinus rhythm.',
      '4': 'Delta waves slur the BEGINNING (upstroke) of the QRS in sinus rhythm, not the terminal tail during narrow SVT.',
    },
    pathophysiology:
      'In typical slow-fast AVNRT, anterograde conduction descends the slow AV nodal pathway while retrograde conduction ascends the fast pathway almost simultaneously with ventricular activation, burying the retrograde P wave at the terminal QRS and contracting the atria against closed AV valves.',
    clinicalManagementImplications:
      'Always lay the SVT ECG and post-conversion sinus ECG side-by-side to identify pseudo-r′/pseudo-s signs and confirm typical AVNRT.',
    examinationPearl:
      'Pseudo-r′ in V1 + Pseudo-s in II/III/aVF (disappearing in sinus rhythm!) + Neck pounding ("Frog Sign") = Typical Slow-Fast AVNRT (>90% specific)!',
    commonExaminationTrap:
      'Mistaking the pseudo-r′ in V1 during AVNRT for baseline incomplete RBBB because the post-conversion sinus ECG was not compared side-by-side.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'ECG criteria for typical AVNRT (pseudo-r′ and pseudo-s)' }],
    structuredOverrides: {
      pWaveMorphology: 'Terminal pseudo-r′ in V1 and pseudo-s in II/III/aVF vanishing in sinus rhythm = retrograde P waves of typical slow-fast AVNRT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-074',
    caseKey: 'ECG_007',
    ecgDomain: 'measurement',
    title: 'Dual AV Nodal Physiology — How a Single Premature Atrial Contraction Initiates Typical AVNRT',
    scenarioBody:
      'During an inpatient telemetry review of a 42-year-old woman with paroxysmal SVT (linked case), you capture the exact onset of typical slow-fast AVNRT on a rhythm strip. A premature atrial contraction (PAC) arrives early, conducts to the ventricle with a sudden marked JUMP in the PR interval (from 150 ms on sinus beats to 310 ms on the initiating PAC), and immediately launches regular SVT at 180 bpm. What electrophysiological mechanism does this sudden PR jump represent?',
    patientDemographics: '42-year-old female with telemetry-captured AVNRT initiation',
    medicalHistory: 'Paroxysmal typical AVNRT.',
    clinicalExamination: 'Normal between episodes.',
    investigations: [
      { parameter: 'Sinus PR -> Initiating PAC PR', siValue: '150 ms -> 310 ms (+160 ms AH jump)', flag: 'High' },
    ],
    options: [
      'Unidirectional block of the PAC in the fast AV nodal pathway (which has a LONGER refractory period), forcing anterograde conduction down the slow pathway (which has a SHORTER refractory period -> sudden PR jump) and retrograde conduction back up the recovered fast pathway',
      'Block in the slow pathway forcing anterograde conduction down the fast pathway',
      'Spontaneous automatic firing of the left anterior fascicle',
      'Acute third-degree AV block transitioning into ventricular tachycardia',
      'Anterograde conduction over an accessory pathway with a short refractory period',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Dual AV nodal physiology consists of a FAST pathway (fast conduction, LONGER effective refractory period) and a SLOW pathway (slow conduction, SHORTER effective refractory period). An early PAC finds the fast pathway still refractory (unidirectional block), so it conducts slowly down the slow pathway (producing the classic sudden PR / AH jump >=50 ms on ECG/EP study). By the time the impulse reaches the lower common pathway, the fast pathway has recovered and conducts retrogradely back to the atrium, initiating sustained slow-fast AVNRT!',
    incorrectOptionExplanations: {
      '0': 'Correct: PAC blocks in the fast pathway (longer ERP), jumps down the slow pathway (shorter ERP -> sudden PR jump), and echoes back up the recovered fast pathway.',
      '1': 'Blocking in the slow pathway would NOT prolong the PR interval; slow-pathway conduction produces the PR jump.',
      '2': 'Fascicular firing causes wide-complex ventricular beats, not PAC-initiated PR jump narrow SVT.',
      '3': 'AV block causes bradycardia/pauses, not regular 180 bpm narrow SVT.',
      '4': 'Accessory pathway anterograde conduction produces a SHORT PR with delta waves, not a prolonged 310 ms PR jump.',
    },
    pathophysiology:
      'Slow pathway = Slow conduction + Short ERP ("S-S"); Fast pathway = Fast conduction + Long ERP ("F-L"). Unidirectional block in the fast pathway plus slow conduction delay down the slow pathway satisfies the exact prerequisites for sustained re-entry.',
    clinicalManagementImplications:
      'During catheter ablation, the electrophysiologist specifically targets the SLOW pathway in the posterior-inferior Koch triangle (away from the compact AV node/fast pathway anteriorly) to preserve normal PR interval and minimise AV block risk (<1%).',
    examinationPearl:
      'AVNRT Memory Key: Slow pathway = Short ERP (S-S); Fast pathway = Long ERP! Initiating PAC blocks in Fast -> jumps to Slow (big PR jump!) -> loops up Fast! Ablate the SLOW pathway in posterior Koch triangle!',
    commonExaminationTrap:
      'Reversing the refractory periods (assuming the fast pathway has the shorter refractory period) or thinking ablation targets the fast pathway.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Electrophysiology and slow-pathway ablation of AVNRT' }],
    structuredOverrides: {
      prInterval: 'Abrupt PR jump (150 -> 310 ms) on initiating PAC demonstrates dual AV nodal physiology (block in fast pathway -> slow pathway jump).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-075',
    caseKey: 'ECG_007',
    ecgDomain: 'diagnosis',
    title: 'Post-Termination Pause vs Sinus Node Dysfunction — Tachy-Brady Syndrome Evaluation After SVT',
    scenarioBody:
      'A 71-year-old woman with recurrent paroxysmal SVT (linked case) experiences a brief syncopal episode strictly AT THE EXACT MOMENT her rapid palpitations suddenly stop ("offset syncope"). Telemetry captures sudden termination of regular SVT at 176 bpm followed by a 4.8-second sinus pause before a slow junctional escape beat resumes. She takes no AV-nodal-blocking drugs. What is the underlying mechanism of her offset syncope?',
    patientDemographics: '71-year-old female with syncope upon abrupt SVT termination',
    medicalHistory: 'Recurrent palpitations ending with lightheadedness/syncope; off all rate-slowing drugs.',
    clinicalExamination: 'Baseline sinus rhythm 54 bpm, BP 136/78 mmHg, normal exam.',
    investigations: [
      { parameter: 'Post-SVT termination pause', siValue: '4.8 seconds asystolic sinus pause (prolonged cSNRT)', flag: 'Critical' },
    ],
    options: [
      'Tachycardia-bradycardia variant of sinus node dysfunction (prolonged overdrive suppression / sinus node recovery time upon SVT termination); definitive curative SVT catheter ablation often eliminates the tachycardia-induced pauses and may avoid unnecessary pacemaker implantation if baseline sinus rhythm is otherwise asymptomatic',
      'Acute hyperkalaemia requiring calcium gluconate',
      'Normal physiological sinus arrhythmia requiring no follow-up',
      'Complete infranodal Mobitz II AV block caused by the left bundle branch',
      'Vasovagal reflex caused solely by carotid sinus massage',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Prolonged sinus pauses (>3 seconds, here 4.8 s) occurring immediately upon abrupt termination of paroxysmal SVT/AF reflect abnormal overdrive suppression of a diseased sinus node (tachy-brady syndrome). Crucially, in the 2021 ESC Pacing Guidelines, if symptomatic pauses occur EXCLUSIVELY at termination of a curable atrial arrhythmia (AF/SVT/flutter), catheter ablation of the tachycardia should be considered (Class IIa) because eliminating the tachycardia frequently abolishes the conversion pauses and avoids lifelong pacemaker hardware (whereas persistent symptomatic pauses/bradycardia require dual-chamber pacing).',
    incorrectOptionExplanations: {
      '0': 'Correct: prolonged post-tachycardia overdrive suppression (tachy-brady syndrome); curative SVT/AF ablation can abolish conversion pauses (and pacemaker is indicated if symptomatic bradycardia persists).',
      '1': 'Hyperkalaemia does not present exclusively as an immediate post-SVT conversion sinus pause.',
      '2': 'A 4.8-second syncopal sinus pause is strictly pathological (>3 s pause with syncope).',
      '3': 'Absence of P waves during the 4.8-second pause indicates SINUS arrest (SA node suppression), not AV block (which shows non-conducted P waves).',
      '4': 'Telemetry documented spontaneous offset overdrive suppression without carotid pressure.',
    },
    pathophysiology:
      'Rapid atrial depolarisation during SVT hyperpolarises sinoatrial pacemaker cells via Na+/K+-ATPase activation; in fibrotic sinus node dysfunction, prolonged recovery time (cSNRT) causes syncopal asystole at tachycardia offset.',
    clinicalManagementImplications:
      'Evaluate for curative SVT catheter ablation first (since curing AVNRT/AVRT eliminates tachycardia-triggered pauses), while closely monitoring baseline sinus function in case permanent pacing is also required.',
    examinationPearl:
      'Syncope AT THE END of palpitations ("offset syncope") = Conversion pause / Tachy-Brady Sinus Node Dysfunction! Cure the SVT/AF with ablation (ESC 2021 Class IIa) to stop the conversion pauses (or pace if intrinsic symptomatic bradycardia persists)!',
    commonExaminationTrap:
      'Confusing a sinus pause (NO P waves during pause = SA node) with AV block (P waves marching through during pause = AV node/His-Purkinje).',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Tachy-brady syndrome and catheter ablation vs pacing' },
      { id: 'esc-2018-syncope', section: 'Arrhythmic syncope and sinus pauses' },
    ],
    structuredOverrides: {
      rhythm: '4.8-second post-SVT conversion sinus pause (no P waves) = tachy-brady sinus node dysfunction.',
    },
  }),
];
