"use client"

import { useState } from "react"
import Link from "next/link"
import { 
  ArrowLeft, 
  Sun, 
  Moon, 
  Type, 
  Languages,
  Building2,
  CreditCard,
  Receipt,
  Truck,
  Bell,
  Package,
  MessageCircle,
  BarChart3,
  Lock,
  Smartphone,
  ShieldCheck,
  HelpCircle,
  MessageSquare,
  FileText,
  LogOut,
  Trash2,
  ChevronRight
} from "lucide-react"

export default function ConfiguracoesPage() {
  const [darkMode, setDarkMode] = useState(true)
  const [novosPedidos, setNovosPedidos] = useState(true)
  const [estoqueBaixo, setEstoqueBaixo] = useState(true)
  const [mensagensClientes, setMensagensClientes] = useState(false)
  const [resumoDiario, setResumoDiario] = useState(true)
  const [fontSize, setFontSize] = useState(1) // 0: pequeno, 1: medio, 2: grande

  return (
    <div className="min-h-screen bg-[#09090b] max-w-md mx-auto font-sans">
      {/* Header Simples */}
      <header className="sticky top-0 z-50 flex items-center px-4 py-4 bg-[#09090b] border-b border-[#27272a]">
        <Link 
          href="/"
          className="p-2 -ml-2 rounded-full hover:bg-white/5 transition-colors"
          aria-label="Voltar"
        >
          <ArrowLeft className="h-6 w-6 text-white" />
        </Link>
        <h1 className="flex-1 text-center text-lg font-semibold text-white pr-8">Configurações</h1>
      </header>

      <div className="px-4 py-6 space-y-6 pb-12">
        
        {/* Aparência e Acessibilidade */}
        <section>
          <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3 px-1">
            Aparência e Acessibilidade
          </h2>
          <div className="bg-[#18181b] rounded-xl overflow-hidden divide-y divide-[#27272a]">
            {/* Tema do App */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                {darkMode ? (
                  <Moon className="h-5 w-5 text-[#5BE096]" />
                ) : (
                  <Sun className="h-5 w-5 text-[#5BE096]" />
                )}
                <span className="text-white">Tema do Aplicativo</span>
              </div>
              <Switch enabled={darkMode} onToggle={() => setDarkMode(!darkMode)} />
            </div>

            {/* Tamanho do Texto */}
            <div className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <Type className="h-5 w-5 text-[#5BE096]" />
                <span className="text-white">Tamanho do Texto</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => setFontSize(0)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    fontSize === 0 
                      ? "bg-[#5BE096] text-[#0B5D1E]" 
                      : "bg-[#27272a] text-gray-400 hover:bg-[#3f3f46]"
                  }`}
                >
                  A-
                </button>
                <button
                  onClick={() => setFontSize(1)}
                  className={`px-4 py-2 rounded-lg text-base font-medium transition-colors ${
                    fontSize === 1 
                      ? "bg-[#5BE096] text-[#0B5D1E]" 
                      : "bg-[#27272a] text-gray-400 hover:bg-[#3f3f46]"
                  }`}
                >
                  A
                </button>
                <button
                  onClick={() => setFontSize(2)}
                  className={`px-4 py-2 rounded-lg text-lg font-medium transition-colors ${
                    fontSize === 2 
                      ? "bg-[#5BE096] text-[#0B5D1E]" 
                      : "bg-[#27272a] text-gray-400 hover:bg-[#3f3f46]"
                  }`}
                >
                  A+
                </button>
              </div>
            </div>

            {/* Fonte do Sistema */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Languages className="h-5 w-5 text-[#5BE096]" />
                <span className="text-white">Fonte do Sistema</span>
              </div>
              <select className="bg-[#27272a] text-white text-sm rounded-lg px-3 py-2 border-none focus:ring-2 focus:ring-[#5BE096] outline-none">
                <option>Padrão</option>
                <option>Maior Legibilidade</option>
                <option>Dislexia</option>
              </select>
            </div>
          </div>
        </section>

        {/* Gerenciamento da Loja */}
        <section>
          <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3 px-1">
            Gerenciamento da Loja
          </h2>
          <div className="bg-[#18181b] rounded-xl overflow-hidden divide-y divide-[#27272a]">
            <ListItem icon={Building2} label="Informações do Negócio" subtitle="CNPJ, Nome da Loja, Endereço" />
            <ListItem icon={CreditCard} label="Métodos de Pagamento" subtitle="PIX, Cartão, Maquininha" />
            <ListItem icon={Receipt} label="Taxas e Impostos" subtitle="Configurar tributação" />
            <ListItem icon={Truck} label="Opções de Frete/Entrega" subtitle="Taxas e integrações" />
          </div>
        </section>

        {/* Notificações */}
        <section>
          <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3 px-1">
            Notificações
          </h2>
          <div className="bg-[#18181b] rounded-xl overflow-hidden divide-y divide-[#27272a]">
            <ToggleItem 
              icon={Bell} 
              label="Novos Pedidos" 
              enabled={novosPedidos} 
              onToggle={() => setNovosPedidos(!novosPedidos)} 
            />
            <ToggleItem 
              icon={Package} 
              label="Estoque Baixo" 
              enabled={estoqueBaixo} 
              onToggle={() => setEstoqueBaixo(!estoqueBaixo)} 
            />
            <ToggleItem 
              icon={MessageCircle} 
              label="Mensagens de Clientes" 
              enabled={mensagensClientes} 
              onToggle={() => setMensagensClientes(!mensagensClientes)} 
            />
            <ToggleItem 
              icon={BarChart3} 
              label="Resumo de Vendas Diário" 
              enabled={resumoDiario} 
              onToggle={() => setResumoDiario(!resumoDiario)} 
            />
          </div>
        </section>

        {/* Conta e Segurança */}
        <section>
          <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3 px-1">
            Conta e Segurança
          </h2>
          <div className="bg-[#18181b] rounded-xl overflow-hidden divide-y divide-[#27272a]">
            <ListItem icon={Lock} label="Alterar Senha" />
            <ListItem icon={ShieldCheck} label="Autenticação em Dois Fatores (2FA)" />
            <ListItem icon={Smartphone} label="Gerenciar Dispositivos Conectados" />
          </div>
        </section>

        {/* Suporte e Sobre */}
        <section>
          <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3 px-1">
            Suporte e Sobre
          </h2>
          <div className="bg-[#18181b] rounded-xl overflow-hidden divide-y divide-[#27272a]">
            <ListItem icon={HelpCircle} label="Central de Ajuda / FAQ" />
            <ListItem icon={MessageSquare} label="Falar com o Suporte" subtitle="WhatsApp" />
            <ListItem icon={FileText} label="Termos de Uso e Privacidade" />
            <div className="p-4 flex items-center justify-between">
              <span className="text-gray-500 text-sm">Versão do App</span>
              <span className="text-gray-600 text-sm">v1.0.4</span>
            </div>
          </div>
        </section>

        {/* Zona de Perigo */}
        <section>
          <h2 className="text-xs font-medium text-red-500/70 uppercase tracking-wider mb-3 px-1">
            Zona de Perigo
          </h2>
          <div className="bg-[#18181b] rounded-xl overflow-hidden divide-y divide-[#27272a]">
            <button className="w-full flex items-center gap-3 p-4 hover:bg-white/5 transition-colors">
              <LogOut className="h-5 w-5 text-red-500" />
              <span className="text-red-500 font-medium">Sair da Conta</span>
            </button>
            <button className="w-full flex items-center gap-3 p-4 hover:bg-white/5 transition-colors">
              <Trash2 className="h-5 w-5 text-red-400/70" />
              <span className="text-red-400/70 text-sm">Excluir Conta</span>
            </button>
          </div>
        </section>

      </div>
    </div>
  )
}

function Switch({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`relative w-11 h-6 rounded-full transition-colors ${
        enabled ? "bg-emerald-400" : "bg-zinc-600"
      }`}
      aria-label="Alternar"
    >
      <span 
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200 ${
          enabled ? "translate-x-5" : "translate-x-0"
        }`} 
      />
    </button>
  )
}

function ListItem({ 
  icon: Icon, 
  label, 
  subtitle 
}: { 
  icon: React.ElementType
  label: string
  subtitle?: string 
}) {
  return (
    <button className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors">
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-[#5BE096]" />
        <div className="text-left">
          <span className="text-white block">{label}</span>
          {subtitle && <span className="text-gray-500 text-sm">{subtitle}</span>}
        </div>
      </div>
      <ChevronRight className="h-5 w-5 text-gray-600" />
    </button>
  )
}

function ToggleItem({ 
  icon: Icon, 
  label, 
  enabled, 
  onToggle 
}: { 
  icon: React.ElementType
  label: string
  enabled: boolean
  onToggle: () => void 
}) {
  return (
    <div className="flex items-center justify-between p-4">
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-[#5BE096]" />
        <span className="text-white">{label}</span>
      </div>
      <Switch enabled={enabled} onToggle={onToggle} />
    </div>
  )
}
