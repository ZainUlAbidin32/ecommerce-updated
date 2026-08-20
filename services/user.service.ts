import { connectDB } from "@/lib/db";
import User from "@/models/User";

export const getUsers = async (
  search: string,
  page: number,
  limit: number,
) => {
  await connectDB();

  const filter: any = {};

  if (search.trim()) {
    filter.$or = [
      {
        name: {
          $regex: search,
          $options: "i",
        },
      },
      {
        email: {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }

  const skip = (page - 1) * limit;

  const [users, totalUsers] = await Promise.all([
    User.find(filter)
      .select("-password")
      .sort({
        createdAt: -1,
      })
      .skip(skip)
      .limit(limit),

    User.countDocuments(filter),
  ]);

  return {
    users,
    currentPage: page,
    totalPages: Math.ceil(totalUsers / limit),
    totalUsers,
  };
};

export const updateUser = async (
  id: string,
  name: string,
  role: "user" | "admin",
) => {
  await connectDB();

  const user = await User.findById(id);

  if (!user) {
    throw new Error("User not found");
  }

  user.name = name;
  user.role = role;

  await user.save();

  return await User.findById(id).select("-password");
};

export const deleteUser = async (
  id: string,
  adminId: string
) => {
  await connectDB();
  if (id === adminId) {
  throw new Error(
    "You cannot delete your own account",
  );
}
  const user = await User.findById(id);
  if (!user) {
    throw new Error("User not found");
  }
  await User.findByIdAndDelete(id);
  return;
};

export const getChatUsers = async (ids: string[]) => {
  await connectDB();

  if (ids.length === 0) {
    return [];
  }

  return User.find(
    {
      _id: { $in: ids },
      role: "user",
    },
    "_id name email image",
  ).sort({
    name: 1,
  });
};

export const searchChatUsers = async (
  search: string,
  page: number,
  limit: number,
) => {
  await connectDB();

  const filter: any = {
    role: "user",
  };

  if (search.trim()) {
    filter.$or = [
      {
        name: {
          $regex: search,
          $options: "i",
        },
      },
      {
        email: {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }

  const skip = (page - 1) * limit;

  const [users, totalUsers] = await Promise.all([
    User.find(filter)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    User.countDocuments(filter),
  ]);

  return {
    users,
    currentPage: page,
    totalPages: Math.ceil(totalUsers / limit),
    totalUsers,
  };
};