# Advanced JavaScript Practical Assignment

## Overview

QuickCart is a set of runnable, framework-free JavaScript examples covering the six parts of the advanced JavaScript practical: prototypes and classes, array and collection methods, JSON behavior, asynchronous order processing, browser performance/DOM events, and an integrated order summary.

## Technologies

- Modern JavaScript (ES6+)
- Node.js for the standalone examples
- HTML and CSS for the browser demo
- No external libraries or frameworks

## How to run

Run the standalone exercises from the project root with Node.js:

```sh
node part-a-objects-classes/products.js
node part-b-array-methods/shopping-cart.js
node part-c-json-debugging/json-handling.js
node part-d-asynchronous/order-processing.js
node part-f-integration/quickcart.js
```

Open `part-e-optimization-events/index.html` directly in a modern browser. Type into the search field and pause for 500 ms, scroll the page, use the discount button twice, and try the three event buttons on a product. The demo logs the bubbling example to the browser console.

## Public links

- **GitHub:** [QuickCart assignment source](https://github.com/mabhiabhiram-cell/advanced-javascript-practical-assignment/tree/main/Nxt/IRP/IRP-Assignments/project-2)
- **Live demo:** [Quick Cart on Netlify](https://quick-cart-196.netlify.app)

## Parts

- **Part A — Objects, prototypes and classes:** shares a prototype method across constructor-created products; shows class inheritance, `super()`, arrow functions, template literals, destructuring, rest and spread.
- **Part B — Arrays, Map, Set and object methods:** calculates cart values with array methods, updates and iterates inventory, removes duplicate emails, and demonstrates frozen versus sealed objects. In strict mode, prohibited writes/deletes are caught and reported.
- **Part C — JSON and debugging:** serializes and parses an order, illustrates how object `undefined` and functions are omitted, and safely reports invalid JSON and circular-reference errors.
- **Part D — Asynchronous JavaScript:** runs the event-loop example, sequential callback/Promise/async-await flows, and all four Promise combinators. The mocked API calls take up to two seconds.
- **Part E — Optimization and DOM events:** demonstrates debouncing, throttling, memoization, bubbling, `stopPropagation()`, and delegated product removal in the browser.
- **Part F — Integration:** computes Rahul's order summary from product data using a class, destructuring, array methods, Set, Map, a frozen configuration, JSON serialization, and async/await.

## Concepts and output notes

- `prototype` is the object a constructor uses for instances' prototype chain; an instance's `__proto__` exposes that link (prefer `Object.getPrototypeOf`). A missing property is looked up along the prototype chain; lookup yields `undefined` if no object in the chain has it. `displayProduct` belongs on the prototype so instances share one function.
- `extends` establishes class inheritance. A derived constructor must call `super()` before using `this`. ES6 classes are syntax over JavaScript's prototype-based inheritance.
- `map()` returns a transformed array; `forEach()` is for side effects. `filter()` returns a new array without changing the source. `reduce()` accumulates values. `Map` supports keys of any type and has built-in iteration; `Set` keeps unique values in insertion order.
- `Object.freeze()` prevents adding, deleting, or changing own properties; `Object.seal()` prevents adding/deleting but allows changing writable properties. Both are shallow: nested objects are not frozen by either call.
- `JSON.stringify()` omits object properties whose values are `undefined` or functions, writes `null` values, converts `NaN`/infinities to `null`, serializes arrays' `undefined` entries as `null`, and throws on circular references. JSON requires double-quoted strings/property names. Dates serialize to ISO strings.
- Promise callbacks are microtasks and run after the current stack, before timer callbacks (tasks). `Promise.all()` rejects on the first rejection; `allSettled()` reports every outcome. `race()` settles on the first settlement; `any()` waits for the first fulfillment and rejects with `AggregateError` if all inputs reject.
- Debouncing waits for activity to stop and suits search suggestions; throttling limits the rate and suits scroll/resize handlers. Memoization retains prior results in a closure. Event bubbling travels from the target toward ancestors; delegation handles descendant clicks from one ancestor listener. `target` is the originating element and `currentTarget` is the listener's element.

## DOM demo screenshot

The DOM demo is interactive and can be captured after opening `part-e-optimization-events/index.html` in a browser. Capture a screenshot showing the search field, product list, and discount calculator for submission documentation.

## 4–5 minute project explanation

Use the points below as a short presentation. At a relaxed speaking pace, it should take about four to five minutes.

### 0:00–0:40 — Introduction

“Hello, I’m presenting QuickCart, a small JavaScript project that demonstrates the language features used in a basic shopping and order flow. I kept it framework-free so the examples focus on JavaScript itself. The project is split into six parts, and each part can be run on its own. Part E is an interactive browser page; the other examples run with Node.js.”

### 0:40–1:25 — Objects, classes, and collections

“Part A starts with a constructor function and a method on its prototype. That means each product can use the same method instead of creating a separate copy. I then use ES6 classes to model products, with electronic and clothing products extending a common product class. This shows inheritance and how `super()` initializes shared product details. I also use template strings, destructuring, rest parameters, and spread syntax.”

“In Part B, I use `map()` to calculate line totals, `filter()` to find higher-value items, and `reduce()` to calculate the cart total. A `Map` stores inventory by product ID, while a `Set` removes duplicate email addresses. At the end, I compare `Object.freeze()` with `Object.seal()`: a frozen object's properties cannot change, while a sealed object can still update existing values.”

### 1:25–2:10 — JSON and asynchronous work

“Part C demonstrates what happens when an order is converted to JSON and parsed again. JSON is useful for data exchange, but it does not preserve functions or `undefined` object properties. I also show common edge cases: invalid JSON and circular references both produce errors, so the examples catch and report them.”

“Part D models order processing three ways: callbacks, promise chains, and async/await. The event-loop example shows that synchronous code runs first, then promise callbacks, then timer callbacks. Finally, I use `Promise.all()`, `Promise.allSettled()`, `Promise.race()`, and `Promise.any()` with simulated product, payment, and delivery requests to show how each one handles multiple asynchronous tasks.”

### 2:10–3:05 — Browser performance and events

“Part E is the interactive part. Search is debounced, so it waits until I pause typing before filtering products. The scroll handler is throttled, so it does not run continuously during a scroll. The discount calculator uses memoization: it saves the first result and reports a cache hit when I repeat the calculation.”

“The product buttons also demonstrate DOM events. The bubble button lets the click travel up to a parent listener, the stop button calls `stopPropagation()`, and the remove button is handled through event delegation. Delegation lets one listener handle buttons in the product list, including items created as the page renders.”

### 3:05–4:05 — Integrated order and wrap-up

“Part F brings these ideas together. I create product instances, calculate line totals from the product data, filter high-value items, and use a `Set` for unique product IDs and a `Map` for inventory. I freeze the order configuration, serialize the order as JSON, and use async/await to simulate confirmation. The final summary is calculated from the products; the ₹69,000 total is not hardcoded.”

“Overall, QuickCart shows how modern JavaScript can organize data, process collections, handle asynchronous steps, and respond efficiently to user interaction. I kept each example small enough to run and inspect, while Part F demonstrates how the separate concepts can work together. Thank you.”
