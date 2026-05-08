"use client"

import { useState } from "react"
import Image from "next/image"
import { Header } from "@/components/sial/header"
import { BottomNavigation } from "@/components/sial/bottom-navigation"
import { Package, Star, RefreshCw, CreditCard, Truck, FileText, ChevronRight } from "lucide-react"

type OrderStatus = "pendente" | "processando" | "enviado" | "entregue" | "cancelado"

interface Order {
  id: string
  orderNumber: string
  date: string
  totalValue: number
  status: OrderStatus
  product: {
    name: string
    seller: string
    price: number
    image?: string
  }
}

const mockOrders: Order[] = [
  {
    id: "1",
    orderNumber: "123-4567890-1234567",
    date: "28 de abril de 2026",
    totalValue: 189.90,
    status: "entregue",
    product: {
      name: "Fone de Ouvido Bluetooth Premium",
      seller: "TechStore Oficial",
      price: 189.90
    }
  },
  {
    id: "2",
    orderNumber: "123-4567890-7654321",
    date: "2 de maio de 2026",
    totalValue: 459.00,
    status: "enviado",
    product: {
      name: "Smartwatch Fitness Pro",
      seller: "Eletrônicos BR",
      price: 459.00
    }
  },
  {
    id: "3",
    orderNumber: "123-4567890-9876543",
    date: "3 de maio de 2026",
    totalValue: 79.90,
    status: "pendente",
    product: {
      name: "Carregador Turbo USB-C",
      seller: "Acessórios Mobile",
      price: 79.90
    }
  },
  {
    id: "4",
    orderNumber: "123-4567890-1122334",
    date: "1 de maio de 2026",
    totalValue: 299.00,
    status: "processando",
    product: {
      name: "Caixa de Som Portátil",
      seller: "Som & Música",
      price: 299.00
    }
  },
  {
    id: "5",
    orderNumber: "123-4567890-5566778",
    date: "20 de abril de 2026",
    totalValue: 149.90,
    status: "cancelado",
    product: {
      name: "Cabo HDMI 4K 2 metros",
      seller: "Cabos Express",
      price: 149.90
    }
  }
]

const filters = [
  { id: "todos", label: "Todos" },
  { id: "aberto", label: "Em aberto" },
  { id: "enviados", label: "Enviados" },
  { id: "cancelados", label: "Cancelados" }
]

function getStatusConfig(status: OrderStatus) {
  switch (status) {
    case "entregue":
      return { label: "Entregue", color: "text-emerald-400", bg: "bg-emerald-500/10" }
    case "enviado":
      return { label: "Enviado", color: "text-blue-400", bg: "bg-blue-500/10" }
    case "pendente":
      return { label: "Pagamento pendente", color: "text-amber-400", bg: "bg-amber-500/10" }
    case "processando":
      return { label: "Em processamento", color: "text-orange-400", bg: "bg-orange-500/10" }
    case "cancelado":
      return { label: "Cancelado", color: "text-red-400", bg: "bg-red-500/10" }
    default:
      return { label: status, color: "text-gray-400", bg: "bg-gray-500/10" }
  }
}

function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

function StarRating({ onRate }: { onRate?: (rating: number) => void }) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => {
            setRating(star)
            onRate?.(star)
          }}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className="p-0.5 transition-transform hover:scale-110"
          aria-label={`Avaliar ${star} estrela${star > 1 ? "s" : ""}`}
        >
          <Star
            className={`h-5 w-5 ${
              (hover || rating) >= star
                ? "fill-[#5BE096] text-[#5BE096]"
                : "text-gray-600"
            }`}
          />
        </button>
      ))}
    </div>
  )
}

function OrderCard({ order }: { order: Order }) {
  const [showRating, setShowRating] = useState(false)
  const statusConfig = getStatusConfig(order.status)

  return (
    <div className="bg-[#18181b] rounded-xl overflow-hidden">
      {/* Cabeçalho do Card */}
      <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-400">{order.date}</p>
          <p className="text-xs text-gray-500 mt-0.5">Pedido #{order.orderNumber}</p>
        </div>
        <p className="text-sm font-semibold text-white">{formatCurrency(order.totalValue)}</p>
      </div>

      {/* Status */}
      <div className="px-4 py-2 border-b border-zinc-800">
        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${statusConfig.color} ${statusConfig.bg}`}>
          {statusConfig.label}
        </span>
      </div>

      {/* Informações do Produto */}
      <div className="px-4 py-3 flex gap-3">
        <div className="h-16 w-16 rounded-lg bg-zinc-800 flex items-center justify-center flex-shrink-0">
          <Package className="h-8 w-8 text-gray-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-white truncate">{order.product.name}</h3>
          <p className="text-xs text-gray-500 mt-0.5">Vendedor: {order.product.seller}</p>
          <p className="text-sm font-semibold text-[#5BE096] mt-1">{formatCurrency(order.product.price)}</p>
        </div>
      </div>

      {/* Avaliação (apenas para entregues) */}
      {showRating && order.status === "entregue" && (
        <div className="px-4 py-3 border-t border-zinc-800 bg-zinc-900">
          <p className="text-xs text-gray-400 mb-2">Avalie este produto:</p>
          <StarRating onRate={(rating) => {
            setTimeout(() => setShowRating(false), 500)
          }} />
        </div>
      )}

      {/* Ações Contextuais */}
      <div className="px-4 py-3 border-t border-zinc-800 flex flex-wrap gap-2">
        {order.status === "pendente" && (
          <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 text-black font-medium text-sm rounded-lg hover:bg-emerald-400 transition-colors">
            <CreditCard className="h-4 w-4" />
            Atualizar pagamento
          </button>
        )}

        {order.status === "enviado" && (
          <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-zinc-600 text-white text-sm rounded-lg hover:bg-zinc-800 transition-colors">
            <Truck className="h-4 w-4" />
            Rastrear pacote
          </button>
        )}

        {order.status === "entregue" && (
          <>
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 text-black font-medium text-sm rounded-lg hover:bg-emerald-400 transition-colors">
              <RefreshCw className="h-4 w-4" />
              Comprar novamente
            </button>
            <button 
              onClick={() => setShowRating(!showRating)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 border border-zinc-600 text-white text-sm rounded-lg hover:bg-zinc-800 transition-colors"
            >
              <Star className="h-4 w-4" />
              Avaliar
            </button>
          </>
        )}

        {order.status === "processando" && (
          <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-zinc-600 text-white text-sm rounded-lg hover:bg-zinc-800 transition-colors">
            <Package className="h-4 w-4" />
            Acompanhar pedido
          </button>
        )}

        {/* Links sempre visíveis */}
        <div className="w-full flex items-center justify-between mt-2 pt-2 border-t border-zinc-800">
          <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-[#5BE096] transition-colors">
            <ChevronRight className="h-3 w-3" />
            Exibir detalhes do pedido
          </button>
          <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-[#5BE096] transition-colors">
            <FileText className="h-3 w-3" />
            Baixar fatura
          </button>
        </div>
      </div>
    </div>
  )
}

export default function PedidosPage() {
  const [activeFilter, setActiveFilter] = useState("todos")

  const filteredOrders = mockOrders.filter((order) => {
    if (activeFilter === "todos") return true
    if (activeFilter === "aberto") return order.status === "pendente" || order.status === "processando"
    if (activeFilter === "enviados") return order.status === "enviado"
    if (activeFilter === "cancelados") return order.status === "cancelado"
    return true
  })

  return (
    <div className="min-h-screen bg-black max-w-md mx-auto relative font-sans">
      <Header />

      {/* Título */}
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-xl font-bold text-white">Meus Pedidos</h1>
      </div>

      {/* Filtros */}
      <div className="px-4 py-2 flex gap-2 overflow-x-auto scrollbar-hide">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              activeFilter === filter.id
                ? "bg-[#5BE096] text-black"
                : "bg-zinc-900 text-gray-400 hover:bg-zinc-800"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Lista de Pedidos */}
      <div className="px-4 py-4 pb-24 flex flex-col gap-4">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Package className="h-16 w-16 text-gray-600 mb-4" />
            <p className="text-gray-400">Nenhum pedido encontrado</p>
            <p className="text-gray-600 text-sm mt-1">Tente alterar o filtro selecionado</p>
          </div>
        )}
      </div>

      <BottomNavigation activeTab="Meus Pedidos" />
    </div>
  )
}
