"use client"

import Image from "next/image"
import Link from "next/link"
import { Eye, Settings, Bell } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-black border-b border-[#1a1a1a]">
      <Image
        src="/images/logo-site.png"
        alt="Sial Logo"
        width={100}
        height={40}
        className="object-contain"
        priority
      />
      
      <div className="flex items-center gap-1">
        <button 
          className="p-3 rounded-full hover:bg-white/5 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Acessibilidade"
        >
          <Eye className="h-5 w-5 text-[#5BE096]" />
        </button>
        <Link 
          href="/configuracoes"
          className="p-3 rounded-full hover:bg-white/5 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Configuracoes"
        >
          <Settings className="h-5 w-5 text-[#5BE096]" />
        </Link>
        <button 
          className="relative p-3 rounded-full hover:bg-white/5 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Notificacoes"
        >
          <Bell className="h-5 w-5 text-[#5BE096]" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#5BE096]" />
        </button>
      </div>
    </header>
  )
}
