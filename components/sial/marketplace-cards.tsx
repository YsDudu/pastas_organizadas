"use client"

import { Star, Package } from "lucide-react"

interface MarketplaceProduct {
  id: string
  productName: string
  sellerName: string
  price: number
  rating: number
  reviewCount: number
}

const mockProducts: MarketplaceProduct[] = [
  {
    id: "1",
    productName: "Camiseta Premium Oversized",
    sellerName: "Marina Store",
    price: 89.90,
    rating: 4.8,
    reviewCount: 120,
  },
  {
    id: "2",
    productName: "Fone Bluetooth Pro Max",
    sellerName: "TechShop BR",
    price: 299.90,
    rating: 4.9,
    reviewCount: 256,
  },
  {
    id: "3",
    productName: "Colar Dourado Minimalista",
    sellerName: "Joias da Lu",
    price: 159.90,
    rating: 4.7,
    reviewCount: 89,
  },
  {
    id: "4",
    productName: "Tenis Running Ultra",
    sellerName: "SportMax",
    price: 449.90,
    rating: 4.6,
    reviewCount: 312,
  },
  {
    id: "5",
    productName: "Bolsa Couro Ecologico",
    sellerName: "Moda Sustentavel",
    price: 189.90,
    rating: 4.5,
    reviewCount: 78,
  },
]

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

function StarRating({ rating, reviewCount }: { rating: number; reviewCount: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= Math.floor(rating)
                ? "text-[#5BE096] fill-[#5BE096]"
                : star <= rating
                ? "text-[#5BE096] fill-[#5BE096]/50"
                : "text-gray-600"
            }`}
          />
        ))}
      </div>
      <span className="text-sm text-gray-400">
        {rating.toFixed(1)} - {reviewCount} avaliacoes
      </span>
    </div>
  )
}

function MarketplaceCard({ product }: { product: MarketplaceProduct }) {
  return (
    <article className="bg-[#121212] rounded-2xl overflow-hidden border border-[#2a2a2a] hover:border-[#0B5D1E]/50 transition-colors">
      {/* Product Image */}
      <div className="aspect-[4/3] w-full bg-[#1a1a1a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-2 text-gray-600">
          <Package className="h-16 w-16" />
          <span className="text-xs">Imagem do Produto</span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-bold text-white text-lg mb-1">{product.productName}</h3>
        <p className="text-sm text-gray-500 mb-3">Vendido por: {product.sellerName}</p>
        
        <StarRating rating={product.rating} reviewCount={product.reviewCount} />
        
        <p className="text-2xl font-bold text-[#5BE096] mt-4 mb-4">
          {formatCurrency(product.price)}
        </p>
        
        <button className="w-full py-3.5 bg-[#0B5D1E] text-[#5BE096] font-semibold rounded-xl border border-[#5BE096]/30 hover:bg-[#0a4a18] hover:border-[#5BE096]/50 transition-all min-h-[44px]">
          Ver Detalhes
        </button>
      </div>
    </article>
  )
}

export function MarketplaceCards() {
  return (
    <div className="px-4 pb-28">
      <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span className="w-1 h-5 bg-gradient-to-b from-[#5BE096] to-[#0B5D1E] rounded-full" />
        Produtos em Destaque
      </h2>
      <div className="flex flex-col gap-4">
        {mockProducts.map((product) => (
          <MarketplaceCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
