# Bhat Imported Clothes - Project TODO

## Phase 1: Setup & Integration
- [x] Set up Shopify integration with webdev_add_feature
- [x] Configure Shopify store connection (create dev store or connect existing)
- [x] Set up Shopify API credentials and environment variables
- [ ] Create database schema for wishlist, user preferences, and order tracking

## Phase 2: Design System & Assets
- [x] Define color palette and typography for Bhat Imported Clothes brand
- [x] Create logo and favicon for the brand
- [x] Generate hero banner images for homepage carousel
- [ ] Create category tile images (Men, Women, Kids, Accessories, Footwear, Beauty)
- [x] Design mobile-first layout structure and breakpoints

## Phase 3: Navigation & Header
- [x] Build top navigation bar with logo, search, wishlist, cart, and account menu
- [x] Implement sticky header behavior on scroll
- [x] Build mobile-friendly hamburger menu
- [x] Create bottom navigation bar for mobile users
- [ ] Implement search functionality with product search

## Phase 4: Homepage
- [x] Build hero banner carousel with seasonal sales and featured collections
- [x] Implement carousel auto-play and manual navigation
- [x] Create top categories section with visual tiles
- [x] Build deals and offers section with discount banners
- [x] Add featured products section showcasing popular items from Shopify

## Phase 5: Product Pages
- [x] Build product listing page with Shopify product data
- [x] Implement filters (size, color, price range, brand)
- [x] Implement sorting options (price, popularity, newest)
- [x] Build product detail page with image gallery
- [x] Implement size selector and add-to-cart functionality
- [x] Add add-to-wishlist button on product detail page
- [ ] Display product reviews and ratings

## Phase 6: Shopping Cart & Checkout
- [ ] Build shopping cart page with item list
- [ ] Implement quantity controls and item removal
- [ ] Display price summary with subtotal, tax, and shipping
- [ ] Build proceed-to-checkout button
- [x] Integrate Shopify checkout flow (via useCart hook)
- [x] Implement cart persistence across sessions

## Phase 7: Wishlist
- [x] Build wishlist page for logged-in users (placeholder)
- [ ] Implement add/remove from wishlist functionality
- [ ] Store wishlist in database per user
- [x] Display wishlist item count in header
- [ ] Add move-to-cart from wishlist option

## Phase 8: User Authentication & Account
- [x] Build login/signup flow with Manus OAuth
- [x] Create user account page with profile details
- [x] Build order history page showing past purchases (placeholder)
- [ ] Implement address book management
- [ ] Add profile editing functionality
- [x] Create logout functionality

## Phase 9: Responsive Design
- [x] Test and optimize for mobile devices (320px - 768px)
- [x] Test and optimize for tablets (768px - 1024px)
- [x] Test and optimize for desktop (1024px+)
- [x] Ensure touch-friendly buttons and spacing on mobile
- [x] Test sticky header and bottom nav on mobile
- [ ] Optimize images for different screen sizes

## Phase 10: Testing & Deployment
- [ ] Write unit tests for critical components
- [x] Test Shopify integration end-to-end (products loaded successfully)
- [ ] Test cart and checkout flow
- [ ] Test user authentication and account features
- [ ] Perform cross-browser testing
- [ ] Test mobile responsiveness across devices
- [ ] Create checkpoint and prepare for deployment
- [ ] Deploy to production

## Design Decisions
- **Color Palette**: Premium, luxury fashion aesthetic (to be finalized)
- **Typography**: Modern, clean sans-serif fonts
- **Layout**: Mobile-first responsive design
- **Navigation**: Top sticky header + bottom mobile nav
- **E-commerce Backend**: Shopify for product management and checkout
