import mongoose from "mongoose";

const { Schema, Types } = mongoose;

const apartmentSchema = new Schema(
  {
    number: { type: Number, required: true, min: 1, index: true },

    user: { type: Types.ObjectId, ref: "Person" },
    tower: { type: Types.ObjectId, ref: "Tower", required: true },
  },
  { timestamps: true, collection: "apartments" }
);

// Apartment number must be unique inside each tower
apartmentSchema.index({ tower: 1, number: 1 }, { unique: true });

export default mongoose.model("Apartment", apartmentSchema);
