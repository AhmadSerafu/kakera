import { ObjectId } from "mongodb";
import { database } from "../config/mongodb";

class ProductModel {
  static collection() {
    return database.collection("products");
  }

  static async getAllProducts(
    search: string,
    page: number,
    limit: number,
    userId?: string,
  ) {
    const query = search ? { name: { $regex: search, $options: "i" } } : {};
    const skip = (page - 1) * limit;

    const pipeline = [
      {
        $match: {
          name: {
            $regex: search,
            $options: "i",
          },
        },
      },
      {
        $sort: {
          _id: -1,
        },
      },
      {
        $skip: skip,
      },
      {
        $limit: limit,
      },

      ...(userId
        ? [
            {
              $lookup: {
                from: "wishlists",
                localField: "_id",
                foreignField: "productId",
                as: "isWishlisted",
              },
            },
            {
              $addFields: {
                isWishlisted: {
                  $filter: {
                    input: "$isWishlisted",
                    as: "wishlist",
                    cond: {
                      $eq: ["$$wishlist.userId", new ObjectId(userId)],
                    },
                  },
                },
              },
            },
            {
              $addFields: {
                isWishlisted: {
                  $gt: [{ $size: "$isWishlisted" }, 0],
                },
              },
            },
          ]
        : [{ $addFields: { isWishlisted: false } }]),
    ];

    const products = await this.collection().aggregate(pipeline).toArray();
    const totalData = await this.collection().countDocuments(query);

    return {
      page,
      data: products,
      totalData,
      totalPage: Math.ceil(totalData / limit),
      dataPerPage: limit,
    };
  }

  static async getProductBySlug(slug: string) {
    return await this.collection().findOne({ slug });
  }
}

export default ProductModel;
