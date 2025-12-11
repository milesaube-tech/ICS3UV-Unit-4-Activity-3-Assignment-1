/**
 * @author Miles Aube
 * @version 1.0.0
 * @date 2025-12-10
 * @fileoverview Unit 4.3 - Shopping cart: collects items and prices, applies discount if eligible,
 *              calculates HST (13%), and prints the shopping summary.
 */

// helper to get a positive integer (number of items)
function getPositiveIntegerInput(promptText: string): number {
  while (true) {
    const raw = prompt(promptText);
    if (raw === null) continue; // user pressed Cancel — reprompt
    const trimmed = raw.trim();
    const value = Number(trimmed);
    if (Number.isInteger(value) && value > 0) {
      return value;
    }
    alert("Invalid input. Please enter a positive whole number ");
  }
}

// helper to get a non-negative decimal number (price)
function getNonNegativeNumberInput(promptText: string): number {
  while (true) {
    const raw = prompt(promptText);
    if (raw === null) continue;
    const trimmed = raw.trim();
    const value = parseFloat(trimmed);
    if (!Number.isNaN(value) && Number.isFinite(value) && value >= 0) {
      return value;
    }
    alert("Invalid input. Please enter a non-negative number ");
  }
}

// helper to get a non-empty string (item name)
function getNonEmptyStringInput(promptText: string): string {
  while (true) {
    const raw = prompt(promptText);
    if (raw === null) continue;
    const trimmed = raw.trim();
    if (trimmed.length > 0) {
      return trimmed;
    }
    alert("Invalid input. Please enter a non-empty item name.");
  }
}

// constants
const DISCOUNT_THRESHOLD = 350.0;
const DISCOUNT_RATE = 0.10;
const HST_RATE = 0.13;

// program start
console.log("Shopping Cart Simulator \n");

// 1) get number of items
const numberOfItems: number = getPositiveIntegerInput("Enter the number of items you will purchase: ");

// 2) create arrays
const prices: number[] = new Array(numberOfItems);
const items: string[] = new Array(numberOfItems);

// 3) collect item names and prices
for (let index = 0; index < numberOfItems; index++) {
  const itemName = getNonEmptyStringInput(`Enter name for item #${index + 1}: `);
  items[index] = itemName;

  const price = getNonNegativeNumberInput(`Enter price for "${itemName}" : `);
  prices[index] = price;
}

// 4) compute subtotal
let subtotal = 0;
for (let index = 0; index < numberOfItems; index++) {
  subtotal += prices[index];
}

// 5) discount
let discount = 0;
if (subtotal > DISCOUNT_THRESHOLD) {
  discount = subtotal * DISCOUNT_RATE;
}

// 6) discounted subtotal, HST, total
const discountedSubtotal = subtotal - discount;
const hst = discountedSubtotal * HST_RATE;
const total = discountedSubtotal + hst;

// 7) prepare outputs (formatted)
const itemsList = items.join(", ");
const subtotalFormatted = subtotal.toFixed(2);
const discountFormatted = discount.toFixed(2);
const hstFormatted = hst.toFixed(2);
const totalFormatted = total.toFixed(2);

// 8) display results
console.log(`Your shopping cart includes: ${itemsList}`);
console.log(`The total amount of items in your shopping cart is ${numberOfItems}\n`);

console.log(`The subtotal cost of your shopping trip was $${subtotalFormatted}`);
if (discount > 0) {
  console.log(`You are eligible for a discount of $${discountFormatted}`);
} else {
  console.log("You are not eligible for a discount.");
}
console.log(`The HST is $${hstFormatted}`);
console.log(`The total is $${totalFormatted}\n`);

console.log("Done.");
