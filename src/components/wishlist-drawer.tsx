import { Gadget } from "@/data/gadgets";
import { SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Trash2, ShoppingCart, ExternalLink } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface WishlistDrawerProps {
  favorites: Gadget[];
  onRemove: (id: string) => void;
}

export function WishlistDrawer({ favorites, onRemove }: WishlistDrawerProps) {
  const totalValue = favorites.reduce((sum, item) => sum + item.price, 0);

  return (
    <SheetContent className="w-full sm:max-w-md flex flex-col gap-0 p-0 border-l border-border/50 bg-background/95 backdrop-blur-xl">
      <div className="p-6 pb-4">
        <SheetHeader>
          <SheetTitle className="text-2xl font-bold flex items-center gap-2">
            My Wishlist
            <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full font-medium">
              {favorites.length}
            </span>
          </SheetTitle>
          <SheetDescription>
            Your curated collection of premium gadgets.
          </SheetDescription>
        </SheetHeader>
      </div>

      <Separator />

      <ScrollArea className="flex-1 px-6">
        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground">
            <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center mb-4">
              <ShoppingCart className="h-8 w-8 opacity-20" />
            </div>
            <p className="font-medium">Your wishlist is empty</p>
            <p className="text-sm">Start exploring and save your favorites!</p>
          </div>
        ) : (
          <div className="space-y-6 py-6">
            {favorites.map((gadget) => (
              <div key={gadget.id} className="group relative flex gap-4 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-muted">
                  <img
                    src={gadget.image}
                    alt={gadget.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between py-1">
                  <div>
                    <h4 className="font-semibold text-sm line-clamp-1">{gadget.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1 uppercase tracking-tight font-medium">
                      {gadget.category}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">${gadget.price.toLocaleString()}</span>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => onRemove(gadget.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      {favorites.length > 0 && (
        <div className="p-6 bg-muted/30 border-t border-border/50">
          <div className="flex items-center justify-between mb-4">
            <span className="text-muted-foreground font-medium">Estimated Total</span>
            <span className="text-xl font-bold">${totalValue.toLocaleString()}</span>
          </div>
          <Button className="w-full h-12 text-md font-semibold gap-2 shadow-lg shadow-primary/20">
            View All in Catalog
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      )}
    </SheetContent>
  );
}
