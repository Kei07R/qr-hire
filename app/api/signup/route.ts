import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import Vendor from "@/models/Vendor";

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password, storeName } = body;

  if (!email || !password || !storeName) {
    return NextResponse.json(
      { message: "Email, Password, and Store Name are required" },
      { status: 400 },
    );
  }

  await connectDB();

  const existing = await Vendor.findOne({ email });

  if (existing) {
    return NextResponse.json(
      { message: "Email already exists. Please login" },
      { status: 400 },
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await Vendor.create({
    email,
    password: hashedPassword,
    storeName,
  });

  return NextResponse.json({ message: "Account Created" }, { status: 201 });
}
