import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface CollectionCardProps {
  title: string;
  image: string;
  itemCount: number;
  onClick?: () => void;
}

export default function CollectionCard({ title, image, itemCount, onClick }: CollectionCardProps) {
  return (
    <Card
      className="group overflow-hidden hover-elevate active-elevate-2 cursor-pointer"
      onClick={onClick}
      data-testid={`card-collection-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-2xl font-bold" data-testid={`text-collection-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {title}
          </h3>
          <p className="mt-1 text-sm text-white/90" data-testid={`text-item-count-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {itemCount} items
          </p>
          <div className="mt-3 flex items-center gap-2 text-sm font-medium">
            <span>Shop Now</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </Card>
  );
}
