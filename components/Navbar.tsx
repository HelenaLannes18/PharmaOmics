import { NAV_LINKS } from "@/constants"
import Image from "next/image"
import Link from "next/link"
import React from "react"
// Importe o componente da logo. 
// Se você colocou no mesmo arquivo, não precisa importar. 
// Se criou um arquivo separado (recomendado: components/PharmaLogo.tsx), importe aqui.
// import PharmaLogo from "./PharmaLogo" 

// --- COPIE O CÓDIGO DA LOGO AQUI SE NÃO QUISER CRIAR UM ARQUIVO SEPARADO ---
const PharmaLogo = () => {
  return (
    <div className="flex items-center gap-2 group cursor-pointer">
      <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:scale-105 transition-transform duration-300">
        <defs>
          <linearGradient id="capsuleGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3A7BD5" />
            <stop offset="1" stopColor="#2e7c80" />
          </linearGradient>
          <filter id="glowLogo">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path d="M35 20 C 15 20, 10 35, 10 50 C 10 65, 15 80, 35 80" stroke="url(#capsuleGrad)" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M18 35 L35 35" stroke="#3A7BD5" strokeWidth="2" opacity="0.4" />
        <path d="M12 50 L35 50" stroke="#3A7BD5" strokeWidth="2" opacity="0.4" />
        <path d="M18 65 L35 65" stroke="#3A7BD5" strokeWidth="2" opacity="0.4" />
        <path d="M65 20 C 85 20, 90 35, 90 50 C 90 65, 85 80, 65 80" stroke="url(#capsuleGrad)" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M65 35 L82 35" stroke="#2e7c80" strokeWidth="2" opacity="0.4" />
        <path d="M65 50 L88 50" stroke="#2e7c80" strokeWidth="2" opacity="0.4" />
        <path d="M65 65 L82 65" stroke="#2e7c80" strokeWidth="2" opacity="0.4" />
        <path d="M35 50 C 45 30, 55 30, 65 50 C 55 70, 45 70, 35 50" stroke="#3A7BD5" strokeWidth="3" fill="none" filter="url(#glowLogo)" />
        <path d="M35 50 C 45 70, 55 70, 65 50" stroke="#2e7c80" strokeWidth="3" fill="none" opacity="0.6" />
        <circle cx="50" cy="50" r="5" fill="white" filter="url(#glowLogo)" />
      </svg>
      <div className="flex flex-col justify-center">
        <h1 className="text-2xl font-bold leading-none tracking-tight text-[#0F2A44]">
          Pharma<span className="text-[#3A7BD5] font-light">.omics</span>
        </h1>
        <p className="text-[10px] font-bold text-[#2e7c80] tracking-[0.2em] uppercase mt-1">
          Precision Dosing
        </p>
      </div>
    </div>
  )
}
// ---------------------------------------------------------------------------

const Navbar = () => {
  return (
    // Adicionei 'bg-white/90 backdrop-blur-sm shadow-sm' para a navbar ficar visível e bonita sobre qualquer fundo
    <nav className="flexBetween max-container padding-container relative z-30 py-4 bg-white/90 backdrop-blur-md border-b border-gray-100 sticky top-0">

      <Link href="/">
        <PharmaLogo />
      </Link>

      <ul className="hidden h-full gap-12 lg:flex items-center">
        {NAV_LINKS.map((link) => (
          <Link
            href={link.href}
            key={link.key}
            className="regular-16 text-gray-50 flexCenter cursor-pointer pb-1.5 transition-all hover:font-bold hover:text-[#2e7c80]"
          >
            {link.label}
          </Link>
        ))}
      </ul>



      <Image
        src="menu.svg"
        alt="menu"
        width={32}
        height={32}
        className="inline-block cursor-pointer lg:hidden"
      />
    </nav>
  )
}

export default Navbar