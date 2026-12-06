import { useId } from 'react';
import { ClinicalLoopGif, clinicalLoopGifSource } from './ClinicalLoopGif';
import echopediaLoops from './echopediaLoops.json';
import echoSupplementLoops from './echoSupplementLoops.json';
import echoPocusLoops from './echoPocusLoops.json';
import angioSupplementLoops from './angioSupplementLoops.json';
import angioPmcLoops from './angioPmcLoops.json';

type ClinicalMedia = {
  title: string;
  observation: string;
  src: string;
  source: string;
  sourceLabel: string;
  kind: 'video' | 'image';
  licenseVersion?: '2.0' | '3.0' | '4.0';
  licenseStatement?: string;
  shareAlike?: boolean;
  section?: 'normal' | 'pathological' | 'other';
};

export function ClinicalMediaLicense({ media }: { media: ClinicalMedia }) {
  const family = media.shareAlike ? 'by-sa' : 'by';
  const version = media.licenseVersion ?? '2.0';
  const label = `CC BY${media.shareAlike ? '-SA' : ''}${media.licenseStatement ? '' : ` ${version}`}`;
  return (
    <a href={media.licenseStatement ?? `https://creativecommons.org/licenses/${family}/${version}/`} target="_blank" rel="noopener noreferrer" className="underline">
      {label}
    </a>
  );
}

function clinicalClip(
  id: string,
  title: string,
  observation: string,
  doi: string,
  sourceLabel: string,
  licenseVersion: NonNullable<ClinicalMedia['licenseVersion']> = '2.0',
  section: ClinicalMedia['section'] = 'pathological'
): ClinicalMedia {
  return {
    title, observation, sourceLabel, licenseVersion, section, kind: 'video',
    src: `/clinical-examples/${id}.mp4`,
    source: `https://doi.org/${doi}`,
  };
}

const ECHO_SOURCE = 'https://link.springer.com/article/10.1186/1476-7120-5-50';
const ANGIO_SOURCE = 'https://link.springer.com/article/10.1186/1749-8090-5-78';
const NORMAL_CORONARY_VIEWS = [
  { artery: 'Right coronary artery (RCA)', recording: 'normal-right-coronary', anatomy: 'Follow contrast from the RCA ostium around the bend and into the distal branches. In a right-dominant heart, trace the posterior descending branch.' },
  { artery: 'Left main coronary artery (LM)', recording: 'normal-left-coronary', anatomy: 'Start at the catheter tip and follow the short left main trunk to the LAD–circumflex bifurcation.' },
  { artery: 'Left anterior descending artery (LAD)', recording: 'normal-left-coronary', anatomy: 'Follow the branch that descends toward the apex. Look for diagonal branches heading laterally and septal branches heading toward the septum.' },
  { artery: 'Left circumflex artery (LCx)', recording: 'normal-left-coronary', anatomy: 'Follow the branch that turns into the left atrioventricular groove. Identify the obtuse marginal branches heading down the lateral wall.' },
];
const ECHO_CASE_LINKS: Record<string, { id: string; title: string }> = {
  '/clinical-examples/echo-05.mp4': { id: 'echo-heart-failure', title: 'Heart failure' },
  '/clinical-examples/echo-lv-thrombus.mp4': { id: 'echo-lv-thrombus', title: 'LV thrombus' },
  '/clinical-examples/echo-16.mp4': { id: 'echo-endocarditis', title: 'Infective endocarditis' },
};
export const CLINICAL_MEDIA_GROUPS: { title: string; examples: ClinicalMedia[] }[] = [
  {
    title: 'Echo loops',
    examples: [
      {
        title: 'Short-axis echo at rest',
        section: 'other',
        observation: 'Compare the ventricular size and septal contour here with the peak-exercise loop from the same patient.',
        src: '/clinical-examples/echo-01.mp4',
        source: ECHO_SOURCE,
        sourceLabel: 'Cotrim et al. · Additional file 1',
        kind: 'video',
      },
      {
        title: 'Short-axis echo at peak exercise',
        observation: 'At peak exercise the right ventricle dilates markedly and the left ventricle loses its usual round short-axis contour. Compare with the resting cine from the same patient.',
        src: '/clinical-examples/echo-17.mp4',
        source: ECHO_SOURCE,
        sourceLabel: 'Cotrim et al. · Additional file 2',
        kind: 'video',
      },
      {
        title: 'Left ventricular systolic dysfunction in accidental hypothermia',
        observation: 'The left ventricle shows reduced systolic contraction during severe hypothermia. Watch how little the cavity shrinks in systole. The case report measured an ejection fraction of 25% at presentation.',
        src: '/clinical-examples/echo-05.mp4',
        source: 'https://doi.org/10.1186/1752-1947-6-429',
        sourceLabel: 'Mine et al. · Additional file 1',
        kind: 'video',
      },
      {
        title: 'Severe tricuspid regurgitation in carcinoid heart disease',
        observation: 'The apical four-chamber colour Doppler loop shows a regurgitant jet from the right ventricle into the right atrium. In the published case, thickened and retracted leaflets failed to meet in systole.',
        src: '/clinical-examples/echo-13.mp4',
        source: 'https://link.springer.com/article/10.1186/1476-7120-8-37',
        sourceLabel: 'Aggeli et al. · Additional file 4',
        kind: 'video',
      },
      clinicalClip('echo-02', 'Apical four-chamber view in a stress echo study', 'Identify both ventricles, both atria and the atrioventricular valves.', '10.1186/1476-7120-8-10', 'Pratali et al. · Additional file 1', '2.0', 'other'),
      clinicalClip('echo-03', 'Tissue Doppler acquisition in an apical four-chamber view', 'Locate the basal interventricular septum and the septal mitral annulus. The recording demonstrates acquisition of a tissue Doppler image.', '10.1186/1476-7120-6-45', 'Knebel et al. · Additional file 1', '2.0', 'other'),
      clinicalClip('echo-04', 'Right ventricular free-wall strain · control recording', 'Follow the basal, mid and apical free-wall segments as they shorten in systole. Compare with the systemic sclerosis example.', '10.1186/1476-7120-8-3', 'Schattke et al. · Additional file 1', '2.0', 'normal'),
      clinicalClip('echo-18', 'Right ventricular free-wall strain in systemic sclerosis', 'Compare longitudinal shortening along the right ventricular free wall with the control recording. The study found reduced right ventricular systolic deformation in systemic sclerosis, assessed with segmental strain.', '10.1186/1476-7120-8-3', 'Schattke et al. · Additional file 2'),
      clinicalClip('echo-08', 'Hypertrophic cardiomyopathy with apical aneurysm', 'Look for mid-ventricular cavity narrowing and the aneurysmal outpouching beyond it at the left ventricular apex.', '10.1186/1476-7120-7-26', 'Efthimiadis et al. · Additional file 1'),
      clinicalClip('echo-10', 'Apical five-chamber view in an exercise echo study', 'Follow the left ventricular outflow tract. Consult the article for the measured exercise gradients.', '10.1186/1476-7120-6-3', 'Cotrim et al. · Additional file 1', '2.0', 'other'),
      clinicalClip('echo-11', 'Distal septal and apical akinesia after myocardial infarction', 'In this follow-up apical four-chamber view the distal septum and apex are thinned and show little or no inward systolic motion. Compare them with the more basal segments.', '10.1186/1476-7120-8-2', 'Rosendahl et al. · Additional file 1'),
      clinicalClip('echo-14', 'Normally functioning surgical aortic bioprosthesis', 'Locate the prosthesis and observe leaflet opening in systole. The source identifies this valve as normally functioning and provides the Doppler data.', '10.1186/1476-7120-9-37', 'Minardi et al. · Additional file 1', '2.0', 'other'),
      clinicalClip('echo-15', 'Accessory mitral valve tissue', 'In this long-axis view, elongated mitral chordae form a mesh that projects from the valve apparatus into the left ventricular cavity.', '10.1186/1752-1947-6-292', 'Nikolic et al. · Additional file 1'),
      clinicalClip('echo-16', 'Tricuspid vegetation in infective endocarditis', 'In the apical four-chamber view, look for the bulky mobile structure attached to the tricuspid valve. The source reports that transoesophageal echo confirmed multiple vegetations.', '10.1186/2036-7902-5-1', 'Seif et al. · Additional file 7'),
      ...echopediaLoops.map((clip): ClinicalMedia => ({
        ...clip,
        kind: 'video',
        licenseVersion: '3.0',
        section: clip.section === 'normal' ? 'normal' : 'pathological',
      })),
      ...echoSupplementLoops.map((clip): ClinicalMedia => ({ ...clip, kind: 'video', section: 'pathological' })),
      ...echoPocusLoops.map((clip): ClinicalMedia => ({
        ...clip,
        kind: 'video',
        section: clip.section === 'normal' ? 'normal' : 'pathological',
        licenseStatement: 'https://journals.cardiol.br/en/article/positioning-statement-on-the-use-of-point-of-care-ultrasound-in-cardiovascular-medicine-2026/',
      })),
      {
        title: 'Aortic regurgitation · colour Doppler',
        observation: 'In the parasternal long-axis view, follow the diastolic jet from the aortic valve back into the left ventricular outflow tract. The source describes mild regurgitation. Confirm severity with additional Doppler views and measurements.',
        src: '/clinical-examples/echo-ar.webm',
        source: 'https://commons.wikimedia.org/wiki/File:30_Aortic_dissection_E00244_(CardioNetworks_ECHOpedia).webm',
        sourceLabel: 'CardioNetworks ECHOpedia · Secretariat',
        kind: 'video',
        licenseVersion: '3.0',
        shareAlike: true,
        section: 'pathological',
      },
      {
        title: 'Mitral regurgitation · colour Doppler',
        observation: 'Look for systolic flow from the left ventricle into the left atrium through the mitral valve. The source describes severe regurgitation in a case of prosthetic aortic valve infection. Jet direction and colour area alone cannot establish severity.',
        src: '/clinical-examples/echo-mr.webm',
        source: 'https://commons.wikimedia.org/wiki/File:Abscess_of_aortic_valve_prosthesis_E00845_(CardioNetworks_ECHOpedia).webm',
        sourceLabel: 'CardioNetworks ECHOpedia · Secretariat',
        kind: 'video',
        licenseVersion: '3.0',
        shareAlike: true,
        section: 'pathological',
      },
      clinicalClip('echo-pr', 'Pulmonary regurgitation in carcinoid heart disease', 'In the short-axis view, track the diastolic jet from the pulmonary artery back into the right ventricular outflow tract. The authors report severe pulmonary regurgitation.', '10.1186/1476-7120-8-37', 'Aggeli et al. · Additional file 5'),
      clinicalClip('echo-lv-thrombus', 'Left ventricular apical thrombus in severe systolic heart failure', 'Look near the apex for a discrete echogenic mass adjacent to the endocardium. The case also shows poor global left ventricular contraction. Compare more than one view to distinguish a thrombus from trabeculation or artefact.', '10.7759/cureus.78742', 'Chaaban et al. · Video 1 (timestamp removed)', '4.0'),
    ],
  },
  {
    title: 'Coronary angiograms',
    examples: [
      {
        title: 'Normal right coronary artery',
        section: 'normal',
        observation: 'Follow the contrast through the right coronary artery and its distal branches.',
        src: '/clinical-examples/angio-01.mp4',
        source: ANGIO_SOURCE,
        sourceLabel: 'Rajab et al. · Additional file 2',
        kind: 'video',
      },
      {
        title: 'Left anterior descending artery dissection',
        observation: 'Follow contrast filling in the left coronary system and compare the LAD with the case report findings.',
        src: '/clinical-examples/angio-04.mp4',
        source: ANGIO_SOURCE,
        sourceLabel: 'Rajab et al. · Additional file 1',
        kind: 'video',
      },
      {
        title: 'Left circumflex occlusion in acute myocardial infarction',
        observation: 'Trace the circumflex and look for interruption of contrast filling. Review the paper for the subsequent intervention.',
        src: '/clinical-examples/angio-06.mp4',
        source: 'https://doi.org/10.1186/1471-2261-12-9',
        sourceLabel: 'Todt et al. · Additional file 1',
        kind: 'video',
      },
      {
        title: 'Coronary artery aneurysm',
        observation: 'Look for the focal contrast-filled enlargement and assess how it relates to the adjacent vessel.',
        src: '/clinical-examples/angio-08.mp4',
        source: 'https://commons.wikimedia.org/wiki/File:A-new-device-to-seal-large-coronary-aneurysms-a-case-report-1752-1947-4-238-S1.ogv',
        sourceLabel: 'Gian et al. · Additional file 1',
        kind: 'video',
      },
      clinicalClip('angio-02', 'Left coronary system in a Chagas cardiomyopathy case', 'Trace the branching of the left coronary artery and compare with the reported absence of significant coronary disease.', '10.1155/2013/213104', 'Grillo et al. · Movie 1', '3.0', 'normal'),
      clinicalClip('angio-05a', 'Anomalous left coronary origin · first projection', 'Follow the contrast through the left coronary system before comparing the second projection.', '10.1155/2016/2097174', 'Kuno et al. · Supplementary video 1', '3.0'),
      clinicalClip('angio-05b', 'Anomalous left coronary origin · second projection', 'Compare the LAD with the first view and identify the reported mid-vessel narrowing.', '10.1155/2016/2097174', 'Kuno et al. · Supplementary video 2', '3.0'),
      clinicalClip('angio-09', 'Left coronary artery arising from the pulmonary artery', 'Look for collateral filling of the left coronary system on the recorded injection.', '10.1186/1752-1947-6-12', 'Separham and Aliakbarzadeh · Additional file 1'),
      clinicalClip('angio-10', 'Dominant right coronary artery in left main hypoplasia', 'Follow the right coronary branches. Use the source report to assess the left main finding.', '10.1155/2016/4156581', 'Kenar Tiryakioglu et al. · Movie 1', '3.0'),
      ...angioSupplementLoops.map((clip): ClinicalMedia => ({ ...clip, kind: 'video', section: 'pathological' })),
      ...angioPmcLoops.map((clip): ClinicalMedia => ({
        ...clip,
        kind: 'video',
        licenseVersion: '4.0',
        section: clip.section === 'normal' ? 'normal' : 'pathological',
      })),
    ],
  },
  {
    title: '12-lead ECGs',
    examples: [
      {
        title: 'Atrial fibrillation',
        observation: 'Look for the irregular ventricular rhythm and fibrillatory activity in V1.',
        src: 'https://litfl.com/wp-content/uploads/2018/08/ECG-Atrial-Fibrillation-coarse-flutter-waves-1024x497.jpg',
        source: 'https://litfl.com/atrial-fibrillation-ecg-library/',
        sourceLabel: 'Life in the Fast Lane · ECG Library',
        kind: 'image',
      },
      {
        title: 'Atrial flutter with 2:1 conduction',
        observation: 'Inspect the inferior leads and V1 for organised flutter waves.',
        src: 'https://litfl.com/wp-content/uploads/2018/08/ECG-Atrial-Flutter-with-2-1-Block-1--1024x522.jpg',
        source: 'https://litfl.com/atrial-flutter-ecg-library/',
        sourceLabel: 'Life in the Fast Lane · ECG Library',
        kind: 'image',
      },
    ],
  },
];

export function ClinicalMediaGallery({ group, clips }: { group?: string; clips?: string[] } = {}) {
  const headingId = useId();
  const groups = group ? CLINICAL_MEDIA_GROUPS.filter(({ title }) => title === group) : CLINICAL_MEDIA_GROUPS;
  return (
    <section aria-labelledby={headingId} className="space-y-5">
      <header>
        <h2 id={headingId} className="text-lg font-bold text-[#0B1F3A] dark:text-white">
          Clinical recordings
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Animations repeat automatically unless reduced motion is enabled. Open an ECG to see it at full size.
        </p>
      </header>
      {groups.map(({ title, examples }) => {
        const selected = examples.filter((example) => !clips || clips.includes(example.src));
        const sections: { label: string; examples: ClinicalMedia[] }[] = clips || title === '12-lead ECGs'
          ? [{ label: '', examples: selected }]
          : [
              { label: 'Normal loops', examples: selected.filter((clip) => clip.section === 'normal') },
              { label: 'Pathological loops', examples: selected.filter((clip) => !clip.section || clip.section === 'pathological') },
              { label: 'Other teaching loops', examples: selected.filter((clip) => clip.section === 'other') },
            ];
        if (!selected.length) return null;
        return (
          <section key={title} aria-label={title} className="space-y-2">
            <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white">{title}</h3>
            {title === 'Echo loops' && !clips && (
              <nav aria-label="Featured echo findings" className="flex flex-wrap gap-x-4 gap-y-2 py-2 text-sm">
                {Object.values(ECHO_CASE_LINKS).map(({ id, title: caseTitle }) => (
                  <a key={id} href={`#${id}`} className="font-medium underline underline-offset-2">{caseTitle}</a>
                ))}
              </nav>
            )}
            {sections.filter((section) => section.examples.length).map((section) => (
              <div key={section.label} className="space-y-2">
                {section.label && <h4 className="text-sm font-semibold text-[#0B1F3A] dark:text-white">{section.label} ({section.examples.length})</h4>}
                  {title === 'Coronary angiograms' && section.label === 'Normal loops' && (
                    <ul aria-label="Normal angiograms by artery" className="grid gap-3 text-sm sm:grid-cols-2">
                      {NORMAL_CORONARY_VIEWS.map(({ artery, recording, anatomy }) => (
                        <li key={artery} className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                          <a href={`#${recording}`} className="font-semibold underline">{artery}</a>
                          <p className="text-slate-600 dark:text-slate-300">{anatomy}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                <div className="grid gap-4 sm:grid-cols-2">
                  {section.examples.map((example) => {
                    const gif = clinicalLoopGifSource(example.src);
                    return (
                    <figure
                      key={example.src}
                      id={clips ? undefined : section.label === 'Normal loops' && example.src === '/clinical-examples/angio-nazir-4.mp4'
                        ? 'normal-right-coronary'
                        : section.label === 'Normal loops' && example.src === '/clinical-examples/angio-nazir-5.mp4'
                          ? 'normal-left-coronary'
                          : ECHO_CASE_LINKS[example.src]?.id}
                      className="scroll-mt-20 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1B30]"
                    >
                      {gif ? (
                        <ClinicalLoopGif gif={gif} label={example.title} className="aspect-video w-full object-contain bg-black" />
                      ) : example.kind === 'video' ? (
                        <video
                          aria-label={example.title}
                          className="aspect-video w-full bg-black object-contain"
                          src={example.src}
                          controls
                          playsInline
                          loop
                          muted
                          preload="none"
                        />
                      ) : (
                        <a href={example.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ECG: ${example.title}`}>
                          <img src={example.src} alt={`12-lead ECG showing ${example.title.toLowerCase()}`} className="aspect-video w-full bg-white object-contain" loading="lazy" />
                        </a>
                      )}
                      <figcaption className="space-y-1 p-3 text-sm text-slate-600 dark:text-slate-300">
                        <p className="font-semibold text-[#0B1F3A] dark:text-white">{example.title}</p>
                        <p>{example.observation}</p>
                        <p className="text-xs">
                          <a href={example.source} target="_blank" rel="noopener noreferrer" className="underline">{example.sourceLabel}</a>
                          {example.kind === 'video' && (
                            <> · <ClinicalMediaLicense media={example} />{gif ? ' · converted to looping GIF' : example.src.endsWith('.mp4') && ' · encoded for web playback'}</>
                          )}
                        </p>
                      </figcaption>
                    </figure>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>
        );
      })}
    </section>
  );
}
