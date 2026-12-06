import React, { useState } from 'react';
import { Activity, ShieldCheck, Stethoscope } from 'lucide-react';
import { CMR_SAFETY_MODULES, type CmrSafetyProtocolCard } from '../../data/cmrCurriculum';

export const CmrStressPerfusionSafetyCentre: React.FC = () => {
  const [safetyFilter, setSafetyFilter] = useState<'All' | CmrSafetyProtocolCard['domain']>('All');

  const visibleSafety = CMR_SAFETY_MODULES.filter(
    (s) => safetyFilter === 'All' || s.domain === safetyFilter
  );

  return (
    <div className="space-y-6">
      {/* SECTION 22: Stress Perfusion & Ischaemia Evidence */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <Activity className="w-5 h-5 text-sky-700" />
            Stress Perfusion CMR, Dark-Rim Artefacts & Landmark Trial Evidence
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="font-semibold text-sm text-slate-900">
              True Inducible Ischaemia vs Dark-Rim Artefact (DRA)
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-300 text-slate-600">
                  <th className="py-1.5 pr-2">Feature</th>
                  <th className="py-1.5 pr-2">True Inducible Defect</th>
                  <th className="py-1.5">Dark-Rim Artefact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="py-1.5 pr-2 font-medium">Duration</td>
                  <td className="py-1.5 pr-2">Persists &gt;4–5 heartbeats past peak blush</td>
                  <td className="py-1.5">Transient (1–2 beats at peak LV bolus)</td>
                </tr>
                <tr>
                  <td className="py-1.5 pr-2 font-medium">Width</td>
                  <td className="py-1.5 pr-2">&gt;1 pixel (&gt;2 mm) subendocardial / transmural</td>
                  <td className="py-1.5">Thin (~1 pixel) along phase-encoding axis</td>
                </tr>
                <tr>
                  <td className="py-1.5 pr-2 font-medium">Distribution</td>
                  <td className="py-1.5 pr-2">Respects coronary artery territory</td>
                  <td className="py-1.5">Non-coronary / septal–blood interface</td>
                </tr>
                <tr>
                  <td className="py-1.5 pr-2 font-medium">Rest / LGE</td>
                  <td className="py-1.5 pr-2">Absent at rest &amp; no matched LGE scar</td>
                  <td className="py-1.5">Often identical on both stress &amp; rest</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="font-semibold text-sm text-slate-900">
              Landmark Stress CMR Evidence Base
            </div>
            <ul className="list-disc pl-4 space-y-1.5 text-slate-700 leading-relaxed">
              <li>
                <span className="font-semibold text-slate-900">CE-MARC (Lancet 2012):</span> Prospective diagnostic accuracy study (n=752); multiparametric CMR achieved superior sensitivity (86.5% vs 66.5%) and NPV (90.5% vs 79.1%) vs SPECT.
              </li>
              <li>
                <span className="font-semibold text-slate-900">CE-MARC 2 (JAMA 2016):</span> RCT (n=1202); CMR-guided management reduced unnecessary invasive angiography vs NICE 2010 pathway (7.5% vs 28.8%) without raising MACE.
              </li>
              <li>
                <span className="font-semibold text-slate-900">MR-INFORM (NEJM 2019):</span> RCT (n=918); stress perfusion CMR was non-inferior to invasive FFR for 1-year MACE (3.6% vs 3.7%) while halving invasive angiography (40.5% vs 96.8%).
              </li>
              <li>
                <span className="font-semibold text-slate-900">Splenic Switch-Off:</span> Attenuated splenic perfusion at stress confirms adequate adenosine vasodilation (not applicable to regadenoson).
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 24: Pericardial, Valvular, Congenital & Cardiac Masses */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-sky-700" />
            Pericardial, Valvular, Congenital &amp; Cardiac Mass CMR Protocols
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {[
            {
              title: 'Pericardial Constriction vs Restriction',
              points: [
                'Pericardial thickness >4 mm on black-blood T1 (normal thickness does NOT exclude constriction).',
                'Free-breathing real-time SAX cine: inspiratory leftward septal bounce (ventricular interdependence).',
                'Pericardial LGE + T2 oedema identifies active transient inflammatory constriction responsive to anti-inflammatory therapy.',
              ],
            },
            {
              title: 'Valvular Heart Disease',
              points: [
                'Direct 2D PC-CMR regurgitant volume & RF in aortic and pulmonary regurgitation.',
                'Indirect mitral regurgitation: MR RegVol = LV volumetric SV − AAo PC forward flow.',
                'En-face planimetry for bicuspid AV and valve stenosis; correlate with echocardiography.',
              ],
            },
            {
              title: 'Congenital Heart Disease',
              points: [
                'Gold-standard RV volumes & RVEF in repaired Tetralogy of Fallot (guides PVR timing).',
                'Direct PC-CMR Qp:Qs ratio and RPA/LPA differential flow.',
                '3D MRA / black-blood imaging for coarctation, PAPVR, sinus venosus ASD, and Fontan pathways.',
              ],
            },
            {
              title: 'Cardiac Masses vs Thrombus',
              points: [
                'Thrombus: avascular, dark on long-TI EGE (~440–600 ms), no first-pass perfusion, adjacent to akinetic wall/LAA.',
                'Lipoma: bright on T1/T2, homogeneous suppression on fat-sat, no LGE.',
                'Fibroma: dark on T2, intense homogeneous late LGE; Myxoma: mobile stalked LA septal mass, bright T2, heterogeneous LGE.',
              ],
            },
          ].map((card) => (
            <div key={card.title} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
              <div className="font-semibold text-sm text-slate-900">{card.title}</div>
              <ul className="list-disc pl-4 space-y-1 text-slate-700 leading-relaxed">
                {card.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 25: CMR Safety & Contrast Centre */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-sky-700" />
              CMR Safety &amp; Contrast Centre (HRS 2017 · ACR/NKF 2021 · SCMR 2020)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              MR Safe / Conditional / Unsafe CIED protocols, abandoned leads, Group I/II/III GBCA kidney safety, pregnancy, and stress-agent safety.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'CIED & Implants', 'GBCA & Renal Safety', 'Stress Agents', 'Special Populations'] as const).map(
              (dom) => (
                <button
                  key={dom}
                  type="button"
                  onClick={() => setSafetyFilter(dom)}
                  className={`min-h-9 px-3 rounded-lg text-xs font-medium border ${
                    safetyFilter === dom
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {dom}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {visibleSafety.map((card) => (
            <article key={card.id} className="rounded-lg border border-slate-200 p-4 space-y-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-sky-800">
                  {card.domain}
                </div>
                <h4 className="text-sm font-semibold text-slate-900 mt-0.5">{card.title}</h4>
              </div>
              <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 leading-relaxed">
                {card.protocolPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="rounded-md border border-rose-200 bg-rose-50/80 p-3 text-xs text-rose-950 space-y-1">
                <div className="font-semibold">Critical Contraindications &amp; Hard Stops</div>
                <ul className="list-disc pl-4 space-y-0.5">
                  {card.criticalContraindications.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
