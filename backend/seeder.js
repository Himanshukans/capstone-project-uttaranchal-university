import dotenv from "dotenv";
import mongoose from "mongoose";
import { Product } from "./models/productModel.js";
import { User } from "./models/user.js";
import { Cart } from "./models/cartModel.js";

import products from "./data/products.js";

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI);

// function to seed data
const seedData = async () => {
  try {
    //clear existing data
    await Product.deleteMany();
    await User.deleteMany();
    await Cart.deleteMany();

    //create a default admin user
    const createdUser = await User.create({
      name: "Admin User",
      email: "admin@example.com",
      password: "123456",
      role: "admin",
    });

    // assign the default user id to each product
    const userId = createdUser._id;

    const sampleProducts = products.map((product) => {
      return { ...product, user: userId };
    });

    // insert the products into the database
    await Product.insertMany(sampleProducts);

    console.log("Product data seeded successfully");
    process.exit();
  } catch (error) {
    console.log("Error seeding the data ", error);
    process.exit(1);
  }
};
seedData();
