import { NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { connectDB } from "@/lib/mongodb"
import JobPosting from "@/models/JobPosting"

// GET /api/jobs — fetch all job postings for the authenticated vendor
export async function GET() {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const jobs = await JobPosting.find({ vendorId: session.user.id }).sort({ createdAt: -1 })

    return NextResponse.json(jobs, { status: 200 })
}

// POST /api/jobs — create a new job posting
export async function POST(request: Request) {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { title, description, location, payRate, jobType, status } = body

    if (!title || !description || !location) {
        return NextResponse.json(
            { message: "Title, description, and location are required" },
            { status: 400 }
        )
    }

    await connectDB()

    const job = await JobPosting.create({
        vendorId: session.user.id,
        title,
        description,
        location,
        payRate,
        jobType,
        status,
    })

    return NextResponse.json(job, { status: 201 })
}
