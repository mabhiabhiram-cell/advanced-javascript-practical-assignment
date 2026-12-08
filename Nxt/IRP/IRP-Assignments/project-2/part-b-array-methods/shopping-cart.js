"use strict";

const cart = [
  { id: 101, name: "Laptop", price: 50000, quantity: 1, category: "Electronics" },
  { id: 102, name: "Mouse", price: 800, quantity: 2, category: "Accessories" },
  { id: 103, name: "Keyboard", price: 1500, quantity: 1, category: "Accessories" },
  { id: 104, name: "Monitor", price: 12000, quantity: 1, category: "Electronics" },
  { id: 105, name: "Headphones", price: 2500, quantity: 2, category: "Accessories" },
];

// map() makes a display-friendly list without changing the original cart.
const itemTotals = cart.map(({ name, price, quantity }) => ({
  name,
  total: price * quantity,
}));
const itemsOver2000 = cart.filter(
  ({ price, quantity }) => price * quantity > 2000,
);
const cartTotal = cart.reduce(
  (total, { price, quantity }) => total + price * quantity,
  0,
);
const electronicsTotal = cart
  .filter(({ category }) => category === "Electronics")
  .reduce((total, { price, quantity }) => total + price * quantity, 0);

console.log("Item totals:", itemTotals);
console.log(
  "Products with line totals above ₹2,000:",
  itemsOver2000.map(({ name }) => name),
);
console.log(`Cart total: ₹${cartTotal}`);
console.log("Cart items:");
cart.forEach(({ name, category, quantity }) =>
  console.log(`${name} | ${category} | quantity: ${quantity}`),
);
console.log(`Electronics total: ₹${electronicsTotal}`);

// Map gives us a convenient way to find or update an item by its ID.
const inventory = new Map(cart.map((product) => [product.id, { ...product }]));
console.log("\nInventory item 101:", inventory.get(101));
inventory.get(102).quantity += 1;
inventory.delete(105);
console.log("Inventory after updating Mouse and deleting Headphones:");
inventory.forEach((product, id) => console.log(id, product));

const customerEmails = [
  "rahul@gmail.com",
  "priya@gmail.com",
  "rahul@gmail.com",
  "arjun@gmail.com",
  "priya@gmail.com",
];
console.log("\nUnique emails:", [...new Set(customerEmails)]);

// Frozen values cannot change; sealed values can change but cannot be added or removed.
const productConfig = { name: "Laptop", price: 50000, stock: 20 };
const frozenConfig = Object.freeze({ ...productConfig });
const sealedConfig = Object.seal({ ...productConfig });

function attemptChange(label, operation) {
  try {
    operation();
  } catch (error) {
    // These errors are expected: the examples deliberately try forbidden changes.
    console.log(`${label}: ${error.message}`);
  }
}

attemptChange("Frozen price update", () => {
  frozenConfig.price = 48000;
});
attemptChange("Frozen property addition", () => {
  frozenConfig.color = "black";
});
attemptChange("Frozen property deletion", () => {
  delete frozenConfig.stock;
});
attemptChange("Sealed price update", () => {
  sealedConfig.price = 48000;
});
attemptChange("Sealed property addition", () => {
  sealedConfig.color = "black";
});
attemptChange("Sealed property deletion", () => {
  delete sealedConfig.stock;
});
console.log("Frozen config:", frozenConfig);
console.log("Sealed config:", sealedConfig);
