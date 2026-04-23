const express = require("express");
const Grievance = require("../models/Grievance");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// Create grievance
router.post("/", authMiddleware, async (req, res) => {
  try {
    const grievance = new Grievance({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      user: req.user.id
    });

    await grievance.save();

    res.json(grievance);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});


// Get all grievances
router.get("/", authMiddleware, async (req, res) => {
  try {
    const grievances = await Grievance.find({
      user: req.user.id
    });

    res.json(grievances);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get grievance by ID
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);
    res.json(grievance);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Update grievance
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const grievance = await Grievance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(grievance);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Delete grievance
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Grievance.findByIdAndDelete(req.params.id);

    res.json({
      message: "Deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Search grievance
router.get("/search/title", authMiddleware, async (req, res) => {
  try {
    const title = req.query.title;

    const grievances = await Grievance.find({
      title: { $regex: title, $options: "i" },
      user: req.user.id
    });

    res.json(grievances);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;