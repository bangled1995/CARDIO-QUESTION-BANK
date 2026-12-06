import type {
  AngioProjectionCode,
  CoronaryDominance,
  StructuredAngioFieldKey,
  StructuredAngioInterpretation,
} from '../types/angiography.ts';

export interface CoronaryAnatomySegment {
  id: string;
  name: string;
  shortLabel: string;
  parentSystem: 'LMCA' | 'LAD' | 'LCx' | 'RCA';
  myocardialTerritory: string;
  bestProjections: string[];
  clinicalNotes: string;
  /** SVG path coordinates sized to 460x350 schematic heart canvas */
  svgPath: string;
  labelX: number;
  labelY: number;
  dominanceVisible?: CoronaryDominance[];
}

export const CORONARY_ANATOMY_SEGMENTS: readonly CoronaryAnatomySegment[] = [
  {
    id: 'lmca',
    name: 'Left Main Coronary Artery (LMCA)',
    shortLabel: 'LMCA',
    parentSystem: 'LMCA',
    myocardialTerritory: 'Supplies >70% of LV myocardium (anterior, septal, lateral, and variable inferior walls depending on dominance).',
    bestProjections: ['LAO Caudal ("Spider")', 'AP Caudal', 'RAO Caudal'],
    clinicalNotes: 'Ostial and distal bifurcation lesions carry major prognostic significance; evaluate with IVUS/OCT or Heart Team SYNTAX scoring.',
    svgPath: 'M 250 76 L 280 94',
    labelX: 274,
    labelY: 70,
  },
  {
    id: 'lad_prox',
    name: 'Proximal Left Anterior Descending (Prox LAD)',
    shortLabel: 'Prox LAD',
    parentSystem: 'LAD',
    myocardialTerritory: 'Anterior wall, anteroseptum, and anterior papillary muscle (upstream of first septal/diagonal branches).',
    bestProjections: ['LAO Cranial', 'RAO Cranial', 'AP Cranial', 'LAO Caudal'],
    clinicalNotes: 'Proximal LAD stenosis >=50–70% subtends a large myocardial territory and strongly influences CABG vs PCI Heart Team decisions.',
    svgPath: 'M 280 94 C 296 116, 306 138, 312 164',
    labelX: 318,
    labelY: 118,
  },
  {
    id: 'lad_mid',
    name: 'Mid Left Anterior Descending (Mid LAD)',
    shortLabel: 'Mid LAD',
    parentSystem: 'LAD',
    myocardialTerritory: 'Mid anterior wall and mid anterior interventricular septum.',
    bestProjections: ['RAO Cranial', 'LAO Cranial', 'Left Lateral'],
    clinicalNotes: 'Common site of myocardial bridging (systolic compression) and diagonal bifurcations.',
    svgPath: 'M 312 164 C 316 196, 314 226, 302 256',
    labelX: 338,
    labelY: 205,
  },
  {
    id: 'lad_dist',
    name: 'Distal Left Anterior Descending (Dist LAD)',
    shortLabel: 'Dist LAD',
    parentSystem: 'LAD',
    myocardialTerritory: 'LV apex and apical inferior wall when wrapping around the apex ("wrap-around LAD").',
    bestProjections: ['RAO Cranial', 'Left Lateral', 'AP Cranial'],
    clinicalNotes: 'Wrap-around LAD occlusion can produce combined anterior and inferior ST-elevation.',
    svgPath: 'M 302 256 C 288 282, 266 302, 240 318',
    labelX: 294,
    labelY: 294,
  },
  {
    id: 'diagonal',
    name: 'Diagonal Branches (D1 / D2)',
    shortLabel: 'D1 / D2',
    parentSystem: 'LAD',
    myocardialTerritory: 'Anterolateral LV wall (frequently corresponding to leads I, aVL, V5–V6).',
    bestProjections: ['LAO Cranial', 'RAO Cranial', 'AP Cranial'],
    clinicalNotes: 'LAO cranial best separates LAD/diagonal ostia; assess side-branch calibre before bifurcation PCI.',
    svgPath: 'M 304 142 C 332 152, 354 170, 370 194 M 312 204 C 336 216, 354 234, 366 254',
    labelX: 382,
    labelY: 186,
  },
  {
    id: 'septal',
    name: 'Septal Perforators (S1 / S2)',
    shortLabel: 'Septals',
    parentSystem: 'LAD',
    myocardialTerritory: 'Anterior two-thirds of the interventricular septum and His–Purkinje bundle branches.',
    bestProjections: ['RAO Cranial', 'Left Lateral', 'LAO Cranial'],
    clinicalNotes: 'Angiographic landmark proving a vessel is the true LAD; major collateral pathway in RCA chronic total occlusion.',
    svgPath: 'M 308 156 L 278 176 M 312 192 L 282 214 M 306 228 L 278 248',
    labelX: 266,
    labelY: 196,
  },
  {
    id: 'lcx',
    name: 'Left Circumflex Artery (LCx)',
    shortLabel: 'LCx',
    parentSystem: 'LCx',
    myocardialTerritory: 'Lateral and posterolateral LV wall; supplies inferior wall/PDA in left-dominant circulation.',
    bestProjections: ['RAO Caudal', 'LAO Caudal', 'AP Caudal'],
    clinicalNotes: 'Courses in the left AV groove; caudal views open the proximal LCx and obtuse marginal take-offs.',
    svgPath: 'M 280 94 C 324 96, 364 118, 382 158 C 394 192, 384 238, 352 272',
    labelX: 404,
    labelY: 132,
  },
  {
    id: 'om',
    name: 'Obtuse Marginal Branches (OM1 / OM2)',
    shortLabel: 'OM1 / OM2',
    parentSystem: 'LCx',
    myocardialTerritory: 'Lateral and inferolateral LV free wall.',
    bestProjections: ['RAO Caudal', 'LAO Caudal', 'AP Caudal'],
    clinicalNotes: 'Often the largest branches of the LCx; RAO caudal elongates OM branches cleanly.',
    svgPath: 'M 352 122 C 384 142, 404 176, 412 216 M 382 178 C 402 204, 406 238, 392 274',
    labelX: 424,
    labelY: 222,
  },
  {
    id: 'ramus',
    name: 'Ramus Intermedius (Trifurcation Variant)',
    shortLabel: 'Ramus',
    parentSystem: 'LCx',
    myocardialTerritory: 'Variable anterolateral/high lateral wall territory (behaves like high diagonal or OM1).',
    bestProjections: ['LAO Caudal', 'RAO Caudal', 'AP Caudal'],
    clinicalNotes: 'Present in ~15–30% as a left main trifurcation; adds complexity to distal LMCA PCI.',
    svgPath: 'M 280 94 C 314 108, 344 130, 362 162',
    labelX: 356,
    labelY: 102,
  },
  {
    id: 'lpl',
    name: 'Left-Dominant PDA & Posterolateral Branches',
    shortLabel: 'L-PDA/PLB',
    parentSystem: 'LCx',
    myocardialTerritory: 'Inferior LV wall, posterior septum, and posterolateral wall in left-dominant and codominant anatomy.',
    bestProjections: ['RAO Caudal', 'LAO Caudal', 'LAO Cranial'],
    clinicalNotes: 'In left-dominant circulation (~8–10%), distal LCx supplies the PDA and AV nodal branch.',
    svgPath: 'M 352 272 C 324 296, 290 310, 250 318',
    labelX: 350,
    labelY: 302,
    dominanceVisible: ['left', 'codominant'],
  },
  {
    id: 'rca_prox',
    name: 'Proximal Right Coronary Artery (Prox RCA)',
    shortLabel: 'Prox RCA',
    parentSystem: 'RCA',
    myocardialTerritory: 'Conus, SA node (~60%), right atrium, and anterior RV free wall.',
    bestProjections: ['RCA LAO', 'RCA RAO'],
    clinicalNotes: 'Proximal occlusion upstream of RV branches produces inferior MI with right ventricular infarction.',
    svgPath: 'M 206 76 C 164 88, 134 116, 126 158',
    labelX: 122,
    labelY: 104,
  },
  {
    id: 'conus_nodal',
    name: 'Conus & SA Nodal Branches',
    shortLabel: 'Conus/SA',
    parentSystem: 'RCA',
    myocardialTerritory: 'RV outflow tract (Vieussens ring collateral to LAD) and SA node (~60% RCA, ~40% LCx).',
    bestProjections: ['RCA LAO', 'RCA RAO'],
    clinicalNotes: 'Deep seating into a separate conus ostium risks pressure damping and VF on contrast injection.',
    svgPath: 'M 176 90 C 186 112, 204 124, 226 132 M 156 100 C 160 76, 174 62, 194 56',
    labelX: 152,
    labelY: 56,
  },
  {
    id: 'rca_mid',
    name: 'Mid Right Coronary Artery & Acute Marginals',
    shortLabel: 'Mid RCA',
    parentSystem: 'RCA',
    myocardialTerritory: 'Right ventricular free wall via acute marginal branches.',
    bestProjections: ['RCA RAO', 'RCA LAO'],
    clinicalNotes: 'RAO projection elongates the vertical mid-RCA and separates acute marginal branches.',
    svgPath: 'M 126 158 C 120 198, 128 238, 148 270 M 126 204 C 158 216, 188 232, 212 252',
    labelX: 84,
    labelY: 204,
  },
  {
    id: 'rca_dist',
    name: 'Distal Right Coronary Artery (Crux)',
    shortLabel: 'Dist RCA',
    parentSystem: 'RCA',
    myocardialTerritory: 'Posterior right AV groove to crux cordis; gives off AV nodal branch (~85–90% right dominant).',
    bestProjections: ['RCA Cranial', 'RCA LAO'],
    clinicalNotes: 'LAO cranial or AP cranial opens the distal RCA bifurcation at the crux into PDA and PLB.',
    svgPath: 'M 148 270 C 172 294, 200 302, 228 296',
    labelX: 146,
    labelY: 306,
  },
  {
    id: 'pda_plb',
    name: 'Right-Dominant PDA & Posterolateral Branches',
    shortLabel: 'R-PDA/PLB',
    parentSystem: 'RCA',
    myocardialTerritory: 'Inferior LV wall, posterior one-third of septum, and posteromedial papillary muscle.',
    bestProjections: ['RCA Cranial', 'RCA RAO'],
    clinicalNotes: 'Posteromedial papillary muscle often has single-vessel PDA supply — vulnerable to rupture in inferior MI.',
    svgPath: 'M 228 296 C 244 308, 256 318, 266 326 M 228 296 C 248 282, 266 276, 286 278',
    labelX: 224,
    labelY: 334,
    dominanceVisible: ['right', 'codominant'],
  },
];

export const CORONARY_ANATOMY_VARIANTS = [
  {
    id: 'var-dominance',
    name: 'Coronary Dominance (Right / Left / Codominant)',
    prevalence: 'Right ~80–85% · Left ~8–10% · Codominant ~7–8%',
    angiographicClue: 'Identify which vessel reaches the crux cordis and gives rise to the posterior descending artery (PDA) and posterolateral branches.',
    clinicalSignificance: 'Determines myocardial territory at risk during RCA vs LCx occlusion and origin of the AV nodal artery.',
  },
  {
    id: 'var-separate-ostia',
    name: 'Separate LAD and LCx Ostia (Absent LMCA)',
    prevalence: '0.4–1.0% of angiograms',
    angiographicClue: 'Non-opacification of LCx during LAD engagement (or vice versa) with short flush vessel take-off from the left sinus.',
    clinicalSignificance: 'Avoid misdiagnosing an absent LCx or LAD as a flush ostial total occlusion.',
  },
  {
    id: 'var-ramus',
    name: 'Ramus Intermedius (LMCA Trifurcation)',
    prevalence: '15–30%',
    angiographicClue: 'Third epicardial trunk emerging directly between the LAD and LCx in LAO caudal ("Spider") view.',
    clinicalSignificance: 'Supplies anterolateral wall; complicates distal left main bifurcation/trifurcation PCI planning.',
  },
  {
    id: 'var-aaoca',
    name: 'Anomalous Aortic Origin (AAOCA & ALCAPA)',
    prevalence: '0.3–1.3%',
    angiographicClue: 'Vessel arising from opposite sinus of Valsalva (define anterior, retroaortic, septal, or malignant interarterial course on CTCA).',
    clinicalSignificance: 'Interarterial/intramural anomalous left coronary artery carries high exercise sudden death risk; ALCAPA shows giant collateralised RCA draining into PA.',
  },
  {
    id: 'var-bridging',
    name: 'Myocardial Bridging',
    prevalence: '5–15% angiographic (higher at autopsy)',
    angiographicClue: 'Phasic systolic luminal compression ("milking effect") typically in mid-LAD with full diastolic lumen restoration.',
    clinicalSignificance: 'Avoid unnecessary stenting (high restenosis/fracture); assess diastolic physiology (iFR/dPR) if symptomatic.',
  },
  {
    id: 'var-ectasia-fistula',
    name: 'Coronary Ectasia, Aneurysms & Fistulae',
    prevalence: '0.3–5% (ectasia) · 0.1–0.2% (fistulae)',
    angiographicClue: 'Diffuse dilatation >=1.5× normal reference segment, focal saccular outpouchings, or abnormal contrast shunting into cardiac chambers/PA.',
    clinicalSignificance: 'Sluggish flow predisposes to thrombosis and distal embolisation; requires IVUS/OCT sizing and specialised management.',
  },
] as const;

export interface AngioProjectionGuide {
  code: AngioProjectionCode;
  name: string;
  shortName: string;
  targetTree: 'LCA' | 'RCA';
  laoRaoDeg: number; // positive = LAO, negative = RAO
  cranialCaudalDeg: number; // positive = Cranial, negative = Caudal
  typicalAngles: string;
  bestVisualisedStructures: string[];
  overlapAndForeshorteningNotes: string;
  clinicalTip: string;
}

export const ANGIO_STANDARD_PROJECTIONS: readonly AngioProjectionGuide[] = [
  {
    code: 'LAO_CAUDAL',
    name: 'LAO Caudal ("Spider View")',
    shortName: 'LAO Caudal (Spider)',
    targetTree: 'LCA',
    laoRaoDeg: 45,
    cranialCaudalDeg: -30,
    typicalAngles: 'LAO 45° / CAUD 30°',
    bestVisualisedStructures: ['Distal LMCA bifurcation/trifurcation', 'Ostial & proximal LAD', 'Ostial & proximal LCx', 'Ramus intermedius'],
    overlapAndForeshorteningNotes: 'Separates proximal LAD (superior) from LCx (inferior) cleanly, but severely foreshortens mid and distal LAD.',
    clinicalTip: 'Gold-standard projection for distal LMCA Medina classification; minimise cine duration due to steep-angle radiation dose.',
  },
  {
    code: 'RAO_CAUDAL',
    name: 'RAO Caudal',
    shortName: 'RAO Caudal',
    targetTree: 'LCA',
    laoRaoDeg: -30,
    cranialCaudalDeg: -25,
    typicalAngles: 'RAO 30° / CAUD 25°',
    bestVisualisedStructures: ['Distal LMCA', 'Proximal, mid & distal LCx', 'Obtuse marginal branches (OM1–OM3)', 'Proximal LAD'],
    overlapAndForeshorteningNotes: 'Elongates LCx and OMs with minimal foreshortening; LAD and diagonal branches overlap superiorly.',
    clinicalTip: 'Primary workhorse view for LCx and OM bifurcation wiring and stenting.',
  },
  {
    code: 'AP_CAUDAL',
    name: 'AP Caudal',
    shortName: 'AP Caudal',
    targetTree: 'LCA',
    laoRaoDeg: 0,
    cranialCaudalDeg: -25,
    typicalAngles: 'AP 0° / CAUD 25°',
    bestVisualisedStructures: ['LMCA ostium & shaft', 'Distal LMCA bifurcation', 'Proximal LAD', 'Proximal LCx'],
    overlapAndForeshorteningNotes: 'Vertebral spine may superimpose; mid-to-distal LAD is foreshortened.',
    clinicalTip: 'Lower-dose alternative to Spider view for distal LMCA/proximal LCx assessment in large body habitus.',
  },
  {
    code: 'LAO_CRANIAL',
    name: 'LAO Cranial',
    shortName: 'LAO Cranial',
    targetTree: 'LCA',
    laoRaoDeg: 40,
    cranialCaudalDeg: 25,
    typicalAngles: 'LAO 40° / CRAN 25°',
    bestVisualisedStructures: ['Mid & distal LAD', 'Diagonal branch ostia (D1/D2)', 'Septal perforators', 'Collateral filling to RCA'],
    overlapAndForeshorteningNotes: 'Separates LAD from diagonals orthogonally, while proximal LAD and proximal LCx overlap near the carina.',
    clinicalTip: 'Ask the patient for a deep inspiration to drop the diaphragm out of the mid-LAD field.',
  },
  {
    code: 'RAO_CRANIAL',
    name: 'RAO Cranial',
    shortName: 'RAO Cranial',
    targetTree: 'LCA',
    laoRaoDeg: -20,
    cranialCaudalDeg: 35,
    typicalAngles: 'RAO 20° / CRAN 35°',
    bestVisualisedStructures: ['Full mid & distal LAD length', 'Septal perforators (inferior)', 'Diagonal branches (superior)', 'Wrap-around apex'],
    overlapAndForeshorteningNotes: 'Elongates mid/distal LAD without foreshortening; proximal LCx and distal LMCA are overlapped and foreshortened.',
    clinicalTip: 'Workhorse LAD stent positioning view — septals drop straight downward confirming true LAD identity.',
  },
  {
    code: 'AP_CRANIAL',
    name: 'AP Cranial',
    shortName: 'AP Cranial',
    targetTree: 'LCA',
    laoRaoDeg: 0,
    cranialCaudalDeg: 35,
    typicalAngles: 'AP 0° / CRAN 35°',
    bestVisualisedStructures: ['LMCA shaft', 'Proximal & mid LAD', 'Diagonal take-offs', 'Septal branches'],
    overlapAndForeshorteningNotes: 'Spine may overlie proximal segments; poor LCx visualisation.',
    clinicalTip: 'Balanced lower-radiation mid-LAD workhorse view.',
  },
  {
    code: 'LEFT_LATERAL',
    name: 'Left Lateral (90° LAO)',
    shortName: 'Left Lateral',
    targetTree: 'LCA',
    laoRaoDeg: 60,
    cranialCaudalDeg: 0,
    typicalAngles: 'LAO 90° / 0°',
    bestVisualisedStructures: ['Mid & distal LAD (anterior)', 'LIMA-to-LAD anastomosis', 'LCx (posterior)', 'Septal perforators'],
    overlapAndForeshorteningNotes: 'Completely separates anterior LAD from posterior LCx; foreshortens LMCA ostium.',
    clinicalTip: 'Gold-standard view for LIMA-to-LAD graft touchdown and eccentric anterior/posterior mid-LAD plaques.',
  },
  {
    code: 'RCA_LAO',
    name: 'RCA Straight LAO',
    shortName: 'RCA LAO',
    targetTree: 'RCA',
    laoRaoDeg: 35,
    cranialCaudalDeg: 0,
    typicalAngles: 'LAO 35° / 0°',
    bestVisualisedStructures: ['RCA ostium', 'Proximal RCA', 'Mid RCA "C-shape"', 'Conus & SA nodal branches'],
    overlapAndForeshorteningNotes: 'Foreshortens the distal RCA crux bifurcation, PDA, and PLB.',
    clinicalTip: 'Primary engagement projection for RCA ostium; watch aortic pressure waveform for damping/ventricularisation.',
  },
  {
    code: 'RCA_RAO',
    name: 'RCA Straight RAO',
    shortName: 'RCA RAO',
    targetTree: 'RCA',
    laoRaoDeg: -30,
    cranialCaudalDeg: 0,
    typicalAngles: 'RAO 30° / 0°',
    bestVisualisedStructures: ['Vertical mid-RCA', 'Acute marginal (RV) branches', 'Full PDA length', 'Septal collaterals to LAD'],
    overlapAndForeshorteningNotes: 'Orthogonal to LAO for mid-RCA; overlaps proximal and distal RCA curves.',
    clinicalTip: 'Essential orthogonal partner to RCA LAO to unmask eccentric mid-RCA stenosis and inspect full PDA run-off.',
  },
  {
    code: 'RCA_CRANIAL',
    name: 'RCA LAO Cranial',
    shortName: 'RCA Cranial',
    targetTree: 'RCA',
    laoRaoDeg: 20,
    cranialCaudalDeg: 25,
    typicalAngles: 'LAO 20° / CRAN 25°',
    bestVisualisedStructures: ['Distal RCA trunk', 'Crux bifurcation', 'PDA ostium', 'Posterolateral branches (PLB)'],
    overlapAndForeshorteningNotes: 'Unfolds the crux bifurcation cleanly while foreshortening the proximal RCA ostium.',
    clinicalTip: 'Mandatory view whenever assessing distal RCA/PDA/PLB bifurcation anatomy in right-dominant circulation.',
  },
];

export const ANGIO_LESION_MORPHOLOGY_MODULES = [
  {
    id: 'focal-vs-diffuse',
    title: 'Focal vs Diffuse Coronary Disease',
    classificationSystem: 'ACC/AHA Lesion Type A/B/C & Pullback Gradient',
    angiographicFeatures: [
      'Focal: discrete narrowing (<20 mm) with healthy adjacent reference segments',
      'Diffuse: long uniform luminal tapering concealing true vessel size',
    ],
    managementImpact: 'Physiological pullback (iFR/FFR) separates focal pressure steps (high PCI gain) from diffuse disease (poor PCI gain).',
  },
  {
    id: 'ostial',
    title: 'Ostial Lesions (Aorto-Ostial & Branch-Ostial)',
    classificationSystem: 'Location <=3 mm from Vessel Origin',
    angiographicFeatures: [
      'Aortic pressure damping or ventricularisation upon catheter engagement',
      'Dense fibrotic/calcific elastic recoil requiring precise ostial coverage',
    ],
    managementImpact: 'Use non-selective/coaxial alignment, avoid deep intubation, and confirm ostial landing with IVUS.',
  },
  {
    id: 'proximal',
    title: 'Proximal Epicardial Lesions',
    classificationSystem: 'Proximal LAD / LMCA Prognostic Territory',
    angiographicFeatures: [
      'Subtends large myocardial mass (anterior/septal or >70% LV for LMCA)',
      'Visual severity suffers high inter-observer variability on single views',
    ],
    managementImpact: 'Use physiology (FFR/iFR) for non-LM intermediate lesions and IVUS + Heart Team for LMCA.',
  },
  {
    id: 'bifurcation',
    title: 'Bifurcation Lesions',
    classificationSystem: 'Medina Classification [Prox MV, Dist MV, SB]',
    angiographicFeatures: [
      'Binary 1 (>=50% stenosis) vs 0 (<50%) across proximal main, distal main, and side branch',
      'True bifurcation = Medina 1,1,1 / 1,0,1 / 0,1,1',
    ],
    managementImpact: 'Provisional single-stent + POT is default (EBC 18th); upfront two-stent (e.g. DK-Crush) reserved for complex large-SB true bifurcations.',
  },
  {
    id: 'calcified',
    title: 'Calcified Lesions',
    classificationSystem: 'Fluoroscopic Tram-Track & OCT Rule of 5s',
    angiographicFeatures: [
      'Radiopaque vessel-wall densities visible prior to contrast injection',
      'OCT Rule of 5s: >0.5 mm thickness, >5 mm length, >180° arc predicts underexpansion',
    ],
    managementImpact: 'Dedicated plaque modification (NC/cutting/scoring balloon, IVL, rotational or orbital atherectomy) prior to DES.',
  },
  {
    id: 'tortuous',
    title: 'Tortuous Vessels & Pseudostenosis',
    classificationSystem: 'Vessel Angulation >45–90°',
    angiographicFeatures: [
      'Severe shepherd-crook or corkscrew bends causing wire bias',
      'Accordion / concertina pseudostenosis appears only when straightened by stiff guidewire',
    ],
    managementImpact: 'Never stent guidewire-induced pseudostenosis — confirm resolution after withdrawing stiff wire into microcatheter.',
  },
  {
    id: 'thrombus',
    title: 'Thrombus-Related Lesions',
    classificationSystem: 'TIMI Thrombus Grade 0–5',
    angiographicFeatures: [
      'Intraluminal filling defects, hazy borders, contrast staining, or abrupt ACS cut-off',
      'Grade 5 = complete thrombotic occlusion requiring wire passage to re-grade',
    ],
    managementImpact: 'High distal embolisation / no-reflow risk; avoid routine manual thrombus aspiration (TOTAL/TASTE), reserve bailout.',
  },
  {
    id: 'cto',
    title: 'Chronic Total Occlusions (CTO)',
    classificationSystem: 'J-CTO Score & Rentrop Collaterals (0–3)',
    angiographicFeatures: [
      'TIMI 0 flow >=3 months duration (cannot infer chronicity from film alone without clinical history)',
      'Blunt vs tapered stump, bridging/septal/epicardial collaterals',
    ],
    managementImpact: 'CTO PCI primarily targets refractory angina despite OMT in viable territory; requires dual injection planning.',
  },
  {
    id: 'isr',
    title: 'In-Stent Restenosis (ISR)',
    classificationSystem: 'Mehran Pattern (Focal / Diffuse / Proliferative / Occlusive)',
    angiographicFeatures: [
      'Luminal narrowing within or <=5 mm of previously deployed stent struts',
      'Angiography alone cannot distinguish mechanical underexpansion from neoatherosclerosis',
    ],
    managementImpact: 'IVUS/OCT is mandatory to identify mechanism before selecting DES vs DCB vs calcium/underexpansion modification.',
  },
  {
    id: 'stent-thrombosis',
    title: 'Stent Thrombosis',
    classificationSystem: 'ARC Timing (Acute <24h, Subacute 1–30d, Late, Very Late)',
    angiographicFeatures: [
      'Abrupt thrombotic occlusion inside stented segment presenting typically as STEMI',
      'Often linked to DAPT interruption, severe underexpansion, malapposition, or edge dissection',
    ],
    managementImpact: 'Emergent PCI + mandatory IVUS/OCT to correct underlying mechanical failure and optimise potent P2Y12 therapy.',
  },
  {
    id: 'scad',
    title: 'Spontaneous Coronary Artery Dissection (SCAD)',
    classificationSystem: 'Yip-Saw Types 1, 2 (2A/2B) & 3',
    angiographicFeatures: [
      'Type 1: multiple radiolucent lumens / contrast wall staining',
      'Type 2: long diffuse smooth narrowing (>20 mm) in non-atherosclerotic arteries (commonest)',
    ],
    managementImpact: 'Conservative medical therapy is first-line in stable patients with preserved flow; PCI carries high haematoma propagation risk.',
  },
  {
    id: 'embolism',
    title: 'Coronary Embolism',
    classificationSystem: 'Shibata Criteria (AF / Endocarditis / Prosthetic Valve)',
    angiographicFeatures: [
      'Abrupt distal branch cut-off or multivessel filling defects in otherwise smooth vessels',
      'Absence of background diffuse atherosclerosis',
    ],
    managementImpact: 'Investigate cardioembolic source; favour medical anticoagulation or bailout aspiration over routine stenting when appropriate.',
  },
  {
    id: 'ectasia',
    title: 'Coronary Ectasia & Aneurysms',
    classificationSystem: 'Markis Classification (>=1.5× Reference Segment)',
    angiographicFeatures: [
      'Diffuse dilatation (ectasia) or focal saccular/fusiform aneurysm with sluggish turbulent washout',
      'High risk of mural thrombus and distal embolisation',
    ],
    managementImpact: 'Avoid oversized/malapposed stents; use IVUS sizing and consider anticoagulation/antiplatelet balance.',
  },
] as const;

export const STRUCTURED_ANGIO_FIELD_DEFINITIONS: {
  key: StructuredAngioFieldKey;
  number: number;
  label: string;
  group:
    | 'Technical & Anatomy'
    | 'Epicardial Vessels'
    | 'Lesion Morphology & Flow'
    | 'Synthesis & Strategy';
  placeholder: string;
}[] = [
  { key: 'imageQuality', number: 1, label: '1. Image quality', group: 'Technical & Anatomy', placeholder: 'Opacification, motion, inspiration, diagnostic adequacy' },
  { key: 'angiographicProjection', number: 2, label: '2. Angiographic projection', group: 'Technical & Anatomy', placeholder: 'e.g. LAO cranial, RAO caudal, RCA LAO, or unspecified single view' },
  { key: 'coronaryDominance', number: 3, label: '3. Coronary dominance', group: 'Technical & Anatomy', placeholder: 'Right, left, codominant, or not assessable from single-tree view' },
  { key: 'leftMainAssessment', number: 4, label: '4. Left main assessment', group: 'Epicardial Vessels', placeholder: 'Ostium, shaft, distal bifurcation/trifurcation' },
  { key: 'ladAssessment', number: 5, label: '5. LAD assessment', group: 'Epicardial Vessels', placeholder: 'Proximal, mid, and distal LAD segments' },
  { key: 'diagonalBranchAssessment', number: 6, label: '6. Diagonal branch assessment', group: 'Epicardial Vessels', placeholder: 'D1/D2 calibre, ostia, and course' },
  { key: 'lcxAssessment', number: 7, label: '7. LCx assessment', group: 'Epicardial Vessels', placeholder: 'Proximal, mid, and distal LCx in AV groove' },
  { key: 'obtuseMarginalAssessment', number: 8, label: '8. Obtuse marginal assessment', group: 'Epicardial Vessels', placeholder: 'OM1/OM2 ostia and distribution' },
  { key: 'rcaAssessment', number: 9, label: '9. RCA assessment', group: 'Epicardial Vessels', placeholder: 'Ostium, proximal, mid, distal RCA, acute marginals' },
  { key: 'pdaPosterolateralAssessment', number: 10, label: '10. PDA & posterolateral assessment', group: 'Epicardial Vessels', placeholder: 'Crux bifurcation, PDA, and PLB' },
  { key: 'lesionLocation', number: 11, label: '11. Lesion location', group: 'Lesion Morphology & Flow', placeholder: 'Vessel, segment (prox/mid/dist), ostial/bifurcation' },
  { key: 'lesionSeverity', number: 12, label: '12. Lesion severity (qualitative / verified QCA)', group: 'Lesion Morphology & Flow', placeholder: 'Qualitative grade only unless calibrated QCA verified' },
  { key: 'lesionLength', number: 13, label: '13. Lesion length', group: 'Lesion Morphology & Flow', placeholder: 'Focal, tubular, or diffuse (qualitative unless calibrated)' },
  { key: 'calcification', number: 14, label: '14. Calcification', group: 'Lesion Morphology & Flow', placeholder: 'None visible, moderate, severe radiopaque tram-track' },
  { key: 'tortuosity', number: 15, label: '15. Tortuosity', group: 'Lesion Morphology & Flow', placeholder: 'Mild, moderate, severe bends / pseudostenosis risk' },
  { key: 'bifurcationInvolvement', number: 16, label: '16. Bifurcation involvement', group: 'Lesion Morphology & Flow', placeholder: 'Medina class if visualised, side-branch calibre' },
  { key: 'thrombusFindings', number: 17, label: '17. Thrombus-related findings', group: 'Lesion Morphology & Flow', placeholder: 'Filling defect, haziness, TIMI thrombus grade if present' },
  { key: 'totalOcclusion', number: 18, label: '18. Total occlusion', group: 'Lesion Morphology & Flow', placeholder: 'Absent, subtotal, or complete occlusion (do not infer chronicity from film alone)' },
  { key: 'collateralCirculation', number: 19, label: '19. Collateral circulation', group: 'Lesion Morphology & Flow', placeholder: 'Ipsilateral/contralateral collaterals, Rentrop grade if visualised' },
  { key: 'distalFlow', number: 20, label: '20. Distal flow (TIMI)', group: 'Lesion Morphology & Flow', placeholder: 'TIMI 0, 1, 2, or 3 distal epicardial flow' },
  { key: 'previousStentsOrGrafts', number: 21, label: '21. Previous stents or grafts', group: 'Synthesis & Strategy', placeholder: 'Patent stents, ISR, LIMA/SVG grafts if visible' },
  { key: 'proceduralComplications', number: 22, label: '22. Procedural complications', group: 'Synthesis & Strategy', placeholder: 'Dissection, perforation, no-reflow, distal embolisation, side-branch loss' },
  { key: 'overallConclusion', number: 23, label: '23. Overall angiographic conclusion', group: 'Synthesis & Strategy', placeholder: 'Concise synthesis strictly supported by visualised views' },
  { key: 'furtherPhysiologyOrImaging', number: 24, label: '24. Further physiology or imaging', group: 'Synthesis & Strategy', placeholder: 'FFR/iFR, CFR/IMR, IVUS/OCT, additional projections' },
  { key: 'clinicalManagementConsiderations', number: 25, label: '25. Clinical management considerations', group: 'Synthesis & Strategy', placeholder: 'OMT, PCI vs CABG Heart Team, antithrombotic considerations' },
];

export function createEmptyStructuredAngioInterpretation(): StructuredAngioInterpretation {
  const out = {} as StructuredAngioInterpretation;
  for (const field of STRUCTURED_ANGIO_FIELD_DEFINITIONS) {
    out[field.key] = { status: 'Not assessable', notes: '' };
  }
  return out;
}

export const CORONARY_PHYSIOLOGY_PATHWAYS = [
  {
    id: 'intermediate-stenosis',
    title: 'Intermediate Coronary Stenosis (40–90% Visual)',
    threshold: 'FFR <= 0.80 · iFR <= 0.89',
    mechanism: 'Maximal hyperaemic Pd/Pa (FFR) or diastolic wave-free resting Pd/Pa (iFR) quantifies true functional epicardial flow limitation.',
    clinicalApplication: '2024 ESC CCS & 2021 ACC/AHA/SCAI Class I recommendation before PCI in intermediate stenoses without documented ischaemia (FAME / FAME 2).',
    pitfall: 'Never treat one physiological value as an automatic PCI mandate — integrate symptoms, territory, pullback pattern, and medical therapy.',
  },
  {
    id: 'discordant-ffr-ifr',
    title: 'Discordant FFR and iFR (~15–20%)',
    threshold: 'FFR+/iFR- vs FFR-/iFR+',
    mechanism: 'FFR+/iFR- typically reflects high CFR with intact microcirculation; FFR-/iFR+ often reflects low CFR or microvascular dysfunction.',
    clinicalApplication: 'Verify absence of drift or inadequate hyperaemia; incorporate CFR/IMR, pullback step-up pattern, and refractory angina burden.',
    pitfall: 'Ignoring pressure-wire drift (>0.02–0.03) or submaximal hyperaemia when borderline values disagree.',
  },
  {
    id: 'serial-diffuse',
    title: 'Serial Lesions & Diffuse Disease Pullback',
    threshold: 'Focal Step vs Gradual Slope',
    mechanism: 'Hyperaemic FFR shows flow cross-talk across tandem lesions; resting iFR/NHPR pullback has minimal cross-talk.',
    clinicalApplication: 'Use motorised or manual pullback to confirm a focal pressure step amenable to stenting rather than diffuse atherosclerosis with poor post-PCI gain.',
    pitfall: 'Stenting a diffuse pressure gradient rarely restores normal physiology and increases long-segment stent failure.',
  },
  {
    id: 'left-main-physiology',
    title: 'Left Main Physiological Assessment',
    threshold: 'IV Adenosine + Guide Disengaged',
    mechanism: 'Severe downstream LAD/LCx disease attenuates hyperaemic flow across the LMCA when measuring in the unobstructed daughter branch.',
    clinicalApplication: 'Disengage guide from LMCA ostium before equalisation, use IV adenosine, and combine physiology with IVUS MLA and Heart Team review.',
    pitfall: 'Leaving the guiding catheter engaged in an ostial LMCA causes ventricularisation and falsely lowers Pa.',
  },
  {
    id: 'acs-limitations',
    title: 'Acute Coronary Syndrome Limitations',
    threshold: 'Do NOT Defer STEMI Culprit',
    mechanism: 'Acute myocardial stunning and microvascular obstruction blunt hyperaemia in the infarct territory, artificially elevating FFR.',
    clinicalApplication: 'Never use FFR/iFR to defer an acute STEMI culprit lesion; non-culprit multivessel disease in stable STEMI can be guided by angiography or physiology.',
    pitfall: 'Relying on a falsely reassuring acute culprit FFR >0.80 in STEMI.',
  },
  {
    id: 'anoca-inoca-cmd',
    title: 'ANOCA / INOCA, CMD & Vasospasm',
    threshold: 'CFR < 2.0 · IMR >= 25 U',
    mechanism: 'Invasive coronary function testing differentiates structural CMD (CFR <2.0, IMR >=25), functional CMD (CFR <2.0, IMR <25), and acetylcholine-provoked vasospasm.',
    clinicalApplication: '2020 EAPCI INOCA Consensus & 2024 ESC CCS recommend endotype-guided medical therapy (beta-blockers/ACEi/statins for CMD vs CCBs/nitrates for vasospasm).',
    pitfall: 'Beta-blockers can worsen epicardial vasospasm if endotype testing is omitted.',
  },
] as const;

export const IVUS_CURRICULUM_MODULES = [
  {
    id: 'ivus-orientation',
    title: 'IVUS Physics, Orientation & EEM Visualisation',
    summary: '20–60 MHz ultrasound penetrates 4–8 mm into the vessel wall, capturing the full external elastic membrane (EEM) without contrast flush.',
    keyCriteria: [
      'Axial resolution ~100–150 µm; ideal for large vessels (LMCA) and advanced CKD (zero contrast)',
      'Trilaminar appearance: intima, sonolucent media, bright adventitia',
    ],
    clinicalAction: 'Preferred intracoronary imaging modality for aorto-ostial LMCA and eGFR <30 mL/min.',
  },
  {
    id: 'ivus-plaque',
    title: 'Plaque Area, Plaque Burden & Vessel-Specific MLA',
    summary: 'Plaque + Media Area = EEM − Lumen; Plaque Burden (%) = (Plaque Area / EEM) × 100.',
    keyCriteria: [
      'Target stent landing zones with plaque burden <50% to minimise geographic miss',
      'Do NOT apply a single universal MLA cut-off across all vessels (LMCA differs from mid-LAD/LCx)',
    ],
    clinicalAction: 'Extend stent to healthy (<50% plaque burden) proximal and distal reference segments.',
  },
  {
    id: 'ivus-calcium',
    title: 'Calcium Arc & Acoustic Shadowing on IVUS',
    summary: 'Calcium appears intensely hyperechoic with complete posterior acoustic shadowing (thickness cannot be measured directly).',
    keyCriteria: [
      'Quantify circumferential arc (>180°–270°), longitudinal length, and calcified nodules',
      'Reverberation artifacts may occur behind thin smooth calcium',
    ],
    clinicalAction: 'Circumferential calcium >270° mandates calcium modification (IVL, cutting/scoring, atherectomy) before DES.',
  },
  {
    id: 'ivus-optimisation',
    title: 'Post-PCI Stent Expansion, Apposition & Dissection',
    summary: 'Underexpansion is the strongest independent predictor of stent thrombosis and in-stent restenosis (ULTIMATE, IVUS-XPL, RENOVATE-COMPLEX-PCI).',
    keyCriteria: [
      'Relative expansion >80% of mean reference lumen area (or >90% distal reference)',
      'Exclude major malapposition (>0.4 mm distance over >1 mm) and deep medial edge dissection',
    ],
    clinicalAction: 'Perform high-pressure non-compliant post-dilatation if relative expansion <80% or MSA suboptimal.',
  },
] as const;

export const OCT_CURRICULUM_MODULES = [
  {
    id: 'oct-orientation',
    title: 'OCT Near-Infrared Physics & Blood Clearance',
    summary: 'Near-infrared light (~1300 nm) achieves 10–20 µm axial resolution (~10× sharper than IVUS) but requires brief contrast flush and penetrates only 1–2 mm.',
    keyCriteria: [
      'Limited penetration behind thick lipid-rich plaque or in large ostial left main',
      'Requires contrast or dextran clearance (consider total contrast volume in CKD)',
    ],
    clinicalAction: 'Ideal for high-resolution lumen, stent strut, thrombus, and calcified lesion detail.',
  },
  {
    id: 'oct-plaque',
    title: 'Plaque Tissue Characterisation & Rule of 5s',
    summary: 'Distinct optical attenuation signatures separate fibrous, lipid-rich (TCFA), and calcific plaques.',
    keyCriteria: [
      'Fibrous: bright homogeneous low attenuation; Lipid: signal-poor diffuse borders with high attenuation',
      'Calcium: signal-poor with sharp borders allowing exact thickness measurement (Rule of 5s: >0.5 mm thick, >5 mm long, >180° arc)',
    ],
    clinicalAction: 'OCT calcium score >=4 (Rule of 5s) identifies lesions needing IVL or atherectomy to achieve calcium fracture.',
  },
  {
    id: 'oct-acs',
    title: 'ACS Culprit Mechanisms (Rupture, Erosion, Nodule)',
    summary: 'OCT uniquely differentiates fibrous cap disruption (plaque rupture), intact fibrous cap (erosion), and protruding calcified nodules.',
    keyCriteria: [
      'White (platelet-rich) thrombus: homogeneous low backscattering; Red (RBC-rich) thrombus: high backscattering with dense shadowing',
      'Thin-cap fibroatheroma (TCFA): fibrous cap <65 µm overlying large lipid arc',
    ],
    clinicalAction: 'Clarifies ambiguous ACS culprits and MINOCA mechanisms.',
  },
  {
    id: 'oct-stent',
    title: 'Post-PCI Optimisation & Stent Failure Mechanisms',
    summary: 'Pinpoints acute malapposition, tissue prolapse, intimal vs medial edge dissections, and late neoatherosclerosis (OCTOBER, ILUMIEN IV).',
    keyCriteria: [
      'Homogeneous bright neointimal hyperplasia vs signal-poor lipidic neoatherosclerosis',
      'Detects uncovered struts and micro-malapposition driving late/very late stent thrombosis',
    ],
    clinicalAction: 'Guides targeted treatment of ISR/stent thrombosis (NC balloon, IVL, DES vs DCB).',
  },
] as const;

export const PCI_REVASCULARISATION_MODULES = [
  {
    id: 'ccs-omt-vs-pci',
    title: 'Medical Therapy vs Revascularisation in CCS',
    evidenceAnchor: 'COURAGE · ISCHEMIA · ORBITA-2 · 2024 ESC CCS',
    summary:
      'In stable chronic coronary syndromes without left main >=50%, severe ischaemic HFrEF, or refractory angina, initial invasive management does not reduce mortality or MI compared with optimal medical therapy.',
    keyPrinciples: [
      'ISCHEMIA & COURAGE confirmed OMT is foundational first-line therapy in stable CCS',
      'ORBITA-2 proved placebo-controlled angina symptom relief with PCI in single/multivessel stable CAD',
      'ISCHEMIA-CKD showed no routine invasive benefit and higher stroke/dialysis hazard in advanced CKD (eGFR <30)',
    ],
  },
  {
    id: 'heart-team-pci-cabg',
    title: 'Heart Team: PCI vs CABG (LMCA, Multivessel, Diabetes, HFrEF)',
    evidenceAnchor: 'SYNTAX · FREEDOM · EXCEL · NOBLE · REVIVED-BCIS2',
    summary:
      'Multidisciplinary Heart Team evaluation integrates anatomical complexity (SYNTAX score), diabetes, LVEF, surgical risk, and completeness of revascularisation.',
    keyPrinciples: [
      'CABG preferred over PCI in multivessel CAD with diabetes (FREEDOM) and high SYNTAX complexity (SYNTAX)',
      'Low-to-intermediate complexity LMCA allows Heart Team choice of PCI or CABG (EXCEL, NOBLE)',
      'REVIVED-BCIS2 showed routine PCI did not reduce death/HF hospitalisation vs OMT in stable ischaemic HFrEF (LVEF <=35%)',
    ],
  },
  {
    id: 'acs-complete-vs-culprit',
    title: 'ACS: Complete vs Culprit-Only Revascularisation',
    evidenceAnchor: 'COMPLETE · CULPRIT-SHOCK · 2023 ESC ACS',
    summary:
      'Haemodynamic stability dictates multivessel revascularisation strategy in acute coronary syndromes.',
    keyPrinciples: [
      'Haemodynamically stable STEMI + multivessel CAD: complete revascularisation reduces CV death/MI (COMPLETE, Class I)',
      'ACS complicated by cardiogenic shock: culprit-only index PCI reduces 30-day death/RRT (CULPRIT-SHOCK; immediate multivessel PCI is Class III harm)',
      'Radial access is Class I default in ACS to reduce major bleeding and mortality',
    ],
  },
  {
    id: 'complex-pci-imaging',
    title: 'Complex PCI, Bifurcations, Calcium & Imaging Guidance',
    evidenceAnchor: 'EBC 2024 · RENOVATE-COMPLEX-PCI · OCTOBER · ULTIMATE',
    summary:
      'Intravascular imaging (IVUS/OCT) and disciplined lesion preparation dramatically reduce target-vessel failure in complex coronary interventions.',
    keyPrinciples: [
      'Provisional single-stent + Proximal Optimisation Technique (POT) is default for most bifurcations (EBC 18th)',
      '2024 ESC CCS elevated IVUS/OCT guidance to Class I for complex lesions (LMCA, true bifurcations, long lesions)',
      'Modify severe calcium (IVL, cutting/scoring, rotational/orbital atherectomy) BEFORE deploying DES',
    ],
  },
  {
    id: 'procedural-complications',
    title: 'Procedural Complications & Cath-Lab Safety',
    evidenceAnchor: '2023 ESC ACS · 2025 ACC/AHA ACS · Educational Only',
    summary:
      'Rapid recognition and structured bailout algorithms are essential for life-threatening cath-lab emergencies (not a substitute for supervised procedural training).',
    keyPrinciples: [
      'Ellis Type III coronary perforation: immediate prolonged balloon tamponade, covered stent, pericardiocentesis for tamponade, cautious reversal only after wire/device security',
      'No-reflow: exclude dissection/thrombus, deliver intracoronary vasodilators (adenosine, nitroprusside, nicardipine/verapamil) distally via microcatheter',
      'Prevent contrast-associated AKI (ultra-low-contrast protocols in CKD) and follow ALARA radiation safety',
    ],
  },
] as const;

export const ANTITHROMBOTIC_PATHWAYS = [
  {
    id: 'acs-default-dapt',
    scenario: 'ACS Post-PCI (Non-HBR, No OAC)',
    defaultRegimen: 'Aspirin + potent P2Y12 inhibitor (prasugrel or ticagrelor preferred over clopidogrel) for 12 months.',
    deEscalationOption: 'P2Y12 monotherapy after 3–6 months (TWILIGHT) or guided/unguided de-escalation in selected patients.',
    contraindicationsAndPitfalls:
      'Prasugrel is CONTRAINDICATED in prior stroke/TIA and dose-adjusted/avoided in age >=75 y or weight <60 kg. Avoid routine potent P2Y12 pretreatment in NSTE-ACS with planned early angiography (<24 h, 2023 ESC ACS Class III).',
  },
  {
    id: 'ccs-default-dapt',
    scenario: 'Chronic Coronary Syndrome Post-PCI (Non-HBR, No OAC)',
    defaultRegimen: 'Aspirin + clopidogrel for 6 months default, followed by lifelong single antiplatelet therapy.',
    deEscalationOption: 'Shorten to 1–3 months in ARC-HBR; extend dual antithrombotic only if high ischaemic and low bleeding risk.',
    contraindicationsAndPitfalls:
      'Add PPI gastroprotection during DAPT; distinguish ischaemic risk from ARC-HBR bleeding risk.',
  },
  {
    id: 'hbr-short-dapt',
    scenario: 'High Bleeding Risk (ARC-HBR >=1 Major or >=2 Minor Criteria)',
    defaultRegimen: 'Abbreviated DAPT for 1–3 months, then single antiplatelet therapy (P2Y12 inhibitor or aspirin monotherapy).',
    deEscalationOption: 'MASTER DAPT (1-month DAPT) and TWILIGHT (3-month DAPT -> ticagrelor monotherapy) reduced bleeding without increasing MACE.',
    contraindicationsAndPitfalls:
      'Requires event-free initial period; do NOT abbreviate DAPT prematurely following acute stent thrombosis or unresolved high thrombotic risk.',
  },
  {
    id: 'af-oac-pci',
    scenario: 'Atrial Fibrillation / Oral Anticoagulation Undergoing PCI',
    defaultRegimen: 'Brief triple therapy (DOAC + aspirin + clopidogrel) up to 1 week (up to 1 month if very high thrombotic risk), then DOAC + clopidogrel up to 6–12 months, then DOAC monotherapy.',
    deEscalationOption: 'Drop aspirin early (hospital discharge / 1 week) as default in most AF-PCI patients per 2023 ESC ACS & 2024 ESC AF.',
    contraindicationsAndPitfalls:
      'Avoid prasugrel or ticagrelor in triple therapy (prohibitive bleeding). DOACs are CONTRAINDICATED in mechanical heart valves and moderate-to-severe rheumatic mitral stenosis.',
  },
] as const;

export interface AngioCurriculumBlueprintItem {
  category: string;
  targetCount: number;
  pilotAuthoredCount: number;
  description: string;
}

/** Section 24: Exact 100-question tracking blueprint (target sum = 100, Phase 5A pilot sum = 30) */
export const ANGIO_100_QUESTION_BLUEPRINT: readonly AngioCurriculumBlueprintItem[] = [
  {
    category: 'Coronary anatomy and angiographic views',
    targetCount: 15,
    pilotAuthoredCount: 5,
    description: 'Left/right coronary trees, dominance, anatomical variants, C-arm projections, overlap and foreshortening.',
  },
  {
    category: 'Coronary lesion interpretation',
    targetCount: 15,
    pilotAuthoredCount: 5,
    description: 'Focal/diffuse disease, ostial/bifurcation/calcified/thrombotic lesions, SCAD, CTO, ISR, and visual QCA pitfalls.',
  },
  {
    category: 'Acute coronary syndromes',
    targetCount: 15,
    pilotAuthoredCount: 2,
    description: 'Primary PCI, NSTE-ACS invasive timing, complete vs culprit-only revascularisation, and cardiogenic shock.',
  },
  {
    category: 'PCI techniques and stent selection',
    targetCount: 15,
    pilotAuthoredCount: 2,
    description: 'DES/DCB selection, lesion preparation, calcium modification, bifurcation POT/two-stent strategy, and post-PCI optimisation.',
  },
  {
    category: 'FFR, iFR and coronary physiology',
    targetCount: 10,
    pilotAuthoredCount: 8,
    description: 'Hyperaemic FFR, validated iFR/NHPRs, CFR, IMR, pullback patterns, ANOCA/INOCA, and discordant indices.',
  },
  {
    category: 'IVUS and OCT',
    targetCount: 10,
    pilotAuthoredCount: 2,
    description: 'Plaque burden, calcium scoring, ACS plaque mechanisms, stent expansion, malapposition, and edge dissection.',
  },
  {
    category: 'Complex PCI and revascularisation',
    targetCount: 10,
    pilotAuthoredCount: 3,
    description: 'Heart Team PCI vs CABG, left main, multivessel diabetes, ischaemic HFrEF, and SYNTAX complexity.',
  },
  {
    category: 'Complications and antithrombotic therapy',
    targetCount: 10,
    pilotAuthoredCount: 3,
    description: 'Perforation, no-reflow, dissection, radial access, ARC-HBR, DAPT de-escalation, and OAC + PCI.',
  },
];

export const PHASE_5A_ADDED_GUIDELINE_IDS = [
  'esc-eacts-2018-myocardial-revasc',
  'eapci-2018-intracoronary-imaging-p1',
  'eapci-2019-intracoronary-imaging-p2',
  'arc-hbr-2019-consensus',
  'eapci-2020-inoca-consensus',
  'ebc-2024-bifurcation-18th',
] as const;

export const PHASE_5A_ADDED_TRIAL_IDS = [
  'trial-courage',
  'trial-ischemia-ckd',
  'trial-fame',
  'trial-fame-2',
  'trial-define-flair',
  'trial-ifr-swedeheart',
  'trial-syntax',
  'trial-freedom',
  'trial-excel',
  'trial-noble',
  'trial-culprit-shock',
  'trial-revived-bcis2',
  'trial-orbita',
  'trial-orbita-2',
  'trial-ivus-xpl',
  'trial-ultimate',
  'trial-ilumien-iv',
  'trial-october',
  'trial-renovate-complex-pci',
  'trial-master-dapt',
  'trial-twilight',
] as const;
