import ProductCard from '../ProductCard';
import watchImage from '@assets/generated_images/Premium_watch_product_62803812.png';

export default function ProductCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ProductCard
        id="watch-1"
        name="Premium Chronograph Watch"
        price={299}
        originalPrice={399}
        image={watchImage}
        badge="Sale"
        onAddToCart={(id) => console.log('Added to cart:', id)}
      />
    </div>
  );
}
