import Image from "next/image";
import React from "react";

// --- ÍCONES SVG ---
const IconPill = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
  </svg>
)

const IconBrain = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
  </svg>
)

const IconActivity = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-green-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
  </svg>
)


// --- SUB-COMPONENTE: CARD DO CASO CLÍNICO ---
interface CaseCardProps {
  gradientFrom: string;
  gradientTo: string;
  title: string;
  subtitle: string;
  stat: string;
  icon: React.ReactNode;
  bgImage?: string; // Opcional: URL de imagem de fundo para textura
}

const CaseCard = ({ gradientFrom, gradientTo, title, subtitle, stat, icon, bgImage }: CaseCardProps) => {
  return (
    <div className={`h-full w-full min-w-[320px] lg:min-w-[1100px] relative rounded-3xl lg:rounded-5xl overflow-hidden group shadow-2xl transition-all duration-500 hover:shadow-3xl hover:-translate-y-1`}>

      {/* Background Animado */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradientFrom} ${gradientTo} opacity-90 transition-all duration-700 group-hover:scale-105`}></div>

      {/* Padrão de Fundo (Opcional - Textura) */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      {/* Círculos Decorativos */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-white opacity-10 rounded-full blur-[80px] group-hover:opacity-20 transition-opacity duration-500"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-black opacity-10 rounded-full blur-[80px]"></div>

      <div className="flex h-full flex-col items-start justify-between p-8 lg:px-16 lg:py-12 relative z-10">

        {/* Header do Card */}
        <div className="flex items-start gap-6">
          <div className="rounded-2xl bg-white/10 backdrop-blur-md p-4 border border-white/20 shadow-lg group-hover:bg-white/20 transition-colors duration-300">
            {icon}
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="bold-32 text-white leading-tight drop-shadow-sm">{title}</h4>
            <p className="regular-16 text-blue-50/90 font-light tracking-wide">{subtitle}</p>
          </div>
        </div>

        {/* Footer do Card */}
        <div className="flex items-center gap-8 w-full border-t border-white/10 pt-8 mt-8">
          <div className="flex flex-col gap-2">
            <p className="text-xs text-blue-100 font-bold uppercase tracking-widest">Impact</p>
            <div className="flex items-center gap-3">
              <p className="bold-24 text-white">{stat}</p>
              <IconActivity />
            </div>
          </div>

          <div className="flex -space-x-3 ml-auto">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-10 w-10 rounded-full border-2 border-white/30 bg-white/20 backdrop-blur-sm flexCenter text-xs font-bold text-white shadow-sm">
                {i}
              </div>
            ))}
            <div className="h-10 w-10 rounded-full border-2 border-white/30 bg-[#0F2A44] flexCenter text-xs font-bold text-white shadow-sm">
              +
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const ClinicalCases = () => {
  return (
    <section id="clinacalcases" className="2xl:max-container relative flex flex-col py-10 lg:mb-10 lg:py-20 xl:mb-20 bg-white overflow-hidden">

      {/* Título da Seção (Novo) */}
      <div className="padding-container max-container mb-12">
        <p className="uppercase regular-14 font-bold text-[#2e7c80] tracking-widest mb-2">Proven Results</p>
        <h2 className="bold-40 lg:bold-64 text-[#0F2A44]">Clinical Applications</h2>
      </div>

      {/* 1. SCROLL HORIZONTAL DE CASOS */}
      <div className="hide-scrollbar flex h-[400px] w-full items-start justify-start gap-8 overflow-x-auto px-6 lg:px-20 lg:h-[500px] xl:h-[600px] pb-10">

        {/* Caso 1: Cardiologia */}
        <CaseCard
          gradientFrom="from-blue-600"
          gradientTo="to-indigo-900"
          title="Cardiology: Warfarin"
          subtitle="Precision Dosing for Anticoagulants"
          stat="15k+ Patients Optimized"
          icon={<IconPill />}
        />

        {/* Caso 2: Saúde Mental */}
        <CaseCard
          gradientFrom="from-teal-600"
          gradientTo="to-emerald-900"
          title="Mental Health: SSRIs"
          subtitle="Reducing Trial & Error in Depression"
          stat="8k+ Therapies Matched"
          icon={<IconBrain />}
        />

        {/* Caso 3: Oncologia (Exemplo Adicional para mostrar scroll) */}
        <CaseCard
          gradientFrom="from-rose-600"
          gradientTo="to-purple-900"
          title="Oncology: Toxicity"
          subtitle="Predicting Adverse Reactions in Chemo"
          stat="95% Risk Detection"
          icon={<IconPill />} // Pode trocar ícone depois
        />
      </div>

      {/* 2. CAIXA DE TEXTO SOBREPOSTA (Uncertainty) */}
      <div className="flexEnd mt-10 px-6 lg:-mt-40 lg:mr-20 relative z-20">
        <div className="bg-[#0F2A44]/95 backdrop-blur-xl p-10 lg:max-w-[500px] xl:max-w-[700px] rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(15,42,68,0.5)] border border-white/10 relative overflow-hidden group">

          {/* Brilho de Fundo Interativo */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#3A7BD5] rounded-full blur-[120px] opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>

          <div className="relative z-10">
            <div className="w-12 h-1 bg-[#2e7c80] mb-6 rounded-full"></div>

            <h2 className="regular-24 md:regular-40 capitalize text-white leading-tight mb-6">
              <strong>Uncertainty</strong> in Clinical Decisions?
            </h2>

            <p className="regular-16 text-gray-300 leading-relaxed mb-8">
              Prescribing complex medications often feels like navigating without a map. Adverse reactions and lack of efficacy are major risks.
              <br /><br />
              <span className="text-white font-bold">Pharma.omics</span> provides the biological compass you need—transforming genetic data into clear, safe clinical pathways.
            </p>

            <a href="/methodology" className="flex items-center gap-2 text-[#3A7BD5] font-bold hover:text-white transition-colors group-hover:translate-x-2 duration-300">
              Discover our methodology
              <span className="text-xl">→</span>
            </a>
          </div>

          {/* Elemento Decorativo (Círculos concêntricos) */}
          <div className="absolute bottom-[-50px] right-[-50px] opacity-5">
            <svg width="200" height="200" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="90" stroke="white" strokeWidth="2" fill="none" />
              <circle cx="100" cy="100" r="60" stroke="white" strokeWidth="2" fill="none" />
              <circle cx="100" cy="100" r="30" stroke="white" strokeWidth="2" fill="none" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ClinicalCases