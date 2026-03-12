import { Schema, model, models, Types } from "mongoose"

export interface IJobPosting {
    vendorId: Types.ObjectId
    title: string
    description: string
    location: string
    payRate?: string
    jobType: "full-time" | "part-time" | "casual" | "contract"
    status: "active" | "closed" | "draft"
    applicationCount: number
    qrCodeUrl?: string
    createdAt: Date
    updatedAt: Date
}

const jobPostingSchema = new Schema<IJobPosting>(
    {
        vendorId: {
            type: Schema.Types.ObjectId,
            ref: "Vendor",
            required: true,
        },
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
        },
        location: {
            type: String,
            required: true,
            trim: true,
        },
        payRate: {
            type: String,
        },
        jobType: {
            type: String,
            enum: ["full-time", "part-time", "casual", "contract"],
            default: "full-time",
        },
        status: {
            type: String,
            enum: ["active", "closed", "draft"],
            default: "active",
        },
        applicationCount: {
            type: Number,
            default: 0,
        },
        qrCodeUrl: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
)

export default models.JobPosting || model<IJobPosting>("JobPosting", jobPostingSchema)
