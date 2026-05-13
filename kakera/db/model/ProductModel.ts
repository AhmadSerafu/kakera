import { database } from "../config/mongodb";

class ProductModel {
  static collection() {
    return database.collection("products");
  }

  static async getAllProducts(search: string, page: number, limit: number) {
    const query = search ? { name: { $regex: search, $options: "i" } } : {};
    const skip = (page - 1) * limit;

    const products = await this.collection()
      .find(query)
      .sort({ _id: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();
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
