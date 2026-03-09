const genConfirmation = () =>
  "AMT-" + Math.floor(10000000 + Math.random() * 90000000);

const calcTaxEstimate = (amount, costBasis, bracket = 0.24) => {
  const taxable    = Math.max(0, amount - costBasis);
  const nonTaxable = amount - taxable;
  return {
    taxableAmount:    parseFloat(taxable.toFixed(2)),
    nonTaxableAmount: parseFloat(nonTaxable.toFixed(2)),
    estimatedTaxOwed: parseFloat((taxable * bracket).toFixed(2)),
    assumedTaxBracket: `${bracket * 100}%`
  };
};

module.exports = { genConfirmation, calcTaxEstimate };