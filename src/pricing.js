exports.priceWithTax = function priceWithTax(amount) {
  return Math.round(amount * 1.21 * 100) / 100;
};
