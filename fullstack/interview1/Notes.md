# Full-Stack Developer Interview Preparation

> A structured learning guide based on a real Full-Stack Developer interview. Corrected explanations, working code examples, expected outputs, and interview-ready answers.

## Table of Contents

1. [JavaScript – Logic and Execution](#1-javascript--logic-and-execution)
2. [JavaScript – Objects and Operators](#2-javascript--objects-and-operators)
3. [JavaScript – Scope and Variables](#3-javascript--scope-and-variables)
4. [JavaScript – Functions, Closures and Currying](#4-javascript--functions-closures-and-currying)
5. [JavaScript – Asynchronous Programming](#5-javascript--asynchronous-programming)
6. [JavaScript – Data Types](#6-javascript--data-types)
7. [JavaScript – Template Literals](#7-javascript--template-literals)
8. [React.js](#8-reactjs)
9. [Node.js and Express.js](#9-nodejs-and-expressjs)
10. [npm and Package Management](#10-npm-and-package-management)
11. [Authentication – Sessions vs JWT](#11-authentication--sessions-vs-jwt)
12. [MongoDB and NoSQL](#12-mongodb-and-nosql)
13. [HTML](#13-html)
14. [CSS](#14-css)
15. [Interview Practice Checklist](#15-interview-practice-checklist)

---

# 1. JavaScript – Logic and Execution

## 1.1 What is the difference between truthy and falsy values?

**Answer:**

JavaScript evaluates values in conditional statements as either truthy or falsy.

A truthy value behaves like `true` in a Boolean context. A falsy value behaves like `false`.

### Falsy values

There are seven falsy values in JavaScript:

```js
false
0
-0
0n
""
null
undefined
NaN
```

### Truthy values

Examples:

```js
"hello"
"0"
"false"
[]
{}
function () {}
-1
42
```

**Important:** Empty arrays and empty objects are truthy in JavaScript.

### Interview question

```js
if ([]) {
    console.log("Truthy");
} else {
    console.log("Falsy");
}
```

Output:

```text
Truthy
```

Why?

An array is an object, and objects are truthy regardless of whether they contain elements.

## 1.2 What is the difference between == and ===?

**Answer:**

| Operator | Meaning |
|---|---|
| `==` | Loose equality; performs type conversion when required |
| `===` | Strict equality; compares without type conversion |

Example:

```js
console.log(5 == "5");  // true
console.log(5 === "5"); // false
console.log(0 == false); // true
console.log(0 === false); // false
```

### Tricky interview question

```js
if ([] == true) {
    console.log("absent");
} else {
    console.log("present");
}
```

Output:

```text
present
```

Explanation:

1. `[]` is converted to a primitive value.
2. An empty array converts to an empty string: `""`.
3. During numeric comparison, `""` becomes `0`.
4. `true` becomes `1`.
5. The comparison becomes `0 == 1`.
6. Therefore, the result is `false`.

**Remember:** Truthiness does not determine the result of every loose equality comparison.

---

# 2. JavaScript – Objects and Operators

## 2.1 What is optional chaining (?.)?

Optional chaining allows us to safely access nested object properties without getting an error when an intermediate value is `null` or `undefined`.

Example:

```js
const user = {
    profile: {
        name: "Abhijith"
    }
};

console.log(user.profile.name);
console.log(user.address?.city);
```

Output:

```text
Abhijith
undefined
```

Without optional chaining:

```js
console.log(user.address.city);
```

This throws a `TypeError` because `user.address` is undefined.

## 2.2 What is nullish coalescing (??)?

The nullish coalescing operator returns the right-hand value only when the left-hand value is `null` or `undefined`.

Example:

```js
const username = null ?? "Guest";

console.log(username);
```

Output:

```text
Guest
```

### Important difference: || vs ??

```js
console.log(0 || 100);  // 100
console.log(0 ?? 100);  // 0

console.log("" || "Default"); // Default
console.log("" ?? "Default"); // ""

console.log(false || true); // true
console.log(false ?? true); // false
```

| Operator | Uses fallback when |
|---|---|
| `||` | Left value is falsy |
| `??` | Left value is null or undefined |

## 2.3 Understand the original object question

```js
const obj = {
    a: {
        b: undefined
    }
};

console.log(obj.a?.b?.c?.d ?? "abhijith");
```

Output:

```text
abhijith
```

Step-by-step execution:

1. `obj.a` exists.
2. `obj.a.b` is `undefined`.
3. Optional chaining stops further property access.
4. The entire optional chain evaluates to `undefined`.
5. `undefined ?? "abhijith"` returns `"abhijith"`.

**Interview answer:** Optional chaining prevents errors when accessing nested properties, while nullish coalescing provides a default value when the result is null or undefined.

---

# 3. JavaScript – Scope and Variables

## 3.1 Difference between var, let and const

| Feature | var | let | const |
|---|---|---|---|
| Scope | Function | Block | Block |
| Redeclaration in same scope | Allowed | Not allowed | Not allowed |
| Reassignment | Allowed | Allowed | Not allowed |
| Hoisting | Yes | Yes | Yes |
| Before declaration | `undefined` (after initialization phase) | ReferenceError | ReferenceError |

Example:

```js
var a = 10;
var a = 20; // Allowed

let b = 10;
b = 20; // Allowed

const c = 10;
// c = 20; // TypeError
```

### What is hoisting?

Hoisting refers to JavaScript's handling of declarations before code execution.

Example:

```js
console.log(a);

var a = 10;
```

Output:

```text
undefined
```

With `let`:

```js
console.log(b);

let b = 10;
```

Output:

```text
ReferenceError
```

The period before a `let` or `const` declaration is initialized is called the **Temporal Dead Zone (TDZ)**.

## 3.2 Understand the original function scope question

Original code:

```js
var abc = 25;

if (function f(){}) {
    abc = abc + typeof f;
}

console.log(abc);
```

Output:

```text
25undefined
```

Why?

1. `var abc = 25` creates a variable with the value `25`.
2. `function f(){}` is a named function expression.
3. Function expressions are objects and therefore truthy.
4. The `if` block executes.
5. The name `f` is available inside the function expression itself, not as an outer variable.
6. Outside that function expression, `typeof f` evaluates to `"undefined"`.
7. `25 + "undefined"` performs string concatenation.

Result:

```js
"25undefined"
```

**Important correction:** The function name `f` is not simply declared in the `if` block and destroyed when the block ends. A named function expression has its own internal name binding.

### Additional scope example

```js
function outer() {
    const message = "Hello";

    function inner() {
        console.log(message);
    }

    inner();
}

outer();
```

Output:

```text
Hello
```

The inner function can access variables from its outer lexical scope.

---

# 4. JavaScript – Functions, Closures and Currying

## 4.1 What is a closure?

A closure happens when a function retains access to variables from its surrounding lexical scope, even after the outer function has finished executing.

Example:

```js
function counter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const increment = counter();

console.log(increment());
console.log(increment());
console.log(increment());
```

Output:

```text
1
2
3
```

Why?

The returned function remembers the `count` variable from its parent function.

### Where are closures useful?

- Data privacy.
- Counters.
- Event handlers.
- Function factories.
- Maintaining state between function calls.

## 4.2 What is currying?

Currying is the technique of transforming a function that accepts multiple arguments into a sequence of functions, each accepting one argument.

Normal function:

```js
function add(a, b, c) {
    return a + b + c;
}

console.log(add(1, 2, 3)); // 6
```

Curried function:

```js
function add(a) {
    return function (b) {
        return function (c) {
            return a + b + c;
        };
    };
}

console.log(add(1)(2)(3)); // 6
```

## 4.3 Correct implementation of the interview's chained addition question

Original requirement:

```js
add(1)(2)(3)(4)(5)(6)(7)(8)(9)(10)();
```

Expected output:

```text
55
```

Correct implementation:

```js
function add(a) {
    let sum = a;

    function inner(b) {
        if (b === undefined) {
            return sum;
        }

        sum += b;

        return inner;
    }

    return inner;
}

console.log(
    add(1)(2)(3)(4)(5)(6)(7)(8)(9)(10)()
);
```

Output:

```text
55
```

How it works:

1. `add(1)` initializes `sum = 1`.
2. Every subsequent call passes another number.
3. `inner()` adds the received number to `sum`.
4. It returns itself, allowing another function call.
5. When called without an argument, it returns the final sum.

This example combines **closures, function returning, and currying-style chaining**.

---

# 5. JavaScript – Asynchronous Programming

## 5.1 What is synchronous programming?

Synchronous execution means statements execute one after another. The next operation waits until the current operation finishes.

```js
console.log("First");
console.log("Second");
console.log("Third");
```

Output:

```text
First
Second
Third
```

## 5.2 What is asynchronous programming?

Asynchronous programming allows certain operations, such as network requests and file operations, to complete without blocking the continuation of JavaScript execution.

Example:

```js
console.log("Start");

setTimeout(() => {
    console.log("Inside timeout");
}, 1000);

console.log("End");
```

Output:

```text
Start
End
Inside timeout
```

## 5.3 What is a callback?

A callback is a function passed to another function to be executed later or when a particular operation is completed.

```js
function greet(name, callback) {
    console.log(`Hello ${name}`);
    callback();
}

function finish() {
    console.log("Finished");
}

greet("Abhijith", finish);
```

Output:

```text
Hello Abhijith
Finished
```

## 5.4 What is a Promise?

A Promise represents the eventual completion or failure of an asynchronous operation.

It has three states:

- Pending
- Fulfilled
- Rejected

Example:

```js
const promise = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve("Operation successful");
    } else {
        reject("Operation failed");
    }
});

promise
    .then((result) => console.log(result))
    .catch((error) => console.log(error));
```

## 5.5 What is async/await?

`async/await` provides a cleaner way to write asynchronous code using Promises.

```js
function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received");
        }, 1000);
    });
}

async function fetchData() {
    console.log("Fetching...");

    const result = await getData();

    console.log(result);
}

fetchData();
```

## 5.6 What is the Event Loop?

The Event Loop coordinates JavaScript execution and the handling of asynchronous callbacks.

Important concepts:

- Call Stack: Executes JavaScript functions.
- Web APIs / Runtime APIs: Handle operations such as timers and browser events.
- Task Queue: Holds tasks such as timer callbacks.
- Microtask Queue: Holds Promise reaction callbacks.

Example:

```js
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");
```

Output:

```text
A
D
C
B
```

Why?

1. Synchronous statements execute first.
2. Promise callbacks are queued as microtasks.
3. Timer callbacks are queued as tasks.
4. Microtasks are processed before the next task.

---

# 6. JavaScript – Data Types

JavaScript has seven primitive data types and one broad non-primitive category: objects.

## 6.1 Primitive data types

| Type | Example |
|---|---|
| String | `"Hello"` |
| Number | `100`, `10.5` |
| Boolean | `true`, `false` |
| Undefined | `let x;` |
| Null | `let x = null;` |
| BigInt | `12345678901234567890n` |
| Symbol | `Symbol("id")` |

Primitive values are immutable values. Assigning a primitive to another variable copies its value.

Example:

```js
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20
```

## 6.2 Non-primitive data types

Objects are non-primitive values.

Examples:

```js
const user = {
    name: "Abhijith"
};

const numbers = [1, 2, 3];

function greet() {
    console.log("Hello");
}

const date = new Date();
```

Arrays, functions and dates are all objects in JavaScript.

## 6.3 Primitive vs Non-primitive

| Primitive | Non-primitive |
|---|---|
| Stores a primitive value | Stores an object reference |
| Immutable values | Objects can be mutated |
| Compared by value | Compared by identity/reference |
| Examples: number, string | Examples: array, object, function |

Example:

```js
const first = { age: 20 };
const second = { age: 20 };

console.log(first === second); // false
```

Although the objects contain the same properties, they are different objects.

**Interview trap:**

```js
console.log(typeof null); // "object"
console.log(typeof []);   // "object"
console.log(typeof {});   // "object"
console.log(typeof function () {}); // "function"
```

`typeof null` returning `"object"` is a historical JavaScript behaviour.

---

# 7. JavaScript – Template Literals

## 7.1 What are template literals?

Template literals are strings written using backticks (`` ` ``). They support interpolation and multiline strings.

Example:

```js
const name = "Abhijith";
const age = 22;

const message = `My name is ${name} and I am ${age} years old.`;

console.log(message);
```

Output:

```text
My name is Abhijith and I am 22 years old.
```

### Multiline strings

```js
const text = `
Hello,
Welcome to JavaScript.
Keep learning.
`;

console.log(text);
```

### Expressions inside template literals

```js
const a = 10;
const b = 20;

console.log(`Total: ${a + b}`);
```

Output:

```text
Total: 30
```

---

# 8. React.js

## 8.1 What is React?

React is a JavaScript library used to build user interfaces through reusable components.

Core concepts:

- Components
- JSX
- Props
- State
- Hooks
- Event handling
- Conditional rendering
- Lists and keys
- Component lifecycle

## 8.2 Difference between Class Components and Functional Components

| Feature | Class Components | Functional Components |
|---|---|---|
| Definition | ES6 classes | JavaScript functions |
| State | `this.state` | `useState` and other hooks |
| Lifecycle | Lifecycle methods | Effects and other hooks |
| `this` keyword | Commonly used | Not required for component state |
| Syntax | More verbose | Usually simpler |
| Modern usage | Supported | Recommended for new code |

### Class component

```jsx
import React, { Component } from "react";

class Counter extends Component {
    state = {
        count: 0
    };

    render() {
        return (
            <button
                onClick={() =>
                    this.setState({
                        count: this.state.count + 1
                    })
                }
            >
                Count: {this.state.count}
            </button>
        );
    }
}

export default Counter;
```

### Functional component

```jsx
import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount(count + 1)}>
            Count: {count}
        </button>
    );
}

export default Counter;
```

**Interview answer:** Class components use ES6 classes and lifecycle methods, whereas functional components use functions and hooks to manage state and side effects. Functional components are the recommended approach for new React development.

## 8.3 What are Props?

Props are read-only inputs passed from a parent component to a child component.

```jsx
function Welcome({ name }) {
    return <h1>Hello, {name}</h1>;
}

function App() {
    return <Welcome name="Abhijith" />;
}
```

## 8.4 What is State?

State is data managed by a component. Updating state can trigger a re-render.

```jsx
import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <p>{count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}
```

## 8.5 What are React Hooks?

Hooks allow functional components to use React features.

Common hooks:

| Hook | Purpose |
|---|---|
| `useState` | Manage state |
| `useEffect` | Synchronize with external systems |
| `useContext` | Read context |
| `useRef` | Hold mutable values or DOM references |
| `useMemo` | Cache a calculated value |
| `useCallback` | Cache a function definition |

Example:

```jsx
import { useEffect, useState } from "react";

function Users() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch("/api/users")
            .then((response) => response.json())
            .then((data) => setUsers(data));
    }, []);

    return <p>Total users: {users.length}</p>;
}
```

---

# 9. Node.js and Express.js

## 9.1 What is Node.js?

Node.js is an open-source JavaScript runtime environment.

It allows JavaScript to run outside the browser, including on servers.

**Important correction:** Node.js is not a framework. It is a runtime environment.

## 9.2 What is Express.js?

Express.js is a web framework built on Node.js.

It simplifies backend development by providing:

- Routing
- Middleware
- Request handling
- Response handling
- API development

Relationship:

```text
JavaScript
    |
    v
Node.js (Runtime Environment)
    |
    v
Express.js (Web Framework)
    |
    v
Backend APIs
```

## 9.3 How do you create a route in Express?

First install Express:

```bash
npm install express
```

Create `server.js`:

```js
const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Server running"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

Run:

```bash
node server.js
```

Visit:

```text
http://localhost:3000/
```

Response:

```json
{
    "message": "Server running"
}
```

### Important: app.get() vs app.use()

The original interview snippet was:

```js
app.use("/", (req, res) => {
    res.status(200).json({
        message: "server running"
    });
});
```

This is valid Express code, but it is not the best way to define a specific GET endpoint.

| Method | Purpose |
|---|---|
| `app.get()` | Handles GET requests for a route |
| `app.post()` | Handles POST requests |
| `app.put()` | Handles PUT requests |
| `app.patch()` | Handles PATCH requests |
| `app.delete()` | Handles DELETE requests |
| `app.use()` | Registers middleware |

For a health-check GET endpoint, prefer:

```js
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Server running"
    });
});
```

## 9.4 What is middleware in Express?

Middleware is a function that runs during the request-response cycle.

It has access to:

- `req` – Request
- `res` – Response
- `next` – Passes control to the next middleware

Example:

```js
function logger(req, res, next) {
    console.log(req.method, req.url);
    next();
}

app.use(logger);
```

The middleware logs the incoming request and passes control forward.

---

# 10. npm and Package Management

## 10.1 What is package.json?

`package.json` is the main configuration file of a Node.js project.

It contains information such as:

- Project name
- Version
- Scripts
- Dependencies
- Development dependencies
- Other project metadata

Example:

```json
{
    "name": "my-app",
    "version": "1.0.0",
    "scripts": {
        "start": "node server.js",
        "dev": "nodemon server.js"
    },
    "dependencies": {
        "express": "^5.0.0"
    },
    "devDependencies": {
        "nodemon": "^3.0.0"
    }
}
```

## 10.2 What is package-lock.json?

`package-lock.json` records the resolved dependency tree and exact package versions used by npm.

It helps ensure consistent dependency installation across different machines and environments.

## 10.3 Difference between package.json and package-lock.json

| package.json | package-lock.json |
|---|---|
| Describes project configuration | Records resolved dependency versions |
| Contains version ranges | Records exact resolved versions |
| Defines scripts | Does not define project scripts |
| Managed by developer and npm | Generated and updated by npm |

## 10.4 Dependencies vs DevDependencies

**dependencies:** Packages required by the application during production execution.

**devDependencies:** Packages required for development, testing, linting, or building.

Examples:

| Dependencies | DevDependencies |
|---|---|
| Express | Nodemon |
| React | ESLint |
| Mongoose | Prettier |
| Axios (if used at runtime) | Testing tools |

Commands:

```bash
npm install express
```

Adds a production dependency.

```bash
npm install -D nodemon
```

Adds a development dependency.

---

# 11. Authentication – Sessions vs JWT

## 11.1 What is authentication?

Authentication verifies who a user is.

Authorization determines what an authenticated user is allowed to access.

Example:

- Authentication: Is this person actually Abhijith?
- Authorization: Is this user allowed to access the admin dashboard?

## 11.2 What is session-based authentication?

In session-based authentication, the server maintains session information.

Typical flow:

1. User submits login credentials.
2. Server verifies credentials.
3. Server creates a session.
4. Server stores session information.
5. Server sends a session ID to the browser, usually through a cookie.
6. Browser sends the cookie with subsequent requests.
7. Server identifies the session and authenticates the user.

```text
User
  |
  | Login credentials
  v
Server
  |
  | Verify credentials
  v
Session created and stored
  |
  | Session ID
  v
Browser Cookie
  |
  | Subsequent requests
  v
Server validates session
```

## 11.3 What is JWT?

JWT stands for JSON Web Token.

It is a compact token format used to transmit claims between parties. A signed JWT allows the receiver to verify that the token has not been modified.

A JWT has three parts:

```text
Header.Payload.Signature
```

Example structure:

```text
xxxxx.yyyyy.zzzzz
```

### JWT authentication flow

1. User submits login credentials.
2. Server validates the credentials.
3. Server generates a signed JWT.
4. Client receives the token.
5. Client sends the token with subsequent requests.
6. Server verifies the token and its claims.
7. Server checks authorization before granting access.

Commonly:

```http
Authorization: Bearer <token>
```

## 11.4 Sessions vs JWT

| Feature | Session-based | JWT-based |
|---|---|---|
| State | Server maintains session state | Often stateless for access-token validation |
| Storage | Session data on server | Claims inside token |
| Client stores | Session identifier | Token |
| Revocation | Can invalidate server-side session | Requires additional strategy for immediate revocation |
| Scalability | Requires shared session storage or session affinity in distributed systems | Can simplify distributed token validation |
| Expiration | Managed by session policy | Commonly controlled through token expiry |

**Important:** JWT is not automatically more secure than sessions. Both require careful implementation.

### Security points to remember

- Use HTTPS.
- Never store passwords in plain text.
- Hash passwords using a suitable password-hashing algorithm.
- Validate JWT signatures and claims.
- Set appropriate token expiration.
- Protect tokens from theft.
- Do not put passwords or secrets inside a normal signed JWT payload.

A signed JWT is not encrypted by default. Its payload can be decoded and read.

---

# 12. MongoDB and NoSQL

## 12.1 What is NoSQL?

NoSQL refers to database systems that do not rely exclusively on the traditional relational table model.

Common categories:

1. Document databases
2. Key-value databases
3. Wide-column databases
4. Graph databases

Examples:

- MongoDB – Document database
- Redis – Key-value database
- Cassandra – Wide-column database
- Neo4j – Graph database

## 12.2 What is MongoDB?

MongoDB is a NoSQL document-oriented database.

It stores data in BSON documents, which are JSON-like structures.

Example:

```json
{
    "_id": "123",
    "name": "Abhijith",
    "age": 22,
    "skills": [
        "JavaScript",
        "React",
        "Node.js"
    ]
}
```

## 12.3 Difference between MongoDB and NoSQL

This is an incorrectly framed interview question.

**MongoDB is not an alternative to NoSQL. MongoDB is a NoSQL database.**

A better interview question would be:

"What is the difference between MongoDB and a relational database such as PostgreSQL?"

| MongoDB | PostgreSQL |
|---|---|
| Document database | Relational database |
| Stores BSON documents | Stores rows and columns |
| Flexible document structure | Defined relational schema, with support for JSON too |
| Uses MongoDB Query Language | Uses SQL |
| Supports relationships through references and other modelling approaches | Supports relational constraints and joins |

Neither is universally better. Database selection depends on the application's data model, consistency requirements, queries, and workload.

---

# 13. HTML

## 13.1 Difference between figure tag and image tag

### img tag

The `<img>` element embeds an image into a webpage.

```html
<img
    src="profile.jpg"
    alt="Profile photograph"
    width="200"
/>
```

### figure tag

The `<figure>` element represents self-contained content, such as an image, diagram, or illustration, optionally with a caption.

```html
<figure>
    <img
        src="landscape.jpg"
        alt="Mountain landscape"
    />

    <figcaption>
        A beautiful mountain landscape.
    </figcaption>
</figure>
```

### Difference

| img | figure |
|---|---|
| Embeds an image | Represents self-contained content |
| Void element | Container element |
| Uses `alt` for alternative text | Can contain `figcaption` |
| Does not create a caption by itself | Can group content with a caption |

**Important:** `<figure>` does not replace `<img>`. They are often used together.

---

# 14. CSS

## 14.1 Difference between display: none and visibility: hidden

Both hide an element visually, but they behave differently.

### display: none

```css
.box {
    display: none;
}
```

The element is removed from the document layout. Other elements can occupy its space.

### visibility: hidden

```css
.box {
    visibility: hidden;
}
```

The element becomes invisible, but its original layout space remains.

### Comparison

| display: none | visibility: hidden |
|---|---|
| Element is not rendered | Element is hidden |
| Does not occupy layout space | Occupies layout space |
| Following elements can move | Following elements retain their positions |
| Removed from accessibility tree in normal cases | Generally hidden from accessibility presentation too |

Example:

```html
<div class="first">First</div>
<div class="second">Second</div>
```

```css
.first {
    display: none;
}
```

The second element moves into the space previously occupied by the first.

If `visibility: hidden` is used instead, the second element remains in its original position.

## 14.2 Difference between CSS border and outline

### Border

A border surrounds an element's content and padding.

```css
.box {
    border: 2px solid black;
}
```

### Outline

An outline is drawn outside the border and does not take up layout space.

```css
.box {
    outline: 2px solid red;
}
```

### Comparison

| Border | Outline |
|---|---|
| Part of the box model | Outside the border |
| Occupies space in the box model | Does not occupy layout space |
| Can be specified per side | Not independently specified per side in the same way |
| Supports border-radius | Outline rendering is not identical to border-radius |
| Used for element boundaries | Often used for focus indicators |

Example:

```css
input {
    border: 1px solid gray;
    outline: 2px solid blue;
    outline-offset: 2px;
}
```

**Practical note:** Never remove keyboard focus indicators without providing an accessible alternative.

---

# 15. Interview Practice Checklist

Use this checklist to verify that you understand the topics rather than simply recognising their answers.

## JavaScript

- [ ] Explain truthy and falsy values.
- [ ] Explain `==` vs `===`.
- [ ] Predict the output of `[] == true`.
- [ ] Explain optional chaining.
- [ ] Explain nullish coalescing vs logical OR.
- [ ] Explain `var`, `let`, and `const`.
- [ ] Explain hoisting and the Temporal Dead Zone.
- [ ] Understand lexical scope.
- [ ] Explain closures with an example.
- [ ] Implement currying.
- [ ] Explain callbacks and Promises.
- [ ] Explain async/await.
- [ ] Understand the Event Loop.
- [ ] Identify all seven primitive data types.
- [ ] Explain template literals.

## React

- [ ] Explain React and component-based architecture.
- [ ] Compare class and functional components.
- [ ] Explain props and state.
- [ ] Explain common React hooks.
- [ ] Understand `useEffect`.
- [ ] Understand component re-rendering.
- [ ] Explain why list keys are required.

## Node.js and Express

- [ ] Explain Node.js.
- [ ] Explain the difference between Node.js and Express.
- [ ] Create an Express server.
- [ ] Create GET, POST, PUT, PATCH and DELETE routes.
- [ ] Explain middleware.
- [ ] Understand request and response objects.

## Backend and Databases

- [ ] Explain authentication and authorization.
- [ ] Compare sessions and JWT.
- [ ] Explain JWT structure.
- [ ] Explain password hashing.
- [ ] Explain MongoDB and NoSQL.
- [ ] Compare MongoDB and PostgreSQL.
- [ ] Understand collections and documents.

## HTML and CSS

- [ ] Explain `img` and `figure`.
- [ ] Explain `display: none` and `visibility: hidden`.
- [ ] Explain `border` and `outline`.
- [ ] Understand semantic HTML.
- [ ] Understand CSS box model.

---

# Recommended Official Learning Resources

Use documentation alongside practical coding. Do not depend entirely on interview-answer websites.

| Topic | Resource |
|---|---|
| JavaScript | [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) |
| JavaScript execution | [MDN JavaScript Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference) |
| React | [React Official Documentation](https://react.dev/learn) |
| Node.js | [Node.js Documentation](https://nodejs.org/docs/latest/api/) |
| Express | [Express Official Guide](https://expressjs.com/en/guide/) |
| npm | [npm Documentation](https://docs.npmjs.com/) |
| JWT | [JWT Introduction](https://www.jwt.io/introduction) |
| MongoDB | [MongoDB Documentation](https://www.mongodb.com/docs/) |
| HTML and CSS | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web) |

---

## Final Learning Rule

For every interview question, follow this process:

1. Understand the concept.
2. Write the code without looking at the answer.
3. Predict the output before running it.
4. Execute the code and verify your prediction.
5. Explain the concept in your own words.
6. Try changing the code to see how the behaviour changes.

**The objective is not to memorise 100 interview answers. It is to become someone who can reason through unfamiliar questions and write the correct code independently.**