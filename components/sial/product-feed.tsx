"use client"

import { Heart, MessageCircle, Bookmark, BadgeCheck, Package } from "lucide-react"

interface FeedProduct {
  id: string
  sellerName: string
  sellerAvatar: string
  isVerified: boolean
  productName: string
  description: string
  price: number
  likes: number
  comments: number
}

const mockFeedProducts: FeedProduct[] = [
  {
    id: "1",
    sellerName: "Marina Store",
    sellerAvatar: "M",
    isVerified: true,
    productName: "Camiseta Premium Oversized",
    description: "Camiseta 100% algodao premium com corte oversized. Conforto e estilo para o dia a dia.",
    price: 89.90,
    likes: 234,
    comments: 18,
  },
  {
    id: "2",
    sellerName: "TechShop BR",
    sellerAvatar: "T",
    isVerified: true,
    productName: "Fone Bluetooth Pro Max",
    description: "Audio de alta qualidade com cancelamento de ruido ativo. Bateria de 40h.",
    price: 299.90,
    likes: 567,
    comments: 42,
  },
  {
    id: "3",
    sellerName: "Joias da Lu",
    sellerAvatar: "J",
    isVerified: false,
    productName: "Colar Dourado Minimalista",
    description: "Colar banhado a ouro 18k. Design elegante e atemporal para todas as ocasioes.",
    price: 159.90,
    likes: 189,
    comments: 12,
  },
]

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

function ProductPostCard({ product }: { product: FeedProduct }) {
  return (
    <article className="bg-black border-b border-[#1a1a1a]">
      {/* Post Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#5BE096] to-[#0B5D1E] p-[2px]">
            <div className="h-full w-full rounded-full bg-[#1a1a1a] flex items-center justify-center">
              <span className="text-sm font-semibold text-white">{product.sellerAvatar}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-white text-sm">{product.sellerName}</span>
            {product.isVerified && (
              <BadgeCheck className="h-4 w-4 text-[#5BE096] fill-[#5BE096]" />
            )}
          </div>
        </div>
        <button className="text-[#5BE096] text-sm font-semibold hover:text-[#4bc882] transition-colors min-h-[44px] flex items-center">
          Seguir
        </button>
      </div>

      {/* Product Image */}
      <div className="aspect-square w-full bg-[#121212] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-gray-600">
          <Package className="h-20 w-20" />
          <span className="text-sm">Imagem do Produto</span>
        </div>
      </div>

      {/* Interaction Bar */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1.5 min-h-[44px] min-w-[44px] justify-center" aria-label="Curtir">
            <Heart className="h-6 w-6 text-white hover:text-[#5BE096] transition-colors" />
            <span className="text-sm text-gray-400">{product.likes}</span>
          </button>
          <button className="flex items-center gap-1.5 min-h-[44px] min-w-[44px] justify-center" aria-label="Comentar">
            <MessageCircle className="h-6 w-6 text-white hover:text-[#5BE096] transition-colors" />
            <span className="text-sm text-gray-400">{product.comments}</span>
          </button>
        </div>
        <button className="min-h-[44px] min-w-[44px] flex items-center justify-center" aria-label="Salvar">
          <Bookmark className="h-6 w-6 text-white hover:text-[#5BE096] transition-colors" />
        </button>
      </div>

      {/* Product Info */}
      <div className="px-4 pb-4">
        <p className="text-xl font-bold text-[#5BE096] mb-1">{formatCurrency(product.price)}</p>
        <h3 className="font-bold text-white mb-1">{product.productName}</h3>
        <p className="text-sm text-gray-400 line-clamp-2 mb-3">{product.description}</p>
        <button className="w-full py-3 bg-[#0B5D1E] text-[#5BE096] font-semibold rounded-lg hover:bg-[#0a4a18] transition-colors min-h-[44px]">
          Comprar Agora
        </button>
      </div>
    </article>
  )
}

export function ProductFeed() {
  return (
    <div className="pb-24">
      {mockFeedProducts.map((product) => (
        <ProductPostCard key={product.id} product={product} />
      ))}
    </div>
  )
}
