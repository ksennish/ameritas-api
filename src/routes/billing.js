const router   = require("express").Router();
const auth     = require("../middleware/auth");
const policies = require("../data/mockData");
const { genConfirmation } = require("../utils/helpers");

router.get("/:id/billing", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  res.json({ policyNumber: p.policyNumber, premiumAmount: p.premiumAmount, premiumFrequency: p.premiumFrequency, nextDueDate: p.nextDueDate, lastPaymentDate: p.lastPaymentDate, lastPaymentAmount: p.lastPaymentAmount, outstandingBalance: p.outstandingBalance, paymentMethod: p.paymentMethod, accountLastFour: p.accountLastFour, autopayEnrolled: p.autopayEnrolled, gracePeriodDays: p.gracePeriodDays, gracePeriodExpiry: p.gracePeriodExpiry, lapseWarning: p.lapseWarning });
});

router.get("/:id/payment-history", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  res.json({ policyNumber: p.policyNumber, payments: p.paymentHistory });
});

router.post("/:id/payments", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  const { amount, paymentMethod } = req.body;
  if (!amount || !paymentMethod) return res.status(400).json({ error: "amount and paymentMethod are required" });
  const confirmation = genConfirmation();
  const today = new Date().toISOString().split("T")[0];
  p.outstandingBalance = Math.max(0, p.outstandingBalance - amount);
  p.lastPaymentDate    = today;
  p.lastPaymentAmount  = amount;
  p.paymentHistory.unshift({ paymentDate: today, amount, method: paymentMethod, status: "Confirmed", confirmationNumber: confirmation });
  res.json({ status: "Success", confirmationNumber: confirmation, amountPaid: amount, newOutstandingBalance: p.outstandingBalance, nextDueDate: p.nextDueDate });
});

router.put("/:id/billing/payment-method", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  const { paymentMethod, bankAccountNumber } = req.body;
  if (!paymentMethod) return res.status(400).json({ error: "paymentMethod is required" });
  p.paymentMethod   = paymentMethod;
  p.accountLastFour = bankAccountNumber ? bankAccountNumber.slice(-4) : p.accountLastFour;
  res.json({ status: "Updated", paymentMethod: p.paymentMethod, accountLastFour: p.accountLastFour, effectiveDate: new Date().toISOString().split("T")[0] });
});

router.put("/:id/billing/autopay", auth, (req, res) => {
  const p = policies[req.params.id];
  if (!p) return res.status(404).json({ error: "Policy not found" });
  if (req.body.autopayEnrolled === undefined) return res.status(400).json({ error: "autopayEnrolled is required" });
  p.autopayEnrolled = req.body.autopayEnrolled;
  res.json({ status: "Updated", autopayEnrolled: p.autopayEnrolled, effectiveDate: new Date().toISOString().split("T")[0] });
});

module.exports = router;