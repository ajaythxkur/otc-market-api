import { Schema, model } from "mongoose"
interface IUser {
    solanaAddr: string | null
    aptosAddr: string | null
    evmAddr: string | null
    discordId: number | null 
    discordName: string | null
}

const userSchema = new Schema<IUser>({
    solanaAddr: {
        type: String,
        default: null
    },
    aptosAddr: {
        type: String,
        default: null
    },
    evmAddr: {
        type: String,
        default: null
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

export const User = model<IUser>("Users", userSchema);