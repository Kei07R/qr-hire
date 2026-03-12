import { NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { connectDB } from "@/lib/mongodb"
import JobPosting from "@/models/JobPosting"

// DELETE /api/jobs/[id] — delete a job posting owned by the authenticated vendor
export async function DELETE(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params

    await connectDB()

    const job = await JobPosting.findById(id)

    if (!job) {
        return NextResponse.json({ message: "Job not found" }, { status: 404 })
    }

    if (job.vendorId.toString() !== session.user.id) {
        return NextResponse.json({ message: "Forbidden" }, { status: 403 })
    }

    await job.deleteOne()

    return NextResponse.json({ message: "Job deleted" }, { status: 200 })
}
