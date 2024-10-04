import express from "express";
const app = express();

import networkRouter from "./network.routes";
app.use("/network", networkRouter);

import exTokenRouter from "./exToken.routes";
app.use("/ex-token", exTokenRouter);

import configRouter from "./config.routes";
app.use("/config", configRouter);

export const p2pRouter = app;