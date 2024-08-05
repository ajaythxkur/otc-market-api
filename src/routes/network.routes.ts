import express from "express";
import { validateData } from "../middleware/validation.middleware";
import { addNetworkSchema, updateNetworkSchema } from "../schema/premarket.schema";
import AdminMiddleware from "../middleware/admin.middleware";
import NetworkController from "../controllers/network.controllers";
const networkRouter = express.Router();

networkRouter.post("/add", AdminMiddleware, validateData(addNetworkSchema), NetworkController.addNetwork);
networkRouter.put("/update/:id", AdminMiddleware, validateData(updateNetworkSchema), NetworkController.updateNetwork);
networkRouter.get("/get", NetworkController.getAll);
networkRouter.get("/get/:id", NetworkController.get);

// Common routes
networkRouter.get("/all-network", NetworkController.getAllNetwork);
export default networkRouter;