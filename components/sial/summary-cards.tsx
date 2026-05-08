"use client"

import { TrendingUp, DollarSign } from "lucide-react"

export function SummaryCards() {
  return (
    <div className="px-4 py-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-[#0B5D1E] via-[#0a4a18] to-[#063010] text-white rounded-2xl p-4 shadow-lg shadow-[#0B5D1E]/30 border border-[#5BE096]/20">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2.5 rounded-xl bg-[#5BE096]/20 backdrop-blur-sm">
              <TrendingUp className="h-5 w-5 text-[#5BE096]" />
            </div>
          </div>
          <p className="text-sm text-[#5BE096]/90">Vendas de Hoje</p>
          <p className="text-2xl font-bold mt-1">R$ 2.450,00</p>
          <p className="text-xs text-[#5BE096]/70 mt-2 flex items-center gap-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#5BE096]" />
            +12% vs ontem
          </p>
        </div>
        
        <div className="bg-gradient-to-br from-[#0B5D1E] via-[#0a4a18] to-[#063010] text-white rounded-2xl p-4 shadow-lg shadow-[#0B5D1E]/30 border border-[#5BE096]/20">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2.5 rounded-xl bg-[#5BE096]/20 backdrop-blur-sm">
              <DollarSign className="h-5 w-5 text-[#5BE096]" />
            </div>
          </div>
          <p className="text-sm text-[#5BE096]/90">Lucro Estimado</p>
          <p className="text-2xl font-bold mt-1">R$ 735,00</p>
          <p className="text-xs text-[#5BE096]/70 mt-2 flex items-center gap-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#5BE096]" />
            Margem de 30%
          </p>
        </div>
      </div>
    </div>
  )
}
