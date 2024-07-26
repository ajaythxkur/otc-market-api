import { Schema, model } from "mongoose"
interface IUser {
    discordName: string | null
    discordId: number | null
    discordNotification: boolean
}

const userSchema = new Schema<IUser>({
    discordId: {
        type: Number,
        default: null
    },
    discordName: {
        type: String,
        default: null
    },
    discordNotification: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

export const User = model<IUser>("User", userSchema);