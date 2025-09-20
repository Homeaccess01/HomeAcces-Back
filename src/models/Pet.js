import mongoose from "mongoose";

const { Schema, Types } = mongoose;

const petSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    type: { type: String, trim: true }, // dog, cat, etc.
    user: { type: Types.ObjectId, ref: "Person", required: true },
  },
  { timestamps: true, collection: "pets" }
);

petSchema.index({ user: 1, name: 1 });

export default mongoose.model("Pet", petSchema);
