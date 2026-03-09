const router   = require("express").Router();
const auth     = require("../middleware/auth");
const policies = require("../data/mockData");

router.get("/", auth, (req, res) => {
  let results = Object.values(policies);
  if (req.query.holderName) results = results.filter(p => p.holderName.toLowerCase().includes(req.query.holderName.toLowerCase()));
  if (req.query.status)     results = results.filter(p => p.status === req.query.status);
  res.json({ count: results.length, policies: results.map(p => ({ policyNumber: p.policyNumber, holderName: p.holderName, policyType: p.policyType, status: p.status })) });
});

router.get("/:id/summary", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  res.json({ policyNumber: p.policyNumber, holderName: p.holderName, policyType: p.policyType, status: p.status, deathBenefit: p.deathBenefit, cashValue: p.cashValue, nextPremiumDue: p.nextDueDate, outstandingBalance: p.outstandingBalance, lapseWarning: p.lapseWarning });
});

router.get("/:id", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  const { dateOfBirth, lastFourSSN, paymentHistory, loans, ...safe } = p;
  res.json(safe);
});

router.get("/:id/beneficiaries", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  res.json({ policyNumber: p.policyNumber, beneficiaries: p.beneficiaries });
});

router.get("/:id/riders", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  res.json({ policyNumber: p.policyNumber, riders: p.riders });
});

module.exports = router;