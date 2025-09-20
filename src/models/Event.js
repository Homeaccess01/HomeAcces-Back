import mongoose from "mongoose";

const { Schema, Types } = mongoose;

const eventSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    eventDate: { type: Date, required: true }, // fecha_evento
    startTime: { type: String, trim: true },   // hora_inicio (HH:mm)
    endTime: { type: String, trim: true },     // hora_fin (HH:mm)
    createdBy: { type: Types.ObjectId, ref: "User", required: true }, // id_usuario_crea
  },
  { timestamps: true, collection: "events" }
);

eventSchema.index({ eventDate: 1, startTime: 1 });

export default mongoose.model("Event", eventSchema);
