import express from "express";
import QuestController from "../controllers/quest.controllers";
const questRouter = express.Router();

// Common routes
questRouter.post("/", QuestController.createQuest);
questRouter.get("/get", QuestController.getQuests);
questRouter.get("/get/:id", QuestController.getQuestById);
questRouter.put("/update/:id", QuestController.getQuestById);
questRouter.delete("/delete/:id", QuestController.getQuestById);
questRouter.post("/:id/progress", QuestController.getQuestById);
questRouter.post("/:id/complete", QuestController.getQuestById);

export default questRouter;  