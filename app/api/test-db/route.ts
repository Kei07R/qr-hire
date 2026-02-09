import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await connectDB();
        return NextResponse.json({
            success: true,
            message: "Database Connected",
        })
    } catch(error) {
        return NextResponse.json({
            success: false,
            message: "Database Not Connected",
            error: error,
        }, {status: 500})
    }
}