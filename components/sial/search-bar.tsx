"use client"

import { Search } from "lucide-react"

export function SearchBar() {
  return (
    <div className="px-4 py-3">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
        <input
          type="text"
          placeholder="Buscar produtos ou vendedores..."
          className="w-full pl-12 pr-4 py-3.5 bg-[#1A1A1A] border border-[#0B5D1E] rounded-xl text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5BE096]/40 focus:border-[#5BE096] transition-all"
        />
      </div>
    </div>
  )
}
