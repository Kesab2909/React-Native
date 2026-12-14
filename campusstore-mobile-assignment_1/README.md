# CampusStore (`campusstore-mobile`)

A mobile campus-essentials browsing app built with Expo, React Native, and TypeScript across five progressive milestones (`assignment-1` through `assignment-5`).

## Navigation Flow
- **Root Stack (`src/app/_layout.tsx`)**
  - **`(tabs)`**: Bottom Tab Navigator (`Home` and `Explore`)
    - `Home` (`src/app/(tabs)/index.tsx`): Campus header, controlled search input with conditional Clear & live preview, and a 2-column data-driven category grid.
    - `Explore` (`src/app/(tabs)/two.tsx`): Secondary tab screen.
  - **`category/[id]`** (`src/app/category/[id].tsx`): Dynamic route receiving `id` via `useLocalSearchParams`. Renders a 2-column `FlatList` of filtered products, a `ListEmptyComponent` for valid empty categories, or a `"Category not found"` fallback for unknown IDs.

## Folder Tree
```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      two.tsx
    category/
      [id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
TypeScript Data Models
TypeScript
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
Verified Test Scenarios
Controlled Search: Typing updates live "Searching for: ..." preview; Clear button appears only when input is non-empty and resets state.

Category Navigation: Tapping any of the 4 categories navigates to /category/[id] with a dynamic header title and back navigation.

2-Column Product Catalog: FlatList (numColumns={2}) renders only products matching product.categoryId === id; tapping ADD triggers a product-specific placeholder alert.

Empty vs. Invalid Category Handling: Valid categories with 0 products render ListEmptyComponent ("No products stocked yet"), while unknown IDs (e.g., /category/999) render "Category not found".


---

