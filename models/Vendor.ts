import mongoose, { Schema, model, models } from "mongoose"

interface IVendor {
    email: string
    password: string
    storeName: string
    createdAt: Date
}

const vendorSchema = new Schema<IVendor>({
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    storeName: {
        type: String,
        required: true,
        unique: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
})

export default models.Vendor || model('Vendor', vendorSchema)