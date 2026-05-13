import UserModel from "@/db/model/UserModel";
import errorHandler from "@/helpers/errorHandler";
import bcrypt from "bcryptjs";
import z from "zod";
import jwt from "jsonwebtoken";

const LoginSchema = z.object({
  email: z.email("Invalid email format").min(1, "Email is required"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    LoginSchema.parse(body);

    const user = await UserModel.findByEmail(body.email);

    if (!user) {
      throw { status: 400, message: "Invalid email or password" };
    }

    const isPasswordValid = bcrypt.compareSync(body.password, user.password);

    if (!isPasswordValid) {
      throw { status: 400, message: "Invalid email or password" };
    }

    const access_token = jwt.sign(
      { _id: user._id, username: user.username },
      process.env.JWT_SECRET as string,
    );

    return Response.json({ access_token }, { status: 200 });
  } catch (error) {
    return errorHandler(error);
  }
}
