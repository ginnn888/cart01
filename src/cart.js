function total(items) {
  if (!Array.isArray(items)) {
    throw new TypeError('items must be an array');
  }

  return items.reduce((sum, item) => {
    const price = Number(item.price);
    const qty = Number(item.quantity);
    if (!Number.isFinite(price) || price < 0 || !Number.isFinite(qty) || qty < 0) {
      throw new TypeError('Invalid price or quantity in item');
    }
    return sum + price * qty;
  }, 0);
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
