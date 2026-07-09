# Aura Theme

**Industry:** Luxury Fashion & Lifestyle

**Target Businesses:** Luxury Clothing, Shoes, Jewelry, Boutiques, Perfumes, Cosmetics, Lifestyle Brands, Luxury Furniture, Designer Stores, Fashion Marketplace

**Design Language:** Apple, Shopify Prestige, COS, Zara, Nike, Aesop — minimal, editorial, luxury.

---

## Installation

Copy `src/themes/aura` into your Theme Engine's theme directory.

```
your-engine/
  themes/
    aura/        ← paste here
```

## Usage

```tsx
import TemplateWrapper from 'themes/aura/TemplateWrapper';

<TemplateWrapper
  page="home"
  data={data}
  config={config}
  tokens={tokens}
/>
```

## Architecture

```
TemplateWrapper  →  receives page, data, config, tokens
         ↓
     Pages        →  compose Theme Components (no logic)
         ↓
Theme Components  →  pure presentational (props only)
```

## Pages

| Page        | Route              | Sections                                               |
|-------------|--------------------|--------------------------------------------------------|
| home        | /                  | hero, categories, collections, featured, newsletter    |
| category    | /category/:slug    | hero, productGrid, newsletter                          |
| collection  | /collection/:slug  | hero, productGrid, newsletter                          |
| product     | /product/:slug     | gallery, reviews, related, newsletter                  |
| search      | /search            | search results                                         |
| cart        | /cart              | cart items + summary                                   |
| checkout    | /checkout          | checkout form + order summary                          |
| wishlist    | /wishlist          | saved items                                            |
| about       | /about             | brand story                                            |
| contact     | /contact           | contact form                                           |
| privacy     | /privacy           | privacy policy                                         |
| refund      | /refund            | refund policy                                          |
| shipping    | /shipping          | shipping info                                          |
| terms       | /terms             | terms of service                                       |
| notFound    | 404                | 404 message                                            |

## Components (16)

AnnouncementBarSection, HeaderSection, HeroSection, CategoriesSection, CollectionsSection, FeaturedProductsSection, ProductGridSection, ProductGallerySection, RelatedProductsSection, ReviewsSection, NewsletterSection, FooterSection, SearchSection, CartSection, CheckoutSection, BreadcrumbSection

## Presets (5)

Luxury, Minimal, Editorial, Dark, Light

## Data Contract

The Theme Engine passes pre-shaped data via the `data` prop. The theme never fetches, transforms, or owns state.

```typescript
interface ThemeData {
  store:       { name, logo, url, nav, social, ... }
  page:        { title, description, ... }
  hero?:       { image, headline, subtext, cta }
  categories?: { title, items[] }
  collections?:{ title, items[] }
  // ... section-specific data slices
}
```

## Tokens

Design system tokens in `tokens.ts`:

- Colors (primary, accent, background, text, border, etc.)
- Typography (fontFamily, fontSize, fontWeight, lineHeight, letterSpacing)
- Spacing (0–64 in rem)
- Breakpoints (sm, md, lg, xl, 2xl)
- Shadows (sm–2xl)
- Radii (none–full)
- Transitions (fast, base, slow, spring, smooth)
- Max widths (container, content, narrow, wide)
- Z-index scale

## Restrictions

- No React Context, Redux, Zustand, or state management
- No API calls, fetch, axios
- No authentication, payment, or business logic
- No app/ folder, routes, or backend
- Everything is driven through props
