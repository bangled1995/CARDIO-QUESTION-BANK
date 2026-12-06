import { type Question } from '../types/nephrology.ts';
import { EVIDENCE_LAST_REVIEWED } from './guidelines.ts';

export const INITIAL_QUESTIONS: Question[] = [
  {
    id: 'q_aki_01',
    topic: 'AKI and acute kidney disease',
    subtopic: 'Hepatorenal syndrome-AKI',
    difficulty: 'Advanced',
    stem:
      'A 58-year-old man with decompensated alcohol-related cirrhosis and tense ascites is admitted with acute kidney injury. His serum creatinine has risen from a baseline of 78 µmol/L (0.88 mg/dL) to 248 µmol/L (2.81 mg/dL) over 4 days. He is haemodynamically stable (BP 102/60 mmHg, HR 86 bpm), has no shock or recent nephrotoxin exposure, and has a bland urinary sediment with uPCR 18 mg/mmol and normal renal ultrasound without hydronephrosis. Diagnostic paracentesis excludes spontaneous bacterial peritonitis (ascitic PMN 40 cells/µL). He has already received 24 hours of IV human albumin (1 g/kg) with diuretic withdrawal, yet his creatinine continues to rise to 264 µmol/L. According to the 2024 ADQI-ICA Consensus on HRS-AKI, what is the most appropriate next management step?',
    labs: [
      { parameter: 'Serum Creatinine', value: '264 µmol/L (2.99 mg/dL)', referenceRange: '60–110 µmol/L', flag: 'Critical' },
      { parameter: 'Serum Sodium', value: '128 mmol/L', referenceRange: '135–145 mmol/L', flag: 'Low' },
      { parameter: 'Serum Albumin', value: '24 g/L', referenceRange: '35–50 g/L', flag: 'Low' },
      { parameter: 'Urine Sodium', value: '<10 mmol/L', referenceRange: '>20 mmol/L', flag: 'Low' },
      { parameter: 'Ascitic PMN Count', value: '40 cells/µL', referenceRange: '<250 cells/µL', flag: 'Normal' },
    ],
    options: [
      'Continue IV albumin alone for a full 72 hours before considering any vasoconstrictor',
      'Initiate IV terlipressin plus IV albumin promptly without delaying for a rigid 48-hour albumin challenge once volume status is optimised and other AKI causes are excluded',
      'Start oral midodrine plus subcutaneous octreotide as first-line vasoconstrictor therapy over terlipressin',
      'Perform urgent large-volume paracentesis without albumin replacement to lower intra-abdominal pressure',
      'Commence continuous renal replacement therapy immediately as definitive therapy for HRS-AKI',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Under the 2024 ADQI-ICA Joint Consensus on AKI in cirrhosis, the historic mandatory 48-hour albumin challenge has been replaced by an individualised 24-hour volume-status assessment. Once hypovolaemia is corrected (typically within 24 hours), shock/nephrotoxins/structural renal disease are excluded, and serum creatinine remains elevated (HRS-AKI criteria met), terlipressin plus IV albumin should be initiated promptly without delaying for a rigid 48-hour albumin challenge, because earlier treatment at lower creatinine levels strongly predicts HRS reversal.',
      optionBreakdowns: [
        'A — Incorrect: Extending an empiric albumin challenge to 72 hours risks iatrogenic pulmonary oedema/respiratory failure (highlighted in CONFIRM) and delays effective splanchnic vasoconstriction.',
        'B — Correct: The 2024 ADQI-ICA consensus removes the rigid 48-hour albumin delay, favouring prompt initiation of terlipressin (preferably via continuous infusion for fewer ischaemic/respiratory events) alongside tailored albumin once volume depletion is corrected.',
        'C — Incorrect: Midodrine plus octreotide has markedly lower HRS reversal efficacy than terlipressin or noradrenaline and is only a fallback when neither terlipressin nor ICU noradrenaline is available.',
        'D — Incorrect: Large-volume paracentesis (>5 L) without IV albumin (6–8 g per litre removed) precipitates post-paracentesis circulatory dysfunction and worsens renal perfusion.',
        'E — Incorrect: KRT does not reverse HRS pathophysiology and is reserved as a bridge to liver transplantation or for refractory life-threatening uraemic/electrolyte/volume complications.',
      ],
      pathophysiology:
        'Portal hypertension drives nitric oxide–mediated splanchnic arterial vasodilation, lowering effective arterial blood volume and triggering intense activation of the RAAS, sympathetic nervous system, and non-osmotic AVP release, culminating in severe renal cortical vasoconstriction and functional GFR collapse.',
      clinicalReasoning:
        'Diagnosis of HRS-AKI requires cirrhosis with ascites, KDIGO AKI criteria, absence of response after tailored volume optimisation (24 h), absence of shock/nephrotoxins, and no structural parenchymal disease (proteinuria <500 mg/day, <50 RBC/hpf, normal ultrasound). Monitor pulse oximetry closely during terlipressin + albumin to avoid volume overload and respiratory failure (especially in ACLF grade 3).',
      kdigoRecommendation:
        'KDIGO AKI guidelines align with functional AKI staging and prompt targeted haemodynamic reversal while avoiding nephrotoxins and unnecessary fluid overload.',
      europeanAndAmericanGuidelines:
        'The 2024 ADQI-ICA Consensus (European & international hepatology/nephrology joint guidance) updates EASL 2018 by shortening the albumin volume-assessment window to 24 hours, preferring continuous IV terlipressin infusion (starting at 2 mg/24 h) to reduce ischaemic and pulmonary adverse events, and cautioning against terlipressin in ACLF grade 3 or baseline hypoxia (SpO2 <90%).',
      supportingTrials:
        'CONFIRM (NEJM 2021) demonstrated higher verified HRS reversal with terlipressin vs placebo (32% vs 17%, P=0.006) but revealed excess respiratory failure (14% vs 5%) driven by aggressive albumin loading and bolus dosing; Cavallin et al. showed continuous IV terlipressin infusion achieves comparable efficacy with significantly fewer adverse events.',
      examPearls: [
        '2024 ADQI-ICA replaced the mandatory 48-hour albumin challenge with an individualised 24-hour volume assessment.',
        'Lower baseline creatinine at terlipressin initiation is the strongest predictor of HRS-AKI reversal.',
        'Avoid terlipressin in severe hypoxaemia (SpO2 <90%) or advanced ACLF grade 3 due to respiratory failure risk.',
      ],
      takeHomeMessage:
        'In confirmed HRS-AKI after 24-hour volume optimisation, start terlipressin plus carefully monitored albumin promptly without waiting for a rigid 48-hour challenge.',
      references: [
        {
          citation: 'Nadim MK, Kellum JA, Forni L, et al. Acute kidney injury in patients with cirrhosis: Acute Disease Quality Initiative (ADQI) and International Club of Ascites (ICA) joint multidisciplinary consensus meeting. J Hepatol. 2024;81(1):163-183.',
          year: '2024',
          doiOrPmid: 'PMID: 38527522',
          url: 'https://pubmed.ncbi.nlm.nih.gov/38527522/',
        },
        {
          citation: 'Wong F, Pappas SC, Curry MP, et al. Terlipressin plus Albumin for the Treatment of Type 1 Hepatorenal Syndrome (CONFIRM). N Engl J Med. 2021;384(9):818-828.',
          year: '2021',
          doiOrPmid: 'PMID: 33657294',
          url: 'https://pubmed.ncbi.nlm.nih.gov/33657294/',
        },
      ],
    },
    guidelineReferences: ['2024 ADQI-ICA HRS-AKI Consensus', 'KDIGO AKI Guideline'],
    clinicalTrialReferences: ['CONFIRM (2021)'],
    lastReviewedDate: '2026-02-15',
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_aki_02',
    topic: 'Critical care nephrology',
    subtopic: 'Timing of KRT initiation and liberation in ICU',
    difficulty: 'Advanced',
    stem:
      'A 66-year-old woman in the intensive care unit with septic shock from perforated diverticulitis develops KDIGO Stage 3 AKI 18 hours after emergency laparotomy. Her serum creatinine has risen from 72 µmol/L to 290 µmol/L and her urine output has averaged 0.25 mL/kg/h for 14 hours. She is on low-dose noradrenaline (0.08 µg/kg/min, MAP 68 mmHg) and ventilated on FiO2 0.35 with clear chest radiography. Serum K+ is 4.8 mmol/L, arterial pH is 7.31, bicarbonate is 19 mmol/L, and serum urea is 18 mmol/L. Based on the STARRT-AKI trial and KDIGO critical care guidance, what is the optimal KRT timing strategy?',
    labs: [
      { parameter: 'Serum Creatinine', value: '290 µmol/L', referenceRange: '55–95 µmol/L', flag: 'High' },
      { parameter: 'Serum Potassium', value: '4.8 mmol/L', referenceRange: '3.5–5.0 mmol/L', flag: 'Normal' },
      { parameter: 'Arterial pH', value: '7.31', referenceRange: '7.35–7.45', flag: 'Low' },
      { parameter: 'Serum Bicarbonate', value: '19 mmol/L', referenceRange: '22–26 mmol/L', flag: 'Low' },
      { parameter: 'Urine Output', value: '0.25 mL/kg/h × 14 h', referenceRange: '>0.5 mL/kg/h', flag: 'Low' },
    ],
    options: [
      'Initiate continuous venovenous haemodiafiltration immediately within 12 hours to reduce 90-day mortality',
      'Defer KRT with close clinical and biochemical monitoring, initiating KRT only if an urgent indication arises or AKI persists >72 hours',
      'Administer high-dose IV furosemide infusion (40 mg/h) to accelerate renal tubular recovery',
      'Start intermittent haemodialysis immediately with 3 L ultrafiltration to achieve negative fluid balance',
      'Administer low-dose dopamine (2 µg/kg/min) to improve renal cortical perfusion and prevent KRT',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'This patient has KDIGO Stage 3 AKI without any life-threatening emergent indication for KRT (no refractory hyperkalaemia, severe acidaemia pH <7.15–7.20, refractory pulmonary oedema, or uraemic complications). In STARRT-AKI (n=2,927), accelerated KRT within 12 hours showed no 90-day mortality benefit (43.9% vs 43.7%, RR 1.00), exposed patients to unnecessary dialysis (38.2% of standard-arm patients never needed KRT), and significantly increased 90-day dialysis dependence among survivors (10.4% vs 6.0%, RR 1.74).',
      optionBreakdowns: [
        'A — Incorrect: Accelerated KRT in STARRT-AKI failed to improve survival and increased 90-day KRT dependence and intradialytic hypotension.',
        'B — Correct: Watchful waiting until conventional urgent indications emerge (K+ ≥6.0–6.5 refractory to therapy, pH ≤7.15–7.20, diuretic-resistant pulmonary oedema, uraemic pericarditis/encephalopathy, or prolonged oliguria >72 h) is the evidence-based standard.',
        'C — Incorrect: KDIGO 1B explicitly recommends against using diuretics to prevent or accelerate recovery of AKI; loop diuretics are only for managing fluid overload.',
        'D — Incorrect: Aggressive ultrafiltration via intermittent HD in a patient on noradrenaline without fluid overload risks severe hypotension and secondary ischaemic kidney injury.',
        'E — Incorrect: KDIGO 1A strongly recommends against low-dose dopamine for preventing or treating AKI.',
      ],
      pathophysiology:
        'Premature extracorporeal circuit exposure induces intradialytic hypotension, dialyser bioincompatibility, phosphate depletion, and subclinical renal microcirculatory ischaemia, delaying native tubular regeneration.',
      clinicalReasoning:
        'Wait safely while correcting sepsis, maintaining MAP ≥65 mmHg, avoiding nephrotoxins, and monitoring electrolytes, acid-base, and oxygenation every 4–6 hours. Note from AKIKI-2 that waiting indefinitely beyond 72 hours of anuria/oliguria or urea >40 mmol/L (BUN >112 mg/dL) was associated with higher mortality.',
      kdigoRecommendation:
        'KDIGO AKI Guideline recommends initiating KRT emergently when life-threatening changes in fluid, electrolyte, and acid-base balance exist, and considering the broader clinical context rather than creatinine/urea thresholds alone.',
      europeanAndAmericanGuidelines:
        'Both ESICM/ERA critical care working groups and US/Canadian critical care nephrology panels endorse a watchful-waiting KRT initiation strategy aligned with STARRT-AKI, AKIKI, and IDEAL-ICU.',
      supportingTrials:
        'STARRT-AKI (NEJM 2020, n=2,927): 90-day mortality 43.9% vs 43.7% (P=0.92), 90-day KRT dependence 10.4% vs 6.0% (RR 1.74). AKIKI-2 (Lancet 2021) defined the upper boundary of deferral (~72 h oliguria or urea >40 mmol/L).',
      examPearls: [
        'In STARRT-AKI, ~38% of standard-strategy patients recovered without ever needing KRT.',
        'Early/accelerated KRT increased 90-day dialysis dependence (RR 1.74) and adverse events (hypotension, hypophosphataemia).',
        'Do not extrapolate STARRT-AKI to patients with absolute urgent indications (K+ >6.5, pH <7.15, refractory pulmonary oedema, or toxic alcohols).',
      ],
      takeHomeMessage:
        'In ICU Stage 2–3 AKI without urgent life-threatening indications, adopt watchful waiting rather than accelerated KRT.',
      references: [
        {
          citation: 'STARRT-AKI Investigators. Timing of Initiation of Renal-Replacement Therapy in Acute Kidney Injury. N Engl J Med. 2020;383(3):240-251.',
          year: '2020',
          doiOrPmid: 'PMID: 32668114',
          url: 'https://pubmed.ncbi.nlm.nih.gov/32668114/',
        },
      ],
    },
    guidelineReferences: ['KDIGO AKI Guideline (2012)', 'ESICM Critical Care Nephrology'],
    clinicalTrialReferences: ['STARRT-AKI (2020)', 'AKIKI-2 (2021)'],
    lastReviewedDate: '2026-02-15',
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_ckd_01',
    topic: 'Chronic kidney disease',
    subtopic: 'SGLT2 inhibitors and RAAS blockade in proteinuric/non-proteinuric CKD',
    difficulty: 'Intermediate',
    stem:
      'A 62-year-old man without diabetes has hypertensive nephrosclerosis (CKD G4A2). He takes ramipril 10 mg daily and amlodipine 5 mg daily, with a standardised office BP of 124/76 mmHg. His baseline eGFR is 24 mL/min/1.73m² and uACR is 14 mg/mmol (124 mg/g). Four weeks after starting empagliflozin 10 mg daily, he feels well and is euvolaemic, but repeat blood tests show eGFR 20 mL/min/1.73m² (a 17% decline) and serum potassium 4.7 mmol/L. According to KDIGO 2024 CKD guidelines and EMPA-KIDNEY, what is the most appropriate action?',
    labs: [
      { parameter: 'Baseline eGFR', value: '24 mL/min/1.73m²', referenceRange: '>60 mL/min/1.73m²', flag: 'Low' },
      { parameter: 'Week 4 eGFR', value: '20 mL/min/1.73m² (−17%)', referenceRange: '>60 mL/min/1.73m²', flag: 'Low' },
      { parameter: 'uACR', value: '14 mg/mmol (124 mg/g)', referenceRange: '<3 mg/mmol', flag: 'High' },
      { parameter: 'Serum Potassium', value: '4.7 mmol/L', referenceRange: '3.5–5.0 mmol/L', flag: 'Normal' },
    ],
    options: [
      'Stop empagliflozin immediately because eGFR has reached 20 mL/min/1.73m²',
      'Continue empagliflozin and ramipril, as a reversible acute eGFR dip <30% reflects therapeutic intraglomerular pressure reduction',
      'Halve ramipril immediately because dual RASi + SGLT2i therapy is contraindicated below eGFR 30 mL/min/1.73m²',
      'Switch empagliflozin to finerenone because non-steroidal MRAs are preferred in non-diabetic CKD with A2 albuminuria',
      'Stop both empagliflozin and ramipril until eGFR returns above 25 mL/min/1.73m²',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'KDIGO 2024 CKD guidelines recommend initiating SGLT2 inhibitors down to eGFR 20 mL/min/1.73m² (Grade 1A if uACR ≥200 mg/g or HF; Grade 2B for eGFR 20–45 with uACR <200 mg/g, directly supported by EMPA-KIDNEY). An initial reversible eGFR dip of up to 30% within the first 2–4 weeks reflects restored tubuloglomerular feedback and reduced glomerular hyperfiltration, is NOT an indication to stop therapy, and SGLT2 inhibitors should be continued even if eGFR subsequently falls below 20 mL/min/1.73m² until dialysis or transplantation.',
      optionBreakdowns: [
        'A — Incorrect: Both EMPA-KIDNEY and KDIGO 2024 explicitly advise continuing SGLT2i even if eGFR falls below 20 mL/min/1.73m² unless KRT begins or intolerance occurs.',
        'B — Correct: A 17% acute eGFR dip without hypovolaemia or AKI is expected haemodynamic action (afferent arteriolar vasoconstriction) that predicts long-term eGFR slope preservation.',
        'C — Incorrect: Combining maximally tolerated RASi with SGLT2i is foundational renoprotective therapy down to eGFR 20 mL/min/1.73m².',
        'D — Incorrect: Finerenone is currently indicated for CKD associated with Type 2 diabetes (FIDELIO-DKD/FIGARO-DKD), not non-diabetic CKD as a substitute for SGLT2i.',
        'E — Incorrect: Stopping RASi and SGLT2i unnecessarily exposes the patient to accelerated CKD progression and cardiovascular events.',
      ],
      pathophysiology:
        'SGLT2 inhibition increases distal sodium-chloride delivery to the macula densa, triggering adenosine-mediated afferent arteriolar vasoconstriction, which lowers intraglomerular capillary pressure and acutely reduces GFR by ~10–25% while slowing long-term nephron loss.',
      clinicalReasoning:
        'Only investigate and withhold SGLT2i/RASi if the eGFR drop exceeds 30%, or if true volume depletion, hypotension, intercurrent sepsis, or hyperkalaemia >5.5–6.0 mmol/L develops. Educate patients on sick-day pauses during dehydrating illness.',
      kdigoRecommendation:
        'KDIGO 2024 CKD recommends SGLT2i for eGFR ≥20 with uACR ≥200 mg/g (1A) and suggests SGLT2i for eGFR 20–45 with uACR <200 mg/g (2B); do not discontinue for an expected reversible eGFR dip <30% or when eGFR falls below 20.',
      europeanAndAmericanGuidelines:
        'UKKA 2024, ERA/ERBP, and KDOQI 2024 US Commentary all concur with continuing SGLT2 inhibitors despite an acute dip <30% and continuing below eGFR 20 until KRT initiation.',
      supportingTrials:
        'EMPA-KIDNEY (NEJM 2023, n=6,609) enrolled down to eGFR 20 mL/min/1.73m² including non-diabetic and low-albuminuria CKD, reducing kidney progression or CV death by 28% (HR 0.72, P<0.001) and halving chronic eGFR slope decline across all albuminuria strata.',
      examPearls: [
        'SGLT2i initiation floor = eGFR ≥20 mL/min/1.73m²; continuation = until dialysis or transplantation.',
        'An acute eGFR dip ≤30% after starting RASi or SGLT2i is expected and does NOT require stopping the drug.',
        'EMPA-KIDNEY uniquely proved chronic eGFR slope benefit even in A1/A2 non-diabetic CKD with eGFR 20–45.',
      ],
      takeHomeMessage:
        'Continue SGLT2 inhibitors and RAS blockade when an asymptomatic reversible acute eGFR dip is <30%, and maintain SGLT2i below eGFR 20 until KRT.',
      references: [
        {
          citation: 'Kidney Disease: Improving Global Outcomes (KDIGO) CKD Work Group. KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int. 2024;105(4S):S117-S314.',
          year: '2024',
          doiOrPmid: 'PMID: 38490803',
          url: 'https://pubmed.ncbi.nlm.nih.gov/38490803/',
        },
        {
          citation: 'The EMPA-KIDNEY Collaborative Group. Empagliflozin in Patients with Chronic Kidney Disease. N Engl J Med. 2023;388(2):117-127.',
          year: '2023',
          doiOrPmid: 'PMID: 36331190',
          url: 'https://pubmed.ncbi.nlm.nih.gov/36331190/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2024 CKD Guideline', 'KDOQI 2024 Commentary'],
    clinicalTrialReferences: ['EMPA-KIDNEY (2023)', 'DAPA-CKD (2020)'],
    lastReviewedDate: '2026-02-15',
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_anaemia_01',
    topic: 'Renal anaemia',
    subtopic: 'Renal anaemia, IV iron ceilings, and HIF-PHIs',
    difficulty: 'Intermediate',
    stem:
      'A 68-year-old man who started thrice-weekly maintenance haemodialysis 4 months ago is reviewed in the anaemia clinic. He is clinically well with no active infection (CRP 4 mg/L) and receives darbepoetin alfa 40 µg weekly. His haemoglobin is 108 g/L, serum ferritin is 420 µg/L, and transferrin saturation (TSAT) is 24%. Under legacy KDIGO 2012 Anaemia criteria, IV iron would have been withheld near ferritin 500 µg/L, whereas modern PIVOTAL-based UKKA 2024 and KDIGO 2026 Anemia in CKD guidelines adopt proactive IV iron in haemodialysis. What is the most appropriate iron strategy?',
    labs: [
      { parameter: 'Haemoglobin', value: '108 g/L', referenceRange: '100–120 g/L (HD target)', flag: 'Normal' },
      { parameter: 'Serum Ferritin', value: '420 µg/L', referenceRange: 'Hold if >700 µg/L (PIVOTAL)', flag: 'Normal' },
      { parameter: 'TSAT', value: '24%', referenceRange: 'Hold if ≥40% (PIVOTAL)', flag: 'Normal' },
      { parameter: 'CRP', value: '4 mg/L', referenceRange: '<5 mg/L', flag: 'Normal' },
    ],
    options: [
      'Withhold IV iron until serum ferritin falls below 200 µg/L or TSAT falls below 20%',
      'Administer proactive IV iron (e.g., iron sucrose 400 mg/month), withholding only if ferritin exceeds 700 µg/L or TSAT reaches ≥40%',
      'Double darbepoetin alfa to raise haemoglobin above 130 g/L for cardiovascular protection',
      'Switch from darbepoetin alfa to oral daprodustat solely to eliminate the need for IV iron',
      'Prescribe oral ferrous sulfate 200 mg three times daily instead of IV iron',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'In maintenance haemodialysis patients without active infection, the landmark PIVOTAL trial (NEJM 2019) proved that proactive high-dose IV iron sucrose (400 mg/month, held only when ferritin >700 µg/L or TSAT ≥40%) significantly reduced the composite of MI, stroke, heart failure hospitalisation, and all-cause death (HR 0.85, P=0.04), lowered ESA doses by 19%, reduced blood transfusions, and did NOT increase infections compared with reactive low-dose iron. Both UKKA 2024 and the updated KDIGO 2026 Anemia in CKD guideline replace the older conservative KDIGO 2012 Anaemia ferritin 500 µg/L ceiling with proactive IV iron up to ferritin 700 µg/L and TSAT 40% in haemodialysis.',
      optionBreakdowns: [
        'A — Incorrect: Reactive low-dose IV iron (waiting until ferritin <200 or TSAT <20%) resulted in higher ESA exposure, more transfusions, and higher cardiovascular/HF events in PIVOTAL.',
        'B — Correct: Proactive IV iron up to ferritin 700 µg/L or TSAT 40% is Grade 1A in UKKA 2024 and adopted in KDIGO 2026 Anemia in CKD.',
        'C — Incorrect: Targeting Hb >130 g/L increases stroke, venous thromboembolism, and mortality (CHOIR, TREAT, Normal Hematocrit Study).',
        'D — Incorrect: HIF-PHIs still require adequate iron stores and are not superior to ESAs for cardiovascular safety (ASCEND-ND/D).',
        'E — Incorrect: Oral iron is poorly absorbed in haemodialysis due to elevated hepcidin and cannot replace dialyser/blood-draw iron losses.',
      ],
      pathophysiology:
        'Chronic inflammation and reduced renal clearance elevate hepcidin in CKD G5D, blocking enteral ferroportin iron absorption while ongoing circuit blood loss (~1–2 g iron/year) causes functional iron deficiency unless replenished intravenously.',
      clinicalReasoning:
        'Before giving IV iron, always exclude active systemic bacteraemia/infection (CRP here is normal at 4 mg/L). Proactive IV iron maintains marrow iron availability, permitting lower ESA doses and avoiding high-ESA thrombotic risk.',
      kdigoRecommendation:
        'While KDIGO 2012 Anaemia suggested cautious iron limits (ferritin ≤500 ng/mL, TSAT ≤30%), KDIGO 2026 Anemia in CKD incorporates PIVOTAL proactive IV iron in haemodialysis (up to ferritin 700 ng/mL and TSAT 40%) and retains injectable ESAs as first-line over HIF-PHIs.',
      europeanAndAmericanGuidelines:
        'UKKA 2024 (Grade 1A) and ERA/ERBP directly endorse the PIVOTAL proactive IV iron protocol in HD and target Hb 100–120 g/L; KDOQI aligns with avoiding Hb >115 g/L and avoiding high ESA doses.',
      supportingTrials:
        'PIVOTAL (NEJM 2019, n=2,141): Proactive vs reactive IV iron HR 0.85 (95% CI 0.73–1.00, P=0.04 for superiority), 19% lower median ESA dose, no increase in infection hospitalisations.',
      examPearls: [
        'PIVOTAL safety ceilings: withhold proactive IV iron if ferritin >700 µg/L OR TSAT ≥40% (or during active systemic infection).',
        'Never intentionally target Hb >130 g/L with ESAs or HIF-PHIs.',
        'KDIGO 2026 updates supersede the legacy KDIGO 2012 Anaemia iron thresholds for haemodialysis.',
      ],
      takeHomeMessage:
        'In stable haemodialysis patients, deliver proactive IV iron per PIVOTAL (hold if ferritin >700 µg/L or TSAT ≥40%) to reduce cardiovascular events and ESA requirements.',
      references: [
        {
          citation: 'KDIGO Anemia Work Group. KDIGO 2026 Clinical Practice Guideline for Anemia in Chronic Kidney Disease. Kidney Int. 2026.',
          year: '2026',
          doiOrPmid: 'PMID: 41485812',
          url: 'https://pubmed.ncbi.nlm.nih.gov/41485812/',
        },
        {
          citation: 'Macdougall IC, White C, Anker SD, et al. Intravenous Iron in Patients Undergoing Maintenance Hemodialysis (PIVOTAL). N Engl J Med. 2019;380(5):447-458.',
          year: '2019',
          doiOrPmid: 'PMID: 30365356',
          url: 'https://pubmed.ncbi.nlm.nih.gov/30365356/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2012 Anaemia (kdigo_anaemia_2012)', 'KDIGO 2026 Anemia in CKD', 'UKKA Anaemia 2024'],
    clinicalTrialReferences: ['PIVOTAL (2019)'],
    lastReviewedDate: '2026-02-15',
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_glom_01',
    topic: 'Membranous nephropathy',
    subtopic: 'Membranous nephropathy',
    difficulty: 'Advanced',
    stem:
      'A 54-year-old man presents with 6 months of progressive nephrotic syndrome despite maximally tolerated ramipril, loop diuretics, and atorvastatin. His eGFR has remained stable at 68 mL/min/1.73m², serum albumin is 21 g/L, and 24-hour urine protein is 8.4 g/day. Serum anti-PLA2R ELISA titre is strongly positive at 185 RU/mL (reference <14 RU/mL). Age-appropriate cancer screening, viral serologies, and ANA are negative. According to KDIGO 2021 Glomerular Diseases guidelines and the MENTOR and STARMEN trials, which statement is most accurate?',
    labs: [
      { parameter: 'eGFR', value: '68 mL/min/1.73m² (stable)', referenceRange: '>60 mL/min/1.73m²', flag: 'Normal' },
      { parameter: '24-h Proteinuria', value: '8.4 g/day', referenceRange: '<0.15 g/day', flag: 'Critical' },
      { parameter: 'Serum Albumin', value: '21 g/L', referenceRange: '35–50 g/L', flag: 'Low' },
      { parameter: 'Serum Anti-PLA2R ELISA', value: '185 RU/mL', referenceRange: '<14 RU/mL', flag: 'Critical' },
    ],
    options: [
      'A kidney biopsy is mandatory before starting therapy even with normal/stable eGFR and high-titre anti-PLA2R antibodies',
      'High-titre anti-PLA2R (>50–150 RU/mL) with persistent proteinuria >8 g/day classifies him as high-risk primary MN warranting immunosuppressive therapy (e.g., rituximab or cyclophosphamide + steroid) plus VTE risk assessment',
      'Ciclosporin monotherapy for 12 months is superior to rituximab for sustained 24-month remission',
      'Continue supportive care alone for another 12 months because spontaneous remission exceeds 70% when anti-PLA2R is >150 RU/mL',
      'Start high-dose oral prednisolone monotherapy (1 mg/kg/day) for 6 months',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Under KDIGO 2021 Glomerular Diseases guidelines, a kidney biopsy is NOT required to diagnose primary membranous nephropathy in a patient with nephrotic syndrome, positive anti-PLA2R antibodies, normal/preserved eGFR, and no atypical features (such as haematuria, diabetes, or systemic disease). Persistent proteinuria >8 g/day for 6 months with high-titre anti-PLA2R (>50–150 RU/mL) places him in the high-risk tier, where spontaneous remission is unlikely and immunosuppressive therapy (rituximab, cyclophosphamide + glucocorticoids, or CNI + rituximab) plus prophylactic anticoagulation evaluation (serum albumin <20–25 g/L) is indicated.',
      optionBreakdowns: [
        'A — Incorrect: KDIGO 2021 Practice Point allows non-invasive diagnosis of PLA2R-associated MN without biopsy when eGFR is normal and no secondary/atypical features exist.',
        'B — Correct: High-risk MN (proteinuria >8 g/day >6 months, high anti-PLA2R >50–150 RU/mL, low albumin) requires immunosuppression (rituximab per MENTOR or steroid–cyclophosphamide per STARMEN) and venous thromboembolism prophylaxis assessment.',
        'C — Incorrect: In MENTOR (NEJM 2019), rituximab achieved markedly superior 24-month remission compared with ciclosporin monotherapy (60% vs 20%, P<0.001) because CNI withdrawal triggers frequent relapse.',
        'D — Incorrect: High anti-PLA2R titres (>150 RU/mL) predict low spontaneous remission (<15%) and progressive kidney risk.',
        'E — Incorrect: Glucocorticoid monotherapy is ineffective in primary membranous nephropathy and is explicitly not recommended by KDIGO.',
      ],
      pathophysiology:
        'Circulating IgG4 autoantibodies against the podocyte M-type phospholipase A2 receptor (PLA2R) form in situ subepithelial immune complexes, activating complement (C5b-9) and causing podocyte injury, basement membrane spikes, and heavy proteinuria.',
      clinicalReasoning:
        'Monitor anti-PLA2R titres at 3 and 6 months after therapy: immunological remission (disappearance of anti-PLA2R) precedes clinical proteinuria remission by several months and guides repeat rituximab dosing. Also calculate bleeding vs VTE risk when serum albumin <20–25 g/L.',
      kdigoRecommendation:
        'KDIGO 2021 GD stratifies MN into low, moderate, high, and very-high risk. Use rituximab or cyclophosphamide + glucocorticoids (or CNI + rituximab) for moderate/high risk; reserve cyclophosphamide + glucocorticoids as first choice for very-high-risk MN (life-threatening nephrotic syndrome or rapid eGFR decline).',
      europeanAndAmericanGuidelines:
        'Both European (ERA Immunonephrology Working Group) and US KDOQI commentaries endorse non-invasive anti-PLA2R diagnosis in typical preserved-eGFR cases and favour rituximab or modified Ponticelli over CNI monotherapy.',
      supportingTrials:
        'MENTOR (NEJM 2019): 24-month remission 60% rituximab vs 20% ciclosporin (P<0.001). STARMEN (KI 2021): 24-month remission 83.7% steroid–cyclophosphamide vs 58.1% sequential tacrolimus–rituximab.',
      examPearls: [
        'Biopsy is not mandatory in anti-PLA2R-positive nephrotic syndrome with stable normal eGFR and no atypical features.',
        'Immunological remission (anti-PLA2R clearance) precedes proteinuria remission by months.',
        'Glucocorticoid monotherapy is ineffective in primary MN; CNI monotherapy has high relapse rates.',
      ],
      takeHomeMessage:
        'High-risk anti-PLA2R-positive membranous nephropathy warrants rituximab or cyclophosphamide-based immunosuppression (never steroid monotherapy) plus VTE risk evaluation.',
      references: [
        {
          citation: 'Kidney Disease: Improving Global Outcomes (KDIGO) Glomerular Diseases Work Group. KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases. Kidney Int. 2021;100(4S):S1-S276.',
          year: '2021',
          doiOrPmid: 'PMID: 34556256',
          url: 'https://pubmed.ncbi.nlm.nih.gov/34556256/',
        },
        {
          citation: 'Fervenza FC, Appel GB, Barbour SJ, et al. Rituximab or Cyclosporine in the Treatment of Membranous Nephropathy (MENTOR). N Engl J Med. 2019;381(1):36-46.',
          year: '2019',
          doiOrPmid: 'PMID: 31269364',
          url: 'https://pubmed.ncbi.nlm.nih.gov/31269364/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2021 Glomerular Diseases Guideline'],
    clinicalTrialReferences: ['MENTOR (2019)', 'STARMEN (2021)'],
    lastReviewedDate: '2026-02-15',
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_ln_01',
    topic: 'Lupus nephritis',
    subtopic: 'Lupus nephritis',
    difficulty: 'Advanced',
    stem:
      'A 29-year-old woman with systemic lupus erythematosus presents with frothy urine, periorbital oedema, and hypertension (BP 146/90 mmHg). Kidney biopsy reveals ISN/RPS Class IV-G (A) diffuse proliferative lupus nephritis with activity index 11/24, chronicity index 2/12, full-house immunofluorescence, and subendothelial wire-loop deposits. Her eGFR is 74 mL/min/1.73m², uPCR is 4.2 g/g (420 mg/mmol), anti-dsDNA is high, and C3/C4 are markedly depressed. She wishes to preserve fertility and has no contraindications to biologics or CNIs. According to KDIGO 2024 Lupus Nephritis guidelines, which induction regimen is most appropriate?',
    labs: [
      { parameter: 'eGFR', value: '74 mL/min/1.73m²', referenceRange: '>90 mL/min/1.73m²', flag: 'Low' },
      { parameter: 'uPCR', value: '4.2 g/g (420 mg/mmol)', referenceRange: '<0.15 g/g', flag: 'Critical' },
      { parameter: 'Complement C3 / C4', value: '0.42 / 0.05 g/L', referenceRange: '0.9–1.8 / 0.1–0.4 g/L', flag: 'Low' },
      { parameter: 'Biopsy Class', value: 'Class IV (A), AI 11, CI 2', referenceRange: 'Normal', flag: 'Critical' },
    ],
    options: [
      'High-dose IV cyclophosphamide (NIH regimen 0.75–1.0 g/m² monthly × 6) plus high-dose oral prednisolone 1 mg/kg/day for 12 weeks',
      'Hydroxychloroquine plus glucocorticoids (IV methylprednisolone pulses followed by reduced-dose taper) combined with mycophenolate mofetil PLUS either belimumab or voclosporin (triple therapy)',
      'Voclosporin monotherapy without glucocorticoids or mycophenolate mofetil',
      'Azathioprine plus low-dose oral prednisolone as first-line induction for Class IV lupus nephritis',
      'Rituximab monotherapy without background glucocorticoids or antimetabolite',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'KDIGO 2024 Lupus Nephritis guidelines mandate universal hydroxychloroquine (unless contraindicated) and endorse four first-line Grade 1B induction options for active Class III/IV (± V) LN: (1) MPAA/MMF + glucocorticoids, (2) low-dose IV cyclophosphamide (Euro-Lupus) + glucocorticoids, (3) upfront triple therapy with belimumab + MPAA (or low-dose CYC) + glucocorticoids (BLISS-LN), or (4) upfront triple therapy with a CNI (voclosporin per AURORA 1, or tacrolimus) + MPAA + reduced-dose glucocorticoids. In a young woman with nephrotic-range proteinuria (uPCR 4.2 g/g) and preserved eGFR (>45 mL/min/1.73m²) who wishes to preserve fertility, MMF + reduced-dose glucocorticoid + voclosporin (rapid antiproteinuric effect) or belimumab (flare/eGFR protection) is ideal.',
      optionBreakdowns: [
        'A — Incorrect: High-dose NIH cyclophosphamide carries substantial premature ovarian failure risk and is avoided when fertility preservation is desired; high-dose prolonged steroids also cause excess toxicity.',
        'B — Correct: Combines universal hydroxychloroquine, reduced-dose glucocorticoid taper, and upfront triple therapy (MMF + voclosporin or belimumab), directly supported by AURORA 1, BLISS-LN, and KDIGO 2024.',
        'C — Incorrect: Voclosporin must always be co-administered with MMF and tapered glucocorticoids.',
        'D — Incorrect: Azathioprine is a maintenance option (especially in pregnancy), NOT a first-line induction agent for active proliferative Class IV LN.',
        'E — Incorrect: Rituximab monotherapy failed in LUNAR; note that Type II anti-CD20 obinutuzumab recently succeeded as add-on therapy to MMF + steroids in REGENCY (2025).',
      ],
      pathophysiology:
        'Immune-complex deposition in subendothelial and mesangial zones activates classical complement (C1q, C3, C4 depletion) and recruits neutrophils/macrophages, producing endocapillary hypercellularity, wire-loop lesions, and cellular crescents.',
      clinicalReasoning:
        'Check eGFR before voclosporin (avoid initiating if eGFR ≤45 mL/min/1.73m² per AURORA 1). Belimumab can be combined with MMF or low-dose CYC across eGFR ranges and reduces renal flares and eGFR decline. Target uPCR reduction ≥25% by 3 months, ≥50% by 6 months, and <0.5–0.7 g/g by 12 months.',
      kdigoRecommendation:
        'KDIGO 2024 LN (1B): Treat active Class III/IV LN with glucocorticoids (reduced-dose taper) plus MPAA, low-dose IV CYC, belimumab + MPAA/CYC, or CNI (voclosporin/tacrolimus) + MPAA, alongside universal hydroxychloroquine.',
      europeanAndAmericanGuidelines:
        'EULAR/ERA 2023–2024 and ACR 2024 LN guidelines strongly support early/upfront triple therapy (belimumab or voclosporin) and rapid steroid tapering to ≤5 mg/day by 3–6 months.',
      supportingTrials:
        'BLISS-LN (NEJM 2020): Belimumab improved PERR (43% vs 32%, OR 1.6, P=0.03) and reduced renal events/death (HR 0.51). AURORA 1 (Lancet 2021): Voclosporin doubled CRR at 52 weeks (41% vs 23%, OR 2.65, P<0.0001). REGENCY (NEJM 2025): Obinutuzumab add-on improved week-76 CRR (46.4% vs 33.1%, P=0.02).',
      examPearls: [
        'Always prescribe hydroxychloroquine in all SLE/LN patients unless contraindicated (reduces flares, thrombosis, and mortality).',
        'Voclosporin is especially attractive in preserved eGFR (>45 mL/min/1.73m²) with heavy nephrotic-range proteinuria.',
        'MMF, cyclophosphamide, and voclosporin/belimumab must be switched to pregnancy-safe agents (azathioprine/tacrolimus) before conception.',
      ],
      takeHomeMessage:
        'Active Class III/IV lupus nephritis with preserved eGFR and nephrotic proteinuria is optimally managed with hydroxychloroquine, reduced-dose steroids, and upfront MMF-based triple therapy (voclosporin or belimumab).',
      references: [
        {
          citation: 'Kidney Disease: Improving Global Outcomes (KDIGO) Lupus Nephritis Work Group. KDIGO 2024 Clinical Practice Guideline for the Management of Lupus Nephritis. Kidney Int. 2024;105(1S):S1-S69.',
          year: '2024',
          doiOrPmid: 'PMID: 38182286',
          url: 'https://pubmed.ncbi.nlm.nih.gov/38182286/',
        },
        {
          citation: 'Rovin BH, Teng YKO, Ginzler EM, et al. Efficacy and safety of voclosporin versus placebo for lupus nephritis (AURORA 1). Lancet. 2021;397(10289):2070-2080.',
          year: '2021',
          doiOrPmid: 'PMID: 33971155',
          url: 'https://pubmed.ncbi.nlm.nih.gov/33971155/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2024 Lupus Nephritis Guideline', 'EULAR/ERA 2023 LN Recommendations'],
    clinicalTrialReferences: ['BLISS-LN (2020)', 'AURORA 1 (2021)', 'REGENCY (2025)'],
    lastReviewedDate: '2026-02-15',
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_aav_01',
    topic: 'ANCA-associated vasculitis',
    subtopic: 'ANCA-associated vasculitis',
    difficulty: 'Advanced',
    stem:
      'A 64-year-old man with poorly controlled type 2 diabetes (HbA1c 78 mmol/mol), obesity (BMI 36 kg/m²), and prior steroid-induced psychosis presents with newly diagnosed PR3-ANCA-positive granulomatosis with polyangiitis (GPA) and pauci-immune crescentic glomerulonephritis. His serum creatinine is 220 µmol/L (2.49 mg/dL; eGFR 26 mL/min/1.73m²), urine shows 3+ blood with dysmorphic RBCs, and chest CT shows small non-haemorrhagic pulmonary nodules without diffuse alveolar haemorrhage. Anti-GBM antibodies are negative. Based on the KDIGO 2024 ANCA-Associated Vasculitis Guideline, PEXIVAS, and ADVOCATE, what is the best induction strategy?',
    labs: [
      { parameter: 'Serum Creatinine', value: '220 µmol/L (2.49 mg/dL)', referenceRange: '60–110 µmol/L', flag: 'High' },
      { parameter: 'eGFR', value: '26 mL/min/1.73m²', referenceRange: '>60 mL/min/1.73m²', flag: 'Low' },
      { parameter: 'PR3-ANCA', value: '142 IU/mL', referenceRange: '<2.0 IU/mL', flag: 'Critical' },
      { parameter: 'Anti-GBM Antibody', value: 'Negative', referenceRange: 'Negative', flag: 'Normal' },
    ],
    options: [
      'Plasma exchange (7 sessions) plus cyclophosphamide and standard high-dose oral prednisolone taper',
      'Rituximab induction combined with oral avacopan (C5a receptor antagonist) as an alternative to systemic glucocorticoids, without routine plasma exchange',
      'Oral methotrexate plus high-dose prednisolone because creatinine is below 300 µmol/L',
      'Azathioprine plus low-dose prednisolone induction to minimise metabolic toxicity',
      'Mycophenolate mofetil monotherapy with monthly IV immunoglobulin',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'KDIGO 2024 AAV Guideline recommends rituximab (or cyclophosphamide) for organ-threatening AAV induction, with rituximab preferred in PR3-ANCA disease and relapsing disease. In patients at high risk of glucocorticoid toxicity (uncontrolled diabetes, obesity, steroid psychosis) and/or low baseline eGFR (<30 mL/min/1.73m²), KDIGO 2024 incorporates avacopan (30 mg twice daily, based on ADVOCATE) as an effective steroid-replacing alternative alongside rituximab or cyclophosphamide. Plasma exchange is NOT routinely indicated here because serum creatinine is <300 µmol/L (<3.4 mg/dL), he is not dialysis-dependent, and anti-GBM antibodies are negative (PEXIVAS).',
      optionBreakdowns: [
        'A — Incorrect: PEXIVAS proved no mortality/ESKD benefit from routine plasma exchange across all severe AAV (HR 0.86, P=0.27), and standard-dose steroids increased serious infections vs reduced-dose tapering (IRR 0.69).',
        'B — Correct: Rituximab + avacopan directly addresses both PR3-ANCA vasculitis and severe glucocorticoid toxicity risk while promoting greater eGFR recovery (ADVOCATE), and appropriately omits PLEX at SCr 220 µmol/L.',
        'C — Incorrect: Methotrexate is contraindicated in organ-threatening renal AAV and at eGFR <30 mL/min/1.73m².',
        'D — Incorrect: Azathioprine is a maintenance agent, never appropriate for inducing remission in crescentic glomerulonephritis.',
        'E — Incorrect: MMF is inferior for severe renal/PR3-ANCA induction and has high relapse risk.',
      ],
      pathophysiology:
        'PR3-ANCA primes neutrophils that activate the alternative complement pathway, generating C5a; C5a binds neutrophil C5aR1 (CD88) creating an amplification loop driving necrotising pauci-immune crescentic vasculitis. Avacopan selectively blocks C5aR1 without impairing C5b-9 membrane attack complex defence.',
      clinicalReasoning:
        'Check baseline and serial liver function tests when prescribing avacopan (risk of drug-induced transaminitis). Always give PJP prophylaxis (co-trimoxazole) during rituximab/cyclophosphamide induction and plan rituximab maintenance (MAINRITSAN) for 18–48 months, especially in relapse-prone PR3-ANCA disease.',
      kdigoRecommendation:
        'KDIGO 2024 AAV (1B): Induce with glucocorticoids (PEXIVAS reduced-dose taper) OR avacopan plus rituximab or cyclophosphamide; consider PLEX only for SCr >300 µmol/L (>3.4 mg/dL), dialysis-requiring AKI, or concurrent anti-GBM disease.',
      europeanAndAmericanGuidelines:
        'EULAR 2022/2024 and ERA guidelines similarly endorse rituximab + avacopan in high steroid-toxicity risk and restrict PLEX to SCr >300 µmol/L.',
      supportingTrials:
        'ADVOCATE (NEJM 2021): Avacopan achieved superior week-52 sustained remission (65.7% vs 54.9%, P=0.007), lower Glucocorticoid Toxicity Index scores, and +13.7 vs +8.2 mL/min/1.73m² eGFR gain in baseline eGFR <30. PEXIVAS (NEJM 2020): Reduced-dose steroid taper lowered 1-year serious infections (IRR 0.69).',
      examPearls: [
        'KDIGO 2024 PLEX threshold in AAV: consider only if SCr >300 µmol/L (>3.4 mg/dL), dialysis-requiring AKI, or double-positive anti-GBM.',
        'Avacopan blocks C5aR1 (not C5) and showed the largest eGFR recovery advantage in patients with baseline eGFR <30 mL/min/1.73m².',
        'PR3-ANCA carries a significantly higher relapse rate than MPO-ANCA; rituximab is preferred for both relapsing induction and maintenance.',
      ],
      takeHomeMessage:
        'In PR3-ANCA renal vasculitis with high steroid-toxicity risk and SCr <300 µmol/L, induce with rituximab plus avacopan and omit routine plasma exchange.',
      references: [
        {
          citation: 'Kidney Disease: Improving Global Outcomes (KDIGO) ANCA Vasculitis Work Group. KDIGO 2024 Clinical Practice Guideline for the Management of Antineutrophil Cytoplasmic Antibody (ANCA)–Associated Vasculitis. Kidney Int. 2024;105(3S):S71-S116.',
          year: '2024',
          doiOrPmid: 'PMID: 38388102',
          url: 'https://pubmed.ncbi.nlm.nih.gov/38388102/',
        },
        {
          citation: 'Jayne DRW, Merkel PA, Schall TJ, Bekker P; ADVOCATE Study Group. Avacopan for the Treatment of ANCA-Associated Vasculitis. N Engl J Med. 2021;384(7):599-609.',
          year: '2021',
          doiOrPmid: 'PMID: 33596356',
          url: 'https://pubmed.ncbi.nlm.nih.gov/33596356/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2024 AAV Guideline', 'EULAR/ERA AAV Recommendations'],
    clinicalTrialReferences: ['ADVOCATE (2021)', 'PEXIVAS (2020)'],
    lastReviewedDate: '2026-02-15',
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_iga_01',
    topic: 'IgA nephropathy',
    subtopic: 'IgA nephropathy',
    difficulty: 'Expert / Consultant',
    stem:
      'A 36-year-old man has biopsy-proven primary IgA nephropathy (Oxford M1 E1 S1 T0 C0). Despite 3 months of maximally tolerated losartan 100 mg daily, BP 118/74 mmHg, and dietary sodium restriction (<2 g/day), his proteinuria remains 0.85 g/day (uPCR 85 mg/mmol) with persistent microscopic haematuria and an eGFR of 58 mL/min/1.73m² (declining by 4.5 mL/min/1.73m² over the past year). According to the KDIGO 2025 IgA Nephropathy Guideline, what is the most appropriate management strategy?',
    labs: [
      { parameter: 'eGFR', value: '58 mL/min/1.73m² (slope −4.5/yr)', referenceRange: '>90 mL/min/1.73m²', flag: 'Low' },
      { parameter: '24-h Proteinuria', value: '0.85 g/day', referenceRange: '<0.15 g/day', flag: 'High' },
      { parameter: 'Oxford MEST-C Score', value: 'M1 E1 S1 T0 C0', referenceRange: 'M0 E0 S0 T0 C0', flag: 'High' },
      { parameter: 'Blood Pressure', value: '118/74 mmHg', referenceRange: '<120/80 mmHg', flag: 'Normal' },
    ],
    options: [
      'Reassure and continue losartan monotherapy because KDIGO only escalates therapy when proteinuria exceeds 1.0 g/day',
      'Simultaneously intensify nephron-protective therapy (e.g., add an SGLT2 inhibitor or transition losartan to sparsentan) AND initiate IgA-depleting immunomodulatory therapy (e.g., 9-month targeted-release budesonide [Nefecon] or reduced-dose methylprednisolone with PJP prophylaxis) aiming for proteinuria <0.5 g/day (ideally <0.3 g/day)',
      'Initiate oral cyclophosphamide plus IV methylprednisolone pulses because E1 is present on biopsy',
      'Start rituximab 1,000 mg × 2 doses as first-line disease-modifying therapy for non-crescentic IgAN',
      'Add azathioprine to losartan to halt eGFR decline',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'A landmark paradigm shift in the KDIGO 2025 IgA Nephropathy Guideline is lowering the risk-based treatment threshold from 0.75–1.0 g/day down to persistent proteinuria ≥0.5 g/day (targeting <0.5 g/day, ideally <0.3 g/day) and advocating simultaneous targeting of BOTH pathways of progression: (1) generic CKD nephron loss (RASi or dual endothelin-angiotensin receptor antagonist sparsentan [PROTECT] + SGLT2i [DAPA-CKD/EMPA-KIDNEY]) AND (2) IgAN-specific pathogenic Gd-IgA1 production (9-month targeted-release budesonide [NefIgArd] or reduced-dose systemic glucocorticoids with PJP prophylaxis [TESTING]).',
      optionBreakdowns: [
        'A — Incorrect: Waiting for proteinuria >1.0 g/day reflects outdated KDIGO 2012/2021 practice; registry data (RaDaR) showed substantial lifetime kidney failure risk even at 0.5–1.0 g/day.',
        'B — Correct: Directly reflects the KDIGO 2025 dual-pathway strategy for patients at risk of progressive kidney function loss (proteinuria ≥0.5 g/day) aiming for <0.5 g/day (ideally <0.3 g/day) and eGFR slope <1 mL/min/1.73m²/year.',
        'C — Incorrect: Cyclophosphamide is reserved for rapidly progressive crescentic IgAN (>50% crescents with rapid eGFR loss), not stable M1E1S1T0C0 disease.',
        'D — Incorrect: Rituximab failed to reduce Gd-IgA1, proteinuria, or eGFR loss in a dedicated RCT (Lafayette et al., JASN 2017) and is not recommended in IgAN.',
        'E — Incorrect: Azathioprine has no proven benefit in primary IgA nephropathy and is not recommended by KDIGO.',
      ],
      pathophysiology:
        'IgAN follows a four-hit model: mucosal gut-associated lymphoid tissue (Peyer patches) produces galactose-deficient IgA1 (Gd-IgA1), anti-glycan autoantibodies bind Gd-IgA1, circulating immune complexes deposit in the mesangium, and complement/cytokine activation drives mesangial proliferation and secondary nephron hyperfiltration.',
      clinicalReasoning:
        'Notice that MEST-C score alone is not a rigid trigger for cyclophosphamide, but active proteinuria ≥0.5 g/day with progressive eGFR loss (−4.5 mL/min/yr) requires both haemodynamic/nephron protection and mucosal/systemic IgA-targeted therapy.',
      kdigoRecommendation:
        'KDIGO 2025 IgAN/IgAV Guideline recommends targeting proteinuria <0.5 g/day (ideally <0.3 g/day) and eGFR decline <1 mL/min/1.73m²/year via simultaneous supportive (RASi/sparsentan + SGLT2i) and IgAN-specific (Nefecon 9 months or reduced-dose TESTING steroids + PJP prophylaxis) therapy.',
      europeanAndAmericanGuidelines:
        'EMA and US FDA have both granted full approval to targeted-release budesonide (Nefecon) and sparsentan based on NefIgArd and PROTECT 2-year eGFR outcomes.',
      supportingTrials:
        'NefIgArd (Lancet 2023): 9 months of Nefecon preserved 2-year eGFR by +5.05 mL/min/1.73m² vs placebo (P<0.0001). PROTECT (Lancet 2023): Sparsentan lowered proteinuria by 40% vs irbesartan with slower chronic eGFR slope. TESTING (JAMA 2022): Reduced-dose methylprednisolone (0.4 mg/kg/day) + PJP prophylaxis reduced kidney failure/40% eGFR decline (HR 0.27) with markedly fewer serious infections than full-dose steroids.',
      examPearls: [
        'KDIGO 2025 lowered the IgAN treatment threshold to proteinuria ≥0.5 g/day (target <0.5, ideally <0.3 g/day).',
        'Do NOT combine sparsentan with an ACEi or ARB (sparsentan already blocks AT1 receptors).',
        'Rituximab and azathioprine are NOT recommended for primary IgA nephropathy.',
      ],
      takeHomeMessage:
        'KDIGO 2025 treats progressive IgAN at proteinuria ≥0.5 g/day with simultaneous dual-pathway therapy targeting both nephron loss (RASi/sparsentan + SGLT2i) and pathogenic Gd-IgA1 (Nefecon or reduced-dose steroids + PJP prophylaxis).',
      references: [
        {
          citation: 'Kidney Disease: Improving Global Outcomes (KDIGO) IgAN and IgAV Work Group. KDIGO 2025 Clinical Practice Guideline for the Management of Immunoglobulin A Nephropathy (IgAN) and Immunoglobulin A Vasculitis (IgAV). Kidney Int. 2025;108(4S).',
          year: '2025',
          doiOrPmid: 'PMID: 40975564',
          url: 'https://pubmed.ncbi.nlm.nih.gov/40975564/',
        },
        {
          citation: 'Lafayette R, Kristensen J, Stone A, et al. Efficacy and safety of a targeted-release formulation of budesonide in patients with primary IgA nephropathy (NefIgArd). Lancet. 2023;402(10405):859-870.',
          year: '2023',
          doiOrPmid: 'PMID: 37591292',
          url: 'https://pubmed.ncbi.nlm.nih.gov/37591292/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2025 IgA Nephropathy Guideline'],
    clinicalTrialReferences: ['NefIgArd (2023)', 'PROTECT (2023)', 'TESTING (2022)'],
    lastReviewedDate: '2026-02-15',
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_hd_01',
    topic: 'Haemodialysis',
    subtopic: 'High-volume online haemodiafiltration (CONVINCE)',
    difficulty: 'Intermediate',
    stem:
      'A 61-year-old man on thrice-weekly maintenance high-flux haemodialysis for 14 months has a well-functioning left radiocephalic AV fistula sustaining blood flow rates of 380–400 mL/min, delivered spKt/V of 1.48, and no active cardiovascular disease. His dialysis unit has ultrapure dialysate capability and discusses transitioning him to post-dilution online haemodiafiltration (HDF). Based on the CONVINCE randomised controlled trial and ERA/ERBP guidance, which parameter is essential to realise the demonstrated all-cause mortality benefit of HDF over high-flux HD?',
    labs: [
      { parameter: 'Delivered spKt/V', value: '1.48', referenceRange: '≥1.20', flag: 'Normal' },
      { parameter: 'Access Blood Flow (Qb)', value: '380–400 mL/min', referenceRange: '≥350 mL/min for HV-HDF', flag: 'Normal' },
      { parameter: 'Serum Beta-2 Microglobulin', value: '28 mg/L', referenceRange: '<2.5 mg/L', flag: 'High' },
    ],
    options: [
      'Maintaining a target post-dilution convection volume of at least 23 L per session',
      'Targeting a delivered spKt/V of at least 1.80 regardless of convection volume',
      'Using pre-dilution HDF with a convection volume of 10 L per session',
      'Switching from a high-flux dialyser to a low-flux dialyser to prevent albumin loss',
      'Reducing treatment time from 4 hours to 3 hours once online HDF begins',
    ],
    correctIndex: 0,
    explanation: {
      correctRationale:
        'In the multinational CONVINCE RCT (NEJM 2023, n=1,360), high-volume post-dilution online HDF targeting a convection volume of ≥23 L per session (mean achieved 25.3 L/session) reduced all-cause mortality by 23% compared with high-flux HD (17.3% vs 21.9%; HR 0.77, 95% CI 0.65–0.93; P=0.005). Prior pooled individual-patient data (ESHOL, CONTRAST, Turkish HDF) likewise demonstrated that survival benefit is convection-volume-dependent and requires ≥23 L/session in post-dilution mode.',
      optionBreakdowns: [
        'A — Correct: Achieving a high post-dilution convection volume (≥23 L/session) is the defining dose requirement proven in CONVINCE.',
        'B — Incorrect: HEMO (NEJM 2002) proved that increasing thrice-weekly urea spKt/V above ~1.3–1.4 does not improve survival.',
        'C — Incorrect: Low convection volumes (<15–20 L) fail to confer middle-molecule clearance or mortality advantages, and pre-dilution halves effective solute clearance for a given volume.',
        'D — Incorrect: HDF strictly requires high-flux, high-permeability dialysers and ultrapure water.',
        'E — Incorrect: Shortening session time impairs both convection volume attainment and haemodynamic/ultrafiltration tolerance.',
      ],
      pathophysiology:
        'High-volume convective transport removes middle- and larger-molecular-weight uraemic toxins (e.g., beta-2 microglobulin, inflammatory cytokines, FGF-23) far more efficiently than diffusion-dominant HD, improving endothelial stability and immune competence.',
      clinicalReasoning:
        'Verify three prerequisites before prescribing high-volume post-dilution HDF: (1) ultrapure dialysate/substitution fluid meeting ISO standards, (2) reliable vascular access supporting Qb ≥350–400 mL/min, and (3) monitoring transmembrane pressure/haemoconcentration (filtration fraction typically ≤25–30%).',
      kdigoRecommendation:
        'KDIGO dialysis controversies recognise high-volume HDF as an effective modality where ultrapure water infrastructure and high access flows allow ≥23 L/session.',
      europeanAndAmericanGuidelines:
        'ERA/ERBP 2024 guidance actively supports high-volume post-dilution online HDF (≥23 L/session) for eligible maintenance HD patients; US adoption remains constrained by regulatory/infrastructure factors despite CONVINCE.',
      supportingTrials:
        'CONVINCE (NEJM 2023): HR 0.77 (P=0.005) for all-cause mortality; benefit was most pronounced in patients without pre-existing CVD or diabetes and for infection-related mortality.',
      examPearls: [
        'CONVINCE magic number: ≥23 L/session post-dilution convection volume (mean achieved ~25.3 L).',
        'HEMO proved pushing small-solute spKt/V >1.4 gives no survival benefit — CONVINCE showed convective middle-molecule clearance DOES.',
        'High-volume HDF requires ultrapure dialysate and robust vascular access flow (Qb ≥350 mL/min).',
      ],
      takeHomeMessage:
        'To achieve the CONVINCE survival benefit of post-dilution online HDF over high-flux HD, consistently deliver ≥23 L of convection volume per session.',
      references: [
        {
          citation: 'Blankestijn PJ, Vernooij RWM, Hockham C, et al. Effect of Hemodiafiltration or Hemodialysis on Mortality in Kidney Failure (CONVINCE). N Engl J Med. 2023;389(8):700-709.',
          year: '2023',
          doiOrPmid: 'PMID: 37326323',
          url: 'https://pubmed.ncbi.nlm.nih.gov/37326323/',
        },
      ],
    },
    guidelineReferences: ['ERA / ERBP 2024 HDF Guidance', 'KDOQI HD Adequacy'],
    clinicalTrialReferences: ['CONVINCE (2023)', 'HEMO (2002)'],
    lastReviewedDate: '2026-02-15',
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_hd_02',
    topic: 'Haemodialysis',
    subtopic: 'Intradialytic hypotension, disequilibrium, and dialyser reactions',
    difficulty: 'Advanced',
    stem:
      'A dialysis network medical director proposes implementing a mandatory unit-wide policy lowering dialysate temperature to 0.5°C below each patient’s pre-dialysis body temperature (minimum 35.5°C) for ALL maintenance haemodialysis patients in order to reduce cardiovascular mortality and intradialytic hypotension. Based on the pragmatic cluster-randomised MyTEMP trial (Lancet 2022), which conclusion is most accurate?',
    labs: [
      { parameter: 'Standard Dialysate Temp', value: '36.5°C', referenceRange: '36.5°C standard', flag: 'Normal' },
      { parameter: 'Personalised Cooler Temp', value: '0.5–0.9°C below body temp (min 35.5°C)', referenceRange: 'Intervention arm', flag: 'Normal' },
    ],
    options: [
      'A unit-wide personalised cooler dialysate policy reduced cardiovascular death and hospitalisation by 25% with zero patient discomfort',
      'A unit-wide personalised cooler dialysate policy did NOT reduce cardiovascular death or major cardiovascular hospitalisations (HR 1.00) and significantly increased patient-reported discomfort from feeling cold',
      'Cooler dialysate increased cardiovascular mortality by 30% due to coronary vasospasm and is strictly contraindicated even in patients with refractory intradialytic hypotension',
      'Cooler dialysate eliminated intradialytic hypotension completely, cutting systolic BP drops by >15 mmHg across all sessions',
      'Cooler dialysate lowered serum potassium clearance by 40% during 4-hour dialysis sessions',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'In the landmark cluster-randomised MyTEMP trial (Lancet 2022, 84 Canadian dialysis centres, 15,413 patients, >4.3 million HD sessions), centre-wide personalised cooler dialysate (0.5–0.9°C below pre-dialysis body temperature, minimum 35.5°C) vs standard 36.5°C dialysate showed NO reduction in the primary composite outcome of cardiovascular death or hospital admission for MI, ischaemic stroke, or heart failure (21.4% vs 22.4%; adjusted HR 1.00, 95% CI 0.89–1.11; P=0.93), only a tiny 1.5 mmHg difference in intradialytic SBP drop, and significantly MORE patient discomfort from feeling uncomfortably cold (OR 1.60).',
      optionBreakdowns: [
        'A — Incorrect: MyTEMP found a completely neutral primary cardiovascular outcome (HR 1.00, P=0.93) and higher patient thermal discomfort.',
        'B — Correct: Accurately reflects MyTEMP — universal centre-wide cooler dialysate should NOT be mandated for all HD patients, though individualised trial of cooler dialysate remains an option for symptomatic refractory intradialytic hypotension.',
        'C — Incorrect: Cooler dialysate did not increase mortality (HR 1.00) and is not contraindicated for selected patients with recurrent symptomatic IDH.',
        'D — Incorrect: The mean difference in intradialytic systolic BP decline was negligible (−1.5 mmHg) and clinically modest.',
        'E — Incorrect: Dialysate temperature does not reduce potassium clearance by 40%.',
      ],
      pathophysiology:
        'Mildly cooler dialysate promotes peripheral vasoconstriction and blunts thermal vasodilation during ultrafiltration, which can help selected patients prone to IDH, but routine universal cooling fails to prevent major cardiovascular events while causing shivering/cold discomfort.',
      clinicalReasoning:
        'Manage recurrent intradialytic hypotension first by reassessing true dry weight, limiting ultrafiltration rates (<10–13 mL/kg/h) via sodium restriction or longer/more frequent sessions, avoiding intradialytic meals, reviewing antihypertensives, and selectively trialling cooler dialysate only if tolerated.',
      kdigoRecommendation:
        'KDIGO haemodialysis blood pressure/volume guidance prioritises dry-weight optimisation, sodium restriction, and limiting ultrafiltration rate over blanket dialysate cooling.',
      europeanAndAmericanGuidelines:
        'Post-MyTEMP European (ERA) and North American commentaries advise against universal centre-wide cooler dialysate policies, reserving individualised cooling for symptomatic IDH after volume/UFR optimisation.',
      supportingTrials:
        'MyTEMP (Lancet 2022, n=15,413 across 84 centres): Primary CV composite HR 1.00 (95% CI 0.89–1.11, P=0.93); cold discomfort significantly higher in personalised cooler dialysate centres.',
      examPearls: [
        'MyTEMP (Lancet 2022): Universal personalised cooler dialysate = HR 1.00 for CV death/hospitalisation + worse cold discomfort.',
        'Ultrafiltration rate >10–13 mL/kg/h is a stronger modifiable driver of myocardial stunning and IDH.',
        'Individualised cooler dialysate can still be trialled selectively for refractory symptomatic IDH if the patient tolerates it.',
      ],
      takeHomeMessage:
        'Do not mandate universal cooler dialysate for all haemodialysis patients: MyTEMP showed no cardiovascular benefit (HR 1.00) and increased cold discomfort.',
      references: [
        {
          citation: 'MyTEMP writing committee (Garg AX, Al-Jaishi AA, Dixon SN, et al.). Personalised cooler dialysate for patients receiving maintenance haemodialysis (MyTEMP): a pragmatic, cluster-randomised trial. Lancet. 2022;400(10364):1693-1703.',
          year: '2022',
          doiOrPmid: 'PMID: 36343653',
          url: 'https://pubmed.ncbi.nlm.nih.gov/36343653/',
        },
      ],
    },
    guidelineReferences: ['KDIGO HD Volume & BP Controversies', 'ERA Dialysis Working Group'],
    clinicalTrialReferences: ['MyTEMP (2022)'],
    lastReviewedDate: '2026-02-15',
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_hd_03',
    topic: 'Haemodialysis',
    subtopic: 'Dialysis disequilibrium syndrome prevention and HEMO adequacy targets',
    difficulty: 'Intermediate',
    stem: 'A 48-year-old man with previously undiagnosed CKD presents with uraemic nausea, asterixis, serum urea 58 mmol/L (BUN 162 mg/dL), serum creatinine 1,380 µmol/L, potassium 5.9 mmol/L, and bicarbonate 14 mmol/L. He is scheduled for his very first haemodialysis session via a right internal jugular catheter. Which initial prescription best prevents dialysis disequilibrium syndrome (DDS)?',
    labs: [
      { parameter: 'Serum Urea', value: '58 mmol/L (BUN 162 mg/dL)', referenceRange: '2.5–7.8 mmol/L', flag: 'Critical' },
      { parameter: 'Serum Creatinine', value: '1,380 µmol/L', referenceRange: '60–110 µmol/L', flag: 'Critical' },
      { parameter: 'Serum Potassium', value: '5.9 mmol/L', referenceRange: '3.5–5.0 mmol/L', flag: 'High' },
      { parameter: 'Serum Bicarbonate', value: '14 mmol/L', referenceRange: '22–28 mmol/L', flag: 'Low' },
    ],
    options: [
      'A 4.5-hour session at blood flow 400 mL/min with a large high-flux dialyser targeting spKt/V ≥1.6 on day 1',
      'A short (2-hour) gentle session with lower blood flow (200–250 mL/min), smaller surface-area dialyser, and target urea reduction ratio (URR) ~30–40%, followed by consecutive daily gentle sessions',
      'Rapid infusion of hypotonic 0.45% saline during haemodialysis to lower plasma osmolality quickly',
      'Prescribing dialysate sodium 128 mmol/L to accelerate intracellular water shift into the brain',
      'Giving 600 mL of 8.4% sodium bicarbonate rapidly before dialysis to normalise serum bicarbonate in 1 hour',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Patients initiating haemodialysis with severe chronic uraemia (urea >40–50 mmol/L) are at high risk for dialysis disequilibrium syndrome (cerebral oedema, headache, seizures, coma) if plasma urea is lowered too rapidly. Initial sessions must limit urea clearance—short duration (2 hours), lower Qb (200–250 mL/min), smaller dialyser, target URR 30–40% (Kt/V ~0.5–0.7), and avoiding hyponatraemic dialysate—before gradually escalating to standard HEMO/KDOQI thrice-weekly targets (spKt/V ≥1.4, minimum 1.2) once stabilised.',
      optionBreakdowns: [
        'Incorrect. Aggressive high-clearance initial dialysis causes a steep blood-to-brain osmotic urea gradient, precipitating cerebral oedema and seizures.',
        'Correct. Limiting early urea reduction to ~30–40% over 2 hours at Qb 200–250 mL/min (with daily incremental sessions) allows cerebral urea equilibration and prevents DDS.',
        'Incorrect. Hypotonic fluid lowers plasma osmolality further, driving water into brain cells and worsening cerebral oedema.',
        'Incorrect. Low dialysate sodium (128 mmol/L) lowers plasma osmolality and dramatically increases DDS risk; higher/matched dialysate sodium (or mannitol if needed) helps maintain plasma osmolality.',
        'Incorrect. Aggressive bicarbonate loading risks paradoxical CSF acidosis, hypokalaemia, and tetany without preventing urea-driven DDS.',
      ],
      pathophysiology:
        'Rapid removal of plasma urea outpaces slow urea efflux across the blood-brain barrier (reverse osmotic effect), creating an osmotic gradient that draws free water into astrocytes and causes acute cerebral oedema.',
      clinicalReasoning:
        'Chronic severe uraemia (urea 58 mmol/L) with neurological symptoms (asterixis) is the classic highest-risk scenario for DDS on first dialysis.',
      kdigoRecommendation:
        'Gentle incremental initiation of first haemodialysis prevents DDS; once established on maintenance HD, HEMO/KDOQI supports prescribed spKt/V 1.4 (minimum delivered 1.2) thrice weekly.',
      europeanAndAmericanGuidelines:
        'Both KDOQI and European dialysis best-practice guidelines emphasise gentle low-URR first sessions (2 h, low Qb) and confirm from HEMO that pushing maintenance spKt/V above ~1.4 provides no survival gain.',
      supportingTrials:
        'HEMO (NEJM 2002): showed high-dose maintenance HD (eKt/V 1.45) did not improve survival over standard dose (eKt/V 1.05, spKt/V ~1.32).',
      examPearls: [
        'DDS prevention on first HD: short time (2 h), low Qb (200–250 mL/min), smaller dialyser, target URR ≤40%, avoid low-Na+ dialysate.',
        'If acute DDS develops during dialysis: STOP dialysis immediately, protect airway, and give IV mannitol or hypertonic saline.',
        'Once stable on maintenance thrice-weekly HD: target spKt/V 1.4 (minimum delivered 1.2).',
      ],
      takeHomeMessage:
        'Prevent dialysis disequilibrium syndrome in severely uraemic first-time HD patients by prescribing a short (2-hour), low-blood-flow session limiting initial URR to 30–40%.',
      references: [
        {
          citation: 'Eknoyan G, Beck GJ, Cheung AK, et al. Effect of Dialysis Dose and Membrane Flux in Maintenance Hemodialysis (HEMO). N Engl J Med. 2002;347(25):2010-2019.',
          year: '2002',
          doiOrPmid: 'PMID: 12490682',
          url: 'https://pubmed.ncbi.nlm.nih.gov/12490682/',
        },
      ],
    },
    guidelineReferences: ['KDOQI Haemodialysis Adequacy Guideline'],
    clinicalTrialReferences: ['HEMO (2002)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_pd_01',
    topic: 'Peritoneal dialysis',
    subtopic: 'ISPD 2022 peritonitis diagnosis, empiric therapy, and catheter removal criteria',
    difficulty: 'Intermediate',
    stem: 'A 54-year-old woman on CAPD presents with 12 hours of diffuse abdominal pain and cloudy effluent. PD effluent shows WBC 1,420/µL with 86% polymorphonuclear cells. Empirical intraperitoneal (IP) vancomycin and ceftazidime plus oral nystatin prophylaxis are commenced immediately after sending blood-culture-bottle effluent inoculations. On day 3, effluent culture grows Candida albicans. Despite clinical improvement in pain, the effluent remains mildly cloudy. According to the ISPD 2022 Peritonitis Guidelines, what is the single most critical next step?',
    labs: [
      { parameter: 'PD Effluent WBC', value: '1,420/µL', referenceRange: '<100/µL', flag: 'Critical' },
      { parameter: 'Effluent PMN %', value: '86%', referenceRange: '<50%', flag: 'Critical' },
      { parameter: 'Effluent Culture (Day 3)', value: 'Candida albicans', referenceRange: 'No growth', flag: 'Critical' },
    ],
    options: [
      'Continue intraperitoneal fluconazole for 14 days while keeping the PD catheter in situ and only remove it if effluent fails to clear by day 7',
      'Remove the peritoneal dialysis catheter immediately and administer systemic antifungal therapy (e.g., oral/IV fluconazole or echinocandin depending on susceptibility) for at least 2 weeks after catheter removal, transitioning temporarily to haemodialysis',
      'Instil intraperitoneal amphotericin B lock therapy into the PD catheter for 21 days without removing the catheter',
      'Perform simultaneous same-sitting PD catheter removal and reinsertion during active fungal peritonitis',
      'Stop antibiotics and observe without antifungal treatment because Candida is typically an asymptomatic coloniser',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Under the ISPD 2022 Peritonitis Guidelines (Grade 1C), immediate PD catheter removal is MANDATORY as soon as fungi are identified by microscopy or culture—never wait 5 days for clinical failure. Delayed catheter removal in fungal peritonitis dramatically increases mortality, peritoneal membrane sclerosis/loss, and encapsulating peritoneal sclerosis. Systemic antifungal therapy is continued for at least 2 weeks post-removal, and a new PD catheter should not be reinserted simultaneously (typically wait ≥2–3 weeks or longer after complete resolution).',
      optionBreakdowns: [
        'Incorrect. Waiting 5–7 days applies to refractory bacterial peritonitis, NOT fungal peritonitis—fungi form tenacious biofilms on silicone catheters that cannot be eradicated in situ.',
        'Correct. Immediate PD catheter removal plus ≥2 weeks of systemic antifungal therapy after removal is a Grade 1C ISPD 2022 mandate.',
        'Incorrect. Intraperitoneal amphotericin B causes severe chemical peritonitis and abdominal pain and fails to sterilise fungal catheter biofilm.',
        'Incorrect. Simultaneous removal and reinsertion is strictly contraindicated in fungal or refractory peritonitis (it is only considered in selected relapsing/exit-site infections after effluent has cleared to <100 WBC/µL).',
        'Incorrect. Fungal peritonitis carries a high mortality rate (15–30%+) and is a medical emergency requiring urgent catheter removal and systemic antifungals.',
      ],
      pathophysiology:
        'Candida species adhere rapidly to the silicone peritoneal catheter and generate extracellular polymeric biofilms impermeable to antifungals, sustaining destructive peritoneal inflammation and membrane failure.',
      clinicalReasoning:
        'Diagnosis of peritonitis requires ≥2 of 3 ISPD criteria (abdominal pain/cloudy effluent; WBC >100/µL with >50% PMN after ≥2 h dwell; positive culture). Once fungal growth is confirmed, immediate catheter removal supersedes all salvage attempts.',
      kdigoRecommendation:
        'ISPD 2022 is the global reference guideline endorsed internationally for peritoneal dialysis infections.',
      europeanAndAmericanGuidelines:
        'ISPD 2022 mandates immediate catheter removal for: (1) fungal peritonitis, (2) refractory peritonitis (failure of effluent to clear after 5 days of appropriate antibiotics), (3) refractory exit-site/tunnel infection, and (4) mycobacterial or severe enteric polymicrobial/faecal peritonitis.',
      supportingTrials:
        'ISPD 2022 synthesis and RCTs of antifungal prophylaxis (oral nystatin or fluconazole during bacterial peritonitis treatment) showed significant reductions in secondary fungal peritonitis (Grade 1B).',
      examPearls: [
        'ISPD 2022 peritonitis criteria (≥2 of 3): symptoms/cloudy bag, WBC >100/µL with >50% PMN (≥2 h dwell), positive culture.',
        'Immediate PD catheter removal: Fungal, Refractory (>5 days cloudy effluent), Mycobacterial, Refractory tunnel infection.',
        'Always co-prescribe antifungal prophylaxis (nystatin or fluconazole) whenever PD patients receive antibiotics (ISPD Grade 1B).',
      ],
      takeHomeMessage:
        'Fungal PD peritonitis requires immediate PD catheter removal plus at least 2 weeks of systemic antifungal therapy—never attempt catheter salvage.',
      references: [
        {
          citation: 'Li PK, Chow KM, Cho Y, et al. ISPD peritonitis guideline recommendations: 2022 update on prevention and treatment. Perit Dial Int. 2022;42(2):110-153.',
          year: '2022',
          doiOrPmid: 'PMID: 35264029',
          url: 'https://pubmed.ncbi.nlm.nih.gov/35264029/',
        },
      ],
    },
    guidelineReferences: ['ISPD 2022 Peritonitis Guideline'],
    clinicalTrialReferences: ['ISPD Antifungal Prophylaxis Meta-Analysis (2022)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_pd_02',
    topic: 'Peritoneal dialysis',
    subtopic: 'Fast peritoneal membrane transport, ultrafiltration failure, and icodextrin',
    difficulty: 'Advanced',
    stem: 'A 62-year-old man on CAPD (four 2 L exchanges/day of 2.27% dextrose) develops worsening ankle oedema, orthopnoea, and declining daily ultrafiltration (250 mL/day) over 3 months as his residual urine output falls to 150 mL/day. Catheter position on abdominal radiograph is normal and dialysate inflow/outflow times are brisk. A modified 4-hour 3.86% Peritoneal Equilibration Test (PET) shows D/P creatinine at 4 hours of 0.86, net 4-hour ultrafiltration of 210 mL (<400 mL), and a preserved sodium dip at 60 minutes (ΔD/P Na+ = 0.08). Which prescription adjustment is most appropriate?',
    labs: [
      { parameter: '4-Hour D/P Creatinine', value: '0.86 (Fast / High)', referenceRange: '0.65–0.81 High-Average', flag: 'High' },
      { parameter: '4-Hour Net UF (3.86% PET)', value: '210 mL', referenceRange: '>400 mL', flag: 'Low' },
      { parameter: '60-Minute Sodium Sieving Dip', value: 'Preserved (Δ 0.08)', referenceRange: '≥0.05 (intact aquaporin-1)', flag: 'Normal' },
    ],
    options: [
      'Extend CAPD dwell durations to 8–10 hours using 1.36% dextrose to maximise osmotic ultrafiltration',
      'Switch to Automated Peritoneal Dialysis (APD) with short nocturnal dwells plus a daytime long dwell using icodextrin (7.5% glucose polymer), alongside salt/water restriction',
      'Increase all four 6-hour CAPD dwells to 3.86% hypertonic glucose indefinitely to overcome fast glucose absorption',
      'Stop peritoneal dialysis immediately because a preserved sodium dip proves aquaporin-1 failure and encapsulating peritoneal sclerosis',
      'Increase dialysate dwell volume from 2 L to 3.5 L per exchange without changing osmotic agent or dwell duration',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'A 4-hour 3.86% PET yielding net UF <400 mL confirms ultrafiltration failure (UFF). The high 4-hour D/P creatinine (0.86 = fast solute transporter) with preserved 60-minute sodium sieving (intact aquaporin-1 free-water channels) diagnoses Type 1 UFF due to rapid peritoneal small-solute/glucose absorption causing early dissipation of the crystalloid glucose osmotic gradient during long CAPD dwells. The optimal treatment is switching to short nocturnal dwells on APD (minimising glucose reabsorption) paired with icodextrin—a high-molecular-weight glucose polymer that produces sustained colloid osmosis over long 8–16 hour daytime dwells.',
      optionBreakdowns: [
        'Incorrect. Long glucose dwells in a fast transporter allow complete glucose absorption, leading to NEGATIVE ultrafiltration (fluid reabsorption).',
        'Correct. Short APD dwells preserve crystalloid ultrafiltration before glucose dissipates, and icodextrin sustains colloid ultrafiltration during the long day dwell while reducing peritoneal glucose toxicity.',
        'Incorrect. Chronic 3.86% hypertonic glucose accelerates peritoneal neoangiogenesis, GDP-mediated membrane fibrosis, and metabolic complications without fixing rapid osmotic dissipation during long dwells.',
        'Incorrect. A PRESERVED 60-minute sodium dip indicates INTACT aquaporin-1 function (loss of sodium sieving <0.05 suggests aquaporin-1 dysfunction/advanced membrane injury).',
        'Incorrect. Increasing volume to 3.5 L causes severe intra-abdominal hypertension, hernias, and leaks without solving rapid glucose absorption.',
      ],
      pathophysiology:
        'Fast peritoneal transport reflects an expanded effective peritoneal vascular surface area (often from neoangiogenesis), which accelerates glucose absorption from dialysate into capillaries, collapsing the osmotic gradient early in long dwells. Icodextrin (MW ~16,800 Da) is absorbed slowly via lymphatics rather than capillaries, sustaining colloid osmotic UF for 12–16 hours.',
      clinicalReasoning:
        'Brisk drain times and normal catheter tip exclude mechanical UFF; preserved sodium sieving excludes aquaporin-1 failure; D/P Cr 0.86 pinpoints fast transport (Type 1 UFF).',
      kdigoRecommendation:
        'ISPD 2020 High-Quality Goal-Directed PD guidelines recommend using icodextrin for the long dwell in fast transporters/UFF and preserving peritoneal membrane integrity by minimising hypertonic glucose exposure.',
      europeanAndAmericanGuidelines:
        'ISPD 2020 emphasises volume control, sodium restriction, preservation of residual kidney function, and matching dwell duration/osmotic agent (APD + icodextrin) to membrane transport phenotype rather than chasing Kt/V alone.',
      supportingTrials:
        'Multiple RCTs and Cochrane meta-analyses confirmed icodextrin increases net ultrafiltration, reduces uncontrolled fluid overload, and lowers glucose absorption without harming residual kidney function.',
      examPearls: [
        'Definition of UFF on modified 3.86% (4.25%) 4-hour PET: net ultrafiltration <400 mL.',
        'Fast transporter (D/P Cr >0.81): short dwells (APD) + icodextrin long dwell.',
        'Icodextrin metabolites (maltose) cause falsely elevated capillary glucose on GDH-PQQ glucometers—always use glucose-specific (glucose oxidase/hexokinase) assays!',
      ],
      takeHomeMessage:
        'Fast-transporter ultrafiltration failure (D/P Cr >0.81, 3.86% PET UF <400 mL) is best managed with short APD dwells plus a daytime icodextrin dwell.',
      references: [
        {
          citation: 'Brown EA, Blake PG, Boudville N, et al. International Society for Peritoneal Dialysis practice recommendations: Prescribing high-quality goal-directed peritoneal dialysis. Perit Dial Int. 2020;40(3):244-253.',
          year: '2020',
          doiOrPmid: 'PMID: 32063219',
          url: 'https://pubmed.ncbi.nlm.nih.gov/32063219/',
        },
      ],
    },
    guidelineReferences: ['ISPD 2020 Goal-Directed PD Prescribing Guideline'],
    clinicalTrialReferences: ['ISPD Membrane Dysfunction & Icodextrin Trials'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_tx_01',
    topic: 'Kidney transplantation',
    subtopic: 'First-line maintenance immunosuppression (ELITE-Symphony) and belatacept EBV safety',
    difficulty: 'Advanced',
    stem: 'A 41-year-old man (Epstein-Barr virus IgG-negative, CMV IgG-negative) is scheduled for a living-donor kidney transplant from his EBV-positive, CMV-positive brother (low immunological risk, 0% cPRA, negative virtual and flow crossmatch). He asks whether he can receive a calcineurin-inhibitor-free de novo belatacept regimen instead of tacrolimus to protect long-term kidney function. Based on ELITE-Symphony, BENEFIT, KDIGO 2009, and ERA DESCARTES guidance, what is the most appropriate maintenance immunosuppression plan?',
    labs: [
      { parameter: 'Recipient EBV IgG', value: 'Negative', referenceRange: 'Must be Positive for Belatacept', flag: 'Critical' },
      { parameter: 'Donor EBV IgG', value: 'Positive', referenceRange: 'High PTLD Risk D+/R-', flag: 'High' },
      { parameter: 'Recipient / Donor CMV', value: 'D+/R-', referenceRange: 'Requires Valganciclovir Prophylaxis', flag: 'High' },
    ],
    options: [
      'Initiate de novo belatacept + MMF + steroids because BENEFIT proved superior 7-year eGFR regardless of EBV serostatus',
      'Avoid belatacept strictly because EBV-seronegative status is an absolute contraindication (high risk of CNS PTLD); initiate basiliximab induction with low-dose tacrolimus + mycophenolate mofetil + corticosteroids (ELITE-Symphony backbone) plus valganciclovir CMV prophylaxis',
      'Initiate de novo sirolimus + MMF + steroids without any CNI to avoid nephrotoxicity while ensuring the lowest acute rejection rate',
      'Use standard high-dose ciclosporin monotherapy without induction or antiproliferative therapy',
      'Give rabbit anti-thymocyte globulin (rATG) plus belatacept and azathioprine without CMV prophylaxis',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Although BENEFIT demonstrated superior 7-year eGFR and patient/graft survival with belatacept vs ciclosporin, belatacept is STRICTLY CONTRAINDICATED in EBV-seronegative (or unknown EBV status) recipients due to an unacceptably high incidence of post-transplant lymphoproliferative disorder (PTLD), particularly involving the central nervous system. For a low-immunological-risk de novo recipient, KDIGO 2009 and ELITE-Symphony establish IL-2RA (basiliximab) induction plus low-dose tacrolimus + mycophenolate + corticosteroids as the gold-standard regimen, alongside valganciclovir prophylaxis for CMV D+/R- mismatch.',
      optionBreakdowns: [
        'Incorrect. Belatacept carries a boxed warning strictly contraindicating its use in EBV-seronegative recipients due to CNS PTLD.',
        'Correct. Low-dose tacrolimus + MMF + steroids (with basiliximab induction) delivered the best 1-year GFR, lowest BPAR (12.3%), and best graft survival in ELITE-Symphony, while avoiding belatacept prevents catastrophic EBV D+/R- PTLD.',
        'Incorrect. In ELITE-Symphony, de novo sirolimus + MMF caused the highest biopsy-proven acute rejection rate (37.2%) and severe wound-healing/lymphocele complications.',
        'Incorrect. Standard-dose ciclosporin was inferior to low-dose tacrolimus in ELITE-Symphony for both GFR and acute rejection.',
        'Incorrect. Combining rATG + belatacept in an EBV D+/R- recipient creates extreme PTLD risk, and omitting CMV prophylaxis in a CMV D+/R- transplant violates universal transplant guidelines.',
      ],
      pathophysiology:
        'Belatacept (CTLA-4-Ig) blocks CD80/CD86-CD28 T-cell costimulation, impairing primary cytotoxic T-cell surveillance needed to control primary donor-derived EBV infection, allowing unchecked EBV-driven B-cell lymphoproliferation (CNS PTLD).',
      clinicalReasoning:
        'Always check EBV IgG BEFORE considering belatacept (de novo or conversion). Simultaneously recognise CMV D+/R- requires universal valganciclovir prophylaxis (typically 6 months).',
      kdigoRecommendation:
        'KDIGO 2009 recommends IL-2RA induction for low-risk recipients (1B), tacrolimus as first-line CNI (2A), mycophenolate as first-line antiproliferative (2B), and CMV chemoprophylaxis for D+/R- (1B).',
      europeanAndAmericanGuidelines:
        'ERA DESCARTES 2022 and FDA/EMA labels strictly restrict belatacept to EBV-seropositive kidney transplant recipients.',
      supportingTrials:
        'ELITE-Symphony (NEJM 2007): low-dose tacrolimus (target 3–7 ng/mL) beat ciclosporin and sirolimus on BPAR (12.3% vs 37.2% SRL) and GFR (65.4 mL/min). BENEFIT (NEJM 2016): 7-year mortality/graft loss HR 0.57 in EBV-positive cohort.',
      examPearls: [
        'Belatacept is ABSOLUTELY CONTRAINDICATED in EBV-seronegative recipients (CNS PTLD risk).',
        'ELITE-Symphony established low-dose tacrolimus + MMF + steroids as the global first-line maintenance backbone.',
        'De novo sirolimus (mTORi) is avoided early post-transplant due to high BPAR, delayed wound healing, and lymphoceles.',
      ],
      takeHomeMessage:
        'Never prescribe belatacept to an EBV-seronegative recipient; use basiliximab + low-dose tacrolimus + MMF + corticosteroids (ELITE-Symphony) with valganciclovir prophylaxis for CMV D+/R-.',
      references: [
        {
          citation: 'Ekberg H, Tedesco-Silva H, Demirbas A, et al. Reduced Exposure to Calcineurin Inhibitors in Renal Transplantation (ELITE-Symphony). N Engl J Med. 2007;357(25):2562-2575.',
          year: '2007',
          doiOrPmid: 'PMID: 18094377',
          url: 'https://pubmed.ncbi.nlm.nih.gov/18094377/',
        },
        {
          citation: 'Vincenti F, Rostaing L, Grinyo J, et al. Belatacept and Long-Term Outcomes in Kidney Transplantation (BENEFIT 7-Year). N Engl J Med. 2016;374(4):333-343.',
          year: '2016',
          doiOrPmid: 'PMID: 26816011',
          url: 'https://pubmed.ncbi.nlm.nih.gov/26816011/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2009 Transplant Recipient Guideline', 'ERA DESCARTES 2022 Immunosuppression Guidance'],
    clinicalTrialReferences: ['ELITE-Symphony (2007)', 'BENEFIT (2016)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_tx_02',
    topic: 'Kidney transplantation',
    subtopic: '2024 Second International Consensus on BK Polyomavirus DNAemia and Nephropathy',
    difficulty: 'Expert / Consultant',
    stem: 'A 51-year-old kidney transplant recipient (5 months post-deceased-donor transplant, maintenance tacrolimus trough 8.5 ng/mL, MMF 1,000 mg BD, prednisolone 5 mg OD) has stable baseline serum creatinine 112 µmol/L. Routine monthly plasma BK polyomavirus (BKPyV) PCR detects 4,200 copies/mL, and a repeat test 2 weeks later confirms 6,800 copies/mL. Donor-specific HLA antibodies are negative. According to the 2024 Second International Consensus Guidelines on BK Polyomavirus in Kidney Transplantation, what is the most appropriate next management step?',
    labs: [
      { parameter: 'Serum Creatinine', value: '112 µmol/L (stable)', referenceRange: 'Baseline 110 µmol/L', flag: 'Normal' },
      { parameter: 'Plasma BKPyV PCR (Initial)', value: '4,200 copies/mL', referenceRange: '<1,000 copies/mL', flag: 'High' },
      { parameter: 'Plasma BKPyV PCR (2 Weeks Later)', value: '6,800 copies/mL (sustained >1,000)', referenceRange: '<1,000 copies/mL', flag: 'Critical' },
      { parameter: 'Tacrolimus Trough', value: '8.5 ng/mL', referenceRange: '5–8 ng/mL', flag: 'High' },
    ],
    options: [
      'Take no action until plasma BKPyV exceeds 100,000 copies/mL or serum creatinine rises by >50%',
      'Initiate stepwise reduction of maintenance immunosuppression now (e.g., halving MMF and/or reducing tacrolimus target trough to ~5–6 ng/mL) with repeat plasma BKPyV PCR every 2–4 weeks, without prescribing routine cidofovir or fluoroquinolones',
      'Start intravenous cidofovir plus oral leflunomide and ciprofloxacin while keeping tacrolimus and MMF unchanged',
      'Administer 3 days of IV methylprednisolone 500 mg to suppress BKPyV-associated interstitial inflammation',
      'Convert immediately to high-dose sirolimus plus rituximab to clear BKPyV viraemia',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'The 2024 Second International Consensus Guidelines on BKPyV in Kidney Transplantation (Transplantation 2024, PMID: 38605438) recommend screening plasma BKPyV monthly until month 9 (then every 3 months to 2 years) and intervening with stepwise immunosuppression reduction for SUSTAINED plasma BKPyV DNAemia >1,000 copies/mL (persisting over 2–3 weeks) OR a single level >10,000 copies/mL—even while serum creatinine remains stable. Stepwise reduction (typically reducing MMF by 50% first and/or lowering tacrolimus trough targets, or balanced CNI/MMF reduction) is the ONLY proven treatment; cidofovir, leflunomide, IVIG, and fluoroquinolones lack RCT proof and are not recommended routinely.',
      optionBreakdowns: [
        'Incorrect. Waiting for creatinine to rise or >100,000 copies/mL allows progression to irreversible SV40-positive BKPyV nephropathy and allograft fibrosis.',
        'Correct. Sustained plasma BKPyV >1,000 copies/mL (4,200 → 6,800 copies/mL) triggers immediate stepwise immunosuppression reduction and 2–4 weekly PCR monitoring.',
        'Incorrect. Cidofovir is nephrotoxic, ciprofloxacin/levofloxacin failed in RCTs (and increased resistant bacteria/tendinopathy), and leflunomide has no proven benefit over immunosuppression reduction alone.',
        'Incorrect. Escalating steroids accelerates BKPyV replication and allograft destruction; biopsy is reserved if creatinine rises or rejection/DSA is suspected.',
        'Incorrect. Rituximab worsens humoral immunity and does not clear BKPyV; sirolimus conversion is not superior to controlled tacrolimus/MMF reduction.',
      ],
      pathophysiology:
        'BKPyV reactivates in urothelial and renal tubular epithelial cells when cell-mediated immunity is over-suppressed, causing tubular cell lysis, nuclear SV40-positive inclusions, and secondary interstitial fibrosis/tubular atrophy.',
      clinicalReasoning:
        'Recognising the 2024 consensus threshold (sustained >1,000 copies/mL or single >10,000 copies/mL) allows pre-emptive viral clearance before biopsy-proven BKPyV nephropathy develops.',
      kdigoRecommendation:
        'KDIGO 2009 originally cited >10,000 copies/mL; the updated 2024 Second International Consensus refines this to sustained >1,000 copies/mL (or single >10,000 copies/mL) with monthly screening to month 9.',
      europeanAndAmericanGuidelines:
        'The 2024 International Consensus (TTS/AST/ERA-aligned) explicitly recommends against routine leflunomide, cidofovir, and fluoroquinolones, and defines biopsy confirmation via SV40 large-T-antigen staining when creatinine rises or immunological risk is high.',
      supportingTrials:
        'Levofloxacin RCTs (Knoll JAMA 2014; Lee JASN 2014) proved fluoroquinolones fail to prevent or treat BKPyV while increasing tendinopathy and antimicrobial resistance.',
      examPearls: [
        '2024 BKPyV Consensus action threshold: sustained plasma DNAemia >1,000 copies/mL (2 readings 2–3 weeks apart) OR single >10,000 copies/mL.',
        'Only proven therapy = stepwise reduction of immunosuppression (halve/stop antimetabolite and/or lower CNI target).',
        'Histology hallmark of BKPyVN: basophilic intranuclear tubular viral inclusions positive for SV40 immunohistochemistry.',
      ],
      takeHomeMessage:
        'Under the 2024 BKPyV Consensus, sustained plasma BKPyV DNAemia >1,000 copies/mL warrants prompt stepwise immunosuppression reduction—never routine cidofovir or fluoroquinolones.',
      references: [
        {
          citation: 'Kotton CN, Kamar N, Wojciechowski D, et al. The Second International Consensus Guidelines on the Management of BK Polyomavirus in Kidney Transplantation. Transplantation. 2024;108(9):1834-1866.',
          year: '2024',
          doiOrPmid: 'PMID: 38605438',
          url: 'https://pubmed.ncbi.nlm.nih.gov/38605438/',
        },
      ],
    },
    guidelineReferences: ['2024 Second International BKPyV Consensus', 'KDIGO 2009 Transplant Guideline'],
    clinicalTrialReferences: ['Knoll Levofloxacin BKPyV RCT (2014)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_tx_03',
    topic: 'Kidney transplantation',
    subtopic: 'Active antibody-mediated rejection (Banff criteria and management)',
    difficulty: 'Advanced',
    stem: 'A 38-year-old woman 2 years post-kidney transplant presents with rising serum creatinine (115 → 198 µmol/L) and new proteinuria (uPCR 1.1 g/g) following 6 weeks of poor tacrolimus adherence (trough 2.4 ng/mL). Luminex single-antigen bead assay reveals a new de novo HLA-DQ7 donor-specific antibody (MFI 11,400). Allograft biopsy shows glomerulitis (g2), peritubular capillaritis (ptc2), linear C4d staining along 60% of peritubular capillaries (C4d3), no double contours (cg0), and no tubulitis (t0). What is the diagnosis and standard first-line treatment?',
    labs: [
      { parameter: 'Serum Creatinine', value: '198 µmol/L (baseline 115)', referenceRange: '55–95 µmol/L', flag: 'High' },
      { parameter: 'De Novo HLA-DQ7 DSA', value: 'Positive (MFI 11,400)', referenceRange: 'Negative', flag: 'Critical' },
      { parameter: 'Banff Scores', value: 'g2, ptc2, C4d3, cg0, t0', referenceRange: 'g0 ptc0 C4d0', flag: 'Critical' },
    ],
    options: [
      'Banff Borderline T-cell-mediated rejection; increase tacrolimus dose alone without additional therapy',
      'Active antibody-mediated rejection (aABMR); treat with plasmapheresis/therapeutic plasma exchange, intravenous immunoglobulin (IVIG), pulsed glucocorticoids, and optimisation of baseline tacrolimus/MMF maintenance therapy (with adjunctive rituximab considered)',
      'Chronic active ABMR (transplant glomerulopathy); no acute intervention is useful because cg0 indicates irreversible fibrosis',
      'Calcineurin inhibitor nephrotoxicity; permanently stop tacrolimus and switch to ciclosporin',
      'BK polyomavirus nephropathy; discontinue MMF and reduce tacrolimus trough to 3 ng/mL',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'This biopsy meets all three Banff criteria for ACTIVE antibody-mediated rejection (aABMR): (1) histologic evidence of acute tissue injury—microvascular inflammation (g2 + ptc2 = 4, well above ≥2); (2) evidence of current/recent antibody interaction with vascular endothelium (linear C4d3 in peritubular capillaries); and (3) serologic evidence of circulating donor-specific antibodies (de novo anti-HLA-DQ7). Because cg0 indicates no established transplant glomerulopathy yet, urgent multimodal therapy—plasmapheresis + IVIG + pulsed glucocorticoids + re-optimising tacrolimus/MMF adherence (± rituximab)—is the standard of care.',
      optionBreakdowns: [
        'Incorrect. t0 excludes significant tubulitis/TCMR; the dominant lesion is microvascular inflammation (g2, ptc2) with C4d3 and strong DSA (aABMR).',
        'Correct. Active ABMR is treated with antibody removal/neutralisation (PLEX + IVIG) plus pulsed steroids and baseline immunosuppression optimisation.',
        'Incorrect. cg0 means NO glomerular basement membrane double contours (transplant glomerulopathy), confirming ACTIVE (not chronic) ABMR where prompt therapy can salvage the graft.',
        'Incorrect. Tacrolimus trough is subtherapeutic (2.4 ng/mL) due to non-adherence; reducing CNI would accelerate catastrophic graft loss.',
        'Incorrect. Microvascular inflammation, C4d3, and strong de novo DQ DSA are classic for ABMR, not BKPyVN.',
      ],
      pathophysiology:
        'Non-adherence permits emergence of de novo class II (especially HLA-DQ) DSAs that bind graft endothelial HLA molecules, activating classical complement (depositing C4d) and recruiting NK cells/macrophages into glomerular and peritubular capillaries.',
      clinicalReasoning:
        'Banff ABMR triad: (1) MVI (g+ptc ≥2) / arteritis / acute TMA; (2) C4d positivity or MVI/molecular signature; (3) DSA (note Banff 2022 also defines MVI, DSA-negative/C4d-negative phenotypes). Class II DQ DSAs are the most common de novo DSAs after non-adherence.',
      kdigoRecommendation:
        'KDIGO 2009 Transplant guidelines and Transplant Society (TTS) 2019 ABMR consensus recommend PLEX, IVIG, and glucocorticoids plus optimising maintenance immunosuppression for active ABMR.',
      europeanAndAmericanGuidelines:
        'TTS/ERA/AST consensus highlights PLEX + IVIG + steroids as standard-of-care backbone for active ABMR, while noting emerging anti-CD38 (felzartamab) data in chronic active ABMR.',
      supportingTrials:
        'TTS ABMR Consensus (Transplantation 2019); Felzartamab Phase 2 trial (NEJM 2024) showed marked resolution of MVI in late/chronic active ABMR.',
      examPearls: [
        'Active ABMR histology = microvascular inflammation (glomerulitis g + peritubular capillaritis ptc ≥2) + linear peritubular capillary C4d + DSA.',
        'De novo anti-HLA-DQ antibodies are the most frequent late DSAs and strongly associated with non-adherence.',
        'cg score (>0 = GBM double contours) defines chronic transplant glomerulopathy.',
      ],
      takeHomeMessage:
        'Microvascular inflammation (g2, ptc2) + linear C4d3 + de novo HLA-DQ DSA without cg lesions defines active ABMR—treat urgently with PLEX, IVIG, pulsed steroids, and maintenance optimisation.',
      references: [
        {
          citation: 'Schinstock CA, Mannon RB, Budde K, et al. Recommended Treatment for Antibody-mediated Rejection After Kidney Transplantation: The 2019 Expert Consensus From the Transplantion Society Working Group. Transplantation. 2020;104(5):911-922.',
          year: '2020',
          doiOrPmid: 'PMID: 31895348',
          url: 'https://pubmed.ncbi.nlm.nih.gov/31895348/',
        },
      ],
    },
    guidelineReferences: ['TTS 2019 ABMR Consensus', 'KDIGO 2009 Transplant Guideline'],
    clinicalTrialReferences: ['TTS ABMR Consensus (2020)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_elec_01',
    topic: 'Electrolyte disorders',
    subtopic: 'Severe symptomatic hyponatraemia, hypertonic saline boluses, and overcorrection rescue',
    difficulty: 'Advanced',
    stem: 'A 71-year-old woman with small-cell lung cancer and chronic SIADH (duration >72 hours) is brought to the Emergency Department after a generalised tonic-clonic seizure. Serum sodium is 108 mmol/L, serum osmolality 228 mOsm/kg, urine osmolality 520 mOsm/kg, and urine sodium 68 mmol/L. She receives two 150 mL boluses of 3% hypertonic saline over 40 minutes, seizures cease, and serum sodium rises to 113 mmol/L at 2 hours. At hour 8, her nurse reports sudden polyuria (350 mL/h of dilute urine, urine osmolality 95 mOsm/kg) and repeat serum sodium has surged to 120 mmol/L (+12 mmol/L in 8 hours). What is the most urgent next intervention?',
    labs: [
      { parameter: 'Initial Serum Sodium', value: '108 mmol/L', referenceRange: '135–145 mmol/L', flag: 'Critical' },
      { parameter: 'Hour-8 Serum Sodium', value: '120 mmol/L (+12 mmol/L in 8 h)', referenceRange: 'Max ≤10 mmol/L in 24 h', flag: 'Critical' },
      { parameter: 'Urine Output (Hour 8)', value: '350 mL/h (Uosm 95 mOsm/kg)', referenceRange: 'Aquaresis / Overcorrection', flag: 'Critical' },
    ],
    options: [
      'Continue 0.9% normal saline at 150 mL/h because serum sodium is still below 125 mmol/L',
      'Immediately administer intravenous 5% dextrose (electrolyte-free water) AND intravenous desmopressin (DDAVP 2–4 µg) to arrest aquaresis and re-lower serum sodium back below the 24-hour safety limit (≤116–118 mmol/L)',
      'Administer oral tolvaptan 15 mg to stabilise serum sodium at 120 mmol/L',
      'Administer a third 150 mL bolus of 3% hypertonic saline to reach 125 mmol/L before nightfall',
      'Observe passively and recheck serum sodium in 12 hours because seizures have resolved',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Chronic severe hyponatraemia (baseline Na+ 108 mmol/L, >48 h) carries a very high risk of osmotic demyelination syndrome (ODS) if serum sodium rises >10 mmol/L in the first 24 hours (or >8 mmol/L per US/high-risk ceilings). Here, Na+ has already risen by +12 mmol/L in just 8 hours driven by brisk water diuresis (Uosm 95 mOsm/kg, 350 mL/h). Under the ESE/ERA-EDTA 2014 guidelines (Grade 1D), urgent re-lowering with IV 5% dextrose (e.g., 10 mL/kg over 1 h) PLUS IV desmopressin (2–4 µg) to halt free-water excretion is mandatory to prevent irreversible ODS.',
      optionBreakdowns: [
        'Incorrect. 0.9% NaCl is hypertonic relative to her dilute urine (95 mOsm/kg) and will drive serum sodium even higher.',
        'Correct. Desmopressin clamps the aquaresis immediately while 5% dextrose actively re-lowers serum sodium back under the 24-hour ceiling (≤8–10 mmol/L rise from 108 = ≤116–118 mmol/L).',
        'Incorrect. Tolvaptan (V2 antagonist) blocks AVP and causes MASSIVE aquaresis—it would catastrophically accelerate overcorrection and ODS.',
        'Incorrect. Giving more 3% saline after +12 mmol/L rise in 8 hours virtually guarantees osmotic demyelination.',
        'Incorrect. Continuing 350 mL/h aquaresis unchecked for 12 hours will catapult sodium to >130 mmol/L within hours.',
      ],
      pathophysiology:
        'In chronic hyponatraemia (>48 h), brain cells extrude organic osmolytes (myo-inositol, taurine, glutamine) to prevent swelling. Rapid sodium overcorrection shrinks adapted astrocytes and oligodendrocytes, triggering blood-brain barrier breakdown and delayed demyelination (ODS) 2–6 days later.',
      clinicalReasoning:
        'Two-step hyponatraemia mastery: (1) Emergency bolus of 150 mL 3% NaCl over 20 min (repeat once to raise Na+ by ~5 mmol/L and stop herniation/seizures); (2) Vigilant monitoring of urine output and Na+ q4–6h, with immediate DDAVP + D5W rescue whenever overcorrection (>10 mmol/L/24 h or >8 mmol/L in high ODS risk) or brisk aquaresis occurs.',
      kdigoRecommendation:
        'European ESE/ESICM/ERA-EDTA 2014 guideline is the reference standard for acute severe hyponatraemia management.',
      europeanAndAmericanGuidelines:
        'ESE/ERA-EDTA 2014 caps correction at ≤10 mmol/L in the first 24 h and ≤8 mmol/L per 24 h thereafter; US expert consensus caps high-ODS-risk patients (Na ≤105, alcoholism, malnutrition, hypokalaemia, cirrhosis) at ≤8 mmol/L (target 4–6 mmol/L/day).',
      supportingTrials:
        'SALSA RCT (JAMA Intern Med 2021) confirmed rapid intermittent 3% NaCl boluses achieve faster early symptom control with lower overcorrection risk than slow continuous 3% saline infusions.',
      examPearls: [
        'Severe symptomatic hyponatraemia: 150 mL 3% NaCl IV over 20 min (goal +5 mmol/L acutely).',
        '24-hour ceiling: ≤10 mmol/L (ESE/ERA-EDTA) and ≤8 mmol/L in high-ODS-risk patients (Na ≤105, hypokalaemia, alcoholism, cirrhosis, malnutrition).',
        'Sudden polyuria (>100 mL/h) with falling Uosm is the red-flag warning for imminent overcorrection → give IV DDAVP + 5% dextrose immediately.',
      ],
      takeHomeMessage:
        'When chronic severe hyponatraemia overcorrects (>8–10 mmol/L/24 h) with brisk aquaresis, immediately clamp urine output with IV desmopressin and actively re-lower Na+ with IV 5% dextrose.',
      references: [
        {
          citation: 'Spasovski G, Vanholder R, Allolio B, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Nephrol Dial Transplant. 2014;29 Suppl 2:i1-i39.',
          year: '2014',
          doiOrPmid: 'PMID: 24569125',
          url: 'https://pubmed.ncbi.nlm.nih.gov/24569125/',
        },
      ],
    },
    guidelineReferences: ['ESE / ERA-EDTA 2014 Hyponatraemia Guideline'],
    clinicalTrialReferences: ['SALSA RCT (2021)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_elec_02',
    topic: 'Electrolyte disorders',
    subtopic: 'UKKA 2023 acute severe hyperkalaemia protocol and hypoglycaemia safety',
    difficulty: 'Intermediate',
    stem: 'A 74-year-old man with CKD Stage 4 (eGFR 21 mL/min/1.73m²) and HFrEF on ramipril and spironolactone presents with weakness. Serum potassium is 6.9 mmol/L, venous bicarbonate 20 mmol/L, capillary blood glucose 4.8 mmol/L, and 12-lead ECG shows peaked T waves and QRS widening (138 ms). According to the UK Kidney Association (UKKA 2023) Acute Hyperkalaemia Guideline, which immediate sequence is most accurate?',
    labs: [
      { parameter: 'Serum Potassium', value: '6.9 mmol/L', referenceRange: '3.5–5.0 mmol/L', flag: 'Critical' },
      { parameter: '12-Lead ECG', value: 'Peaked T waves, QRS 138 ms', referenceRange: 'QRS <120 ms', flag: 'Critical' },
      { parameter: 'Capillary Blood Glucose', value: '4.8 mmol/L', referenceRange: '4.0–7.0 mmol/L', flag: 'Normal' },
    ],
    options: [
      'Give 10 mL of 10% calcium gluconate as sufficient membrane stabilisation, followed by oral calcium resonium alone',
      'Give 30 mL of 10% IV calcium gluconate (6.8 mmol Ca2+) over 10 minutes (or 10 mL 10% calcium chloride via central/secure line) for myocardial stabilisation, IV soluble insulin 10 units with 25 g glucose (plus proactive 10% dextrose infusion and capillary glucose monitoring for ≥6 hours given baseline glucose <7 mmol/L and CKD), nebulised salbutamol 10–20 mg, and sodium zirconium cyclosilicate 10 g TDS',
      'Give IV sodium bicarbonate 8.4% as sole first-line membrane stabiliser because bicarbonate reverses QRS widening immediately',
      'Withhold insulin-dextrose completely because capillary glucose is 4.8 mmol/L and give furosemide 20 mg orally',
      'Give sodium polystyrene sulfonate (SPS) in sorbitol enema as first-line acute hyperkalaemia therapy',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'The UKKA 2023 Acute Hyperkalaemia Guideline specifies giving EQUIMOLAR calcium (6.8 mmol Ca2+): either 30 mL of 10% calcium gluconate over 10 minutes (preferred peripherally—NOT just 10 mL, which delivers only 2.2 mmol Ca2+) or 10 mL of 10% calcium chloride. Shifting potassium requires IV soluble insulin (10 units) with 25 g glucose PLUS heightened hypoglycaemia surveillance for at least 6 hours (with proactive 10% dextrose infusion when pre-treatment glucose <7 mmol/L in advanced CKD, because impaired renal insulin degradation causes delayed hypoglycaemia 2–6 hours post-dose), nebulised salbutamol 10–20 mg, and oral sodium zirconium cyclosilicate (SZC 10 g TDS up to 72 h) for rapid GI potassium elimination.',
      optionBreakdowns: [
        'Incorrect. 10 mL of 10% calcium gluconate provides only one-third the elemental calcium (2.2 mmol) of 10 mL 10% calcium chloride (6.8 mmol); UKKA 2023 standardises the dose to 30 mL of 10% calcium gluconate.',
        'Correct. Covers cardiac membrane stabilisation (equimolar 6.8 mmol Ca2+), intracellular K+ shift (insulin-dextrose with CKD hypoglycaemia protection + salbutamol), and rapid gut removal (SZC, onset ~1 hour).',
        'Incorrect. Sodium bicarbonate has slow, unreliable K+-lowering effect in non-acidaemic patients and does NOT stabilise the myocardial action potential threshold.',
        'Incorrect. Insulin-dextrose is the most reliable acute K+-lowering agent; baseline glucose 4.8 mmol/L calls for proactive dextrose supplementation/monitoring, not omitting insulin.',
        'Incorrect. SPS/sorbitol carries colonic necrosis risk and is discouraged in favour of SZC or patiromer.',
      ],
      pathophysiology:
        'Hyperkalaemia depolarises the resting myocardial membrane potential closer to threshold, slowing Na+ channel inactivation and widening the QRS. IV calcium raises the threshold potential to restore normal excitability without lowering serum K+. Insulin activates Na+/K+-ATPase; reduced renal insulin clearance in CKD G4–G5 prolongs insulin half-life, driving late hypoglycaemia.',
      clinicalReasoning:
        'Three exam traps in one vignette: (1) 30 mL 10% calcium gluconate (6.8 mmol) per UKKA 2023; (2) CKD + baseline glucose <7 mmol/L = highest risk of iatrogenic hypoglycaemia requiring 6-hour glucose monitoring and supplemental dextrose; (3) SZC has 1-hour onset (faster than patiromer) for acute severe hyperkalaemia.',
      kdigoRecommendation:
        'KDIGO 2024 CKD recommends novel potassium binders (SZC or patiromer) to manage hyperkalaemia and avoid unnecessary permanent discontinuation of life-saving RAASi/MRA therapy.',
      europeanAndAmericanGuidelines:
        'UKKA 2023 explicitly recommends 30 mL 10% calcium gluconate, 6-hour post-insulin glucose monitoring, and SZC 10 g TDS for acute K+ ≥6.0 mmol/L alongside standard shifting therapy.',
      supportingTrials:
        'HARMONIZE & ENERGIZE trials demonstrated rapid K+ reduction within 1–2 hours using SZC 10 g in acute hyperkalaemia.',
      examPearls: [
        'UKKA 2023 calcium dose = 30 mL 10% calcium gluconate IV over 10 min (6.8 mmol Ca2+), matching 10 mL 10% calcium chloride.',
        'CKD G4–G5 + baseline glucose <7 mmol/L = very high risk of delayed post-insulin hypoglycaemia (monitor CBG for ≥6 hours!).',
        'SZC acts within 1 hour (acute + chronic hyperkalaemia); patiromer acts within ~7 hours (chronic hyperkalaemia/RAASi enablement).',
      ],
      takeHomeMessage:
        'Treat severe hyperkalaemia with ECG changes using 30 mL 10% IV calcium gluconate, insulin-dextrose with ≥6-hour glucose monitoring, nebulised salbutamol, and SZC.',
      references: [
        {
          citation: 'Alfonzo A, Harrison A, Baines R, et al. UK Kidney Association Clinical Practice Guideline: Management of Acute Hyperkalaemia in Adults. UK Kidney Association. 2023.',
          year: '2023',
          doiOrPmid: 'UKKA-2023-HYPERK',
          url: 'https://ukkidney.org/health-professionals/guidelines/treatment-acute-hyperkalaemia-adults',
        },
      ],
    },
    guidelineReferences: ['UKKA 2023 Acute Hyperkalaemia Guideline', 'KDIGO 2024 CKD Guideline'],
    clinicalTrialReferences: ['ENERGIZE (2020)', 'HARMONIZE (2014)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_acid_01',
    topic: 'Acid-base disorders',
    subtopic: 'EXTRIP 2023 ethylene glycol poisoning and extracorporeal treatment criteria',
    difficulty: 'Expert / Consultant',
    stem: 'A 44-year-old man is brought to the Emergency Department 7 hours after intentional ingestion of automotive antifreeze (ethylene glycol). He is drowsy with Kussmaul respirations. Arterial pH is 7.11, PaCO2 2.4 kPa (18 mmHg), bicarbonate 6 mmol/L, anion gap 31 mmol/L, measured serum osmolality 348 mOsm/kg (calculated 292 mOsm/kg; osmolar gap 56 mOsm/kg), lactate 2.0 mmol/L, serum creatinine 210 µmol/L (baseline 80 µmol/L), and urine microscopy shows abundant envelope-shaped and needle-shaped calcium oxalate crystals. Intravenous fomepizole is started immediately. According to the 2023 EXTRIP Workgroup recommendations on ethylene glycol poisoning, what is the optimal extracorporeal management?',
    labs: [
      { parameter: 'Arterial pH', value: '7.11', referenceRange: '7.35–7.45', flag: 'Critical' },
      { parameter: 'Anion Gap / Osmolar Gap', value: 'AG 31 / OG 56 mOsm/kg', referenceRange: 'AG 8–12 / OG <10', flag: 'Critical' },
      { parameter: 'Serum Creatinine', value: '210 µmol/L (AKI Stage 2)', referenceRange: '60–110 µmol/L', flag: 'High' },
      { parameter: 'Urine Microscopy', value: 'Calcium oxalate monohydrate crystals', referenceRange: 'None', flag: 'Critical' },
    ],
    options: [
      'Avoid haemodialysis because IV fomepizole alone rapidly clears accumulated glycolate and reverses AKI without extracorporeal removal',
      'Initiate urgent intermittent haemodialysis (preferred over CRRT for vastly superior clearance of ethylene glycol and glycolate), increase fomepizole dosing frequency during dialysis, and continue until anion gap <18 mmol/L (and ethylene glycol <4 mmol/L / 25 mg/dL if measured) with resolution of acidaemia',
      'Perform peritoneal dialysis because ethylene glycol is highly protein-bound and clears best across the peritoneal membrane',
      'Use haemoperfusion charcoal cartridges because haemodialysis cannot dialyse small water-soluble alcohols',
      'Discontinue fomepizole once intermittent haemodialysis starts because dialysing out fomepizole is unnecessary',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Under the 2023 EXTRIP Workgroup guidelines on ethylene glycol poisoning (Crit Care 2023, PMID: 36765419), extracorporeal treatment (ECTR) is STRONGLY recommended when severe clinical/metabolic toxicity is present—including AKI (KDIGO Stage 2–3), severe acidaemia/high anion gap (>23–27 mmol/L indicating high glycolate burden), coma/seizures, or ethylene glycol >50 mmol/L despite fomepizole. Intermittent haemodialysis (IHD) is the preferred modality over CRRT because ethylene glycol (MW 62 Da) and toxic glycolate (MW 75 Da) are small, water-soluble, non-protein-bound molecules cleared far faster by IHD. Because fomepizole is also dialysable, its dosing frequency MUST be increased (every 4 hours during IHD) rather than stopped.',
      optionBreakdowns: [
        'Incorrect. Fomepizole blocks alcohol dehydrogenase (preventing NEW glycolate formation) but cannot clear ALREADY-FORMED toxic glycolate or rapidly clear ethylene glycol once AKI has impaired renal excretion.',
        'Correct. Urgent IHD rapidly removes both parent ethylene glycol and toxic glycolate (correcting acidaemia and halting oxalate precipitation) while maintaining supplemental q4h fomepizole during dialysis.',
        'Incorrect. Ethylene glycol has zero protein binding and small volume of distribution (~0.6 L/kg), making IHD vastly superior to peritoneal dialysis.',
        'Incorrect. Charcoal haemoperfusion is ineffective for toxic alcohols; standard high-efficiency intermittent haemodialysis is first-line.',
        'Incorrect. Fomepizole is dialysable and MUST be redosed every 4 hours during IHD (or infused continuously) so unblocked ethylene glycol is not metabolised into glycolate during dialysis.',
      ],
      pathophysiology:
        'Alcohol dehydrogenase oxidises ethylene glycol → glycoaldehyde → glycolic acid (drives severe HAGMA) → glyoxylic acid → oxalic acid, which precipitates as calcium oxalate monohydrate crystals inside renal tubules causing acute tubular obstruction/necrosis and hypocalcaemia.',
      clinicalReasoning:
        'Early ingestion gives high osmolar gap alone; later metabolism gives rising anion gap (glycolate) + falling osmolar gap + AKI + oxalate crystalluria. Here BOTH gaps are elevated with AKI and pH 7.11—an unmistakable EXTRIP 2023 indication for immediate IHD + fomepizole.',
      kdigoRecommendation:
        'Dialysable toxin poisoning with severe metabolic acidosis and AKI is an absolute urgent indication for intermittent haemodialysis.',
      europeanAndAmericanGuidelines:
        'EXTRIP 2023 (PMID: 36765419) updated prior thresholds: when fomepizole is given and kidney function is normal without severe acidosis/glycolate accumulation, IHD may be avoided up to higher parent levels, whereas AKI, severe HAGMA (AG >23–27 mmol/L), or neurotoxicity mandate immediate IHD.',
      supportingTrials:
        'EXTRIP 2023 systematic review (226 studies, Crit Care 2023) established IHD clearance of ethylene glycol and glycolate (~150–250 mL/min) vastly exceeds CRRT (~30–50 mL/min).',
      examPearls: [
        'EXTRIP 2023 preferred modality for ethylene glycol/methanol: Intermittent Haemodialysis (IHD) > CRRT.',
        'Fomepizole is dialysable → dose every 4 hours during IHD (instead of q12h).',
        'Beware false lactate elevation on point-of-care blood gas analysers (lactate oxidase cross-reacts with glycolate, producing a huge "lactate gap" vs central lab!).',
      ],
      takeHomeMessage:
        'In ethylene glycol poisoning with severe high-anion-gap metabolic acidosis and AKI, start IV fomepizole AND urgent intermittent haemodialysis immediately, redosing fomepizole every 4 hours during dialysis.',
      references: [
        {
          citation: 'Ghannoum M, Gosselin S, Hoffman RS, et al. Extracorporeal treatment for ethylene glycol poisoning: systematic review and recommendations from the EXTRIP workgroup. Crit Care. 2023;27(1):56.',
          year: '2023',
          doiOrPmid: 'PMID: 36765419',
          url: 'https://pubmed.ncbi.nlm.nih.gov/36765419/',
        },
      ],
    },
    guidelineReferences: ['EXTRIP 2023 Ethylene Glycol Recommendations'],
    clinicalTrialReferences: ['EXTRIP Ethylene Glycol Systematic Review (2023)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_htn_01',
    topic: 'Hypertension',
    subtopic: 'Fibromuscular dysplasia (2019 First International Consensus)',
    difficulty: 'Advanced',
    stem: 'A 39-year-old woman with no smoking history or atherosclerosis develops abrupt stage 2 hypertension (168/104 mmHg) and pulsatile tinnitus. Renal CT angiography demonstrates alternating stenoses and dilatations ("string-of-beads" appearance) in the mid-to-distal right main renal artery, with normal renal ostia and normal serum creatinine (70 µmol/L). According to the First International Consensus on the Diagnosis and Management of Fibromuscular Dysplasia (FMD), which management plan is most appropriate?',
    labs: [
      { parameter: 'Office Blood Pressure', value: '168/104 mmHg', referenceRange: '<130/80 mmHg', flag: 'High' },
      { parameter: 'Serum Creatinine', value: '70 µmol/L', referenceRange: '45–85 µmol/L', flag: 'Normal' },
      { parameter: 'Renal CTA Finding', value: 'Mid-distal right renal artery string-of-beads', referenceRange: 'Multifocal FMD', flag: 'Critical' },
    ],
    options: [
      'Perform primary renal artery metallic stent placement as first-line revascularisation and avoid imaging other vascular beds',
      'Perform percutaneous transluminal renal balloon angioplasty WITHOUT routine stenting (reserving stents strictly for flow-limiting dissection or refractory recoil), initiate antiplatelet therapy (e.g., aspirin 75–100 mg/day) if no contraindication, AND perform one-time head-to-pelvis CTA or MRA screening to detect occult cerebral/visceral aneurysms or dissections',
      'Treat with triple antihypertensive therapy indefinitely and never offer angioplasty because ASTRAL and CORAL proved angioplasty fails in FMD',
      'Initiate high-dose corticosteroids and cyclophosphamide for medium-vessel renal vasculitis',
      'Perform immediate surgical nephrectomy to cure renovascular hypertension',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'The 2019 First International Consensus on FMD (Vasc Med 2019, PMID: 30648921) establishes three high-yield management pillars for multifocal renal FMD ("string-of-beads", typically mid-to-distal renal artery in middle-aged women): (1) percutaneous transluminal balloon angioplasty (PTRA) WITHOUT routine stenting is the revascularisation procedure of choice (stents carry high fracture/restenosis risk in mobile distal renal arteries and are reserved only for procedural bailout such as flow-limiting dissection or aneurysm); (2) EVERY patient with FMD should undergo at least one-time brain-to-pelvis cross-sectional imaging (CTA or MRA) because >20% harbour occult intracranial or extracranial aneurysms/dissections (note her pulsatile tinnitus!); and (3) reasonable antiplatelet therapy (aspirin 75–100 mg/day) to prevent thromboembolic complications.',
      optionBreakdowns: [
        'Incorrect. Routine stenting is explicitly discouraged in renal FMD (unlike ostial atherosclerotic RAS) and omitting head-to-pelvis imaging risks missing life-threatening intracranial aneurysms.',
        'Correct. Balloon angioplasty without routine stenting + one-time head-to-pelvis CTA/MRA + aspirin reflects the exact 2019 International FMD Consensus.',
        'Incorrect. ASTRAL and CORAL enrolled ATHEROSCLEROTIC renal artery stenosis—NOT fibromuscular dysplasia! PTRA in young patients with recent-onset FMD hypertension achieves high cure/improvement rates.',
        'Incorrect. FMD is a non-atherosclerotic, non-inflammatory arteriopathy; immunosuppression has no role.',
        'Incorrect. Nephrectomy is obsolete except in rare non-functioning, severely atrophic kidneys with refractory hypertension.',
      ],
      pathophysiology:
        'Multifocal FMD (medial fibroplasia, >80% of cases) causes alternating fibroplasia and thinned media yielding the classic mid-distal "string-of-beads" angiogram, activating the RAAS via Goldblatt-type ischaemia.',
      clinicalReasoning:
        'Pulsatile tinnitus in a young woman with renal FMD is a classic bedside clue to concomitant cervico-cephalic (carotid/vertebral) FMD, reinforcing the mandatory head-to-pelvis CTA/MRA screen.',
      kdigoRecommendation:
        'Renovascular hypertension from FMD responds well to PTRA without stenting, distinguishing it sharply from atherosclerotic RAS where medical therapy is first-line (CORAL/ASTRAL).',
      europeanAndAmericanGuidelines:
        'The 2019 International Consensus (joint AHA/ESH/SVM/ESVM) classifies FMD strictly into focal vs multifocal, recommends PTRA without routine stenting, and mandates one-time head-to-pelvis CTA/MRA.',
      supportingTrials:
        'US and European/International FMD Registries demonstrated >20% prevalence of occult aneurysms (including intracranial aneurysms) and ~60–80% BP improvement/cure after balloon angioplasty in younger patients with short hypertension duration.',
      examPearls: [
        'FMD = mid-to-distal renal artery "string-of-beads" (atherosclerosis = proximal/ostial!).',
        'FMD revascularisation = balloon angioplasty WITHOUT routine stenting (bailout stenting only).',
        'ALL FMD patients need one-time head-to-pelvis CTA or MRA to screen for cerebral/visceral aneurysms and dissections.',
      ],
      takeHomeMessage:
        'Manage multifocal renal FMD with balloon angioplasty without routine stenting, antiplatelet therapy, and mandatory one-time head-to-pelvis CTA/MRA screening for occult aneurysms.',
      references: [
        {
          citation: 'Gornik HL, Persu A, Adlam D, et al. First International Consensus on the diagnosis and management of fibromuscular dysplasia. Vasc Med. 2019;24(2):164-189.',
          year: '2019',
          doiOrPmid: 'PMID: 30648921',
          url: 'https://pubmed.ncbi.nlm.nih.gov/30648921/',
        },
      ],
    },
    guidelineReferences: ['2019 First International FMD Consensus', 'ESH 2023 Hypertension Guideline'],
    clinicalTrialReferences: ['US / European FMD Registry Consensus (2019)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_dkd_01',
    topic: 'Diabetic kidney disease',
    subtopic: 'Four-pillar pharmacotherapy in T2DM with CKD (RASi, SGLT2i, finerenone, semaglutide)',
    difficulty: 'Intermediate',
    stem: 'A 60-year-old woman with type 2 diabetes and CKD (eGFR 38 mL/min/1.73m², uACR 520 mg/g, HbA1c 64 mmol/mol, BMI 31 kg/m²) is already taking maximally tolerated irbesartan 300 mg daily, dapagliflozin 10 mg daily, metformin 500 mg BD, and atorvastatin 40 mg daily. Serum potassium is 4.4 mmol/L and BP is 126/74 mmHg. Based on FIDELIO-DKD, FIGARO-DKD, FLOW, and KDIGO 2022/2024 guidelines, which addition provides proven, additive kidney and cardiovascular protection?',
    labs: [
      { parameter: 'eGFR', value: '38 mL/min/1.73m²', referenceRange: '>60 mL/min/1.73m²', flag: 'Low' },
      { parameter: 'uACR', value: '520 mg/g', referenceRange: '<30 mg/g', flag: 'High' },
      { parameter: 'Serum Potassium', value: '4.4 mmol/L', referenceRange: '3.5–5.0 mmol/L', flag: 'Normal' },
      { parameter: 'HbA1c', value: '64 mmol/mol (8.0%)', referenceRange: '<53 mmol/mol', flag: 'High' },
    ],
    options: [
      'Add lisinopril 20 mg daily on top of irbesartan 300 mg daily for dual RAAS blockade',
      'Add finerenone (non-steroidal MRA; eligible with eGFR ≥25, persistent uACR ≥30 mg/g, and K+ ≤4.8 mmol/L) and/or once-weekly subcutaneous semaglutide (GLP-1 RA validated for primary kidney outcomes in FLOW)',
      'Stop dapagliflozin because eGFR is below 45 mL/min/1.73m² and start pioglitazone',
      'Discontinue metformin immediately because metformin is strictly contraindicated once eGFR falls below 45 mL/min/1.73m²',
      'Add aliskiren (direct renin inhibitor) to irbesartan to eliminate residual albuminuria',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Modern diabetic kidney disease care rests on four disease-modifying pillars: (1) maximally tolerated RAS inhibitor, (2) SGLT2 inhibitor, (3) non-steroidal MRA finerenone (KDIGO 2022/2024 Grade 2A for T2DM with eGFR ≥25, persistent uACR ≥30 mg/g, and normal K+ ≤4.8 mmol/L, based on FIDELIO-DKD and FIGARO-DKD/FIDELITY), and (4) GLP-1 receptor agonist semaglutide (proven in FLOW, NEJM 2024, to reduce primary kidney failure/≥50% eGFR loss/renal or CV death by 24%, HR 0.76, and all-cause death by 20%). With K+ 4.4 mmol/L, eGFR 38, HbA1c 8.0%, and BMI 31, adding finerenone and/or semaglutide directly targets residual cardiorenal risk.',
      optionBreakdowns: [
        'Incorrect. Dual RAAS blockade (ACEi + ARB) is strictly contraindicated (ONTARGET, VA NEPHRON-D) due to hyperkalaemia, hypotension, and AKI without renal benefit.',
        'Correct. Both finerenone (FIDELIO/FIGARO) and semaglutide (FLOW) are proven cardiorenal pillars layered on top of RASi + SGLT2i.',
        'Incorrect. SGLT2 inhibitors are initiated down to eGFR 20 and continued below 20; pioglitazone causes fluid retention and heart failure.',
        'Incorrect. KDIGO 2022 Diabetes in CKD permits metformin down to eGFR 30 mL/min/1.73m² (halving dose when eGFR 30–44, stopping only when eGFR <30).',
        'Incorrect. Combining aliskiren with ACEi/ARB (ALTITUDE trial) increased hyperkalaemia, stroke, and AKI and is contraindicated.',
      ],
      pathophysiology:
        'Finerenone selectively blocks pathological mineralocorticoid receptor overactivation driving tubulointerstitial inflammation and fibrosis (with less hyperkalaemia and gynaecomastia than spironolactone), while semaglutide reduces glomerular inflammation, oxidative stress, weight, and blood pressure.',
      clinicalReasoning:
        'Check finerenone eligibility criteria: T2DM + eGFR ≥25 + uACR ≥30 mg/g + K+ ≤4.8 mmol/L (start 10 mg if eGFR 25–59, 20 mg if eGFR ≥60; recheck K+ at 4 weeks).',
      kdigoRecommendation:
        'KDIGO 2022 Diabetes in CKD and KDIGO 2024 CKD endorse RASi + SGLT2i + finerenone + GLP-1 RA (semaglutide) as layered cardiorenal therapy.',
      europeanAndAmericanGuidelines:
        'ADA/KDIGO Consensus and EASD/ERA endorse four-pillar therapy in T2DM with albuminuric CKD and confirm metformin continuation (dose-reduced) at eGFR 30–44 mL/min/1.73m².',
      supportingTrials:
        'FIDELIO-DKD (NEJM 2020, HR 0.82), FIGARO-DKD (NEJM 2021, CV HR 0.87), and FLOW (NEJM 2024, semaglutide primary kidney/CV death composite HR 0.76, P=0.0003).',
      examPearls: [
        'Four pillars of T2DM-CKD: RASi + SGLT2i + Finerenone (nsMRA) + Semaglutide (GLP-1 RA).',
        'Finerenone initiation cut-offs: eGFR ≥25 mL/min/1.73m² AND K+ ≤4.8 mmol/L (10 mg if eGFR 25–59; 20 mg if ≥60).',
        'Metformin eGFR cut-offs (KDIGO): full dose ≥45, halve dose (max 1,000 mg/day) at 30–44, STOP <30 mL/min/1.73m².',
      ],
      takeHomeMessage:
        'In T2DM with persistent albuminuria despite RASi + SGLT2i, add finerenone (when eGFR ≥25 and K+ ≤4.8 mmol/L) and semaglutide (FLOW) for additive cardiorenal protection.',
      references: [
        {
          citation: 'Perkovic V, Tuttle KR, Rossing P, et al. Effects of Semaglutide on Chronic Kidney Disease in Patients with Type 2 Diabetes (FLOW). N Engl J Med. 2024;391(2):109-121.',
          year: '2024',
          doiOrPmid: 'PMID: 38785209',
          url: 'https://pubmed.ncbi.nlm.nih.gov/38785209/',
        },
        {
          citation: 'Bakris GL, Agarwal R, Anker SD, et al. Effect of Finerenone on Chronic Kidney Disease Outcomes in Type 2 Diabetes (FIDELIO-DKD). N Engl J Med. 2020;383(23):2219-2229.',
          year: '2020',
          doiOrPmid: 'PMID: 33264825',
          url: 'https://pubmed.ncbi.nlm.nih.gov/33264825/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2022 Diabetes in CKD Guideline', 'KDIGO 2024 CKD Guideline'],
    clinicalTrialReferences: ['FLOW (2024)', 'FIDELIO-DKD (2020)', 'FIGARO-DKD (2021)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_dkd_02',
    topic: 'Diabetic kidney disease',
    subtopic: 'Indications for kidney biopsy in T2DM and euglycaemic DKA sick-day rules',
    difficulty: 'Advanced',
    stem: 'A 52-year-old man with a 2-year history of well-controlled type 2 diabetes (HbA1c 49 mmol/mol, no diabetic retinopathy on recent dilated fundoscopy) presents with abrupt onset of severe nephrotic syndrome over 6 weeks (uPCR 11.4 g/g, serum albumin 19 g/L), dysmorphic microscopic haematuria with red-cell casts, and rapid eGFR drop from 88 to 44 mL/min/1.73m². What is the most appropriate next diagnostic step?',
    labs: [
      { parameter: 'Duration of T2DM / Retinopathy', value: '2 years / No retinopathy', referenceRange: 'Classic DKD >5–10 yrs + retinopathy', flag: 'Critical' },
      { parameter: 'uPCR', value: '11.4 g/g (abrupt over 6 weeks)', referenceRange: '<0.15 g/g', flag: 'Critical' },
      { parameter: 'Urine Microscopy', value: 'Dysmorphic RBCs + RBC casts', referenceRange: 'Bland in classic DKD', flag: 'Critical' },
    ],
    options: [
      'Assume diabetic nephropathy without biopsy because diabetes is the single commonest cause of nephrotic proteinuria',
      'Perform an urgent native kidney biopsy and full glomerulonephritis/paraprotein serologic workup because short diabetes duration, abrupt nephrotic onset, active urinary sediment (RBC casts), rapid eGFR decline, and absent retinopathy strongly point to non-diabetic kidney disease (NDKD)',
      'Start empirical IV cyclophosphamide before biopsy because RBC casts guarantee ANCA vasculitis',
      'Simply add finerenone and recheck urine protein in 6 months',
      'Order a nuclear MAG3 renogram as the definitive test to exclude membranous nephropathy',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Classic diabetic kidney disease progresses insidiously over years from micro- to macroalbuminuria with a bland urinary sediment and usually coexists with diabetic retinopathy. Multiple red flags here demand an urgent native kidney biopsy and serologic screen (anti-PLA2R, ANCA, ANA/dsDNA, complements, SPEP/UPEP/FLC, viral serology): (1) abrupt explosive nephrotic syndrome over 6 weeks, (2) active nephritic sediment with dysmorphic RBCs and RBC casts, (3) rapid eGFR fall (88 → 44), (4) short diabetes duration (2 years) with well-controlled HbA1c, and (5) absent diabetic retinopathy. Up to 30–50% of biopsied atypical T2DM patients have isolated or superimposed treatable NDKD (e.g., MN, IgAN, FSGS, amyloidosis, or crescentic GN).',
      optionBreakdowns: [
        'Incorrect. Assuming DKD in the face of five classic NDKD red flags misses treatable primary or paraprotein-mediated glomerulonephritis.',
        'Correct. Urgent kidney biopsy plus comprehensive serology is essential to diagnose and treat underlying non-diabetic glomerular disease.',
        'Incorrect. Empirical cyclophosphamide without biopsy/serology could mismanage amyloidosis, infection-related GN, or membranous nephropathy.',
        'Incorrect. Deferring diagnosis for 6 months risks irreversible crescentic or nephrotic kidney loss.',
        'Incorrect. MAG3 renography evaluates renal perfusion/obstruction, not glomerular histology.',
      ],
      pathophysiology:
        'Diabetic glomerulosclerosis (Kimmelstiel-Wilson nodules, GBM thickening, mesangial expansion) evolves slowly via chronic hyperglycaemia and haemodynamic stress, rarely causing sudden explosive nephrotic syndrome or red-cell casts.',
      clinicalReasoning:
        'Recognising NDKD biopsy triggers in diabetic patients is a classic ESENeph clinical judgement stem.',
      kdigoRecommendation:
        'KDIGO 2022 Diabetes in CKD advises kidney biopsy when clinical features are atypical for DKD: abrupt heavy proteinuria, active urinary sediment, rapid eGFR decline, short diabetes duration (<5 years in T1DM), or systemic disease signs.',
      europeanAndAmericanGuidelines:
        'European and US nephrology guidelines highlight absent retinopathy (especially in T1DM, and supportive alongside abrupt course/active sediment in T2DM) as a major prompt for biopsy evaluation.',
      supportingTrials:
        'Large diabetic kidney biopsy registries consistently show high rates of treatable NDKD (membranous, IgAN, AIN, paraprotein disease) when atypical criteria are applied.',
      examPearls: [
        'Red flags for NDKD in diabetes: abrupt nephrotic syndrome, active sediment (RBC casts/acanthocytes), rapid eGFR decline, absent retinopathy, refractory systemic features, monoclonal gammopathy.',
        'Never forget SGLT2i sick-day rules in DKD: pause SGLT2i during acute illness, vomiting, fasting, or major surgery to prevent euglycaemic ketoacidosis.',
      ],
      takeHomeMessage:
        'Abrupt nephrotic syndrome, active urinary sediment (RBC casts), rapid eGFR loss, and absent retinopathy in short-duration diabetes mandate kidney biopsy to exclude treatable non-diabetic kidney disease.',
      references: [
        {
          citation: 'Kidney Disease: Improving Global Outcomes (KDIGO) Diabetes Work Group. KDIGO 2022 Clinical Practice Guideline for Diabetes Management in Chronic Kidney Disease. Kidney Int. 2022;102(5S):S1-S127.',
          year: '2022',
          doiOrPmid: 'PMID: 36272764',
          url: 'https://pubmed.ncbi.nlm.nih.gov/36272764/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2022 Diabetes in CKD Guideline'],
    clinicalTrialReferences: ['CREDENCE (2019)', 'DAPA-CKD (2020)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_hered_01',
    topic: 'Inherited kidney diseases',
    subtopic: 'KDIGO 2025 ADPKD Mayo Imaging Classification, tolvaptan eligibility, and monitoring',
    difficulty: 'Advanced',
    stem: 'A 34-year-old man with genetically confirmed PKD1-associated ADPKD has eGFR 64 mL/min/1.73m² and controlled BP 108/68 mmHg on ramipril 10 mg daily. Kidney MRI demonstrates bilateral symmetric cystic enlargement with height-adjusted total kidney volume (htTKV) placing him in Mayo Imaging Classification Class 1D (predicted rapid progression). Baseline liver function tests are normal. According to the KDIGO 2025 ADPKD Guideline, what is the most appropriate disease-modifying therapy and mandatory safety monitoring protocol?',
    labs: [
      { parameter: 'eGFR', value: '64 mL/min/1.73m²', referenceRange: '>90 mL/min/1.73m²', flag: 'Low' },
      { parameter: 'Mayo Imaging Class', value: 'Class 1D (Rapid Progressor)', referenceRange: '1C–1E rapid progression', flag: 'Critical' },
      { parameter: 'Blood Pressure', value: '108/68 mmHg', referenceRange: '≤110/75 mmHg (HALT-PKD)', flag: 'Normal' },
    ],
    options: [
      'Initiate oral everolimus (mTOR inhibitor) because mTOR blockade halts cyst growth and preserves eGFR in RCTs',
      'Offer oral tolvaptan (V2 receptor antagonist; split-dose regimen) with counselling on aquaresis/hydration and MANDATORY monthly liver function test (ALT/AST/bilirubin) monitoring for the first 18 months (then every 3 months thereafter) to detect idiosyncratic drug-induced liver injury',
      'Defer tolvaptan until eGFR falls below 15 mL/min/1.73m² because early use accelerates cyst rupture',
      'Prescribe octreotide LAR first-line for all Mayo Class 1D patients as KDIGO Grade 1A therapy',
      'Raise his blood pressure target to 140/90 mmHg because intensive BP lowering harms renal perfusion in young ADPKD',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'The KDIGO 2025 Clinical Practice Guideline for ADPKD (Kidney Int 2025, PMID: 39848759) recommends initiating tolvaptan (Grade 1B) in adults with ADPKD aged ≤55 years with eGFR ≥25 mL/min/1.73m² who have demonstrated or predicted rapid progression—specifically Mayo Imaging Class 1C, 1D, or 1E (symmetric typical ADPKD) or rapid eGFR decline (≥3 mL/min/1.73m²/year). Tolvaptan slows total kidney volume growth and eGFR decline (TEMPO 3:4, REPRISE), but carries an ~4–5% risk of idiosyncratic hepatocellular injury requiring MANDATORY monthly liver transaminase and bilirubin monitoring for the first 18 months and every 3 months thereafter.',
      optionBreakdowns: [
        'Incorrect. mTOR inhibitors (everolimus, sirolimus) failed to slow eGFR decline in ADPKD RCTs while causing substantial mucositis, proteinuria, and dyslipidaemia.',
        'Correct. Mayo Class 1D with eGFR 64 at age 34 is a textbook KDIGO 2025 Grade 1B indication for tolvaptan plus strict monthly LFT surveillance for 18 months.',
        'Incorrect. Tolvaptan is initiated at eGFR ≥25 mL/min/1.73m² (earlier initiation yields greater absolute years of kidney survival); starting at eGFR <15 is too late.',
        'Incorrect. Somatostatin analogues are reserved primarily for severe symptomatic polycystic liver disease, not first-line renal protection over tolvaptan.',
        'Incorrect. HALT-PKD and KDIGO 2025 recommend an intensive BP target ≤110/75 mmHg (home BP) in young adults (18–49 years) with preserved eGFR >60 and ADPKD.',
      ],
      pathophysiology:
        'Loss of polycystin-1/2 reduces intracellular Ca2+ and elevates tubular cAMP; vasopressin V2 receptor stimulation further increases cAMP, driving cyst epithelial proliferation and Cl-/fluid secretion. Tolvaptan antagonises V2 receptors, lowering intracellular cAMP.',
      clinicalReasoning:
        'Distinguish typical symmetric ADPKD (Mayo Class 1A–1E; 1C–1E = rapid progressors eligible for tolvaptan) from atypical asymmetric/focal Class 2 ADPKD (slow progression, NOT eligible for tolvaptan).',
      kdigoRecommendation:
        'KDIGO 2025 ADPKD (PMID: 39848759) recommends tolvaptan (1B) for rapid progressors (Mayo 1C–1E, eGFR ≥25), BP ≤110/75 mmHg in adults 18–49 with eGFR >60 (HALT-PKD), and targeted MRA intracranial aneurysm screening in patients with family/personal history of aneurysm/SAH or high-risk occupations.',
      europeanAndAmericanGuidelines:
        'ERA WGIKD 2022 and KDIGO 2025 align on Mayo Class 1C–1E stratification, split-dose tolvaptan (45/15 → 60/30 → 90/30 mg), monthly LFTs × 18 months then 3-monthly, and avoiding SGLT2i simultaneously with tolvaptan until dedicated ADPKD safety/efficacy RCTs report.',
      supportingTrials:
        'TEMPO 3:4 (NEJM 2012): tolvaptan halved TKV growth (2.8% vs 5.5%/yr) and slowed eGFR decline. REPRISE (NEJM 2017): confirmed eGFR preservation down to eGFR 25 mL/min/1.73m². HALT-PKD (NEJM 2014): BP 95/60–110/75 slowed TKV growth by 14%.',
      examPearls: [
        'Mayo Imaging Class 1C, 1D, 1E = rapid ADPKD progression → offer tolvaptan (if eGFR ≥25, age ≤55).',
        'Tolvaptan mandatory liver safety monitoring: monthly LFTs for 18 months, then every 3 months indefinitely (stop permanently if ALT/AST >3× ULN or Hy’s law).',
        'HALT-PKD BP target in young ADPKD (age 18–49, eGFR >60): ≤110/75 mmHg using RASi first-line.',
      ],
      takeHomeMessage:
        'Under KDIGO 2025, offer tolvaptan to adults with rapidly progressive ADPKD (Mayo Class 1C–1E, eGFR ≥25) with mandatory monthly LFT monitoring for the first 18 months.',
      references: [
        {
          citation: 'Kidney Disease: Improving Global Outcomes (KDIGO) ADPKD Work Group. KDIGO 2025 Clinical Practice Guideline for the Evaluation, Management, and Treatment of Autosomal Dominant Polycystic Kidney Disease (ADPKD). Kidney Int. 2025;107(2S):S1-S239.',
          year: '2025',
          doiOrPmid: 'PMID: 39848759',
          url: 'https://pubmed.ncbi.nlm.nih.gov/39848759/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2025 ADPKD Guideline'],
    clinicalTrialReferences: ['TEMPO 3:4 (2012)', 'REPRISE (2017)', 'HALT-PKD (2014)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_paed_01',
    topic: 'Paediatric nephrology',
    subtopic: 'Shiga toxin-producing E. coli HUS (STEC-HUS) and the ECULISHU RCT',
    difficulty: 'Expert / Consultant',
    stem: 'A 5-year-old boy presents 5 days after bloody diarrhoea with microangiopathic haemolytic anaemia (Hb 74 g/L, schistocytes, LDH 1,850 U/L), thrombocytopenia (platelets 38 × 10⁹/L), and oligoanuric AKI (creatinine 240 µmol/L). Stool PCR confirms Shiga toxin-producing Escherichia coli (STEC) O157:H7. He is alert and neurologically intact with no seizures, focal deficits, or cardiac involvement. Based on the randomised double-blind ECULISHU trial (JASN 2023), what is the most evidence-based management?',
    labs: [
      { parameter: 'Haemoglobin / Platelets', value: '74 g/L / 38 × 10⁹/L', referenceRange: 'MAHA + Thrombocytopenia', flag: 'Critical' },
      { parameter: 'Serum Creatinine', value: '240 µmol/L', referenceRange: '25–45 µmol/L (child)', flag: 'Critical' },
      { parameter: 'Stool PCR', value: 'STEC O157:H7 Positive', referenceRange: 'Negative', flag: 'Critical' },
      { parameter: 'Neurological Status', value: 'Alert, GCS 15, no seizures', referenceRange: 'Uncomplicated CNS', flag: 'Normal' },
    ],
    options: [
      'Administer empirical bactericidal antibiotics (ciprofloxacin + metronidazole) immediately to eradicate intestinal STEC',
      'Provide meticulous supportive care (early isotonic fluid/volume management, blood pressure control, red-cell transfusion if needed, and KRT for uraemic/fluid/electrolyte indications) WITHOUT routine eculizumab, as ECULISHU showed eculizumab did not improve acute kidney outcomes at day 60 in uncomplicated paediatric STEC-HUS',
      'Mandate urgent eculizumab for every child with STEC-HUS because ECULISHU proved it eliminates the need for acute dialysis',
      'Perform daily therapeutic plasma exchange for 14 days plus fresh frozen plasma infusions',
      'Administer loperamide and platelet transfusions immediately to correct thrombocytopenia before dialysis',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'The landmark French multicentre double-blind placebo-controlled ECULISHU trial (JASN 2023, PMID: 37303085, n=100 children with STEC-HUS without severe extrarenal/CNS involvement) demonstrated that routine early eculizumab did NOT reduce the proportion of children requiring KRT within 48 hours or improve acute kidney recovery at day 60 compared with placebo (although fewer eculizumab-treated children had residual renal sequelae at 1 year in secondary analysis, primary acute renal outcomes were neutral). Meticulous supportive care—careful isotonic volume management, antihypertensives, judicious RBC transfusion, and dialysis if indicated—remains the cornerstone of uncomplicated STEC-HUS management.',
      optionBreakdowns: [
        'Incorrect. Bactericidal antibiotics (especially fluoroquinolones and co-trimoxazole) induce phage-mediated Shiga toxin release and worsen HUS risk.',
        'Correct. ECULISHU confirmed that routine eculizumab does not accelerate acute kidney recovery in uncomplicated paediatric STEC-HUS; supportive care remains first-line (while eculizumab may still be considered off-label in life-threatening severe CNS/cardiac STEC-HUS, or in complement-mediated aHUS).',
        'Incorrect. ECULISHU was neutral on its primary acute kidney endpoint (need for KRT after 48 hours and day-60 renal outcome).',
        'Incorrect. Plasma exchange has no proven benefit in STEC-HUS (unlike TTP with ADAMTS13 <10%).',
        'Incorrect. Antimotility agents (loperamide) prolong toxin exposure, and routine platelet transfusion fuels microvascular thrombosis (avoid unless active life-threatening bleeding or invasive procedure).',
      ],
      pathophysiology:
        'Shiga toxin (Stx2) binds glomerular endothelial Gb3 receptors, inhibiting ribosomal protein synthesis, causing endothelial swelling/detachment, platelet-fibrin microthrombi, and mechanical RBC shearing (MAHA). Unlike genetic aHUS, complement activation is secondary rather than the primary driver.',
      clinicalReasoning:
        'Always distinguish STEC-HUS (bloody diarrhoea, stool Stx PCR+, supportive therapy first-line) from complement-mediated aHUS (immediate C5 inhibition with eculizumab/ravulizumab) and TTP (ADAMTS13 <10%, immediate PLEX + steroids + caplacizumab).',
      kdigoRecommendation:
        'KDIGO Controversies Conference on aHUS and paediatric nephrology consensus emphasise supportive care in STEC-HUS and reserving C5 blockade primarily for complement-mediated TMA/aHUS.',
      europeanAndAmericanGuidelines:
        'European paediatric nephrology guidelines incorporate ECULISHU (2023): do not routinely administer eculizumab to uncomplicated STEC-HUS; avoid antibiotics, antidiarrhoeals, NSAIDs, and routine platelet transfusions.',
      supportingTrials:
        'ECULISHU (JASN 2023, PMID: 37303085): double-blind RCT of eculizumab vs placebo in 100 children with STEC-HUS showed no difference in acute KRT requirement or day-60 renal recovery.',
      examPearls: [
        'ECULISHU (JASN 2023): routine eculizumab did NOT improve acute KRT or day-60 kidney outcomes in paediatric STEC-HUS.',
        'Avoid antibiotics, antimotility agents, NSAIDs, and routine platelet transfusions in STEC-HUS.',
        'Always exclude TTP (ADAMTS13 activity <10%) and genetic complement-mediated aHUS in atypical/non-diarrhoeal TMA.',
      ],
      takeHomeMessage:
        'Meticulous supportive care (and avoidance of antibiotics/antimotility agents/routine platelets) remains the cornerstone of uncomplicated paediatric STEC-HUS; ECULISHU showed no acute kidney benefit from routine eculizumab.',
      references: [
        {
          citation: 'Garnier A, Brochard K, Kwon T, et al. Efficacy and Safety of Eculizumab in Pediatric Patients Affected by Shiga Toxin-Related Hemolytic and Uremic Syndrome: A Randomized, Placebo-Controlled Trial (ECULISHU). J Am Soc Nephrol. 2023;34(9):1561-1573.',
          year: '2023',
          doiOrPmid: 'PMID: 37303085',
          url: 'https://pubmed.ncbi.nlm.nih.gov/37303085/',
        },
      ],
    },
    guidelineReferences: ['European Paediatric STEC-HUS Guidance'],
    clinicalTrialReferences: ['ECULISHU (2023)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_preg_01',
    topic: 'Pregnancy and kidney disease',
    subtopic: 'Pre-conception immunosuppression switching and pre-eclampsia prophylaxis in CKD/transplant',
    difficulty: 'Advanced',
    stem: 'A 31-year-old woman who received a living-donor kidney transplant 3 years ago (stable baseline creatinine 86 µmol/L, uPCR 12 mg/mmol, BP 122/76 mmHg) attends pre-conception counselling. Her current medications are tacrolimus 3 mg BD, mycophenolate mofetil (MMF) 750 mg BD, prednisolone 5 mg OD, and ramipril 5 mg OD. Which pre-conception medication modification and antenatal prophylaxis plan is safest and most evidence-based?',
    labs: [
      { parameter: 'Serum Creatinine', value: '86 µmol/L (stable 3 years)', referenceRange: '45–85 µmol/L', flag: 'Normal' },
      { parameter: 'uPCR', value: '12 mg/mmol', referenceRange: '<15 mg/mmol', flag: 'Normal' },
      { parameter: 'Current Regimen', value: 'Tacrolimus + MMF + Pred + Ramipril', referenceRange: 'Teratogens: MMF & Ramipril', flag: 'High' },
    ],
    options: [
      'Continue MMF until a positive pregnancy test is obtained, then stop all immunosuppression during the first trimester',
      'Switch MMF to azathioprine at least 6–12 weeks BEFORE conception (verifying stable graft function and excluding rejection), switch ramipril to pregnancy-safe antihypertensive therapy (labetalol, nifedipine, or methyldopa) before/at positive test, continue tacrolimus and prednisolone with frequent trough monitoring, and commence low-dose aspirin (75–150 mg daily) from 12 weeks gestation for pre-eclampsia prophylaxis',
      'Switch tacrolimus to sirolimus and keep ramipril throughout the second trimester to prevent pre-eclampsia',
      'Advise that pregnancy is strictly contraindicated in all kidney transplant recipients regardless of graft function',
      'Replace both tacrolimus and MMF with belatacept and losartan prior to conception',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Successful pregnancy after kidney transplantation requires ≥1 year of stable graft function without recent rejection, minimal proteinuria, and controlled BP, plus proactive pre-conception removal of teratogens: (1) Mycophenolate mofetil (MMF) is a potent human teratogen (EMFO/mycophenolate embryopathy: microtia, cleft lip/palate, congenital heart defects, ~45% miscarriage rate) and MUST be switched to azathioprine at least 6–12 weeks BEFORE conception with stability verification; (2) ACE inhibitors/ARBs (ramipril) cause fetal renal dysplasia, oligohydramnios, and skull hypoplasia (especially 2nd/3rd trimester) and must be switched to labetalol, nifedipine, or methyldopa; (3) tacrolimus and prednisolone are safe to continue (monitor whole-blood tacrolimus troughs frequently as volume of distribution/CYP3A4 changes increase dose needs by 20–50%); and (4) low-dose aspirin 75–150 mg daily from week 12 significantly reduces pre-eclampsia in CKD/transplant pregnancies (ASPRE/UKKA/KDIGO).',
      optionBreakdowns: [
        'Incorrect. Waiting until a positive pregnancy test exposes the fetus to MMF during critical early organogenesis, and stopping all immunosuppression precipitates catastrophic allograft rejection.',
        'Correct. Pre-conception MMF → azathioprine switch (≥6–12 weeks ahead), ramipril → labetalol/nifedipine, continuing tacrolimus/prednisolone, and aspirin from 12 weeks matches UKKA/KDIGO/ERA pregnancy guidelines.',
        'Incorrect. Sirolimus (mTORi) is contraindicated in pregnancy (teratogenic/impairs fetal growth) and ramipril causes severe fetopathy in trimesters 2–3.',
        'Incorrect. Pregnancy is safe and widely successful in stable kidney transplant recipients with good baseline function (Cr <125 µmol/L, minimal proteinuria, controlled BP).',
        'Incorrect. Losartan (ARB) is teratogenic/fetotoxic and belatacept lacks adequate human pregnancy safety data.',
      ],
      pathophysiology:
        'Pregnancy increases plasma volume, GFR, and CYP3A4 activity while reducing serum albumin—altering total vs free tacrolimus fractions and lowering whole-blood troughs—while endothelial dysfunction in CKD elevates sFlt-1/PlGF ratios and pre-eclampsia risk.',
      clinicalReasoning:
        'Memorise the pregnancy-safe vs teratogenic renal pharmacopoeia: SAFE = tacrolimus, ciclosporin, azathioprine, prednisolone, hydroxychloroquine, labetalol, nifedipine, methyldopa, aspirin; AVOID = MMF/MPA, cyclophosphamide, methotrexate, mTORi (sirolimus/everolimus), ACEi/ARB, warfarin, SGLT2i.',
      kdigoRecommendation:
        'KDIGO 2009 Transplant and UKKA 2019 Pregnancy & Renal Disease guidelines mandate pre-conception MMF → azathioprine switch ≥6 weeks before conception, ACEi/ARB withdrawal, and aspirin 75–150 mg from 12 weeks.',
      europeanAndAmericanGuidelines:
        'UKKA 2019 Pregnancy and Renal Disease Guideline and ERA DESCARTES emphasise target BP ≤135/85 mmHg in pregnancy (CHAP/CHIPS), low-dose aspirin 150 mg from 12 weeks, and multidisciplinary obstetric-nephrology care.',
      supportingTrials:
        'ASPRE (NEJM 2017): aspirin 150 mg nightly from 11–14 weeks reduced preterm pre-eclampsia by 62% (OR 0.38). CHAP (NEJM 2022): treating chronic hypertension in pregnancy to <140/90 reduced adverse maternal/fetal outcomes.',
      examPearls: [
        'Switch MMF → Azathioprine at least 6–12 weeks BEFORE trying to conceive!',
        'Safe in pregnancy: Tacrolimus, Ciclosporin, Azathioprine, Prednisolone, Hydroxychloroquine, Labetalol, Nifedipine, Methyldopa.',
        'Start low-dose aspirin (75–150 mg daily) from 12 weeks gestation in ALL women with CKD or kidney transplant.',
      ],
      takeHomeMessage:
        'Before conception in a transplant recipient, switch MMF to azathioprine ≥6–12 weeks ahead, stop ramipril, continue tacrolimus/prednisolone with close monitoring, and start low-dose aspirin from week 12.',
      references: [
        {
          citation: 'Wiles K, Chappell L, Clark K, et al. Clinical practice guideline on pregnancy and renal disease. BMC Nephrol. 2019;20(1):401.',
          year: '2019',
          doiOrPmid: 'PMID: 31672135',
          url: 'https://pubmed.ncbi.nlm.nih.gov/31672135/',
        },
      ],
    },
    guidelineReferences: ['UKKA 2019 Pregnancy and Renal Disease Guideline', 'KDIGO 2009 Transplant Guideline'],
    clinicalTrialReferences: ['ASPRE (2017)', 'CHAP (2022)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_pharm_01',
    topic: 'Renal pharmacology',
    subtopic: 'Antimicrobial neurotoxicity (cefepime) and anticoagulant dosing in advanced CKD/KRT',
    difficulty: 'Intermediate',
    stem: 'A 72-year-old woman on maintenance haemodialysis (residual urine output 0 mL/day) is hospitalised for Pseudomonas aeruginosa bacteraemia and inadvertently prescribed unadjusted full-dose IV cefepime 2 g every 8 hours. Four days later she develops progressive confusion, multifocal myoclonus, aphasia, and non-convulsive status epilepticus on EEG (triphasic waves and generalised periodic discharges). Brain MRI excludes acute stroke and serum electrolytes are normal. What is the underlying mechanism and immediate management?',
    labs: [
      { parameter: 'Cefepime Regimen', value: '2 g IV q8h (unadjusted in ESKD)', referenceRange: 'ESKD dose: 1 g post-HD / q24h', flag: 'Critical' },
      { parameter: 'EEG Finding', value: 'Generalised periodic discharges / NCSE', referenceRange: 'Normal background', flag: 'Critical' },
      { parameter: 'Brain MRI & Electrolytes', value: 'Normal / no acute stroke', referenceRange: 'Excludes structural lesion', flag: 'Normal' },
    ],
    options: [
      'Cefepime is hepatically cleared so toxicity is impossible; continue cefepime and add IV phenytoin alone',
      'Cefepime-induced neurotoxicity due to >85% renal clearance and CNS GABA-A receptor antagonism; immediately discontinue cefepime, switch to a renally adjusted alternative anti-pseudomonal agent, and perform urgent haemodialysis (which removes ~70% of cefepime in a single 3–4 h session)',
      'Uraemic encephalopathy unrelated to antibiotics; increase cefepime to 2 g q6h while treating sepsis',
      'Switch to unadjusted imipenem-cilastatin 1 g q6h because carbapenems have zero seizure risk in ESKD',
      'Administer flumazenil as a specific antidote to cephalosporin neurotoxicity',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Cefepime is ~85% renally excreted unchanged; in ESKD its elimination half-life rises from ~2 hours to >13–18 hours, leading to high CSF penetration and competitive antagonism of inhibitory GABA-A receptors. Classic cefepime neurotoxicity manifests after 3–5 days with encephalopathy, myoclonus, aphasia, and non-convulsive status epilepticus (NCSE). Immediate drug cessation plus urgent haemodialysis (cefepime has low protein binding ~20% and low MW 480 Da, so a single 3–4 h high-flux HD session removes ~68–70% of drug) accelerates neurological recovery.',
      optionBreakdowns: [
        'Incorrect. Cefepime is predominantly renally cleared (~85%) and is one of the commonest iatrogenic causes of encephalopathy/NCSE in CKD and dialysis patients.',
        'Correct. Stopping cefepime, switching antimicrobial coverage, and dialysing off accumulated drug reverses GABA-A antagonism rapidly.',
        'Incorrect. Continuing unadjusted cefepime leads to refractory status epilepticus, coma, and death.',
        'Incorrect. Imipenem-cilastatin carries an even HIGHER seizure risk in renal impairment due to cilastatin/imipenem accumulation.',
        'Incorrect. Flumazenil antagonises benzodiazepines and can PRECIPITATE seizures in cefepime-induced GABA-A blockade.',
      ],
      pathophysiology:
        'Impaired renal clearance plus uraemic disruption of blood-brain barrier organic anion transporters increases CSF cefepime concentration, blocking GABA-A inhibitory neurotransmission and lowering seizure threshold.',
      clinicalReasoning:
        'In any CKD/HD patient developing subacute confusion + myoclonus + triphasic waves/NCSE within days of starting beta-lactams, ALWAYS audit antimicrobial renal dosing (cefepime, imipenem, aciclovir/valaciclovir, baclofen, gabapentin/pregabalin).',
      kdigoRecommendation:
        'KDIGO 2024 CKD Chapter 4 emphasises medication stewardship, dose adjustment using cystatin C/creatinine eGFR, and avoiding renally cleared neurotoxins (cefepime, baclofen, gabapentinoids, aciclovir) without renal adjustment.',
      europeanAndAmericanGuidelines:
        'European and US renal pharmacy guidelines highlight cefepime, valaciclovir/aciclovir, and baclofen as high-alert dialysable neurotoxins in CKD G4–G5D.',
      supportingTrials:
        'Pharmacokinetic and systematic review cohorts confirm ~68–70% cefepime clearance per high-flux HD session and rapid clinical recovery once recognised.',
      examPearls: [
        'Classic dialysable neurotoxins in ESKD: Cefepime (NCSE/myoclonus), Aciclovir/Valaciclovir (hallucinations/ataxia), Baclofen (coma within 1–2 doses — AVOID in CKD G4–G5D!), Gabapentin/Pregabalin (somnolence/myoclonus).',
        'High-flux HD rapidly removes cefepime (~70%), aciclovir, and baclofen.',
        'Among anticoagulants in CKD G4–G5D: dabigatran is 80% renally cleared (avoid in eGFR <30), whereas apixaban has the lowest renal clearance (~27%) among DOACs.',
      ],
      takeHomeMessage:
        'Confusion, myoclonus, and NCSE on unadjusted cefepime in ESKD signify cefepime neurotoxicity (GABA-A blockade); stop the drug immediately and perform urgent haemodialysis.',
      references: [
        {
          citation: 'Kidney Disease: Improving Global Outcomes (KDIGO) CKD Work Group. KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease (Chapter 4: Medication Management). Kidney Int. 2024;105(4S):S117-S314.',
          year: '2024',
          doiOrPmid: 'PMID: 38490803',
          url: 'https://pubmed.ncbi.nlm.nih.gov/38490803/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2024 CKD Guideline (Medication Stewardship)'],
    clinicalTrialReferences: ['KDIGO Medication Safety Review (2024)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_path_01',
    topic: 'Renal pathology',
    subtopic: 'MPGN pattern differentiation: C3 glomerulopathy vs immune-complex MPGN and monoclonal Ig',
    difficulty: 'Advanced',
    stem: 'A 58-year-old man presents with nephritic-nephrotic syndrome (eGFR 46 mL/min/1.73m², uPCR 4.2 g/g, dysmorphic haematuria) and persistently depressed serum C3 (0.31 g/L) with normal C4 (0.28 g/L). Native kidney biopsy shows a membranoproliferative glomerulonephritis (MPGN) pattern on light microscopy. Routine immunofluorescence on frozen tissue demonstrates bright 3+ C3 staining with trace/negative IgG, IgA, IgM, kappa, and lambda. Electron microscopy reveals ill-defined mesangial and subendothelial electron-dense deposits without intramembranous ribbon-like transformation. What is the essential next pathology AND clinical investigation before confirming primary C3 glomerulonephritis (C3GN)?',
    labs: [
      { parameter: 'Serum C3 / C4', value: 'C3 0.31 g/L (Low) / C4 0.28 g/L (Normal)', referenceRange: 'Alternative pathway activation', flag: 'Critical' },
      { parameter: 'Routine Frozen IF', value: 'C3 3+, IgG/IgA/IgM/κ/λ negative', referenceRange: 'C3 dominant (≥2 orders > Ig)', flag: 'Critical' },
      { parameter: 'Electron Microscopy', value: 'Mesangial + subendothelial deposits', referenceRange: 'No dense ribbon deposits (DDD)', flag: 'High' },
    ],
    options: [
      'No further testing is needed because frozen-section C3 dominance excludes paraprotein disease in all adults over age 50',
      'Perform pronase-digested paraffin immunofluorescence (to unmask hidden monoclonal immunoglobulin deposits) AND comprehensive monoclonal gammopathy screening (serum/urine immunofixation + serum free light chains), alongside alternative complement pathway genetic/autoantibody evaluation (C3 nephritic factor, anti-factor H)',
      'Order anti-PLA2R ELISA because C3-dominant MPGN is the classic histologic pattern of primary membranous nephropathy',
      'Diagnose Dense Deposit Disease (DDD) definitively based on subendothelial deposits alone',
      'Treat immediately with lifelong oral penicillin for post-streptococcal glomerulonephritis',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'C3 glomerulopathy (defined as C3 IF staining ≥2 orders of magnitude brighter than any immunoglobulin) encompasses C3GN (mesangial/subendothelial/subepithelial deposits) and Dense Deposit Disease (osmiophilic ribbon-like intramembranous transformation). Crucially, in adults aged ≥50 years presenting with a C3GN pattern on frozen IF, up to 40–65% harbour an underlying monoclonal gammopathy (MGRS) — either triggering alternative complement dysregulation (e.g., monoclonal anti-Factor H) OR producing "masked" monotypic IgG-kappa deposits that only become visible after pronase antigen retrieval on paraffin-embedded tissue! Therefore, pronase paraffin IF + SPEP/UPEP/immunofixation/SFLC + complement pathway workup are mandatory before diagnosing idiopathic C3GN.',
      optionBreakdowns: [
        'Incorrect. Over age 50, monoclonal gammopathy is the SINGLE most important hidden driver of C3-dominant MPGN and must never be missed.',
        'Correct. Pronase-digested paraffin IF unmasks cryptic monoclonal Ig deposits (proliferative GN with masked monoclonal Ig deposits), and full paraprotein + alternative complement workup directs clone-targeted vs complement-targeted therapy.',
        'Incorrect. Membranous nephropathy displays subepithelial IgG4/PLA2R spikes without endocapillary/mesangioproliferative MPGN.',
        'Incorrect. Dense Deposit Disease requires continuous, intensely osmiophilic, ribbon-like intramembranous transformation on EM—absent here.',
        'Incorrect. Post-infectious GN typically shows subepithelial "humps" and resolves with normalising C3 within 8–12 weeks; persistent low C3 in a 58-year-old requires MGRS and C3G evaluation.',
      ],
      pathophysiology:
        'Monoclonal immunoglobulins can act as autoantibodies stabilising C3 convertase or inhibiting Factor H, causing relentless alternative pathway consumption (low C3, normal C4) and glomerular C3 deposition; alternatively, crystalline/conformational monotypic Ig epitopes fail to bind routine frozen IF antibodies until unmasked by pronase protease digestion.',
      clinicalReasoning:
        'Age >50 + C3-dominant MPGN = ALWAYS think MGRS / masked monoclonal Ig deposits (pronase paraffin IF + immunofixation + SFLC)!',
      kdigoRecommendation:
        'KDIGO 2021 Glomerular Diseases (Chapter on C3G/MPGN) explicitly mandates monoclonal gammopathy evaluation (and pronase paraffin IF where available) in all adults ≥50 years with C3 glomerulopathy.',
      europeanAndAmericanGuidelines:
        'IKMG (International Kidney and Monoclonal Gammopathy Research Group) and KDIGO 2021 emphasise that treating the underlying B-cell/plasma-cell clone yields vastly superior renal survival compared with empirical immunosuppression in MGRS-associated C3G.',
      supportingTrials:
        'Mayo Clinic and French C3G cohorts demonstrated >40–65% prevalence of monoclonal gammopathy in C3G patients aged ≥50 years, with haematologic response predicting renal survival.',
      examPearls: [
        'C3G IF definition: C3 intensity ≥2 orders of magnitude brighter than any Ig.',
        'Age ≥50 + C3-dominant MPGN → ALWAYS order pronase paraffin IF + SPEP/UPEP/immunofixation + serum free light chains to exclude MGRS!',
        'DDD = sausage/ribbon-like intensely osmiophilic intramembranous deposits on EM; C3GN = mesangial/subendothelial/subepithelial deposits.',
      ],
      takeHomeMessage:
        'In any adult ≥50 years with C3-dominant MPGN, perform pronase paraffin immunofluorescence and full monoclonal gammopathy screening alongside alternative complement workup before diagnosing idiopathic C3GN.',
      references: [
        {
          citation: 'Kidney Disease: Improving Global Outcomes (KDIGO) Glomerular Diseases Work Group. KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases (Chapter 7: Ig- and Complement-Mediated Glomerular Diseases with an MPGN Pattern). Kidney Int. 2021;100(4S):S1-S276.',
          year: '2021',
          doiOrPmid: 'PMID: 34556256',
          url: 'https://pubmed.ncbi.nlm.nih.gov/34556256/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2021 Glomerular Diseases Guideline', 'IKMG MGRS Consensus'],
    clinicalTrialReferences: ['Mayo Clinic Masked Monoclonal Ig / C3G Cohort'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_ebm_01',
    topic: 'Epidemiology and evidence-based medicine',
    subtopic: 'Surrogate endpoints (eGFR slope, albuminuria) and intention-to-treat interpretation in nephrology RCTs',
    difficulty: 'Basic',
    stem: 'A Phase 3 randomised double-blind trial of a novel anti-proteinuric drug in CKD reports a statistically significant 34% reduction in uACR at 9 months and an improvement in chronic eGFR slope of +1.1 mL/min/1.73m²/year over 2 years compared with placebo. However, in an unrelated open-label trial (similar to EVOLVE), high crossover and treatment discontinuation diluted the unadjusted intention-to-treat (ITT) primary endpoint to HR 0.93 (P=0.11), whereas a post-hoc per-protocol analysis showed HR 0.78 (P=0.01). Which methodological interpretation is most accurate?',
    labs: [
      { parameter: 'Trial A Surrogate Outcome', value: '34% uACR drop; +1.1 mL/min/yr eGFR slope', referenceRange: 'Validated CKD surrogate threshold ≥0.75 mL/min/yr', flag: 'Normal' },
      { parameter: 'Trial B Primary ITT vs Per-Protocol', value: 'ITT HR 0.93 (P=0.11) vs PP HR 0.78', referenceRange: 'ITT preserves randomisation', flag: 'High' },
    ],
    options: [
      'A post-hoc per-protocol analysis always overrides a neutral intention-to-treat primary endpoint because it eliminates selection bias',
      'An eGFR slope improvement ≥0.75 mL/min/1.73m²/year and ≥30% uACR reduction are validated regulatory surrogate endpoints strongly predictive of clinical kidney failure benefit, whereas a neutral ITT primary endpoint cannot be overturned by post-hoc per-protocol analysis (which breaks randomisation and introduces healthy-adherer bias)',
      'Intention-to-treat analysis systematically exaggerates treatment efficacy when placebo patients cross over to active drug',
      'uACR reduction of 34% has zero correlation with ESKD risk in glomerular or diabetic kidney disease',
      'Short-term acute haemodynamic eGFR dips during the first 3 months invalidate chronic eGFR slope evaluation',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'In modern nephrology clinical trial methodology (NKF-FDA-EMA Scientific Workshops), both a ≥30% reduction in albuminuria (in albuminuric CKD/IgAN) and a chronic/total eGFR slope benefit of ≥0.5–0.75 mL/min/1.73m²/year over 2–3 years are validated surrogate endpoints predictive of hard ESKD outcomes (used for accelerated approval in IgAN trials like PROTECT and NefIgArd). Conversely, intention-to-treat (ITT) analysis preserves the balance of known and unknown confounders achieved by randomisation; while crossover biases ITT toward the null (conservative), breaking randomisation via post-hoc per-protocol analysis introduces severe healthy-adherer/confounding bias and cannot overturn a formally neutral primary ITT trial (classic lesson of EVOLVE).',
      optionBreakdowns: [
        'Incorrect. Per-protocol analysis BREAKS randomisation and introduces healthy-adherer and informative-censoring bias; it is strictly hypothesis-generating.',
        'Correct. Accurately synthesises both NKF-FDA-EMA validated CKD surrogate endpoints (≥30% uACR reduction, ≥0.75 mL/min/yr eGFR slope) and the primacy of ITT over post-hoc per-protocol analyses.',
        'Incorrect. Crossover and non-adherence dilute the difference between arms, biasing ITT TOWARD the null (underestimating—not exaggerating—true biological effect).',
        'Incorrect. Meta-analyses of >40 CKD RCTs proved ≥30% geometric mean uACR reduction strongly predicts lower clinical kidney failure risk.',
        'Incorrect. Separating acute (0–3 month haemodynamic) slope from chronic (3–24+ month) and total eGFR slope is specifically designed to handle reversible acute dips (as in SGLT2i/RASi trials).',
      ],
      pathophysiology:
        'Sustained glomerular injury accelerates nephron loss (chronic eGFR slope) and barrier leakage (albuminuria); therapies reducing intraglomerular pressure often produce an acute dip followed by a flatter chronic slope (crossover of eGFR curves).',
      clinicalReasoning:
        'Critical appraisal of ITT vs per-protocol (EVOLVE, ASCEND-ND) and surrogate endpoints (PROTECT, NefIgArd) is a core ESENeph epidemiology competency.',
      kdigoRecommendation:
        'KDIGO guidelines grade evidence primarily on prespecified ITT endpoints from high-quality RCTs and distinguish surrogate-endpoint accelerated approvals from hard clinical outcome trials.',
      europeanAndAmericanGuidelines:
        'FDA and EMA accept ≥30% proteinuria reduction and validated eGFR slope thresholds (≥0.75 mL/min/1.73m²/year) as surrogate endpoints for accelerated approval in rare/progressive kidney diseases like IgAN, requiring confirmatory eGFR/clinical outcomes.',
      supportingTrials:
        'EVOLVE (NEJM 2012): unadjusted ITT HR 0.93 (P=0.11) despite favourable adjusted/lag-censored analyses. NKF-FDA-EMA CKD Surrogate Endpoint Meta-analyses (Inker et al., JASN/Lancet Diabetes Endocrinol 2019).',
      examPearls: [
        'Validated CKD surrogate endpoints (NKF-FDA-EMA): ≥30% uACR reduction and eGFR slope benefit ≥0.75 mL/min/1.73m²/year.',
        'ITT preserves randomisation; crossover/drop-out biases ITT toward the null (conservative), whereas per-protocol breaks randomisation.',
        'Always distinguish acute haemodynamic eGFR dip (first 2–12 weeks) from chronic eGFR slope.',
      ],
      takeHomeMessage:
        'Prespecified ITT analyses govern primary RCT conclusions (per-protocol analyses break randomisation), while ≥30% uACR reduction and ≥0.75 mL/min/1.73m²/year eGFR slope gains are validated CKD surrogate endpoints.',
      references: [
        {
          citation: 'Inker LA, Heerspink HJL, Tighiouart H, et al. GFR Slope as a Surrogate End Point for Kidney Disease Progression in Clinical Trials: A Meta-Analysis of Treatment Effects of Randomized Controlled Trials. J Am Soc Nephrol. 2019;30(9):1735-1745.',
          year: '2019',
          doiOrPmid: 'PMID: 31292197',
          url: 'https://pubmed.ncbi.nlm.nih.gov/31292197/',
        },
      ],
    },
    guidelineReferences: ['NKF-FDA-EMA CKD Surrogate Endpoints Consensus'],
    clinicalTrialReferences: ['EVOLVE (2012)', 'NKF-FDA-EMA eGFR Slope Meta-Analysis (2019)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
  },
  {
    id: 'q_mbd_01',
    topic: 'CKD-MBD',
    subtopic: 'Calcific uraemic arteriolopathy (calciphylaxis) multimodal management',
    difficulty: 'Advanced',
    stem: 'A 65-year-old obese woman with diabetes who has been on haemodialysis for 4 years and takes warfarin for atrial fibrillation presents with intensely painful, indurated, violaceous livedo reticularis plaques on both thighs progressing to necrotic black eschars over 3 weeks. Serum corrected calcium is 2.62 mmol/L, phosphate 2.25 mmol/L, iPTH 98 pmol/L (~920 pg/mL), and albumin 29 g/L. She is currently taking calcium carbonate phosphate binders and alfacalcidol. What is the most appropriate comprehensive management strategy for suspected calcific uraemic arteriolopathy (calciphylaxis)?',
    labs: [
      { parameter: 'Corrected Calcium', value: '2.62 mmol/L', referenceRange: '2.15–2.55 mmol/L', flag: 'High' },
      { parameter: 'Serum Phosphate', value: '2.25 mmol/L', referenceRange: '0.80–1.50 mmol/L', flag: 'Critical' },
      { parameter: 'iPTH', value: '98 pmol/L (~920 pg/mL)', referenceRange: '2–9× ULN (HD)', flag: 'Critical' },
    ],
    options: [
      'Continue warfarin and calcium carbonate, increase alfacalcidol dose, and perform aggressive deep surgical debridement of intact dry eschars',
      'Discontinue warfarin (replacing with an appropriate alternative if anticoagulation remains essential), stop calcium-based binders and active vitamin D sterols, switch to non-calcium binders and cinacalcet for SHPT, intensify dialysis frequency with lower dialysate calcium (1.25 mmol/L), initiate multidisciplinary wound/pain care, and consider off-label IV sodium thiosulfate while acknowledging lack of definitive Phase 3 RCT proof',
      'Initiate high-dose oral vitamin K antagonists plus IV calcium gluconate infusions to stabilise dermal arterioles',
      'Perform immediate total parathyroidectomy in every patient regardless of PTH level without addressing warfarin or wound care',
      'Treat with high-dose oral prednisolone 60 mg daily as first-line monotherapy',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Calciphylaxis (calcific uraemic arteriolopathy) is a high-mortality microvascular calcification and thrombosis syndrome strongly associated with warfarin (which blocks vitamin K-dependent carboxylation of Matrix Gla Protein, a potent vascular calcification inhibitor), hypercalcaemia, hyperphosphataemia, calcium-based binders, and active vitamin D. Core multimodal management includes immediate cessation of warfarin, calcium-based binders, and vitamin D analogues; switching to non-calcium phosphate binders and calcimimetics (cinacalcet); intensifying haemodialysis with low-calcium dialysate (1.25 mmol/L); meticulous gentle wound care and analgesia; and considering off-label IV sodium thiosulfate (noting recent observational/meta-analytic caution regarding uncertain hard-outcome efficacy while awaiting definitive trial evidence).',
      optionBreakdowns: [
        'Incorrect. Warfarin, calcium loading, and vitamin D accelerate medial arteriolar calcification, and aggressive debridement of dry eschars worsens ischaemic ulceration and sepsis.',
        'Correct. Multimodal risk-factor elimination (stop warfarin/calcium/vitamin D), MBD control with non-calcium binders/cinacalcet, intensified HD, and multidisciplinary wound/pain management form the evidence-based standard.',
        'Incorrect. Vitamin K antagonists and IV calcium directly exacerbate calciphylaxis.',
        'Incorrect. Parathyroidectomy is reserved for severe refractory hyperparathyroidism and is harmful if PTH is low/adynamic.',
        'Incorrect. Systemic corticosteroids worsen skin fragility, infection/sepsis risk, and hyperglycaemia without reversing arteriolar calcification.',
      ],
      pathophysiology:
        'Medial calcification of dermal/subcutaneous arterioles combined with subintimal fibrosis and microthrombosis causes painful ischaemic cutaneous necrosis. Warfarin inhibits gamma-carboxylation of Matrix Gla Protein (MGP), removing a key endogenous inhibitor of vascular calcification.',
      clinicalReasoning:
        'Classic calciphylaxis risk triad in HD: female/obesity/diabetes + warfarin + calcium/phosphate/vitamin D excess. Note: this item is flagged for expert review regarding evolving sodium thiosulfate and SNF472 trial evidence.',
      kdigoRecommendation:
        'KDIGO 2017 CKD-MBD highlights restricting calcium-based binders and avoiding hypercalcaemia; calciphylaxis management relies on multidisciplinary care and stopping warfarin/calcium/vitamin D.',
      europeanAndAmericanGuidelines:
        'European and US calciphylaxis registries emphasise stopping warfarin, eliminating calcium loading, optimising dialysis, and judicious wound care while noting limited RCT evidence for sodium thiosulfate.',
      supportingTrials:
        'EVOLVE secondary analysis showed lower calciphylaxis incidence with cinacalcet vs placebo; ongoing RCTs continue evaluating sodium thiosulfate and hexasodium fytate (SNF472).',
      examPearls: [
        'Warfarin inhibits Matrix Gla Protein (MGP) carboxylation → major modifiable trigger for calciphylaxis.',
        'First actions in calciphylaxis: STOP warfarin, STOP calcium-based binders, STOP active vitamin D, lower dialysate Ca2+ to 1.25 mmol/L.',
        'Sepsis from infected skin ulcers is the leading cause of death in calciphylaxis.',
      ],
      takeHomeMessage:
        'In suspected calciphylaxis, immediately stop warfarin, calcium-based binders, and active vitamin D; control SHPT with cinacalcet and non-calcium binders; intensify dialysis; and provide multidisciplinary wound/pain care.',
      references: [
        {
          citation: 'Nigwekar SU, Thadhani R, Brandenburg VM. Calciphylaxis. N Engl J Med. 2018;378(18):1704-1714.',
          year: '2018',
          doiOrPmid: 'PMID: 29719190',
          url: 'https://pubmed.ncbi.nlm.nih.gov/29719190/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2017 CKD-MBD Guideline Update'],
    clinicalTrialReferences: ['EVOLVE Calciphylaxis Sub-analysis (2015)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Needs Expert Review',
    published: true,
    reviewNotes: 'Held for consultant editorial verification of updated sodium thiosulfate meta-analysis and SNF472 evidence prior to exam pool inclusion.',
  },
  {
    id: 'q_glom_02',
    topic: 'Glomerular diseases',
    subtopic: 'Double-positive anti-GBM and ANCA-associated glomerulonephritis',
    difficulty: 'Expert / Consultant',
    stem: 'A 66-year-old man presents with haemoptysis, rapidly progressive oliguric AKI (creatinine 590 µmol/L), and linear IgG staining along the glomerular basement membrane on kidney biopsy with 85% cellular crescents. Serology returns positive for BOTH anti-GBM antibodies AND MPO-ANCA. Compared with isolated ("single-positive") anti-GBM disease, how does double-positivity alter his long-term prognosis and maintenance strategy?',
    labs: [
      { parameter: 'Serum Creatinine', value: '590 µmol/L', referenceRange: '60–110 µmol/L', flag: 'Critical' },
      { parameter: 'Anti-GBM / MPO-ANCA', value: 'Both Positive (Double-Positive)', referenceRange: 'Negative', flag: 'Critical' },
      { parameter: 'Biopsy Immunofluorescence', value: 'Diffuse linear IgG along GBM', referenceRange: 'Negative', flag: 'Critical' },
    ],
    options: [
      'Double-positive patients never relapse and require NO maintenance immunosuppression after initial anti-GBM clearance',
      'Double-positive patients behave acutely like aggressive anti-GBM disease (requiring immediate plasma exchange, cyclophosphamide, and glucocorticoids) BUT carry the long-term relapse profile of ANCA-associated vasculitis and therefore REQUIRE maintenance immunosuppression (e.g., rituximab or azathioprine) after induction',
      'Double-positive patients should NOT receive plasma exchange because PEXIVAS excluded benefit in anti-GBM disease',
      'Double-positive patients have 0% chance of renal recovery even if not yet dialysis-dependent and should receive supportive care only',
      'Treat with oral prednisolone monotherapy alone because MPO-ANCA neutralises anti-GBM pathogenicity',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Patients who are "double-positive" for both anti-GBM antibodies and ANCA (typically MPO-ANCA, representing ~25–35% of anti-GBM presentations) exhibit a hybrid clinical phenotype (McAdoo et al., Kidney Int 2017): acutely they present with severe alveolar haemorrhage and aggressive crescentic GN demanding immediate anti-GBM induction (daily plasma exchange until anti-GBM titres are undetectable, cyclophosphamide, and glucocorticoids—PEXIVAS explicitly EXCLUDED anti-GBM-positive patients!), while long-term they have a higher rate of renal recovery than single-positive anti-GBM patients AND experience frequent ANCA-like relapses (~20–50%), mandating standard AAV maintenance therapy (rituximab or azathioprine).',
      optionBreakdowns: [
        'Incorrect. Single-positive anti-GBM rarely relapses (<3%) and does NOT need maintenance therapy; double-positive patients relapse like AAV and DO need maintenance immunosuppression.',
        'Correct. Immediate anti-GBM triple induction (PLEX + CYC + steroids) followed by AAV-style maintenance therapy captures the exact hybrid natural history.',
        'Incorrect. PEXIVAS explicitly excluded anti-GBM disease; KDIGO 2021/2024 mandates urgent PLEX in anti-GBM and double-positive disease.',
        'Incorrect. Double-positive patients actually achieve higher rates of dialysis independence than isolated anti-GBM patients with similar initial creatinine, especially when treated urgently.',
        'Incorrect. Steroid monotherapy is grossly inadequate for pulmonary-renal anti-GBM/ANCA vasculitis.',
      ],
      pathophysiology:
        'ANCA-mediated glomerular capillary inflammation is thought to expose cryptic epitopes on the non-collagenous NC1 domain of the α3 chain of type IV collagen, triggering secondary anti-GBM autoantibody generation.',
      clinicalReasoning:
        'Distinguishing single-positive anti-GBM (no maintenance therapy needed) from double-positive anti-GBM + ANCA (mandatory AAV maintenance therapy) prevents fatal late relapses.',
      kdigoRecommendation:
        'KDIGO 2021 Glomerular Diseases (Anti-GBM chapter) recommends immediate PLEX + cyclophosphamide + glucocorticoids for all anti-GBM disease (except dialysis-dependent with 100% crescents/global sclerosis and NO pulmonary haemorrhage) and explicitly recommends maintenance therapy for double-positive patients.',
      europeanAndAmericanGuidelines:
        'Both KDIGO 2021/2024 and European vasculitis consensus emphasise urgent PLEX (daily × 14 days or until anti-GBM undetectable) plus maintenance immunosuppression in double-positive disease.',
      supportingTrials:
        'McAdoo et al. (Kidney Int 2017, European multicentre cohort n=568) established the hybrid acute-anti-GBM / chronic-AAV relapse phenotype of double-positive disease.',
      examPearls: [
        'Single-positive anti-GBM: PLEX + CYC + steroids, NO maintenance therapy required.',
        'Double-positive (anti-GBM + ANCA): PLEX + CYC + steroids, AND MANDATORY AAV maintenance therapy (rituximab/azathioprine) due to high relapse rate!',
        'Wait ≥6 months of persistently negative anti-GBM antibodies before kidney transplantation.',
      ],
      takeHomeMessage:
        'Double-positive (anti-GBM + ANCA) disease requires immediate anti-GBM induction (PLEX + cyclophosphamide + steroids) followed by long-term AAV maintenance therapy because of high relapse risk.',
      references: [
        {
          citation: 'McAdoo SP, Tanna A, Hrušková Z, et al. Patients double-seropositive for ANCA and anti-GBM antibodies have varied renal survival, frequency of relapse, and outcomes compared to single-seropositive patients. Kidney Int. 2017;92(3):693-702.',
          year: '2017',
          doiOrPmid: 'PMID: 28506760',
          url: 'https://pubmed.ncbi.nlm.nih.gov/28506760/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2021 Glomerular Diseases Guideline (Anti-GBM Chapter)', 'KDIGO 2024 AAV Guideline'],
    clinicalTrialReferences: ['European Double-Positive Anti-GBM/ANCA Cohort (McAdoo 2017)'],
    lastReviewedDate: EVIDENCE_LAST_REVIEWED,
    verificationStatus: 'Needs Expert Review',
    published: true,
    reviewNotes: 'Held for expert editorial confirmation of rituximab vs cyclophosphamide induction equivalence in double-positive anti-GBM/ANCA disease.',
  },
];

