require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// app.get("/", (req, res) => {
//   res.send("Hello from Puzzelle backend!");
// });
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:3000", "https://puzzelle.app"],
    credentials: true,
  }),
);
const userRoutes = require("./src/apis/users/routes");
const puzzleRoutes = require("./src/apis/puzzle/routes");
const paymentRoutes = require("./src/apis/payment/routes");
const playDataRoutes = require("./src/apis/playData/routes");
app.use("/api/user", userRoutes);
app.use("/api/puzzle", puzzleRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/plays", playDataRoutes);
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("MongoDB connection error:", err));


app.listen(3001, () => {
  console.log("Puzzelle backend running on port 3001");
});
