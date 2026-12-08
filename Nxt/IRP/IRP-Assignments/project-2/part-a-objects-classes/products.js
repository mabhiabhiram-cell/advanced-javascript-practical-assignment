"use strict";

// Keep the constructor exercise scoped separately from the class exercise.
const prototypeProducts = (() => {
  function Product(productName, price, category) {
    this.productName = productName;
    this.price = price;
    this.category = category;
  }

  Product.prototype.displayProduct = function () {
    return `${this.productName} (${this.category}) - ₹${this.price}`;
  };

  return [
    new Product("Laptop", 50000, "Electronics"),
    new Product("T-shirt", 1200, "Clothing"),
    new Product("Headphones", 2500, "Accessories"),
  ];
})();

class Product {
  constructor(productName, price, category) {
    this.productName = productName;
    this.price = price;
    this.category = category;
  }

  getProductDetails() {
    return `${this.productName} (${this.category}) - ₹${this.price}`;
  }
}

class ElectronicProduct extends Product {
  constructor(productName, price, brand) {
    super(productName, price, "Electronics");
    this.brand = brand;
  }

  getWarrantyDetails() {
    return `${this.brand} warranty included`;
  }
}

class ClothingProduct extends Product {
  constructor(productName, price, size) {
    super(productName, price, "Clothing");
    this.size = size;
  }

  getSizeLabel() {
    return `Available size: ${this.size}`;
  }
}

const finalPrice = (price, discountPercentage) =>
  price - (price * discountPercentage) / 100;
const customer = { name: "Rahul", email: "rahul@gmail.com", city: "Mumbai" };
const { name, email } = customer;
const confirmation = `Hello ${name}, your order of Laptop is confirmed. Total: ₹${finalPrice(50000, 0)}`;
const calculateTotal = (...prices) =>
  prices.reduce((total, price) => total + price, 0);

const originalProduct = { productName: "Laptop", price: 50000 };
const discountedProduct = { ...originalProduct, price: 47500 };
const electronic = new ElectronicProduct("Laptop", 50000, "QuickTech");
const clothing = new ClothingProduct("Jacket", 3500, "M");

console.log("Prototype products:");
prototypeProducts.forEach((product) => console.log(product.displayProduct()));
console.log("\nClass products:");
console.log(electronic.getProductDetails(), "-", electronic.getWarrantyDetails());
console.log(clothing.getProductDetails(), "-", clothing.getSizeLabel());
console.log("\nCheckout syntax:");
console.log(confirmation);
console.log(`Customer email: ${email}`);
console.log(`Total of sample prices: ₹${calculateTotal(50000, 800, 1500)}`);
console.log("Original and copied product:", originalProduct, discountedProduct);
