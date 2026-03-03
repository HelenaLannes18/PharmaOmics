import React from 'react'

// --- ÍCONES SVG ---
const IconCheck = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || "w-5 h-5 text-[#2e7c80]"}>
        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
    </svg>
)

const IconShieldCheck = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
    </svg>
)

// ---------------------------------------------------------------------

const Purpose = () => {
    return (
        <section id="purpose" className="relative flexCenter flex-col overflow-hidden py-24 bg-white">

            {/* Background Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-80"></div>

            <div className="padding-container max-container w-full relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* ESQUERDA: Texto e Narrativa */}
                    <div className="flex-1 flex flex-col gap-6">
                        <div>
                            {/* Badge */}
                            <span className="inline-block py-1 px-3 rounded-lg bg-[#FFF7ED] border border-[#D97706]/20 text-[#D97706] text-xs font-bold uppercase tracking-widest mb-4 hover:bg-[#D97706] hover:text-white transition-colors duration-300 cursor-default">
                                Why We Exist
                            </span>
                            <h2 className="bold-40 lg:text-5xl text-[#0F2A44] leading-tight">
                                Delivering precision for <span className="relative whitespace-nowrap group cursor-default">
                                    <span className="relative z-10 group-hover:text-[#2e7c80] transition-colors duration-300">every patient.</span>
                                    {/* Sublinhado */}
                                    <span className="absolute bottom-1 left-0 w-full h-3 bg-[#2e7c80]/20 -z-0 group-hover:h-full group-hover:bg-[#2e7c80]/10 transition-all duration-300 ease-out"></span>
                                </span>
                            </h2>
                        </div>

                        <p className="regular-18 text-[#0F2A44]/70 leading-relaxed">
                            Our purpose is to deliver high-quality, individualized treatment preventing pharmacogenomic risks. We don't just guess; we calculate the optimal path for recovery.
                        </p>

                        {/* Checklist */}
                        <div className="flex flex-col gap-4 mt-2">
                            <ChecklistItem text="Prevent adverse drug reactions" />
                            <ChecklistItem text="Evidence-based clinical insights" />
                            <ChecklistItem text="Determine optimal dose per case" />
                        </div>
                    </div>

                    {/* DIREITA: Elemento Visual "Card Stack" */}
                    <div className="flex-1 w-full flex justify-center lg:justify-end relative perspective-1000">

                        {/* Blob decorativo animado */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#D97706] rounded-full blur-[90px] opacity-10 animate-pulse-slow"></div>

                        {/* Card Principal */}
                        <div className="group relative z-20 w-full max-w-[420px] bg-white rounded-3xl shadow-[0_20px_50px_rgba(15,42,68,0.1)] border border-gray-100 p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(15,42,68,0.15)] animate-float">

                            {/* Efeito de "Scan" ou Brilho */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/0 via-white/40 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 bg-[#0F2A44] rounded-xl text-white shadow-lg shadow-blue-900/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                    <IconShieldCheck className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 font-medium">Treatment Status</p>
                                    <p className="text-xl font-bold text-[#0F2A44]">Optimized</p>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="space-y-6">
                                {/* Stat 1 */}
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <p className="text-sm font-semibold text-gray-500">Risk Reduction</p>
                                        <span className="text-sm font-bold text-[#D97706]">-95%</span>
                                    </div>
                                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                        <div className="h-full w-[95%] bg-[#D97706] rounded-full relative overflow-hidden">
                                            {/* Efeito de shimmer corrigido para usar a config do Tailwind */}
                                            <div className="absolute top-0 left-0 h-full w-full bg-white/30 -translate-x-full group-hover:animate-shimmer"></div>
                                        </div>
                                    </div>
                                </div>

                                {/* Stat 2 */}
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <p className="text-sm font-semibold text-gray-500">Therapeutic Efficacy</p>
                                        <span className="text-sm font-bold text-[#2e7c80]">High</span>
                                    </div>
                                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                        <div className="h-full w-[92%] bg-[#2e7c80] rounded-full relative overflow-hidden">
                                            {/* Efeito de shimmer (com delay via style inline para manter simples) */}
                                            <div
                                                className="absolute top-0 left-0 h-full w-full bg-white/30 -translate-x-full group-hover:animate-shimmer"
                                                style={{ animationDelay: '200ms' }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Card Flutuante "Physician Support" */}
                            <div className="absolute -bottom-6 -left-6 bg-[#0F2A44] p-4 rounded-2xl shadow-xl flex items-center gap-3 max-w-[200px] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3A7BD5] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#3A7BD5]"></span>
                                </span>
                                <p className="text-white text-xs font-medium leading-tight">
                                    Physician Support Active
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

// Sub-componente
const ChecklistItem = ({ text }: { text: string }) => (
    <div className="group flex items-center gap-4 p-4 rounded-2xl bg-[#D9E6F5]/30 border border-[#D9E6F5] hover:border-[#2e7c80] hover:bg-white hover:shadow-lg transition-all duration-300 cursor-default hover:translate-x-2">
        <div className="p-2 rounded-full bg-transparent group-hover:bg-[#2e7c80]/10 transition-colors duration-300">
            <IconCheck className="w-5 h-5 text-[#2e7c80] transition-transform duration-300 group-hover:scale-110" />
        </div>
        <p className="bold-16 text-[#0F2A44] group-hover:text-[#2e7c80] transition-colors duration-300">
            {text}
        </p>
    </div>
)

export default Purpose