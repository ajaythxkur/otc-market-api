import { Schema, model } from "mongoose"

export type OfferType = "buy" | "sell";
export type OfferStatus = "open" | "cancelled" | "filled";

interface IOffer {
    token: Schema.Types.ObjectId
    config: Schema.Types.ObjectId
    network: Schema.Types.ObjectId
    exToken: Schema.Types.ObjectId
    userAddress: string
    usdtPrice: number
    exTokenPrice: number
    amount: number 
    filledAmount: number 
    offerType: OfferType
    isFullMatch: boolean
    status: OfferStatus
    onChainId: string 
    txHash: string 
    createdAt: Date
}

const offerSchema = new Schema<IOffer>({
    token: {
        type: Schema.Types.ObjectId,
        required: [true, "Token id is required"]
    },
    config: {
        type: Schema.Types.ObjectId,
        required: [true, "Config id is required"]
    },
    network: {
        type: Schema.Types.ObjectId,
        required: [true, "Network id is required"]
    },
    exToken: {
        type: Schema.Types.ObjectId,
        required: [true, "Ex token id is required"]
    },
    userAddress: {
        type: String,
        required: [true, "User address is required"]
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
    isFullMatch: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        default: "open"
    },
    onChainId: {
        type: String,
        required: [true, "Identifier is required"]
    },
    txHash: {
        type: String,
        required: [true, "Initial hash is required"]
    },
}, { timestamps: true });

export const Offer = model<IOffer>("Offer", offerSchema);