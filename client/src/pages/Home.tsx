import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import CollectionCard from "@/components/CollectionCard";
import ValueProposition from "@/components/ValueProposition";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ThemeToggle from "@/components/ThemeToggle";

import watchImage from "@assets/generated_images/Premium_watch_product_62803812.png";
import backpackImage from "@assets/generated_images/Modern_backpack_product_8f124f1a.png";
import headphonesImage from "@assets/generated_images/Premium_headphones_product_ff99da80.png";
import sunglassesImage from "@assets/generated_images/Designer_sunglasses_product_c6ff1ce7.png";
import techCollectionImage from "@assets/generated_images/Tech_accessories_collection_cae110dc.png";
import fashionCollectionImage from "@assets/generated_images/Fashion_accessories_collection_f7ed77f3.png";
import homeOfficeImage from "@assets/generated_images/Home_office_collection_61aadf59.png";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

const products = [
  {
    id: "watch-1",
    name: "Premium Chronograph Watch",
    price: 299,
    originalPrice: 399,
    image: watchImage,
    badge: "Sale" as const,
  },
  {
    id: "backpack-1",
    name: "Modern Minimalist Backpack",
    price: 89,
    image: backpackImage,
    badge: "New" as const,
  },
  {
    id: "headphones-1",
    name: "Wireless Noise-Canceling Headphones",
    price: 249,
    image: headphonesImage,
  },
  {
    id: "sunglasses-1",
    name: "Designer Sunglasses",
    price: 159,
    originalPrice: 199,
    image: sunglassesImage,
    badge: "Sale" as const,
  },
  {
    id: "watch-2",
    name: "Classic Leather Watch",
    price: 279,
    image: watchImage,
  },
  {
    id: "backpack-2",
    name: "Travel Backpack Pro",
    price: 129,
    image: backpackImage,
    badge: "New" as const,
  },
  {
    id: "headphones-2",
    name: "Studio Headphones",
    price: 349,
    image: headphonesImage,
  },
  {
    id: "sunglasses-2",
    name: "Sport Sunglasses",
    price: 129,
    image: sunglassesImage,
  },
];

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
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleAddToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === productId);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prevItems,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: product.image,
        },
      ];
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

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
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  {...product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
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
