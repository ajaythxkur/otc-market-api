import { Schema, model } from "mongoose"
interface INetwork {
    name: string
    chainId: number
    url: string
    isMainnet: boolean
    icon: string
    explorerUrl: string
}

export interface IAddNetwork extends INetwork {}

export interface IUpdateNetwork extends INetwork {}


const networkSchema = new Schema<INetwork>({
    name: {
        type: String,
        required: [true, "Name should not be empty"],
        unique: true
    },
    chainId: {
        type: Number,
        required: [true, "Chain id should not be empty"]
    },
    url: {
        type: String,
        required: [true, "Url should not be empty"]
    },
    isMainnet: {
        type: Boolean,
        required: [true, "IsMainnet should not be empty"]
    },
    icon: {
        type: String,
        required: [true, "Icon should not be empty"],
    },
    explorerUrl: {
        type: String,
        required: [true, "Explorer url should not be empty"]
    },
}, { timestamps: true });

export const Network = model<INetwork>("Network", networkSchema);