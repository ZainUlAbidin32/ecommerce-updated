import {
  getProfileController,
  updateProfileController,
} from "@/controllers/profile.controller";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  return getProfileController(req);
}

export async function PUT(req: NextRequest) {
  return updateProfileController(req);
}