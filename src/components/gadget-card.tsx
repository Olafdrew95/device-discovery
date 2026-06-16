import { Gadget } from "@/data/gadgets";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Search } from "lucide-react";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { GadgetDetail } from "./gadget-detail";

interface GadgetCardProps {
  gadget: Gadget;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function GadgetCard({ gadget, isFavorite, onToggleFavorite }: GadgetCardProps) {
  return (
    <Card className="group overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:shadow-lg hover:shadow-primary/5">
      <Dialog>
        <DialogTrigger asChild>
          <div className="relative aspect-square cursor-pointer overflow-hidden">
            <img
              src={gadget.image}
              alt={gadget.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center">
              <div className="flex items-center gap-2 text-white font-medium">
                <Search className="w-5 h-5" />
                View Details
              </div>
            </div>
            <Badge className="absolute top-3 left-3 bg-background/80 backdrop-blur-md text-foreground border-none">
              {gadget.category}
            </Badge>
          </div>
        </DialogTrigger>
        <GadgetDetail gadget={gadget} />
      </Dialog>
      
      <CardHeader className="p-4 pb-0">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-semibold text-lg line-clamp-1">{gadget.title}</h3>
          <Button
            variant="ghost"
            size="icon"
            className={`h-8 w-8 rounded-full transition-colors ${
              isFavorite ? "text-red-500 hover:text-red-600 bg-red-50 dark:bg-red-950/30" : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(gadget.id);
            }}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="p-4 pt-2">
        <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
          {gadget.description}
        </p>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <span className="text-xl font-bold">${gadget.price.toLocaleString()}</span>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm" variant="secondary" className="font-medium">
              Explore
            </Button>
          </DialogTrigger>
          <GadgetDetail gadget={gadget} />
        </Dialog>
      </CardFooter>
    </Card>
  );
}
