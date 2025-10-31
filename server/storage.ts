import { 
  type User, 
  type InsertUser, 
  type Product, 
  type InsertProduct,
  type CartItem,
  type InsertCartItem,
  type Order,
  type InsertOrder
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  searchProducts(query: string): Promise<Product[]>;
  
  getCartItems(sessionId: string): Promise<CartItem[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(sessionId: string): Promise<void>;
  
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;
  private orders: Map<string, Order>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.cartItems = new Map();
    this.orders = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const initialProducts: InsertProduct[] = [
      {
        name: "Premium Chronograph Watch",
        price: "299",
        originalPrice: "399",
        image: "/generated_images/Premium_watch_product_62803812.png",
        badge: "Sale",
        category: "Fashion",
        description: "Elegant chronograph watch with premium leather strap"
      },
      {
        name: "Modern Minimalist Backpack",
        price: "89",
        originalPrice: null,
        image: "/generated_images/Modern_backpack_product_8f124f1a.png",
        badge: "New",
        category: "Fashion",
        description: "Sleek and functional backpack for everyday use"
      },
      {
        name: "Wireless Noise-Canceling Headphones",
        price: "249",
        originalPrice: null,
        image: "/generated_images/Premium_headphones_product_ff99da80.png",
        badge: null,
        category: "Tech",
        description: "Premium audio quality with active noise cancellation"
      },
      {
        name: "Designer Sunglasses",
        price: "159",
        originalPrice: "199",
        image: "/generated_images/Designer_sunglasses_product_c6ff1ce7.png",
        badge: "Sale",
        category: "Fashion",
        description: "Stylish sunglasses with UV protection"
      },
      {
        name: "Classic Leather Watch",
        price: "279",
        originalPrice: null,
        image: "/generated_images/Premium_watch_product_62803812.png",
        badge: null,
        category: "Fashion",
        description: "Timeless design with genuine leather strap"
      },
      {
        name: "Travel Backpack Pro",
        price: "129",
        originalPrice: null,
        image: "/generated_images/Modern_backpack_product_8f124f1a.png",
        badge: "New",
        category: "Fashion",
        description: "Spacious travel backpack with multiple compartments"
      },
      {
        name: "Studio Headphones",
        price: "349",
        originalPrice: null,
        image: "/generated_images/Premium_headphones_product_ff99da80.png",
        badge: null,
        category: "Tech",
        description: "Professional-grade studio monitoring headphones"
      },
      {
        name: "Sport Sunglasses",
        price: "129",
        originalPrice: null,
        image: "/generated_images/Designer_sunglasses_product_c6ff1ce7.png",
        badge: null,
        category: "Fashion",
        description: "Lightweight sports sunglasses for active lifestyle"
      },
    ];

    initialProducts.forEach(product => {
      const id = randomUUID();
      this.products.set(id, { 
        ...product, 
        id,
        originalPrice: product.originalPrice ?? null,
        badge: product.badge ?? null,
        description: product.description ?? null
      });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.category === category
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id,
      originalPrice: insertProduct.originalPrice ?? null,
      badge: insertProduct.badge ?? null,
      description: insertProduct.description ?? null
    };
    this.products.set(id, product);
    return product;
  }

  async searchProducts(query: string): Promise<Product[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.products.values()).filter(
      (product) => 
        product.name.toLowerCase().includes(lowerQuery) ||
        product.description?.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery)
    );
  }

  async getCartItems(sessionId: string): Promise<CartItem[]> {
    return Array.from(this.cartItems.values()).filter(
      (item) => item.sessionId === sessionId
    );
  }

  async addToCart(insertCartItem: InsertCartItem): Promise<CartItem> {
    const existing = Array.from(this.cartItems.values()).find(
      (item) => item.productId === insertCartItem.productId && item.sessionId === insertCartItem.sessionId
    );

    if (existing) {
      existing.quantity += (insertCartItem.quantity ?? 1);
      this.cartItems.set(existing.id, existing);
      return existing;
    }

    const id = randomUUID();
    const cartItem: CartItem = { 
      ...insertCartItem, 
      id,
      quantity: insertCartItem.quantity ?? 1
    };
    this.cartItems.set(id, cartItem);
    return cartItem;
  }

  async updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (item) {
      item.quantity = quantity;
      this.cartItems.set(id, item);
      return item;
    }
    return undefined;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<void> {
    const items = await this.getCartItems(sessionId);
    items.forEach(item => this.cartItems.delete(item.id));
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id,
      status: insertOrder.status ?? "pending",
      createdAt: new Date()
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }
}

export const storage = new MemStorage();
