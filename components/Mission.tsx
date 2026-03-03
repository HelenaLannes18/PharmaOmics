import Image from 'next/image'
import React from 'react'

// --- ÍCONES SVG ATUALIZADOS COM A NOVA PALETA ---
// Usando 'currentColor' para herdar as cores do Tailwind
const IconDNA = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23-.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
    </svg>
)

const IconBrain = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
)

const IconShield = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
    </svg>
)

const IconActivity = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-[#2e7c80]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
)
// ---------------------------------------------------------------------

const Mission = () => {
    return (
        // BACKGROUND: Usando o tom claro da paleta (#D9E6F5) como base com um gradiente suave para branco
        <section id="mission" className="relative flex-col flexCenter overflow-hidden bg-gradient-to-b from-white via-[#D9E6F5]/30 to-[#D9E6F5]/50 py-24">

            {/* Elemento Decorativo de Fundo (Blur) - Cores da Paleta */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                {/* Blob Azul Médio */}
                <div className="absolute -top-[10%] -right-[5%] w-[500px] h-[500px] bg-[#3A7BD5] rounded-full blur-[120px] opacity-10"></div>
                {/* Blob Teal/Verde */}
                <div className="absolute top-[40%] -left-[10%] w-[400px] h-[400px] bg-[#2e7c80] rounded-full blur-[100px] opacity-10"></div>
            </div>

            {/* PART 1: HEADER & CORE MISSION */}
            <div className="max-container padding-container relative w-full flex justify-between gap-12 lg:gap-20 lg:flex-row flex-col z-10 mb-20">

                {/* Left Side: Text */}
                <div className="flex flex-1 flex-col justify-center gap-6">
                    <div>
                        {/* Tag pequena com a cor TEAL (#2e7c80) */}
                        <div className="flex items-center gap-2 mb-4">
                            <span className="h-[2px] w-8 bg-[#2e7c80]"></span>
                            <span className="text-sm font-bold uppercase tracking-widest text-[#2e7c80]">
                                Our Mission
                            </span>
                        </div>

                        {/* Título Principal com Azul Profundo (#0F2A44) */}
                        <h2 className="bold-40 lg:text-6xl text-[#0F2A44] leading-[1.1]">
                            Transforming prescription through <span className="text-[#3A7BD5]">precision.</span>
                        </h2>
                    </div>

                    <p className="regular-18 text-[#0F2A44]/70 text-justify leading-relaxed max-w-2xl">
                        Our mission is to transform the way medications are prescribed by increasing safety, efficacy, and confidence.
                        By leveraging <strong className="text-[#0F2A44]">artificial intelligence</strong>, we aim to reduce adverse drug reactions and therapeutic failures,
                        ensuring that every patient receives the dosage best suited to their individual characteristics.
                    </p>

                    {/* Botão de Chamada (Opcional, mas melhora UX) */}
                    <div className="mt-4">
                        <a href="/discover" className="px-8 py-4 rounded-full bg-[#0F2A44] text-white font-semibold hover:bg-[#3A7BD5] transition-all duration-300 shadow-lg shadow-blue-900/20">
                            Discover our technology
                        </a>
                    </div>
                </div>

                {/* Right Side: Visual/Hero Image - ESTILO DASHBOARD */}
                <div className="flex flex-1 items-center justify-center lg:justify-end">
                    {/* Card Principal - Cor: Deep Navy #0F2A44 */}
                    <div className="relative z-20 flex w-full max-w-[400px] flex-col gap-6 rounded-3xl bg-[#0F2A44] px-8 py-10 shadow-2xl shadow-blue-900/30 transform hover:-translate-y-2 transition-all duration-500 border border-white/10">

                        {/* Detalhe de brilho interno */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#3A7BD5] rounded-full blur-[60px] opacity-20"></div>

                        <div className="flex flex-col gap-4 relative">
                            {/* Header do Card */}
                            <div className="flexBetween items-start border-b border-white/10 pb-4">
                                <div>
                                    <p className="text-xs font-bold text-[#3A7BD5] uppercase tracking-widest mb-1">Analysis Status</p>
                                    <p className="bold-24 text-white">AI Processing</p>
                                </div>
                                <div className="h-10 w-10 rounded-full bg-white/5 flexCenter border border-white/10">
                                    <IconActivity />
                                </div>
                            </div>

                            {/* Gráfico Simulado */}
                            <div className="mt-2">
                                <div className="flexBetween mb-2">
                                    <p className="regular-14 text-gray-300">Precision Match</p>
                                    <p className="bold-16 text-[#2e7c80]">99.8%</p>
                                </div>
                                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                                    {/* Barra de progresso com a cor TEAL */}
                                    <div className="h-full w-[99.8%] bg-[#2e7c80] rounded-full shadow-[0_0_10px_#2e7c80]"></div>
                                </div>
                            </div>

                            {/* Info Adicional */}
                            <div className="flex gap-4 mt-2">
                                <div className="flex-1 p-3 rounded-2xl bg-white/5 border border-white/5">
                                    <p className="text-xs text-gray-400 mb-1">Risk Factor</p>
                                    <p className="bold-16 text-white">Low</p>
                                </div>
                                <div className="flex-1 p-3 rounded-2xl bg-white/5 border border-white/5">
                                    <p className="text-xs text-gray-400 mb-1">Genotype</p>
                                    <p className="bold-16 text-white">Verified</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card Flutuante Decorativo (Trás) - Cor: Teal #2e7c80 */}
                    <div className="absolute z-10 -bottom-6 -right-6 lg:right-0 w-[200px] h-[150px] bg-[#2e7c80] rounded-3xl opacity-20 blur-xl"></div>
                </div>
            </div>

            {/* PART 2: THE "WHY" - CARDS GRID */}
            <div className="max-container padding-container w-full mt-10 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    <FeatureItem
                        title="The Complexity Risk"
                        icon={<IconDNA />}
                        description="The human body is complex. Drug response is polygenic and influenced by multiple factors, making it impossible for clinicians to calculate ideal dosage manually."
                    />

                    <FeatureItem
                        title="Personalized Science"
                        icon={<IconBrain />}
                        description="We believe medicine should be unique. We harness AI to analyze genetic and contextual factors, transforming complex info into safe clinical decisions."
                    />

                    <FeatureItem
                        title="Evidence-Based Care"
                        icon={<IconShield />}
                        description="We support physicians and protect patients. Our technology strengthens clinical judgment, ensuring the right dose is an evidence-based decision."
                    />
                </div>
            </div>

            {/* PART 3: THE IMPACT QUOTE */}
            <div className="max-container padding-container w-full mt-24 relative z-10">
                {/* Background usando a cor Deep Navy (#0F2A44) */}
                <div className="bg-[#0F2A44] rounded-5xl p-10 lg:p-16 relative overflow-hidden text-center shadow-2xl shadow-gray-300">

                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

                    {/* Gradient Glow Effect - Cor Teal */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#2e7c80] rounded-full blur-[100px] opacity-20"></div>

                    <h3 className="bold-32 lg:bold-52 text-white relative z-10 leading-tight">
                        "The difference between medicine and poison lies in the <span className="text-[#2e7c80]">dose</span>."
                    </h3>
                    <div className="w-16 h-1 bg-[#2e7c80] mx-auto mt-8 mb-6 rounded-full relative z-10"></div>
                    <p className="regular-18 text-gray-300 relative z-10 uppercase tracking-widest text-sm">
                        Make sure you are making the right choice
                    </p>
                </div>
            </div>

        </section>
    )
}

// Cards Inferiores com detalhes sutis da paleta
type FeatureItemProps = {
    title: string;
    icon: React.ReactNode;
    description: string;
}

const FeatureItem = ({ title, icon, description }: FeatureItemProps) => {
    return (
        <div className="group flex flex-col items-start gap-4 p-8 rounded-3xl bg-white border border-[#D9E6F5] shadow-sm hover:shadow-xl hover:shadow-[#D9E6F5] hover:-translate-y-1 transition-all duration-300">
            {/* Círculo do ícone mudando para Deep Navy no hover */}
            <div className="rounded-2xl p-4 bg-[#D9E6F5]/50 group-hover:bg-[#0F2A44] transition-all duration-300">
                <div className="text-[#0F2A44] group-hover:text-white transition-colors duration-300">
                    {icon}
                </div>
            </div>
            <h2 className="bold-20 lg:bold-24 mt-2 capitalize text-[#0F2A44]">
                {title}
            </h2>
            <p className="regular-16 text-[#0F2A44]/70 leading-relaxed">
                {description}
            </p>
        </div>
    )
}

export default Mission