// models/Person.js
import mongoose from "mongoose";

const { Schema, Types } = mongoose;

const personSchema = new Schema(
    {
        // Contact / identity
        firstName: { type: String, required: true, trim: true },
        lastName: { type: String, required: true, trim: true },
        phone: { type: String, trim: true },
        birthDate: { type: Date },

        // Identification
        idType: {
            type: String,
            enum: ["CC", "CE", "TI", "PASSPORT", "NIT", "OTHER"],
            default: "CC",
        },
        idNumber: { type: String, trim: true },

        // Auth snapshot (útil para búsquedas rápidas)
        email: { type: String, required: true, trim: true }, // espejo del User.email

        // Relations
        user: { type: Types.ObjectId, ref: "User", required: true }, // relación fuerte con User
        apartment: { type: Types.ObjectId, ref: "Apartment" },
        vehicle: { type: Types.ObjectId, ref: "Vehicle" },
        pet: { type: Types.ObjectId, ref: "Pet" },
        relatedPerson: { type: Types.ObjectId },

        // Family / household info
        children: { type: String, trim: true },
        childrenCount: { type: String, trim: true },
        pets: { type: String, trim: true },
        petType: { type: String, trim: true },
    },
    { timestamps: true, collection: "persons" }
);

// Indexes
personSchema.index({ email: 1 }, { unique: true });
personSchema.index({ idNumber: 1, idType: 1 }, { unique: true, sparse: true });

export default mongoose.model("Person", personSchema);
