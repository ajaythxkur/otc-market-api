import { Schema, model } from "mongoose"

interface IExToken {
    network: Schema.Types.ObjectId
    name: string
    symbol: string
    iconUrl: string
    tokenAddress: string
    pricePerUsdt: number
    tokenDecimals: number
}

const exTokenSchema = new Schema<IExToken>({
    network: {
        type: Schema.Types.ObjectId,
        required: [true, "Network Id is required"]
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
        unique: true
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

export const ExToken = model<IExToken>("ExToken", exTokenSchema);