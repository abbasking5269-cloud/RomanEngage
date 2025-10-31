import { useState } from 'react';
import CartDrawer from '../CartDrawer';
import { Button } from '@/components/ui/button';
import watchImage from '@assets/generated_images/Premium_watch_product_62803812.png';
import backpackImage from '@assets/generated_images/Modern_backpack_product_8f124f1a.png';

export default function CartDrawerExample() {
  const [open, setOpen] = useState(true);
  const [items, setItems] = useState([
    {
      id: '1',
      name: 'Premium Chronograph Watch',
      price: 299,
      quantity: 1,
      image: watchImage
    },
    {
      id: '2',
      name: 'Modern Backpack',
      price: 89,
      quantity: 2,
      image: backpackImage
    }
  ]);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Cart</Button>
      <CartDrawer
        open={open}
        onClose={() => setOpen(false)}
        items={items}
        onUpdateQuantity={(id, quantity) => {
          setItems(items.map(item => 
            item.id === id ? { ...item, quantity } : item
          ));
        }}
        onRemoveItem={(id) => {
          setItems(items.filter(item => item.id !== id));
        }}
        onCheckout={() => console.log('Proceeding to checkout')}
      />
    </div>
  );
}
