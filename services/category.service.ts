import { connectDB } from "@/lib/db";
import Category from "@/models/Category";
import Product from "@/models/Product";
import cloudinary from "@/lib/cloudinary";

export const createCategory = async (
  name: string,
  image: string,
  imagePublicId: string
) => {
  await connectDB();

  const existingCategory = await Category.findOne({
    name: { $regex: new RegExp(`^${name}$`, "i") },
  });

  if (existingCategory) {
    throw new Error("Category already exists");
  }

  const category = await Category.create({
    name,
    image,
    imagePublicId,
  });

  return category;
};

export const getCategories = async (
  page?: number,
  limit?: number
) => {
  await connectDB();

  // No pagination parameters = return all categories
  // This keeps the public /categories page working exactly as before.
  const isPaginated = page !== undefined && limit !== undefined;

  let categories;

  if (isPaginated) {
    const skip = (page - 1) * limit;

    categories = await Category.find()
      .select("-__v")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  } else {
    categories = await Category.find()
      .select("-__v")
      .sort({ createdAt: -1 });
  }

  const categoriesWithCount = await Promise.all(
    categories.map(async (category) => {
      const productCount = await Product.countDocuments({
        category: category._id,
      });

      return {
        ...category.toObject(),
        productCount,
      };
    })
  );

  if (!isPaginated) {
    return categoriesWithCount;
  }

  const totalCategories = await Category.countDocuments();

  return {
    categories: categoriesWithCount,
    currentPage: page,
    totalCategories,
    totalPages: Math.ceil(totalCategories / limit),
  };
};

export const updateCategory = async (
  id: string,
  name: string,
  image?: string,
  imagePublicId?: string
) => {
  await connectDB();

  const category = await Category.findById(id);

  if (!category) {
    throw new Error("Category doesn't exist");
  }

  const existingCategory = await Category.findOne({
    name: { $regex: new RegExp(`^${name}$`, "i") },
    _id: { $ne: id },
  });

  if (existingCategory) {
    throw new Error("Category with name already exists");
  }

  category.name = name;

  // Only replace the image if a new image was uploaded
  if (image && imagePublicId) {
    const oldImagePublicId = category.imagePublicId;

    category.image = image;
    category.imagePublicId = imagePublicId;

    // Delete old Cloudinary image if one exists
    if (oldImagePublicId) {
      try {
        await cloudinary.uploader.destroy(oldImagePublicId);
      } catch (error) {
        console.error(
          "Failed to delete old category image from Cloudinary:",
          error
        );
      }
    }
  }

  await category.save();

  return category;
};

export const deleteCategory = async (id: string) => {
  await connectDB();

  const category = await Category.findById(id);

  if (!category) {
    throw new Error("Category doesn't exist");
  }

  // Don't allow deletion if products still belong to this category
  const productCount = await Product.countDocuments({
    category: category._id,
  });

  if (productCount > 0) {
    throw new Error(
      `Cannot delete this category because it contains ${productCount} product${
        productCount === 1 ? "" : "s"
      }.`
    );
  }

  // Delete category image from Cloudinary
  if (category.imagePublicId) {
    try {
      await cloudinary.uploader.destroy(category.imagePublicId);
    } catch (error) {
      console.error(
        "Failed to delete category image from Cloudinary:",
        error
      );
    }
  }

  await category.deleteOne();

  return {
    message: "Category deleted successfully.",
  };
};