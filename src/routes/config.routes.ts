import express from "express";
import { validateData } from "../middleware/validation.middleware";
import { addAndUpdateConfigSchema } from "../schema/premarket.schema";

import ConfigController from "../controllers/config.controllers";
const configRouter = express.Router();

configRouter.post("/add", validateData(addAndUpdateConfigSchema), ConfigController.add);
configRouter.put("/update/:id", validateData(addAndUpdateConfigSchema), ConfigController.update);
configRouter.get("/get", ConfigController.getAll);
configRouter.get("/get/:id", ConfigController.get);

export default configRouter;