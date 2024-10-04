import { Schema, model } from "mongoose"

interface IP2pExToken {
    network: Schema.Types.ObjectId
    name: string
    symbol: string
    iconUrl: string
    tokenAddress: string
    pricePerUsdt: number
    tokenDecimals: number
}

const exTokenSchema = new Schema<IP2pExToken>({
    network: {
        type: Schema.Types.ObjectId,
        required: [true, "Network Id is required"],
        ref: "P2pNetwork"
    },
    name: {
        type: String,
        required: [true, "Token name is required"]
    },
    symbol: {
        type: String,
        required: [true, "Token symbol is required"]
    },
    iconUrl: {
        type: String,
        required: [true, "Token name is required"]
    },
    tokenAddress: {
        type: String,
        required: [true, "Token name is required"],
    },
    pricePerUsdt: {
        type: Number,
        default: 0,
    },
    tokenDecimals: {
        type: Number,
        required: [true, "Token decimals required"]
    }
}, { timestamps: true });

export const P2pExToken = model<IP2pExToken>("P2pExToken", exTokenSchema);