import mongoose from "mongoose";

const questSchema = new mongoose.Schema({

    title: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, enum: ["daily", "weekly", "event"], required: true },
    conditions: [
        { 
            heading: { type: String, required: true },
            description: { type: String, required: true },
            verification_through: { type: String, default: null },
            verification_ids: { type: Array, default: [] },
            reward: { type: Number, required: true }
        }
    ],
    reward_in: { type: String, required: true },
    status: {
        type: String, 
        enum: ["active", "ended"],
        default: "active"
    },
    userProgress: [
        {
            userId: { type: mongoose.Schema.ObjectId, ref: 'User' },
            progress: { type: Number, default: 0 },
            completed: { type: Boolean, default: false }
        }
    ],
}, {
    timestamps: true
});
export const Quest = mongoose.model("Quest", questSchema);

// {
//     "title": "Season 1",
//     "description": "Degens rise up",
//     "type": "event",
//     "conditions": [
//         {
//             "heading": "Follow us on discord",
//             "description": "Join our <a href='https://discord.com'>Discord</a> server",
//             "verfification_through": "discord",
//             "verfication_ids": [
//                 "88938893893"
//             ],
//             "reward": "700"
//         }
//     ],
//     "reward_in": "xp",
//     "status": "active",
// }
