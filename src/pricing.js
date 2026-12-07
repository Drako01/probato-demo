exports.priceWithTax = function priceWithTax(amount) {
  return Math.round(amount * 1.12 * 100) / 100; // wrong rate
};
