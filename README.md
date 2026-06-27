# Ecommerce Website

A fully client-side e-commerce storefront built with React where users can browse products, manage a cart, and sign up or log in — all without a backend.

🔗 **[Live Demo](https://ecommerce-website-ei7.netlify.app/)** &nbsp;•&nbsp; 💻 **[Source Code](https://github.com/ei7mo/ecommerce-website)**

![Screenshot](https://i.postimg.cc/X7BvT3RG/image.png)

---

## ✨ Features

- Browse a product catalog with a responsive grid layout
- View detailed product pages with description and pricing
- Add to cart and manage quantities from any page
- Cart persists across navigation with live item counts
- Sign up and log in with email/password (stored in localStorage)
- Session persists on page refresh via localStorage
- Checkout page with order summary, quantity controls, and place order flow
- Fully responsive — mobile-friendly layout on all pages

---

## 🛠️ Tech Stack

- **React 19 + TypeScript** — UI and component logic
- **Vite 8** — build tool and dev server
- **Tailwind CSS 4** — utility-first styling via `@tailwindcss/vite`
- **React Router DOM 7** — client-side routing
- **Context API** — global auth and cart state management

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Sticky nav with auth state
│   └── ProductCard.tsx     # Product grid card with add to cart
├── context/
│   ├── AuthContext.tsx     # Auth provider (sign up, login, logout)
│   ├── AuthContextDef.ts   # Auth context definition and types
│   ├── CartContext.tsx     # Cart provider (add, remove, update)
│   ├── CartContextDef.ts   # Cart context definition and types
│   ├── useAuth.ts          # useAuth hook
│   └── useCart.ts          # useCart hook
├── data/
│   └── products.ts         # Static product data
├── pages/
│   ├── Auth.tsx            # Sign up / Login page
│   ├── Checkout.tsx        # Cart review and place order
│   ├── Home.tsx            # Product listing page
│   └── ProductDetails.tsx  # Single product page
├── App.tsx                 # Routes and providers
└── main.tsx                # Entry point
```
