import { ShoppingCart, Search, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
  onSearchChange?: (value: string) => void;
}

export default function Header({ cartItemCount = 0, onCartClick, onSearchChange }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearchChange?.(value);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <button
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-menu"
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="text-xl font-bold tracking-tight sm:text-2xl" data-testid="text-logo">
            Custom Ownlet
          </div>

          <div className="hidden flex-1 max-w-md mx-8 lg:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="pl-9"
                data-testid="input-search"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" data-testid="button-account">
              <User className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={onCartClick}
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -right-1 -top-1 h-5 min-w-5 rounded-full p-0 text-xs flex items-center justify-center"
                  data-testid="badge-cart-count"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="pl-9"
                data-testid="input-search-mobile"
              />
            </div>
          </div>
        )}
      </div>

      <nav className="border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-12 items-center gap-6 overflow-x-auto">
            <button className="whitespace-nowrap text-sm font-medium hover-elevate px-3 py-1 rounded-md" data-testid="link-new-arrivals">
              New Arrivals
            </button>
            <button className="whitespace-nowrap text-sm font-medium hover-elevate px-3 py-1 rounded-md" data-testid="link-tech">
              Tech
            </button>
            <button className="whitespace-nowrap text-sm font-medium hover-elevate px-3 py-1 rounded-md" data-testid="link-fashion">
              Fashion
            </button>
            <button className="whitespace-nowrap text-sm font-medium hover-elevate px-3 py-1 rounded-md" data-testid="link-home">
              Home & Office
            </button>
            <button className="whitespace-nowrap text-sm font-medium hover-elevate px-3 py-1 rounded-md" data-testid="link-sale">
              Sale
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
