import { connectDB } from "@/lib/db";
import { uploadImage } from "@/lib/uploadImage";
import User from "@/models/User";

export const getProfile = async (userId: string) => {
  await connectDB();
  const user = await User.findById(userId).select("-password");
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};

export const updateProfile = async (
  userId: string,
  name: string,
  image?: File | null,
) => {
  await connectDB();
  const user = await User.findById(userId);
  if (!user) {
    throw new Error("User not found");
  }
  let imageUrl = user.image
  if(image){
    imageUrl = await uploadImage(image)
  }
  user.name = name;
  user.image = imageUrl
  await user.save();
  return await User.findById(userId).select("-password");
};