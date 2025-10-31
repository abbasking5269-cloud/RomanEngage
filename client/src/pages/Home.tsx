import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import CollectionCard from "@/components/CollectionCard";
import ValueProposition from "@/components/ValueProposition";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ThemeToggle from "@/components/ThemeToggle";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@shared/schema";

import techCollectionImage from "@assets/generated_images/Tech_accessories_collection_cae110dc.png";
import fashionCollectionImage from "@assets/generated_images/Fashion_accessories_collection_f7ed77f3.png";
import homeOfficeImage from "@assets/generated_images/Home_office_collection_61aadf59.png";

interface CartItemWithProduct {
  id: string;
  productId: string;
  quantity: number;
  sessionId: string;
  product?: Product;
}

const collections = [
  {
    title: "Tech Accessories",
    image: techCollectionImage,
    itemCount: 24,
  },
  {
    title: "Fashion",
    image: fashionCollectionImage,
    itemCount: 18,
  },
  {
    title: "Home & Office",
    image: homeOfficeImage,
    itemCount: 32,
  },
];

export default function Home() {
  const { toast } = useToast();
  const [cartOpen, setCartOpen] = useState(false);

  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: cartData = [], refetch: refetchCart } = useQuery<CartItemWithProduct[]>({
    queryKey: ["/api/cart"],
  });

  const handleAddToCart = async (productId: string) => {
    try {
      await apiRequest("POST", "/api/cart", {
        productId,
        quantity: 1
      });
      
      await refetchCart();
      
      toast({
        title: "Added to cart",
        description: "Product has been added to your cart",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add product to cart",
        variant: "destructive"
      });
    }
  };

  const handleUpdateQuantity = async (id: string, quantity: number) => {
    try {
      await apiRequest("PATCH", `/api/cart/${id}`, { quantity });
      
      await refetchCart();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update quantity",
        variant: "destructive"
      });
    }
  };

  const handleRemoveItem = async (id: string) => {
    try {
      await apiRequest("DELETE", `/api/cart/${id}`);
      
      await refetchCart();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove item",
        variant: "destructive"
      });
    }
  };

  const cartItems = cartData.map(item => ({
    id: item.id,
    name: item.product?.name || "",
    price: parseFloat(item.product?.price || "0"),
    quantity: item.quantity,
    image: item.product?.image || ""
  }));

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Header
        cartItemCount={cartItemCount}
        onCartClick={() => setCartOpen(true)}
        onSearchChange={(value) => console.log("Search:", value)}
      />

      <main className="flex-1">
        <Hero />

        <section className="py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Featured Collections
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {collections.map((collection) => (
                <CollectionCard
                  key={collection.title}
                  {...collection}
                  onClick={() => console.log("Collection:", collection.title)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 lg:py-20 bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Best Sellers
              </h2>
              <button
                className="text-sm font-medium hover:underline"
                data-testid="link-view-all"
              >
                View All
              </button>
            </div>
            {productsLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading products...</p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    price={parseFloat(product.price)}
                    originalPrice={product.originalPrice ? parseFloat(product.originalPrice) : undefined}
                    image={product.image}
                    badge={product.badge as "Sale" | "New" | undefined}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <ValueProposition />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => console.log("Proceeding to checkout")}
      />
    </div>
  );
}
