import { Schema, model } from "mongoose"
interface IUser {
    uuid: string
    discordName: string | null
    discordId: number | null
}

const userSchema = new Schema<IUser>({
    uuid: {
        type: String,
        required: [true, "UUID is required"],
        unique: true
    },
    discordId: {
        type: Number,
        default: null
    },
    discordName: {
        type: String,
        default: null
    },
}, { timestamps: true });

export const User = model<IUser>("User", userSchema);