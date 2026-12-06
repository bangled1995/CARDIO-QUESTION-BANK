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

function clinicalClip(
  id: string,
  title: string,
  observation: string,
  doi: string,
  sourceLabel: string,
  licenseVersion: '2.0' | '3.0' = '2.0',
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
        observation: 'Look for right ventricular enlargement and a change in the left ventricular shape during exercise.',
        src: '/clinical-examples/echo-17.mp4',
        source: ECHO_SOURCE,
        sourceLabel: 'Cotrim et al. · Additional file 2',
        kind: 'video',
      },
      {
        title: 'Left ventricular systolic dysfunction in accidental hypothermia',
        observation: 'Assess inward left ventricular wall motion and cavity size change across the cycle. This single view supports qualitative assessment.',
        src: '/clinical-examples/echo-05.mp4',
        source: 'https://doi.org/10.1186/1752-1947-6-429',
        sourceLabel: 'Mine et al. · Additional file 1',
        kind: 'video',
      },
      {
        title: 'Right-sided valvular disease in carcinoid syndrome',
        observation: 'Inspect the right-sided valve motion. Use the accompanying study for Doppler findings and severity.',
        src: '/clinical-examples/echo-13.mp4',
        source: 'https://link.springer.com/article/10.1186/1476-7120-8-37',
        sourceLabel: 'Aggeli et al. · Additional file 4',
        kind: 'video',
      },
      clinicalClip('echo-02', 'Apical four-chamber view in a stress echo study', 'Identify both ventricles, both atria and the atrioventricular valves.', '10.1186/1476-7120-8-10', 'Pratali et al. · Additional file 1', '2.0', 'other'),
      clinicalClip('echo-03', 'Apical view in a heart failure tissue Doppler study', 'Identify the mitral annulus and use the source study for tissue Doppler measurements.', '10.1186/1476-7120-6-45', 'Knebel et al. · Additional file 1'),
      clinicalClip('echo-04', 'Right ventricle in systemic sclerosis · first view', 'Inspect right ventricular free-wall motion and compare with the companion clip.', '10.1186/1476-7120-8-3', 'Schattke et al. · Additional file 1'),
      clinicalClip('echo-18', 'Right ventricle in systemic sclerosis · companion view', 'Use the two views to practise describing right ventricular motion.', '10.1186/1476-7120-8-3', 'Schattke et al. · Additional file 2'),
      clinicalClip('echo-08', 'Hypertrophic cardiomyopathy with apical aneurysm', 'Inspect the mid-ventricular cavity and the apex throughout the cardiac cycle.', '10.1186/1476-7120-7-26', 'Efthimiadis et al. · Additional file 1'),
      clinicalClip('echo-10', 'Apical five-chamber view in an exercise echo study', 'Follow the left ventricular outflow tract. Consult the article for the measured exercise gradients.', '10.1186/1476-7120-6-3', 'Cotrim et al. · Additional file 1', '2.0', 'other'),
      clinicalClip('echo-11', 'Regional wall motion in acute myocardial infarction', 'Compare systolic motion in the visible segments. The article relates wall motion to strain.', '10.1186/1476-7120-8-2', 'Rosendahl et al. · Additional file 1'),
      clinicalClip('echo-14', 'An aortic bioprosthesis on parasternal long-axis echo', 'Locate the prosthesis and assess motion qualitatively. Consult the article for Doppler data.', '10.1186/1476-7120-9-37', 'Minardi et al. · Additional file 1'),
      clinicalClip('echo-15', 'Accessory mitral valve tissue', 'Follow the mitral apparatus during the cardiac cycle and note where the accessory tissue moves.', '10.1186/1752-1947-6-292', 'Nikolic et al. · Additional file 1'),
      clinicalClip('echo-16', 'Echocardiography in infective endocarditis', 'Review valve motion and use the published case to compare the reported findings.', '10.1186/2036-7902-5-1', 'Seif et al. · Additional file 7'),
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
  const groups = group ? CLINICAL_MEDIA_GROUPS.filter(({ title }) => title === group) : CLINICAL_MEDIA_GROUPS;
  return (
    <section aria-labelledby="clinical-media-heading" className="space-y-5">
      <header>
        <h2 id="clinical-media-heading" className="text-lg font-bold text-[#0B1F3A] dark:text-white">
          Clinical recordings
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Play the loops or open an ECG at full size. The clips are for visual interpretation.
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
            {sections.filter((section) => section.examples.length).map((section) => (
              <div key={section.label} className="space-y-2">
                {section.label && <h4 className="text-sm font-semibold text-[#0B1F3A] dark:text-white">{section.label} ({section.examples.length})</h4>}
                <div className="grid gap-4 sm:grid-cols-2">
                  {section.examples.map((example) => (
                    <figure key={example.src} className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1B30]">
                      {example.kind === 'video' ? (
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
                            <> · <a href={example.licenseStatement ?? `https://creativecommons.org/licenses/${example.shareAlike ? 'by-sa' : 'by'}/${example.licenseVersion ?? '2.0'}/`} target="_blank" rel="noopener noreferrer" className="underline">CC BY{example.shareAlike ? '-SA' : ''}{!example.licenseStatement && ` ${example.licenseVersion ?? '2.0'}`}</a>{example.src.endsWith('.mp4') && ' · encoded for web playback'}</>
                          )}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </section>
        );
      })}
    </section>
  );
}
