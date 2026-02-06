import Image from 'next/image'
import Button from './Button'

// --- ÍCONES SVG ---
const IconDna = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23-.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
  </svg>
)

const IconCheckCircle = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#2e7c80]">
    <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
  </svg>
)

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-20 lg:pt-20 lg:pb-32">

      {/* Background Decorativo (Grid e Glow) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-gradient-to-br from-blue-50 via-teal-50/50 to-transparent rounded-full blur-[100px] opacity-70 pointer-events-none"></div>

      <div className="max-container padding-container relative z-10 w-full flex flex-col lg:flex-row items-center gap-16 lg:gap-20">

        {/* LADO ESQUERDO: TEXTO E CTA */}
        <div className="flex flex-1 flex-col justify-center text-center lg:text-left">

          {/* Badge Animado */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-full shadow-sm mb-8 mx-auto lg:mx-0 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2e7c80] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2e7c80]"></span>
            </span>
            <p className="text-xs font-bold text-[#0F2A44] uppercase tracking-widest">
              Pharmacogenomics AI
            </p>
          </div>

          <h1 className="bold-52 lg:text-[5rem] lg:leading-[1.1] text-[#0F2A44] mb-6 tracking-tight">
            Precision Medicine <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2e7c80] via-[#3A7BD5] to-[#2e7c80] bg-[length:200%_auto] animate-gradient">
              Starts Here.
            </span>
          </h1>

          <p className="regular-18 text-gray-500 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            Pharma.omics combines multi-omics data, AI, and clinical insights to deliver safer, personalized treatment plans. <span className="text-[#0F2A44] font-medium">Prevent adverse reactions</span> and optimize dosing with confidence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">

            {/* Botão Request Demo com Link Mailto */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#2e7c80] to-[#3A7BD5] rounded-full blur opacity-30 group-hover:opacity-60 transition duration-200"></div>

              <a
                href="mailto:pharmaomics@gmail.com?subject=Demo%20Request%20-%20Pharma.omics&body=Hello,%20I%20would%20like%20to%20request%20a%20demo%20of%20the%20Pharma.omics%20platform."
                className="relative w-full sm:w-auto px-8 py-4 bg-[#0F2A44] rounded-full text-white font-bold hover:bg-[#1a3b5c] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Request Demo
              </a>
            </div>


          </div>


        </div>

        {/* LADO DIREITO: CARD FLUTUANTE 3D */}
        <div className="relative flex flex-1 items-center justify-center w-full min-h-[500px]">

          {/* Círculo de Fundo (Aura) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#3A7BD5]/20 to-[#2e7c80]/20 rounded-full blur-[60px] animate-pulse-slow"></div>

          {/* Card Principal (Com efeito Glassmorphism e Tilt) */}
          <div className="relative z-20 w-[320px] bg-[#0F2A44]/95 backdrop-blur-md rounded-[2.5rem] p-8 shadow-2xl shadow-blue-900/50 border border-white/10 transform transition-transform hover:scale-[1.02] hover:-rotate-1 duration-500">

            {/* Brilho no topo */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none rounded-t-[2.5rem]"></div>

            {/* Header */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-xs font-bold text-[#3A7BD5] uppercase tracking-widest mb-1">Patient Analysis</p>
                <h3 className="text-2xl font-bold text-white">ID: #8493-A</h3>
              </div>
              <div className="p-3 bg-white/10 rounded-2xl text-white backdrop-blur-sm border border-white/5">
                <IconDna />
              </div>
            </div>

            {/* Gráfico de Barra (Metabolic Rate) */}
            <div className="mb-8">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Metabolic Rate</span>
                <span className="text-red-400 font-bold bg-red-400/10 px-2 py-0.5 rounded">Slow (CYP2C9*2)</span>
              </div>
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden p-[2px]">
                <div className="h-full w-[30%] bg-gradient-to-r from-red-500 to-red-400 rounded-full shadow-[0_0_10px_rgba(248,113,113,0.5)] relative">
                  <div className="absolute right-0 top-0 h-full w-2 bg-white/50 animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Recomendação (Card Interno) */}
            <div className="bg-white/10 rounded-2xl p-5 border border-white/5 flex items-center justify-between group cursor-pointer hover:bg-white/15 transition-colors">
              <div>
                <p className="text-xs text-gray-400 mb-1">Recommended Dose</p>
                <p className="text-3xl font-bold text-[#2e7c80]">3.5 mg</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-[#2e7c80] flex items-center justify-center text-white shadow-lg shadow-teal-900/50 group-hover:scale-110 transition-transform">
                <IconCheckCircle />
              </div>
            </div>
          </div>

          {/* Cards Flutuantes Secundários (Decorativos) */}
          <div className="absolute top-[20%] right-[10%] w-40 p-4 bg-white rounded-2xl shadow-xl shadow-gray-200/50 animate-[float_4s_ease-in-out_infinite_1s] z-30">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <p className="text-[10px] font-bold text-gray-400 uppercase">Status</p>
            </div>
            <p className="font-bold text-[#0F2A44]">Optimized</p>
          </div>

          <div className="absolute bottom-[15%] left-[5%] w-48 p-4 bg-white rounded-2xl shadow-xl shadow-gray-200/50 animate-[float_5s_ease-in-out_infinite] z-10 opacity-90">
            <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Risk Reduction</p>
            <div className="flex items-end gap-2">
              <p className="text-xl font-bold text-[#0F2A44]">-95%</p>
              <p className="text-xs text-green-500 font-bold mb-1">↓ Adverse Events</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero