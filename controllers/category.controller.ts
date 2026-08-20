import { uploadImageWithPublicId } from "@/lib/uploadImage";
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from "@/services/category.service";
import { NextRequest, NextResponse } from "next/server";

export const createCategoryController = async (req: NextRequest) => {
  try {
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const file = formData.get("image") as File | null;

    if (!name?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Category name is required",
        },
        { status: 400 },
      );
    }

    if (!file || file.size === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Category image is required",
        },
        { status: 400 },
      );
    }

    const { url, publicId } = await uploadImageWithPublicId(
      file,
      "ecommerce/categories",
    );

    const category = await createCategory(name.trim(), url, publicId);

    return NextResponse.json(
      {
        success: true,
        message: "Category created successfully",
        category,
      },
      { status: 201 },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      { status: 400 },
    );
  }
};

export const getCategoryController = async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);

    const pageParam = searchParams.get("page");
    const limitParam = searchParams.get("limit");

    const page = pageParam ? Number(pageParam) : undefined;
    const limit = limitParam ? Number(limitParam) : undefined;

    const result = await getCategories(page, limit);

    // Public request: GET /categories
    if (Array.isArray(result)) {
      return NextResponse.json(
        {
          success: true,
          categories: result,
        },
        { status: 200 }
      );
    }

    // Admin request: GET /categories?page=1&limit=8
    return NextResponse.json(
      {
        success: true,
        categories: result.categories,
        pagination: {
          currentPage: result.currentPage,
          totalCategories: result.totalCategories,
          totalPages: result.totalPages,
        },
      },
      { status: 200 }
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      { status: 400 }
    );
  }
};

export const updateCategoryController = async (
  req: NextRequest,
  id: string,
) => {
  try {
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const file = formData.get("image") as File | null;

    if (!name?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Category name is required",
        },
        { status: 400 },
      );
    }

    let image: string | undefined;
    let imagePublicId: string | undefined;

    if (file && file.size > 0) {
      const uploadedImage = await uploadImageWithPublicId(
        file,
        "ecommerce/categories",
      );

      image = uploadedImage.url;
      imagePublicId = uploadedImage.publicId;
    }

    const category = await updateCategory(
      id,
      name.trim(),
      image,
      imagePublicId,
    );

    return NextResponse.json(
      {
        success: true,
        message: "Category updated successfully",
        category,
      },
      { status: 200 },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      { status: 400 },
    );
  }
};

export const deleteCategoryController = async (
  req: NextRequest,
  id: string,
) => {
  try {
    const category = await deleteCategory(id);

    return NextResponse.json(
      {
        success: true,
        message: category.message,
      },
      { status: 200 },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      { status: 400 },
    );
  }
};
