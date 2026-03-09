const router   = require("express").Router();
const jwt      = require("jsonwebtoken");
const policies = require("../data/mockData");

router.post("/token", (req, res) => {
  const { policyNumber, dateOfBirth, lastFourSSN } = req.body;
  const policy = policies[policyNumber];
  if (!policy || policy.dateOfBirth !== dateOfBirth || policy.lastFourSSN !== lastFourSSN) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  const token = jwt.sign(
    { policyNumber, holderName: policy.holderName },
    process.env.JWT_SECRET,
    { expiresIn: 3600 }
  );
  res.json({ accessToken: token, expiresIn: 3600, tokenType: "Bearer" });
});

module.exports = router;