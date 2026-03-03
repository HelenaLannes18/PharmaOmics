import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

// --- ÍCONES ---
const IconBulb = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-4.5 4.5 4.5 0 00-10.5 0 4.5 4.5 0 001.5 4.5c0 1.243 1.119 2.25 2.5 2.25h3c1.381 0 2.5-1.007 2.5-2.25z" />
    </svg>
)
const IconCode = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 18" />
    </svg>
)
const IconRocket = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
    </svg>
)
const IconGlobe = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
)

// --- DADOS DA TIMELINE ---
const TIMELINE_DATA = [
    {
        year: "2025",
        title: "The Genesis",
        description: "Born from a frustration with the 'trial and error' approach in medicine. Our founders realized that 99% of drug responses could be predicted with existing genetic data.",
        icon: <IconBulb />,
        color: "bg-[#3A7BD5]" // Azul Bright
    },
    {
        year: "2025",
        title: "Building the Brain",
        description: "Development of our proprietary algorithm 'BioNode'. We ingested over 10TB of pharmacogenomic data to train our models on CYP450 metabolic pathways.",
        icon: <IconCode />,
        color: "bg-[#2e7c80]" // Teal
    },
    {
        year: "2025",
        title: "Clinical Validation",
        description: "Pilot programs with 5 major clinics. The results were staggering: 95% reduction in adverse drug events for patients on Warfarin and SSRIs.",
        icon: <IconRocket />,
        color: "bg-[#D97706]" // Amber/Orange
    },
    {
        year: "Future",
        title: "Global Standard",
        description: "Our vision is to make the 'Pharma.omics Standard' a mandatory step in every hospital admission worldwide. Democratizing precision.",
        icon: <IconGlobe />,
        color: "bg-[#0F2A44]" // Navy
    }
]

const OurStory = () => {
    return (
        <main className="overflow-hidden bg-white">

            {/* 1. HERO SECTION */}
            <section className="relative py-24 lg:py-32 bg-[#0F2A44] overflow-hidden">
                {/* Background Effects */}
                <div className="absolute top-0 right-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-[#2e7c80] rounded-full blur-[120px] opacity-30 animate-pulse-slow"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#3A7BD5] rounded-full blur-[100px] opacity-20"></div>

                <div className="max-container padding-container relative z-10 text-center">
                    <p className="text-[#3A7BD5] font-bold tracking-[0.2em] uppercase mb-4 animate-fade-in">The Journey</p>
                    <h1 className="bold-40 lg:text-7xl text-white mb-6 leading-tight">
                        From Biology to <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2e7c80] to-[#3A7BD5]">
                            Binary Code.
                        </span>
                    </h1>
                    <p className="regular-16 lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        We are rewriting the code of healthcare. Not by inventing new drugs, but by understanding the unique human operating system that processes them.
                    </p>
                </div>
            </section>

            {/* 2. MANIFESTO / IMAGE SPLIT */}
            <section className="max-container padding-container py-24 flex flex-col lg:flex-row items-center gap-16">
                {/* <div className="flex-1 relative"> */}
                {/* <div className="absolute -inset-4 bg-[#2e7c80]/20 rounded-[2rem] rotate-3 -z-10"></div> */}
                {/* <div className="relative h-[400px] w-full rounded-[2rem] overflow-hidden shadow-2xl bg-gray-200"> */}
                {/* SUBSTITUA por sua imagem real ou mantenha o gradiente placeholder */}
                {/* <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-black flex items-center justify-center">
                            <span className="text-white/20 font-bold text-4xl">Founders Image</span>
                        </div> */}
                {/* </div> */}
                {/* </div> */}

                <div className="flex-1 flex flex-col items-center gap-6">
                    <h2 className="bold-32 lg:bold-52 text-[#0F2A44]">Why We Started</h2>
                    <p className="regular-16 text-gray-500 leading-relaxed text-justify">
                        It started with a simple question: <strong>"Why does the same pill save one life and endanger another?"</strong>
                    </p>
                    <p className="regular-16 text-gray-500 leading-relaxed text-justify">
                        For decades, medicine has been one-size-fits-all. A statistical average. But patients aren't averages. They are unique biological stories written in DNA.
                    </p>
                    <p className="regular-16 text-gray-500 leading-relaxed text-justify">
                        We founded Pharma.omics to bridge the gap between complex genomic data and the doctor's prescription pad. We believe that <span className="text-[#2e7c80] font-bold">certainty is a human right</span> in healthcare.
                    </p>
                </div>
            </section >

            {/* 3. TIMELINE EVOLUTIVA */}
            < section className="bg-[#2e7c80] py-24 relative" >
                <div className="max-container padding-container">
                    <div className="text-center mb-16">
                        <h2 className="bold-32 lg:bold-52 text-white">Our Milestones</h2>
                    </div>

                    <div className="relative">
                        {/* Linha Vertical Central (Desktop) */}
                        <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2 hidden lg:block"></div>

                        <div className="flex flex-col gap-12">
                            {TIMELINE_DATA.map((item, index) => (
                                <div key={item.year} className={`flex flex-col lg:flex-row gap-8 lg:gap-0 items-center ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>

                                    {/* Lado Vazio (Espaço) */}
                                    <div className="flex-1 hidden lg:block"></div>

                                    {/* Ponto Central (Icon) */}
                                    <div className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-4 border-white shrink-0 bg-white">
                                        <div className={`w-full h-full rounded-full flex items-center justify-center text-white ${item.color} scale-75`}>
                                            {item.icon}
                                        </div>
                                    </div>

                                    {/* Lado do Conteúdo */}
                                    <div className="flex-1 w-full">
                                        <div className={`bg-white p-8 rounded-3xl shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 ${index % 2 === 0 ? 'lg:mr-12' : 'lg:ml-12'}`}>
                                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-3 ${item.color}`}>
                                                {item.year}
                                            </span>
                                            <h3 className="bold-20 text-[#0F2A44] mb-2">{item.title}</h3>
                                            <p className="regular-14 text-gray-500 leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>

                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section >

            {/* 4. CALL TO ACTION FINAL */}
            < section className="py-24 bg-white text-center" >
                <div className="max-container padding-container">
                    <div className="bg-[#2e7c80] rounded-[3rem] p-10 lg:p-20 relative overflow-hidden text-center">
                        {/* Decoração */}
                        <div className="absolute -top-24 -left-24 w-64 h-64 bg-white opacity-10 rounded-full blur-[80px]"></div>

                        <h2 className="bold-32 lg:bold-52 text-white mb-6">Be Part of the Future</h2>
                        <p className="text-blue-100 max-w-xl mx-auto mb-10 text-lg">
                            Whether you are a clinician, investor, or patient, your genetics tell a story. Let's read it together.
                        </p>
                        <Link href="/#contact" className="inline-block bg-white text-[#2e7c80] px-10 py-4 rounded-full font-bold shadow-lg hover:bg-gray-100 hover:scale-105 transition-all">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section >

        </main >
    )
}

export default OurStory