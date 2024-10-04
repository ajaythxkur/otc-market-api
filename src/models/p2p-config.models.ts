import { Schema, model } from "mongoose"
interface IP2pConfig {
    network: Schema.Types.ObjectId
    feeWallet: string
    feeSettle: number
    feeCancel: number
    onChainId: string
    txHash: string
}

const configSchema = new Schema<IP2pConfig>({
    network: {
        type: Schema.Types.ObjectId,
        required: [true, "Network id is required"],
        unique: true,
        ref: "P2pNetwork"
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
    onChainId: {
        type: String,
        required: [true, "An onchain identifier is required"],
    },
    txHash: {
        type: String,
        required: [true, "Tx hash is required"]
    },
}, { timestamps: true });

export const P2pConfig = model<IP2pConfig>("P2pConfig", configSchema);