import { ClinicalMediaGallery } from './ClinicalMediaGallery';

const prague = 'https://www.pragueicu.com/echo-content/';
const views = [
  {
    name: 'Parasternal long axis', slug: 'parasternal-long-axis-view-plax', clip: 'echopedia-01.webm',
    acquire: 'Start at the left sternal border around the third or fourth interspace, with the marker toward the right shoulder. Slide one space if a rib blocks the view, then rock to align the left ventricular long axis.',
    check: 'Identify the right ventricular outflow tract, left ventricle, mitral and aortic valves, left atrium and descending aorta.',
  },
  {
    name: 'Parasternal short axis', slug: 'parasternal-short-axis-view-psax', clip: 'echopedia-02.webm',
    acquire: 'Rotate about 90° from long axis toward the left shoulder. Sweep from the aortic valve through the mitral valve and papillary muscle levels toward the apex.',
    check: 'Look for a round left ventricle with both papillary muscles at mid-ventricular level. An oblique cut distorts the shape and apparent wall motion.',
  },
  {
    name: 'Apical four chamber', slug: 'apical-views', clip: 'echopedia-03.webm',
    acquire: 'With the patient on their left side if feasible, start at the apical impulse and aim toward the base. Slide until the true apex is in view. From four chambers, tilt anteriorly to show the outflow tract or rotate for two- and three-chamber views.',
    check: 'Identify all four chambers and both atrioventricular valves. A rounded, shortened apex suggests foreshortening. The aortic valve belongs in the five-chamber view.',
  },
  {
    name: 'Subcostal and inferior vena cava', slug: 'subcostal-view', clip: 'echopedia-04.webm',
    acquire: 'With the patient supine, place the probe below the xiphoid and angle through the liver toward the heart. Rotate and follow the inferior vena cava (IVC) into the right atrium.',
    check: 'Identify the pericardium and right-sided chambers. Confirm the IVC enters the right atrium and interpret respiratory variation in the context of breathing and ventilation.',
  },
  {
    name: 'Suprasternal notch', slug: 'suprasternal-view',
    acquire: 'If tolerated, extend the neck slightly, place the probe in the notch and rock to bring the arch into long axis.',
    check: 'Trace the ascending aorta, arch and proximal descending aorta. Use the linked demonstration to compare your anatomy and orientation.',
  },
];

const link = 'font-medium underline underline-offset-4';

export function EchoAcquisitionLesson() {
  return (
    <section aria-labelledby="echo-acquisition-title" className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700 dark:border-slate-800 dark:bg-[#0D1B30] dark:text-slate-200">
      <h2 id="echo-acquisition-title" className="text-lg font-bold">Learn to scan and interpret echo</h2>
      <p>Use a phased-array probe and the cardiac preset. Confirm the screen marker, set depth to include the target, adjust gain until borders are clear and narrow the sector when you need better temporal resolution. Record representative beats and label the view.</p>
      <h3 className="font-bold">Acquire the standard views</h3>
      <div className="space-y-2">
        {views.map(({ name, slug, clip, acquire, check }) => (
          <details key={slug} className="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
            <summary className="cursor-pointer font-semibold">{name}</summary>
            <div className="mt-3 space-y-3">
              <p>{acquire}</p>
              <p>{check}</p>
              {clip && <ClinicalMediaGallery group="Echo loops" clips={[`/clinical-examples/${clip}`]} />}
              <a className={link} href={prague + slug} target="_blank" rel="noreferrer">Prague ICU demonstration and anatomy</a>
            </div>
          </details>
        ))}
      </div>
      <h3 className="font-bold">Interpret the study in a consistent order</h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Confirm the indication, rhythm and image quality. Document any structures you could not see well.</li>
        <li>Assess left ventricular size, wall thickness, global contraction and regional wall motion in multiple views. For quantitative ejection fraction, use non-foreshortened apical four- and two-chamber views for biplane volumes when suitable.</li>
        <li>Review right ventricular size and function, atrial size and the aorta. Integrate IVC findings with the rest of the examination.</li>
        <li>Inspect valve anatomy and motion. Use colour to locate and align with flow, pulsed-wave Doppler to sample at a known location, and continuous-wave Doppler to record high velocities. Grade valve disease using multiple findings.</li>
        <li>Inspect the pericardium in more than one view. Describe any effusion, associated chamber collapse and other haemodynamic findings in clinical context. Summarise the main findings, study limitations and comparison with previous imaging.</li>
      </ol>
      <p>A focused bedside scan answers a defined question. Use a comprehensive study when you need full chamber, valve or haemodynamic assessment.</p>
      <details className="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
        <summary className="cursor-pointer font-semibold">Compare clinical loops</summary>
        <div className="mt-3">
          <ClinicalMediaGallery group="Echo loops" clips={['echo-pocus-01.mp4', 'echo-pocus-08.mp4', 'echo-13.mp4', 'echo-lv-thrombus.mp4', 'echo-16.mp4'].map((file) => `/clinical-examples/${file}`)} />
        </div>
      </details>
      <details className="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
        <summary className="cursor-pointer font-semibold">Teaching videos and references</summary>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li><a className={link} href="https://www.pocus101.com/cardiac-ultrasound-echocardiography-made-easy-step-by-step-guide/" target="_blank" rel="noreferrer">POCUS 101 bedside scanning guide and videos</a></li>
          <li><a className={link} href="https://www.pragueicu.com/education/echo-academy" target="_blank" rel="noreferrer">Prague ICU Echo Academy</a></li>
          <li>
            <a className={link} href="https://youtu.be/fsRrC53sWus" target="_blank" rel="noreferrer">Stanford Medicine 25: bedside cardiac ultrasound</a>
            <p>Start with patient positioning and the standard windows, then watch how the same views are used to assess ventricular function and the pericardium.</p>
            <a className={link} href="https://youtu.be/fsRrC53sWus?t=622" target="_blank" rel="noreferrer">Jump to LV systolic dysfunction (10:22)</a>
          </li>
          <li>
            <a className={link} href="https://youtu.be/qog_nZAKqYU" target="_blank" rel="noreferrer">Dr. Sam’s Imaging Library: probe positioning and scanning</a>
            <p>Watch the probe movements for parasternal, apical, subcostal and suprasternal views.</p>
            <a className={link} href="https://youtu.be/qog_nZAKqYU?t=313" target="_blank" rel="noreferrer">Jump to the short-axis sweep (5:13)</a>
          </li>
          <li><a className={link} href="https://www.asecho.org/wp-content/uploads/2025/04/2019_Comprehensive-TTE.pdf" target="_blank" rel="noreferrer">ASE comprehensive adult transthoracic echo protocol</a></li>
        </ul>
      </details>
    </section>
  );
}
