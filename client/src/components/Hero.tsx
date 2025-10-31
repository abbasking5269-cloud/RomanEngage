import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Hero_lifestyle_product_image_e724bbe7.png";

export default function Hero() {
  return (
    <section className="relative h-[80vh] min-h-[500px] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Premium lifestyle products"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>

      <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Elevate Your Lifestyle
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">
          Discover our curated collection of premium products designed for the modern individual
        </p>
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Button
            size="lg"
            className="bg-white/95 text-foreground hover:bg-white border border-white/20 backdrop-blur-sm"
            data-testid="button-shop-now"
          >
            Shop Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-white border-white/40 bg-white/10 backdrop-blur-sm hover:bg-white/20"
            data-testid="button-view-collections"
          >
            View Collections
          </Button>
        </div>
      </div>
    </section>
  );
}
