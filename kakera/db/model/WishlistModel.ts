import { ObjectId } from "mongodb";
import { database } from "../config/mongodb";

class WishlistModel {
  static collection() {
    return database.collection("wishlists");
  }

  static async getWishlistByUserId(userId: string) {
    return await this.collection()
      .aggregate([
        { $match: { userId: new ObjectId(userId) } },
        { $sort: { createdAt: -1 } },
        {
          $lookup: {
            from: "products",
            localField: "productId",
            foreignField: "_id",
            as: "product",
          },
        },
        { $unwind: { path: "$product", preserveNullAndEmptyArrays: true } },
      ])
      .toArray();
  }

  static async getWishlistedProductIds(userId: string) {
    const wishlists = await this.collection()
      .find({ userId: new ObjectId(userId) })
      .toArray();
    return wishlists.map((w) => w.productId.toString());
  }

  static async addToWishlist(userId: string, productId: string) {
    const existing = await this.collection().findOne({
      userId: new ObjectId(userId),
      productId: new ObjectId(productId),
    });

    if (existing) throw { status: 400, message: "Product already in wishlist" };

    const wishlistItem = {
      userId: new ObjectId(userId),
      productId: new ObjectId(productId),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await this.collection().insertOne(wishlistItem);
    return "Product added to wishlist!";
  }

  static async removeFromWishlist(userId: string, productId: string) {
    const result = await this.collection().deleteOne({
      userId: new ObjectId(userId),
      productId: new ObjectId(productId),
    });

    if (!result.deletedCount)
      throw { status: 404, message: "Wishlist item not found" };

    return "Product removed from wishlist!";
  }

  static async isInWishlist(userId: string, productId: string) {
    const existing = await this.collection().findOne({
      userId: new ObjectId(userId),
      productId: new ObjectId(productId),
    });

    return !!existing;
  }
}

export default WishlistModel;
