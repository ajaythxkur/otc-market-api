import { Schema, model } from "mongoose"

export type OfferType = "buy" | "sell";
export type OfferStatus = "open" | "cancelled";

interface IOffer {
    tokenId: string
    usdtPrice: number
    exTokenPrice: number
    amount: number 
    filledAmount: number 
    offerType: OfferType
    status: OfferStatus
    identifier: string 
    initialHash: string 
    lastHash: string | null
}

const offerSchema = new Schema<IOffer>({
    tokenId: {
        type: String,
        required: [true, "Token id is required"]
    },
    usdtPrice: {
        type: Number,
        required:  [true, "Price in USDT is required"]
    },
    exTokenPrice: {
        type: Number,
        required:  [true, "Price in ex token is required"]
    },
    amount: {
        type: Number,
        required:  [true, "Amount is required"]
    },
    filledAmount: {
        type: Number,
        default: 0
    },
    offerType: {
        type: String,
        required:  [true, "Offer type is required"]
    },
    status: {
        type: String,
        default: "open"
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
        required: [true, "Last hash is required"]
    }
}, { timestamps: true });

export const Offer = model<IOffer>("Offers", offerSchema);