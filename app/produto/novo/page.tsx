"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Eye, Settings, Bell, Camera, Package } from "lucide-react"
import { BottomNavigation } from "@/components/sial/bottom-navigation"

export default function NovoProdutoPage() {
  return (
    <div className="min-h-screen bg-black max-w-md mx-auto relative">
      {/* Header */}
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
          <button 
            className="p-3 rounded-full hover:bg-white/5 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Configuracoes"
          >
            <Settings className="h-5 w-5 text-[#5BE096]" />
          </button>
          <button 
            className="relative p-3 rounded-full hover:bg-white/5 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Notificacoes"
          >
            <Bell className="h-5 w-5 text-[#5BE096]" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#5BE096]" />
          </button>
        </div>
      </header>

      {/* Page Title */}
      <div className="flex items-center gap-3 px-4 py-4">
        <Link 
          href="/"
          className="p-2 rounded-full hover:bg-white/5 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Voltar"
        >
          <ArrowLeft className="h-6 w-6 text-white" />
        </Link>
        <h1 className="text-2xl font-bold text-white">Novo Produto</h1>
      </div>

      {/* Form */}
      <form className="px-4 pb-32 space-y-4">
        {/* Image Upload Area */}
        <div className="bg-zinc-900 border-2 border-dashed border-zinc-700 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-[#5BE096]/50 transition-colors">
          <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center">
            <Camera className="h-8 w-8 text-[#5BE096]" />
          </div>
          <p className="text-gray-400 text-sm text-center">Adicionar Imagens do Produto</p>
          <p className="text-gray-600 text-xs">PNG, JPG ate 5MB</p>
        </div>

        {/* Product Title */}
        <div className="space-y-2">
          <label htmlFor="titulo" className="text-sm text-gray-400">Titulo do Produto</label>
          <input
            id="titulo"
            type="text"
            placeholder="Ex: Bolsa Couro Ecologico"
            className="w-full bg-zinc-900 text-white placeholder:text-gray-600 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#5BE096]/40 transition-all"
          />
        </div>

        {/* Price */}
        <div className="space-y-2">
          <label htmlFor="valor" className="text-sm text-gray-400">Valor</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5BE096] font-medium">R$</span>
            <input
              id="valor"
              type="text"
              placeholder="0,00"
              className="w-full bg-zinc-900 text-white placeholder:text-gray-600 rounded-xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#5BE096]/40 transition-all"
            />
          </div>
        </div>

        {/* Category */}
        <div className="space-y-2">
          <label htmlFor="categoria" className="text-sm text-gray-400">Categoria</label>
          <select
            id="categoria"
            className="w-full bg-zinc-900 text-gray-400 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#5BE096]/40 transition-all appearance-none cursor-pointer"
            defaultValue=""
          >
            <option value="" disabled>Selecione uma categoria</option>
            <option value="roupas">Roupas</option>
            <option value="acessorios">Acessorios</option>
            <option value="eletronicos">Eletronicos</option>
            <option value="casa">Casa e Decoracao</option>
            <option value="beleza">Beleza</option>
            <option value="outros">Outros</option>
          </select>
        </div>

        {/* Stock */}
        <div className="space-y-2">
          <label htmlFor="estoque" className="text-sm text-gray-400">Quantidade em Estoque</label>
          <input
            id="estoque"
            type="number"
            placeholder="0"
            min="0"
            className="w-full bg-zinc-900 text-white placeholder:text-gray-600 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#5BE096]/40 transition-all"
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label htmlFor="descricao" className="text-sm text-gray-400">Descricao do Produto</label>
          <textarea
            id="descricao"
            rows={4}
            placeholder="Descreva os detalhes do item..."
            className="w-full bg-zinc-900 text-white placeholder:text-gray-600 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#5BE096]/40 transition-all resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-[#0B5D1E] hover:bg-[#0a4a18] text-white font-semibold py-4 rounded-xl transition-colors mt-6"
        >
          Salvar Produto
        </button>
      </form>

      <BottomNavigation />
    </div>
  )
}
