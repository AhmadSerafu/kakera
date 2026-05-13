import { type NextRequest } from "next/server";
import ProductModel from "@/db/model/ProductModel";
import errorHandler from "@/helpers/errorHandler";

export async function GET(request: NextRequest) {
  try {
    const search = request.nextUrl.searchParams.get("search") || "";
    const page = Number(request.nextUrl.searchParams.get("page")) || 1;
    const limit = Number(request.nextUrl.searchParams.get("limit")) || 18;

    const products = await ProductModel.getAllProducts(search, page, limit);
    return Response.json(products, { status: 200 });
  } catch (error) {
    return errorHandler(error);
  }
}
