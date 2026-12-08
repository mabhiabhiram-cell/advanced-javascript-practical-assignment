"use strict";

function validateOrder(callback) {
  setTimeout(() => {
    console.log("Order Validated");
    callback();
  }, 1000);
}

function processPayment(callback) {
  setTimeout(() => {
    console.log("Payment Completed");
    callback();
  }, 1000);
}

function sendConfirmation(callback) {
  setTimeout(() => {
    console.log("Confirmation Sent");
    callback();
  }, 1000);
}

const validateOrderPromise = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      console.log("Order Validated");
      resolve();
    }, 1000);
  });

const processPaymentPromise = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      console.log("Payment Completed");
      resolve();
    }, 1000);
  });

const sendConfirmationPromise = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      console.log("Confirmation Sent");
      resolve();
    }, 1000);
  });

async function placeOrder() {
  try {
    await validateOrderPromise();
    await processPaymentPromise();
    await sendConfirmationPromise();
    console.log("Order completed successfully.");
  } catch (error) {
    console.error("Order failed:", error);
  }
}

const productsAPI = () =>
  new Promise((resolve) =>
    setTimeout(() => resolve("Products Loaded"), 1000),
  );
const paymentAPI = () =>
  new Promise((resolve, reject) =>
    setTimeout(() => reject(new Error("Payment Service Failed")), 1500),
  );
const deliveryAPI = () =>
  new Promise((resolve) =>
    setTimeout(() => resolve("Delivery Loaded"), 2000),
  );

function createApis() {
  return [productsAPI(), paymentAPI(), deliveryAPI()];
}

async function demonstratePromiseCombinators() {
  const allResults = Promise.all(createApis())
    .then((results) => console.log("Promise.all:", results))
    .catch((error) => console.log("Promise.all rejected:", error.message));
  const settledResults = Promise.allSettled(createApis()).then((results) =>
    console.log("Promise.allSettled:", results),
  );
  const raceResult = Promise.race(createApis())
    .then((result) => console.log("Promise.race:", result))
    .catch((error) => console.log("Promise.race rejected:", error.message));
  const anyResult = Promise.any(createApis())
    .then((result) => console.log("Promise.any:", result))
    .catch((error) => console.log("Promise.any rejected:", error.message));

  await Promise.all([allResults, settledResults, raceResult, anyResult]);
}

function runCallbackSequence() {
  validateOrder(() =>
    processPayment(() => sendConfirmation(() => console.log("Callback flow complete."))),
  );
}

function runPromiseSequence() {
  validateOrderPromise()
    .then(() => processPaymentPromise())
    .then(() => sendConfirmationPromise())
    .then(() => console.log("Promise flow complete."))
    .catch((error) => console.error("Promise flow failed:", error));
}

function showEventLoopOrder() {
  console.log("\nEvent loop:");
  console.log("Order Started");
  setTimeout(() => console.log("Payment Processing"), 0);
  Promise.resolve().then(() => console.log("Payment Successful"));
  console.log("Order Completed");
}

async function main() {
  showEventLoopOrder();
  console.log("\nCallback flow:");
  await new Promise((resolve) => {
    validateOrder(() =>
      processPayment(() =>
        sendConfirmation(() => {
          console.log("Callback flow complete.");
          resolve();
        }),
      ),
    );
  });

  console.log("\nPromise flow:");
  await validateOrderPromise()
    .then(() => processPaymentPromise())
    .then(() => sendConfirmationPromise())
    .then(() => console.log("Promise flow complete."))
    .catch((error) => console.error("Promise flow failed:", error));

  console.log("\nAsync/await flow:");
  await placeOrder();

  console.log("\nPromise combinators:");
  await demonstratePromiseCombinators();
}

main().catch((error) => {
  console.error("Unexpected order demo error:", error);
  process.exitCode = 1;
});
