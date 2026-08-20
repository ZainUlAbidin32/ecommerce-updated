import Product from "@/models/Product";
import Category from "@/models/Category";

export const searchStore = async (query: string) => {
  const regex = new RegExp(query, "i");

  const [products, categories] = await Promise.all([
    Product.find({
      $or: [{ name: regex }, { description: regex }],
    })
      .select("name images")
      .limit(5),

    Category.find({
      name: regex,
    })
      .select("name")
      .limit(5),
  ]);

  const productResults = products.map((product) => ({
    id: product._id.toString(),
    type: "product",
    title: product.name,
    image: product.images?.[0] || "",
    url: `/products/${product._id}`,
  }));

  const categoryResults = categories.map((category) => ({
    id: category._id.toString(),
    type: "category",
    title: category.name,
    url: `/products?category=${category._id}`,
  }));

  return [...productResults, ...categoryResults];
};