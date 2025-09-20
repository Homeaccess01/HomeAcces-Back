import towerService from "../services/towerService.js";
import { success } from "../red/response.js";

const createTowerController = async (req, res, next) => {
  try {
    const data = await towerService.createTower(req.body);
    success(req, res, data, 201);
  } catch (error) { next(error); }
};

const getTowersController = async (req, res, next) => {
  try {
    const data = await towerService.getTowers(req);
    success(req, res, data, 200);
  } catch (error) { next(error); }
};

const getTowerController = async (req, res, next) => {
  try {
    const data = await towerService.getTower(req.params.id);
    success(req, res, data, 200);
  } catch (error) { next(error); }
};

const updateTowerController = async (req, res, next) => {
  try {
    const data = await towerService.updateTower(req.params.id, req.body);
    success(req, res, data, 200);
  } catch (error) { next(error); }
};

const deleteTowerController = async (req, res, next) => {
  try {
    await towerService.deleteTower(req.params.id);
    success(req, res, { message: "Deleted" }, 200);
  } catch (error) { next(error); }
};

export default {
  createTowerController,
  getTowersController,
  getTowerController,
  updateTowerController,
  deleteTowerController,
};
