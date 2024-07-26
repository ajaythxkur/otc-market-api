import { Schema, model } from "mongoose"
interface IWallet {
    user: Schema.Types.ObjectId
    network: Schema.Types.ObjectId
    address: string
}

const walletSchema = new Schema<IWallet>({
    user: {
        type: Schema.Types.ObjectId,
        required: [true, "User id is required"]
    },
    network: {
        type: Schema.Types.ObjectId,
        required: [true, "Network id is required"]
    },
    address: {
        type: String,
        required: [true, "Address is required"]
    }
}, { timestamps: true });

export const Wallet = model<IWallet>("Wallet", walletSchema);