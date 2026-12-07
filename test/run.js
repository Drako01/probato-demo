const { priceWithTax } = require('../src/pricing');
const got = priceWithTax(100);
if (got !== 121) {
  console.error(`priceWithTax(100) expected 121, got ${got}`);
  process.exit(1);
}
console.log('pricing ok');
