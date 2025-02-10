import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import helmet from "helmet";
import connectDB from "./database/mongoose";

const app: Express = express();
app.use(express.json());
// const corsOptions = {
//     origin: 'http://localhost:3000/', // Replace with your frontend's URL
//     optionsSuccessStatus: 200
// };
app.use(cors());
app.use(helmet());
connectDB();
const port = process.env.PORT || 8080;

import "./scheduler/exTokenPrices";
import "./scheduler/exPrices";
app.get("/", (_req: Request, res: Response) => {
    res.send({status: "Legends Trade is up"});
});

import { appRouter } from "./routes/common.routes";
app.use("/app", appRouter)

app.listen(port, () => {
    console.log(`[server]: Server is running at http://localhost:${port}`);
});

import "./check";