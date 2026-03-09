const router   = require("express").Router();
const auth     = require("../middleware/auth");
const policies = require("../data/mockData");
const { genConfirmation, calcTaxEstimate } = require("../utils/helpers");

router.get("/:id/cash-value", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  if (!p.cashValue) return res.status(400).json({ error: "This policy type does not accumulate cash value" });
  res.json({ policyNumber: p.policyNumber, cashValue: p.cashValue, costBasis: p.costBasis, availableLoan: p.availableLoan, existingLoanBalance: p.loanBalance || 0, netAvailableLoan: p.availableLoan - (p.loanBalance || 0), loanInterestRate: p.loanInterestRate, surrenderValue: p.surrenderValue, surrenderCharge: p.surrenderCharge });
});

router.get("/:id/loans", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  res.json({ policyNumber: p.policyNumber, loans: p.loans });
});

router.post("/:id/loans", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  if (!p.cashValue) return res.status(400).json({ error: "No cash value available for loans" });
  const { loanAmount, deathBenefitImpactAcknowledged } = req.body;
  if (!loanAmount) return res.status(400).json({ error: "loanAmount is required" });
  if (!deathBenefitImpactAcknowledged) return res.status(400).json({ error: "Must acknowledge death benefit impact" });
  const net = p.availableLoan - (p.loanBalance || 0);
  if (loanAmount > net) return res.status(400).json({ error: `Exceeds available loan of $${net}` });
  const confirmation = genConfirmation();
  p.loanBalance  = (p.loanBalance || 0) + loanAmount;
  p.deathBenefit = p.deathBenefit - loanAmount;
  p.loans.push({ loanId: `LOAN-${p.loans.length + 1}`, originationDate: new Date().toISOString().split("T")[0], originalAmount: loanAmount, outstandingBalance: loanAmount, status: "Active" });
  res.json({ status: "Approved", confirmationNumber: confirmation, loanAmount, newLoanBalance: p.loanBalance, updatedDeathBenefit: p.deathBenefit, annualInterestRate: p.loanInterestRate, disbursementDate: new Date().toISOString().split("T")[0] });
});

router.get("/:id/withdrawal-tax-estimate", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  const amount = parseFloat(req.query.amount);
  if (!amount) return res.status(400).json({ error: "amount query param is required" });
  res.json({ policyNumber: p.policyNumber, proposedWithdrawal: amount, costBasis: p.costBasis, ...calcTaxEstimate(amount, p.costBasis), advisory: "Please consult a tax advisor for your specific situation." });
});

router.post("/:id/withdrawals", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  if (!p.cashValue) return res.status(400).json({ error: "No cash value available" });
  const { withdrawalAmount, taxImplicationsAcknowledged } = req.body;
  if (!withdrawalAmount) return res.status(400).json({ error: "withdrawalAmount is required" });
  if (!taxImplicationsAcknowledged) return res.status(400).json({ error: "Must acknowledge tax implications" });
  if (withdrawalAmount > p.cashValue) return res.status(400).json({ error: "Withdrawal exceeds available cash value" });
  const tax = calcTaxEstimate(withdrawalAmount, p.costBasis);
  const confirmation = genConfirmation();
  p.cashValue   -= withdrawalAmount;
  p.costBasis    = Math.max(0, p.costBasis - (withdrawalAmount - tax.taxableAmount));
  p.availableLoan = parseFloat((p.cashValue * 0.9).toFixed(2));
  res.json({ status: "Approved", confirmationNumber: confirmation, withdrawalAmount, ...tax, updatedCashValue: p.cashValue, disbursementDate: new Date().toISOString().split("T")[0], advisory: "Please consult a tax advisor for your specific situation." });
});

module.exports = router;