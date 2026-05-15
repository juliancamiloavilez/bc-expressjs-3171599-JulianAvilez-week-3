import { Router, type Router as ExpressRouter } from "express";

import { arcadeController } from "../controllers/arcadeMachines.controller";
const router: ExpressRouter = Router();

router.get("/", arcadeController.getAll);

router.get("/:id", arcadeController.getById);

router.post("/", arcadeController.create);

router.put("/:id", arcadeController.update);

router.delete("/:id", arcadeController.delete);

export { router };