function total(items) {
  if (!Array.isArray(items)) {
    throw new TypeError('items must be an array');
  }

  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function calculateTax(amount, rate) {
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount < 0) {
    throw new TypeError('amount must be a non-negative number');
  }

  if (typeof rate !== 'number' || !Number.isFinite(rate) || rate < 0 || rate > 1) {
    throw new TypeError('rate must be a number between 0 and 1');
  }

  return amount * rate;
}

module.exports = { total, calculateTax };
