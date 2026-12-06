import React, { useState } from 'react';
import { Compass, Info } from 'lucide-react';
import { CMR_STANDARD_PLANES, type CmrStandardPlaneDefinition } from '../../data/cmrCurriculum';
import { CMR_SCHEMATIC_ANATOMY_BANNER } from '../../types/cmr';

const PlaneSchematicSvg: React.FC<{ preset: CmrStandardPlaneDefinition['svgPreset']; title: string }> = ({
  preset,
  title,
}) => {
  return (
    <svg
      viewBox="0 0 320 220"
      className="w-full h-56 rounded-lg bg-slate-950 border border-slate-800"
      role="img"
      aria-label={`Schematic CMR diagram of ${title}`}
    >
      <rect width="320" height="220" fill="#090d16" />
      <g stroke="#334155" strokeWidth="1" strokeDasharray="3 3" opacity="0.55">
        <line x1="160" y1="12" x2="160" y2="208" />
        <line x1="16" y1="110" x2="304" y2="110" />
      </g>

      {(preset === 'sax_basal' || preset === 'sax_mid' || preset === 'sax_apical') && (
        <g>
          {/* RV crescent */}
          <path
            d="M 122 58 C 68 72, 62 150, 122 162 C 102 135, 102 85, 122 58 Z"
            fill="#1e293b"
            stroke="#38bdf8"
            strokeWidth="2.5"
          />
          {/* LV myocardium & cavity */}
          <circle
            cx="176"
            cy="110"
            r={preset === 'sax_apical' ? 38 : 56}
            fill="#334155"
            stroke="#94a3b8"
            strokeWidth="3"
          />
          <circle
            cx="176"
            cy="110"
            r={preset === 'sax_apical' ? 22 : 36}
            fill="#0ea5e9"
            fillOpacity="0.28"
            stroke="#7dd3fc"
            strokeWidth="2"
          />
          {preset === 'sax_mid' && (
            <>
              <circle cx="192" cy="96" r="6" fill="#475569" stroke="#cbd5e1" strokeWidth="1.2" />
              <circle cx="192" cy="126" r="6" fill="#475569" stroke="#cbd5e1" strokeWidth="1.2" />
              <text x="206" y="99" fill="#cbd5e1" fontSize="9">AL Pap</text>
              <text x="206" y="130" fill="#cbd5e1" fontSize="9">PM Pap</text>
            </>
          )}
          <text x="82" y="114" fill="#bae6fd" fontSize="11" fontWeight="600">RV</text>
          <text x="167" y="114" fill="#e0f2fe" fontSize="12" fontWeight="700">LV</text>
          <text x="155" y="42" fill="#94a3b8" fontSize="10">Anterior</text>
          <text x="157" y="186" fill="#94a3b8" fontSize="10">Inferior</text>
          <text x="238" y="114" fill="#94a3b8" fontSize="10">Lateral</text>
        </g>
      )}

      {preset === 'sax_stack' && (
        <g>
          {/* Long-axis silhouette with parallel SAX slice prescription lines */}
          <path
            d="M 85 110 C 125 62, 220 75, 252 110 C 220 145, 125 158, 85 110 Z"
            fill="#1e293b"
            stroke="#94a3b8"
            strokeWidth="2.5"
          />
          {[102, 122, 142, 162, 182, 202, 222, 240].map((x, i) => (
            <line
              key={x}
              x1={x}
              y1="44"
              x2={x}
              y2="176"
              stroke={i === 0 ? '#f59e0b' : '#38bdf8'}
              strokeWidth="2"
              strokeDasharray={i === 0 ? '4 2' : undefined}
            />
          ))}
          <text x="64" y="34" fill="#fcd34d" fontSize="10">MV Base</text>
          <text x="226" y="34" fill="#7dd3fc" fontSize="10">True Apex</text>
          <text x="86" y="198" fill="#cbd5e1" fontSize="10">Contiguous 6–8 mm slices (Base → Apex)</text>
        </g>
      )}

      {(preset === '4ch' || preset === 'rv_focused') && (
        <g>
          {/* Atria */}
          <ellipse cx="122" cy="64" rx="34" ry="26" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
          <ellipse cx="196" cy="64" rx="34" ry="26" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
          {/* Ventricles */}
          <path d="M 92 86 L 154 86 L 146 178 C 122 172, 96 144, 92 86 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <path d="M 164 86 L 228 86 C 224 148, 198 186, 164 190 Z" fill="#0f172a" stroke="#7dd3fc" strokeWidth="3" />
          {/* Septum */}
          <line x1="159" y1="84" x2="159" y2="184" stroke="#e2e8f0" strokeWidth="4" />
          <text x="114" y="68" fill="#cbd5e1" fontSize="11">RA</text>
          <text x="188" y="68" fill="#cbd5e1" fontSize="11">LA</text>
          <text x="118" y="132" fill="#38bdf8" fontSize="12" fontWeight="700">RV</text>
          <text x="186" y="136" fill="#bae6fd" fontSize="12" fontWeight="700">LV</text>
          <text x="136" y="205" fill="#94a3b8" fontSize="10">True Cardiac Apex</text>
        </g>
      )}

      {(preset === '2ch' || preset === '3ch' || preset === 'lvot') && (
        <g>
          <ellipse cx="126" cy="70" rx="36" ry="26" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
          <path
            d="M 118 96 C 174 88, 232 114, 244 152 C 204 176, 134 166, 114 124 Z"
            fill="#0ea5e9"
            fillOpacity="0.22"
            stroke="#7dd3fc"
            strokeWidth="3"
          />
          {(preset === '3ch' || preset === 'lvot') && (
            <>
              <path d="M 164 96 L 204 42 L 228 56 L 190 108" fill="#334155" stroke="#f59e0b" strokeWidth="2.2" />
              <text x="200" y="36" fill="#fcd34d" fontSize="10">Ao / LVOT</text>
            </>
          )}
          <text x="118" y="74" fill="#cbd5e1" fontSize="11">LA</text>
          <text x="172" y="138" fill="#e0f2fe" fontSize="12" fontWeight="700">LV</text>
          <text x="242" y="168" fill="#94a3b8" fontSize="10">Apex</text>
        </g>
      )}

      {(preset === 'rvot' || preset === 'aorta' || preset === 'pa' || preset === 'pc_flow') && (
        <g>
          {preset === 'pc_flow' ? (
            <>
              <circle cx="110" cy="110" r="42" fill="#1e293b" stroke="#94a3b8" strokeWidth="2.5" />
              <circle cx="110" cy="110" r="26" fill="#38bdf8" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="2" />
              <text x="72" y="172" fill="#cbd5e1" fontSize="10">Magnitude (Anatomy)</text>
              <circle cx="218" cy="110" r="42" fill="#475569" stroke="#94a3b8" strokeWidth="2.5" />
              <circle cx="218" cy="110" r="26" fill="#f8fafc" stroke="#38bdf8" strokeWidth="2" />
              <text x="176" y="172" fill="#cbd5e1" fontSize="10">Phase (Velocity Map)</text>
              <text x="98" y="54" fill="#7dd3fc" fontSize="10">Orthogonal Through-Plane VENC</text>
            </>
          ) : (
            <>
              <path
                d="M 110 178 C 110 92, 145 48, 194 56 C 232 62, 236 116, 232 178"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="22"
                strokeLinecap="round"
              />
              <path
                d="M 110 178 C 110 92, 145 48, 194 56 C 232 62, 236 116, 232 178"
                fill="none"
                stroke="#0f172a"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <line x1="88" y1="128" x2="138" y2="128" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 2" />
              <text x="58" y="196" fill="#cbd5e1" fontSize="10">
                {preset === 'rvot' ? 'RVOT → Pulmonary Valve → MPA' : preset === 'pa' ? 'MPA & Branch PA Plane' : 'Aortic Root / Arch Candy-Cane'}
              </text>
            </>
          )}
        </g>
      )}
    </svg>
  );
};

export const CmrStandardPlanesExplorer: React.FC = () => {
  const [groupFilter, setGroupFilter] = useState<'All' | CmrStandardPlaneDefinition['group']>('All');
  const [selectedCode, setSelectedCode] = useState<string>(CMR_STANDARD_PLANES[0].code);

  const visiblePlanes = CMR_STANDARD_PLANES.filter(
    (p) => groupFilter === 'All' || p.group === groupFilter
  );
  const selectedPlane =
    CMR_STANDARD_PLANES.find((p) => p.code === selectedCode) || CMR_STANDARD_PLANES[0];

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-semibold tracking-wide text-amber-950 flex items-center gap-2">
        <Info className="w-4 h-4 text-amber-700 shrink-0" />
        <span>{CMR_SCHEMATIC_ANATOMY_BANNER}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Long-Axis', 'Short-Axis', 'Outflow & RV', 'Great Vessels & Flow'] as const).map(
              (group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setGroupFilter(group)}
                  className={`min-h-10 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    groupFilter === group
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {group}
                </button>
              )
            )}
          </div>

          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white overflow-hidden">
            {visiblePlanes.map((plane) => {
              const active = plane.code === selectedPlane.code;
              return (
                <button
                  key={plane.code}
                  type="button"
                  onClick={() => setSelectedCode(plane.code)}
                  className={`w-full text-left px-4 py-3 transition-colors min-h-12 ${
                    active ? 'bg-sky-50 border-l-4 border-l-sky-700' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-semibold text-sky-800 uppercase tracking-wide">
                    {plane.group} · {plane.code}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5">{plane.name}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-sky-700" />
                {selectedPlane.group} Plane · {selectedPlane.code}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mt-0.5">{selectedPlane.name}</h3>
            </div>
          </div>

          <PlaneSchematicSvg preset={selectedPlane.svgPreset} title={selectedPlane.name} />
          <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-800">
            {CMR_SCHEMATIC_ANATOMY_BANNER}
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <div className="font-semibold text-slate-900">Slice Prescription & Orientation</div>
              <p className="text-slate-700 mt-0.5 leading-relaxed">{selectedPlane.prescriptionSteps}</p>
            </div>
            <div>
              <div className="font-semibold text-slate-900">Key Anatomical Landmarks</div>
              <p className="text-slate-700 mt-0.5">{selectedPlane.anatomicalLandmarks.join(' · ')}</p>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
              <div className="font-semibold text-slate-900">
                Basal / Apical Coverage & Through-Plane Motion Notes
              </div>
              <p className="text-slate-700 mt-0.5 leading-relaxed">
                {selectedPlane.basalApicalAndMotionNotes}
              </p>
            </div>
            <div>
              <div className="font-semibold text-slate-900">Primary Clinical Applications</div>
              <ul className="list-disc pl-5 mt-1 space-y-0.5 text-slate-700">
                {selectedPlane.clinicalUses.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
