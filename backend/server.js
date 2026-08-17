const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const admissionRoutes = require("./routes/admissionRoutes");
const dischargeRoutes = require("./routes/dischargeRoutes");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admissions", admissionRoutes);
app.use("/api/discharge-summaries", dischargeRoutes);

app.get("/", (req, res) => {
  res.send("Hospital Patient Care & Discharge Lifecycle API is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
