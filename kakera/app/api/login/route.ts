import UserModel from "@/db/model/UserModel";
import errorHandler from "@/helpers/errorHandler";
import { compareSync } from "bcryptjs";
import z from "zod";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const LoginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email format"),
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

    const isPasswordValid = compareSync(body.password, user.password);

    if (!isPasswordValid) {
      throw { status: 400, message: "Invalid email or password" };
    }

    const access_token = jwt.sign(
      { userId: user._id, username: user.username },
      process.env.JWT_SECRET as string,
    );

    const cookieStore = await cookies();
    cookieStore.set("Authorization", `Bearer ${access_token}`);

    return Response.json({ access_token }, { status: 200 });
  } catch (error) {
    return errorHandler(error);
  }
}
