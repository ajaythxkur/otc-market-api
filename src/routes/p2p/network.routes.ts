import express from "express";
import { validateData } from "../../middleware/validation.middleware";
import { addNetworkSchema, updateNetworkSchema } from "../../schema/premarket.schema";
import AdminMiddleware from "../../middleware/admin.middleware";
import P2pNetworkController from "../../controllers/p2p/network.controller";
const networkRouter = express.Router();

networkRouter.post("/add", AdminMiddleware, validateData(addNetworkSchema), P2pNetworkController.addNetwork);
networkRouter.put("/update/:id", AdminMiddleware, validateData(updateNetworkSchema), P2pNetworkController.updateNetwork);
networkRouter.get("/get", P2pNetworkController.getAll);
networkRouter.get("/get/:id", P2pNetworkController.get);

// Common routes
networkRouter.get("/all-network", P2pNetworkController.getAllNetwork);
export default networkRouter;