const express = require("express");
const connection = require("./db");
const userRouter = require("./routes/userRoutes");
const roleRouter = require("./routes/roleRoute");
const timeRouter = require("./routes/timestampsRoute");

const app = express();
const PORT = 3000;
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello world");
});
connection();
app.use("/", userRouter);
app.use("/", timeRouter);
app.use("/role", roleRouter);
app.use((req, res) => {
  res.status(404).json({ message: "404 Not found" });
});
app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});
