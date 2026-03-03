import React from 'react'
import Link from 'next/link'

// --- ÍCONES ---
const IconDatabase = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
    </svg>
)
const IconCpu = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25z" />
    </svg>
)
const IconLock = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
    </svg>
)

const TechnologyPage = () => {
    return (
        <main className="bg-white overflow-hidden">

            {/* 1. HERO SECTION: "THE ENGINE" */}
            <section className="bg-[#0F2A44] py-24 relative overflow-hidden">
                {/* Background Decorativo */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30"></div>
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#3A7BD5] rounded-full blur-[150px] opacity-10"></div>

                <div className="max-container padding-container relative z-10 flex flex-col items-center text-center">
                    <div className="inline-block px-3 py-1 rounded-full border border-[#3A7BD5]/50 bg-[#3A7BD5]/10 backdrop-blur-sm mb-6">
                        <p className="text-[#3A7BD5] text-xs font-bold uppercase tracking-wider">Proprietary Technology</p>
                    </div>

                    <h1 className="bold-40 lg:text-7xl text-white mb-6 leading-tight">
                        Inside the <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2e7c80] to-[#3A7BD5]">
                            Pharma.Omics Engine
                        </span>
                    </h1>

                    <p className="regular-16 text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        We built a multi-layer analysis pipeline that translates raw VCF genomic data into FDA-compliant clinical recommendations in milliseconds.
                    </p>
                </div>
            </section>

            {/* 2. O TERMINAL (VISUALIZAÇÃO DE CÓDIGO) */}
            <section className="bg-[#0F2A44] pb-24 relative">
                <div className="max-container padding-container">
                    <div className="relative w-full max-w-4xl mx-auto bg-[#051525] rounded-xl border border-gray-800 shadow-2xl overflow-hidden font-mono text-sm">

                        {/* Header do Terminal */}
                        <div className="flex items-center px-4 py-3 bg-[#0a1f35] border-b border-gray-800">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <div className="mx-auto text-gray-500 text-xs">pharma-engine — analysis.py</div>
                        </div>

                        {/* Conteúdo do Terminal (Animação Simulada) */}
                        <div className="p-6 text-gray-300 space-y-2">
                            <div className="flex">
                                <span className="text-green-400 mr-2">➜</span>
                                <span className="text-blue-400">~</span>
                                <span className="ml-2">python run_analysis.py --patient="ID_8493"</span>
                            </div>

                            <div className="text-gray-500 italic animate-pulse">Initializing BioNode Core v2.4...</div>

                            <div className="pl-4 border-l-2 border-gray-700 mt-4 space-y-1">
                                <p><span className="text-[#3A7BD5]">[INFO]</span> Loading VCF file...</p>
                                <p><span className="text-[#3A7BD5]">[INFO]</span> Scanning 4.5M variants...</p>
                                <p><span className="text-yellow-500">[WARN]</span> CYP2C9*2 variant detected (rs1799853)</p>
                                <p><span className="text-yellow-500">[WARN]</span> VKORC1 - 1639G&gt;A interaction found</p>
                                <p><span className="text-green-400">[SUCCESS]</span> PharmGKB guidelines matched (Level 1A)</p>
                            </div>

                            <div className="mt-4 p-4 bg-[#0F2A44]/50 rounded border border-gray-800">
                                <span className="text-[#2e7c80] block mb-2">// Output JSON Object</span>
                                <pre className="text-xs text-gray-400">
                                    {`{
  "drug": "Warfarin",
  "metabolism": "Poor Metabolizer",
  "recommendation": "Reduce dose by 30-50%",
  "risk_score": 0.98,
  "alternative": null
}`}
                                </pre>
                            </div>

                            <div className="flex mt-4">
                                <span className="text-green-400 mr-2">➜</span>
                                <span className="text-blue-400">~</span>
                                <span className="ml-2 animate-pulse">_</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. COMO FUNCIONA (3 Passos) */}
            <section className="py-24 bg-white relative">
                <div className="max-container padding-container">
                    <div className="text-center mb-16">
                        <h2 className="bold-32 lg:bold-52 text-[#0F2A44]">How It Works</h2>
                        <p className="text-gray-500 mt-4">From raw DNA to actionable insights in 3 steps.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 relative">
                        {/* Linha conectora (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-200 to-transparent -z-10"></div>

                        {/* Passo 1 */}
                        <div className="flex flex-col items-center text-center group">
                            <div className="w-24 h-24 bg-white border-2 border-blue-100 rounded-full flex items-center justify-center shadow-lg group-hover:border-[#3A7BD5] group-hover:scale-110 transition-all duration-300 mb-6 relative z-10">
                                <div className="w-16 h-16 bg-[#3A7BD5]/10 rounded-full flex items-center justify-center text-[#3A7BD5]">
                                    <IconDatabase />
                                </div>
                            </div>
                            <h3 className="bold-20 text-[#0F2A44] mb-2">1. Ingestion</h3>
                            <p className="text-sm text-gray-500 max-w-xs">Securely upload raw VCF/FASTQ files. We support all major sequencers (Illumina, Nanopore).</p>
                        </div>

                        {/* Passo 2 */}
                        <div className="flex flex-col items-center text-center group">
                            <div className="w-24 h-24 bg-white border-2 border-blue-100 rounded-full flex items-center justify-center shadow-lg group-hover:border-[#2e7c80] group-hover:scale-110 transition-all duration-300 mb-6 relative z-10">
                                <div className="w-16 h-16 bg-[#2e7c80]/10 rounded-full flex items-center justify-center text-[#2e7c80]">
                                    <IconCpu />
                                </div>
                            </div>
                            <h3 className="bold-20 text-[#0F2A44] mb-2">2. Processing</h3>
                            <p className="text-sm text-gray-500 max-w-xs">Our AI cross-references variants against 50+ global databases and clinical guidelines.</p>
                        </div>

                        {/* Passo 3 */}
                        <div className="flex flex-col items-center text-center group">
                            <div className="w-24 h-24 bg-white border-2 border-blue-100 rounded-full flex items-center justify-center shadow-lg group-hover:border-[#0F2A44] group-hover:scale-110 transition-all duration-300 mb-6 relative z-10">
                                <div className="w-16 h-16 bg-[#0F2A44]/10 rounded-full flex items-center justify-center text-[#0F2A44]">
                                    <IconLock />
                                </div>
                            </div>
                            <h3 className="bold-20 text-[#0F2A44] mb-2">3. Reporting</h3>
                            <p className="text-sm text-gray-500 max-w-xs">Instant generation of a PDF/JSON clinical report ready for the Electronic Health Record (EHR).</p>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    )
}

export default TechnologyPage