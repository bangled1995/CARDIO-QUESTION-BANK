import { compileOntologyUnits, f4, type OntologyDiseaseUnit } from './ontologyCompiler';

const U10_UNITS: OntologyDiseaseUnit[] = [
  {
    code: 'tx_01',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'HLA Immunogenetics, Solid-Phase Luminex SAB, Flow/CDC Crossmatching & Virtual Crossmatch',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
    pathophysiology:
      'Allorecognition targets polymorphic Class I (HLA-A, -B, -C on all nucleated cells/endothelium) and Class II (HLA-DR, -DQ, -DP on APCs and cytokine-activated graft endothelium) eplets.',
    kdigoRec:
      'Perform complement-dependent cytotoxicity (CDC), flow cytometric, or validated solid-phase Luminex single-antigen bead (SAB) virtual crossmatching prior to every kidney transplant.',
    euroUsRec:
      'ERA DESCARTES 2022 distinguishes cytotoxic IgM autoantibodies (DTT-sensitive, benign) from preformed donor-specific IgG antibodies (contraindicating standard CDC-positive transplantation).',
    trialEvidence:
      'STAR working group and Eurotransplant cohorts demonstrate HLA-DR/DQ eplet mismatching strongly predicts de novo DSA formation and late antibody-mediated graft loss.',
    facets: [
      f4(
        'diag',
        'Positive CDC Crossmatch Cleared by Dithiothreitol (DTT) IgM Reduction',
        'with lupus nephritis ESKD has zero anti-HLA IgG antibodies on Luminex single-antigen beads (cPRA 0%), yet pre-transplant T- and B-cell CDC crossmatch is positive at room temperature and turns completely negative after adding dithiothreitol (DTT).',
        [
          ['Luminex SAB IgG DSA', '0 MFI (negative)', '<1,000 MFI', 'Normal'],
          ['Baseline CDC crossmatch', 'Positive (reverses to negative with DTT)', 'Negative', 'High'],
        ],
        'What explains this DTT-reversible positive CDC crossmatch, and can transplantation proceed?',
        'Pentameric non-HLA IgM autoantibody (cleaved by DTT disulfide reduction) — benign false-positive crossmatch that does NOT cause hyperacute rejection; standard transplantation may safely proceed',
        'DTT cleaves pentameric IgM disulfide bonds while sparing pathogenic IgG; a CDC crossmatch that converts to negative with DTT with negative SAB IgG reflects benign auto-IgM.',
        'tx_diag',
        'A positive CDC crossmatch that turns negative with DTT alongside negative Luminex IgG DSA is caused by benign IgM autoantibodies and permits transplantation.'
      ),
      f4(
        'mech',
        'Luminex Single-Antigen Bead "Prozone" (Complement Interference) Phenomenon',
        'highly sensitised from three prior transplants displays paradoxically weak MFI (1,400) against donor HLA-A2 on neat serum Luminex SAB, yet 1:16 serum dilution or EDTA addition surges HLA-A2 MFI to 19,500 with a strongly positive CDC crossmatch.',
        [
          ['Neat serum HLA-A2 MFI', '1,400 (falsely low)', '<1,000', 'Normal'],
          ['EDTA-treated / 1:16 diluted MFI', '19,500 (C1q-binding)', '<1,000', 'Critical'],
        ],
        'What laboratory mechanism caused the dangerously low neat-serum MFI reading?',
        'Prozone (high-dose hook/complement) effect: ultra-high-titre DSA activates C1–C4/C3b complexes directly on the bead surface, sterically blocking the PE-conjugated anti-human IgG reporter antibody until EDTA chelates calcium-dependent C1',
        'Untreated neat serum in ultra-sensitised patients deposits C1q/C3d over bead-bound IgG Fc regions, hiding lethal DSA unless serum is pre-treated with EDTA, heat, or serial dilution.',
        'tx_mech',
        'Pre-treat Luminex SAB serum with EDTA or serial dilution to unmask the complement-mediated prozone effect hiding high-titre DSA.'
      ),
      f4(
        'guide',
        'Isolated B-Cell Positive / T-Cell Negative Flow Crossmatch Interpretation',
        'undergoes pre-transplant flow crossmatching showing negative T-cell channel shift alongside strongly positive B-cell channel shift, matched by Luminex donor-specific anti-HLA-DQ7 IgG at 9,200 MFI.',
        [
          ['T-cell flow crossmatch', 'Negative (T cells express Class I only)', 'Negative', 'Normal'],
          ['B-cell flow crossmatch', 'Strongly positive (B cells express Class I + Class II)', 'Negative', 'High'],
        ],
        'Why is the B-cell crossmatch selectively positive while the T-cell crossmatch is negative?',
        'Resting peripheral T lymphocytes express ONLY HLA Class I, whereas B lymphocytes constitutively express BOTH HLA Class I and Class II (DR/DQ/DP) — confirming pathogenic anti-HLA-DQ Class II DSA',
        'Class II DSA (especially anti-DQ) produces an isolated B-cell-positive, T-cell-negative crossmatch (note: prior recipient rituximab also causes false-positive B-cell crossmatches via CD20 binding).',
        'tx_guide',
        'T-cell negative / B-cell positive crossmatch indicates either anti-HLA Class II DSA (DR/DQ/DP), low-titre Class I DSA, or prior recipient rituximab.'
      ),
      f4(
        'comp',
        'HLA-DQ De Novo Donor-Specific Antibodies & Late Allograft Loss',
        'with patchy tacrolimus adherence 4 years post-transplant develops new proteinuria (uPCR 95 mg/mmol) and a de novo anti-HLA-DQ2 antibody at 14,000 MFI.',
        [
          ['Tacrolimus trough variability', 'High CV >40% (troughs 2.8–9.5 µg/L)', '5–8 µg/L stable', 'High'],
          ['De novo DSA specificity', 'Anti-HLA-DQ2 (14,000 MFI)', 'Negative', 'Critical'],
        ],
        'Which HLA locus accounts for the majority (>60%) of late de novo DSA and chronic active antibody-mediated rejection?',
        'HLA-DQ Class II mismatches, upregulated on peritubular and glomerular endothelium during subclinical inflammation or calcineurin-inhibitor underexposure',
        'De novo anti-HLA-DQ IgG (especially C1q/IgG3 subclasses) is the single commonest and hardest-to-eradicate driver of transplant glomerulopathy and late graft failure.',
        'tx_comp',
        'High intra-patient tacrolimus variability and HLA-DQ mismatch are the primary drivers of late de novo DSA and chronic ABMR.'
      ),
    ],
  },
  {
    code: 'tx_02',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Induction Immunosuppression — Basiliximab (IL-2Rα) vs Lymphocyte-Depleting rATG / Alemtuzumab (KDIGO & 3C Trial)',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
    pathophysiology:
      'Basiliximab non-depletingly blocks CD25 (IL-2 receptor alpha chain on activated T cells), whereas rabbit anti-thymocyte globulin (rATG) causes complement-mediated polyclonal T-cell lysis and alemtuzumab depletes CD52+ T/B/NK/monocyte lineages.',
    kdigoRec:
      'KDIGO recommends IL-2R antagonist (basiliximab) as first-line induction for standard-immunological-risk recipients and lymphocyte-depleting rATG for high-immunological-risk recipients (high PRA, DSA, re-transplant, prolonged DGF risk).',
    euroUsRec:
      'Mandate CMV, Pneumocystis jirovecii (co-trimoxazole), and Candida prophylaxis with heightened BK polyomavirus and EBV/PTLD vigilance following rATG or alemtuzumab depletion.',
    trialEvidence:
      'Brennan NEJM RCT proved rATG halved acute rejection versus basiliximab in high-risk deceased-donor kidneys; 3C trial showed alemtuzumab cut early rejection vs basiliximab without improving long-term graft function.',
    facets: [
      f4(
        'diag',
        'Selecting Induction Therapy by Immunological Risk Stratification (KDIGO)',
        'aged 36 with cPRA 88%, a second deceased-donor kidney offer, 5/6 HLA mismatches, and weak historic Class I DSA (MFI 1,800, negative CDC) is prepared for induction.',
        [
          ['cPRA', '88% (re-transplant)', '<20% standard risk', 'Critical'],
          ['Cold ischaemia time', '19 hours', '<12–16h ideal', 'High'],
        ],
        'Which induction agent is recommended over basiliximab for this high-immunological-risk recipient?',
        'Polyclonal lymphocyte-depleting rabbit anti-thymocyte globulin (rATG) combined with tacrolimus, mycophenolate, and corticosteroids',
        'Brennan et al. (NEJM) and KDIGO establish rATG superiority over IL-2R blockade in high-PRA, re-transplant, DSA-low-positive, or high-DGF-risk recipients.',
        'tx_diag',
        'Use basiliximab for low/standard immunological risk and lymphocyte-depleting rATG for high immunological risk (high cPRA, repeat transplant, low-level DSA).'
      ),
      f4(
        'mech',
        'Mechanism of Action & Cytokine-Release Syndrome with Rabbit Anti-Thymocyte Globulin',
        'receives the first peripheral/central infusion of rATG intra-operatively and develops fever (39.4°C), rigors, bronchospasm, hypotension, and profound lymphopenia (0.05 ×10⁹/L) alongside thrombocytopenia (68 ×10⁹/L).',
        [
          ['Absolute lymphocyte count', '0.05 ×10⁹/L', '1.0–3.5', 'Critical'],
          ['Platelets', '68 ×10⁹/L', '150–400', 'Low'],
        ],
        'What causes first-dose rATG systemic reactions and how should infusion be delivered?',
        'Polyclonal rabbit IgG opsonisation and complement lysis of T-cell surface antigens (CD2, CD3, CD4, CD8, CD28) releasing TNF-alpha/IL-6 — pre-medicate with IV methylprednisolone, antihistamine, and paracetamol, and infuse slowly via a high-flow central vein/AVF',
        'First-dose cytokine release and cross-reactive mild thrombocytopenia/leukopenia are classic rATG effects requiring pre-medication, inline 0.22 µm filter, central venous delivery (prevents thrombophlebitis), and dose halving if platelets <50–75 or WBC <2–3.',
        'tx_mech',
        'Infuse rATG slowly via a central vein/AVF with steroid/antihistamine/paracetamol premedication and halve dose if severe leukopenia or thrombocytopenia develops.'
      ),
      f4(
        'guide',
        'Basiliximab Mechanism & Lack of Memory T-Cell Depletion',
        'who is EBV-seronegative receiving an EBV-seropositive living-related 1-haplotype-matched first kidney (cPRA 0%) is counselled on induction.',
        [
          ['Recipient / Donor EBV', 'D+ / R- (high PTLD risk if T-depleted)', 'Mismatch', 'Critical'],
          ['cPRA', '0% (low immunological risk)', '0%', 'Normal'],
        ],
        'Why is non-depleting basiliximab strongly preferred over rATG or alemtuzumab in an EBV D+/R- low-immunological-risk transplant?',
        'Basiliximab selectively blocks CD25 (IL-2Rα) on newly activated naive T cells without depleting cytotoxic surveillance T cells, avoiding the 3-to-5-fold surge in EBV-driven post-transplant lymphoproliferative disorder (PTLD) caused by rATG/alemtuzumab',
        'Lymphocyte-depleting agents profoundly increase primary EBV viraemia and PTLD in EBV D+/R- recipients; basiliximab provides safe, non-depleting CD25 blockade.',
        'tx_guide',
        'Strictly avoid unnecessary T-cell-depleting induction (rATG/alemtuzumab) in EBV-seronegative recipients of EBV-seropositive kidneys due to severe PTLD risk.'
      ),
      f4(
        'comp',
        'Alemtuzumab Late Autoimmune Phenomena & Secondary Infections (3C Trial)',
        'induced with subcutaneous alemtuzumab (anti-CD52) presents 18 months post-transplant with weight loss, tremor, heat intolerance, suppressed TSH (<0.01 mU/L), and positive anti-TSH receptor antibodies (or immune thrombocytopenia).',
        [
          ['Target antigen of alemtuzumab', 'CD52 (pan-lymphocyte/monocyte)', 'Profound >12m depletion', 'High'],
          ['TSH / TRAb', '<0.01 mU/L / TRAb positive', 'Euthyroid', 'High'],
        ],
        'What delayed immunological sequela is uniquely enriched 1–3 years after alemtuzumab CD52 depletion?',
        'Aberrant homeostatic B-cell repopulation preceding slow regulatory T-cell recovery, triggering secondary autoimmune disorders (Graves hyperthyroidism, autoimmune haemolytic anaemia, ITP, or anti-GBM)',
        'B cells reconstitute within 3–6 months after alemtuzumab while CD4+ Tregs remain depleted for >1–2 years, driving unregulated autoantibody production.',
        'tx_comp',
        'Alemtuzumab (anti-CD52) causes prolonged Treg lymphopenia with early B-cell recovery, predisposing to delayed Graves thyroiditis and autoimmune cytopenias.'
      ),
    ],
  },
  {
    code: 'tx_03',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Maintenance Immunosuppression — ELITE-Symphony, Tacrolimus vs Ciclosporin, Belatacept (BENEFIT) & mTOR Inhibitors',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
    trialIds: ['trial_elite_symphony', 'trial_benefit'],
    pathophysiology:
      'Tacrolimus binds FKBP12 (ciclosporin binds cyclophilin) to inhibit calcineurin phosphatase, blocking NFAT nuclear translocation and IL-2 transcription; mycophenolate reversibly inhibits IMPDH type II (de novo purine synthesis in T/B lymphocytes); belatacept blocks CD80/CD86 costimulation.',
    kdigoRec:
      'Combine low-dose tacrolimus + mycophenolate + corticosteroids (+/- early steroid withdrawal in very low-risk patients) as first-line maintenance immunosuppression per ELITE-Symphony.',
    euroUsRec:
      'Avoid de novo mTOR inhibitors (everolimus/sirolimus) in the immediate peri-operative period until surgical wound healing is complete and proteinuria is <0.5–1.0 g/day; confirm EBV IgG seropositivity BEFORE prescribing belatacept.',
    trialEvidence:
      'ELITE-Symphony proved low-dose tacrolimus + MMF + basiliximab achieved highest 12-month GFR (65.4 mL/min), lowest biopsy-proven acute rejection (12.3%), and best allograft survival; BENEFIT showed belatacept improved 7-year patient/graft survival and GFR (+15–20 mL/min) over ciclosporin.',
    facets: [
      f4(
        'diag',
        'Divergent Toxicity Profiles — Tacrolimus vs Ciclosporin Maintenance',
        'aged 23 with a well-functioning kidney allograft develops severe cosmetic gingival hyperplasia and facial hirsutism on ciclosporin, while a 58-year-old obese transplant recipient on tacrolimus develops tremor, alopecia, hypomagnesaemia, and post-transplant diabetes.',
        [
          ['Ciclosporin hallmarks', 'Gingival hyperplasia, hirsutism, worse dyslipidaemia/hypertension/hyperuricaemia', 'Cyclophilin-CNI', 'High'],
          ['Tacrolimus hallmarks', 'PTDM (beta-cell toxicity), tremor, alopecia, diarrhoea', 'FKBP12-CNI', 'High'],
        ],
        'Which landmark 4-arm randomised trial established low-dose tacrolimus + MMF as global standard of care over ciclosporin or sirolimus?',
        'ELITE-Symphony (1,645 patients), showing low-dose tacrolimus (trough 3–7 ng/mL) + MMF + daclizumab/steroids achieved superior eGFR, lowest acute rejection (12.3% vs 24–37%), and superior graft survival at 1 year',
        'ELITE-Symphony established low-dose tacrolimus + MMF superiority over standard/low-dose ciclosporin and sirolimus.',
        'tx_diag',
        'ELITE-Symphony established low-dose tacrolimus + MMF as superior for eGFR, lowest rejection (12%), and graft survival; tacrolimus causes more PTDM/tremor, whereas ciclosporin causes gingival hypertrophy/hirsutism/gout.'
      ),
      f4(
        'mech',
        'Belatacept Costimulation Blockade & Mandatory Pre-Treatment EBV Serology (BENEFIT)',
        'with biopsy-proven severe CNI arteriolopathy (eGFR 31 mL/min/1.73 m²) is evaluated for conversion from tacrolimus to monthly intravenous belatacept (CTLA4-Ig); recipient EBV IgG is NEGATIVE.',
        [
          ['Proposed agent', 'Belatacept (high-affinity CTLA4-Ig blocking APC CD80/86 → T-cell CD28)', 'CNI-free', 'Normal'],
          ['Recipient EBV IgG', 'Negative (seronegative)', 'Must be IgG+ positive', 'Critical'],
        ],
        'Why is belatacept strictly CONTRAINDICATED in this recipient?',
        'Belatacept is absolutely contraindicated in EBV-seronegative (or EBV-unknown) recipients due to an ~8–10-fold excess incidence of often-fatal central nervous system post-transplant lymphoproliferative disorder (CNS PTLD) observed in BENEFIT',
        'In BENEFIT and BENEFIT-EXT, belatacept improved 7-year graft survival and eGFR vs ciclosporin without nephrotoxicity, but caused devastating CNS PTLD in EBV-seronegative patients.',
        'tx_mech',
        'Belatacept (CD80/86 costimulation blocker) preserves GFR without nephrotoxicity (BENEFIT) but is ABSOLUTELY CONTRAINDICATED in EBV-seronegative recipients (CNS PTLD risk).'
      ),
      f4(
        'guide',
        'mTOR Inhibitor (Sirolimus / Everolimus) Complications — Lymphoceles, Proteinuria & Pneumonitis',
        'converted to sirolimus after cutaneous squamous cell carcinomas develops bilateral non-infectious dry cough with ground-glass infiltrates, mouth ulcers, hyperlipidaemia, microcytic anaemia, and rising proteinuria (uPCR 280 mg/mmol).',
        [
          ['uPCR', '280 mg/mmol (podocyte VEGF inhibition)', '<30', 'High'],
          ['HRCT thorax', 'Bilateral sterile organising ground-glass pneumonitis', 'Clear', 'Critical'],
        ],
        'Which cluster of adverse effects is pathognomonic of mTOR inhibition (sirolimus/everolimus)?',
        'Impaired surgical wound healing/lymphocele formation (avoid immediately post-op), podocyte VEGF-disruption heavy proteinuria, sterile interstitial pneumonitis, aphthous stomatitis, severe hyperlipidaemia, and myelosuppression',
        'While mTOR inhibitors reduce recurrent non-melanoma skin cancer (TUMORAPA) and Kaposi sarcoma, they impair fibroblast VEGF wound healing, worsen proteinuria if baseline >0.8 g/d, and cause reversible non-infectious pneumonitis.',
        'tx_guide',
        'mTOR inhibitors reduce recurrent cutaneous SCC and Kaposi sarcoma, but cause poor wound healing/lymphoceles, heavy proteinuria, aphthous ulcers, hyperlipidaemia, and sterile pneumonitis.'
      ),
      f4(
        'comp',
        'Fatal Allopurinol + Azathioprine Interaction &CYP3A4 Tacrolimus Drug Interactions',
        'maintained long-term on azathioprine + tacrolimus + prednisolone is prescribed allopurinol 100 mg daily for gout and clarithromycin 500 mg BD for community-acquired pneumonia by an urgent-care clinic.',
        [
          ['WBC 10 days later', '0.6 ×10⁹/L (agranulocytosis)', '4.0–11.0', 'Critical'],
          ['Tacrolimus trough', '28.4 µg/L (acute AKI, Cr 310 µmol/L)', '5–8 µg/L', 'Critical'],
        ],
        'What dual lethal drug-drug interactions precipitated simultaneous agranulocytosis and severe tacrolimus nephrotoxicity?',
        'Allopurinol (or febuxostat) blocks xanthine oxidase catabolism of 6-mercaptopurine (shunting azathioprine into lethal myelotoxic 6-thioguanine nucleotides), while clarithromycin potently inhibits intestinal/hepatic CYP3A4 and P-gp (spiking tacrolimus 4–6-fold)',
        'Never co-prescribe allopurinol or febuxostat with azathioprine (switch to MMF before starting XO inhibitors), and avoid macrolides (clarithromycin/erythromycin — azithromycin is safe), azoles, diltiazem/verapamil, and Paxlovid (ritonavir) without drastic tacrolimus suspension/reduction.',
        'tx_comp',
        'NEVER combine allopurinol/febuxostat with azathioprine (lethal pancytopenia); CYP3A4/P-gp inhibitors (clarithromycin, azoles, ritonavir, non-DHP CCBs) spike tacrolimus levels toxicly.'
      ),
    ],
  },
  {
    code: 'tx_04',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Early Post-Transplant Allograft Dysfunction — Hyperacute Rejection, Delayed Graft Function (ATN), Renal Vein Thrombosis, Urine Leak & Lymphocele',
    guidelineIds: ['kdigo_tx_2009'],
    pathophysiology:
      'Time-course after clamp release narrows differential sharply: minutes-to-hours anuria (renal artery/vein thrombosis, ureteric kink, hyperacute rejection), days 1–7 oliguria (ischaemic ATN/DGF, accelerated ABMR, urine leak), weeks 2–12 (acute TCMR, CNI toxicity, perinephric lymphocele).',
    kdigoRec:
      'Perform immediate bedside duplex Doppler ultrasound in any acute anuria or abrupt creatinine spike early post-transplant; biopsy delayed graft function persisting >7–10 days to detect occult rejection.',
    euroUsRec:
      'Differentiate high-creatinine peritoneal/wound drain fluid (urinoma from distal ureteric ischaemic necrosis) from serum-identical-creatinine fluid (lymphocele).',
    trialEvidence:
      'Moers et al. (NEJM) proved hypothermic machine perfusion reduces delayed graft function and improves 1- and 3-year deceased-donor graft survival compared with static cold storage.',
    facets: [
      f4(
        'diag',
        'Acute Renal Vein Thrombosis Doppler Signature ("Reversed Diastolic Arterial Flow")',
        'passes 250 mL/h urine for the first 18 hours post-transplant, then develops abrupt complete anuria, acute severe tenderness/swelling over the right iliac fossa graft, and macroscopic haematuria clots; emergent colour Doppler shows absent venous signal and sharp REVERSAL of diastolic flow in intrarenal arteries.',
        [
          ['Urine output', 'Abrupt fall from 250 to 0 mL/h + haematuria', 'Brisk', 'Critical'],
          ['Doppler Resistive Index', '>1.0 with pan-diastolic arterial flow reversal', '0.60–0.75', 'Critical'],
        ],
        'What surgical catastrophe is indicated by tender graft swelling, haematuria, absent venous flow, and reversed arterial diastolic flow within 48 hours of engraftment?',
        'Acute transplant renal vein thrombosis — demands emergent surgical re-exploration/thrombectomy within 1–2 hours to prevent haemorrhagic venous infarction and graft rupture',
        'While isolated elevated RI (0.80–0.90) is non-specific (ATN, rejection, CNI), abrupt anuria + graft pain/haematuria + absent venous Doppler + reversed arterial diastolic flow is classic for acute renal vein thrombosis.',
        'tx_diag',
        'Sudden early anuria + painful swollen graft + haematuria + reversed diastolic arterial flow / absent venous flow on Doppler = acute renal vein thrombosis (emergent re-exploration).'
      ),
      f4(
        'mech',
        'Distinguishing Ureteric Ischaemic Urine Leak from Perinephric Lymphocele via Drain Biochemistry',
        'on Day 5 post-transplant develops rising serum creatinine (240 µmol/L), declining urethral catheter output, and 600 mL/day straw fluid pouring into the surgical wound drain; drain fluid creatinine is 2,850 µmol/L and potassium is 24 mmol/L.',
        [
          ['Serum creatinine', '240 µmol/L', '60–110', 'High'],
          ['Drain fluid creatinine', '2,850 µmol/L (>10× serum)', 'Equals serum in lymphocele/seroma', 'Critical'],
        ],
        'What anatomical feature of the donor kidney explains distal transplant ureteric necrosis/urine leak, and how is drain fluid differentiated from a lymphocele?',
        'The transplanted ureter receives blood EXCLUSIVELY downward from renal-artery hilar branches (donor gonadal/iliac collateral supply is divided at retrieval, rendering the distal ureter ischaemia-prone, especially if lower-pole accessory arteries are sacrificed); drain creatinine >> serum confirms urine leak (lymphocele equals serum)',
        'Systemic reabsorption of extravasated intraperitoneal/retroperitoneal urine causes "pseudorenal failure" (rising serum Cr/K+ despite good GFR); treat with Foley decompression, percutaneous nephrostomy/JJ stent, or ureteroneocystostomy revision.',
        'tx_mech',
        'Drain fluid creatinine >> serum creatinine confirms urine leak (from distal donor ureteric ischaemia; preserve lower-pole accessory donor arteries!); lymphocele creatinine equals serum.'
      ),
      f4(
        'guide',
        'Management of Delayed Graft Function (DGF) & Surveillance Biopsy Timing (KDIGO)',
        'receives a donation-after-circulatory-death (DCD) kidney with 18 hours cold ischaemia; duplex shows patent vessels (RI 0.78, no hydronephrosis), requiring haemodialysis on Day 2, and remains oliguric at Day 8.',
        [
          ['Donor type', 'DCD (warm + cold ischaemia)', 'High ATN risk', 'High'],
          ['Day 8 status', 'Dialysis-dependent DGF', 'Recovering', 'High'],
        ],
        'How should immunosuppression and biopsy surveillance be managed during prolonged DGF beyond 7–10 days?',
        'Maintain protective induction/CNI coverage (avoiding nephrotoxic supratherapeutic CNI spikes while keeping rejection protection) and perform an ultrasound-guided allograft biopsy every 7–10 days until DGF resolves to detect masked acute rejection',
        'Acute rejection occurs in ~15–25% of DGF kidneys completely masked by baseline oliguria; KDIGO recommends biopsy every 7–10 days during persistent DGF and avoiding ultrafiltration-induced hypotension during interim HD.',
        'tx_guide',
        'During persistent DGF (>7–10 days), perform protocol allograft biopsy to exclude occult rejection and avoid intradialytic hypotension.'
      ),
      f4(
        'comp',
        'Perinephric Lymphocele Compressing Transplant Ureter & Iliac Vein',
        'at Week 6 post-transplant presents with painless ipsilateral right leg DVT/oedema, rising creatinine (185 µmol/L), mild graft hydronephrosis, and an 8 cm septated inferomedial fluid collection between the graft lower pole and bladder whose aspirate has creatinine 182 µmol/L.',
        [
          ['Fluid vs serum creatinine', '182 vs 185 µmol/L (identical)', 'Lymph/serum', 'Normal'],
          ['Complications', 'Ureteric compression + external iliac vein compression', 'Mass effect', 'High'],
        ],
        'What is the definitive surgical treatment for a recurrent symptomatic compressing lymphocele (given high recurrence with simple aspiration)?',
        'Laparoscopic intraperitoneal fenestration (marsupialisation window allowing sterile lymph to drain into and be absorbed by the peritoneal cavity)',
        'Disrupted iliac-vessel/graft-hilar lymphatics cause lymphoceles weeks post-op (increased by mTOR inhibitors); simple needle aspiration recurs in >70% and risks infection, whereas laparoscopic peritoneal fenestration cures >90%.',
        'tx_comp',
        'Fluid collection weeks post-transplant with fluid Cr = serum Cr compressing ureter/iliac vein = lymphocele; treat recurrent/compressive cases with laparoscopic peritoneal fenestration.'
      ),
    ],
  },
  {
    code: 'tx_05',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Banff Classification of T-Cell-Mediated Rejection (TCMR) vs Active & Chronic Antibody-Mediated Rejection (ABMR)',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
    pathophysiology:
      'Banff separates TCMR (interstitial inflammation i + tubulitis t = Grade IA/IB; intimal arteritis v1/v2/v3 = Grade IIA/IIB/III) from Active ABMR (microvascular inflammation glomerulitis g + peritubular capillaritis ptc, C4d/molecular transcripts, and DSA).',
    kdigoRec:
      'Treat Banff Grade I acute TCMR with pulse IV methylprednisolone (250–500 mg × 3 days) and vascular/steroid-resistant TCMR (Grade IIA–III) with lymphocyte-depleting rATG.',
    euroUsRec:
      'Active ABMR requires antibody-targeted therapy (plasmapheresis + IVIG +/- anti-CD20/complement blockade for early active ABMR), whereas chronic active ABMR (cg double contours) focuses on optimising tacrolimus adherence/troughs and blood pressure rather than toxic over-immunosuppression.',
    trialEvidence:
      'RITUX-ERAH and BORTEJECT showed limited added benefit from rituximab/bortezomib in late ABMR, whereas phase 2 felzartamab (anti-CD38 NK/plasma-cell mAb, NEJM 2024) resolved >80% of late microvascular inflammation.',
    facets: [
      f4(
        'diag',
        'Banff Grade IIA Vascular T-Cell-Mediated Rejection (Intimal Arteritis v1)',
        'at Week 5 post-transplant presents with asymptomatic serum creatinine rise from 108 to 198 µmol/L (tacrolimus trough 4.2 µg/L, DSA negative); graft biopsy shows tubulitis (t2), interstitial infiltrate (i2), subendothelial mononuclear cells lifting arterial endothelium (intimal arteritis v1), negative C4d, and negative ptc/g.',
        [
          ['Banff scores', 'i2, t2, v1, g0, ptc0, C4d0', 'Vascular TCMR', 'Critical'],
          ['DSA', 'Negative', 'Negative', 'Normal'],
        ],
        'What exact Banff classification does intimal arteritis (v1) confer, and what therapy is required?',
        'Acute T-Cell-Mediated Rejection Banff Grade IIA (defined by mild-to-moderate intimal arteritis v1) — carries higher steroid resistance than tubulointerstitial Grade IA/IB and typically warrants rATG alongside pulse methylprednisolone + baseline immunosuppression optimisation',
        'Any arterial intimal endarteritis (v1 = IIA, v2 = IIB, v3 transmural fibrinoid necrosis = III) upgrades TCMR from Grade I (tubulointerstitial only) to vascular Grade II–III, requiring rATG if v2/v3 or incomplete rapid steroid response.',
        'tx_diag',
        'Banff Grade I TCMR = interstitial inflammation + tubulitis (i+t only, v0); Banff Grade II/III = intimal/transmural arteritis (v1–v3), frequently requiring rATG.'
      ),
      f4(
        'mech',
        'C4d-Negative Active Antibody-Mediated Rejection & ADCC Microvascular Inflammation',
        'at Month 14 post-transplant has anti-HLA-DR52 DSA (11,500 MFI) and biopsy showing severe glomerulitis (g2) and peritubular capillaritis (ptc2; g + ptc = 4), yet peritubular capillary C4d staining is completely NEGATIVE.',
        [
          ['Microvascular inflammation', 'g2 + ptc2 = 4 (≥2 threshold)', '0', 'Critical'],
          ['Peritubular capillary C4d', 'Negative (C4d0)', 'Negative', 'Normal'],
          ['Donor-specific antibody', 'HLA-DR52 IgG 11,500 MFI', 'Negative', 'Critical'],
        ],
        'How does modern Banff pathology diagnose Active ABMR despite completely negative C4d staining?',
        'Up to 40–50% of active ABMR is C4d-negative (mediated via FcγRIIIa/CD16 natural-killer-cell antibody-dependent cellular cytotoxicity without classic complement fixation); Banff accepts g + ptc ≥2 (or validated endothelial ABMR gene transcripts) in place of C4d alongside DSA',
        'Since Banff 2013, C4d is no longer mandatory for ABMR when moderate microvascular inflammation (g + ptc ≥2) or molecular endothelial transcripts accompany DSA.',
        'tx_mech',
        'Active ABMR can be C4d-negative: moderate microvascular inflammation (g + ptc ≥2) plus circulating DSA fulfills Banff criteria via NK-cell ADCC.'
      ),
      f4(
        'guide',
        'Early Acute Active ABMR Management vs Late Chronic Active ABMR (Transplant Glomerulopathy)',
        'sensitised recipient develops oliguria and creatinine jump from 130 to 310 µmol/L on Day 9 post-transplant with rebound preformed Class I DSA (16,000 MFI), diffuse linear peritubular capillary C4d3, ptc3, g2, and capillary microthrombi.',
        [
          ['Timing', 'Day 9 post-transplant (early rebound DSA)', 'Hyperacute/early ABMR', 'Critical'],
          ['Biopsy', 'g2, ptc3, C4d3, microthrombi, cg0', 'Acute active ABMR', 'Critical'],
        ],
        'What immediate multimodal rescue regimen is standard of care for early acute active C4d-positive ABMR?',
        'Urgent therapeutic plasma exchange (or immunoadsorption) + intravenous immunoglobulin (IVIG) + pulse corticosteroids (+/- eculizumab for severe complement-fixing TMA/microthrombi or rituximab)',
        'Early rebound DSA causing acute C4d+ ABMR responds rapidly to plasmapheresis + IVIG (+/- terminal complement C5 blockade with eculizumab when thrombotic microangiopathy threatens graft necrosis).',
        'tx_guide',
        'Treat early acute active ABMR emergently with plasma exchange + IVIG + steroids (+/- eculizumab if severe complement TMA).'
      ),
      f4(
        'comp',
        'Histopathological Hallmark of Chronic Active ABMR — Transplant Glomerulopathy (cg)',
        'at Year 6 post-transplant with chronic de novo anti-HLA-DQ DSA presents with nephrotic-range proteinuria (uPCR 380 mg/mmol) and creeping creatinine (210 µmol/L); light microscopy silver stain shows widespread glomerular basement membrane DOUBLE CONTOURS ("tram-tracking") WITHOUT immune-complex deposits on immunofluorescence or EM.',
        [
          ['Silver stain LM', 'GBM duplication / double contours (cg3)', 'Single contour', 'Critical'],
          ['Immunofluorescence (IgG/IgA/C3)', 'Pauci-immune / negative immune complexes (C4d+ along PTCs)', 'Negative', 'Normal'],
          ['Electron microscopy', 'Subendothelial widening + multilayering of peritubular capillary basement membranes (≥5–7 layers)', 'Thin', 'Critical'],
        ],
        'How is Transplant Glomerulopathy distinguished pathologically from recurrent immune-complex MPGN or C3 glomerulopathy?',
        'Transplant glomerulopathy exhibits GBM double contours AND peritubular capillary basement membrane multilayering on EM with ABSENT immune-complex/C3 electron-dense deposits, driven by repetitive DSA-mediated endothelial injury',
        'GBM double contours occur in both MPGN/C3G and transplant glomerulopathy; absence of Ig/C3 deposits plus PTC basement-membrane multilayering + DSA confirms chronic ABMR.',
        'tx_comp',
        'GBM double contours WITHOUT immune/C3 deposits + peritubular capillary basement membrane multilayering on EM = Transplant Glomerulopathy (chronic ABMR).'
      ),
    ],
  },
  {
    code: 'tx_06',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Calcineurin-Inhibitor Nephrotoxicity — Acute Reversible Afferent Vasoconstriction, Chronic Isometric Tubular Vacuolisation, Hyalinosis & De Novo TMA',
    guidelineIds: ['kdigo_tx_2009'],
    pathophysiology:
      'Acute CNI toxicity triggers endothelin-1/thromboxane/RAAS surge and nitric-oxide/prostaglandin suppression causing afferent arteriolar vasoconstriction; chronic toxicity produces nodular peripheral medial arteriolar hyalinosis, striped interstitial fibrosis, and endothelial TMA.',
    kdigoRec:
      'Always correlate whole-blood 12-hour C0 tacrolimus troughs, recent CYP3A4 inhibitor co-prescriptions, and volume status before biopsying unexplained allograft creatinine rises.',
    euroUsRec:
      'Distinguish nodular peripheral ("necklace") medial arteriolar hyalinosis of chronic CNI injury from subendothelial concentric intimal hyalinosis of hypertensive/diabetic arteriolosclerosis.',
    trialEvidence:
      'Nankivell longitudinal protocol biopsy series charted progressive arteriolar hyalinosis on ciclosporin; modern low-trough tacrolimus (ELITE-Symphony) and belatacept switches mitigate progression.',
    facets: [
      f4(
        'diag',
        'Acute Reversible Functional CNI Vasoconstriction vs Acute Rejection',
        '3 months post-transplant starts oral fluconazole 200 mg daily for oesophageal candidiasis; 6 days later serum creatinine rises from 105 to 176 µmol/L, BP rises to 156/94 mmHg, K+ rises to 5.6 mmol/L, hand tremor appears, and 12-hour tacrolimus trough is 19.8 µg/L.',
        [
          ['12h Tacrolimus trough (C0)', '19.8 µg/L', '6–8 µg/L at month 3', 'Critical'],
          ['Serum potassium & urate', '5.6 mmol/L & 510 µmol/L (type 4 RTA + hyperuricaemia)', 'Normal', 'High'],
        ],
        'What is the first-line clinical action before proceeding to invasive biopsy?',
        'Recognise azole CYP3A4 inhibition causing acute afferent-arteriolar CNI vasoconstriction + distal tubular type 4 RTA; withhold/reduce tacrolimus, stop/substitute fluconazole, recheck trough and creatinine in 48 hours, and biopsy only if creatinine fails to return to baseline',
        'Supratherapeutic tacrolimus causes reversible pre-glomerular vasoconstriction, hypertension, hyperkalaemic distal RTA (NCC activation/Wnk kinase shift), hypomagnesaemia, and tremor.',
        'tx_diag',
        'Supratherapeutic tacrolimus after starting an azole/macrolide causes reversible afferent vasoconstriction, tremor, hypertension, and hyperkalaemic type 4 RTA.'
      ),
      f4(
        'mech',
        'CNI-Associated Post-Transplant De Novo Thrombotic Microangiopathy (TMA)',
        'on Day 11 post-transplant on high-trough tacrolimus (14.5 µg/L) plus everolimus develops falling platelets (54 ×10⁹/L), Hb 78 g/L, LDH 920 U/L, undetectable haptoglobin, 3% schistocytes, rising creatinine (290 µmol/L), normal ADAMTS13 (78%), and negative DSA.',
        [
          ['Platelets / Schistocytes', '54 ×10⁹/L / 3% fragments', '150–400 / 0%', 'Critical'],
          ['DSA & C4d', 'Negative (excludes ABMR-TMA)', 'Negative', 'Normal'],
        ],
        'How does synergistic CNI + mTOR inhibitor exposure trigger post-transplant TMA, and what is the management?',
        'CNI endothelial prostacyclin/NO depletion combined with mTOR-inhibitor blockade of podocyte/endothelial VEGF repair causes glomerular thrombotic microangiopathy — discontinue the offending CNI/mTOR pair (consider belatacept switch if EBV IgG+) and screen complement genetics if TMA persists',
        'Post-transplant de novo TMA differential: CNI/mTOR endothelial toxicity (often renal-limited or mild systemic), acute C4d+ ABMR, CMV/parvovirus infection, or unmasked genetic complement-mediated aHUS (requiring eculizumab if persistent after drug withdrawal).',
        'tx_mech',
        'Combining CNI + mTOR inhibitor potently induces post-transplant endothelial TMA; withdraw offending agents (switch to belatacept if EBV+) and evaluate for ABMR or complement aHUS if non-resolving.'
      ),
      f4(
        'guide',
        'Diagnostic Renal Biopsy Clues — Isometric Tubular Vacuolisation & Beaded Medial Arteriolar Hyalinosis',
        'undergoes allograft biopsy showing fine uniform ("isometric") cytoplasmic vacuolisation of proximal tubular epithelium alongside outer-media nodular ("pearl-necklace") hyaline deposits replacing necrotic arteriolar smooth muscle cells.',
        [
          ['Tubular finding', 'Isometric proximal tubular vacuolisation (acute CNI/osmotic)', 'Absent', 'High'],
          ['Arteriolar finding', 'Peripheral nodular medial hyalinosis + striped interstitial fibrosis (chronic CNI)', 'Subendothelial only in DM/HTN', 'High'],
        ],
        'Which specific vascular distribution differentiates chronic CNI arteriolopathy from diabetic/hypertensive arteriolosclerosis?',
        'Nodular hyaline deposits situated in the OUTER MEDIA / adventitial periphery replacing apoptotic smooth-muscle cells (paired with "striped" cortical fibrosis), whereas diabetes/hypertension deposit hyaline subendothelially',
        'Outer-media beaded ("necklace") arteriolar hyalinosis + striped tubulointerstitial fibrosis is the classic histological footprint of chronic calcineurin-inhibitor toxicity.',
        'tx_guide',
        'Outer-media ("pearl-necklace") arteriolar hyalinosis + striped fibrosis = chronic CNI toxicity; isometric tubular vacuolisation = acute CNI (or IVIG osmotic) injury.'
      ),
      f4(
        'comp',
        'Fast CYP3A5*1 Expressers & High Tacrolimus Dose-to-Concentration Requirements',
        'of West African ancestry requires tacrolimus 16 mg/day (0.22 mg/kg/day) yet persistently achieves sub-therapeutic 12h troughs of 3.4 µg/L despite observed inpatient adherence, accompanied by Cmax peak tremor 2 hours post-dose.',
        [
          ['Daily tacrolimus dose', '16 mg/day (observed)', '4–8 mg/day average', 'High'],
          ['12h Tacrolimus C0', '3.4 µg/L (high peak-to-trough ratio)', '7–10 µg/L early', 'Low'],
        ],
        'Which pharmacogenetic polymorphism explains rapid tacrolimus clearance and peak neurotoxicity/nephrotoxicity in this patient?',
        'Functional CYP3A5*1 allele expression ("rapid metaboliser", present in ~70–85% of Black/African-ancestry vs ~10–15% of European-ancestry individuals), accelerating hepatic/intestinal first-pass metabolism and creating high neurotoxic Cmax peaks for any given trough (improved by MeltDose extended-release LCP-tacrolimus)',
        'CPIC guidelines note CYP3A5*1/*1 or *1/*3 expressers need 1.5–2× higher starting doses and suffer high Cmax/C0 ratios causing CNI toxicity despite low troughs; LCP-tacrolimus flattens the Cmax spike.',
        'tx_comp',
        'CYP3A5*1 expressers rapidly metabolise tacrolimus, needing 1.5–2× higher doses and experiencing toxic Cmax peaks despite low C0 troughs (mitigated by MeltDose LCP-tacrolimus).'
      ),
    ],
  },
  {
    code: 'tx_07',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'BK Polyomavirus-Associated Nephropathy (BKPyVAN) — Decoy Cells, Quantitative Plasma PCR (>10,000 copies/mL), SV40 vs Rejection',
    guidelineIds: ['kdigo_tx_2009'],
    pathophysiology:
      'Latent urothelial/tubular BK polyomavirus reactivates under potent T-cell immunosuppression (especially tacrolimus + MMF + rATG), progressing sequentially from viruria/decoy cells to viraemia (>1,000 → >10,000 copies/mL) to tubulointerstitial nephritis.',
    kdigoRec:
      'Screen plasma BK viral DNA by quantitative PCR monthly for months 1–9 and every 3 months up to 2 years post-transplant; reduce maintenance immunosuppression pre-emptively when sustained BK viraemia exceeds >1,000–10,000 copies/mL.',
    euroUsRec:
      'TTC/AST 2019–2024 consensus recommends stepwise immunosuppression reduction (first halve/stop antimetabolite MMF, OR reduce tacrolimus trough to 4–5 ng/mL + halve MMF) as the ONLY proven effective treatment (quinolones, leflunomide, and cidofovir lack RCT efficacy).',
    trialEvidence:
      'Knoll et al. JAMA RCT proved prophylactic/therapeutic levofloxacin did NOT prevent BK viruria/viraemia and increased resistant bacterial infections and tendinopathy.',
    facets: [
      f4(
        'diag',
        'Distinguishing BK Polyomavirus Nephropathy from Acute TCMR on Allograft Biopsy',
        'at Month 5 post-transplant (rATG + tacrolimus 9.5 µg/L + MMF 1 g BD) has asymptomatic creatinine rise from 112 to 188 µmol/L; biopsy shows dense lymphocytic interstitial inflammation AND tubulitis closely mimicking Banff IB TCMR, alongside enlarged basophilic ground-glass tubular nuclei staining strongly positive for SV40 Large-T antigen.',
        [
          ['Plasma BK PCR', '185,000 copies/mL', 'Undetectable (<1,000)', 'Critical'],
          ['Immunohistochemistry', 'Strong nuclear SV40 Large-T antigen positivity', 'Negative', 'Critical'],
        ],
        'Why is SV40 staining critical before giving pulse methylprednisolone for apparent "tubulitis", and what is the correct treatment?',
        'BKPyVAN histologically mimics Banff Grade I TCMR (lymphocytic interstitial infiltrate + tubulitis), but administering anti-rejection pulse steroids/rATG accelerates viral tubular destruction and graft loss — REDUCE immunosuppression instead',
        'Giving methylprednisolone/rATG to misdiagnosed BKPyVAN causes catastrophic viral replication and >50% graft loss; SV40 immunohistochemistry + plasma BK PCR distinguishes viral tubulitis from TCMR (note: vascular arteritis v1/v2 or C4d+/DSA still signifies concurrent rejection).',
        'tx_diag',
        'BKPyVAN mimics Banff IA/IB TCMR (tubulitis + interstitial infiltrate); confirm with nuclear SV40 stain + plasma BK PCR and REDUCE immunosuppression (never escalate steroids blindly).'
      ),
      f4(
        'mech',
        'Natural History Progression: Urine Decoy Cells → BK Viruria → BK Viraemia → BKPyVAN',
        'on routine Month-3 screening has urine cytology positive for "decoy cells" and urine BK PCR 4 × 10⁷ copies/mL, while plasma BK PCR is UNDETECTABLE (<200 copies/mL) and serum creatinine is stable at 96 µmol/L.',
        [
          ['Urine BK PCR / Decoy cells', '4 × 10⁷ copies/mL / Positive', 'Viruria only', 'High'],
          ['Plasma BK PCR', 'Undetectable', '<1,000 copies/mL', 'Normal'],
          ['Serum creatinine', '96 µmol/L (baseline)', 'Stable', 'Normal'],
        ],
        'What is the positive vs negative predictive value of isolated BK viruria/decoy cells without viraemia, and how should this patient be managed?',
        'BK viruria occurs in 30–40% of recipients (low PPV ~30% for nephropathy, >99% NPV when absent) and does NOT warrant immediate immunosuppression reduction when plasma BK PCR is undetectable; intensify plasma BK PCR surveillance every 2–4 weeks',
        'Reducing immunosuppression for isolated viruria risks unnecessary rejection/dnDSA; wait for confirmed plasma BK viraemia (>1,000 copies/mL sustained or >10,000 copies/mL presumptive BKPyVAN) to step down immunosuppression.',
        'tx_mech',
        'Isolated BK viruria/decoy cells with negative plasma BK PCR requires close plasma PCR monitoring ONLY; reduce immunosuppression once confirmed plasma BK viraemia (>1,000–10,000 copies/mL) develops.'
      ),
      f4(
        'guide',
        'Evidence-Based Stepwise Immunosuppression Reduction for Presumptive BKPyVAN (AST/KDIGO)',
        'at Month 4 has plasma BK DNA rising from 3,200 to 28,000 copies/mL on repeat testing (creatinine 115 µmol/L, no DSA, tacrolimus trough 8.6 µg/L, MMF 1,000 mg BD, prednisolone 5 mg).',
        [
          ['Confirmed plasma BK PCR', '28,000 copies/mL (>10,000 presumptive BKPyVAN)', '<1,000', 'Critical'],
        ],
        'Which intervention has proven efficacy to clear BK viraemia and prevent overt nephropathy?',
        'Stepwise reduction of maintenance immunosuppression (halve MMF by 50% immediately—discontinuing MMF if viraemia persists—and lower target tacrolimus trough to 4–6 µg/L), while monitoring creatinine and DSA closely',
        'No antiviral drug (cidofovir is severely nephrotoxic; fluoroquinolones failed RCTs) beats host T-cell reconstitution via structured 25–50% immunosuppression step-down; check DSA afterward as ~10–15% develop dnDSA post-reduction.',
        'tx_guide',
        'Treat sustained BK viraemia (>1,000–10,000 copies/mL) or BKPyVAN by stepping down MMF (50% → stop) and lowering tacrolimus trough (4–6 µg/L); avoid nephrotoxic cidofovir and ineffective quinolones.'
      ),
      f4(
        'comp',
        'Re-Transplantation Eligibility After Allograft Loss Due to BK Polyomavirus Nephropathy',
        'lost a first kidney allograft to late-diagnosed Stage C fibrotic BKPyVAN 14 months ago, returned to haemodialysis with MMF stopped, and now has undetectable plasma BK DNA (<50 copies/mL) with an offer from a living donor.',
        [
          ['Plasma BK PCR on HD', 'Undetectable', 'Cleared', 'Normal'],
        ],
        'Is re-transplantation contraindicated after losing a prior graft to BKPyVAN, and is prophylactic native/failed-graft nephrectomy required?',
        'Re-transplantation achieves excellent >90% graft survival equivalent to non-BK re-transplants once plasma BK viraemia has cleared; routine failed-graft nephrectomy is NOT required (as endogenous urothelial BK persists regardless), provided intensive post-re-transplant PCR surveillance is instituted',
        'UNOS/OPTN and European cohorts confirm re-transplantation is safe once plasma BK DNA is negative, and transplant nephrectomy does NOT prevent BK reactivation because recipient native urinary tract harbours latent BK.',
        'tx_comp',
        'Prior graft loss from BKPyVAN is NOT a contraindication to re-transplantation once plasma BK viraemia clears, and routine allograft nephrectomy does not prevent recurrence.'
      ),
    ],
  },
  {
    code: 'tx_08',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Cytomegalovirus (CMV) Post-Transplant — D+/R- Risk Stratification, Valganciclovir Prophylaxis, Leukopenia & UL97/UL54 Maribavir Resistance',
    guidelineIds: ['kdigo_tx_2009'],
    pathophysiology:
      'Donor-seropositive / recipient-seronegative (D+/R-) status carries >50–60% risk of primary invasive CMV disease without prophylaxis, exerting both direct cytopathic injury (colitis, pneumonitis, hepatitis, owl’s-eye nephritis) and indirect immunomodulatory harms (rejection, opportunistic fungal/PJP infections, PTDM).',
    kdigoRec:
      'Provide oral valganciclovir (renal-dose-adjusted) universal prophylaxis for 6 months (200 days, IMPACT trial) in D+/R- kidney recipients and 3 months in R+ recipients (extending after rATG rejection therapy).',
    euroUsRec:
      'Avoid sub-therapeutic under-dosing of valganciclovir as graft GFR improves (main driver of UL97 ganciclovir resistance); treat valganciclovir neutropenia with G-CSF/MMF adjustment before prematurely halting CMV cover.',
    trialEvidence:
      'IMPACT proved 200-day vs 100-day valganciclovir halved CMV disease in D+/R- kidneys (16% vs 37%); SOLSTICE proved oral maribavir (UL97 inhibitor) achieved superior clearance over foscarnet/cidofovir without nephrotoxicity or myelosuppression in refractory/resistant CMV.',
    facets: [
      f4(
        'diag',
        'Tissue-Invasive Gastrointestinal CMV Colitis with Low/Negative Blood CMV PCR ("Compartmentalised Disease")',
        '7 months post-transplant (1 month after completing 6-month valganciclovir prophylaxis for CMV D+/R-) presents with fever, cramping bloody/watery diarrhoea, weight loss, leukopenia (WBC 2.3 ×10⁹/L), thrombocytopenia (98 ×10⁹/L), and transaminitis, while peripheral blood CMV PCR is only 320 IU/mL.',
        [
          ['Timing', 'Month 7 (classic late-onset post-prophylaxis D+/R- window)', 'High risk', 'High'],
          ['WBC / Platelets', '2.3 ×10⁹/L / 98 ×10⁹/L', 'Cytopenic', 'Low'],
          ['Blood CMV PCR', '320 IU/mL (low/undetectable in ~15–20% of GI CMV)', 'Negative', 'Low'],
        ],
        'Why does a low or negative blood CMV PCR NOT exclude CMV colitis, and how is diagnosis confirmed?',
        'Gastrointestinal (and retinal) tissue-invasive CMV frequently exhibits mucosal compartmentalisation with minimal or negative peripheral viraemia — perform colonoscopy/flexible sigmoidoscopy with mucosal biopsy for CMV immunohistochemistry ("owl’s-eye" intranuclear inclusions)',
        'Up to 20% of biopsy-proven CMV enterocolitis in kidney recipients has undetectable or low-level plasma CMV DNA; endoscopic mucosal biopsy with IHC is mandatory.',
        'tx_diag',
        'Tissue-invasive GI CMV colitis can present with negative or low blood CMV PCR; confirm via endoscopic mucosal biopsy immunohistochemistry.'
      ),
      f4(
        'mech',
        'Ganciclovir Activation Pathway & UL97 vs UL54 Resistance Mutations (SOLSTICE Maribavir)',
        'with CMV D+/R- who received prolonged under-dosed valganciclovir during GFR recovery develops rising plasma CMV DNA (145,000 IU/mL) despite 3 weeks of full-dose IV ganciclovir; genotypic sequencing identifies a canonical UL97 phosphotransferase M460V mutation (wild-type UL54 DNA polymerase).',
        [
          ['Resistance genotype', 'UL97 kinase mutation / wild-type UL54', 'Ganciclovir-resistant', 'Critical'],
          ['Allograft eGFR', '34 mL/min/1.73 m² (high foscarnet nephrotoxicity risk)', '>60', 'Low'],
        ],
        'Why does a UL97 mutation abolish ganciclovir activity while sparing foscarnet, cidofovir, and maribavir — and which oral non-nephrotoxic agent won the SOLSTICE trial?',
        'Ganciclovir is an inactive prodrug requiring initial monophosphorylation by viral UL97 kinase; oral maribavir directly inhibits viral UL97 capsid nuclear egress independently of UL97 ganciclovir-resistance sites, achieving superior CMV clearance without foscarnet nephrotoxicity/hypocalcaemia or ganciclovir neutropenia (SOLSTICE)',
        'Foscarnet directly inhibits UL54 polymerase without needing UL97 phosphorylation (effective in UL97 mutants, though severely nephrotoxic/electrolyte-wasting); SOLSTICE established oral maribavir as first-line non-nephrotoxic therapy for refractory/UL97-resistant post-transplant CMV (except CNS/retinitis as maribavir crosses BBB poorly).',
        'tx_mech',
        'UL97 kinase mutations confer ganciclovir/valganciclovir resistance; oral maribavir (SOLSTICE) clears refractory/resistant non-CNS CMV without foscarnet nephrotoxicity or myelosuppression.'
      ),
      f4(
        'guide',
        'Duration of Valganciclovir Prophylaxis in D+/R- Kidney Recipients & Post-rATG Restart (IMPACT)',
        'is CMV-seronegative receiving a CMV-seropositive deceased-donor kidney; 4 months later, an episode of Banff IIA rejection is treated with rATG.',
        [
          ['Baseline serostatus', 'CMV D+ / R-', 'Highest risk', 'Critical'],
          ['Month 4 event', 'rATG therapy for acute rejection', 'T-cell depletion', 'Critical'],
        ],
        'What baseline prophylaxis duration is supported by the IMPACT trial for D+/R- kidneys, and what must happen whenever rATG is given for rejection?',
        'Provide 200 days (~6 months) of renal-adjusted valganciclovir prophylaxis in D+/R- recipients (IMPACT trial), AND restart/extend anti-CMV prophylaxis for an additional 1–3 months whenever lymphocyte-depleting rATG is administered for acute rejection',
        'KDIGO and AST guidelines require 6 months of prophylaxis in D+/R- (3 months in R+; letermovir is also now FDA/EMA approved as a non-myelosuppressive D+/R- kidney prophylaxis option per Limaye JAMA 2023) plus mandatory re-initiation during anti-rejection T-cell depletion.',
        'tx_guide',
        'Give 200 days (6 months) CMV prophylaxis in D+/R- kidney recipients (valganciclovir or letermovir) and restart prophylaxis for 1–3 months after any rATG rejection treatment.'
      ),
      f4(
        'comp',
        'Managing Valganciclovir + Mycophenolate Severe Neutropenia Without Triggering Resistant CMV or Rejection',
        'at Month 2 post-transplant (CMV D+/R- on valganciclovir 900 mg daily, MMF 1 g BD, co-trimoxazole 480 mg daily, tacrolimus) develops severe asymptomatic neutropenia (ANC 0.42 ×10⁹/L).',
        [
          ['Absolute neutrophil count', '0.42 ×10⁹/L (<0.5 severe)', '2.0–7.5', 'Critical'],
        ],
        'What mistake must be avoided, and what is the safe management sequence?',
        'NEVER arbitrarily halve valganciclovir below its eGFR-appropriate dose (sub-therapeutic exposure breeds UL97-resistant CMV!); instead administer subcutaneous G-CSF (filgrastim), reduce MMF dose temporarily, or switch prophylaxis to non-myelosuppressive letermovir (in D+/R-) / weekly PCR pre-emptive monitoring',
        'Halving valganciclovir when eGFR is normal is the #1 iatrogenic cause of ganciclovir-resistant CMV; use filgrastim (safe in stable grafts), adjust MMF/co-trimoxazole, or switch to letermovir.',
        'tx_comp',
        'Never arbitrarily halve valganciclovir below eGFR dosing for neutropenia (breeds UL97 resistance); use G-CSF, reduce MMF, or switch to letermovir.'
      ),
    ],
  },
  {
    code: 'tx_09',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Opportunistic Infections in Kidney Transplant Recipients — Pneumocystis jirovecii (PJP), Cryptococcus, Nocardia, Strongyloides & Urinary Tract Infections',
    guidelineIds: ['kdigo_tx_2009'],
    pathophysiology:
      'Infectious timeline follows net state of immunosuppression: Month 0–1 (surgical/nosocomial UTI, wound, donor-derived, HSV), Month 1–6 (peak opportunistic T-cell infections: PJP, CMV, BK, Nocardia, Toxoplasma, Strongyloides, Listeria, Aspergillus), >6 months (community pneumonia, late CMV, Cryptococcus, JC virus PML).',
    kdigoRec:
      'Prescribe daily or thrice-weekly trimethoprim-sulfamethoxazole (co-trimoxazole) for at least 3–6 months post-transplant (and ≥6 weeks after anti-rejection therapy) to prevent PJP, Toxoplasma, Listeria, Nocardia, and early UTIs.',
    euroUsRec:
      'Screen recipients from tropical/subtropical endemic regions for Strongyloides stercoralis IgG BEFORE transplant (treating empirically/seropositives with ivermectin) to prevent fatal hyperinfection syndrome after steroid/rATG induction; do NOT treat asymptomatic bacteriuria >1–2 months post-transplant (Origüen/Coussement RCTs).',
    trialEvidence:
      'Coussement et al. (JASN 2021) and Origüen RCTs proved screening/treating asymptomatic bacteriuria >2 months post-kidney transplant does NOT reduce acute pyelonephritis while tripling multidrug-resistant bacterial colonisation.',
    facets: [
      f4(
        'diag',
        'Pneumocystis jirovecii Pneumonia (PJP) Hypoxaemia, LDH & Adjunctive Corticosteroid Rule',
        'at Month 5 post-transplant (switched off co-trimoxazole to inhaled pentamidine due to rash) presents with 7 days of dry cough, exertional desaturation (PaO2 7.8 kPa [58 mmHg] on room air), bilateral perihilar ground-glass opacities sparing the subpleural periphery, elevated serum beta-D-glucan (>500 pg/mL), and LDH 680 U/L.',
        [
          ['Room-air PaO2', '7.8 kPa (58 mmHg; <9.3 kPa / <70 mmHg threshold)', '11–13 kPa', 'Critical'],
          ['Serum 1,3-beta-D-glucan', '>500 pg/mL', '<80 pg/mL', 'Critical'],
        ],
        'What is the first-line antimicrobial AND critical respiratory adjunct indicated by PaO2 <9.3 kPa (70 mmHg)?',
        'High-dose intravenous trimethoprim-sulfamethoxazole (15–20 mg/kg/day TMP component, renal-adjusted; or primaquine + clindamycin / IV pentamidine if severe sulfa anaphylaxis) PLUS immediate adjunctive systemic corticosteroids (because PaO2 <9.3 kPa / 70 mmHg or A-a gradient ≥35 mmHg)',
        'Non-HIV transplant PJP progresses more fulminantly with lower organism burden and more intense neutrophilic alveolar damage than HIV PJP; adjunctive high-dose corticosteroids are life-saving when PaO2 <9.3 kPa (70 mmHg), alongside reducing MMF.',
        'tx_diag',
        'Treat severe post-transplant PJP (PaO2 <9.3 kPa / 70 mmHg) with high-dose TMP-SMX PLUS immediate adjunctive systemic corticosteroids and MMF reduction.'
      ),
      f4(
        'mech',
        'Benign Trimethoprim OCT2/MATE1 Creatinine Rise vs True Allograft Injury',
        'with stable baseline transplant creatinine 110 µmol/L starts high-dose co-trimoxazole and 4 days later serum creatinine rises to 136 µmol/L alongside serum potassium 5.5 mmol/L, while serum cystatin C, urine sediment, and graft ultrasound remain completely unchanged.',
        [
          ['Serum creatinine', '136 µmol/L (+24% pseudo-rise)', '110 baseline', 'High'],
          ['Serum cystatin C', '1.28 mg/L (completely unchanged)', '1.28 baseline', 'Normal'],
          ['Serum potassium', '5.5 mmol/L (ENaC blockade)', '3.5–5.0', 'High'],
        ],
        'What dual tubular transport effects of trimethoprim explain both the benign creatinine elevation and hyperkalaemia?',
        'Trimethoprim competitively inhibits basolateral OCT2 and apical MATE1/2-K proximal tubular creatinine secretion (raising serum creatinine 15–30% without altering true GFR/cystatin C) AND blocks cortical collecting duct ENaC channels identically to amiloride (causing hyperkalaemia)',
        'Check cystatin C rather than biopsying a predictable trimethoprim pseudo-AKI, while monitoring K+ closely (especially alongside tacrolimus + ACEi).',
        'tx_mech',
        'Trimethoprim blocks proximal OCT2/MATE creatinine secretion (benign 15–25% Cr rise with unchanged cystatin C) AND blocks distal ENaC like amiloride (hyperkalaemia).'
      ),
      f4(
        'guide',
        'Asymptomatic Bacteriuria After Month 2 in Kidney Transplant Recipients (Coussement / IDSA Guidelines)',
        'at Month 6 post-transplant (JJ ureteric stent removed at Week 4, completely asymptomatic, stable creatinine 98 µmol/L) grows >10⁵ CFU/mL ESBL-negative Escherichia coli on a routine clinic midstream urine.',
        [
          ['Symptoms', 'Completely asymptomatic (no dysuria, fever, or graft pain)', 'None', 'Normal'],
          ['Timing', 'Month 6 post-transplant (stent removed)', '>2 months', 'Normal'],
        ],
        'What do modern IDSA, European Urology, and randomised transplant trials (Coussement / Origüen) recommend for asymptomatic bacteriuria >2 months post-kidney transplant?',
        'Do NOT screen for or treat asymptomatic bacteriuria beyond the first 1–2 months post-transplant, as antibiotic courses fail to prevent symptomatic graft pyelonephritis while driving multidrug-resistant organisms',
        'Four independent RCTs proved antibiotic treatment of asymptomatic bacteriuria >2 months post-transplant provides zero protection against pyelonephritis or graft loss while multiplying antimicrobial resistance.',
        'tx_guide',
        'Do NOT screen for or treat asymptomatic bacteriuria >2 months post-kidney transplant (Coussement/Origüen RCTs).'
      ),
      f4(
        'comp',
        'Strongyloides Hyperinfection Syndrome & Disseminated Cryptococcosis CNS Pressure Management',
        'born in rural Southeast Asia receives high-dose pulse methylprednisolone + rATG for acute rejection without prior parasitic screening and 14 days later develops wheezing, diffuse alveolar haemorrhage, abdominal ileus, peripheral eosinopenia (suppressed by steroids!), and recurrent polymicrobial Escherichia coli / Klebsiella meningitis and bacteraemia.',
        [
          ['Epidemiological clue', 'Endemic origin + recent high-dose steroids/rATG', 'Unscreened', 'Critical'],
          ['Signature complication', 'Polymicrobial Gram-negative meningitis/bacteraemia + alveolar haemorrhage', 'Translocation', 'Critical'],
        ],
        'What opportunistic parasitic catastrophe explains recurrent enteric Gram-negative meningitis after high-dose corticosteroids?',
        'Strongyloides stercoralis hyperinfection syndrome — filariform larvae penetrate colonic mucosa carrying piggybacked enteric Gram-negative bacilli into bloodstream, lungs, and meninges (eosinophilia is frequently ABSENT due to steroids; treat emergently with ivermectin and screen Strongyloides IgG pre-transplant)',
        'Corticosteroids act as ecdysteroid-like moulting signals accelerating Strongyloides autoinfection while abolishing peripheral eosinophilia; screen endemic candidates with Strongyloides IgG pre-transplant and give ivermectin.',
        'tx_comp',
        'Recurrent enteric Gram-negative bacteraemia/meningitis + pulmonary haemorrhage after steroids/rATG in an endemic migrant = Strongyloides hyperinfection (eosinophils often suppressed by steroids; treat with ivermectin).'
      ),
    ],
  },
  {
    code: 'tx_10',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Recurrent Glomerulonephritis in the Allograft — Rapid Primary FSGS Podocytopathy, Complement C3G / aHUS, IgAN & Anti-GBM Quiescence',
    guidelineIds: ['kdigo_gd_2021', 'kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
    pathophysiology:
      'Recurrence speed and graft loss hierarchy: primary permeability-factor FSGS (recurs within hours–days in 30–50% of 1st and ~80% of 2nd grafts after prior recurrence), dense deposit disease / C3G (>70–80% recurrence, ~50% graft loss), complement-mediated aHUS (50–80% without eculizumab), IgAN (~30% clinical recurrence late), lupus (<5% clinical), and anti-GBM (<2–5% if ANCA/anti-GBM negative ≥6 months).',
    kdigoRec:
      'Delay kidney transplantation in anti-GBM disease until circulating anti-GBM antibodies have remained UNDETECTABLE off plasmapheresis/cytotoxics for at least 6 consecutive months; never delay living-donor transplant for genetic monogenic FSGS (0% recurrence, except congenital NPHS1 anti-nephrin).',
    euroUsRec:
      'Screen young adults with "ESKD of unknown cause" or steroid-resistant FSGS with genetic kidney panels BEFORE transplant: monogenic podocyte structural mutations (NPHS2, INF2, TRPC6, COL4A3-5) have virtually ZERO recurrence risk, whereas idiopathic primary FSGS carries 30–50% immediate recurrence.',
    trialEvidence:
      'Pre-emptive/prophylactic eculizumab prevents >90% of complement-mediated aHUS allograft recurrence in high-risk CFH/CFI/gain-of-function C3/CFB variants (Zuber/Legendre cohorts); anti-nephrin autoantibodies (Watts/Hengel NEJM 2024) predict immediate post-transplant FSGS recurrence.',
    facets: [
      f4(
        'diag',
        'Hyperacute Return of Massive Proteinuria Within 24 Hours of Engraftment — Recurrent Primary FSGS',
        'aged 26 whose native kidneys failed rapidly within 2 years from primary idiopathic nephrotic FSGS passes 4 L urine on Day 1 post-living-donor transplant, and Day-2 spot urine protein-creatinine ratio is already 980 mg/mmol (~9.8 g/day) with serum albumin falling to 24 g/L; Day-3 biopsy light microscopy appears COMPLETELY NORMAL, with diffuse >85% foot-process effacement on EM.',
        [
          ['Day 2 uPCR', '980 mg/mmol (massive immediate nephrotic recurrence)', '<30', 'Critical'],
          ['Light microscopy vs EM', 'Normal glomeruli (pre-scar phase) / diffuse podocyte foot-process effacement', 'Effaced', 'Critical'],
        ],
        'What is the diagnosis and immediate graft-salvaging intervention?',
        'Immediate recurrence of primary circulating-factor FSGS (often mediated by anti-nephrin/permeability factors; segmental sclerosis scars take 4–6 weeks to form on LM) — initiate urgent intensive therapeutic plasma exchange (or immunoadsorption) +/- intravenous rituximab + high-dose RAAS blockade once GFR is stable',
        'Primary FSGS recurs within hours to days of reperfusion as circulating permeability factors / anti-nephrin autoantibodies efface donor podocytes; early LM shows minimal-change-like normal tufts before FSGS scars evolve—start plasmapheresis immediately.',
        'tx_diag',
        'Massive nephrotic proteinuria within 24–72 hours of transplant in native primary FSGS = immediate FSGS recurrence (early LM looks normal, EM shows diffuse effacement) — start urgent plasmapheresis +/- rituximab.'
      ),
      f4(
        'mech',
        'Pre-Transplant Genetic Testing Differentiating 0%-Recurrence Monogenic FSGS from High-Risk Idiopathic FSGS',
        'aged 22 with childhood-onset steroid-resistant nephrotic syndrome underwent genetic sequencing revealing homozygous pathogenic NPHS2 (podocin) mutations and asks about FSGS recurrence risk in a planned living-related sister’s kidney.',
        [
          ['Genotype', 'Homozygous NPHS2 (podocin) structural slit-diaphragm mutation', 'Wild-type in donor', 'High'],
        ],
        'What is the expected allograft FSGS recurrence risk in monogenic NPHS2 podocin deficiency, and what single genetic exception can still develop post-transplant nephrotic syndrome?',
        'Near-zero (<1–2%) recurrence risk because the defect is intrinsic to the removed native podocytes rather than a circulating factor; the classic exception is complete truncating NPHS1 (Finnish-type congenital nephrin absence, Fin-major), where 25–30% develop de novo allo-anti-nephrin antibodies against normal donor nephrin',
        'Genetic podocytopathies (NPHS2, WT1,ACTN4, TRPC6, INF2, COL4A) are cured structurally by a healthy donor kidney (<1% recurrence), EXCEPT null NPHS1 patients who lack central tolerance to nephrin (analogous to Alport anti-GBM against alpha-5(IV)).',
        'tx_mech',
        'Monogenic FSGS (NPHS2, TRPC6, INF2) has <1–2% recurrence post-transplant; the key exception is null NPHS1 (congenital nephrin absence) developing allo-anti-nephrin antibodies.'
      ),
      f4(
        'guide',
        'Waiting-Period Rules for Anti-GBM Disease, ANCA Vasculitis & Complement-Mediated aHUS Before Transplant (KDIGO)',
        'with ESKD from anti-GBM glomerulonephritis became dialysis-dependent 4 months ago; serum anti-GBM ELISA turned negative 2 months ago, while another transplant candidate has pathogenic Complement Factor H (CFH) mutation aHUS.',
        [
          ['Anti-GBM seronegative duration', '2 months (insufficient — requires ≥6 months)', '≥6 months negative', 'Critical'],
          ['CFH-mutant aHUS recurrence risk', '~80% graft loss without C5 blockade', 'High-risk genotype', 'Critical'],
        ],
        'Which paired pre-transplant timing and prophylaxis rules are mandated by KDIGO?',
        'Defer transplantation in anti-GBM disease until circulating anti-GBM antibodies remain undetectable for ≥6 consecutive months off plasmapheresis (whereas quiescent ANCA vasculitis may be transplanted in clinical remission even if serum ANCA remains positive!); administer prophylactic peri-operative eculizumab/ravulizumab for pathogenic CFH/CFI/C3/CFB aHUS (avoiding living-related donors without genetic exclusion)',
        'Key ESENeph contrast: Anti-GBM requires ≥6 months seronegativity; ANCA vasculitis requires ≥6–12 months extrarenal CLINICAL remission (persistent positive ANCA titre alone is NOT a contraindication!); high-risk complement aHUS requires prophylactic C5 inhibition (whereas anti-DGKE and MCP/CD46-isolated variants have very low recurrence because donor kidney brings normal membrane CD46!).',
        'tx_guide',
        'Anti-GBM: wait ≥6m seronegative; ANCA: wait for clinical remission (positive ANCA alone does NOT bar transplant); CFH/CFI/C3/CFB aHUS: prophylactic C5 inhibitor (whereas isolated donor-corrected MCP/CD46 has low recurrence).'
      ),
      f4(
        'comp',
        'De Novo Anti-GBM Nephritis in X-Linked Alport Syndrome Post-Transplant',
        'male aged 29 with ESKD from hemizygous truncating COL4A5 X-linked Alport syndrome (sensorineural deafness + lenticonus) develops crescentic RPGN and linear IgG staining along donor GBMs 5 months after receiving a normal deceased-donor kidney, yet standard commercial anti-alpha-3(IV) NC1 anti-GBM ELISA is NEGATIVE.',
        [
          ['Allograft IF', 'Bright linear IgG along donor GBM + 75% crescents', 'Negative', 'Critical'],
          ['Standard anti-alpha-3(IV) ELISA', 'Negative (alloantibody targets alpha-5(IV) NC1 instead!)', 'Negative', 'High'],
        ],
        'Why is standard anti-GBM ELISA negative despite classic linear IgG crescentic nephritis in this X-linked Alport recipient?',
        'Truncating COL4A5 males completely lacked alpha-5(IV) collagen during thymic development and form ALLOANTIBODIES against the normal donor alpha-5(IV) NC1 domain (~3–5% of severe truncating Alport transplants), whereas commercial ELISAs detect Goodpasture autoantibodies against alpha-3(IV) NC1',
        'Post-transplant Alport anti-GBM targets foreign donor alpha-5(IV) chains (in X-linked COL4A5 truncations; autosomal recessive COL4A3/4 targets alpha-3/4), causing aggressive graft loss in >75% of affected grafts.',
        'tx_comp',
        'Post-transplant anti-GBM in truncating X-linked Alport males (~3–5%) targets donor alpha-5(IV) NC1, so standard alpha-3(IV) anti-GBM ELISA can be falsely negative despite linear IgG crescents on biopsy.'
      ),
    ],
  },
  {
    code: 'tx_11',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Post-Transplant Malignancy & PTLD — Cutaneous SCC (>65× Risk), EBV-Driven PTLD (Rituximab / R-CHOP), Kaposi Sarcoma & Pre-Waitlist Cancer Clearance',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
    pathophysiology:
      'Impaired T-cell immunosurveillance disproportionately amplifies virus-driven and UV-mutated malignancies: cutaneous squamous cell carcinoma (65–100× general population, reversing the normal BCC:SCC ratio from 4:1 to 1:4!), EBV+ B-cell PTLD, HHV-8 Kaposi sarcoma, HPV anogenital/cervical cancer, and native ACKD renal cell carcinoma.',
    kdigoRec:
      'Perform annual total-body dermatological surveillance, sun-protection counselling, age-appropriate cervical/colorectal/native-kidney screening, and step down immunosuppression +/- mTOR switch for multiple cutaneous SCCs or Kaposi sarcoma.',
    euroUsRec:
      'ERA DESCARTES 2022 updated pre-transplant cancer waiting times using tumour-specific genomic/stage recurrence risk rather than rigid historical 5-year blanket bans (e.g. Zero wait for incidental T1a RCC <3–4 cm, in-situ melanoma, low-risk prostate, or cured NMSC; 2–5+ years for invasive melanoma, stage III breast/colorectal, or myeloma in deep MRD remission).',
    trialEvidence:
      'TUMORAPA RCT proved converting CNI to sirolimus halved new cutaneous SCCs in transplant recipients with prior SCC (RR 0.56); PTLD-1 sequential trial established response-adapted rituximab → R-CHOP.',
    facets: [
      f4(
        'diag',
        'EBV-Driven Post-Transplant Lymphoproliferative Disorder (PTLD) Presentation & PTLD-1 Sequential Therapy',
        'aged 31 (EBV D+/R-, rATG induction) presents 9 months post-transplant with B-symptoms (fever, drenching night sweats, weight loss), rising LDH (790 U/L), plasma EBV DNA 110,000 IU/mL, and FDG-PET-avid extranodal GI/allograft-hilar masses; excisional biopsy reveals CD20-positive, EBER-positive monomorphic diffuse large B-cell PTLD.',
        [
          ['Biopsy immunophenotype', 'CD20+ / EBER+ monomorphic DLBCL PTLD', 'Absent', 'Critical'],
          ['Extranodal involvement', 'Common (>70% extranodal: GI tract, CNS, lungs, or allograft itself)', 'Nodal only', 'High'],
        ],
        'What sequential therapeutic backbone established by the international PTLD-1 trials governs CD20-positive systemic non-CNS PTLD?',
        'Immediate structured reduction of immunosuppression (stop MMF, reduce CNI by 50%) PLUS 4 weekly doses of single-agent rituximab (anti-CD20), followed by risk-stratified consolidation (4 more courses of rituximab monotherapy if Complete Remission on interim PET, escalating to R-CHOP immunochemotherapy only if incomplete response)',
        'Antivirals (ganciclovir/aciclovir) have ZERO activity against latent non-lytic EBER+ proliferating B-lymphoblasts because UL97/thymidine kinase is unexpressed; PTLD-1 risk-stratified sequential therapy spares complete rituximab responders cytotoxic R-CHOP.',
        'tx_diag',
        'Manage CD20+ systemic non-CNS PTLD with immunosuppression reduction + 4× rituximab → PTLD-1 response-adapted consolidation (rituximab if PET-CR vs R-CHOP if PR/PD); ganciclovir does NOT treat latent EBV+ PTLD.'
      ),
      f4(
        'mech',
        'HHV-8 Kaposi Sarcoma & Recurrent Cutaneous Squamous Cell Carcinoma — mTOR Inhibitor Switch (TUMORAPA)',
        'from the Mediterranean region develops violaceous vascular plaques on the shins, hard palate, and pulmonary parenchyma 11 months post-transplant (HHV-8 positive Kaposi sarcoma), while a second recipient has excised 4 invasive cutaneous SCCs in 12 months on tacrolimus + azathioprine.',
        [
          ['Case 1', 'HHV-8 Kaposi sarcoma (VEGF/Akt/mTOR angiogenic pathway dependent)', 'Absent', 'Critical'],
          ['Case 2', 'Multiple invasive cutaneous SCCs (azathioprine UVA DNA photosensitisation)', 'Absent', 'High'],
        ],
        'Which specific immunosuppression switch exerts direct antineoplastic regression against Kaposi sarcoma and halves secondary SCC recurrence?',
        'Discontinue azathioprine (potent UVA-mutagenic 6-thioguanine skin carcinogen!) and convert the calcineurin inhibitor to an mTOR inhibitor (sirolimus or everolimus), which blocks HHV-8 VEGF/PI3K/Akt/mTOR angiogenesis inducing complete Kaposi regression in >70–80% while halving recurrent SCC (TUMORAPA)',
        'Stallone et al. (NEJM) demonstrated complete clinical and histological regression of post-transplant Kaposi sarcoma simply by switching ciclosporin to sirolimus; TUMORAPA confirmed secondary SCC reduction (also consider acitretin chemoprophylaxis for severe SCCs).',
        'tx_mech',
        'Switch CNI to sirolimus/everolimus (and stop mutagenic azathioprine) for post-transplant HHV-8 Kaposi sarcoma (induces tumour regression) and recurrent cutaneous SCCs (TUMORAPA).'
      ),
      f4(
        'guide',
        'Pre-Transplant Cancer Remission Waiting-Time Rules (ERA DESCARTES 2022 / KDIGO)',
        'on haemodialysis undergoes pre-listing abdominal CT revealing an incidental 2.6 cm Bosniak IV / Stage T1a clear-cell renal cell carcinoma completely resected via partial/radical native nephrectomy with negative margins and Fuhrman/ISUP grade 2.',
        [
          ['Tumour stage', 'Incidental pT1a N0 M0 low-grade RCC (<3–4 cm), R0 resected', 'Localized', 'Normal'],
        ],
        'What waiting period before active kidney transplant listing is recommended by ERA DESCARTES 2022 and KDIGO/AST guidelines for a completely excised incidental small low-grade pT1a renal cell carcinoma?',
        'No mandatory waiting period once surgical recovery is complete (immediate active listing is appropriate for incidental pT1a low-grade RCC, non-melanoma skin cancer, or low-risk Gleason 6 prostate cancer, whereas symptomatic/large T3 RCC or invasive melanoma require ≥2–5 years disease-free interval)',
        'Blanket 2–5-year waiting delays on dialysis impose >30–50% dialysis mortality for cured pT1a (<3–4 cm) low-grade incidental RCC whose recurrence risk is <2%.',
        'tx_guide',
        'No waiting time is required after curative R0 excision of incidental small low-grade pT1a (<3–4 cm) RCC, NMSC, or very-low-risk prostate cancer before transplant listing (DESCARTES 2022).'
      ),
      f4(
        'comp',
        'Absolute Contraindication Challenge — Immune Checkpoint Inhibitors (Anti-PD-1) in Kidney Allografts',
        '6 years post-living-donor kidney transplant (creatinine 115 µmol/L) develops metastatic cutaneous squamous cell carcinoma or metastatic melanoma refractory to local therapy; oncology proposes cemiplimab or pembrolizumab (anti-PD-1).',
        [
          ['Proposed agent', 'Anti-PD-1 immune checkpoint inhibitor (cemiplimab / pembrolizumab)', 'Unleashes alloreactive T cells', 'Critical'],
        ],
        'What critical transplant-specific hazard must be counselled before administering anti-PD-1/CTLA-4 checkpoint blockade to a kidney transplant recipient?',
        '~40–45% incidence of fulminant, often irreversible T-cell-mediated allograft rejection and graft loss within weeks of first infusion — requiring frank multidisciplinary shared decision-making (weighing life-saving cancer control with willingness to return to dialysis, often pairing mTORi + dynamic mini-pulse steroid prophylaxis)',
        'Unlike liver grafts, kidney allografts remain lifesavingly replaceable by dialysis if life-threatening metastatic cancer demands PD-1 blockade, but patients must be counselled upfront on the ~40% irreversible graft rejection rate.',
        'tx_comp',
        'Anti-PD-1 checkpoint inhibitors trigger fulminant, often irreversible kidney allograft rejection in ~40–45% of recipients; counsel explicitly on potential return to dialysis.'
      ),
    ],
  },
  {
    code: 'tx_12',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Metabolic, Cardiovascular & Haematological Complications Post-Transplant — PTDM (GLP-1RA/SGLT2i), Post-Transplant Erythrocytosis (ACEi), Bone Loss & Hyperparathyroidism',
    guidelineIds: ['kdigo_tx_2009', 'kdigo_dm_2022', 'kdigo_mbd_2017'],
    pathophysiology:
      'Cardiovascular death with a functioning graft (#1 cause of recipient mortality) is fuelled by hypertension, dyslipidaemia (ALERT fluvastatin trial), and post-transplant diabetes mellitus (PTDM — driven by tacrolimus beta-cell calcineurin/NFAT insulin-granule suppression + steroid insulin resistance).',
    kdigoRec:
      'Diagnose PTDM after stabilisation (>45 days post-transplant) via OGTT/fasting glucose (noting early HbA1c <3 months post-transplant is falsely lowered by blood loss,EPO/reticulocytosis!), initiate statins universally in adult kidney transplant recipients (ALERT trial), and treat post-transplant erythrocytosis first-line with ACEi or ARB.',
    euroUsRec:
      '2024 International PTDM Consensus supports insulin for early hospital peri-operative hyperglycaemia, transitioning stable PTDM patients (eGFR ≥20–30) to cardiorenoprotective GLP-1RAs and SGLT2 inhibitors (monitoring for mycotic genital infections) rather than sacrificing immunological graft protection via reckless tacrolimus withdrawal.',
    trialEvidence:
      'ALERT extension proved fluvastatin significantly reduced major cardiac events and cardiac death in kidney transplant recipients; cinacalcet vs subtotal parathyroidectomy RCT (Cruzado JASN) showed surgery achieved superior normocalcaemia and femoral neck BMD gain in persistent tertiary hyperparathyroidism.',
    facets: [
      f4(
        'diag',
        'Post-Transplant Dyslipidaemia, ALERT Fluvastatin Trial & Statin–Cyclosporine Drug Interactions',
        '48-year-old kidney transplant recipient 14 months post-engraftment (eGFR 68 mL/min/1.73 m², taking cyclosporine, mycophenolate mofetil, and prednisolone) develops mixed dyslipidaemia (LDL-C 4.1 mmol/L, triglycerides 2.8 mmol/L) and asks whether high-dose simvastatin 40 mg should be started.',
        [
          ['LDL-Cholesterol / Triglycerides', '4.1 / 2.8 mmol/L', '<2.6 / <1.7', 'High'],
          ['Maintenance Immunosuppression', 'Cyclosporine + MMF + Prednisolone', 'OATP1B1/CYP3A4 inhibition', 'High'],
        ],
        'What lipid strategy is recommended by KDIGO Lipid/Transplant guidelines based on the ALERT trial while avoiding rhabdomyolysis with cyclosporine?',
        'Initiate a statin with minimal CYP3A4 interaction—such as fluvastatin (used in ALERT, cutting cardiac death/non-fatal MI by ~35% long-term) or pravastatin / low-dose rosuvastatin (≤5–10 mg) / atorvastatin (≤10 mg)—while strictly avoiding simvastatin 40–80 mg due to cyclosporine OATP1B1/CYP3A4 inhibition',
        'Cardiovascular disease is the leading cause of death with a functioning graft; cyclosporine (unlike tacrolimus) potently inhibits hepatic OATP1B1 uptake and CYP3A4, multiplying simvastatin/atorvastatin AUC and precipitating severe rhabdomyolysis unless low-interaction statins/doses are chosen (ALERT extension NEJM/AJT confirmed long-term MACE reduction with fluvastatin).',
        'tx_diag',
        'Start a statin universally in adult kidney transplant recipients (ALERT: fluvastatin), avoiding high-dose simvastatin with cyclosporine due to OATP1B1/CYP3A4 rhabdomyolysis risk.'
      ),
      f4(
        'mech',
        'Why HbA1c Underdiagnoses Early Post-Transplant Diabetes Mellitus (<3 Months) & Immunosuppression Priority Rule',
        'at Week 6 post-transplant has fasting plasma glucose 6.4 mmol/L, 2-hour post-lunch capillary glucoses consistently 13.5–15.8 mmol/L, and HbA1c 41 mmol/mol (5.9%); an intern proposes switching tacrolimus to ciclosporin or stopping tacrolimus despite prior cPRA 65%.',
        [
          ['Afternoon/2h postprandial glucose', '14.8 mmol/L (steroid afternoon peak)', '<7.8–11.1', 'High'],
          ['Week-6 HbA1c', '41 mmol/mol (falsely low due to peri-op blood loss + brisk graft EPO reticulocytosis)', '<48', 'Normal'],
        ],
        'What two cardinal principles of the International PTDM Consensus apply here?',
        '(1) Do NOT rely on HbA1c during the first 3–12 months post-transplant because high red-cell turnover/anaemia recovery causes false negatives (use afternoon capillary glucose and 75 g OGTT after Day 45); (2) Choose immunosuppression primarily to PREVENT REJECTION (never jeopardise a sensitised graft with premature CNI withdrawal solely to avoid PTDM)',
        'Prednisolone given at 08:00 causes peak hyperglycaemia at 14:00–20:00 (missed by fasting glucose and masked by falsely low early HbA1c); treat hyperglycaemia pharmacologically (NPH/basal-bolus early; metformin/DPP4i/GLP-1RA/SGLT2i once stable) rather than triggering ABMR via reckless CNI cessation.',
        'tx_mech',
        'Avoid relying on HbA1c in the first 3 months post-transplant (falsely low from RBC turnover; use afternoon glucose / OGTT), and prioritise rejection prevention over CNI withdrawal.'
      ),
      f4(
        'guide',
        'Persistent Post-Transplant Hypercalcaemic Tertiary Hyperparathyroidism & Phosphaturia ("Hypophosphataemia")',
        'at Month 10 post-transplant (eGFR 62 mL/min/1.73 m²) has persistent corrected serum calcium 2.86 mmol/L, serum phosphate 0.54 mmol/L, PTH 38 pmol/L, and progressive femoral neck osteopenia; Cruzado RCT options are weighed.',
        [
          ['Corrected calcium', '2.86 mmol/L (persistent >6–12m)', '2.20–2.60', 'High'],
          ['Serum phosphate', '0.54 mmol/L (FGF23 + PTH phosphaturia)', '0.80–1.50', 'Low'],
          ['Intact PTH', '38 pmol/L (autonomous monoclonal hyperplasia)', '1.6–6.9', 'High'],
        ],
        'What drives early post-transplant hypophosphataemia, and how did subtotal parathyroidectomy compare with cinacalcet in persistent (>6–12m) hypercalcaemic tertiary hyperparathyroidism (Cruzado JASN RCT)?',
        'Residual high FGF23 + autonomous nodular PTH drive brisk proximal tubular phosphaturia once a functioning graft arrives (avoid IV phosphate unless <0.32 mmol/L symptomatic, as PO4 stimulates more PTH/FGF23); in persistent hypercalcaemic HPT at 6–12m, subtotal parathyroidectomy achieved far higher sustained normocalcaemia (100% vs 67%) and superior femoral neck BMD gain than cinacalcet',
        'Cinacalcet effectively lowers serum Ca2+ as a medical bridge, but the Cruzado RCT showed subtotal parathyroidectomy achieved superior definitive biochemical cure and bone mineral density recovery without nephrocalcinosis.',
        'tx_guide',
        'Post-transplant hypophosphataemia stems from persistent high FGF23 + PTH; for persistent hypercalcaemic tertiary HPT >6–12m, subtotal parathyroidectomy outperforms cinacalcet for definitive normocalcaemia and BMD gain (Cruzado RCT).'
      ),
      f4(
        'comp',
        'Universal Statin Cardioprotection & Pravastatin/Fluvastatin vs Simvastatin/Atorvastatin CNI Interactions (ALERT Trial)',
        'aged 52 with stable kidney transplant (on ciclosporin in historical cohort / tacrolimus today) and LDL cholesterol 3.4 mmol/L is reviewed for primary cardiovascular prevention; high-dose simvastatin 80 mg is proposed alongside ciclosporin.',
        [
          ['ALERT trial intervention', 'Fluvastatin in adult kidney transplant recipients', 'Reduced cardiac death/MI', 'Normal'],
          ['Proposed hazardous pair', 'High-dose simvastatin + ciclosporin (OATP1B1 + CYP3A4 blockade)', 'Severe rhabdomyolysis risk', 'Critical'],
        ],
        'What do KDIGO Lipid Guidelines recommend regarding statins in adult kidney transplant recipients, and why is simvastatin contraindicated with ciclosporin?',
        'Suggest statin therapy for ALL adult kidney transplant recipients regardless of baseline LDL (supported by ALERT showing 35% reduction in cardiac death/non-fatal MI), while strictly avoiding simvastatin (and capping low-dose atorvastatin/rosuvastatin) with ciclosporin because ciclosporin inhibits hepatic OATP1B1 uptake + CYP3A4, multiplying statin AUC 6–15-fold and causing fatal rhabdomyolysis (fluvastatin or pravastatin are safest with ciclosporin)',
        'Unlike maintenance HD (4D/AURORA neutral), kidney transplant recipients derive proven coronary event reduction from statins (ALERT); ciclosporin potently blocks OATP1B1 hepatic statin uptake—far more than tacrolimus.',
        'tx_comp',
        'Prescribe statins to all adult kidney transplant recipients (ALERT trial), and never combine simvastatin (or high-dose rosuvastatin/atorvastatin) with ciclosporin due to OATP1B1-mediated rhabdomyolysis (use fluvastatin/pravastatin or low-dose statin).'
      ),
    ],
  },
];

export const U10_BLUEPRINTS = compileOntologyUnits(U10_UNITS);
