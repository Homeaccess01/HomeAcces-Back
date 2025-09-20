import mongoose from "mongoose";

const { Schema, Types } = mongoose;

const accessLogSchema = new Schema(
  {
    apartment: { type: Types.ObjectId, ref: "Apartment", required: true },
    datetime: { type: Date, required: true }, // fecha_hora
    kind: { type: String, enum: ["entry", "exit"], required: true }, // tipo (entrada/salida)
    notes: { type: String, trim: true }, // observaciones
    visitor: { type: Types.ObjectId, ref: "Visitor" }, // id_visitante
  },
  { timestamps: true, collection: "access_logs" }
);

accessLogSchema.index({ apartment: 1, datetime: -1 });

export default mongoose.model("AccessLog", accessLogSchema);
