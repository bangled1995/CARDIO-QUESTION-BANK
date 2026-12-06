import { type ClinicalCase } from '../types/nephrology';

export const INITIAL_CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'case_mn_pla2r',
    title: 'Nephrotic Syndrome, Anti-PLA2R Serology & High-Risk Membranous Nephropathy',
    topic: 'Membranous nephropathy',
    difficulty: 'Advanced',
    patientSummary:
      'A 58-year-old man presents with 10 weeks of progressive lower-limb oedema, frothy urine, dyspnoea on exertion, and serum albumin 21 g/L.',
    guidelineAnchor: 'KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases',
    learningObjectives: [
      'Apply KDIGO 2021 non-invasive anti-PLA2R diagnostic pathways and recognise biopsy indications.',
      'Stratify membranous nephropathy progression risk and quantify venous thromboembolism risk when albumin <25 g/L.',
      'Select evidence-based immunosuppression (rituximab vs cyclophosphamide/glucocorticoids) and monitor immunological remission.',
    ],
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
    lastReviewedDate: '2026-11-16',
    evidenceCitations: [
      {
        sourceId: 'kdigo_gd_2021',
        title: 'KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases',
        sourceType: 'KDIGO Guideline',
        publicationStatus: 'Final Published',
        year: '2021',
        publisher: 'KDIGO',
        doiOrPmid: 'PMID: 34556256',
        url: 'https://pubmed.ncbi.nlm.nih.gov/34556256/',
      },
      {
        sourceId: 'trial_mentor',
        title: 'MENTOR Trial — Rituximab vs Cyclosporine in Membranous Nephropathy',
        sourceType: 'Clinical Trial',
        publicationStatus: 'Peer-Reviewed Published',
        year: '2019',
        publisher: 'NEJM',
        doiOrPmid: 'PMID: 31269364',
        url: 'https://pubmed.ncbi.nlm.nih.gov/31269364/',
      },
    ],
    stages: [
      {
        stageNumber: 1,
        title: 'Initial Presentation & Nephrotic Workup',
        revealedData:
          'BP 148/92 mmHg, bilateral pitting oedema to the thighs, urine dipstick 4+ protein, trace blood. Creatinine 92 µmol/L (eGFR 76), albumin 21 g/L, uPCR 820 mg/mmol, LDL 6.4 mmol/L.',
        labs: [
          { parameter: 'Serum Creatinine', value: '92 µmol/L', referenceRange: '62–106 µmol/L', flag: 'Normal' },
          { parameter: 'Serum Albumin', value: '21 g/L', referenceRange: '35–50 g/L', flag: 'Critical' },
          { parameter: 'uPCR', value: '820 mg/mmol', referenceRange: '<15 mg/mmol', flag: 'Critical' },
        ],
        prompt:
          'Outline your priority diagnostic serology, secondary-cause screen, and immediate supportive management for this nephrotic presentation.',
        expectedConcepts: [
          'Serum anti-PLA2R ELISA',
          'HBV/HCV/HIV, ANA, SPEP/sFLC, malignancy screen',
          'RAS blockade, loop diuretics, statin, sodium restriction',
          'Prophylactic anticoagulation evaluation for albumin <25 g/L',
        ],
        modelReasoning:
          'Confirm nephrotic syndrome, test serum anti-PLA2R antibody (ELISA) alongside viral serologies (HBV, HCV, HIV), ANA, serum/urine electrophoresis with free light chains, and age-appropriate malignancy screening. Initiate supportive care with low-sodium diet, loop diuretics, maximally tolerated RASi, and statin, while immediately evaluating thromboembolism prophylaxis given serum albumin 21 g/L (<25 g/L).',
      },
      {
        stageNumber: 2,
        title: 'Serology Return & Biopsy Decision',
        revealedData:
          'Serum anti-PLA2R ELISA returns strongly positive at 245 RU/mL (reference <14 RU/mL). HBV, HCV, HIV, ANA, and paraprotein screen are negative. Renal ultrasound shows normal 11.4 cm kidneys.',
        prompt:
          'Under KDIGO 2021 guidelines, is a kidney biopsy mandatory before diagnosing primary membranous nephropathy in this patient? Explain when biopsy would still be warranted.',
        expectedConcepts: [
          'Non-invasive diagnosis valid with positive anti-PLA2R and preserved eGFR',
          'Biopsy indicated if declining eGFR, atypical features, diabetes, or planned cyclophosphamide',
        ],
        modelReasoning:
          'KDIGO 2021 states that a kidney biopsy is not required to confirm primary membranous nephropathy in a patient with nephrotic syndrome, positive anti-PLA2R antibodies, preserved eGFR, and no atypical features. Biopsy remains indicated if eGFR is declining rapidly, diabetes or secondary autoimmune disease coexists, or immunosuppression toxicity risk requires confirming chronicity.',
      },
      {
        stageNumber: 3,
        title: 'Thromboembolism Risk & Acute Flank Pain',
        revealedData:
          'Three days later, before anticoagulation is started, he develops acute left flank pain, gross haematuria, and LDH rises to 580 U/L. CT renal venography confirms left renal vein thrombosis without PE.',
        prompt:
          'Explain why membranous nephropathy carries the highest VTE risk among glomerular diseases and specify immediate anticoagulation management.',
        expectedConcepts: [
          'Urinary loss of antithrombin III and protein S, hepatic hyperfibrinogenaemia',
          'Therapeutic LMWH or UFH transitioned to warfarin (DOAC caution with severe hypoalbuminaemia)',
        ],
        modelReasoning:
          'Membranous nephropathy causes profound urinary losses of antithrombin III and protein S coupled with compensatory hepatic synthesis of fibrinogen and Factor VIII, driving thrombosis when albumin falls below 25 g/L. Treat confirmed renal vein thrombosis with full therapeutic anticoagulation (LMWH or UFH bridged to warfarin, since high protein binding makes DOAC pharmacokinetics unpredictable in severe hypoalbuminaemia).',
      },
      {
        stageNumber: 4,
        title: 'Risk Stratification at 3 Months',
        revealedData:
          'Despite maximally tolerated ramipril 10 mg, dapagliflozin 10 mg, and diuretics, uPCR remains 890 mg/mmol, albumin 20 g/L, anti-PLA2R rises to 310 RU/mL, and eGFR falls from 76 to 54 mL/min/1.73m².',
        prompt:
          'Assign his KDIGO 2021 progression risk category and recommend first-line immunosuppressive therapy with trial justification.',
        expectedConcepts: [
          'High risk (proteinuria >8 g/d, high anti-PLA2R >150 RU/mL, eGFR decline)',
          'Rituximab (MENTOR) or cyclophosphamide/glucocorticoids (modified Ponticelli)',
        ],
        modelReasoning:
          'Persistent proteinuria >8 g/day, anti-PLA2R >150 RU/mL, and falling eGFR classify him as High Risk under KDIGO 2021, mandating immunosuppression rather than further observation. First-line options are rituximab (1 g on days 1 and 15, supported by MENTOR showing superior 24-month sustained remission over cyclosporine) or cyclical cyclophosphamide/glucocorticoids (preferred if rapidly deteriorating eGFR / Very High Risk).',
      },
      {
        stageNumber: 5,
        title: 'Immunological vs Clinical Response at 6 Months',
        revealedData:
          'Six months after rituximab induction (1 g × 2), serum anti-PLA2R has fallen from 310 to 12 RU/mL (negative), eGFR stabilised at 56, albumin rose to 30 g/L, and uPCR decreased to 410 mg/mmol.',
        prompt:
          'Interpret this dissociation between negative anti-PLA2R and persistent 4.1 g/day proteinuria. Should you immediately switch to cyclophosphamide?',
        expectedConcepts: [
          'Immunological remission precedes clinical remission by 3–6 months',
          'Continue supportive monitoring; avoid unnecessary toxic escalation',
        ],
        modelReasoning:
          'Complete immunological depletion (anti-PLA2R <14 RU/mL) precedes clinical proteinuria remission by 3 to 6 months while podocyte architecture and subepithelial deposits remodel. Switching immediately to cyclophosphamide is unnecessary and exposes the patient to toxicity; continue supportive RASi/SGLT2i therapy and monitor anti-PLA2R and uPCR at 3-month intervals.',
      },
      {
        stageNumber: 6,
        title: 'Long-Term Remission & Anticoagulation De-escalation',
        revealedData:
          'At 12 months, uPCR is 65 mg/mmol (partial-to-complete remission), serum albumin is 38 g/L, anti-PLA2R remains undetectable, and repeat duplex confirms recanalised renal vein.',
        prompt:
          'Summarise long-term monitoring, anticoagulation duration, and triggers for re-evaluating relapse.',
        expectedConcepts: [
          'Reassess anticoagulation after albumin >30 g/L and ≥6–12 months post-RVT',
          'Serial anti-PLA2R monitoring detects immunological relapse before proteinuria spike',
        ],
        modelReasoning:
          'With albumin normalised (>30 g/L) and renal vein recanalised after completing therapeutic anticoagulation for provoked VTE, anticoagulation can be safely discontinued after multidisciplinary review. Follow uPCR, eGFR, and anti-PLA2R every 6 months because re-emergence of circulating anti-PLA2R reliably heralds clinical relapse weeks before nephrotic oedema recurs.',
      },
    ],
  },
  {
    id: 'case_aav_pulm_renal',
    title: 'Pulmonary-Renal Syndrome & PR3-ANCA Crescentic Glomerulonephritis',
    topic: 'ANCA-associated vasculitis',
    difficulty: 'Expert / Consultant',
    patientSummary:
      'A 64-year-old woman presents with 3 weeks of epistaxis, haemoptysis, malaise, acute kidney injury (SCr 345 µmol/L), and red cell casts.',
    guidelineAnchor: 'KDIGO 2024 Clinical Practice Guideline for the Management of ANCA-Associated Vasculitis',
    learningObjectives: [
      'Prioritise urgent serological triage and empiric immunosuppression in life- or organ-threatening pulmonary-renal syndrome.',
      'Apply PEXIVAS reduced-dose glucocorticoid tapering, plasma exchange criteria (SCr >300 µmol/L), and avacopan (ADVOCATE).',
      'Design rituximab maintenance therapy and infection prophylaxis (PJP, vaccination) to minimise relapse and morbidity.',
    ],
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
    lastReviewedDate: '2026-11-16',
    evidenceCitations: [
      {
        sourceId: 'kdigo_aav_2024',
        title: 'KDIGO 2024 Clinical Practice Guideline for the Management of ANCA-Associated Vasculitis',
        sourceType: 'KDIGO Guideline',
        publicationStatus: 'Final Published',
        year: '2024',
        publisher: 'KDIGO',
        doiOrPmid: 'PMID: 38388102',
        url: 'https://pubmed.ncbi.nlm.nih.gov/38388102/',
      },
      {
        sourceId: 'trial_advocate',
        title: 'ADVOCATE Trial — Avacopan for ANCA-Associated Vasculitis',
        sourceType: 'Clinical Trial',
        publicationStatus: 'Peer-Reviewed Published',
        year: '2021',
        publisher: 'NEJM',
        doiOrPmid: 'PMID: 33596356',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33596356/',
      },
      {
        sourceId: 'trial_pexivas',
        title: 'PEXIVAS Trial — Plasma Exchange and Glucocorticoids in Severe AAV',
        sourceType: 'Clinical Trial',
        publicationStatus: 'Peer-Reviewed Published',
        year: '2020',
        publisher: 'NEJM',
        doiOrPmid: 'PMID: 32053298',
        url: 'https://pubmed.ncbi.nlm.nih.gov/32053298/',
      },
    ],
    stages: [
      {
        stageNumber: 1,
        title: 'Emergency Triage of Pulmonary-Renal Syndrome',
        revealedData:
          'SpO2 91% on 4 L/min O2, Hb 86 g/L, SCr 345 µmol/L (baseline 78 µmol/L 2 months ago), CRP 148 mg/L, urine dipstick 3+ blood, 2+ protein, dysmorphic RBCs. CXR shows bilateral alveolar infiltrates.',
        labs: [
          { parameter: 'Serum Creatinine', value: '345 µmol/L', referenceRange: '45–84 µmol/L', flag: 'Critical' },
          { parameter: 'Haemoglobin', value: '86 g/L', referenceRange: '115–155 g/L', flag: 'Low' },
          { parameter: 'CRP', value: '148 mg/L', referenceRange: '<5 mg/L', flag: 'High' },
        ],
        prompt:
          'What urgent diagnostic panel do you send, and should immunosuppression wait for kidney biopsy confirmation?',
        expectedConcepts: [
          'Urgent PR3/MPO-ANCA, anti-GBM, ANA/dsDNA, C3/C4, cryoglobulins, blood cultures',
          'Do NOT delay IV methylprednisolone while awaiting biopsy in organ-threatening RPGN',
        ],
        modelReasoning:
          'Send urgent PR3- and MPO-ANCA, anti-GBM antibody, ANA/dsDNA, complements, viral serologies, and blood cultures while arranging HRCT/bronchoscopy if alveolar haemorrhage is suspected. Per KDIGO 2024, when clinical presentation is highly compatible with severe AAV and rapid deterioration threatens life or kidney survival, initiate IV glucocorticoids immediately without delaying for biopsy.',
      },
      {
        stageNumber: 2,
        title: 'Serology & Biopsy Confirmation',
        revealedData:
          'PR3-ANCA is markedly positive (>150 IU/mL); anti-GBM is negative. Kidney biopsy shows 65% cellular crescents with segmental fibrinoid necrosis and pauci-immune IF (trace C3, negative IgG/IgA).',
        prompt:
          'Select the induction regimen (biologic/cytotoxic agent, steroid taper protocol, and role of avacopan) according to KDIGO 2024.',
        expectedConcepts: [
          'Rituximab or cyclophosphamide (or combination in severe SCr >354 µmol/L)',
          'PEXIVAS reduced-dose glucocorticoid taper or avacopan (ADVOCATE)',
        ],
        modelReasoning:
          'Both rituximab (375 mg/m² weekly × 4) and IV cyclophosphamide are KDIGO 2024 first-line induction options; PR3-ANCA disease favours rituximab for relapse reduction, though combination rituximab + two IV cyclophosphamide pulses may be used when SCr is severely elevated (>300–354 µmol/L). Pair with PEXIVAS reduced-dose glucocorticoid tapering (non-inferior for death/ESKD with lower serious infection) or avacopan 30 mg BD (ADVOCATE) to spare steroid toxicity.',
      },
      {
        stageNumber: 3,
        title: 'Plasma Exchange Decision-Making',
        revealedData:
          'SCr climbs to 385 µmol/L over 24 hours with declining urine output, while oxygenation stabilises on 4 L/min nasal oxygen without requiring mechanical ventilation.',
        prompt:
          'Evaluate the indication for plasma exchange (PLEX) in this patient based on PEXIVAS, the 2022 BMJ meta-analysis, and KDIGO 2024.',
        expectedConcepts: [
          'KDIGO 2024 considers PLEX for SCr >300 µmol/L (>3.4 mg/dL) or dialysis requirement',
          'Trade-off: reduced 1-year ESKD risk (~16% ARR in severe AKI) vs increased serious infection risk',
        ],
        modelReasoning:
          'Although PEXIVAS found no overall composite death/ESKD benefit, the subsequent BMJ meta-analysis and KDIGO 2024 recommend considering PLEX in patients with SCr >300 µmol/L (3.4 mg/dL), rapidly worsening creatinine requiring dialysis, or dual anti-GBM positivity. Discuss shared decision-making balancing lower 12-month ESKD risk against elevated serious infection risk, and time rituximab after PLEX sessions to avoid drug removal.',
      },
      {
        stageNumber: 4,
        title: 'Infection Prophylaxis & Supportive Safety',
        revealedData:
          'She receives rituximab + reduced-dose glucocorticoids and 7 sessions of PLEX. Total lymphocyte count is 0.4 × 10⁹/L and baseline IgG is 7.2 g/L.',
        prompt:
          'Detail mandatory prophylactic prescriptions and baseline screening required during AAV induction.',
        expectedConcepts: [
          'Trimethoprim-sulfamethoxazole (PJP prophylaxis) with dose adjustment for eGFR',
          'HBV reactivation screening (HBsAg/anti-HBc), bone/GI protection, serial IgG monitoring',
        ],
        modelReasoning:
          'Prescribe Pneumocystis jirovecii prophylaxis (co-trimoxazole adjusted for eGFR, or atovaquone/pentamidine if allergic) during induction and rituximab maintenance. Confirm HBV status (entecavir prophylaxis if anti-HBc positive), provide gastroprotection and bone protection, monitor serum IgG before repeat rituximab infusions, and avoid live vaccines.',
      },
      {
        stageNumber: 5,
        title: 'Remission Assessment & Maintenance Strategy',
        revealedData:
          'At month 4, haemoptysis has resolved, CRP is 3 mg/L, urine sediment is inactive, and SCr improved to 148 µmol/L (eGFR 34). PR3-ANCA remains weakly positive at 24 IU/mL.',
        prompt:
          'Choose her maintenance regimen and duration under KDIGO 2024, noting her PR3-ANCA serotype.',
        expectedConcepts: [
          'Rituximab 500 mg every 6 months (MAINRITSAN / RITAZAREM) preferred over azathioprine',
          'Minimum 18–48 months maintenance; PR3-ANCA carries higher relapse risk',
        ],
        modelReasoning:
          'KDIGO 2024 prefers maintenance rituximab (500 mg every 6 months, per MAINRITSAN) over azathioprine, particularly in PR3-ANCA disease where relapse risk is substantially higher. Continue maintenance for 18 to 48 months based on relapse risk factors (PR3 positivity, prior relapse, persistent ANCA positivity, upper airway involvement).',
      },
      {
        stageNumber: 6,
        title: 'Monitoring Isolated ANCA Titre Rise',
        revealedData:
          'At month 14, she is clinically asymptomatic with stable SCr 144 µmol/L, bland urine microscopy, and CRP 2 mg/L, but PR3-ANCA titre rises from 18 to 46 IU/mL.',
        prompt:
          'Should you escalate immunosuppression based solely on this isolated rise in PR3-ANCA titre?',
        expectedConcepts: [
          'Do not escalate immunosuppression on ANCA titre rise alone',
          'Increase clinical and urinalysis surveillance frequency to catch early relapse',
        ],
        modelReasoning:
          'KDIGO 2024 explicitly advises against escalating immunosuppression solely for an isolated rise or persistence in ANCA titre in a clinically quiescent patient. Instead, shorten clinical follow-up intervals and check urine microscopy, CRP, and SCr closely to detect genuine early organ relapse promptly.',
      },
    ],
  },
  {
    id: 'case_tx_bkv_abmr',
    title: 'Post-Transplant Allograft Dysfunction: BK Polyomavirus vs Rejection',
    topic: 'Kidney transplantation',
    difficulty: 'Advanced',
    patientSummary:
      'A 49-year-old man 7 months after a deceased-donor kidney transplant develops a rise in serum creatinine from 118 to 192 µmol/L with bland urinalysis.',
    guidelineAnchor: '2024 Second International Consensus Guidelines on BK Polyomavirus & KDIGO Transplant Guideline',
    learningObjectives: [
      'Construct a systematic diagnostic differential for subacute allograft dysfunction 6–12 months post-transplant.',
      'Apply 2024 BK Polyomavirus International Consensus screening and stepwise immunosuppression reduction algorithms.',
      'Differentiate SV40-positive BKPyVAN from Banff T-cell-mediated rejection and monitor for de novo DSA after IS reduction.',
    ],
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'ESENeph Editorial Board',
    lastReviewedDate: '2026-11-16',
    evidenceCitations: [
      {
        sourceId: 'erbp_descartes_transplant_2022',
        title: 'Second International Consensus Guidelines on BK Polyomavirus in Kidney Transplantation (2024)',
        sourceType: 'European Guideline',
        publicationStatus: 'Final Published',
        year: '2024',
        publisher: 'Transplantation / TTS',
        doiOrPmid: 'PMID: 38605438',
        url: 'https://pubmed.ncbi.nlm.nih.gov/38605438/',
      },
      {
        sourceId: 'kdigo_tx_2009',
        title: 'KDIGO Clinical Practice Guideline for the Care of Kidney Transplant Recipients',
        sourceType: 'KDIGO Guideline',
        publicationStatus: 'Final Published',
        year: '2009',
        publisher: 'KDIGO',
        doiOrPmid: 'PMID: 19845910',
        url: 'https://pubmed.ncbi.nlm.nih.gov/19845910/',
      },
    ],
    stages: [
      {
        stageNumber: 1,
        title: 'Initial Evaluation of Rising Allograft Creatinine',
        revealedData:
          'Regimen: tacrolimus (trough 9.8 ng/mL), MMF 1 g BD, prednisolone 5 mg OD. Afebrile, BP 134/82 mmHg, urine dipstick negative for blood/protein/leukocytes. No urinary symptoms.',
        labs: [
          { parameter: 'Serum Creatinine', value: '192 µmol/L', referenceRange: 'Baseline 118 µmol/L', flag: 'High' },
          { parameter: 'Tacrolimus Trough', value: '9.8 ng/mL', referenceRange: '5–8 ng/mL (>6 mo)', flag: 'High' },
        ],
        prompt:
          'List your top differential diagnoses and priority non-invasive investigations before proceeding to allograft biopsy.',
        expectedConcepts: [
          'CNI toxicity, acute rejection (TCMR/ABMR), BK polyomavirus nephropathy, ureteric obstruction/TRAS',
          'Allograft Doppler ultrasound, plasma BKPyV PCR, donor-specific anti-HLA antibodies (DSA), urine culture',
        ],
        modelReasoning:
          'Key differentials at 7 months include tacrolimus nephrotoxicity (supra-therapeutic trough 9.8 ng/mL), BK polyomavirus nephropathy (BKPyVAN), acute TCMR/ABMR, transplant renal artery stenosis, and ureteric obstruction. Order allograft ultrasound with Doppler, quantitative plasma BKPyV PCR, Luminex anti-HLA DSA testing, repeat tacrolimus level, and urine microscopy/culture.',
      },
      {
        stageNumber: 2,
        title: 'Plasma BKPyV DNAemia & Biopsy Results',
        revealedData:
          'Doppler ultrasound is normal without hydronephrosis. Plasma BKPyV viral load is 185,000 copies/mL; DSA is negative. Allograft biopsy reveals tubulitis, interstitial mononuclear infiltrate, intranuclear viral inclusions, and strong tubular SV40-LTag positivity; C4d is negative.',
        prompt:
          'Confirm the Banff/2024 Consensus diagnosis and explain why tubulitis here should NOT be treated immediately with pulse methylprednisolone.',
        expectedConcepts: [
          'Biopsy-proven BK polyomavirus nephropathy (SV40+)',
          'Tubulitis mimics Banff TCMR; pulse steroids accelerate viral replication and graft loss',
        ],
        modelReasoning:
          'Intranuclear viral inclusions with positive SV40-LTag immunostaining confirm biopsy-proven BKPyVAN. Although interstitial inflammation and tubulitis histologically mimic Banff TCMR, empiric pulse methylprednisolone worsens BKPyV replication and accelerates graft failure; primary therapy is immunosuppression reduction.',
      },
      {
        stageNumber: 3,
        title: 'First-Line Immunosuppression Reduction Strategy',
        revealedData:
          'He has standard immunological risk (0% pre-transplant PRA, negative DSA, no prior rejection). Tacrolimus is currently 9.8 ng/mL and MMF is 1 g BD.',
        prompt:
          'Design a stepwise immunosuppression reduction protocol per the 2024 International BK Polyomavirus Consensus.',
        expectedConcepts: [
          'Reduce MMF by 50% (or discontinue) and lower tacrolimus trough target to 4–6 ng/mL',
          'Avoid unproven routine cidofovir/leflunomide/fluoroquinolones as first-line replacements',
        ],
        modelReasoning:
          'Per the 2024 Second International Consensus (PMID 38605438), immediately reduce immunosuppression by halving MMF (500 mg BD, or discontinuing if viral load fails to fall) and lowering tacrolimus trough target to 4–6 ng/mL (or <5 ng/mL if persistent). Neither cidofovir, leflunomide, nor fluoroquinolones have proven RCT superiority over timely immunosuppression reduction.',
      },
      {
        stageNumber: 4,
        title: 'Virological Monitoring & Persistent DNAemia',
        revealedData:
          'After 4 weeks of MMF 500 mg BD and tacrolimus trough 5.6 ng/mL, plasma BKPyV falls modestly to 92,000 copies/mL and SCr is 198 µmol/L.',
        prompt:
          'How frequently should plasma BKPyV PCR be monitored, and what is your next adjustment if viral load remains >10,000 copies/mL?',
        expectedConcepts: [
          'Monitor plasma BKPyV PCR every 2–4 weeks until clearance',
          'Stop MMF completely and consider switching tacrolimus to low-dose ciclosporin or mTORi',
        ],
        modelReasoning:
          'Monitor plasma BKPyV PCR every 2–4 weeks alongside serum creatinine. Because viral load remains >10,000 copies/mL with declining reduction velocity, discontinue MMF completely and maintain low-dose tacrolimus (trough 3–5 ng/mL) plus prednisolone (or consider switching CNI to an mTOR inhibitor such as everolimus if viral clearance stalls).',
      },
      {
        stageNumber: 5,
        title: 'Secondary Creatinine Rise After Viral Clearance',
        revealedData:
          'Three months later, plasma BKPyV is undetectable (<250 copies/mL), but SCr rises again from 165 to 235 µmol/L with new uPCR 110 mg/mmol. Repeat DSA shows new high-MFI anti-HLA DQ7 antibody (MFI 9,400).',
        prompt:
          'What complication has developed following immunosuppression reduction, and what biopsy features will confirm it?',
        expectedConcepts: [
          'De novo DSA-mediated active antibody-mediated rejection (ABMR) or mixed rejection',
          'Banff ABMR triad: microvascular inflammation (g+ptc ≥2), C4d+ peritubular capillaries, circulating DSA',
        ],
        modelReasoning:
          'Prolonged immunosuppression reduction predisposes to de novo DSA emergence and active antibody-mediated rejection (ABMR) or TCMR. Perform a repeat allograft biopsy to verify SV40 clearance and evaluate Banff ABMR criteria: microvascular inflammation (glomerulitis g + peritubular capillaritis ptc ≥2), linear C4d staining in peritubular capillaries, and circulating anti-DQ7 DSA.',
      },
      {
        stageNumber: 6,
        title: 'Balancing Rejection Treatment & Viral Relapse Prevention',
        revealedData:
          'Repeat biopsy confirms SV40-negative active ABMR (g2, ptc2, C4d2, minimal IFTA) with negative plasma BKPyV.',
        prompt:
          'Outline ABMR therapy and post-treatment BKPyV surveillance.',
        expectedConcepts: [
          'Re-establish maintenance tacrolimus + MPA, IV pulse steroids, plasmapheresis + IVIG',
          'Resume serial plasma BKPyV PCR monitoring after rejection therapy',
        ],
        modelReasoning:
          'Because SV40 is now negative and plasma BKPyV has cleared, treat active ABMR with optimised maintenance immunosuppression (reintroducing MPA and target tacrolimus 6–8 ng/mL), IV glucocorticoids, and plasmapheresis with IVIG (considering anti-CD38/complement trials where appropriate). Resume monthly plasma BKPyV PCR surveillance for 6 months because rejection treatment can reactivate latent polyomavirus.',
      },
    ],
  },
];
