import express from "express";
import personController from "../../controllers/personController.js";

const router = express.Router();

router
  .post("/", personController.createPersonController)
  .get("/", personController.getPeopleController)
  .get("/:id", personController.getPersonController)
  .patch("/:id", personController.updatePersonController)
  .delete("/:id", personController.deletePersonController);

export default router;
