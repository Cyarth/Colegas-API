import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";
import authRoutes from "./routes/auth";

const app = express();

app.use(helmet());
app.use(express.json());

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5175",
    ],
  })
);

app.use("/auth", authRoutes);

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "colegas-api" });
});

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
  console.log(`[api] running on http://localhost:${PORT}`);
});