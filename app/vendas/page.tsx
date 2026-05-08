"use client"

import { Header } from "@/components/sial/header"
import { BottomNavigation } from "@/components/sial/bottom-navigation"
import { FloatingActionButton } from "@/components/sial/floating-action-button"
import { Package, Star, MessageCircle, Pencil } from "lucide-react"

interface Product {
  id: number
  title: string
  description: string
  price: number
  rating: number
  reviews: number
  messages: number
  status: "active" | "out_of_stock"
}

const mockProducts: Product[] = [
  {
    id: 1,
    title: "Bolsa Couro Ecologico",
    description: "Bolsa transversal sustentavel, ideal para o dia a dia...",
    price: 189.90,
    rating: 4.5,
    reviews: 23,
    messages: 2,
    status: "active"
  },
  {
    id: 2,
    title: "Tenis Esportivo Premium",
    description: "Tenis com tecnologia de amortecimento para corridas...",
    price: 349.90,
    rating: 5,
    reviews: 47,
    messages: 5,
    status: "active"
  },
  {
    id: 3,
    title: "Camiseta Algodao Organico",
    description: "Camiseta 100% algodao organico, confortavel e duravel...",
    price: 79.90,
    rating: 4,
    reviews: 12,
    messages: 0,
    status: "out_of_stock"
  },
  {
    id: 4,
    title: "Relogio Smart Fitness",
    description: "Monitore seus treinos com precisao e estilo...",
    price: 459.90,
    rating: 4.8,
    reviews: 89,
    messages: 8,
    status: "active"
  },
]

function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-3.5 w-3.5 ${
            star <= rating
              ? "fill-[#5BE096] text-[#5BE096]"
              : star - 0.5 <= rating
              ? "fill-[#5BE096]/50 text-[#5BE096]"
              : "text-gray-600"
          }`}
        />
      ))}
    </div>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex gap-3 bg-zinc-900 p-4 rounded-2xl border border-zinc-800">
      <div className="h-20 w-20 rounded-xl bg-zinc-800 flex items-center justify-center flex-shrink-0">
        <Package className="h-8 w-8 text-gray-500" />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-white truncate">{product.title}</h3>
          <span className={`text-[10px] px-2 py-0.5 rounded-full flex-shrink-0 ${
            product.status === "active" 
              ? "bg-[#5BE096]/20 text-[#5BE096]" 
              : "bg-red-500/20 text-red-400"
          }`}>
            {product.status === "active" ? "Ativo" : "Sem Estoque"}
          </span>
        </div>
        
        <p className="text-xs text-gray-500 mt-1 line-clamp-1">{product.description}</p>
        
        <p className="text-sm font-bold text-[#5BE096] mt-2">{formatCurrency(product.price)}</p>
        
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <StarRating rating={product.rating} />
            <span className="text-[10px] text-gray-500">({product.reviews})</span>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              className="relative p-2 rounded-full hover:bg-zinc-800 transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
              aria-label="Ver mensagens"
            >
              <MessageCircle className="h-4 w-4 text-[#5BE096]" />
              {product.messages > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-red-500 text-[10px] text-white flex items-center justify-center font-medium">
                  {product.messages}
                </span>
              )}
            </button>
            
            <button 
              className="p-2 rounded-full hover:bg-zinc-800 transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
              aria-label="Editar produto"
            >
              <Pencil className="h-4 w-4 text-[#5BE096]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MinhasVendasPage() {
  return (
    <div className="min-h-screen bg-black max-w-md mx-auto relative">
      <Header />
      
      <main className="px-4 py-4 pb-32">
        <h1 className="text-2xl font-bold text-white mb-4">Minhas Vendas</h1>
        
        {/* Resumo do Mes */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
            <p className="text-xs text-gray-500 mb-1">Vendas Totais</p>
            <p className="text-lg font-bold text-white">
              <span className="text-[#5BE096]">R$</span> 1.250,00
            </p>
          </div>
          <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
            <p className="text-xs text-gray-500 mb-1">Pedidos Pendentes</p>
            <p className="text-lg font-bold text-white">3</p>
          </div>
        </div>
        
        {/* Lista de Produtos */}
        <h2 className="text-sm font-medium text-gray-400 mb-3">Meus Produtos ({mockProducts.length})</h2>
        <div className="flex flex-col gap-3">
          {mockProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
      
      <FloatingActionButton />
      <BottomNavigation activeTab="Minhas Vendas" />
    </div>
  )
}
