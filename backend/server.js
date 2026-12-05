import "dotenv/config"; // Load environment variables from .env file, without this the process.env variables will be undefined and the server will not be able to connect to the database or use the JWT secret. it will throw an error (ECONNRESET)
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import productRoute from "./routes/productRoute.js";
import cartRoute from "./routes/cartRoute.js";
import checkoutRoute from "./routes/checkoutRoute.js";
import orderRoute from "./routes/orderRoute.js";
import uploadRoute from "./routes/uploadRoute.js";
import subscriberRoute from "./routes/subscriberRoute.js";
import adminRoute from "./routes/adminRoute.js";
import productAdminRoute from "./routes/productAdminRoute.js";
import adminOrderRoute from "./routes/adminOrderRoute.js";
import contactRoute from "./routes/contactRoute.js";

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

app.get("/", (req, res) => {
  res.send("WELCOME TO THE BACKEND SERVER OF CAPSTONE PROJECT");
});

// Api routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoute);
app.use("/api/cart", cartRoute);
app.use("/api/checkout", checkoutRoute);
app.use("/api/orders", orderRoute);
app.use("/api/upload", uploadRoute);
app.use("/api", subscriberRoute);

// Admin routes
app.use("/api/admin/users", adminRoute);
app.use("/api/admin/products", productAdminRoute);
app.use("/api/admin/orders", adminOrderRoute);

//policy routes
app.use("/api/contact", contactRoute);

app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});

export default app;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
  });
}
