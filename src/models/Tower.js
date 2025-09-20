import mongoose from "mongoose";

const towerSchema = new mongoose.Schema(
    {
        code: {
            type: String,
            required: true,
            trim: true,
            uppercase: true,
            unique: true,
        },
        floors: {
            type: Number,
            required: true,
            min: 1,
        },
        state: {
            type: String,
            enum: ["active", "inactive", "under_maintenance"],
            default: "active",
            trim: true,
        },
    },
    { timestamps: true, collection: "towers" }
);

export default mongoose.model("Tower", towerSchema);
