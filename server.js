require("dotenv").config();
const express = require("express");
const cors    = require("cors");
const helmet  = require("helmet");

const authRoutes    = require("./src/routes/auth");
const policyRoutes  = require("./src/routes/policies");
const billingRoutes = require("./src/routes/billing");
const lapseRoutes   = require("./src/routes/lapse");
const cashRoutes    = require("./src/routes/cashValue");

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({
  status: "ok",
  message: "Ameritas Life Insurance API",
  version: "1.0.0"
}));

app.use("/v1/auth",     authRoutes);
app.use("/v1/policies", policyRoutes);
app.use("/v1/policies", billingRoutes);
app.use("/v1/policies", lapseRoutes);
app.use("/v1/policies", cashRoutes);

app.use((req, res) => res.status(404).json({ error: "Route not found" }));
app.use((err, req, res, next) => res.status(500).json({ error: "Internal server error" }));

app.listen(PORT, () => console.log(`Ameritas API running on port ${PORT}`));