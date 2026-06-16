import { Gadget } from "@/data/gadgets";
import { DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Check } from "lucide-react";

interface GadgetDetailProps {
  gadget: Gadget;
}

export function GadgetDetail({ gadget }: GadgetDetailProps) {
  return (
    <DialogContent className="sm:max-w-[700px] overflow-hidden p-0 bg-background/95 backdrop-blur-xl border-border/50">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative aspect-square md:aspect-auto h-full overflow-hidden bg-muted">
          <img
            src={gadget.image}
            alt={gadget.title}
            className="h-full w-full object-cover"
          />
          <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
            {gadget.category}
          </Badge>
        </div>
        
        <div className="p-6 md:p-8 flex flex-col gap-6 max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold tracking-tight">
              {gadget.title}
            </DialogTitle>
            <div className="text-3xl font-bold text-primary mt-2">
              ${gadget.price.toLocaleString()}
            </div>
          </DialogHeader>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
              Description
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              {gadget.description}
            </p>
          </div>
          
          <Separator />
          
          <div className="space-y-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
              Specifications
            </h4>
            <div className="grid grid-cols-1 gap-3">
              {gadget.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">{spec.label}</span>
                  <span className="font-medium">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
              Key Features
            </h4>
            <ul className="grid grid-cols-1 gap-2">
              {gadget.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </DialogContent>
  );
}
