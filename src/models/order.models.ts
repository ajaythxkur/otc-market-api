import { Schema, model } from "mongoose"
interface IOrder {
    offerId: string 
    buyerAddress: string 
    sellerAddress: string
    amount: number 
    identifier: string
    initialHash: string 
    lastHash: string | null
}

const orderSchema = new Schema<IOrder>({
    offerId: {
        type: String,
        required: [true, "Offer id is required"]
    },
    buyerAddress: {
        type: String,
        required: [true, "Buyer address is required"]
    },
    sellerAddress: {
        type: String,
        required: [true, "Seller address is required"]
    },
    amount: {
        type: Number,
        required:  [true, "Amount is required"]
    },
    identifier: {
        type: String,
        required: [true, "Identifier is required"]
    },
    initialHash: {
        type: String,
        required: [true, "Initial hash is required"]
    },
    lastHash: {
        type: String,
        default: null
    }
}, { timestamps: true });

export const Order = model<IOrder>("Orders", orderSchema);