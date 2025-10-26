import express from "express";
import Settings from "../models/Settings.js";

const router = express.Router();

// get padding
router.get("/padding", async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({}); // default তৈরি হবে
    }
    res.json({
      paddingTop: settings.paddingTop,
      paddingBottom: settings.paddingBottom
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// update padding
router.post("/padding", async (req, res) => {
  try {
    const { paddingTop, paddingBottom } = req.body;

    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings({ paddingTop, paddingBottom });
    } else {
      settings.paddingTop = paddingTop;
      settings.paddingBottom = paddingBottom;
    }

    await settings.save();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
