"use client"

interface Seller {
  id: string
  name: string
  avatar: string
}

const mockSellers: Seller[] = [
  { id: "1", name: "Marina", avatar: "M" },
  { id: "2", name: "Carlos", avatar: "C" },
  { id: "3", name: "Julia", avatar: "J" },
  { id: "4", name: "Pedro", avatar: "P" },
  { id: "5", name: "Ana", avatar: "A" },
  { id: "6", name: "Lucas", avatar: "L" },
  { id: "7", name: "Bruna", avatar: "B" },
]

export function FeaturedSellers() {
  return (
    <div className="py-4 border-b border-[#1a1a1a]">
      <div className="flex gap-4 overflow-x-auto px-4 scrollbar-hide">
        {mockSellers.map((seller) => (
          <button
            key={seller.id}
            className="flex flex-col items-center gap-2 flex-shrink-0 min-w-[44px]"
          >
            <div className="relative">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-[#5BE096] to-[#0B5D1E] p-[2px]">
                <div className="h-full w-full rounded-full bg-[#1a1a1a] flex items-center justify-center">
                  <span className="text-lg font-semibold text-white">{seller.avatar}</span>
                </div>
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full bg-[#5BE096] border-2 border-black" />
            </div>
            <span className="text-xs text-gray-400 truncate max-w-[64px]">{seller.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
