"use client"

import Link from "next/link"
import { Plus } from "lucide-react"

export function FloatingActionButton() {
  return (
    <div className="fixed bottom-24 z-50 w-full max-w-md left-1/2 -translate-x-1/2 pointer-events-none">
      <Link
        href="/produto/novo"
        className="absolute bottom-0 right-4 h-14 w-14 rounded-full bg-[#5BE096] shadow-xl shadow-[#5BE096]/30 flex items-center justify-center hover:bg-[#4bc882] active:scale-95 transition-all pointer-events-auto"
        aria-label="Cadastrar novo produto"
      >
        <Plus className="h-7 w-7 text-[#0B5D1E] stroke-[2.5]" />
      </Link>
    </div>
  )
}
