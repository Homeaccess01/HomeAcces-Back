import apartmentService from "../services/apartmentService.js";
import { success } from "../red/response.js";

const createApartmentController = async (req, res, next) => {
  try {
    const data = await apartmentService.createApartment(req.body);
    success(req, res, data, 201);
  } catch (error) { next(error); }
};

const getApartmentsController = async (req, res, next) => {
  try {
    const data = await apartmentService.getApartments(req);
    success(req, res, data, 200);
  } catch (error) { next(error); }
};

const getApartmentController = async (req, res, next) => {
  try {
    const data = await apartmentService.getApartment(req.params.id);
    success(req, res, data, 200);
  } catch (error) { next(error); }
};

const updateApartmentController = async (req, res, next) => {
  try {
    const data = await apartmentService.updateApartment(req.params.id, req.body);
    success(req, res, data, 200);
  } catch (error) { next(error); }
};

const deleteApartmentController = async (req, res, next) => {
  try {
    await apartmentService.deleteApartment(req.params.id);
    success(req, res, { message: "Deleted" }, 200);
  } catch (error) { next(error); }
};

export default {
  createApartmentController,
  getApartmentsController,
  getApartmentController,
  updateApartmentController,
  deleteApartmentController,
};
