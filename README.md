# Full-Stack MERN E-Commerce Platform

A complete full-stack e-commerce web application built with the MERN stack (MongoDB, Express, React, Node.js), Redux Toolkit, Tailwind CSS, Cloudinary, and Razorpay.

## Project Structure

This repository is organized into two main directories:

- **[Frontend (`./frontend`)](./frontend/README.md)** — React + Vite storefront, Redux Toolkit state management, Razorpay checkout, order tracking, and admin dashboard.
- **[Backend (`./backend`)](./backend/README.md)** — Node.js + Express REST API, MongoDB Atlas database models, JWT authentication, Cloudinary image uploads, and database seeding.

## Key Features

- **Authentication & Roles:** User registration/login with JWT, protected routes, and role-based admin access.
- **Shopping Experience:** Product search, category/attribute filtering, sorting, slide-out cart drawer, and guest-to-user cart syncing.
- **Payments & Orders:** Razorpay payment integration, checkout flow, order confirmation, and order history tracking.
- **Admin Dashboard:** Manage products, update order statuses, manage users, and view customer inquiries.

## Quick Setup

1. **Clone the repository**
   ```bash
   git clone [https://github.com/Himanshukans/capstone-project-uttaranchal-university.git](https://github.com/Himanshukans/capstone-project-uttaranchal-university.git)
   cd capstone-project
   ```

## Setup Backend

- Navigate to backend/, copy .env.sample to .env, and add your credentials.
- Run npm install, npm run seed, and npm run dev.
- See backend/README.md for full details.

## Setup Frontend

- Navigate to frontend/, copy .env.sample to .env, and set VITE_BACKEND_URL and VITE_RAZORPAY_KEY_ID.
- Run npm install and npm run dev.
- See frontend/README.md for full details.

## Default Admin Credentials (Seeded)

- Email: admin@example.com
- Password: 123456
