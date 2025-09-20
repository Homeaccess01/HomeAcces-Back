import express from "express";
import towerController from "../../controllers/towerController.js";
import { validateObjectId } from "../../middlawares/validateObjectId.js";

const router = express.Router();

router
  .post("/", towerController.createTowerController)
  .get("/", towerController.getTowersController)
  .get("/:id", validateObjectId(), towerController.getTowerController)
  .patch("/:id", validateObjectId(), towerController.updateTowerController)
  .delete("/:id", validateObjectId(), towerController.deleteTowerController);

export default router;
