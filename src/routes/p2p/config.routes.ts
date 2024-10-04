import express from "express";
import { validateData } from "../../middleware/validation.middleware";
import { addConfigSchema } from "../../schema/premarket.schema";
import P2pConfigController from "../../controllers/p2p/config.controller";
import AdminMiddleware from "../../middleware/admin.middleware";
const configRouter = express.Router();

configRouter.post("/add", AdminMiddleware, validateData(addConfigSchema), P2pConfigController.add);
configRouter.put("/update/:id", AdminMiddleware, P2pConfigController.update);
configRouter.get("/get", P2pConfigController.getAll);
configRouter.get("/get/:id", P2pConfigController.get);

export default configRouter;