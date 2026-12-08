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

## Loom walkthrough script (about 4–5 minutes)

The bracketed notes are screen cues, not spoken lines. The narration is about 575 words; at a steady pace, it should take roughly four to five minutes.

### 0:00–0:35 — Introduce the project

**On screen:** Show the project folder and README.

**Say:** “Hi, this is my QuickCart project. It’s a practical set of modern JavaScript examples built around a simple online shopping flow. I’ll show how the exercises are organized, demonstrate the browser features, and finish with the integrated order summary. It uses plain JavaScript with no external frameworks, so each part focuses on the language features themselves. The project has six parts: five runnable Node examples and one interactive browser demo.”

### 0:35–1:25 — Products and shopping-cart data

**On screen:** Open `part-a-objects-classes/products.js`, then `part-b-array-methods/shopping-cart.js`.

**Say:** “Part A starts with a constructor function and a method on its prototype. Each product can share that method instead of creating a separate copy. Then I use ES6 classes for a base product, an electronic product, and a clothing product. This demonstrates inheritance, `super()`, template strings, destructuring, rest parameters, and spread syntax.

“In Part B, I use `map()` to calculate each line total, `filter()` to find items above a price threshold, and `reduce()` to calculate the cart total. A `Map` stores inventory by product ID, and a `Set` removes duplicate email addresses. I also compare `Object.freeze()` and `Object.seal()`: frozen properties cannot change, while a sealed object can still update existing properties.”

### 1:25–2:05 — JSON and asynchronous processing

**On screen:** Briefly show `json-handling.js` and `order-processing.js`, then switch to the terminal output.

**Say:** “Part C shows how an order changes when it is converted to JSON and parsed again. JSON keeps data, but it drops functions and `undefined` object properties. I also demonstrate invalid JSON and a circular reference, and report the errors instead of letting the examples stop unexpectedly.

“Part D processes an order with callbacks, Promises, and async/await. The event-loop example shows that synchronous code runs first, then Promise callbacks, and then timer callbacks. I also simulate product, payment, and delivery requests to show how `Promise.all()`, `allSettled()`, `race()`, and `any()` handle multiple results.”

### 2:05–3:10 — Demonstrate the browser features

**On screen:** Open the live demo. Search for “mouse” and pause; click “Bubble demo,” “Stop propagation,” and “Remove”; run the discount button twice; scroll.

**Say:** “Part E is the interactive browser demo. The search uses debouncing, so it waits until I stop typing before showing results. The scroll handler uses throttling, which limits how often it runs. The discount calculator uses memoization: the first click calculates the discount, and the next click reuses the saved result.

“These product buttons demonstrate DOM events too. ‘Bubble demo’ lets a click reach the parent listener. ‘Stop propagation’ prevents that click from travelling farther up the page. ‘Remove’ is handled through event delegation, so one list listener can handle buttons for all the products. You can see the same features in the page without installing any extra packages.”

### 3:10–4:10 — Show the integrated order and wrap up

**On screen:** Open `part-f-integration/quickcart.js` and run `node part-f-integration/quickcart.js`.

**Say:** “Part F brings the ideas together. I create product instances, calculate each line total from the product data, and use array methods to prepare the order. A `Set` keeps the product IDs unique, a `Map` represents the inventory, and a frozen object stores the order configuration. The program serializes the order, waits for an asynchronous confirmation, and prints a readable summary. The final total is calculated from the products and comes to ₹69,000; it isn’t hardcoded.

“That’s the QuickCart project. It moves from individual JavaScript concepts to a complete order summary, while the browser demo shows how those ideas can support real user interactions. Thank you for watching.”
