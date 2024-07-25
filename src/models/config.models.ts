import { Schema, model } from "mongoose"
interface Config {
    networkId: Schema.Types.ObjectId
    feeWallet: string
    feeSettle: number
    feeCancel: number
    identifier: string
    hash: string
}

const configSchema = new Schema<Config>({
    networkId: {
        type: Schema.Types.ObjectId,
        required: [true, "Network id is required"],
        unique: true,
        ref: "Network"
    },
    feeWallet: {
        type: String,
        required:  [true, "Fee wallet is required"]
    },
    feeSettle: {
        type: Number,
        required:  [true, "Fee settle is required"]
    },
    feeCancel: {
        type: Number,
        required:  [true, "Fee cancel is required"]
    },
    identifier: {
        type: String,
        required: [true, "Identifier is required"]
    },
    hash: {
        type: String,
        required: [true, "Hash is required"]
    }
}, { timestamps: true });

export const Config = model<Config>("Config", configSchema);