const express = require("express");
const router = express.Router();

router.get(
  (req, res, next) => {
    console.log("Sending time...");
    next();
  },
  (req, res) => {
    const now = new Date();
    const readableTimestamp = now.toISOString();   //The iso method is used to convert the date as string
    res.send({ time: readableTimestamp });
  }
);

module.exports = router;