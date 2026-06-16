# Plan: Media Gadgets Application

Build a high-quality "Media Gadgets" web application. This app will serve as a showcase or catalog for modern media devices (gadgets), featuring high-end UI components, smooth transitions, and a responsive layout.

## Scope Summary
- **Landing Page:** Hero section with featured gadgets, category filters, and a search bar.
- **Product Catalog:** A grid of media gadget cards (cameras, headphones, microphones, etc.).
- **Product Detail View:** Modal or separate page showing gadget specs and features.
- **Favorites/Wishlist:** Client-side persistence using `localStorage` to save favorite items.
- **Theme:** Modern, sleek "tech" aesthetic (dark/light mode support).

## Non-Goals
- Server-side persistence or Supabase integration (client-side only).
- Real e-commerce checkout flow (payment processing).
- Real-time stock updates.

## Assumptions & Open Questions
- **Data Source:** I will create a robust static JSON dataset of gadgets since no external API was requested.
- **Images:** Use high-quality placeholder images (e.g., Unsplash) or Lucide icons for gadget categories.

## Affected Areas
- **Frontend:**
  - `src/App.tsx`: Main routing and layout.
  - `src/components/`: New components for gadgets, filters, and wishlist.
  - `src/hooks/`: Custom hook for `localStorage` persistence.
  - `src/data/`: Mock gadget data.
  - `src/index.css`: Tailwind styling for "gadget" aesthetic.

## Phases

### Phase 1: Foundation & Data
- Define the gadget interface.
- Create a comprehensive mock dataset of media gadgets (title, description, price, category, specs, image URL).
- Set up a basic layout with navigation.

### Phase 2: UI Components & Grid
- Build `GadgetCard` component with hover effects and "Add to Wishlist" button.
- Build a responsive `GadgetGrid`.
- Implement a search bar and category filtering (e.g., Audio, Video, Streaming).

### Phase 3: Details & Interaction
- Implement a `GadgetDetail` view (using Radix UI Dialog/Modal).
- Create the `Wishlist` drawer/sidebar to view saved items.
- Add "Compare" functionality (optional but adds value).

### Phase 4: Polish & Refinement
- Fine-tune CSS transitions and animations (using `framer-motion` if available, or Tailwind transitions).
- Ensure mobile responsiveness.
- Final UI pass for a premium "Media Gadget" look.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the entire application core, data, and UI components.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1-4
- **Scope:** 
  - Create `src/data/gadgets.ts` with 10-15 high-quality gadget entries.
  - Update `src/App.tsx` to include a Header, Filter Bar, and Gadget Grid.
  - Use `localStorage` for the wishlist state.
  - Use shadcn components (cards, dialogs, buttons) already present in `src/components/ui/`.
- **Files:** 
  - `src/App.tsx`
  - `src/components/gadget-card.tsx`
  - `src/components/gadget-detail.tsx`
  - `src/components/filter-bar.tsx`
  - `src/data/gadgets.ts`
- **Depends on:** none
- **Acceptance criteria:** 
  - Users can filter gadgets by category.
  - Users can search gadgets by name.
  - Clicking a gadget opens a detail modal with specs.
  - Users can "Like/Favorite" a gadget and see it persisted on reload.
  - Clean, responsive mobile layout.

**Do not dispatch:**
- supabase_engineer (out of scope)
