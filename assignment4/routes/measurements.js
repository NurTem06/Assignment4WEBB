const express = require("express");
const router = express.Router();
const Measurement = require("../models/Measurement");

// ✅ GET data by field + date range
router.get("/", async (req, res) => {
  const { field, start_date, end_date } = req.query;

  if (!["field1", "field2", "field3"].includes(field)) {
    return res.status(400).json({ error: "Invalid field name" });
  }

  const query = {};
  if (start_date && end_date) {
    query.timestamp = {
      $gte: new Date(start_date),
      $lte: new Date(end_date)
    };
  }

  try {
    const data = await Measurement.find(query)
      .sort({ timestamp: 1 })
      .select(`timestamp ${field}`);

    if (data.length === 0) {
      return res.status(404).json({ error: "No data found" });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET statistics
router.get("/metrics", async (req, res) => {
  const { field } = req.query;

  if (!["field1", "field2", "field3"].includes(field)) {
    return res.status(400).json({ error: "Invalid field name" });
  }

  try {
    const result = await Measurement.aggregate([
      {
        $group: {
          _id: null,
          avg: { $avg: `$${field}` },
          min: { $min: `$${field}` },
          max: { $max: `$${field}` },
          stdDev: { $stdDevPop: `$${field}` }
        }
      }
    ]);

    res.json(result[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
