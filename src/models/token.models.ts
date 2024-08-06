import { Schema, model } from "mongoose"

export type TokenStatus = "active" | "settle" | "cancelled";
interface IToken {
    config: Schema.Types.ObjectId
    network: Schema.Types.ObjectId
    name: string
    logo: string
    symbol: string
    website: string | null 
    twitter: string | null
    startsAt: number | null
    settleDuration: number
    tokenAddress: string | null
    settleTime: number | null
    status: TokenStatus
    onChainId: string 
    txHash: string
    offers: Schema.Types.ObjectId[],
    orders: Schema.Types.ObjectId[]
}

const tokenSchema = new Schema<IToken>({
    config: {
        type: Schema.Types.ObjectId,
        required: [true, "Config id is required"],
        ref: "Config"
    },
    network: {
        type: Schema.Types.ObjectId,
        required: [true, "Network id is required"],
        ref: "Network"
    },
    name: {
        type: String,
        required:  [true, "Name is required"]
    },
    logo: {
        type: String,
        required:  [true, "Logo is required"]
    },
    symbol: {
        type: String,
        required:  [true, "Symbol is required"]
    },
    website: {
        type: String,
        default: null
    },
    twitter: {
        type: String,
        default: null
    },
    startsAt: {
        type: Number,
        default: null
    },
    tokenAddress: {
        type: String,
        default: null
    },
    settleDuration: {
        type: Number,
        default: 24 * 60 * 60
    },
    settleTime: {
        type: Number,
        default: null
    },
    status: {
        type: String,
        default: "active"
    },
    onChainId: {
        type: String,
        required: [true, "Identifier is required"]
    },
    txHash: {
        type: String,
        required: [true, "Tx hash is required"]
    },
    offers: [{ type: Schema.Types.ObjectId, ref: 'Offer' }],
    orders: [{ type: Schema.Types.ObjectId, ref: "Order" }]
}, { timestamps: true });

export const Token = model<IToken>("Token", tokenSchema);