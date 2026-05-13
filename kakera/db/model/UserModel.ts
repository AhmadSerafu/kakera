import bcrypt from "bcryptjs";
import { database } from "../config/mongodb";
import { z } from "zod";

interface User {
  name: string;
  username: string;
  email: string;
  password: string;
}

const UserSchema = z.object({
  name: z.string().min(1, "Name is required"),
  username: z.string().min(1, "Username is required"),
  email: z.string().min(1, "Email is required").email("Invalid email format"),
  password: z.string().min(5, "Password must be at least 5 characters long"),
});

class UserModel {
  static collection() {
    return database.collection("users");
  }

  static async register(userData: User) {
    UserSchema.parse(userData);

    if (await this.collection().findOne({ username: userData.username })) {
      throw { status: 400, message: "Username already in use" };
    }

    if (await this.collection().findOne({ email: userData.email })) {
      throw { status: 400, message: "Email already in use" };
    }

    userData.password = bcrypt.hashSync(userData.password, 10);

    await this.collection().insertOne(userData);
    const { password, ...userWithoutPassword } = userData;
    return userWithoutPassword;
  }

  static async findByEmail(email: string) {
    return await this.collection().findOne({ email });
  }
}

export default UserModel;
