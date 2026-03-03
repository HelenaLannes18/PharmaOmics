import { FOOTER_CONTACT_INFO, FOOTER_LINKS } from '@/constants'
import Link from 'next/link'
import React from 'react'

// --- LOGO VERSÃO COLORIDA (Para fundo branco) ---
const PharmaLogoLight = () => {
  return (
    <div className="flex items-center gap-2 mb-6">
      <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="capsuleGradLight" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3A7BD5" />
            <stop offset="1" stopColor="#2e7c80" />
          </linearGradient>
        </defs>

        {/* Cápsula */}
        <path d="M35 20 C 15 20, 10 35, 10 50 C 10 65, 15 80, 35 80" stroke="url(#capsuleGradLight)" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M65 20 C 85 20, 90 35, 90 50 C 90 65, 85 80, 65 80" stroke="url(#capsuleGradLight)" strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* DNA Strand - Cores fortes para aparecer no branco */}
        <path d="M35 50 C 45 35, 55 35, 65 50 C 55 65, 45 65, 35 50" stroke="#3A7BD5" strokeWidth="3" fill="none" />
        <path d="M35 50 C 45 65, 55 65, 65 50" stroke="#2e7c80" strokeWidth="3" fill="none" opacity="0.8" />

        {/* Dots - Azul Escuro em vez de branco */}
        <circle cx="50" cy="50" r="4" fill="#0F2A44" />
      </svg>

      <div className="flex flex-col justify-center">
        {/* Texto Azul Escuro */}
        <h1 className="text-xl font-bold leading-none tracking-tight text-[#0F2A44]">
          Pharma<span className="text-[#3A7BD5] font-light">.omics</span>
        </h1>
        <p className="text-[9px] font-medium text-[#2e7c80] tracking-[0.2em] uppercase mt-1">
          Precision Dosing
        </p>
      </div>
    </div>
  )
}

const Footer = () => {
  return (
    // MUDANÇA: bg-[#0F2A44] -> bg-white e adicionei border-t para separar do conteúdo
    <footer id="contact" className="flexCenter mb-10 bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="padding-container max-container flex w-full flex-col gap-14">

        <div className="flex flex-col items-start justify-center gap-[10%] md:flex-row">

          {/* COLUNA 1: LOGO E SLOGAN */}
          <div className="flex flex-wrap gap-10 sm:justify-between md:flex-1">
            <div className="flex flex-col max-w-sm">
              <Link href="/" className="mb-4">
                <PharmaLogoLight />
              </Link>
              {/* Texto: text-gray-400 -> text-gray-500 */}
              <p className="regular-16 text-gray-500 leading-relaxed">
                The difference between the remedy and the poison is in the dosage; be sure you are making the correct choice
              </p>
            </div>
          </div>

          {/* COLUNA 2: LINKS E CONTATO */}
          <div className='flex flex-wrap gap-10 sm:justify-between md:flex-1 mt-10 md:mt-0'>

            {/* Links Úteis */}
            {FOOTER_LINKS.map((columns) => (
              <FooterColumn title={columns.title} key={columns.title}>
                {/* Links: text-gray-300 -> text-gray-600 */}
                <ul className="regular-14 flex flex-col gap-4 text-gray-600">
                  {columns.links.map((link) => (
                    <Link href={link.href} key={link.label} className="hover:text-[#3A7BD5] transition-colors hover:font-bold">
                      {link.label}
                    </Link>
                  ))}
                </ul>
              </FooterColumn>
            ))}

            {/* Contato Direto */}
            <div className="flex flex-col gap-5">
              {/* Título: text-white -> text-[#0F2A44] */}
              <h4 className="bold-18 whitespace-nowrap text-[#0F2A44]">{FOOTER_CONTACT_INFO.title}</h4>
              {FOOTER_CONTACT_INFO.links.map((link) => (
                <div key={link.label} className="flex gap-4 md:flex-col lg:flex-row">
                  <p className="whitespace-nowrap text-gray-500">
                    {link.label}:
                  </p>
                  <a href={`mailto:${link.value}`} className="medium-14 whitespace-nowrap text-[#3A7BD5] hover:text-[#0F2A44] transition-colors">
                    {link.value}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BARRA INFERIOR: COPYRIGHT */}
        {/* Border: bg-gray-800 -> bg-gray-200 */}
        <div className="border bg-gray-200 h-[1px] w-full" />
        <div className="flex w-full flex-col items-center justify-center gap-2 text-center">
          <p className="regular-14 w-full text-gray-500">
            {new Date().getFullYear()} Pharma.omics | All rights reserved
          </p>
          <p className="text-xs text-gray-400">
            Designed for the future of healthcare.
          </p>
        </div>
      </div>
    </footer>
  )
}

type FooterColumnProps = {
  title: string;
  children: React.ReactNode;
}

const FooterColumn = ({ title, children }: FooterColumnProps) => {
  return (
    <div className="flex flex-col gap-5">
      {/* Título da coluna: text-white -> text-[#0F2A44] */}
      <h4 className="bold-18 whitespace-nowrap text-[#0F2A44]">{title}</h4>
      {children}
    </div>
  )
}

export default Footer