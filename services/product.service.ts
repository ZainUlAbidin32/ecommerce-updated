import { connectDB } from "@/lib/db";
import Category from "@/models/Category";
import Product from "@/models/Product";
import Review from "@/models/Review";

export const createProduct = async (
  name: string,
  description: string,
  price: number,
  stock: number,
  brand: string,
  featured: boolean,
  images: string[],
  category: string,
) => {
  await connectDB();
  const existingCategory = await Category.findById(category);
  if (!existingCategory) {
    throw new Error("Category does not exists");
  }
  const product = await Product.create({
    name,
    description,
    price,
    stock,
    brand,
    featured,
    images,
    category,
  });
  return product;
};

export const getProducts = async (
  search: string,
  category: string,
  minPrice: string,
  maxPrice: string,
  featured: string,
  page: number,
  limit: number,
  sort: string,
) => {
  await connectDB();
  const filter: Record<string, unknown> = {};
  if (search.trim()) {
    filter.$or = [
      {
        name: {
          $regex: search,
          $options: "i",
        },
      },
      {
        brand: {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }
  if (category.trim()) {
    const categoryIds = category.split(",");
    filter.category = {
      $in: categoryIds,
    };
  }
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) {
      (filter.price as Record<string, number>).$gte = Number(minPrice);
    }
    if (maxPrice) {
      (filter.price as Record<string, number>).$lte = Number(maxPrice);
    }
  }
  if (featured) {
    filter.featured = featured === "true";
  }
  const skip = (page - 1) * limit;
  let sortOption: Record<string, 1 | -1> = {
    createdAt: -1,
  };

  switch (sort) {
    case "priceLow":
      sortOption = { price: 1 };
      break;

    case "priceHigh":
      sortOption = { price: -1 };
      break;

    case "nameAZ":
      sortOption = { name: 1 };
      break;

    case "nameZA":
      sortOption = { name: -1 };
      break;

    case "newest":
    default:
      sortOption = { createdAt: -1 };
      break;
  }

  const products = await Product.find(filter)
    .populate("category")
    .sort(sortOption)
    .skip(skip)
    .limit(limit);

    const productIds = products.map((product) => product._id);

const reviewStats = await Review.aggregate([
  {
    $match: {
      product: { $in: productIds },
    },
  },
  {
    $group: {
      _id: "$product",
      averageRating: { $avg: "$rating" },
      reviewCount: { $sum: 1 },
    },
  },
]);

const reviewStatsMap = new Map(
  reviewStats.map((stat) => [
    stat._id.toString(),
    {
      averageRating: Number(stat.averageRating.toFixed(1)),
      reviewCount: stat.reviewCount,
    },
  ]),
);

const productsWithReviews = products.map((product) => {
  const stats = reviewStatsMap.get(product._id.toString());

  return {
    ...product.toObject(),
    averageRating: stats?.averageRating ?? 0,
    reviewCount: stats?.reviewCount ?? 0,
  };
});

  const totalProducts = await Product.countDocuments(filter);
  const totalPages = Math.ceil(totalProducts / limit);
  return {
    products: productsWithReviews,
    currentPage: page,
    totalProducts,
    totalPages,
  };
};

export const updateProduct = async (
  id: string,
  name: string,
  description: string,
  price: number,
  stock: number,
  brand: string,
  featured: boolean,
  category: string,
  images?: string[],
) => {
  await connectDB();
  const product = await Product.findById(id);
  if (!product) {
    throw new Error("Product not found");
  }
  const existingCategory = await Category.findById(category);
  if (!existingCategory) {
    throw new Error("Category not found");
  }
  product.name = name;
  product.name = name;
  product.description = description;
  product.price = price;
  product.stock = stock;
  product.brand = brand;
  product.featured = featured;
  if (images) {
    product.images = images;
  }
  product.category = category;
  await product.save();
  return product;
};

export const deleteProduct = async (id: string) => {
  await connectDB();
  const product = await Product.findById(id);
  if (!product) {
    throw new Error("Product not found");
  }
  await product.deleteOne();
  return {
    message: "Product deleted Successfully.",
  };
};

export const getProductById = async (id: string) => {
  await connectDB();
  const product = await Product.findById(id).populate("category");
  if (!product) {
    throw new Error("Product not found.");
  }
  return product;
};

export const searchProductsForAI = async (
  search: string,
  brand: string,
  category: string,
  minPrice: number | null,
  maxPrice: number | null,
  sort: "priceLow" | "priceHigh" | "newest" | null,
  limit: number | null,
) => {
  await connectDB();

  const filter: Record<string, unknown> = {};

  if (search.trim()) {
    filter.$or = [
      {
        name: {
          $regex: search,
          $options: "i",
        },
      },
      {
        description: {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }

  if (brand.trim()) {
    filter.brand = {
      $regex: brand,
      $options: "i",
    };
  }

  if (category.trim()) {
    const categoryDocument = await Category.findOne({
      name: {
        $regex: category,
        $options: "i",
      },
    });

    if (categoryDocument) {
      filter.category = categoryDocument._id;
    } else {
      return [];
    }
  }

  if (minPrice !== null || maxPrice !== null) {
    filter.price = {};

    if (minPrice !== null) {
      (filter.price as Record<string, number>).$gte = minPrice;
    }

    if (maxPrice !== null) {
      (filter.price as Record<string, number>).$lte = maxPrice;
    }
  }

  let sortOption: Record<string, 1 | -1> = {
    createdAt: -1,
  };

  if (sort === "priceLow") {
    sortOption = { price: 1 };
  }

  if (sort === "priceHigh") {
    sortOption = { price: -1 };
  }

  let query = Product.find(filter).populate("category").sort(sortOption);

  if (limit !== null) {
  query = query.limit(limit);
}

  const products = await query;

  return products;
};

export const getProductByName = async (name: string) => {
  await connectDB();

  const product = await Product.findOne({
    name: {
      $regex: name,
      $options: "i",
    },
  }).populate("category");

  return product;
};