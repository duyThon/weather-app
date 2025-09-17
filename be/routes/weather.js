import express from "express";
import { getWeather } from "../services/weatherAPI.js";

const router = express.Router();

router.post("/", async (req, res) => {
    const { lat, lon } = req.body;
    if(!lat || !lon) {
        return res.status(400).json({
            error: "Missing required fields"
        });
    }

    try {
        const data = await getWeather({ lat, lon, unitGroup: "metric" });
        res.json(data);
    } catch (err) {
        return res.status(500).json({
            error: err.message
        });
    }
});

export default router;