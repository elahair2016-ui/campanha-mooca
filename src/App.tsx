import {useState} from 'react';
import {ArrowUpRight, Check, MapPin} from 'lucide-react';
import {
  APARTMENT_TYPOLOGIES,
  ARCHITECTURAL_PILLARS,
  HERO_FACTS,
  INTEREST_FORM_URL,
  NEIGHBORHOOD_PROXIMITY,
  type ApartmentTypology,
} from './data/apartments';
import {ResilientImage} from './components/ResilientImage';
import {FloorPlanSchematic} from './components/FloorPlanSchematic';

export default function App() {
  const [selectedId, setSelectedId] = useState<ApartmentTypology['id']>('tipo-142');

  const activeTypology =
    APARTMENT_TYPOLOGIES.find((item) => item.id === selectedId) ?? APARTMENT_TYPOLOGIES[1];

  return (
    <div className="min-h-screen bg-[#F6F7F8] text-[#111827]">
      {/* Top Bar: strict 3-zone, 1-row contract */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto h-full px-6 lg:px-10 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            className="font-display text-2xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F4C5C]"
          >
            Edifício Vértice
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600"
          >
            <a
              href="#projeto"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Projeto
            </a>
            <a
              href="#plantas"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Plantas
            </a>
            <a
              href="#lazer"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Lazer
            </a>
            <a
              href="#localizacao"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Localização
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={INTEREST_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[40px] bg-[#0F4C5C] hover:bg-[#0B3A47] text-white text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
            >
              <span>Tenho interesse</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main id="inicio">
        {/* Hero Section */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium tracking-wide text-slate-500">
                    Jardins <span aria-hidden="true">·</span> São Paulo{' '}
                    <span aria-hidden="true">·</span> Entrega Dezembro 2027
                  </p>

                  <h1 className="mt-4 font-display text-[clamp(2.35rem,4vw,3.75rem)] leading-[1.08] font-medium tracking-tight text-slate-900 text-balance">
                    Arquitetura atemporal para viver com luz e silêncio.
                  </h1>

                  <p className="mt-6 text-base leading-relaxed text-slate-600 max-w-xl">
                    Apartamentos contemporâneos de 118 m² a 228 m² na Alameda Itu, projetados com
                    terraço gourmet nivelado, isolamento acústico integral e lazer completo no
                    rooftop.
                  </p>
                </div>

                <div className="mt-10 pt-8 border-t border-slate-200">
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={INTEREST_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] bg-[#0F4C5C] hover:bg-[#0B3A47] text-white text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
                    >
                      <span>Tenho interesse</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>

                    <a
                      href="#plantas"
                      className="inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] border border-slate-300 hover:border-slate-900 text-slate-800 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      Explorar plantas
                    </a>
                  </div>

                  <p className="mt-4 text-xs text-slate-500">
                    Atendimento direto com a equipe de vendas · Receba tabela atualizada e livro de
                    plantas
                  </p>
                </div>
              </div>

              {/* Right Focal Carrier (16:9 Architectural Facade) */}
              <div className="lg:col-span-7">
                <div className="h-full min-h-[320px] lg:min-h-[480px] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                  <ResilientImage
                    src="/src/assets/images/hero_edificio_fachada_1796947330942.jpg"
                    alt="Fachada contemporânea do Edifício Vértice em pedra natural e esquadrias bronze nos Jardins"
                    fallbackTitle="Edifício Vértice — Fachada Principal"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column Architectural Facts Strip */}
            <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {HERO_FACTS.map((fact) => (
                <div key={fact.label}>
                  <p className="font-mono text-xl lg:text-2xl font-medium tracking-tight text-slate-900 tabular-nums">
                    {fact.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">{fact.label}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{fact.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Projeto & Arquitetura */}
        <section id="projeto" className="py-20 lg:py-28 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-slate-500">
                  Concepção Arquitetônica <span aria-hidden="true">·</span> Torre Única
                </p>
                <h2 className="mt-3 font-display text-3xl lg:text-5xl font-medium tracking-tight text-slate-900 text-balance">
                  Espaços desenhados pela proporção, não pelo excesso.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-600">
                  Com apenas duas unidades por pavimento e orientação solar privilegiada, o Edifício
                  Vértice combina privacidade residencial com engenharia construtiva de alto
                  desempenho.
                </p>

                <div className="mt-10 divide-y divide-slate-200 border-t border-b border-slate-200">
                  {ARCHITECTURAL_PILLARS.map((pillar) => (
                    <div key={pillar.index} className="py-5">
                      <h3 className="text-base font-semibold text-slate-900">
                        <span className="font-mono text-sm text-[#0F4C5C] mr-2">
                          {pillar.index}
                        </span>
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interior Photography Pair */}
              <div className="lg:col-span-7 space-y-6">
                <figure className="rounded-lg overflow-hidden border border-slate-200 bg-white">
                  <div className="aspect-[16/9] overflow-hidden">
                    <ResilientImage
                      src="/src/assets/images/living_apartamento_amplo_1796947330186.jpg"
                      alt="Living amplo com piso em carvalho europeu e abertura total para o terraço gourmet"
                      fallbackTitle="Living Integrado ao Terraço"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 border-t border-slate-100">
                    <span className="font-medium text-slate-900">
                      Living e Terraço Nivelado — Unidade Decorada 142 m²
                    </span>
                    <span className="font-mono tabular-nums text-slate-500">
                      Pé-direito livre 2,95 m
                    </span>
                  </figcaption>
                </figure>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                  <figure className="rounded-lg overflow-hidden border border-slate-200 bg-white">
                    <div className="aspect-[4/3] overflow-hidden">
                      <ResilientImage
                        src="/src/assets/images/suite_master_moderna_1796947331075.jpg"
                        alt="Suíte master iluminada com painel de nogueira natural e cortinas piso-teto"
                        fallbackTitle="Suíte Master"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="px-5 py-3.5 text-xs text-slate-600 border-t border-slate-100">
                      Suíte principal com persiana blackout automatizada
                    </figcaption>
                  </figure>

                  <div className="rounded-lg border border-slate-200 bg-white p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Memorial de Acabamentos
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-medium text-slate-900">
                        Materiais naturais e durabilidade comprovada
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        Infraestrutura completa para ar-condicionado VRF, aquecimento central de
                        água por energia solar e gerador atendendo 100% das áreas comuns e
                        elevadores.
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-100">
                      <a
                        href={INTEREST_FORM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C5C] hover:text-[#0B3A47] transition-colors whitespace-nowrap"
                      >
                        <span>Tenho interesse</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Plantas & Tipologias */}
        <section id="plantas" className="py-20 lg:py-28 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Tipologias Disponíveis <span aria-hidden="true">·</span> 36 Unidades Totais
                </p>
                <h2 className="mt-2 font-display text-3xl lg:text-5xl font-medium tracking-tight text-slate-900 text-balance">
                  Escolha a planta ideal para o seu momento.
                </h2>
              </div>

              {/* Interactive Typology Tabs */}
              <div
                role="tablist"
                aria-label="Selecionar tipologia de apartamento"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start lg:self-auto"
              >
                {APARTMENT_TYPOLOGIES.map((typology) => {
                  const isActive = typology.id === activeTypology.id;
                  return (
                    <button
                      key={typology.id}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedId(typology.id)}
                      className={`px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C] ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {typology.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Typology Detail Grid */}
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left: Architectural Floor Plan Diagram + Room Dimensions */}
              <div className="lg:col-span-7 space-y-6">
                <FloorPlanSchematic typologyId={activeTypology.id} />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {activeTypology.rooms.map((room) => (
                    <div
                      key={room.name}
                      className="p-4 bg-[#F6F7F8] border border-slate-200 rounded-md"
                    >
                      <p className="text-xs font-medium text-slate-600">{room.name}</p>
                      <p className="mt-1 font-mono text-sm font-medium text-slate-900 tabular-nums">
                        {room.dimensions}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Tabular Specs + Highlights + Tenho interesse CTA */}
              <div className="lg:col-span-5 bg-[#F6F7F8] border border-slate-200 rounded-lg p-6 lg:p-8">
                <p className="text-xs font-medium text-slate-500">{activeTypology.availability}</p>
                <h3 className="mt-2 font-display text-2xl lg:text-3xl font-medium text-slate-900">
                  {activeTypology.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{activeTypology.subtitle}</p>

                <div className="mt-6 pt-5 border-t border-slate-200 flex items-baseline justify-between gap-4">
                  <span className="text-xs font-medium text-slate-500">Valor a partir de</span>
                  <span className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                    {activeTypology.priceFrom}
                  </span>
                </div>

                {/* Spec Table */}
                <dl className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-slate-600">Área privativa total</dt>
                    <dd className="font-mono font-medium text-slate-900 tabular-nums">
                      {activeTypology.area}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-slate-600">Terraço gourmet</dt>
                    <dd className="font-mono font-medium text-slate-900 tabular-nums">
                      {activeTypology.terraceArea}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-slate-600">Dormitórios</dt>
                    <dd className="font-medium text-slate-900">{activeTypology.suites}</dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-slate-600">Garagem</dt>
                    <dd className="font-medium text-slate-900">{activeTypology.parking}</dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-slate-600">Insolação</dt>
                    <dd className="font-medium text-slate-900">{activeTypology.sunOrientation}</dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-slate-600">Condomínio estimado</dt>
                    <dd className="font-mono font-medium text-slate-900 tabular-nums">
                      {activeTypology.condoEstimate}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2.5">
                  {activeTypology.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check
                        className="w-4 h-4 text-[#0F4C5C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <a
                    href={INTEREST_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] bg-[#0F4C5C] hover:bg-[#0B3A47] text-white text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
                  >
                    <span>Tenho interesse</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                  <p className="mt-2.5 text-center text-xs text-slate-500">
                    Condições de pagamento direto com a construtora ou financiamento bancário
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Lazer & Bem-Estar (Asymmetric Bento Grid) */}
        <section id="lazer" className="py-20 lg:py-28 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-slate-500">
                Áreas Comuns <span aria-hidden="true">·</span> 24º Andar &amp; Térreo
              </p>
              <h2 className="mt-2 font-display text-3xl lg:text-5xl font-medium tracking-tight text-slate-900 text-balance">
                Lazer suspenso com privacidade de clube particular.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Marquee Bento Card (col-span-2) */}
              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
                <div className="aspect-[16/9] overflow-hidden">
                  <ResilientImage
                    src="/src/assets/images/piscina_rooftop_lazer_1796947330430.jpg"
                    alt="Piscina aquecida de borda infinita no rooftop do Edifício Vértice ao entardecer"
                    fallbackTitle="Piscina Borda Infinita — Rooftop"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 lg:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Piscina Climatizada de Borda Infinita
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Raia de 20 metros no 24º pavimento, deck em pedra basalto e solarium com vista
                      livre para o horizonte paulistano.
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                    24º Pavimento
                  </span>
                </div>
              </div>

              {/* Gourmet Card */}
              <div className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src="/src/assets/images/espaco_gourmet_terrace_1796947330762.jpg"
                    alt="Salão gourmet privativo com ilha em mármore e vista para a arborização externa"
                    fallbackTitle="Salão Gourmet Privativo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Salão Gourmet &amp; Adega Climatizada
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Cozinha profissional equipada para recepções até 28 convidados, integrada a
                      terraço arborizado e adega com nichos individuais.
                    </p>
                  </div>
                  <p className="mt-4 pt-4 border-t border-slate-100 font-mono text-xs text-slate-500">
                    Térreo Elevado · 140 m²
                  </p>
                </div>
              </div>

              {/* Secondary Typographic Bento Cards */}
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <p className="font-mono text-xs text-[#0F4C5C]">01 · Saúde</p>
                <h3 className="mt-2 text-base font-semibold text-slate-900">
                  Academia &amp; Estúdio de Pilates
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Equipamentos Technogym de última geração, sala separada para treinamento funcional
                  e vista panorâmica.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <p className="font-mono text-xs text-[#0F4C5C]">02 · Trabalho</p>
                <h3 className="mt-2 text-base font-semibold text-slate-900">
                  Coworking e Cabines Acústicas
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Duas salas de reunião reserváveis e estações individuais com fibra óptica
                  dedicada e entrada independente.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <p className="font-mono text-xs text-[#0F4C5C]">03 · Bem-Estar</p>
                <h3 className="mt-2 text-base font-semibold text-slate-900">
                  Sauna Seca, Spa &amp; Pet Place
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Área de descanso reservada com ducha escocesa, além de espaço pet gramado e
                  estação de banho no subsolo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Localização & Prova Social */}
        <section id="localizacao" className="py-20 lg:py-28 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Neighborhood Proximity Table */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <MapPin className="w-4 h-4 text-[#0F4C5C]" aria-hidden="true" />
                  <span>Alameda Itu, 840 · Jardins · São Paulo</span>
                </div>
                <h2 className="mt-3 font-display text-3xl lg:text-5xl font-medium tracking-tight text-slate-900 text-balance">
                  Mobilidade a pé no quadrilátero mais valorizado da cidade.
                </h2>

                <div className="mt-8 border-t border-b border-slate-200 divide-y divide-slate-200">
                  {NEIGHBORHOOD_PROXIMITY.map((item) => (
                    <div
                      key={item.place}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{item.place}</p>
                        <p className="text-xs text-slate-500">{item.category}</p>
                      </div>
                      <p className="font-mono text-sm text-slate-800 tabular-nums">
                        {item.distance}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Attributable Buyer Testimonial & Proof */}
              <div className="lg:col-span-5 bg-[#F6F7F8] border border-slate-200 rounded-lg p-8">
                <p className="text-xs font-medium text-slate-500">
                  Histórico da Incorporadora <span aria-hidden="true">·</span> 14 Entregas no Prazo
                </p>
                <blockquote className="mt-5 font-display text-2xl leading-snug font-medium text-slate-900">
                  “Buscávamos um apartamento com planta inteligente que não desperdiçasse área em
                  corredores. A integração entre o living e a varanda no projeto nos deu exatamente a
                  amplitude de uma casa.”
                </blockquote>
                <div className="mt-6 pt-5 border-t border-slate-200">
                  <p className="text-sm font-semibold text-slate-900">
                    Marcelo &amp; Camila Albuquerque
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Compradores da Unidade 141 · Diretor Financeiro e Arquiteta
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 gap-6">
                  <div>
                    <p className="font-mono text-2xl font-medium text-slate-900 tabular-nums">
                      72%
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      das unidades já comercializadas em pré-lançamento
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-medium text-slate-900 tabular-nums">
                      100%
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      de aprovação em vistoria estrutural de etapa
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Conversão Final */}
        <section className="py-20 lg:py-24 bg-[#0F172A] text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
            <p className="text-xs font-medium tracking-wide text-slate-300">
              Atendimento Personalizado <span aria-hidden="true">·</span> Estande na Alameda Itu
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white text-balance">
              Receba o livro de plantas, tabela de valores e agende uma visita privativa.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300 max-w-2xl mx-auto">
              Preencha seu interesse em menos de um minuto. Nossa equipe entrará em contato com a
              disponibilidade atualizada por andar e condições comerciais exclusivas.
            </p>

            <div className="mt-9 flex justify-center">
              <a
                href={INTEREST_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 min-h-[52px] bg-[#0F4C5C] hover:bg-[#146479] text-white text-base font-semibold rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>Tenho interesse</span>
                <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl font-semibold text-slate-900">Edifício Vértice</p>
            <p className="mt-1 text-xs text-slate-500">
              Alameda Itu, 840 · Jardins, São Paulo · Incorporação registrada sob R.04/148.290
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <a href="#projeto" className="hover:text-slate-900 transition-colors">
              Projeto
            </a>
            <a href="#plantas" className="hover:text-slate-900 transition-colors">
              Plantas
            </a>
            <a href="#lazer" className="hover:text-slate-900 transition-colors">
              Lazer
            </a>
            <a href="#localizacao" className="hover:text-slate-900 transition-colors">
              Localização
            </a>
            <a
              href={INTEREST_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0F4C5C] font-semibold hover:underline underline-offset-4"
            >
              Tenho interesse
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
