import React from 'react'

// --- ÍCONES (Mantidos e estilizados) ---
const IconUsers = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
    <path fillRule="evenodd" d="M8.25 6.75a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zM15.75 9.75a3 3 0 116 0 3 3 0 01-6 0zM2.25 9.75a3 3 0 116 0 3 3 0 01-6 0zM6.31 15.117A6.745 6.745 0 0112 12a6.745 6.745 0 016.709 7.498.75.75 0 01-.372.568A12.696 12.696 0 0112 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 01-.372-.568 6.787 6.787 0 011.019-4.38z" clipRule="evenodd" />
    <path d="M5.082 14.254a6.029 6.029 0 00-3.832-.754.75.75 0 00-.5.64 11.168 11.168 0 002.815 6.134.75.75 0 001.272-1.012 4.47 4.47 0 01.245-5.008zM18.918 14.254a6.029 6.029 0 013.832-.754.75.75 0 01.5.64 11.168 11.168 0 01-2.815 6.134.75.75 0 01-1.272-1.012 4.47 4.47 0 00-.245-5.008z" />
  </svg>
)

const IconActivity = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
  </svg>
)

// --- NOVA VISUALIZAÇÃO GRÁFICA (Vertical Tech DNA) ---
const VerticalDnaVisual = () => (
  <svg className="w-full h-full" viewBox="0 0 400 600" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dnaGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3A7BD5" stopOpacity="0" />
        <stop offset="50%" stopColor="#2e7c80" />
        <stop offset="100%" stopColor="#3A7BD5" stopOpacity="0" />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Background Grid Pattern Sutil */}
    <pattern id="smallGrid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.5" />
    </pattern>
    <rect width="100%" height="100%" fill="url(#smallGrid)" opacity="0.3" />

    {/* DNA Strand 1 */}
    <path
      d="M120,0 Q280,150 120,300 T120,600"
      stroke="url(#dnaGradient)"
      strokeWidth="4"
      fill="none"
      opacity="0.6"
    />

    {/* DNA Strand 2 */}
    <path
      d="M280,0 Q120,150 280,300 T280,600"
      stroke="url(#dnaGradient)"
      strokeWidth="4"
      fill="none"
      opacity="0.6"
    />

    {/* Connecting Lines (Base Pairs) - Animated */}
    {Array.from({ length: 12 }).map((_, i) => (
      <g key={i} opacity="0.4">
        <line
          x1="120" y1={50 + i * 50}
          x2="280" y2={50 + i * 50}
          stroke="#2e7c80"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle cx="120" cy={50 + i * 50} r="3" fill="#3A7BD5">
          <animate attributeName="r" values="3;5;3" dur={`${2 + i * 0.2}s`} repeatCount="indefinite" />
        </circle>
        <circle cx="280" cy={50 + i * 50} r="3" fill="#2e7c80">
          <animate attributeName="r" values="3;5;3" dur={`${2 + i * 0.2}s`} repeatCount="indefinite" />
        </circle>
      </g>
    ))}

    {/* Floating Data Nodes */}
    <circle cx="200" cy="150" r="40" fill="#3A7BD5" opacity="0.05">
      <animate attributeName="r" values="40;50;40" dur="4s" repeatCount="indefinite" />
    </circle>
    <circle cx="200" cy="450" r="60" fill="#2e7c80" opacity="0.05">
      <animate attributeName="r" values="60;70;60" dur="6s" repeatCount="indefinite" />
    </circle>

  </svg>
)

const About = () => {
  return (
    <section id="about" className="flexCenter flex-col overflow-hidden bg-white py-20 lg:py-32 relative">

      {/* Background Decorativo Global */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-blue-50 to-transparent opacity-60 z-0"></div>

      <div className="max-container padding-container relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          {/* 1. LADO ESQUERDO: TEXTO (Agora com mais respiro) */}
          <div className="flex flex-1 flex-col gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 border border-blue-100">
                  <span className="h-2 w-2 rounded-full bg-[#2e7c80] animate-pulse"></span>
                </span>
                <p className="uppercase text-xs font-bold text-[#2e7c80] tracking-[0.2em]">
                  Who We Are
                </p>
              </div>

              <h2 className="bold-40 lg:text-6xl text-[#0F2A44] leading-[1.1]">
                Pioneering <br />
                <span className="relative">
                  Personalized
                  <span className="absolute bottom-2 left-0 w-full h-3 bg-[#2e7c80]/10 -z-10 skew-x-12"></span>
                </span> <br />
                Medicine
              </h2>
            </div>

            <div className="flex flex-col gap-6 text-gray-500 regular-16 lg:text-lg leading-relaxed max-w-xl">
              <p>
                Pharma.omics was born from the desire to deliver the most effective pharmacological treatment tailored to each individual patient.
                We move beyond the "one-size-fits-all" approach by considering the intrinsic biological characteristics of every person.
              </p>
              <p>
                We are a research and innovation-driven startup combining <strong className="text-[#0F2A44]">pharmacogenomics</strong>, <strong className="text-[#0F2A44]">bioinformatics</strong>, and <strong className="text-[#0F2A44]">machine learning</strong>.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              {/* Troque <button> por <a> */}
              <a
                href="/"
                className="px-8 py-4 rounded-full bg-[#0F2A44] text-white font-semibold hover:bg-[#2e7c80] transition-colors shadow-lg shadow-blue-900/10 cursor-pointer flex items-center justify-center"
              >
                Read our story
              </a>
            </div>
          </div>

          {/* 2. LADO DIREITO: VISUAL ESTRUTURADO (Não mais um bloco gigante) */}
          <div className="flex flex-1 w-full relative h-[600px] flexCenter">

            {/* O Elemento Gráfico (DNA Vertical) */}
            <div className="absolute inset-0 z-0 opacity-80">
              <VerticalDnaVisual />
            </div>

            {/* CARD 1: Dados do Paciente (Topo Esquerda) */}
            <div className="absolute top-[10%] left-0 lg:left-[-20px] bg-white p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-gray-100 flex items-center gap-4 animate-[float_6s_ease-in-out_infinite]">
              <div className="h-12 w-12 rounded-xl bg-[#0F2A44] flexCenter text-white">
                <IconUsers />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Precision</p>
                <p className="text-2xl font-bold text-[#0F2A44]">99%</p>
                <p className="text-xs text-gray-400">Variant Detection</p>
              </div>
            </div>

            {/* CARD 2: Precisão (Baixo Direita) */}
            <div className="absolute bottom-[15%] right-0 lg:right-10 bg-white p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-gray-100 flex items-center gap-4 animate-[float_6s_ease-in-out_infinite_1s]">
              <div className="h-12 w-12 rounded-xl bg-[#2e7c80] flexCenter text-white">
                <IconActivity />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Accuracy</p>
                <p className="text-2xl font-bold text-[#2e7c80]">99.9%</p>
                <p className="text-xs text-gray-400">Clinical Precision</p>
              </div>
            </div>

            {/* Círculo Central Decorativo (Foco) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-[#3A7BD5]/20 rounded-full flexCenter z-[-1]">
              <div className="w-48 h-48 bg-[#3A7BD5]/5 rounded-full blur-xl"></div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default About