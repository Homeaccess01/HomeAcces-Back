import mongoose from "mongoose";

const visitorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    documentType: { type: String, trim: true }, // CC, CE, PASSPORT, etc.
    documentNumber: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
  },
  { timestamps: true, collection: "visitors" }
);

visitorSchema.index({ documentType: 1, documentNumber: 1 }, { unique: true, sparse: true });

export default mongoose.model("Visitor", visitorSchema);
