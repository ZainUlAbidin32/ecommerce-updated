import { connectDB } from "@/lib/db";
import Contact from "@/models/Contact";

interface CreateContactData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export const createContactMessage = async (
  data: CreateContactData,
) => {
  await connectDB();
  const contact = await Contact.create(data);
  return contact;
};