import React from 'react'

const PharmaLogo = () => {
    return (
        <div className="flex items-center gap-2 group cursor-pointer">
            {/* ÍCONE GRÁFICO (Cápsula + DNA) */}
            <svg width="50" height="50" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:scale-105 transition-transform duration-300">
                <defs>
                    <linearGradient id="capsuleGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#3A7BD5" />
                        <stop offset="1" stopColor="#2e7c80" />
                    </linearGradient>
                    <filter id="glowLogo" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Lado Esquerdo da Cápsula (Wireframe simplificado) */}
                <path
                    d="M35 20 C 15 20, 10 35, 10 50 C 10 65, 15 80, 35 80"
                    stroke="url(#capsuleGrad)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                />
                <path d="M15 35 L35 35" stroke="#3A7BD5" strokeWidth="1" opacity="0.5" />
                <path d="M10 50 L35 50" stroke="#3A7BD5" strokeWidth="1" opacity="0.5" />
                <path d="M15 65 L35 65" stroke="#3A7BD5" strokeWidth="1" opacity="0.5" />

                {/* Lado Direito da Cápsula */}
                <path
                    d="M65 20 C 85 20, 90 35, 90 50 C 90 65, 85 80, 65 80"
                    stroke="url(#capsuleGrad)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                />
                <path d="M65 35 L85 35" stroke="#2e7c80" strokeWidth="1" opacity="0.5" />
                <path d="M65 50 L90 50" stroke="#2e7c80" strokeWidth="1" opacity="0.5" />
                <path d="M65 65 L85 65" stroke="#2e7c80" strokeWidth="1" opacity="0.5" />

                {/* DNA Strand Conectando (Infinity Loop style) */}
                <path
                    d="M30 50 Q 50 20 70 50 T 30 50"
                    stroke="white"
                    strokeWidth="2"
                    fill="none"
                    opacity="0.3"
                />
                <path
                    d="M35 50 C 45 35, 55 35, 65 50 C 55 65, 45 65, 35 50"
                    stroke="#3A7BD5"
                    strokeWidth="3"
                    fill="none"
                    filter="url(#glowLogo)"
                />

                {/* Pontos de Conexão (Nós) */}
                <circle cx="35" cy="50" r="3" fill="#2e7c80" />
                <circle cx="65" cy="50" r="3" fill="#3A7BD5" />
                <circle cx="50" cy="50" r="4" fill="white" filter="url(#glowLogo)" />

            </svg>

            {/* TEXTO DA LOGO */}
            <div className="flex flex-col justify-center">
                <h1 className="text-2xl font-bold leading-none tracking-tight text-[#0F2A44]">
                    Pharma<span className="text-[#3A7BD5] font-light">.omics</span>
                </h1>
                <p className="text-[10px] font-medium text-[#2e7c80] tracking-widest uppercase mt-[2px]">
                    Precision Dosing
                </p>
            </div>
        </div>
    )
}

export default PharmaLogo