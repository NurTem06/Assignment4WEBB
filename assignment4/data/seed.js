const mongoose = require("mongoose");
const Measurement = require("../models/Measurement");

mongoose.connect("mongodb://127.0.0.1:27017/analytics");

async function seed() {
  await Measurement.deleteMany();

  const data = [];
  for (let i = 1; i <= 30; i++) {
    data.push({
      timestamp: new Date(2024, 9, i),
      field1: Math.random() * 30,
      field2: Math.random() * 100,
      field3: Math.random() * 500
    });
  }

  await Measurement.insertMany(data);
  console.log("Data inserted");
  process.exit();
}

seed();
