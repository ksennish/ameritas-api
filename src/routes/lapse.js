const router   = require("express").Router();
const auth     = require("../middleware/auth");
const policies = require("../data/mockData");
const { genConfirmation } = require("../utils/helpers");

router.get("/:id/lapse-status", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  res.json({ policyNumber: p.policyNumber, lapseStatus: p.lapseStatus || "Not Lapsed", lapseDate: p.lapseDate || null, reasonForLapse: p.reasonForLapse || null, monthsLapsed: p.monthsLapsed || 0, backPremiumOwed: p.backPremiumOwed || 0, interestOwed: p.interestOwed || 0, totalReinstatementAmount: p.totalReinstatementAmount || 0, reinstatementWindowExpiry: p.reinstatementWindowExpiry || null, aplAvailable: p.aplEnabled, cashValue: p.cashValue });
});

router.get("/:id/reinstatement-eligibility", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  if (p.status !== "Lapsed") return res.json({ eligible: false, reason: "Policy is not lapsed" });
  const healthRequired = (p.monthsLapsed || 0) >= 6;
  const requirements   = [
    `Pay all back premiums: $${p.backPremiumOwed}`,
    `Pay accrued interest: $${p.interestOwed}`,
    "Submit signed reinstatement application"
  ];
  if (healthRequired) requirements.push("Complete health statement or medical exam");
  res.json({ policyNumber: p.policyNumber, eligible: true, reinstatementWindowExpiry: p.reinstatementWindowExpiry, requirements, healthRequalificationRequired: healthRequired, estimatedTotalDue: p.totalReinstatementAmount });
});

router.post("/:id/reinstatement", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  if (p.status !== "Lapsed") return res.status(400).json({ error: "Policy is not lapsed" });
  if (!req.body.signedApplicationReceived) return res.status(400).json({ error: "Signed application is required" });
  const total = (req.body.backPremiumPayment || 0) + (req.body.interestPayment || 0);
  if (total < p.totalReinstatementAmount) return res.status(400).json({ error: `Total payment must be at least $${p.totalReinstatementAmount}` });
  const confirmation = genConfirmation();
  p.status = "Active"; p.lapseStatus = null; p.outstandingBalance = 0;
  res.json({ status: "Reinstated", confirmationNumber: confirmation, reinstatedDate: new Date().toISOString().split("T")[0], coverageRestored: true });
});

router.get("/:id/apl-status", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  const wouldCover = p.aplEnabled && p.cashValue > p.premiumAmount;
  res.json({ policyNumber: p.policyNumber, aplEnabled: p.aplEnabled, cashValue: p.cashValue, premiumAmount: p.premiumAmount, aplWouldCover: wouldCover, projectedLoanIfTriggered: wouldCover ? p.premiumAmount : null });
});

module.exports = router;