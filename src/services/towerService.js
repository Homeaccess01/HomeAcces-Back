import mongoose from "mongoose";
import Tower from "../models/Tower.js";

/**
 * Create
 */
const createTower = async (payload) => {
  const tower = await Tower.create(payload);
  return tower;
};

/**
 * Read (list) with pagination & search by code
 * Returns each tower with `apartments` count
 * query: page, limit, search
 */
const getTowers = async (req) => {
  const { page = 1, limit = 10, search = "" } = req.query;

  // Filtros sobre Tower
  const filters = {};
  if (search) filters.code = { $regex: search, $options: "i" };

  const skip = (Number(page) - 1) * Number(limit);

  // Total para paginación
  const total = await Tower.countDocuments(filters);

  // Aggregation para traer conteo de apartamentos por tower
  const items = await Tower.aggregate([
    { $match: filters },
    { $sort: { code: 1 } },
    { $skip: skip },
    { $limit: Number(limit) },
    {
      $lookup: {
        from: "apartments",
        localField: "_id",
        foreignField: "tower",
        as: "apts",
      },
    },
    {
      $addFields: {
        apartments: { $size: "$apts" },
      },
    },
    {
      $project: {
        apts: 0,
      },
    },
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
 * Read (one) with apartments count
 */
const getTower = async (id) => {
    console.log('tower id param:', id);

  const [tower] = await Tower.aggregate([
    { $match: { _id: new mongoose.Types.ObjectId(id) } },
    {
      $lookup: {
        from: "apartments",
        localField: "_id",
        foreignField: "tower",
        as: "apts",
      },
    },
    {
      $addFields: {
        apartments: { $size: "$apts" },
      },
    },
    { $project: { apts: 0 } },
  ]);

  if (!tower) throw new Error("Tower not found");
  return tower;
};

/**
 * Update
 */
const updateTower = async (id, payload) => {
  const updated = await Tower.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  if (!updated) throw new Error("Tower not found");
  return updated;
};

/**
 * Delete
 */
const deleteTower = async (id) => {
  const deleted = await Tower.findByIdAndDelete(id);
  if (!deleted) throw new Error("Tower not found");
  return true;
};

export default {
  createTower,
  getTowers,
  getTower,
  updateTower,
  deleteTower,
};
