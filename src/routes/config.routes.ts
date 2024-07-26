import express from "express";
import { validateData } from "../middleware/validation.middleware";
import { addConfigSchema, updateConfigSchema } from "../schema/premarket.schema";

import ConfigController from "../controllers/config.controllers";
import AdminMiddleware from "../middleware/admin.middleware";
const configRouter = express.Router();

configRouter.post("/add", AdminMiddleware, validateData(addConfigSchema), ConfigController.add);
configRouter.put("/update/:id", AdminMiddleware, ConfigController.update);
configRouter.get("/get", ConfigController.getAll);
configRouter.get("/get/:id", ConfigController.get);

export default configRouter;