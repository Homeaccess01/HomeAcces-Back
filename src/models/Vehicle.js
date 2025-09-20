import mongoose from "mongoose";

const { Schema, Types } = mongoose;

const vehicleSchema = new Schema(
  {
    plate: { type: String, required: true, trim: true, uppercase: true, index: true },
    type: { type: String, trim: true },   // car, motorcycle, etc.
    color: { type: String, trim: true },
    brand: { type: String, trim: true },
    model: { type: String, trim: true },
    user: { type: Types.ObjectId, ref: "Person", required: true }, // owner/resident
  },
  { timestamps: true, collection: "vehicles" }
);

vehicleSchema.index({ plate: 1 }, { unique: true });

export default mongoose.model("Vehicle", vehicleSchema);
