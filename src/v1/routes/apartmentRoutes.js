import express from "express";
import apartmentController from "../../controllers/apartmentController.js";

const router = express.Router();

router
  .post("/", apartmentController.createApartmentController)
  .get("/", apartmentController.getApartmentsController)
  .get("/:id", apartmentController.getApartmentController)
  .patch("/:id", apartmentController.updateApartmentController)
  .delete("/:id", apartmentController.deleteApartmentController);

export default router;
