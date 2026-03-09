const policies = {
  "LI-2847391": {
    policyNumber: "LI-2847391", holderName: "James Mitchell",
    policyType: "Whole Life", status: "Active",
    effectiveDate: "2018-03-15", coverageAmount: 500000, deathBenefit: 500000,
    premiumAmount: 287.50, premiumFrequency: "Monthly",
    nextDueDate: "2026-03-15", lastPaymentDate: "2026-02-15", lastPaymentAmount: 287.50,
    outstandingBalance: 0.00, paymentMethod: "ACH", accountLastFour: "4821",
    autopayEnrolled: true, gracePeriodDays: 31, gracePeriodExpiry: "2026-04-15",
    lapseWarning: false, cashValue: 24350.00, costBasis: 20700.00,
    availableLoan: 21915.00, loanBalance: 0.00, loanInterestRate: 0.055,
    surrenderValue: 22112.50, surrenderCharge: 2237.50, aplEnabled: true,
    lapseStatus: null, dateOfBirth: "1978-06-22", lastFourSSN: "4821",
    beneficiaries: [
      { name: "Sarah Mitchell",  relationship: "Spouse",  allocationPct: 70,  type: "Primary" },
      { name: "Tyler Mitchell",  relationship: "Son",     allocationPct: 30,  type: "Primary" },
      { name: "Robert Mitchell", relationship: "Brother", allocationPct: 100, type: "Contingent" }
    ],
    riders: [
      { name: "Waiver of Premium", description: "Waives premiums if policyholder becomes totally disabled", status: "Active" },
      { name: "Accidental Death Benefit", additionalBenefit: 250000, status: "Active" }
    ],
    paymentHistory: [
      { paymentDate: "2026-02-15", amount: 287.50, method: "ACH", status: "Confirmed", confirmationNumber: "AMT-48210001" },
      { paymentDate: "2026-01-15", amount: 287.50, method: "ACH", status: "Confirmed", confirmationNumber: "AMT-48210002" }
    ],
    loans: []
  },
  "LI-3384920": {
    policyNumber: "LI-3384920", holderName: "Olivia Grant",
    policyType: "Whole Life", status: "Lapsed",
    effectiveDate: "2016-08-14", coverageAmount: 400000, deathBenefit: 400000,
    premiumAmount: 231.00, premiumFrequency: "Monthly",
    nextDueDate: null, lastPaymentDate: "2025-10-14", lastPaymentAmount: 231.00,
    outstandingBalance: 693.00, paymentMethod: "ACH", accountLastFour: "6621",
    autopayEnrolled: false, gracePeriodDays: 31, gracePeriodExpiry: null,
    lapseWarning: true, lapseStatus: "Lapsed", lapseDate: "2025-11-14",
    reasonForLapse: "Non-Payment", monthsLapsed: 4, pastDuePremiums: 3,
    backPremiumOwed: 693.00, interestRate: 0.06, interestOwed: 13.86,
    totalReinstatementAmount: 706.86, reinstatementWindowExpiry: "2028-11-14",
    cashValue: 18900.00, cashValueAtLapse: 18900.00, costBasis: 16500.00,
    availableLoan: null, loanBalance: null, aplEnabled: false,
    dateOfBirth: "1980-11-05", lastFourSSN: "6621",
    beneficiaries: [
      { name: "Marcus Grant", relationship: "Spouse",   allocationPct: 100, type: "Primary" },
      { name: "Grace Grant",  relationship: "Daughter", allocationPct: 100, type: "Contingent" }
    ],
    riders: [
      { name: "Accidental Death Benefit", additionalBenefit: 200000, status: "Suspended" }
    ],
    paymentHistory: [
      { paymentDate: "2025-10-14", amount: 231.00, method: "ACH", status: "Confirmed", confirmationNumber: "AMT-33849001" }
    ],
    loans: []
  },
  "LI-2201934": {
    policyNumber: "LI-2201934", holderName: "Sandra Torres",
    policyType: "Whole Life", status: "Active",
    effectiveDate: "2012-01-10", coverageAmount: 250000, deathBenefit: 250000,
    premiumAmount: 188.25, premiumFrequency: "Monthly",
    nextDueDate: "2026-03-10", lastPaymentDate: "2026-01-10", lastPaymentAmount: 188.25,
    outstandingBalance: 188.25, paymentMethod: "Check", accountLastFour: null,
    autopayEnrolled: false, gracePeriodDays: 31, gracePeriodExpiry: "2026-04-10",
    lapseWarning: true, cashValue: 41200.00, costBasis: 33000.00,
    availableLoan: 37080.00, loanBalance: 0.00, loanInterestRate: 0.055,
    surrenderValue: 39940.00, surrenderCharge: 1260.00, aplEnabled: false,
    lapseStatus: null, dateOfBirth: "1965-04-22", lastFourSSN: "1934",
    beneficiaries: [
      { name: "Luis Torres",  relationship: "Spouse",   allocationPct: 50,  type: "Primary" },
      { name: "Maria Torres", relationship: "Daughter", allocationPct: 50,  type: "Primary" },
      { name: "Elena Ruiz",   relationship: "Sister",   allocationPct: 100, type: "Contingent" }
    ],
    riders: [
      { name: "Waiver of Premium", description: "Waives premiums if policyholder becomes totally disabled", status: "Active" }
    ],
    paymentHistory: [
      { paymentDate: "2026-01-10", amount: 188.25, method: "Check", status: "Confirmed", confirmationNumber: "AMT-22019001" }
    ],
    loans: []
  }
};

module.exports = policies;