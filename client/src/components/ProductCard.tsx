import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: "Sale" | "New";
  onAddToCart?: (id: string) => void;
}

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  badge,
  onAddToCart
}: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  const handleAddToCart = () => {
    onAddToCart?.(id);
    console.log('Added to cart:', id);
  };

  return (
    <Card
      className="group overflow-hidden hover-elevate cursor-pointer"
      onMouseEnter={() => setShowQuickAdd(true)}
      onMouseLeave={() => setShowQuickAdd(false)}
      data-testid={`card-product-${id}`}
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {badge && (
          <Badge
            variant={badge === "Sale" ? "destructive" : "default"}
            className="absolute left-2 top-2"
            data-testid={`badge-${badge.toLowerCase()}-${id}`}
          >
            {badge}
          </Badge>
        )}

        <Button
          variant="ghost"
          size="icon"
          className={`absolute right-2 top-2 bg-background/80 backdrop-blur-sm ${
            isWishlisted ? "text-destructive" : ""
          }`}
          onClick={(e) => {
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
          data-testid={`button-wishlist-${id}`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} />
        </Button>

        {showQuickAdd && (
          <div className="absolute inset-x-0 bottom-0 p-4">
            <Button
              className="w-full"
              onClick={(e) => {
                e.stopPropagation();
                handleAddToCart();
              }}
              data-testid={`button-quick-add-${id}`}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Quick Add
            </Button>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-base line-clamp-2" data-testid={`text-product-name-${id}`}>
          {name}
        </h3>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-bold" data-testid={`text-price-${id}`}>
            ${price}
          </span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${id}`}>
              ${originalPrice}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
