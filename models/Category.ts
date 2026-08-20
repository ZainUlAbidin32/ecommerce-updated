import mongoose, { models, Schema, Document } from "mongoose";

export interface ICategory extends Document {
  name: string;
  image: string;
  imagePublicId: string;
}

const categorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    image: {
      type: String,
      required: true,
      trim: true,
    },

    imagePublicId: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Category =
  models.Category ||
  mongoose.model<ICategory>("Category", categorySchema);

export default Category;