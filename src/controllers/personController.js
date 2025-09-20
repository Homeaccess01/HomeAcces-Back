import personService from "../services/personService.js";
import { success } from "../red/response.js";

const createPersonController = async (req, res, next) => {
  try {
    const data = await personService.createPerson(req.body);
    success(req, res, data, 201);
  } catch (error) { next(error); }
};

const getPeopleController = async (req, res, next) => {
  try {
    const data = await personService.getPeople(req);
    success(req, res, data, 200);
  } catch (error) { next(error); }
};

const getPersonController = async (req, res, next) => {
  try {
    const data = await personService.getPerson(req.params.id);
    success(req, res, data, 200);
  } catch (error) { next(error); }
};

const updatePersonController = async (req, res, next) => {
  try {
    const data = await personService.updatePerson(req.params.id, req.body);
    success(req, res, data, 200);
  } catch (error) { next(error); }
};

const deletePersonController = async (req, res, next) => {
  try {
    await personService.deletePerson(req.params.id);
    success(req, res, { message: "Deleted" }, 200);
  } catch (error) { next(error); }
};

export default {
  createPersonController,
  getPeopleController,
  getPersonController,
  updatePersonController,
  deletePersonController,
};
