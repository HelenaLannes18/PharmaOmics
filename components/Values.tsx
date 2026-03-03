import React from 'react'

// --- ÍCONES SVG AJUSTADOS ---
const IconHeart = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
    </svg>
)

const IconShieldStar = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.352-.272-2.636-.759-3.808a.75.75 0 00-.722-.515 11.208 11.208 0 01-7.877-3.08zM12 5.75a.75.75 0 01.75.75v2.44l2.122-.862a.75.75 0 11.557 1.392l-2.679 1.09.862 2.122a.75.75 0 11-1.392.557l-1.09-2.679-1.09 2.679a.75.75 0 11-1.392-.557l.862-2.122-2.679-1.09a.75.75 0 01.557-1.392l2.122.862V6.5A.75.75 0 0112 5.75z" clipRule="evenodd" />
    </svg>
)

const IconSpark = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813a3.75 3.75 0 002.576-2.576l.813-2.846A.75.75 0 019 4.5zM6 20.25a.75.75 0 01.75.75v.75h.75a.75.75 0 010 1.5h-.75v.75a.75.75 0 01-1.5 0v-.75h-.75a.75.75 0 010-1.5h.75v-.75a.75.75 0 01.75-.75zM17.5 2.5a.75.75 0 01.75.75v.75h.75a.75.75 0 010 1.5h-.75v.75a.75.75 0 01-1.5 0v-.75h-.75a.75.75 0 010-1.5h.75v-.75a.75.75 0 01.75-.75z" clipRule="evenodd" />
    </svg>
)

// ---------------------------------------------------------------------

const Values = () => {
    return (
        <section id="values" className="relative py-24 bg-white overflow-hidden">

            {/* Background Pattern igual ao Purpose para consistência */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-60"></div>

            <div className="max-container padding-container relative z-10">

                {/* Cabeçalho */}
                <div className="flex flex-col items-center text-center mb-20">
                    <span className="inline-block py-1 px-3 rounded-lg bg-blue-50 border border-blue-100 text-[#0F2A44] text-xs font-bold uppercase tracking-widest mb-4">
                        What Drives Us
                    </span>
                    <h2 className="bold-40 lg:text-5xl text-[#0F2A44] max-w-2xl">
                        Our Core <span className="text-[#2e7c80] relative">
                            Values
                            <span className="absolute -bottom-2 left-0 w-full h-2 bg-[#2e7c80]/20 rounded-full"></span>
                        </span>
                    </h2>
                </div>

                {/* Grid de Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* 1. Care & Empathy - Laranja */}
                    <ValueCard
                        title="Care & Empathy"
                        description="We consider the combination of multiple factors that influence how each individual responds to medication, because every patient is unique."
                        icon={<IconHeart className="w-8 h-8 text-[#D97706]" />}
                        bgIcon="bg-[#FFF7ED]"
                        borderColor="hover:border-[#D97706]"
                    />

                    {/* 2. Quality & Safety - Teal */}
                    <ValueCard
                        title="Quality & Safety"
                        description="Our algorithm increases the likelihood of identifying the optimal dose for each treatment through a rigorous, analytical, and detail-oriented approach."
                        icon={<IconShieldStar className="w-8 h-8 text-[#2e7c80]" />}
                        bgIcon="bg-[#F0FDFA]"
                        borderColor="hover:border-[#2e7c80]"
                    />

                    {/* 3. Innovation - Blue */}
                    <ValueCard
                        title="Commitment to Innovation"
                        description="We are committed to finding the best solution for every individual by exploring the full potential of technology to transform healthcare."
                        icon={<IconSpark className="w-8 h-8 text-[#3A7BD5]" />}
                        bgIcon="bg-[#EFF6FF]"
                        borderColor="hover:border-[#3A7BD5]"
                    />

                </div>
            </div>
        </section>
    )
}

// Sub-componente do Card (Design Limpo e Moderno)
type ValueCardProps = {
    title: string;
    description: string;
    icon: React.ReactNode;
    bgIcon: string;
    borderColor: string;
}

const ValueCard = ({ title, description, icon, bgIcon, borderColor }: ValueCardProps) => {
    return (
        <div className={`group flex flex-col items-start p-8 rounded-[2rem] bg-white border border-gray-100 shadow-lg shadow-gray-200/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${borderColor}`}>

            {/* Ícone em Círculo Colorido */}
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${bgIcon} group-hover:scale-110 transition-transform duration-300`}>
                {icon}
            </div>

            <h3 className="bold-20 lg:text-2xl text-[#0F2A44] mb-4">
                {title}
            </h3>

            <p className="regular-16 text-gray-500 leading-relaxed group-hover:text-[#0F2A44]/80 transition-colors">
                {description}
            </p>

            {/* Linha decorativa no hover */}
            <div className="w-12 h-1 bg-gray-100 mt-6 rounded-full group-hover:w-full group-hover:bg-current transition-all duration-500 opacity-50"></div>
        </div>
    )
}

export default Values