import { Header } from "@/components/sial/header"
import { SearchBar } from "@/components/sial/search-bar"
import { MarketplaceCards } from "@/components/sial/marketplace-cards"
import { FloatingActionButton } from "@/components/sial/floating-action-button"
import { BottomNavigation } from "@/components/sial/bottom-navigation"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black max-w-md mx-auto relative">
      <Header />
      
      <main className="overflow-y-auto">
        <SearchBar />
        <MarketplaceCards />
      </main>
      
      <FloatingActionButton />
      <BottomNavigation activeTab="Home" />
    </div>
  )
}
