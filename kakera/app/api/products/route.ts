import ProductModel from "@/db/model/ProductModel";
import errorHandler from "@/helpers/errorHandler";
import { cookies } from "next/headers";
import { decode } from "jsonwebtoken";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const access_token = cookieStore.get("Authorization")?.value;

    let userId: string | undefined;
    if (access_token) {
      const [, value] = access_token.split(" ");
      const payload = decode(value) as { userId: string };
      userId = payload.userId;
    }

    const search = request.nextUrl.searchParams.get("search") || "";
    const page = Number(request.nextUrl.searchParams.get("page")) || 1;
    const limit = Number(request.nextUrl.searchParams.get("limit")) || 18;

    const products = await ProductModel.getAllProducts(
      search,
      page,
      limit,
      userId,
    );
    return Response.json(products, { status: 200 });
  } catch (error) {
    return errorHandler(error);
  }
}
