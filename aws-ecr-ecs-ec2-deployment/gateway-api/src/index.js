import express from "express";
import { rateLimit } from "express-rate-limit";
import cors from "cors";

const app = express();

const PORT = 3000;
app.set("trust proxy", 1);

const limiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    limit: 5, // Maximum 5 requests
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later.",
    },
});

app.use(cors({ origin: "http://localhost:5173" }));
app.use("/api", limiter);

app.get("/api/ping", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Gateway API is working!",
        timestamp: new Date().toISOString(),
    });
});

app.listen(PORT, () => {
    console.log(`Gateway API running on port ${PORT}`);
});
