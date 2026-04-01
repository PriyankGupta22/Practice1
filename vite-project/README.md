# Product List Project

Simple e-commerce app built with React + Vite. Users can search products, filter by category, sort by name/nutrition, and add items to cart.

## Features

- Search products by name
- Filter by category (dairy, snacks, chocolate)
- Sort options (A-Z, Z-A, Nutrition Score)
- Pagination (8 products per page)
- Add to cart functionality
- Responsive design (mobile, tablet, desktop)

## Technologies Used

- **React**: UI components and state management
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Responsive styling with utility classes
- **Axios**: Fetching data from Open Food Facts API
- **Context API**: Global cart state management

## Main Components

- **ProductList**: Main component handling search, filter, sort, pagination
- **ProductCard**: Displays individual product with add to cart button
- **Cart**: Shopping cart showing items with quantity and price
- **CartContext**: Global state for cart management
- **Navbar, Footer, About**: Navigation and UI components

## How It Works

1. App fetches products from API when loaded
2. User can search/filter/sort products
3. Products paginated into pages of 8
4. Clicking product shows details
5. Add to cart updates global cart state via Context API
6. Cart accessible from any component

## Time Taken

**2-3 hours** total:
- Components setup (30 mins)
- Search/Filter (45 mins)
- Sorting/Pagination (30 mins)
- Cart with Context API (30 mins)
- Styling & Responsive (30 mins)
- Testing/Fixes (15 mins)

## How to Run

```
npm install
npm run dev
```

Open http://localhost:5173 in browser
