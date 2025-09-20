import mongoose from "mongoose";

const roleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    shortName: { type: String, trim: true, uppercase: true },
  },
  { timestamps: true, collection: "roles" }
);

roleSchema.index({ name: 1 }, { unique: true });

export default mongoose.model("Role", roleSchema);
