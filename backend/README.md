# Backend API — E-Commerce Application

This is the backend service for the e-commerce web application, built with Node.js, Express, and MongoDB. It handles user authentication, product catalog management, shopping cart and checkout flows, orders, contact inquiries, newsletter subscriptions, image uploads via Cloudinary, and admin operations.

## Tech Stack

- **Runtime & Framework:** Node.js, Express
- **Database & ODM:** MongoDB (MongoDB Atlas), Mongoose
- **Authentication:** JSON Web Tokens (`jsonwebtoken`), `bcryptjs`
- **Media Storage:** Cloudinary, `multer`, `streamifier`
- **Other Utilities:** `dotenv`, `cors`

## Environment Variables

Create a .env file inside the backend directory and add your configuration values:

- PORT=3000
- MONGODB_URI=your_mongodb_connection_string
- JWT_SECRET=your_jwt_secret
- CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
- CLOUDINARY_API_KEY=your_cloudinary_api_key
- CLOUDINARY_API_SECRET=your_cloudinary_api_secret

## Getting Started

- Install dependencies: npm install
- Seed the database: npm run seed
- Run the server: npm run dev

## Project Structure

backend/
├── config/
│ └── db.js
├── data/
│ └── products.js
├── middleware/
│ └── authMiddleware.js
├── models/
│ ├── cartModel.js
│ ├── checkoutModel.js
│ ├── contactModel.js
│ ├── orderModel.js
│ ├── productModel.js
│ ├── subscriberModel.js
│ └── user.js
├── routes/
│ ├── adminOrderRoute.js
│ ├── adminRoute.js
│ ├── cartRoute.js
│ ├── checkoutRoute.js
│ ├── contactRoute.js
│ ├── orderRoute.js
│ ├── productAdminRoute.js
│ ├── productRoute.js
│ ├── subscriberRoute.js
│ ├── uploadRoute.js
│ └── userRoutes.js
├── .env
├── .env.sample
├── .gitignore
├── seeder.js
├── server.js
└── package.json
