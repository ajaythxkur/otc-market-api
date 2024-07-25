import express from "express";
const app = express();

import networkRouter from "./network.routes";
app.use("/network", networkRouter);

import configRouter from "./config.routes";
app.use("/config", configRouter);

import tokenRouter from "./token.routes";
app.use("/token", tokenRouter);

export const appRouter = app;