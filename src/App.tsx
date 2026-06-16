import { useState, useEffect } from "react";
import { GADGETS, Gadget } from "./data/gadgets";
import { GadgetCard } from "./components/gadget-card";
import { FilterBar } from "./components/filter-bar";
import { WishlistDrawer } from "./components/wishlist-drawer";
import { Button } from "./components/ui/button";
import { Sheet, SheetTrigger } from "./components/ui/sheet";
import { Heart, Cpu, Sparkles, Zap, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState<string[]>([]);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("gadget-wishlist");
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse favorites", e);
      }
    }
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem("gadget-wishlist", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const isFav = prev.includes(id);
      if (isFav) {
        toast.info("Removed from wishlist");
        return prev.filter((favId) => favId !== id);
      } else {
        toast.success("Added to wishlist");
        return [...prev, id];
      }
    });
  };

  const filteredGadgets = GADGETS.filter((gadget) => {
    const matchesSearch = gadget.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         gadget.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || gadget.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const favoriteGadgets = GADGETS.filter((g) => favorites.includes(g.id));

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 transition-transform group-hover:rotate-12">
              <Cpu className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight">MediaGadgets</span>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="relative gap-2 rounded-full border-border/50 bg-card/50 hover:bg-card">
                <Heart className="h-4 w-4" />
                <span className="hidden sm:inline">Wishlist</span>
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground animate-in zoom-in">
                    {favorites.length}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <WishlistDrawer favorites={favoriteGadgets} onRemove={toggleFavorite} />
          </Sheet>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-16">
        {/* Hero Section */}
        <section className="text-center space-y-6 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              <Sparkles className="h-3 w-3" />
              The Future of Media
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight lg:text-7xl bg-gradient-to-b from-foreground to-foreground/50 bg-clip-text text-transparent">
              Next-Gen Gear for <br />
              <span className="text-primary">Modern Creators</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
              Discover the most advanced cameras, audio equipment, and streaming tools curated for professionals and enthusiasts.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <FilterBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          </motion.div>
        </section>

        {/* Gadget Grid */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">
              {searchQuery ? "Search Results" : selectedCategory === "All" ? "Featured Gadgets" : `${selectedCategory} Collection`}
              <span className="ml-2 text-sm font-normal text-muted-foreground">({filteredGadgets.length})</span>
            </h2>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredGadgets.map((gadget) => (
                <motion.div
                  key={gadget.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <GadgetCard
                    gadget={gadget}
                    isFavorite={favorites.includes(gadget.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredGadgets.length === 0 && (
            <div className="text-center py-20 bg-muted/20 rounded-3xl border border-dashed border-border">
              <p className="text-lg font-medium">No gadgets found matching your criteria</p>
              <Button 
                variant="link" 
                onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
                className="text-primary"
              >
                Clear all filters
              </Button>
            </div>
          )}
        </section>

        {/* Features Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-16 border-y border-border/50">
          {[
            { icon: Zap, title: "Next-Gen Tech", desc: "Always featuring the latest hardware releases." },
            { icon: ShieldCheck, title: "Premium Quality", desc: "Only high-end, professional-grade equipment." },
            { icon: Sparkles, title: "Curated Choice", desc: "Each gadget is hand-selected by our media experts." }
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <feature.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 bg-muted/30">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
              <Cpu className="h-4 w-4" />
            </div>
            <span className="font-bold text-lg">MediaGadgets</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 MediaGadgets. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="hover:text-primary transition-colors">Instagram</a>
            <a href="#" className="hover:text-primary transition-colors">GitHub</a>
          </div>
        </div>
      </footer>

      <Toaster position="bottom-right" theme="dark" closeButton />
    </div>
  );
}

export default App;
