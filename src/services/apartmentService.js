import Apartment from "../models/Apartment.js";

/**
 * Create
 */
const createApartment = async (payload) => {
  const apt = await Apartment.create(payload);
  return apt.populate([{ path: "tower", select: "code floors" }, { path: "user", select: "firstName lastName email" }]);
};

/**
 * Read (list) with pagination & filters
 * query: page, limit, tower, number
 */
const getApartments = async (req) => {
  const { page = 1, limit = 10, tower, number } = req.query;

  const filters = {};
  if (tower) filters.tower = tower;
  if (number) filters.number = Number(number);

  const skip = (Number(page) - 1) * Number(limit);

  const [items, total] = await Promise.all([
    Apartment.find(filters)
      .populate([{ path: "tower", select: "code floors" }, { path: "user", select: "firstName lastName email" }])
      .sort({ number: 1 })
      .skip(skip)
      .limit(Number(limit)),
    Apartment.countDocuments(filters),
  ]);

  return {
    items,
    page: Number(page),
    limit: Number(limit),
    total,
    pages: Math.ceil(total / Number(limit)),
  };
};

/**
 * Read (one)
 */
const getApartment = async (id) => {
  const apt = await Apartment.findById(id)
    .populate([{ path: "tower", select: "code floors" }, { path: "user", select: "firstName lastName email" }]);
  if (!apt) throw new Error("Apartment not found");
  return apt;
};

/**
 * Update
 */
const updateApartment = async (id, payload) => {
  const updated = await Apartment.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  }).populate([{ path: "tower", select: "code floors" }, { path: "user", select: "firstName lastName email" }]);

  if (!updated) throw new Error("Apartment not found");
  return updated;
};

/**
 * Delete
 */
const deleteApartment = async (id) => {
  const deleted = await Apartment.findByIdAndDelete(id);
  if (!deleted) throw new Error("Apartment not found");
  return true;
};

export default {
  createApartment,
  getApartments,
  getApartment,
  updateApartment,
  deleteApartment,
};
