# Full-Stack Developer Mock Interview – Self Assessment

> **Purpose:** Test your understanding of JavaScript, React, Node.js, Express, authentication, databases, HTML and CSS through a practical technical interview.

**Interview mode:** Self-interview  
**Difficulty:** Beginner to Intermediate  
**Recommended duration:** 2–3 hours  
**Rule:** No Google, no AI, no documentation and no previous README while answering the questions.

---

# How to use this README

This is not a learning document. This is your examination paper.

Follow these rules:

1. Read one question at a time.
2. Answer theoretical questions in your own words.
3. Write code without looking at previous examples.
4. For output questions, predict the output before running the code.
5. Record your prediction.
6. Run the code in your terminal or browser.
7. Compare your prediction with the actual output.
8. Explain why your prediction was correct or incorrect.
9. If you cannot answer something, mark it for revision. Don't immediately search for the answer.

## Answer recording format

Use this format for every question:

```text
Question ID: JS-01

My answer:
[Write your explanation here]

Confidence:
[1-5]

Result:
[Correct / Partially correct / Incorrect / Not attempted]

What I learned:
[Write what you understood after checking]
```

For code-writing questions:

```text
Question ID: JS-C01

My approach:
[Explain your approach]

Code:
[Write your code]

Test cases:
[Write the cases you tested]

Result:
[Passed / Failed]

What I need to improve:
[Your observations]
```

For output-prediction questions:

```text
Question ID: JS-O01

My predicted output:
[Write the output BEFORE running the code]

My reasoning:
[Explain execution step by step]

Actual output:
[Write the output after execution]

Was my prediction correct?
[Yes / No]

Why?
[Explain the difference, if any]
```

---

# ROUND 1 – JavaScript Fundamentals

<text color="secondary" weight="medium">Conceptual interview · 20 minutes</text>

The interviewer wants to understand whether you know JavaScript beyond its syntax.

### JS-01. Data types

1. What are the different data types in JavaScript?
2. Explain primitive and non-primitive data types.
3. What is the difference between `null` and `undefined`?
4. Why does `typeof null` return `"object"`?
5. Are arrays primitive or non-primitive?
6. What is the difference between value comparison and reference comparison?

### JS-02. Variables

1. Explain the difference between `var`, `let` and `const`.
2. What is hoisting?
3. What is the Temporal Dead Zone?
4. Can we modify an object declared using `const`?
5. Can we redeclare a variable declared using `let`?
6. What happens when you access a variable before its declaration?

### JS-03. Equality and type conversion

1. Explain `==` and `===`.
2. What is implicit type conversion?
3. What is explicit type conversion?
4. What is the difference between truthy and falsy values?
5. Why is an empty array truthy?
6. Why should `===` generally be preferred over `==`?

### JS-04. Functions

1. What is a function in JavaScript?
2. Difference between function declaration and function expression?
3. What is an arrow function?
4. What is the difference between normal functions and arrow functions regarding `this`?
5. What are callback functions?
6. What is a higher-order function?

### JS-05. Scope and closures

1. What is global scope?
2. What is function scope?
3. What is block scope?
4. What is lexical scope?
5. Explain closures with a practical example.
6. Where would you use closures in a real application?

### JS-06. Objects and operators

1. What is an object?
2. How do you access object properties?
3. What is optional chaining?
4. What is nullish coalescing?
5. Difference between `||` and `??`?
6. What is object destructuring?
7. What is the spread operator?

### JS-07. Asynchronous JavaScript

1. What is synchronous execution?
2. What is asynchronous execution?
3. What is a Promise?
4. Explain the three states of a Promise.
5. What is the difference between `.then()` and `async/await`?
6. What is the Event Loop?
7. What is the Call Stack?
8. Difference between microtasks and macrotasks?
9. Why is JavaScript commonly described as single-threaded?

---

# ROUND 2 – Predict the Output

<badge color="warning">Important: Do not execute the code before predicting.</badge>

<text color="secondary" weight="medium">JavaScript execution test · 30 minutes</text>

For every question:

- Read the code carefully.
- Write the exact output.
- Explain the execution order.
- Only then execute it using Node.js.

## JS-O01. Truthy and falsy

```js
console.log(Boolean([]));
console.log(Boolean({}));
console.log(Boolean(""));
console.log(Boolean("0"));
console.log(Boolean(0));
console.log(Boolean("false"));
```

**Your predicted output:**

```text
[Write here]
```

**Explain why each value behaves this way:**

## JS-O02. Type coercion

```js
console.log([] == true);
console.log([] == false);
console.log("" == 0);
console.log("5" == 5);
console.log("5" === 5);
console.log(null == undefined);
```

**Your predicted output:**

```text
[Write here]
```

Explain every comparison individually.

## JS-O03. Variable scope

```js
var a = 10;

function test() {
    var a = 20;

    if (true) {
        let a = 30;
        console.log(a);
    }

    console.log(a);
}

test();

console.log(a);
```

**Your predicted output:**

```text
[Write here]
```

Identify which variable is accessed at every console statement.

## JS-O04. Hoisting

```js
console.log(a);

var a = 10;

console.log(b);

let b = 20;
```

**Your predicted output:**

```text
[Write here]
```

Does the entire program execute successfully? Explain.

## JS-O05. Function scope

```js
var abc = 25;

if (function f() {}) {
    abc = abc + typeof f;
}

console.log(abc);
```

**Your predicted output:**

```text
[Write here]
```

Explain:

- Why the condition executes.
- What happens to the name `f`.
- Why the final value has that particular type.

## JS-O06. Optional chaining

```js
const user = {
    profile: {
        name: "Abhijith",
        address: null
    }
};

console.log(user.profile?.name);
console.log(user.profile?.address?.city);
console.log(user.account?.email ?? "No email");
```

**Your predicted output:**

```text
[Write here]
```

## JS-O07. Nullish coalescing

```js
console.log(0 || 100);
console.log(0 ?? 100);

console.log(false || "Hello");
console.log(false ?? "Hello");

console.log(null || "Default");
console.log(undefined ?? "Default");
```

**Your predicted output:**

```text
[Write here]
```

## JS-O08. Closure

```js
function outer() {
    let count = 0;

    return function inner() {
        count++;
        console.log(count);
    };
}

const first = outer();

first();
first();
first();

const second = outer();

second();
```

**Your predicted output:**

```text
[Write here]
```

Explain why `first` and `second` do not share the same counter.

## JS-O09. Reference comparison

```js
const a = { name: "John" };
const b = { name: "John" };

const c = a;

console.log(a === b);
console.log(a === c);

c.name = "Alex";

console.log(a.name);
console.log(b.name);
```

**Your predicted output:**

```text
[Write here]
```

## JS-O10. Event Loop

```js
console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");
```

**Your predicted output:**

```text
[Write here]
```

Explain the execution order.

## JS-O11. Promise execution

```js
console.log("A");

Promise.resolve().then(() => {
    console.log("B");

    Promise.resolve().then(() => {
        console.log("C");
    });
});

Promise.resolve().then(() => {
    console.log("D");
});

console.log("E");
```

**Your predicted output:**

```text
[Write here]
```

Explain how the microtask queue changes while the program executes.

## JS-O12. String and number conversion

```js
console.log(10 + "5");
console.log("10" - 5);
console.log("10" * "2");
console.log(true + true);
console.log([] + []);
console.log([] + {});
```

**Your predicted output:**

```text
[Write here]
```

Explain the type conversion involved in each expression.

---

# ROUND 3 – Write Code Without Assistance

<text color="secondary" weight="medium">Practical coding · 35 minutes</text>

Do not copy code from the previous README. Implement the requirements independently.

## JS-C01. Reverse a string

Write a function that reverses a string.

Input:

```js
"javascript"
```

Expected result:

```text
"tpircsavaj"
```

Additional requirements:

- Handle an empty string.
- Handle a single-character string.
- Do not use a built-in reverse method.

## JS-C02. Find the largest number

Write a function that finds the largest number in an array.

Input:

```js
[12, 45, 7, 89, 23, 56]
```

Expected result:

```text
89
```

Additional requirements:

- Handle negative numbers.
- Handle an empty array.
- Do not use `Math.max()`.

## JS-C03. Remove duplicate values

Input:

```js
[1, 2, 3, 2, 4, 1, 5, 3]
```

Expected result:

```js
[1, 2, 3, 4, 5]
```

Implement this using two different approaches.

## JS-C04. Count character frequency

Write a function to count how many times each character appears.

Input:

```js
"javascript"
```

Expected structure:

```js
{
    j: 1,
    a: 2,
    v: 1,
    s: 1,
    c: 1,
    r: 1,
    i: 1,
    p: 1,
    t: 1
}
```

## JS-C05. Implement a counter using closures

Requirements:

- Create a function named `createCounter`.
- It should return an increment function.
- Every call should increase the counter by one.
- The counter should not be directly accessible from outside.

Expected usage:

```js
const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());
```

Expected result:

```text
1
2
3
```

## JS-C06. Implement chained addition

Implement:

```js
add(1)(2)(3)(4)(5)();
```

Expected result:

```text
15
```

Requirements:

- Use closures.
- Support any number of chained arguments.
- Return the total when the final function is called without an argument.

## JS-C07. Find the second-largest number

Input:

```js
[10, 20, 40, 30, 40, 5]
```

Expected result:

```text
30
```

Assume the second-largest means the second-largest distinct number.

Additional requirement: Handle arrays with fewer than two distinct values.

## JS-C08. Group objects by a property

Input:

```js
const users = [
    { name: "A", department: "IT" },
    { name: "B", department: "HR" },
    { name: "C", department: "IT" },
    { name: "D", department: "HR" },
    { name: "E", department: "Finance" }
];
```

Expected structure:

```js
{
    IT: [
        { name: "A", department: "IT" },
        { name: "C", department: "IT" }
    ],
    HR: [
        { name: "B", department: "HR" },
        { name: "D", department: "HR" }
    ],
    Finance: [
        { name: "E", department: "Finance" }
    ]
}
```

## JS-C09. Handle a Promise

Create a function that:

1. Returns a Promise.
2. Resolves after two seconds.
3. Returns the message `"Data fetched successfully"`.
4. Uses `async/await` to consume the Promise.
5. Handles errors using `try/catch`.

## JS-C10. Implement a simple calculator

Create a calculator supporting:

- Addition
- Subtraction
- Multiplication
- Division

Requirements:

- Accept two numbers.
- Accept an operator.
- Return the calculated result.
- Handle division by zero.
- Handle invalid operators.

---

# ROUND 4 – React.js Interview

<text color="secondary" weight="medium">Conceptual + practical · 25 minutes</text>

## React theoretical questions

### RE-01. React fundamentals

1. What is React?
2. Why do developers use React?
3. What is JSX?
4. Is JSX directly understood by the browser?
5. What is a React component?
6. What is component reusability?
7. What is the Virtual DOM?
8. What happens when React state changes?

### RE-02. Props and state

1. What are props?
2. What is state?
3. Can a child component directly modify its parent's state?
4. What is prop drilling?
5. How would you share state between two sibling components?
6. What happens when you update state?

### RE-03. React Hooks

1. What are React Hooks?
2. Explain `useState`.
3. Explain `useEffect`.
4. What is the dependency array in `useEffect`?
5. What happens when the dependency array is empty?
6. What happens when the dependency array is omitted?
7. What is `useRef`?
8. Difference between `useMemo` and `useCallback`?

### RE-04. Components

1. Difference between class and functional components?
2. What are lifecycle methods?
3. What are controlled and uncontrolled components?
4. Why are keys important when rendering lists?
5. What is conditional rendering?

## React practical coding

### RE-C01. Counter application

Create a React counter with:

- Increment button.
- Decrement button.
- Reset button.
- Current count displayed.

Additional requirements:

- Do not allow the count to go below zero.
- Use `useState`.
- Implement each operation separately.

### RE-C02. Todo application

Build a small todo application.

Features:

- Add a task.
- Display all tasks.
- Delete a task.
- Mark a task as completed.
- Display the number of remaining tasks.

Use functional components and React state.

### RE-C03. API data fetching

Create a component that fetches user information from:

```text
https://jsonplaceholder.typicode.com/users
```

Requirements:

- Fetch data using `useEffect`.
- Display a loading state.
- Display users when data arrives.
- Handle errors.
- Explain why the fetch operation belongs in an effect.

### RE-C04. Debug the component

Find and correct the problems:

```jsx
function Counter() {
    let count = 0;

    function increment() {
        count = count + 1;
        console.log(count);
    }

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={increment}>
                Increment
            </button>
        </div>
    );
}
```

Questions:

1. Why doesn't the displayed count update?
2. What is missing?
3. How would you correct it?
4. Why is React state different from a normal local variable?

---

# ROUND 5 – Node.js and Express.js

<text color="secondary" weight="medium">Backend interview · 20 minutes</text>

## Backend theoretical questions

### BE-01. Node.js

1. What is Node.js?
2. Is Node.js a programming language or a runtime environment?
3. Why is Node.js used for backend development?
4. What is the V8 JavaScript engine?
5. Is Node.js single-threaded?
6. What is non-blocking I/O?
7. What is the Event Loop in Node.js?

### BE-02. Express.js

1. What is Express.js?
2. Why do we use Express with Node.js?
3. What is routing?
4. What are middleware functions?
5. Explain `req`, `res` and `next`.
6. Difference between `app.use()` and `app.get()`?
7. What is the purpose of `express.json()`?
8. What is the difference between route parameters and query parameters?

### BE-03. HTTP fundamentals

1. What is HTTP?
2. Difference between HTTP and HTTPS?
3. Explain GET, POST, PUT, PATCH and DELETE.
4. What are HTTP status codes?
5. Difference between 200, 201, 400, 401, 403, 404 and 500?
6. What is a REST API?
7. What is the difference between request headers and request body?

## Backend coding tasks

### BE-C01. Create an Express server

Requirements:

- Create a Node.js project.
- Install Express.
- Create `server.js`.
- Start the server on port 3000.
- Create a GET endpoint `/`.
- Return a JSON response.

Expected response:

```json
{
    "message": "Server running"
}
```

### BE-C02. Create a user API

Create the following routes:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/users` | Get all users |
| GET | `/users/:id` | Get one user |
| POST | `/users` | Add a user |
| PUT | `/users/:id` | Replace a user |
| DELETE | `/users/:id` | Delete a user |

For this exercise, use an in-memory array instead of a database.

Additional requirements:

- Validate incoming data.
- Return appropriate HTTP status codes.
- Handle users that do not exist.
- Use `express.json()`.

### BE-C03. Create middleware

Write middleware that logs:

- Request method.
- Request URL.
- Current timestamp.

Apply it to all incoming requests.

### BE-C04. Debug the following code

```js
const express = require("express");

const app = express();

app.post("/users", (req, res) => {
    const user = req.body;

    res.status(201).json({
        message: "User created",
        user: user
    });
});

app.listen(3000);
```

Questions:

1. What is missing?
2. Why might `req.body` be undefined?
3. How do you parse JSON request bodies?
4. How would you validate the incoming user?
5. Why is returning status 201 appropriate here?

---

# ROUND 6 – Authentication and Databases

<text color="secondary" weight="medium">Backend concepts · 20 minutes</text>

## AUTH-01. Authentication

1. What is authentication?
2. What is authorization?
3. What happens when a user logs into an application?
4. Why should passwords never be stored as plain text?
5. What is password hashing?
6. What is the difference between encryption and hashing?

## AUTH-02. Sessions and JWT

1. What is session-based authentication?
2. Where is session information stored?
3. What is a JWT?
4. What are the three parts of a JWT?
5. How does a server verify a JWT?
6. What is the difference between a session and JWT?
7. Can a JWT be decoded without knowing its secret?
8. How would you expire or revoke a JWT?
9. Where can tokens be stored in a browser?
10. What are the security risks of storing tokens in localStorage?

## AUTH-C01. Authentication flow

Without writing the complete backend, explain how you would implement login and registration.

Your explanation must cover:

- User registration.
- Password hashing.
- Database storage.
- Login validation.
- Token creation.
- Protected routes.
- Token verification.
- Logout.

Draw a simple architecture diagram.

## DB-01. Database fundamentals

1. What is a database?
2. What is a relational database?
3. What is a NoSQL database?
4. What is MongoDB?
5. What is PostgreSQL?
6. What is a collection?
7. What is a document?
8. What is a table?
9. What is a primary key?
10. What is a foreign key?

## DB-02. Database comparison

1. Why is MongoDB called a document database?
2. Is MongoDB the same thing as NoSQL?
3. What are the advantages of relational databases?
4. What are the advantages of document databases?
5. When would you choose PostgreSQL?
6. When would you choose MongoDB?
7. What is schema validation?
8. What is indexing?

## DB-C01. Design a database

Imagine you are building a basic task management application.

Design a database structure containing:

- Users.
- Tasks.
- Task status.
- Task creation date.
- Task due date.

Answer these:

1. What collections or tables would you create?
2. What fields would each contain?
3. How would users and tasks be related?
4. How would you prevent a user from accessing another user's tasks?
5. Would you choose MongoDB or PostgreSQL? Explain your decision.

---

# ROUND 7 – HTML and CSS

<text color="secondary" weight="medium">Frontend fundamentals · 15 minutes</text>

## HTML questions

### HTML-01

1. What is HTML?
2. What are semantic HTML elements?
3. Why is semantic HTML important?
4. Difference between `div` and `section`?
5. Difference between `img` and `figure`?
6. What is the purpose of the `alt` attribute?
7. Difference between `id` and `class`?
8. What is the purpose of the `form` element?

## CSS questions

### CSS-01

1. What is CSS?
2. Explain the CSS box model.
3. Difference between margin and padding?
4. Difference between border and outline?
5. Difference between `display: none` and `visibility: hidden`?
6. Difference between `position: relative` and `position: absolute`?
7. Explain Flexbox.
8. Explain CSS Grid.
9. What is responsive design?
10. What are media queries?

## CSS output-prediction questions

### CSS-O01

```html
<div class="box">Hello</div>
```

```css
.box {
    width: 200px;
    padding: 20px;
    border: 5px solid black;
}
```

Question:

What is the total rendered width under the default `box-sizing: content-box`?

Explain your calculation.

### CSS-O02

```html
<div class="first">First</div>
<div class="second">Second</div>
```

```css
.first {
    visibility: hidden;
}
```

Question:

Does the second element move into the first element's position? Explain.

### CSS-O03

```html
<div class="first">First</div>
<div class="second">Second</div>
```

```css
.first {
    display: none;
}
```

Question:

What happens to the layout?

---

# ROUND 8 – Debugging Challenge

<badge color="warning">No hints</badge>

<text color="secondary" weight="medium">Problem-solving test · 20 minutes</text>

The interviewer gives you code that looks reasonable but contains mistakes.

Your task is to identify the problems, explain them, and fix them.

## DEBUG-01. JavaScript

```js
const user = {
    name: "Abhijith"
};

user = {
    name: "John"
};

console.log(user.name);
```

Questions:

1. Is the code valid?
2. What error occurs?
3. How would you correct it if you wanted to modify the existing object?
4. How would you correct it if you wanted to replace the entire object?

## DEBUG-02. JavaScript

```js
function calculate(a, b) {
    return a + b;
}

console.log(calculate(10));
```

Questions:

1. What is the output?
2. Why?
3. How can you provide a default value for the missing argument?

## DEBUG-03. React

```jsx
function App() {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => {
            count = count + 1;
        }}>
            {count}
        </button>
    );
}
```

Questions:

1. What is wrong?
2. Why can't state be modified directly?
3. How should the event handler be written?

## DEBUG-04. Express

```js
app.get("/users/:id", (req, res) => {
    const id = req.query.id;

    res.json({
        id: id
    });
});
```

Questions:

1. What is the difference between `req.params` and `req.query`?
2. What value is expected from the route `/users/10`?
3. Correct the implementation.

## DEBUG-05. Asynchronous JavaScript

```js
async function getUser() {
    const user = fetch("https://jsonplaceholder.typicode.com/users/1");

    console.log(user);
}

getUser();
```

Questions:

1. What does `fetch()` return?
2. Why is the output not directly the user object?
3. How would you extract the JSON response?
4. How would you handle a failed HTTP response?

---

# ROUND 9 – Mini Full-Stack Implementation

<badge color="success">Practical assessment</badge>

<text color="secondary" weight="medium">Implementation challenge · 45–60 minutes</text>

## Project: Simple Task Manager

Build a small task management application.

This is your practical test. You must use the concepts from the previous rounds.

### Requirements

**Frontend – React**

Create a simple interface with:

- Input field to enter a task.
- Add task button.
- List of tasks.
- Delete task button.
- Completed/incomplete status.
- Loading and error states.

**Backend – Node.js + Express**

Create API endpoints:

| Method | Endpoint | Functionality |
|---|---|---|
| GET | `/tasks` | Fetch all tasks |
| POST | `/tasks` | Create a task |
| PATCH | `/tasks/:id` | Update task status |
| DELETE | `/tasks/:id` | Delete a task |

**Database**

For this first attempt, use an in-memory array. Do not introduce MongoDB or PostgreSQL yet.

### Expected project structure

```text
task-manager/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskList.jsx
│   │   │   └── TaskItem.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── server/
    ├── server.js
    ├── routes/
    │   └── taskRoutes.js
    ├── controllers/
    │   └── taskController.js
    └── package.json
```

### Implementation evaluation

- [ ] Created the backend independently.
- [ ] Created all four API routes.
- [ ] Implemented input validation.
- [ ] Connected React to the backend.
- [ ] Displayed fetched tasks.
- [ ] Added new tasks.
- [ ] Updated task status.
- [ ] Deleted tasks.
- [ ] Handled loading and errors.
- [ ] Tested endpoints independently.

### Questions after implementation

1. How does the frontend communicate with the backend?
2. What happens when a user clicks Add Task?
3. What is the purpose of an HTTP POST request?
4. How does React update the UI after receiving the response?
5. What happens if the server is unavailable?
6. How would you replace the in-memory array with a database?
7. How would you add authentication to this application?

---

# ROUND 10 – Final Interview Simulation

<text color="secondary" weight="medium">Speak your answers aloud · 15 minutes</text>

Imagine you are sitting in front of two developers interviewing you.

Answer without reading your previous notes.

### Interviewer 1 – JavaScript

**Q1.** Explain how JavaScript executes synchronous and asynchronous code.

**Q2.** What is a closure? Give an example from a real application.

**Q3.** What happens when you use `let` instead of `var`?

**Q4.** Explain the difference between `null`, `undefined` and an empty string.

**Q5.** What is the Event Loop?

### Interviewer 2 – React and Backend

**Q6.** Explain how React manages state.

**Q7.** How does a React frontend communicate with an Express backend?

**Q8.** Explain how you would create a REST API.

**Q9.** Explain JWT authentication from login to accessing a protected route.

**Q10.** How would you decide between MongoDB and PostgreSQL?

### Interviewer 3 – Practical thinking

**Q11.** Your API returns a 500 error. How would you debug it?

**Q12.** Your React component is rendering repeatedly. How would you investigate?

**Q13.** A user submits a form but the data is not saved. How would you trace the issue?

**Q14.** How would you protect an API endpoint from unauthorized access?

**Q15.** Tell me about a project you have built. Explain its architecture, your contribution, technical challenges and how you solved them.

---

# Self-Evaluation Scorecard

Don't give yourself marks based on how familiar a question looks. Give marks based on whether you can explain and implement the answer independently.

| Assessment | Maximum marks |
|---|---:|
| JavaScript fundamentals | 15 |
| Output prediction | 15 |
| JavaScript coding | 15 |
| React | 15 |
| Node.js and Express | 15 |
| Authentication and databases | 10 |
| HTML and CSS | 5 |
| Debugging | 5 |
| Full-stack implementation | 5 |
| **Total** | **100** |

## How to evaluate your answers

| Performance | Marks |
|---|---:|
| Correct explanation and independent implementation | 100% |
| Mostly correct, minor gaps | 75% |
| Partial understanding | 50% |
| Recognised the concept but couldn't explain it | 25% |
| Incorrect or not attempted | 0% |

## Your final result

```text
Date of interview:

Total score: ____ / 100

Strongest area:

Weakest area:

Questions I couldn't answer:

Output predictions I got wrong:

Coding problems I couldn't solve:

Concepts I need to revisit:

My next practice target:
```

---

# Final Rules

1. Do not memorise the answers.
2. Do not execute output questions before writing predictions.
3. Do not use AI to generate solutions during the test.
4. Write code yourself, even if it takes longer.
5. Explain your reasoning aloud.
6. When you make a mistake, understand why instead of simply correcting the code.
7. Reattempt incorrect questions after revising the relevant concept.

**Your target is not 100/100 on the first attempt. Your target is to identify exactly what you understand, what you don't understand, and what you need to practise.**

A developer should be able to explain the code, predict its behaviour, implement it and debug it — not just recognise the correct answer when someone else writes it.