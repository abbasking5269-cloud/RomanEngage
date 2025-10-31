# Custom Ownlet - E-Commerce Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern e-commerce leaders (Shopify, Glossier, Allbirds) while creating a unique identity for Custom Ownlet. Focus on clean product presentation, intuitive shopping flow, and trust-building elements.

**Core Principles**:
- Product-first visual hierarchy
- Frictionless shopping experience
- Trust signals throughout customer journey
- Mobile-optimized shopping flow

---

## Typography System

**Font Families** (via Google Fonts):
- **Primary (Headings)**: Inter (weights: 600, 700, 800)
- **Secondary (Body/UI)**: Inter (weights: 400, 500)
- **Accent (Prices/CTAs)**: Inter (weight: 700)

**Typography Hierarchy**:
- Hero Headline: 4xl to 6xl, weight-800, tracking-tight
- Section Headers: 3xl to 4xl, weight-700
- Product Names: xl to 2xl, weight-600
- Body Text: base to lg, weight-400, leading-relaxed
- Price Display: xl to 2xl, weight-700
- Buttons/CTAs: sm to base, weight-600, uppercase tracking-wide

---

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing: p-2, gap-2
- Component spacing: p-4, p-6, gap-4
- Section padding: py-12 (mobile), py-20 to py-24 (desktop)
- Container margins: px-4 (mobile), px-8 to px-12 (desktop)

**Grid System**:
- Product grids: grid-cols-2 (mobile), grid-cols-3 (tablet), grid-cols-4 (desktop)
- Feature cards: grid-cols-1 (mobile), grid-cols-3 (desktop)
- Checkout flow: Single column (mobile), 2-column (desktop) with cart summary sidebar

**Container Widths**:
- Full sections: w-full with max-w-7xl inner container
- Product grids: max-w-6xl
- Checkout forms: max-w-2xl

---

## Component Library

### Navigation
- **Header**: Fixed/sticky top navigation with logo left, search bar center, cart/account icons right
- **Mobile Nav**: Hamburger menu with slide-out drawer
- **Category Nav**: Horizontal scrollable category pills below main header
- **Search**: Prominent search bar with autocomplete dropdown showing product suggestions

### Product Components
- **Product Card**: 
  - Product image (aspect-ratio-square)
  - Product name (truncate-2-lines)
  - Price with optional strikethrough for sale prices
  - Quick "Add to Cart" button overlay on hover
  - Wishlist heart icon (top-right corner)
  - "Sale" or "New" badge (top-left corner)

- **Product Grid**:
  - Responsive grid with consistent gaps (gap-4 to gap-6)
  - Lazy loading for images
  - Filter sidebar (desktop) or drawer (mobile)

- **Product Detail Page**:
  - Left: Image gallery with thumbnails (60% width on desktop)
  - Right: Product info, pricing, size/variant selector, quantity, add-to-cart button (40% width)
  - Below: Tabbed sections for Description, Reviews, Shipping Info
  - Related products carousel at bottom

### Shopping Cart
- **Mini Cart Dropdown**: Slide-out panel from right showing cart items, subtotal, checkout button
- **Cart Page**: 
  - Left column: Cart items list with quantity controls, remove option
  - Right column: Order summary card (sticky on scroll)
  - Each cart item shows thumbnail, name, variant, price, quantity selector

### Forms & Input
- **Input Fields**: Rounded corners (rounded-lg), consistent padding (px-4 py-3), border treatment
- **Buttons**:
  - Primary CTA: Large, rounded (rounded-full), bold text
  - Secondary: Outlined with border
  - Icon buttons: Square or circular for cart/wishlist actions
- **Checkboxes/Radio**: Custom styled with checkmark animations

### Trust & Social Proof
- **Reviews Section**: Star ratings, review cards with customer photos
- **Trust Badges**: Shipping icons, secure payment logos, return policy highlights
- **Customer Testimonials**: Quote cards with customer names and photos

### Checkout Flow
- **Multi-Step Progress**: Visual stepper showing Cart → Information → Shipping → Payment
- **Form Sections**: Clearly separated with headings
- **Order Summary**: Always visible (sticky sidebar on desktop)
- **Payment**: Stripe integration with credit card input fields

---

## Page Structures

### Homepage
1. **Hero Section** (80vh on desktop): 
   - Large hero image showcasing featured product/collection
   - Overlay text with headline + subheadline
   - Primary CTA button with blurred background
   - Navigation breadcrumb for collections

2. **Featured Collections** (3-column grid):
   - Collection cards with image, title, "Shop Now" link
   
3. **Best Sellers Section**:
   - 4-column product grid
   - Section header with "View All" link

4. **Value Propositions** (3-column):
   - Icon + heading + description for Free Shipping, Easy Returns, Secure Payment

5. **Customer Reviews**:
   - 3-column testimonial cards with star ratings

6. **Newsletter Signup**:
   - Email capture form with benefit messaging
   - Social media links

7. **Footer**:
   - Multi-column layout: Shop (categories), Company (about, contact), Support (FAQ, shipping)
   - Payment method icons
   - Copyright and legal links

### Collection/Category Pages
- **Breadcrumb navigation** at top
- **Filter sidebar** (desktop) with: Price range, Size, Category, Color filters
- **Sort dropdown**: Price, Newest, Best Selling
- **Product grid** with pagination or infinite scroll
- **Active filters** displayed as removable chips

### Product Detail Page
- **Image Gallery**: Large main image with thumbnail strip below
- **Product Information Panel**: Title, price, rating stars, short description
- **Variant Selector**: Size/color options as buttons or dropdown
- **Quantity Selector**: +/- buttons
- **Add to Cart Button**: Large, prominent
- **Product Details Tabs**: Full description, materials, sizing chart, reviews
- **Related Products Carousel**

---

## Images

**Required Images**:
1. **Hero Image**: Full-width lifestyle shot featuring products in use or styled environment (2400x1200px minimum)
2. **Collection Images**: Category showcase images (800x600px each) - 3 collections featured
3. **Product Images**: High-quality product photos on clean backgrounds (1000x1000px minimum per product)
4. **Lifestyle Product Shots**: Products in context for detail pages
5. **Customer Photos**: For review/testimonial sections (circular crops, 200x200px)

**Image Placement**:
- Hero: Full-width background with content overlay
- Collections: Cards with 16:9 aspect ratio images
- Product Grid: Square (1:1) aspect ratio
- Product Details: Zoomable gallery with multiple angles
- Footer: Payment provider logos

---

## Animations & Interactions

**Minimal, Purposeful Animations**:
- Product card hover: Slight scale-up (scale-105), show quick-add button
- Button hovers: Subtle shadow increase
- Cart icon: Bounce animation when item added
- Image zoom: On product detail hover
- Smooth scroll for anchor links
- Micro-interactions: Checkmark animation on add-to-cart success

**No distracting scroll animations or parallax effects**

---

## Accessibility

- Consistent focus states for all interactive elements
- ARIA labels for icon buttons
- Keyboard navigation support throughout
- Alt text for all product images
- Form labels and error messages
- Sufficient contrast ratios
- Screen reader announcements for cart updates

---

## Mobile Optimization

- Touch-friendly tap targets (minimum 44x44px)
- Simplified navigation with drawer menu
- Stack multi-column layouts to single column
- Sticky add-to-cart on product pages
- Optimized image sizes for mobile bandwidth
- Filter drawer instead of sidebar