"use strict";

class Product {
  constructor(id, name, price, quantity) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }
}

const customer = { name: "Rahul", email: "rahul@gmail.com" };
const { name: customerName } = customer;
const products = [
  new Product(1, "Laptop", 50000, 1),
  new Product(2, "Mouse", 1000, 2),
  new Product(3, "Monitor", 15000, 1),
  new Product(4, "Keyboard", 2000, 1),
];

const productTotals = products.map(({ id, name, price, quantity }) => ({
  id,
  name,
  total: price * quantity,
}));
const highValueProducts = productTotals.filter(({ total }) => total > 5000);
const orderTotal = productTotals.reduce((total, product) => total + product.total, 0);
const uniqueProductIds = new Set(products.map(({ id }) => id));
const inventory = new Map(products.map((product) => [product.id, product]));
const orderConfiguration = Object.freeze({
  currency: "INR",
  status: "Processing...",
});
const order = {
  customer: customerName,
  items: productTotals,
  total: orderTotal,
  productIds: [...uniqueProductIds],
  configuration: orderConfiguration,
};

async function confirmOrder() {
  console.log("Order Status: Processing...");
  try {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return "Confirmed Successfully!";
  } catch (error) {
    console.error("Order confirmation failed:", error);
    throw error;
  }
}

async function main() {
  const serializedOrder = JSON.stringify(order);
  console.log("Serialized order:", serializedOrder);
  console.log("High-value products:", highValueProducts);
  console.log("Inventory entries:", inventory.size);

  const productLines = productTotals
    .map(({ name, total }) => `${name} - ₹${total}`)
    .join("\n");
  const confirmation = await confirmOrder();
  const summary = `====== QUICKCART ORDER SUMMARY ======
Customer: ${customerName}
Products:
${productLines}
Total Order Amount: ₹${orderTotal}
Unique Products: ${uniqueProductIds.size}
Order Status: ${orderConfiguration.status}
Order Status: ${confirmation}
=====================================`;

  console.log(summary);
}

main().catch((error) => {
  console.error("Unable to complete QuickCart summary:", error);
  process.exitCode = 1;
});
