"use strict";

const catalog = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Wireless Mouse", price: 1000 },
  { id: 3, name: "Monitor", price: 15000 },
];

function debounce(callback, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, args), delay);
  };
}

function throttle(callback, delay) {
  let lastRun = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastRun >= delay) {
      lastRun = now;
      callback.apply(this, args);
    }
  };
}

function calculateDiscount(price, percentage) {
  return price - (price * percentage) / 100;
}

function memoizeDiscount(calculation) {
  const cache = new Map();
  return (price, percentage) => {
    const key = JSON.stringify([price, percentage]);
    if (cache.has(key)) {
      return { value: cache.get(key), fromCache: true };
    }
    const value = calculation(price, percentage);
    cache.set(key, value);
    return { value, fromCache: false };
  };
}

const searchInput = document.querySelector("#search-input");
const searchStatus = document.querySelector("#search-status");
const searchResults = document.querySelector("#search-results");
const productList = document.querySelector("#product-list");
const eventStatus = document.querySelector("#event-status");
const memoStatus = document.querySelector("#memo-status");
const memoizedDiscount = memoizeDiscount(calculateDiscount);

function renderSearchResults(query) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = catalog.filter((product) =>
    product.name.toLowerCase().includes(normalizedQuery),
  );

  searchResults.replaceChildren(
    ...matches.map((product) => {
      const item = document.createElement("li");
      item.className = "search-result";
      item.textContent = `${product.name} — ₹${product.price.toLocaleString("en-IN")}`;
      return item;
    }),
  );
  searchStatus.textContent = normalizedQuery
    ? `${matches.length} result${matches.length === 1 ? "" : "s"} (search runs after you pause typing).`
    : "Type to search the catalog.";
}

function renderProducts() {
  productList.replaceChildren(
    ...catalog.map((product) => {
      const item = document.createElement("li");
      item.className = "product-row";
      item.dataset.productId = String(product.id);

      const details = document.createElement("span");
      details.className = "product-details";
      details.textContent = `${product.name} · ₹${product.price.toLocaleString("en-IN")}`;

      const actions = document.createElement("span");
      actions.className = "actions";
      [
        ["Bubble demo", "bubble"],
        ["Stop propagation", "stop"],
        ["Remove", "remove"],
      ].forEach(([label, action]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.action = action;
        button.textContent = label;
        if (action === "remove") button.className = "remove-button";
        if (action === "stop") {
          button.addEventListener("click", (event) => {
            event.stopPropagation();
            eventStatus.textContent = "Child button stopped the click before it reached the list and its parent.";
          });
        }
        actions.append(button);
      });

      item.append(details, actions);
      return item;
    }),
  );
}

searchInput.addEventListener(
  "input",
  debounce((event) => renderSearchResults(event.target.value), 500),
);

productList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || !productList.contains(button)) return;

  const productRow = button.closest(".product-row");
  const productName = productRow.querySelector(".product-details").textContent;
  if (button.dataset.action === "remove") {
    productRow.remove();
    eventStatus.textContent = `${productName} removed using event delegation.`;
  } else if (button.dataset.action === "bubble") {
    eventStatus.textContent = `Child button clicked: ${productName}. Check the console for the parent handler.`;
  }
});

document.querySelector("#events-title").closest(".panel").addEventListener("click", (event) => {
  const button = event.target.closest('button[data-action="bubble"]');
  if (button && productList.contains(button)) {
    console.log("Parent handler received bubbled click:", event.target.textContent);
  }
});

document.querySelector("#memo-button").addEventListener("click", () => {
  const result = memoizedDiscount(5000, 10);
  memoStatus.textContent = `₹${result.value.toLocaleString("en-IN")} · ${
    result.fromCache ? "cache hit" : "fresh calculation"
  }`;
});

const scrollFooter = document.querySelector("#scroll-footer");
window.addEventListener(
  "scroll",
  throttle(() => {
    scrollFooter.textContent = `Scroll handler ran at ${new Date().toLocaleTimeString()}.`;
  }, 1000),
);

renderProducts();
