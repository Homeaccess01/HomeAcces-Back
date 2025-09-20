// services/personService.js
import mongoose from "mongoose";
import Person from "../models/Person.js";
import User from "../models/User.js";

/**
 * Create Person + linked User (atomic)
 * - payload: { email, password, rol?, ...personData }
 */
const createPerson = async (payload) => {
    const { email, password, rol = "user", ...personData } = payload;

    if (!email || !password) throw new Error("Email and password are required.");

    const exists = await User.findOne({ email });
    if (exists) throw new Error("Email already in use.");

    const session = await mongoose.startSession();
    try {
        session.startTransaction();

        // Create User
        const user = new User({ email, password, rol });
        user.password = await user.encryptPassword(password);
        await user.save({ session });

        // Create Person, linking the user
        const [person] = await Person.create(
            [{ email, user: user._id, ...personData }],
            { session }
        );

        await session.commitTransaction();
        return person;
    } catch (err) {
        await session.abortTransaction();
        throw err;
    } finally {
        session.endSession();
    }
};

/**
 * List with pagination & optional filters
 * query: page, limit, search (name/email/idNumber), apartment
 */
const getPeople = async (req) => {
    const { page = 1, limit = 10, search = "", apartment } = req.query;

    const filters = {};
    if (search) {
        filters.$or = [
            { firstName: new RegExp(search, "i") },
            { lastName: new RegExp(search, "i") },
            { email: new RegExp(search, "i") },
            { idNumber: new RegExp(search, "i") },
        ];
    }
    if (apartment) filters.apartment = apartment;

    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;
    const skip = (pageNum - 1) * limitNum;

    const [items, total] = await Promise.all([
        Person.find(filters)
            .populate({ path: "apartment", select: "number tower" })
            .populate({ path: "user", select: "email rol" }) // trae correo (y rol si gustas)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNum)
            .lean(),
        Person.countDocuments(filters),
    ]);

    return {
        items,
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
    };
};

/**
 * Read one (by id)
 */
const getPerson = async (id) => {
    const person = await Person.findById(id)
        .populate({ path: "apartment", select: "number tower" })
        .populate({ path: "user", select: "email rol" });

    if (!person) throw new Error("Person not found");
    return person;
};

/**
 * Update Person (+ sync User if email/password/rol changes)
 * - If email changes: update both Person.email & User.email
 * - If password provided: re-hash and update User.password
 * - If rol provided: update User.rol
 */
const updatePerson = async (id, payload) => {
    const { email, password, rol, ...personData } = payload;

    const person = await Person.findById(id);
    if (!person) throw new Error("Person not found");

    const session = await mongoose.startSession();
    try {
        session.startTransaction();

        // Find linked user by ref (preferible a buscar por email)
        let user = null;
        if (person.user) {
            user = await User.findById(person.user).session(session);
        } else {
            // Fallback: intentar por email (caso legado sin ref)
            user = await User.findOne({ email: person.email }).session(session);
            if (user) {
                // si encontramos, enlazamos definitivamente
                person.user = user._id;
            }
        }
        if (!user) throw new Error("Linked user not found");

        // Sync email (check duplicates)
        if (email && email !== user.email) {
            const emailInUse = await User.findOne({ email }).session(session);
            if (emailInUse) throw new Error("Email already in use.");
            user.email = email;
            personData.email = email; // mantener espejo en Person
        }

        // Sync rol
        if (typeof rol === "string" && rol.trim()) {
            user.rol = rol.trim();
        }

        // Sync password
        if (typeof password === "string" && password.length > 0) {
            user.password = await user.encryptPassword(password);
        }

        await user.save({ session });

        // Update person (nunca escribir password aquí)
        const updated = await Person.findByIdAndUpdate(id, personData, {
            new: true,
            runValidators: true,
            session,
        });

        await session.commitTransaction();
        return updated;
    } catch (err) {
        await session.abortTransaction();
        throw err;
    } finally {
        session.endSession();
    }
};

/**
 * Delete Person (+ linked User)
 */
const deletePerson = async (id) => {
    const person = await Person.findById(id);
    if (!person) throw new Error("Person not found");

    const session = await mongoose.startSession();
    try {
        session.startTransaction();

        // Borra user por referencia si existe; si no, intenta por email (legado)
        if (person.user) {
            await User.deleteOne({ _id: person.user }).session(session);
        } else if (person.email) {
            await User.deleteOne({ email: person.email }).session(session);
        }

        await Person.deleteOne({ _id: id }).session(session);

        await session.commitTransaction();
        return true;
    } catch (err) {
        await session.abortTransaction();
        throw err;
    } finally {
        session.endSession();
    }
};

export default {
    createPerson,
    getPeople,
    getPerson,
    updatePerson,
    deletePerson,
};
