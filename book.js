const FINE_PER_DAY = 0.5;

function calculateFine(daysLate) {
  if (!Number.isFinite(daysLate) || daysLate < 0) {
    throw new Error('daysLate must be a non-negative number');
  }

  return Number((daysLate * FINE_PER_DAY).toFixed(2));
}

function isValidBookCode(code) {
  if (typeof code !== 'string') {
    return false;
  }

  return /^[A-Z]{3}\d{3}$/.test(code.trim());
}

module.exports = {
  FINE_PER_DAY,
  calculateFine,
  isValidBookCode,
};
