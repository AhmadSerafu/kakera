import ProductModel from "@/db/model/ProductModel";
import errorHandler from "@/helpers/errorHandler";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;
    const product = await ProductModel.getProductBySlug(slug);

    if (!product) throw { status: 404, message: "Product not found" };

    return Response.json(product, { status: 200 });
  } catch (error) {
    return errorHandler(error);
  }
}
