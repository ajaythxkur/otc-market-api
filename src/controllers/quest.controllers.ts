import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { Wallet } from "../models/wallet.models"
import { LegendPoints } from "../models/legendPoints.models"
import { Quest } from "../models/quest.models";
class QuestController {
    static async createQuest(req: Request, res: Response) {
        try {
            const newQuest =  new Quest(req.body);
            await newQuest.save();
            res.status(201).json({ message: "success" });
        } catch (error:any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
    static async getQuests(req: Request, res: Response){
        try {
          const quests = await Quest.find();
          res.json({ data: quests })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
    static async getQuestById(req: Request, res: Response){
        try {
          const quest = await Quest.findById(req.params.id);
          res.json({ data: quest })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
    static async updateQuest(req: Request, res: Response){
        try {
          const updatedQuest = await Quest.findByIdAndUpdate(req.params.id, req.body, { new: true });
          if(!updatedQuest){
            throw new Error("Quest not found")
          }
          res.json({ message: "success" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
    static async deleteQuest(req: Request, res: Response){
        try {
            const deletedQuest = await Quest.findByIdAndDelete(req.params.id);
            if(!deletedQuest){
                throw new Error("Quest not found")
            }
            res.json({ message: "success" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
    static async addProgressToQuest(req: Request, res: Response){
        try {
          const { userId, progress } = req.body;
          const quest = await Quest.findById(req.params.id);
          if(!quest){
            throw new Error("Quest not found")
          }
          const userProgress = quest.userProgress.find(up => up.userId?.toString() === userId);
          if(userProgress){
            userProgress.progress += progress;
          } else {
            quest.userProgress.push({ userId, progress });
          }
          await quest.save();
          res.json({ message: "success" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
    static async completeQuest(req: Request, res: Response){
        try {
            const { userId } = req.body;
            const quest = await Quest.findById(req.params.id);
            if(!quest) {
                throw new Error("Quest not found")
            }
            const userProgress = quest.userProgress.find(up => up.userId?.toString() === userId);
            // if(userProgress && userProgress?.progress >= quest.conditions.reduce((sum, condition)=> sum + condition.ver, 0)){
            //     quest.status = "ended";
            //     quest.save();
            //     res.json({ message: "success"})
            // } else{
            //     throw new Error("Quest not yet completed")
            // }
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

}
export default QuestController;