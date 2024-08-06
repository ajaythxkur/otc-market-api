import { Schema, model } from "mongoose"
export type OrderType = "buy" | "sell";
export type OrderStatus = "pending" | "cancelled" | "settled" | "claimed"
interface IOrder {
    offer: Schema.Types.ObjectId
    token: Schema.Types.ObjectId 
    buyer: string,
    seller: string,
    amount: number,
    orderType: OrderType,
    status: OrderStatus,
    onChainId: string,
    txHash: string
    createdAt: Date
}

const orderSchema = new Schema<IOrder>({
    offer: {
        type: Schema.Types.ObjectId,
        required: [true, "Offer id is required"],
        ref: "Offer"
    },
    token: {
        type: Schema.Types.ObjectId,
        required: [true, "Token id is required"],
        ref: "Token"
    },
    buyer: {
        type: String,
        required: [true, "Buyer address is required"]
    },
    seller: {
        type: String,
        required: [true, "Seller address is required"]
    },
    amount: {
        type: Number,
        required:  [true, "Amount is required"]
    },
    orderType: {
        type: String,
        required: [true, "Order type is required"]
    },
    status: {
        type: String,
        default: "pending"
    },
    onChainId: {
        type: String,
        required: [true, "Identifier is required"]
    },
    txHash: {
        type: String,
        required: [true, "Tx hash is required"]
    }
}, { timestamps: true });

export const Order = model<IOrder>("Order", orderSchema);