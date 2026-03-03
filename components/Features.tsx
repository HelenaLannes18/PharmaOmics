import React from 'react'

// --- ÍCONES SVG EXCLUSIVOS (Tema Médico/Tech) ---
const IconDNA = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23-.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
  </svg>
)

const IconBrainCircuit = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
  </svg>
)

const IconAlert = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
  </svg>
)

const IconDatabase = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
  </svg>
)

// --- DADOS DO FEATURE ---
const FEATURES_DATA = [
  {
    title: 'Genomic Integration',
    icon: <IconDNA />,
    description: 'Direct ingestion of VCF files to identify specific variants (e.g., CYP2C9, VKORC1) essential for pharmacogenomics.',
    color: 'bg-[#3A7BD5]' // Azul Bright
  },
  {
    title: 'AI-Powered Logic',
    icon: <IconBrainCircuit />,
    description: 'Proprietary algorithms that cross-reference patient genotype with PharmGKB guidelines to predict drug response.',
    color: 'bg-[#2e7c80]' // Teal
  },
  {
    title: 'Actionable Alerts',
    icon: <IconAlert />,
    description: 'Real-time dosage recommendations delivered directly to the physician’s workflow, reducing adverse event risks.',
    color: 'bg-[#D97706]' // Laranja (Alert)
  },
  {
    title: 'Secure Health Data',
    icon: <IconDatabase />,
    description: 'Enterprise-grade security compliant with healthcare standards for storing and processing sensitive patient data.',
    color: 'bg-[#0F2A44]' // Navy
  },
]

const Features = () => {
  return (
    <section id="features" className="flex-col flexCenter overflow-hidden bg-white py-24 relative">

      {/* Background Grid Pattern Sutil */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="max-container padding-container relative w-full flex flex-col lg:flex-row gap-16 lg:gap-20 items-center z-10">

        {/* ESQUERDA: MOCKUP DA INTERFACE MÉDICA */}
        <div className="flex flex-1 w-full justify-center lg:justify-start relative">

          {/* Blob de fundo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-gradient-to-tr from-[#3A7BD5] via-[#2e7c80] to-teal-100 rounded-full blur-[90px] opacity-25"></div>

          {/* O "Device" / Dashboard Card Principal */}
          <div className="relative z-10 w-full max-w-[400px] bg-white rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500 ease-out">

            {/* Header do App */}
            <div className="bg-[#0F2A44] p-6 flex justify-between items-center relative overflow-hidden">
              {/* Brilho decorativo no header */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-white opacity-5 rounded-full blur-xl transform translate-x-1/2 -translate-y-1/2"></div>

              <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-inner">JD</div>
                <div>
                  <p className="text-white text-sm font-semibold tracking-wide">John Doe</p>
                  <p className="text-gray-400 text-[10px] uppercase tracking-wider">ID: #8493-A</p>
                </div>
              </div>
              <div className="px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-[10px] text-green-400 font-bold tracking-wider relative z-10">
                ACTIVE
              </div>
            </div>

            {/* Corpo do App */}
            <div className="p-6 bg-white">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mb-4">Prescription Analysis</p>

              {/* Alerta de Droga */}
              <div className="bg-red-50/80 border-l-4 border-red-500 p-4 rounded-r-xl mb-6 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-[#991B1B] font-bold flex items-center gap-2 text-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    Warfarin Sensitivity
                  </h4>
                </div>
                <p className="text-xs text-red-800 leading-relaxed font-medium">
                  Patient carries <strong className="text-red-900 bg-red-100 px-1 rounded">CYP2C9*2</strong> variant. Metabolism is reduced.
                </p>
              </div>

              {/* Recomendação */}
              <div className="space-y-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                <div className="flex justify-between items-center border-b border-gray-200 pb-3 border-dashed">
                  <span className="text-gray-500 text-sm font-medium">Current Dose</span>
                  <span className="font-semibold text-gray-400 line-through decoration-red-400 decoration-2">5.0 mg</span>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <span className="text-[#2e7c80] font-bold text-sm">Recommended</span>
                  <span className="font-bold text-white bg-[#2e7c80] px-3 py-1.5 rounded-lg shadow-lg shadow-[#2e7c80]/20 text-sm">3.5 mg</span>
                </div>
              </div>

              {/* Botão de Ação */}
              <div className="mt-8">
                <button className="w-full py-3.5 rounded-xl bg-[#0F2A44] text-white text-sm font-semibold shadow-xl shadow-blue-900/10 hover:bg-[#1a3b5c] hover:shadow-blue-900/20 active:scale-[0.98] transition-all duration-200">
                  Accept Adjustment
                </button>
              </div>
            </div>
          </div>

          {/* Card Flutuante "Genotype" (Z-20 para ficar na frente) */}
          <div className="absolute -bottom-8 -right-4 lg:-right-12 z-20 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-[0_15px_35px_-5px_rgba(0,0,0,0.1)] border border-white/50 animate-float">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#3A7BD5]/10 rounded-xl text-[#3A7BD5]">
                <IconDNA />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Genotype Detected</p>
                <p className="text-[#0F2A44] font-bold text-sm">VKORC1 - 1639G&gt;A</p>
              </div>
            </div>
          </div>
        </div>

        {/* DIREITA: LISTA DE FEATURES */}
        <div className="flex w-full flex-col lg:w-[55%]">
          <div className='relative mb-10'>
            <span className="inline-block py-1 px-3 rounded-lg bg-blue-50 border border-blue-100 text-[#0F2A44] text-xs font-bold uppercase tracking-widest mb-4">
              Platform Capabilities
            </span>
            <h2 className="bold-40 lg:bold-64 text-[#0F2A44] leading-tight">
              Designed for <br />
              <span className="text-[#2e7c80] relative">
                Clinical Precision.
                {/* Sublinhado decorativo */}
                <span className="absolute bottom-2 left-0 w-full h-3 bg-[#2e7c80]/10 -z-10 rounded-full"></span>
              </span>
            </h2>
          </div>

          <ul className="grid gap-6 md:grid-cols-2">
            {FEATURES_DATA.map((feature) => (
              <FeatureItem
                key={feature.title}
                title={feature.title}
                icon={feature.icon}
                description={feature.description}
                color={feature.color}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

// --- SUB-COMPONENTE MELHORADO (Hover Premium) ---
type FeatureItemProps = {
  title: string;
  icon: React.ReactNode;
  description: string;
  color: string;
}

const FeatureItem = ({ title, icon, description, color }: FeatureItemProps) => {
  return (
    // Alterações: 
    // 1. bg-white (sempre branco)
    // 2. border-transparent -> hover:border-blue-100 (borda sutil no hover)
    // 3. hover:shadow-xl (sombra forte no hover para levantar)
    // 4. hover:-translate-y-1 (movimento físico para cima)
    <li className="flex w-full flex-1 flex-col items-start group p-6 rounded-3xl bg-white border border-transparent hover:border-blue-100 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-all duration-300 ease-out">

      {/* Icon Container: Roda um pouco e aumenta no hover */}
      <div className={`rounded-2xl p-4 ${color} shadow-md group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg transition-all duration-300 ease-out text-white`}>
        {icon}
      </div>

      <h2 className="bold-20 lg:text-2xl mt-6 capitalize text-[#0F2A44] group-hover:text-[#2e7c80] transition-colors duration-300">
        {title}
      </h2>

      <p className="regular-16 mt-3 text-gray-500 leading-relaxed group-hover:text-gray-600">
        {description}
      </p>
    </li>
  )
}

export default Features