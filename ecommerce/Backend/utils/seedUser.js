const mongoose = require("mongoose");
const User = require("../models/User");
const dotenv = require("dotenv");

dotenv.config();

/** Seeded customer login (password matches User model rules) */
const USER_EMAIL = "user@threadline.com";
const USER_PASSWORD = "ThreadLine@User1!";

const seedUser = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    let user = await User.findOne({ email: USER_EMAIL }).select("+password");

    if (user) {
      user.name = "Demo Customer";
      user.password = USER_PASSWORD;
      user.role = "user";
      user.phoneNumber = "+962791234568";
      user.address = "Amman, Jordan";
      await user.save();
      console.log("Customer user updated (password reset).");
    } else {
      await User.create({
        name: "Demo Customer",
        email: USER_EMAIL,
        password: USER_PASSWORD,
        phoneNumber: "+962791234568",
        address: "Amman, Jordan",
        image: "default.jpg",
        role: "user",
      });
      console.log("Customer user created.");
    }

    console.log("\n--- Customer login ---");
    console.log("Email:   ", USER_EMAIL);
    console.log("Password:", USER_PASSWORD);
    console.log("----------------------\n");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding user:", error);
    process.exit(1);
  }
};

seedUser();
