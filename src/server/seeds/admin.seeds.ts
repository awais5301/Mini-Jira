import mongoose from "mongoose"
import bcrypt from "bcrypt"
import User from "../modules/users/user.model.js"

const admin = [
  {
    Username: "admin",
    Email: "admin@gmail.com",
    Password: await bcrypt.hash("Admin@123", 10),
    role: "admin",
  },
]

const seedadmin = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/Jira-app")

    for (const admins of admin) {
      const exists = await User.findOne({ Email: admins.Email })

      if (!exists) {
        await User.create(admins)
      }
    }

    console.log("seeded admin")

    await mongoose.connection.close()
  } catch (error) {
    console.log(error)
  }
}

seedadmin()