import React from 'react'

// --- ÍCONES SVG ---
const IconApple = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" fill="currentColor" className="w-6 h-6">
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-11.4 69.5-34.3z" />
  </svg>
)

const IconAndroid = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor" className="w-6 h-6">
    <path d="M420.55,301.93a24,24,0,1,1,24-24,24,24,0,0,1-24,24m-265.1,0a24,24,0,1,1,24-24,24,24,0,0,1-24,24m273.7-144.48,47.94-83a10,10,0,1,0-17.27-10h0l-48.54,84.07A301.25,301.25,0,0,0,288,135.76c-51.67,0-100,12.56-143.25,32.76l-48.53-84.07a10,10,0,1,0-17.27,10h0l47.94,83C47.09,227.79,0,313.48,0,416H576C576,313.48,528.91,227.79,429.15,157.45Z" />
  </svg>
)

const IconCheck = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
)

const GetApp = () => {
  return (
    // MUDANÇA PRINCIPAL: bg-[#0F2A44] aplicado na SECTION inteira
    <section id="getapp" className="flexCenter w-full flex-col py-20 lg:py-32 bg-[#0F2A44] relative overflow-hidden">

      {/* Background Gradients (Agora globais na seção) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        {/* Luz vinda do topo esquerdo */}
        <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-[#3A7BD5] rounded-full blur-[180px] opacity-10"></div>
        {/* Luz vinda de baixo direito */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-[#2e7c80] rounded-full blur-[180px] opacity-10"></div>

        {/* Grid Pattern Sutil */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] opacity-30"></div>
      </div>

      <div className="max-container padding-container w-full flex flex-col lg:flex-row gap-12 lg:gap-20 items-center relative z-10">

        {/* LADO ESQUERDO: TEXTO */}
        <div className="flex w-full flex-1 flex-col items-start justify-center gap-8 lg:pr-10">
          <div className="inline-block px-3 py-1 rounded-full border border-[#2e7c80]/50 bg-[#2e7c80]/10 backdrop-blur-sm">
            <p className="text-[#2e7c80] text-xs font-bold uppercase tracking-wider">Mobile Companion</p>
          </div>

          <h2 className="bold-40 lg:bold-64 text-white leading-tight">
            Clinical Precision <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3A7BD5] to-[#2e7c80]">
              In Your Pocket.
            </span>
          </h2>

          <p className="regular-16 text-gray-300 max-w-[480px] leading-relaxed">
            Access patient reports, drug interactions, and dosing guidelines instantly. Seamless integration with iOS and Android for real-time decision support.
          </p>

        </div>

        {/* LADO DIREITO: MOCKUP DE CELULAR */}
        <div className="flex flex-1 items-center justify-center lg:justify-end w-full relative">

          {/* Círculo de Destaque atrás do Celular */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-b from-[#3A7BD5]/20 to-transparent rounded-full blur-3xl -z-10"></div>

          {/* O Celular */}
          <div className="relative w-[300px] h-[600px] bg-[#051525] border-[8px] border-[#1a3b5c] rounded-[3rem] shadow-2xl overflow-hidden flex flex-col transform hover:scale-[1.02] transition-transform duration-500">

            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#1a3b5c] rounded-b-xl z-20"></div>

            {/* Tela */}
            <div className="flex-1 bg-gradient-to-b from-[#0F2A44] to-[#051525] p-6 pt-12 relative overflow-hidden">

              {/* Header Interno */}
              <div className="flex justify-between items-center mb-8">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs text-white border border-white/10">JD</div>
                <div className="w-6 h-6 text-white/50"><IconAndroid /></div>
              </div>

              {/* Card de Notificação */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl mb-4 animate-[float_4s_ease-in-out_infinite]">
                <p className="text-[10px] text-[#2e7c80] uppercase font-bold mb-1 tracking-wider">New Alert</p>
                <p className="text-white text-sm font-semibold mb-2">Genotype Interaction Detected</p>
                <div className="flex items-center gap-2">
                  <div className="h-1 w-full bg-gray-700/50 rounded-full overflow-hidden">
                    <div className="h-full w-[70%] bg-gradient-to-r from-red-600 to-red-400"></div>
                  </div>
                  <span className="text-xs text-red-400 font-bold">High</span>
                </div>
              </div>

              {/* Card de Droga */}
              <div className="bg-white p-5 rounded-3xl shadow-lg mt-4 transform translate-x-4 border-l-4 border-[#2e7c80]">
                <div className="flex justify-between mb-2">
                  <h4 className="text-[#0F2A44] font-bold text-lg">Warfarin</h4>
                  <span className="bg-green-100 text-green-700 text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-wide">Safe</span>
                </div>
                <p className="text-gray-500 text-xs mb-4 leading-relaxed">Dosage adjusted based on <strong className="text-[#0F2A44]">VKORC1</strong> variant analysis.</p>
                <div className="flex gap-2">
                  <div className="flex-1 bg-gray-50 py-3 rounded-xl text-center">
                    <p className="text-[10px] text-gray-400 uppercase font-bold">Current</p>
                    <p className="text-gray-400 font-bold line-through decoration-red-400">5mg</p>
                  </div>
                  <div className="flex-1 bg-[#2e7c80]/10 py-3 rounded-xl text-center border border-[#2e7c80]/20">
                    <p className="text-[10px] text-[#2e7c80] uppercase font-bold">New</p>
                    <p className="text-[#2e7c80] font-bold text-lg">3.5mg</p>
                  </div>
                </div>
                <button className="w-full mt-4 bg-[#0F2A44] text-white text-xs py-3 rounded-xl font-bold hover:bg-[#1a3b5c] transition-colors">
                  Approve Adjustment
                </button>
              </div>

              {/* Gráfico Decorativo */}
              <svg className="absolute bottom-0 left-0 w-full opacity-30" viewBox="0 0 100 40" preserveAspectRatio="none">
                <path d="M0 40 Q 25 20 50 30 T 100 10 V 40 H 0 Z" fill="url(#gradient)" />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2e7c80" />
                    <stop offset="100%" stopColor="#3A7BD5" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* Notification Bubble (Sucesso) */}
          <div className="absolute top-[25%] -left-4 lg:-left-12 bg-white p-3 pr-5 rounded-2xl shadow-xl shadow-black/20 flex items-center gap-3 animate-[float_5s_ease-in-out_infinite_1s] z-30 border border-white/50">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30">
              <IconCheck />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Success</p>
              <p className="text-[#0F2A44] text-sm font-bold">Report Sent</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default GetApp