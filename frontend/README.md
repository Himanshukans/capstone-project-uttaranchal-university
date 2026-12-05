# Frontend — E-Commerce Web Application

This is the client-side application for the e-commerce platform, built with React, Vite, Redux Toolkit, and Tailwind CSS. It provides a complete shopping experience for users—including browsing, filtering, cart management, Razorpay checkout, and order tracking—along with a dedicated admin dashboard for managing products, orders, users, and customer inquiries.

## Tech Stack

- **Framework & Build Tool:** React, Vite
- **State Management:** Redux Toolkit, React Redux
- **Routing:** React Router DOM
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Payments:** Razorpay Checkout

## Features

- User Authentication: Register, login, and profile management with persistent sessions and guest-to-user cart merging.

- Product Discovery: Home highlights, new arrivals, featured collections, search bar, category/attribute filtering, and sorting options.

- Shopping Cart & Checkout: Slide-out cart drawer, quantity updates, shipping details form, and online payment integration via Razorpay.

- Order Tracking: Order confirmation screen, past order history (MyOrders), and detailed order status views (OrderDetails).

- Admin Dashboard: Protected admin routes to manage products, update order statuses, manage user roles, and view contact form messages.

- Informational & Policy Pages: Contact Us, FAQ, Privacy Policy, Return Policy, and Shipping Policy pages.

## Environment Variables

- VITE_BACKEND_URL=http://localhost:3000
- VITE_RAZORPAY_KEY_ID=your_razorpay_key_id

## Getting Started

- Install dependencies: npm install
- Start the development server: npm run dev

## Default Admin Credentials (Seeded)

- **Email:** `admin@example.com`
- **Password:** `123456`

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   │   ├── login.webp
│   │   └── register.webp
│   ├── components/
│   │   ├── admin/
│   │   │   ├── AdminLayout.jsx
│   │   │   ├── AdminSidebar.jsx
│   │   │   ├── EditProduct.jsx
│   │   │   ├── MessageManagement.jsx
│   │   │   ├── OrderManagement.jsx
│   │   │   ├── ProductManagement.jsx
│   │   │   └── UserManagement.jsx
│   │   ├── cart/
│   │   │   ├── Cart.jsx
│   │   │   ├── CheckOut.jsx
│   │   │   └── RazorpayButton.jsx
│   │   ├── common/
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── NavBar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── SearchBar.jsx
│   │   ├── layout/
│   │   │   ├── CartSlide.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── TopBar.jsx
│   │   │   └── UserLayout.jsx
│   │   └── products/
│   │       ├── CollectionSec.jsx
│   │       ├── FeaturedCollection.jsx
│   │       ├── FeatureSection.jsx
│   │       ├── FilterSidebar.jsx
│   │       ├── NewArrival.jsx
│   │       ├── ProductDetails.jsx
│   │       ├── ProductGrid.jsx
│   │       └── SortOptions.jsx
│   ├── pages/
│   │   ├── policies/
│   │   │   ├── ContactUs.jsx
│   │   │   ├── FAQ.jsx
│   │   │   ├── PrivacyPolicy.jsx
│   │   │   ├── ReturnPolicy.jsx
│   │   │   └── ShippingPolicy.jsx
│   │   ├── AdminHome.jsx
│   │   ├── Collection.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── MyOrders.jsx
│   │   ├── OrderConfirmation.jsx
│   │   ├── OrderDetails.jsx
│   │   ├── Profile.jsx
│   │   └── Register.jsx
│   ├── redux/
│   │   ├── slice/
│   │   │   ├── adminOrderSlice.js
│   │   │   ├── adminProductSlice.js
│   │   │   ├── adminSlice.js
│   │   │   ├── authSlice.js
│   │   │   ├── cartSlice.js
│   │   │   ├── checkoutSlice.js
│   │   │   ├── orderSlice.js
│   │   │   └── productsSlice.js
│   │   └── store.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.sample
├── .gitignore
├── index.html
├── oxlintrc.json
├── package.json
└── vite.config.js

```
