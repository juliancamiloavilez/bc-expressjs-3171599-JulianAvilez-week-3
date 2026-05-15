import express from "express";
import cors from "cors";

import { router } from "./routes/arcadeMachines.routes";

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  "/api/v1/arcade-machines",
  router
);

export { app };