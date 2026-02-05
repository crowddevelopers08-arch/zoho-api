const express = require("express");
const app = express();

app.use(express.json());

app.post("/convert-date", (req, res) => {
  const { appointment_date } = req.body;

  if (!appointment_date) {
    return res.status(400).json({ error: "appointment_date missing" });
  }

  // Expected format: "28 Feb 2026"
  const parts = appointment_date.split(" ");
  if (parts.length !== 3) {
    return res.status(400).json({ error: "Invalid date format" });
  }

  const day = parts[0].padStart(2, "0");
  const monthName = parts[1];
  const year = parts[2];

  const monthMap = {
    Jan: "01", Feb: "02", Mar: "03", Apr: "04",
    May: "05", Jun: "06", Jul: "07", Aug: "08",
    Sep: "09", Oct: "10", Nov: "11", Dec: "12"
  };

  const month = monthMap[monthName];
  if (!month) {
    return res.status(400).json({ error: "Invalid month name" });
  }

  const isoDate = `${year}-${month}-${day}`;

  res.json({ iso_date: isoDate });
});

app.listen(3000, () => {
  console.log("API running on http://localhost:3000");
});
