import React from 'react'

// --- ÍCONES SVG EXCLUSIVOS (Tema Dark) ---

const IconDrop = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
    </svg>
)

const IconMolecule = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M14.615 1.595a.75.75 0 01.359.852L12.982 9.75h7.268a.75.75 0 01.548 1.262l-10.5 11.25a.75.75 0 01-1.272-.71l1.992-7.302H3.75a.75.75 0 01-.548-1.262l10.5-11.25a.75.75 0 01.913-.143z" clipRule="evenodd" />
    </svg>
)

// ---------------------------------------------------------------------

const Vision = () => {
    return (
        <section id="vision" className="relative py-24 bg-[#0F2A44] overflow-hidden">

            {/* Background Effects (Glows) */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#3A7BD5] rounded-full blur-[120px] opacity-20"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#2e7c80] rounded-full blur-[120px] opacity-10"></div>
            </div>

            <div className="max-container padding-container relative z-10">

                {/* HEADER: A Grande Visão */}
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <span className="inline-block py-1 px-3 rounded-full bg-[#2e7c80]/20 border border-[#2e7c80]/50 text-[#2e7c80] text-xs font-bold uppercase tracking-widest mb-6">
                        Future Horizon
                    </span>
                    <h2 className="bold-40 lg:text-5xl text-white mb-8 leading-tight">
                        Orchestrating the <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2e7c80] to-[#3A7BD5]">
                            Multi-Omics Revolution
                        </span>
                    </h2>
                    <p className="regular-18 text-gray-300 leading-relaxed">
                        Our vision is to deliver the best possible treatment for every individual by integrating a multi-omics approach with lifestyle, microbiome data, and drug–drug interactions to prevent toxicity and enable truly personalized dosing.
                    </p>
                </div>

                {/* TIMELINE: Presente & Futuro */}
                <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

                    {/* Linha Conectora (Apenas Desktop) */}
                    <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-1 bg-gradient-to-r from-[#2e7c80] to-[#3A7BD5] rounded-full opacity-50"></div>

                    {/* CARD 1: O INÍCIO (Warfarin) */}
                    <VisionCard
                        step="Phase 01"
                        title="Starting Point: Warfarin"
                        icon={<IconDrop className="w-6 h-6 text-white" />}
                        color="bg-[#2e7c80]" // Teal
                    >
                        <p className="mb-4">
                            We begin by focusing on <strong className="text-white">warfarin</strong>, an anticoagulant with a narrow therapeutic window that causes severe bleeding when improperly dosed.
                        </p>
                        <p>
                            By combining genomic and clinical patient data, we generate <span className="text-[#2e7c80] font-bold">actionable alerts</span> to support physicians in determining the optimal dose.
                        </p>
                    </VisionCard>

                    {/* CARD 2: O FUTURO (Multimodal AI) */}
                    <VisionCard
                        step="Phase 02"
                        title="Future: Multimodal AI Platform"
                        icon={<IconMolecule className="w-6 h-6 text-white" />}
                        color="bg-[#3A7BD5]" // Blue
                    >
                        <p className="mb-4">
                            We aim to develop a multimodal AI platform combining <strong className="text-white">multi-omics</strong> (genomics, transcriptomics, proteomics), lifestyle, and microbiome insights.
                        </p>
                        <p>
                            Expanding from warfarin to <span className="text-[#3A7BD5] font-bold">antidepressants</span> and other complex medications requiring high-level precision.
                        </p>
                    </VisionCard>

                </div>
            </div>
        </section>
    )
}

// Sub-componente do Card Vision
type VisionCardProps = {
    step: string;
    title: string;
    icon: React.ReactNode;
    color: string;
    children: React.ReactNode;
}

const VisionCard = ({ step, title, icon, color, children }: VisionCardProps) => {
    return (
        <div className="group relative p-1 rounded-[2.5rem] bg-gradient-to-b from-white/10 to-white/0 hover:from-white/20 transition-all duration-500">
            {/* Inner Content */}
            <div className="h-full bg-[#0F2A44]/80 backdrop-blur-md rounded-[2.4rem] p-8 lg:p-10 border border-white/5 relative overflow-hidden group-hover:-translate-y-1 transition-transform duration-500">

                {/* Glow Decorativo no topo */}
                <div className={`absolute top-0 right-0 w-32 h-32 ${color} opacity-20 blur-[60px] rounded-full group-hover:opacity-30 transition-opacity duration-500`}></div>

                {/* Header do Card */}
                <div className="flex items-center gap-4 mb-6">
                    <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center shadow-lg shadow-black/20 group-hover:scale-110 transition-transform duration-500`}>
                        {icon}
                    </div>
                    <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{step}</p>
                        <h3 className="bold-20 text-white">{title}</h3>
                    </div>
                </div>

                {/* Conteúdo Texto */}
                <div className="regular-16 text-gray-400 leading-relaxed border-t border-white/5 pt-6">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default Vision