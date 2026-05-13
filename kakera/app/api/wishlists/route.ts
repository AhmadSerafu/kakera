import WishlistModel from "@/db/model/WishlistModel";
import errorHandler from "@/helpers/errorHandler";

export async function GET(request: Request) {
  try {
    const userId = request.headers.get("x-user-id");
    if (!userId) throw { status: 401, message: "Unauthorized" };

    const wishlists = await WishlistModel.getWishlistByUserId(userId);

    return Response.json(wishlists, { status: 200 });
  } catch (error) {
    return errorHandler(error);
  }
}

export async function POST(request: Request) {
  try {
    const { productId } = await request.json();
    if (!productId) throw { status: 400, message: "Product ID is required" };

    const userId = request.headers.get("x-user-id");
    if (!userId) throw { status: 401, message: "Unauthorized" };

    const result = await WishlistModel.addToWishlist(userId, productId);
    return Response.json({ message: result }, { status: 200 });
  } catch (error) {
    return errorHandler(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const { productId } = await request.json();
    if (!productId) throw { status: 400, message: "Product ID is required" };

    const userId = request.headers.get("x-user-id");
    if (!userId) throw { status: 401, message: "Unauthorized" };

    const result = await WishlistModel.removeFromWishlist(userId, productId);
    return Response.json({ message: result }, { status: 200 });
  } catch (error) {
    return errorHandler(error);
  }
}
