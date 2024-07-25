import { Schema, model } from "mongoose"

export type TokenStatus = "active" | "settle" | "cancelled";
interface IToken {
    configId: string
    name: string
    logo: string
    symbol: string
    startsAt: number | null
    settleDuration: number
    tokenAddress: string | null
    settleTime: number | null
    status: TokenStatus
    website: string | null 
    twitter: string | null
    identifier: string 
    initialHash: string
    lastHash: string | null
}

const tokenSchema = new Schema<IToken>({
    configId: {
        type: String,
        required: [true, "Config id is required"]
    },
    name: {
        type: String,
        required: [true, "Name is required"]
    },
    logo: {
        type: String,
        required:  [true, "Logo is required"]
    },
    symbol: {
        type: String,
        required:  [true, "Symbol is required"]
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
    website: {
        type: String,
        default: null
    },
    twitter: {
        type: String,
        default: null
    },
    identifier: {
        type: String,
        required: [true, "Identifier is required"]
    },
    initialHash: {
        type: String,
        required: [true, "Identifier is required"]
    },
    lastHash: {
        type: String,
        default: null
    }
}, { timestamps: true });

export const Token = model<IToken>("Token", tokenSchema);