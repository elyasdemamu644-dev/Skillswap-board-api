import express from "express";
import listingRoutes from "./routes/listingRoutes.js";
import skillRoutes from "./routes/skillRoutes.js";
import { requestLogger } from "./middleware/logger.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());
app.use(requestLogger);

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "SkillSwap Board API",
    timestamp: new Date().toISOString()
  });
});

app.use("/api/listings", listingRoutes);
app.use("/api/skills", skillRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
