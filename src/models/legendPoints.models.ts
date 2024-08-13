import { Schema, model } from "mongoose"
interface LegendPoints {
    userId: Schema.Types.ObjectId
    points: number
    lastClaimTimestamp: number | null
}

const pointsSchema = new Schema<LegendPoints>({
    userId: {
        type: Schema.Types.ObjectId,
        required: true
    },
    points: {
        type: Number,
        default: 0
    },
    lastClaimTimestamp: {
        type: Number,
        default: null
    },
}, { timestamps: true });

export const LegendPoints = model<LegendPoints>("LegendPoints", pointsSchema);