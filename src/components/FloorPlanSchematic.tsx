import {ApartmentTypology} from '../data/apartments';

interface FloorPlanSchematicProps {
  typologyId: ApartmentTypology['id'];
}

export function FloorPlanSchematic({typologyId}: FloorPlanSchematicProps) {
  if (typologyId === 'tipo-118') {
    return (
      <svg
        viewBox="0 0 560 360"
        className="w-full h-auto bg-white border border-slate-200 rounded-lg"
        role="img"
        aria-label="Esquema arquitetônico da planta de 118 m² com 2 suítes"
      >
        <defs>
          <pattern id="grid-118" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F1F5F9" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="560" height="360" fill="url(#grid-118)" />

        {/* Outer perimeter */}
        <rect x="36" y="32" width="488" height="296" fill="#FAFBFD" stroke="#0F172A" strokeWidth="2.5" />

        {/* Terraço Gourmet */}
        <rect x="36" y="32" width="260" height="84" fill="#EFF6F8" stroke="#0F4C5C" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="166" y="70" textAnchor="middle" className="fill-[#0F4C5C] text-[11px] font-semibold">
          TERRAÇO GOURMET
        </text>
        <text x="166" y="87" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
          19 m² · 5,20 × 3,65 m
        </text>

        {/* Living & Jantar */}
        <rect x="36" y="116" width="260" height="148" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
        <text x="166" y="184" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">
          LIVING INTEGRADO
        </text>
        <text x="166" y="201" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
          7,40 × 4,50 m
        </text>

        {/* Cozinha & Serviço */}
        <rect x="36" y="264" width="260" height="64" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
        <text x="166" y="300" textAnchor="middle" className="fill-slate-700 text-[11px] font-medium">
          COZINHA AMERICANA &amp; SERVIÇO
        </text>

        {/* Suíte Master */}
        <rect x="296" y="32" width="228" height="152" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
        <text x="410" y="102" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">
          SUÍTE MASTER + CLOSET
        </text>
        <text x="410" y="119" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
          4,80 × 3,70 m
        </text>

        {/* Suíte 02 */}
        <rect x="296" y="184" width="228" height="144" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
        <text x="410" y="252" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">
          SUÍTE 02
        </text>
        <text x="410" y="269" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
          3,60 × 3,30 m
        </text>

        {/* Dimension markers */}
        <text x="280" y="348" textAnchor="middle" className="fill-slate-400 text-[10px] font-mono">
          PLANTA TIPO A · 118 m² PRIVATIVOS · ESCALA ILUSTRATIVA
        </text>
      </svg>
    );
  }

  if (typologyId === 'tipo-142') {
    return (
      <svg
        viewBox="0 0 560 360"
        className="w-full h-auto bg-white border border-slate-200 rounded-lg"
        role="img"
        aria-label="Esquema arquitetônico da planta de 142 m² com 3 suítes"
      >
        <defs>
          <pattern id="grid-142" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F1F5F9" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="560" height="360" fill="url(#grid-142)" />

        <rect x="28" y="30" width="504" height="298" fill="#FAFBFD" stroke="#0F172A" strokeWidth="2.5" />

        {/* Terraço Panorâmico */}
        <rect x="28" y="30" width="300" height="86" fill="#EFF6F8" stroke="#0F4C5C" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="178" y="69" textAnchor="middle" className="fill-[#0F4C5C] text-[11px] font-semibold">
          TERRAÇO GOURMET PANORÂMICO
        </text>
        <text x="178" y="86" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
          24 m² · 6,10 × 3,90 m
        </text>

        {/* Living Estendido */}
        <rect x="28" y="116" width="300" height="146" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
        <text x="178" y="183" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">
          LIVING ESTENDIDO &amp; JANTAR
        </text>
        <text x="178" y="200" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
          8,20 × 4,80 m
        </text>

        {/* Hall Privativo + Cozinha */}
        <rect x="28" y="262" width="110" height="66" fill="#F1F5F9" stroke="#334155" strokeWidth="1.5" />
        <text x="83" y="299" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
          HALL PRIVATIVO
        </text>
        <rect x="138" y="262" width="190" height="66" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
        <text x="233" y="299" textAnchor="middle" className="fill-slate-700 text-[10px] font-medium">
          COZINHA &amp; DESPENSA
        </text>

        {/* 3 Suítes */}
        <rect x="328" y="30" width="204" height="110" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
        <text x="430" y="82" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
          SUÍTE MASTER
        </text>
        <text x="430" y="99" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
          5,10 × 3,90 m
        </text>

        <rect x="328" y="140" width="204" height="94" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
        <text x="430" y="185" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
          SUÍTE 02
        </text>
        <text x="430" y="201" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
          3,75 × 3,40 m
        </text>

        <rect x="328" y="234" width="204" height="94" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
        <text x="430" y="278" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
          SUÍTE 03 / HOME OFFICE
        </text>
        <text x="430" y="294" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
          3,75 × 3,40 m
        </text>

        <text x="280" y="348" textAnchor="middle" className="fill-slate-400 text-[10px] font-mono">
          PLANTA TIPO B · 142 m² PRIVATIVOS · ESCALA ILUSTRATIVA
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 560 360"
      className="w-full h-auto bg-white border border-slate-200 rounded-lg"
      role="img"
      aria-label="Esquema arquitetônico da cobertura duplex de 228 m²"
    >
      <defs>
        <pattern id="grid-228" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F1F5F9" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="560" height="360" fill="url(#grid-228)" />

      {/* Two side-by-side duplex floors */}
      <rect x="28" y="34" width="242" height="292" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <text x="149" y="54" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
        PAVIMENTO INFERIOR · ÍNTIMO
      </text>
      <rect x="42" y="68" width="214" height="100" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
      <text x="149" y="114" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
        SUÍTE MASTER + CLOSET SR/SRA
      </text>
      <text x="149" y="130" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
        5,80 × 4,30 m
      </text>

      <rect x="42" y="168" width="107" height="72" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <text x="95" y="208" textAnchor="middle" className="fill-slate-800 text-[10px] font-semibold">
        SUÍTE 02
      </text>
      <rect x="149" y="168" width="107" height="72" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <text x="202" y="208" textAnchor="middle" className="fill-slate-800 text-[10px] font-semibold">
        SUÍTE 03
      </text>
      <rect x="42" y="240" width="214" height="72" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <text x="149" y="280" textAnchor="middle" className="fill-slate-800 text-[10px] font-semibold">
        SUÍTE 04 / ESTAR ÍNTIMO
      </text>

      {/* Upper social floor */}
      <rect x="290" y="34" width="242" height="292" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <text x="411" y="54" textAnchor="middle" className="fill-[#0F4C5C] text-[10px] font-mono font-medium">
        PAVIMENTO SUPERIOR · ROOFTOP
      </text>
      <rect x="304" y="68" width="214" height="122" fill="#EFF6F8" stroke="#0F4C5C" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="411" y="122" textAnchor="middle" className="fill-[#0F4C5C] text-[11px] font-semibold">
        DECK SOLARIUM &amp; PISCINA
      </text>
      <text x="411" y="139" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
        56 m² · 8,80 × 6,35 m
      </text>

      <rect x="304" y="190" width="214" height="122" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <text x="411" y="248" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
        LOUNGE SOCIAL &amp; COPA GOURMET
      </text>
      <text x="411" y="265" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
        9,40 × 5,20 m
      </text>

      <text x="280" y="348" textAnchor="middle" className="fill-slate-400 text-[10px] font-mono">
        COBERTURA DUPLEX · 228 m² PRIVATIVOS · ESCALA ILUSTRATIVA
      </text>
    </svg>
  );
}
