"use client"

import { MoreVertical, Package } from "lucide-react"

interface Product {
  id: string
  name: string
  sku: string
  price: number
  stock: number
  image?: string
}

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Camiseta Básica Preta",
    sku: "CAM-001",
    price: 49.90,
    stock: 25,
  },
  {
    id: "2",
    name: "Calça Jeans Slim",
    sku: "CAL-002",
    price: 129.90,
    stock: 15,
  },
  {
    id: "3",
    name: "Tênis Esportivo Running",
    sku: "TEN-003",
    price: 299.90,
    stock: 8,
  },
  {
    id: "4",
    name: "Jaqueta Corta-Vento",
    sku: "JAQ-004",
    price: 189.90,
    stock: 12,
  },
  {
    id: "5",
    name: "Boné Snapback Classic",
    sku: "BON-005",
    price: 59.90,
    stock: 30,
  },
]

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex items-center gap-3 bg-[#121212] p-4 rounded-2xl border border-[#2a2a2a] hover:border-[#5BE096]/30 shadow-lg shadow-black/20 transition-all group">
      <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-[#0B5D1E]/40 to-[#063010]/60 flex items-center justify-center flex-shrink-0 border border-[#5BE096]/20">
        <Package className="h-7 w-7 text-[#5BE096]" />
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-white truncate">{product.name}</h3>
        <p className="text-xs text-gray-500 mt-0.5">SKU: {product.sku}</p>
        <div className="flex items-center justify-between mt-2">
          <p className="text-sm font-bold text-[#5BE096]">{formatCurrency(product.price)}</p>
          <p className="text-xs text-gray-400 bg-[#1a1a1a] px-2 py-0.5 rounded-full">Estoque: {product.stock} un</p>
        </div>
      </div>
      
      <button 
        className="p-2 rounded-full hover:bg-[#5BE096]/10 transition-colors flex-shrink-0"
        aria-label="Opções do produto"
      >
        <MoreVertical className="h-5 w-5 text-gray-400 group-hover:text-[#5BE096]" />
      </button>
    </div>
  )
}

export function ProductList() {
  return (
    <div className="px-4 pb-24">
      <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="w-1 h-5 bg-gradient-to-b from-[#5BE096] to-[#0B5D1E] rounded-full" />
        Meus Produtos
      </h2>
      <div className="flex flex-col gap-3">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
