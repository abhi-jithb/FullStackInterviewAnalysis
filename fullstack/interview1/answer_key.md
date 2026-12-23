# Full-Stack Developer Mock Interview – Answer Key & Explanations

> Reference answers for the Full-Stack Developer Self-Assessment. Contains theoretical explanations, output predictions, coding solutions, debugging explanations and practical implementation guidance.

**Companion document:** Full-Stack Developer Mock Interview – Self Assessment

**Important:** Attempt the question paper before opening this document.

---

# Table of Contents

1. JavaScript Fundamentals – Answers
2. JavaScript Output Prediction – Answers
3. JavaScript Coding – Solutions
4. React.js – Answers and Implementations
5. Node.js and Express.js – Answers and Implementations
6. Authentication and Databases – Answers
7. HTML and CSS – Answers
8. Debugging – Solutions
9. Full-Stack Task Manager – Implementation Guide
10. Final Interview – Model Answers
11. Common Interview Mistakes
12. Learning Verification Checklist

---

# ROUND 1 – JavaScript Fundamentals

## JS-01. Data Types

JavaScript has eight fundamental data types.

Seven primitive types:

1. String
2. Number
3. Boolean
4. Undefined
5. Null
6. BigInt
7. Symbol

The eighth category is Object, which includes arrays, functions, dates and ordinary objects.

### Primitive vs non-primitive

**Primitive values:**
- Represent individual values.
- Are immutable.
- Are copied by value when assigned to another variable.

**Objects:**
- Are mutable.
- Are compared by reference identity.
- Assignment copies the reference, not the object itself.

Example:

```js
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20
```

Object example:

```js
const first = { name: "Abhijith" };
const second = first;

second.name = "John";

console.log(first.name); // John
```

Both variables refer to the same object.

### null vs undefined

| null | undefined |
|---|---|
| Represents intentional absence of a value | Represents an unassigned or missing value |
| Explicitly assigned commonly | Often assigned automatically |
| `typeof null` is `"object"` | `typeof undefined` is `"undefined"` |

### Why does typeof null return object?

It is a historical JavaScript behaviour retained for compatibility.

```js
console.log(typeof null);
```

Output:

```text
object
```

### Are arrays primitive?

No. Arrays are objects.

```js
console.log(typeof []);
```

Output:

```text
object
```

Use:

```js
Array.isArray([]);
```

Output:

```text
true
```

---

## JS-02. Variables

### var vs let vs const

| Feature | var | let | const |
|---|---|---|---|
| Scope | Function | Block | Block |
| Reassignment | Yes | Yes | No |
| Redeclaration in same scope | Yes | No | No |
| Hoisted | Yes | Yes | Yes |
| Initial value before declaration | undefined | TDZ | TDZ |

### What is hoisting?

JavaScript processes declarations before executing the code in their scope.

Example:

```js
console.log(name);

var name = "Abhijith";
```

Output:

```text
undefined
```

Conceptually, the declaration is available before its assignment.

### What is the Temporal Dead Zone?

The period between entering a scope and initializing a `let` or `const` variable.

```js
console.log(age);

let age = 22;
```

Result:

```text
ReferenceError
```

### Can const objects be modified?

Yes. `const` prevents reassignment of the variable, not mutation of the object.

```js
const user = {
    name: "Abhijith"
};

user.name = "John";

console.log(user.name);
```

Output:

```text
John
```

However:

```js
user = {};
```

Throws a `TypeError`.

---

## JS-03. Equality and Type Conversion

### == vs ===

`==` performs loose equality comparison and may convert types.

`===` performs strict equality comparison without converting different types.

```js
console.log(10 == "10");  // true
console.log(10 === "10"); // false
```

### Implicit conversion

JavaScript automatically converts values.

```js
console.log("10" - 5);
```

Output:

```text
5
```

The string is converted into a number.

### Explicit conversion

The developer performs the conversion.

```js
const value = "100";

console.log(Number(value));
```

Output:

```text
100
```

### Truthy and falsy

JavaScript has eight falsy values:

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

All other values are truthy, including:

```js
[]
{}
"0"
"false"
```

**Interview point:** Truthiness is not the same as loose equality with `true` or `false`.

For example:

```js
Boolean([]); // true
[] == false; // true
[] == true;  // false
```

These results are possible because Boolean conversion and abstract equality comparison follow different rules.

---

## JS-04. Functions

### Function declaration

```js
function greet() {
    console.log("Hello");
}

greet();
```

### Function expression

```js
const greet = function () {
    console.log("Hello");
};

greet();
```

### Arrow function

```js
const greet = () => {
    console.log("Hello");
};

greet();
```

### Difference between normal and arrow functions

Arrow functions do not have their own `this`. They inherit it lexically from their surrounding scope.

Normal functions have their own `this` depending on how they are called.

Arrow functions also do not have their own `arguments` object and cannot be used as constructors.

### Callback function

A callback is a function passed to another function.

```js
function process(callback) {
    callback();
}

process(() => {
    console.log("Completed");
});
```

### Higher-order function

A function that accepts another function as an argument or returns a function.

Example:

```js
const numbers = [1, 2, 3];

const doubled = numbers.map((number) => number * 2);

console.log(doubled);
```

Output:

```text
[2, 4, 6]
```

---

## JS-05. Scope and Closures

### Types of scope

- Global scope: Accessible throughout the relevant global environment.
- Function scope: Accessible inside the function.
- Block scope: Accessible inside a block such as `{}` when declared using `let` or `const`.
- Lexical scope: A function can access variables based on where it was defined.

### What is a closure?

A closure is created when a function retains access to variables from its surrounding lexical environment.

Example:

```js
function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
```

Even after `createCounter()` finishes executing, the returned function can still access `count`.

### Real-world uses

- Private variables.
- Counters.
- Maintaining state.
- Function factories.
- Event handlers.
- Memoization.

---

## JS-06. Objects and Operators

### Optional chaining

Safely accesses nested properties.

```js
const user = {};

console.log(user.profile?.name);
```

Output:

```text
undefined
```

### Nullish coalescing

Returns the fallback only when the left-hand value is `null` or `undefined`.

```js
console.log(null ?? "Guest");
console.log(0 ?? 100);
```

Output:

```text
Guest
0
```

### Logical OR vs nullish coalescing

| || | ?? |
|---|---|
| Checks falsy values | Checks null and undefined |
| `0 || 10` returns 10 | `0 ?? 10` returns 0 |
| `false || true` returns true | `false ?? true` returns false |

### Object destructuring

```js
const user = {
    name: "Abhijith",
    age: 22
};

const { name, age } = user;

console.log(name);
console.log(age);
```

### Spread operator

Copies or expands iterable values and object properties.

```js
const first = [1, 2, 3];

const second = [...first, 4];

console.log(second);
```

Output:

```text
[1, 2, 3, 4]
```

Remember that spreading an object or array this way creates a shallow copy, not a deep copy.

---

## JS-07. Asynchronous JavaScript

### Synchronous execution

Statements execute sequentially.

### Asynchronous execution

An operation can begin and complete later, allowing other JavaScript work to continue in the meantime.

### Promise

A Promise represents the eventual result of an asynchronous operation.

States:

- Pending
- Fulfilled
- Rejected

### async/await

`async` makes a function return a Promise.

`await` pauses the execution of that async function until the awaited Promise settles. It does not block the entire JavaScript thread.

Example:

```js
async function getData() {
    const result = await Promise.resolve("Success");

    console.log(result);
}

getData();
```

### Event Loop

The Event Loop coordinates the execution of synchronous code and queued asynchronous callbacks.

Important concepts:

- Call Stack
- Runtime APIs
- Microtask Queue
- Task Queue
- Event Loop

Promise reaction callbacks normally run as microtasks.

Timer callbacks run as tasks.

In typical examples, pending microtasks are processed before the next task.

**Important:** Browser JavaScript and Node.js have different runtime details. Node.js also has its own Event Loop phases and `process.nextTick()` behaviour.

---

# ROUND 2 – JavaScript Output Prediction

## JS-O01. Truthy and falsy

Code:

```js
console.log(Boolean([]));
console.log(Boolean({}));
console.log(Boolean(""));
console.log(Boolean("0"));
console.log(Boolean(0));
console.log(Boolean("false"));
```

<badge color="success">Correct output</badge>

```text
true
true
false
true
false
true
```

Explanation:

| Value | Result | Reason |
|---|---|---|
| `[]` | true | Objects are truthy |
| `{}` | true | Objects are truthy |
| `""` | false | Empty string is falsy |
| `"0"` | true | Non-empty string |
| `0` | false | Zero is falsy |
| `"false"` | true | Non-empty string |

## JS-O02. Type coercion

```js
console.log([] == true);
console.log([] == false);
console.log("" == 0);
console.log("5" == 5);
console.log("5" === 5);
console.log(null == undefined);
```

<badge color="success">Correct output</badge>

```text
false
true
true
true
false
true
```

Explanation:

1. `[] == true`: The empty array becomes `""`, then `0`; true becomes `1`. False.
2. `[] == false`: Empty array becomes `0`; false becomes `0`. True.
3. `"" == 0`: Empty string converts to zero. True.
4. `"5" == 5`: String converts to number. True.
5. `"5" === 5`: Different types. False.
6. `null == undefined`: Special loose equality rule. True.

## JS-O03. Variable scope

Correct output:

```text
30
20
10
```

Explanation:

- The first `console.log` accesses the block-scoped `a` declared using `let`.
- The second accesses the function-scoped `a` declared using `var`.
- The final accesses the global `a`.

Three different variables are involved.

## JS-O04. Hoisting

Correct behaviour:

```text
10
ReferenceError
```

The first statement logs `undefined`, not `10`.

Correction: The exact console output before the error is:

```text
undefined
```

Then the access to `b` throws a `ReferenceError`.

The remaining code does not execute.

Reason:

- `var a` is hoisted and initialized with `undefined`.
- `let b` is in the Temporal Dead Zone when `console.log(b)` executes.

## JS-O05. Function scope

Correct output:

```text
25undefined
```

Explanation:

1. A function expression is created.
2. The function object is truthy.
3. The `if` condition succeeds.
4. The name `f` is available within its own named function expression, not in the surrounding scope.
5. `typeof f` outside it returns `"undefined"`.
6. Adding a number to a string results in string concatenation.

Therefore:

```js
25 + "undefined"
```

Produces:

```text
"25undefined"
```

## JS-O06. Optional chaining

Correct output:

```text
Abhijith
undefined
No email
```

Explanation:

- `user.profile?.name` accesses the existing name.
- `address` is null, so optional chaining stops.
- `account` is missing, so the final expression returns the fallback.

## JS-O07. Nullish coalescing

Correct output:

```text
100
0
Hello
false
Default
Default
```

Explanation:

| Expression | Result |
|---|---|
| `0 || 100` | 100 |
| `0 ?? 100` | 0 |
| `false || "Hello"` | Hello |
| `false ?? "Hello"` | false |
| `null || "Default"` | Default |
| `undefined ?? "Default"` | Default |

## JS-O08. Closure

Correct output:

```text
1
2
3
1
```

Explanation:

The `first` function retains its own closure environment containing `count`.

The `second` function is created by another call to `outer()`, which initializes a new `count` variable.

Therefore, the two counters are independent.

## JS-O09. Reference comparison

Correct output:

```text
false
true
Alex
John
```

Explanation:

- `a` and `b` refer to different objects.
- `a` and `c` refer to the same object.
- Changing `c.name` changes the object referenced by `a`.
- `b` remains unchanged.

## JS-O10. Event Loop

Correct output:

```text
Start
End
Promise
Timeout
```

Execution:

1. Log `Start`.
2. Register timer callback.
3. Register Promise callback.
4. Log `End`.
5. Execute pending Promise microtask.
6. Execute timer callback.

## JS-O11. Promise execution

Correct output:

```text
A
E
B
D
C
```

Explanation:

Initial synchronous execution:

```text
A
E
```

The initial microtask queue is:

```text
B
D
```

When B executes, it schedules C at the end of the queue.

Queue after B:

```text
D
C
```

Then D executes, followed by C.

## JS-O12. String and number conversion

Correct output:

```text
105
5
20
2
""
[object Object]
```

Explanation:

| Expression | Explanation |
|---|---|
| `10 + "5"` | String concatenation |
| `"10" - 5` | Numeric conversion |
| `"10" * "2"` | Numeric conversion |
| `true + true` | true converts to 1 |
| `[] + []` | Both arrays become empty strings |
| `[] + {}` | Empty string concatenated with object string representation |

Note: The final result is the string `"[object Object]"`.

---

# ROUND 3 – JavaScript Coding Solutions

## JS-C01. Reverse a string

```js
function reverseString(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
}

console.log(reverseString("javascript"));
```

Output:

```text
tpircsavaj
```

This implementation works for ordinary ASCII strings. For full Unicode grapheme support, use `Intl.Segmenter`.

## JS-C02. Find the largest number

```js
function findLargest(numbers) {
    if (numbers.length === 0) {
        return null;
    }

    let largest = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];
        }
    }

    return largest;
}

console.log(findLargest([12, 45, 7, 89, 23, 56]));
console.log(findLargest([-10, -5, -20]));
console.log(findLargest([]));
```

Output:

```text
89
-5
null
```

## JS-C03. Remove duplicate values

### Approach 1: Set

```js
function removeDuplicates(arr) {
    return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 3, 2, 4, 1, 5, 3]));
```

### Approach 2: Filter

```js
function removeDuplicates(arr) {
    return arr.filter((value, index) => {
        return arr.indexOf(value) === index;
    });
}

console.log(removeDuplicates([1, 2, 3, 2, 4, 1, 5, 3]));
```

Both return:

```text
[1, 2, 3, 4, 5]
```

## JS-C04. Character frequency

```js
function countCharacters(str) {
    const frequency = {};

    for (const char of str) {
        frequency[char] = (frequency[char] || 0) + 1;
    }

    return frequency;
}

console.log(countCharacters("javascript"));
```

Output:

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

## JS-C05. Counter using closures

```js
function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());
```

Output:

```text
1
2
3
```

## JS-C06. Chained addition

```js
function add(initialValue) {
    let sum = initialValue;

    function inner(...args) {
        if (args.length === 0) {
            return sum;
        }

        for (const value of args) {
            if (typeof value !== "number") {
                throw new TypeError("Only numbers are supported");
            }

            sum += value;
        }

        return inner;
    }

    return inner;
}

console.log(add(1)(2)(3)(4)(5)());
```

Output:

```text
15
```

Why use `args.length === 0`?

It distinguishes a function call without arguments from a call that explicitly passes `undefined`.

## JS-C07. Second-largest number

```js
function secondLargest(numbers) {
    let largest = -Infinity;
    let second = -Infinity;

    for (const number of numbers) {
        if (number > largest) {
            second = largest;
            largest = number;
        } else if (number > second && number < largest) {
            second = number;
        }
    }

    return second === -Infinity ? null : second;
}

console.log(secondLargest([10, 20, 40, 30, 40, 5]));
console.log(secondLargest([5, 5, 5]));
```

Output:

```text
30
null
```

The implementation assumes the input contains valid finite numbers.

## JS-C08. Group objects by property

```js
function groupBy(users, property) {
    return users.reduce((groups, user) => {
        const key = user[property];

        if (!groups[key]) {
            groups[key] = [];
        }

        groups[key].push(user);

        return groups;
    }, {});
}
```

Usage:

```js
const users = [
    { name: "A", department: "IT" },
    { name: "B", department: "HR" },
    { name: "C", department: "IT" },
    { name: "D", department: "HR" },
    { name: "E", department: "Finance" }
];

console.log(groupBy(users, "department"));
```

Output:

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

## JS-C09. Promise handling

```js
function getData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data fetched successfully");
        }, 2000);
    });
}

async function fetchData() {
    try {
        const result = await getData();

        console.log(result);
    } catch (error) {
        console.error(error);
    }
}

fetchData();
```

Output after approximately two seconds:

```text
Data fetched successfully
```

## JS-C10. Simple calculator

```js
function calculator(a, b, operator) {
    if (typeof a !== "number" || typeof b !== "number") {
        throw new TypeError("Inputs must be numbers");
    }

    switch (operator) {
        case "+":
            return a + b;

        case "-":
            return a - b;

        case "*":
            return a * b;

        case "/":
            if (b === 0) {
                throw new Error("Division by zero is not allowed");
            }

            return a / b;

        default:
            throw new Error("Invalid operator");
    }
}

console.log(calculator(10, 5, "+"));
console.log(calculator(10, 5, "-"));
console.log(calculator(10, 5, "*"));
console.log(calculator(10, 5, "/"));
```

Output:

```text
15
5
50
2
```

---

# ROUND 4 – React.js

## RE-01. React fundamentals

**What is React?**

React is a JavaScript library for building user interfaces using reusable components.

**What is JSX?**

JSX is a syntax extension that lets developers write markup-like syntax inside JavaScript. It is transformed into JavaScript by the build tool.

**What is a component?**

A component is an independent, reusable part of the interface.

**What is the Virtual DOM?**

It is a conceptual representation of the UI used by React to determine the necessary updates to the rendered interface.

**What happens when state changes?**

React schedules a re-render and updates the UI based on the new state.

## RE-02. Props and state

| Props | State |
|---|---|
| Passed from parent | Managed by component or a shared state owner |
| Read-only to receiving component | Updated through state mechanisms |
| Used for communication | Used to manage changing data |

A child should not directly mutate its parent's state.

For sibling communication, common approaches include lifting state to their nearest common parent or using Context or a state management library.

## RE-03. React Hooks

| Hook | Purpose |
|---|---|
| `useState` | Manage component state |
| `useEffect` | Synchronize with external systems |
| `useContext` | Access context |
| `useRef` | Store a mutable value or DOM reference |
| `useMemo` | Cache a calculation |
| `useCallback` | Cache a function definition |

### useEffect dependency behaviour

```jsx
useEffect(() => {
    console.log("Effect executed");
}, []);
```

Runs after the component mounts, subject to development Strict Mode behaviour.

```jsx
useEffect(() => {
    console.log("Effect executed");
}, [count]);
```

Runs after mounting and when `count` changes.

```jsx
useEffect(() => {
    console.log("Effect executed");
});
```

Runs after every committed render.

Effects can return cleanup functions.

## RE-04. Components

**Class components:** Use ES6 classes, `this.state` and lifecycle methods.

**Functional components:** Use functions and hooks.

**Controlled components:** Form values are managed by React state.

**Uncontrolled components:** Form values are managed primarily by the DOM, commonly accessed using refs.

**Keys:** Help React identify list items across renders.

**Conditional rendering:** Displays different UI depending on a condition.

---

## RE-C01. Counter application

```jsx
import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    function increment() {
        setCount((previous) => previous + 1);
    }

    function decrement() {
        setCount((previous) => Math.max(0, previous - 1));
    }

    function reset() {
        setCount(0);
    }

    return (
        <div>
            <h1>{count}</h1>

            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}

export default Counter;
```

## RE-C02. Todo application

```jsx
import { useState } from "react";

function TodoApp() {
    const [input, setInput] = useState("");
    const [tasks, setTasks] = useState([]);

    function addTask() {
        const title = input.trim();

        if (!title) return;

        const task = {
            id: crypto.randomUUID(),
            title,
            completed: false
        };

        setTasks((previous) => [...previous, task]);
        setInput("");
    }

    function deleteTask(id) {
        setTasks((previous) =>
            previous.filter((task) => task.id !== id)
        );
    }

    function toggleTask(id) {
        setTasks((previous) =>
            previous.map((task) =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }

    const remaining = tasks.filter(
        (task) => !task.completed
    ).length;

    return (
        <div>
            <h1>Todo List</h1>

            <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Enter a task"
            />

            <button onClick={addTask}>Add Task</button>

            <p>Remaining: {remaining}</p>

            {tasks.map((task) => (
                <div key={task.id}>
                    <span
                        style={{
                            textDecoration: task.completed
                                ? "line-through"
                                : "none"
                        }}
                    >
                        {task.title}
                    </span>

                    <button onClick={() => toggleTask(task.id)}>
                        Complete
                    </button>

                    <button onClick={() => deleteTask(task.id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default TodoApp;
```

## RE-C03. API data fetching

```jsx
import { useEffect, useState } from "react";

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function fetchUsers() {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users",
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }

                const data = await response.json();

                setUsers(data);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchUsers();

        return () => controller.abort();
    }, []);

    if (loading) return <p>Loading...</p>;

    if (error) return <p>{error}</p>;

    return (
        <ul>
            {users.map((user) => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    );
}

export default Users;
```

Why useEffect?

Fetching data is a side effect involving an external system. `useEffect` can synchronize the component with that system.

## RE-C04. Debug the component

Original problem:

```jsx
let count = 0;

function increment() {
    count = count + 1;
}
```

Changing a normal variable does not tell React to render again.

Corrected:

```jsx
import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>{count}</h1>

            <button onClick={() => setCount((c) => c + 1)}>
                Increment
            </button>
        </div>
    );
}
```

The state setter informs React of the update and schedules a re-render.

---

# ROUND 5 – Node.js and Express.js

## BE-01. Node.js

Node.js is an open-source JavaScript runtime environment built around the V8 engine.

It allows JavaScript to run outside browsers.

Important concepts:

- Runtime environment.
- Event-driven architecture.
- Non-blocking I/O.
- Event Loop.
- Worker Pool.

**Is Node.js single-threaded?**

JavaScript execution commonly happens on one main thread per Node.js isolate by default, but Node.js also uses operating-system facilities and a worker pool. It supports worker threads and multiple processes.

Therefore, saying that Node.js is entirely single-threaded is inaccurate.

## BE-02. Express.js

Express is a web framework for Node.js.

It provides:

- Routing.
- Middleware.
- Request handling.
- Response handling.
- API development.

### Middleware

A function that participates in the request-response cycle.

```js
function logger(req, res, next) {
    console.log(req.method, req.url);

    next();
}
```

If middleware does not send a response, it should call `next()` to continue processing.

### req, res and next

- `req`: Incoming request information.
- `res`: Used to send the response.
- `next`: Passes control to the next middleware or error handler.

### app.use vs app.get

```js
app.use("/api", middleware);
```

Registers middleware.

```js
app.get("/users", handler);
```

Registers a GET route.

### Route parameters vs query parameters

For:

```text
/users/10?active=true
```

Route parameter:

```js
req.params.id
```

Query parameter:

```js
req.query.active
```

## BE-03. HTTP fundamentals

### HTTP vs HTTPS

HTTPS uses TLS to protect communication between client and server.

### HTTP methods

| Method | Purpose |
|---|---|
| GET | Retrieve resources |
| POST | Submit data or create resources |
| PUT | Replace a resource |
| PATCH | Partially update a resource |
| DELETE | Delete a resource |

### Common status codes

| Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthenticated |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |

### REST API

REST is an architectural style for designing networked applications around resources and standard HTTP interactions.

---

## BE-C01. Express server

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
npm init -y
npm install express
node server.js
```

## BE-C02. User API

A complete basic implementation using in-memory storage:

```js
const express = require("express");

const app = express();

app.use(express.json());

let users = [];
let nextId = 1;

// GET all users
app.get("/users", (req, res) => {
    res.status(200).json(users);
});

// GET one user
app.get("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid user ID"
        });
    }

    const user = users.find((user) => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);
});

// CREATE user
app.post("/users", (req, res) => {
    const { name, email } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof email !== "string" ||
        !email.trim()
    ) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    const user = {
        id: nextId++,
        name: name.trim(),
        email: email.trim()
    };

    users.push(user);

    res.status(201).json(user);
});

// REPLACE user
app.put("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid user ID"
        });
    }

    const index = users.findIndex((user) => user.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const { name, email } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof email !== "string" ||
        !email.trim()
    ) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    users[index] = {
        id,
        name: name.trim(),
        email: email.trim()
    };

    res.json(users[index]);
});

// DELETE user
app.delete("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = users.findIndex((user) => user.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    users.splice(index, 1);

    res.status(204).send();
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

This is an educational implementation. Production APIs also need stronger validation, persistence, error handling and security controls.

## BE-C03. Middleware

```js
function requestLogger(req, res, next) {
    console.log({
        method: req.method,
        url: req.originalUrl,
        timestamp: new Date().toISOString()
    });

    next();
}

app.use(requestLogger);
```

Place it before the routes so that requests pass through it.

## BE-C04. Debug the code

Original:

```js
const app = express();

app.post("/users", (req, res) => {
    const user = req.body;

    res.status(201).json({
        message: "User created",
        user
    });
});
```

Problem: JSON body parsing middleware is missing.

Correction:

```js
app.use(express.json());
```

Place it before the route.

Why 201?

Because the request successfully creates a new resource.

---

# ROUND 6 – Authentication and Databases

## AUTH-01. Authentication

**Authentication:** Verifies the identity of a user.

**Authorization:** Determines what the user is permitted to access.

### Hashing

Password hashing transforms a password into a one-way representation.

Use a dedicated password hashing algorithm such as Argon2id or bcrypt, with appropriate parameters.

Never store plain-text passwords.

### Hashing vs encryption

| Hashing | Encryption |
|---|---|
| One-way | Reversible with the correct key |
| Used for password verification | Used for confidentiality |
| No decryption operation | Can be decrypted |

## AUTH-02. Sessions and JWT

### Session-based authentication

1. User logs in.
2. Server validates credentials.
3. Server creates a session.
4. Session information is stored server-side.
5. Client receives a session identifier, usually in a cookie.
6. Client sends the cookie on subsequent requests.
7. Server validates the session.

### JWT

JWT means JSON Web Token.

Structure:

```text
Header.Payload.Signature
```

The header contains metadata such as the signing algorithm.

The payload contains claims.

The signature allows verification of token integrity and authenticity.

A signed JWT payload is not encrypted by default.

### JWT flow

1. User logs in.
2. Server validates credentials.
3. Server creates a signed access token.
4. Client receives the token.
5. Client sends it with subsequent requests.
6. Server verifies the signature and relevant claims.
7. Server checks permissions.

### Sessions vs JWT

| Sessions | JWT |
|---|---|
| Server stores session state | Can be validated without storing session state |
| Client stores session ID | Client stores token |
| Easy server-side invalidation | Immediate revocation needs additional design |
| Commonly cookie-based | Commonly bearer-token based |

Neither approach is automatically more secure.

### Where can JWT be stored?

Possible choices include:

- HttpOnly secure cookies.
- In-memory storage.
- Other carefully designed storage mechanisms.

Storing long-lived authentication tokens in localStorage exposes them to JavaScript running on the same origin, including injected scripts during an XSS attack.

HttpOnly cookies reduce direct JavaScript access, but cookie-based authentication also requires CSRF protections and appropriate cookie settings.

### Token expiration and revocation

Common approaches:

- Short-lived access tokens.
- Refresh-token rotation.
- Server-side token/session records.
- Revocation lists where required.

## AUTH-C01. Authentication flow

Example architecture:

```text
                  Registration
                       |
                       v
                Validate Input
                       |
                       v
                Hash Password
                       |
                       v
                 Save User
                       |
                       v
                    Login
                       |
                       v
               Verify Password
                       |
                       v
                Create Token
                       |
                       v
                  Client
                       |
                       v
             Protected API Request
                       |
                       v
              Verify Authentication
                       |
                       v
                Check Permissions
                       |
                       v
                 Return Data
```

Important security points:

- Validate all inputs.
- Hash passwords.
- Never expose password hashes in API responses.
- Use HTTPS.
- Validate token signatures, expiration and relevant claims.
- Enforce authorization on the server.
- Protect against brute-force login attempts.
- Use safe token storage.

## DB-01. Database fundamentals

**Database:** An organised system for storing and retrieving data.

**Relational database:** Stores data in related tables.

**NoSQL:** A category of database systems using models other than the traditional relational table model.

**MongoDB:** A document-oriented database that stores records as BSON documents.

**PostgreSQL:** An open-source relational database management system.

### Important terms

| Term | Meaning |
|---|---|
| Table | Collection of rows and columns |
| Row | One record in a table |
| Column | A field in a table |
| Collection | Group of MongoDB documents |
| Document | A MongoDB record |
| Primary key | Uniquely identifies a row |
| Foreign key | References a key in another table |
| Index | Helps queries find records efficiently |

## DB-02. MongoDB vs PostgreSQL

| MongoDB | PostgreSQL |
|---|---|
| Document database | Relational database |
| BSON documents | Relational tables |
| Document-oriented queries | SQL |
| Flexible document structures | Defined schemas and relational constraints |
| Supports document embedding and references | Supports joins and foreign keys |

### When to choose PostgreSQL?

- Strong relational data model.
- Complex joins.
- Transaction requirements.
- Structured relationships and constraints.

### When to choose MongoDB?

- Document-oriented data.
- Flexible document structures.
- Data naturally represented as nested documents.
- Workloads suited to its document query model.

Neither database is universally better.

## DB-C01. Task management database design

One possible PostgreSQL design:

### Users table

| Column | Type |
|---|---|
| id | UUID |
| name | VARCHAR |
| email | VARCHAR |
| password_hash | TEXT |

### Tasks table

| Column | Type |
|---|---|
| id | UUID |
| user_id | UUID |
| title | VARCHAR |
| status | VARCHAR |
| created_at | TIMESTAMP |
| due_date | TIMESTAMP |

Relationship:

```text
Users
  |
  | One-to-many
  |
Tasks
```

A user can own multiple tasks.

`tasks.user_id` references `users.id`.

To prevent users from accessing other users' tasks, filter queries using the authenticated user's ID.

Example:

```sql
SELECT *
FROM tasks
WHERE user_id = $1;
```

Never trust a user ID supplied by the client as proof of ownership. Derive the authenticated user's identity from the verified server-side authentication context.

---

# ROUND 7 – HTML and CSS

## HTML-01. HTML

**HTML:** HyperText Markup Language. It structures content on the web.

### Semantic HTML

Semantic elements describe the meaning of content.

Examples:

```html
<header></header>
<nav></nav>
<main></main>
<section></section>
<article></article>
<footer></footer>
```

Semantic HTML improves document structure, accessibility and maintainability.

### div vs section

`div` is a generic container without inherent semantic meaning.

`section` represents a thematic section of a document, generally with a heading.

### img vs figure

`img` embeds an image.

`figure` represents self-contained content and can include a caption.

```html
<figure>
    <img src="mountain.jpg" alt="Mountain landscape">

    <figcaption>
        Mountain landscape
    </figcaption>
</figure>
```

### id vs class

- `id` identifies an element uniquely within a document.
- `class` can be shared by multiple elements.

## CSS-01. CSS

CSS controls the presentation and layout of HTML elements.

### Box model

Four parts:

1. Content
2. Padding
3. Border
4. Margin

For `content-box`:

```text
Total width =
content width + left/right padding + left/right border
```

### Margin vs padding

Margin creates space outside the border.

Padding creates space between the content and border.

### Border vs outline

| Border | Outline |
|---|---|
| Part of box model | Drawn outside border |
| Affects element's total size under content-box | Does not take layout space |
| Can be set independently per side | Different side-control behaviour |
| Supports border-radius | Not equivalent to border-radius |

### display:none vs visibility:hidden

`display: none` removes the element from layout.

`visibility: hidden` hides it but preserves its layout space.

Both normally make the element unavailable to accessibility presentation while hidden.

### position

- `static`: Normal positioning.
- `relative`: Positioned relative to its normal position.
- `absolute`: Positioned relative to its containing block.
- `fixed`: Positioned relative to the viewport in the usual case.
- `sticky`: Behaves relatively until reaching a scroll threshold.

### Flexbox

A one-dimensional layout system.

Useful for arranging items in a row or column.

### CSS Grid

A two-dimensional layout system for rows and columns.

### Responsive design

Designing interfaces that adapt to different viewport sizes and devices.

Media query example:

```css
@media (max-width: 600px) {
    .container {
        padding: 12px;
    }
}
```

## CSS-O01. Box model

Given:

```css
.box {
    width: 200px;
    padding: 20px;
    border: 5px solid black;
}
```

Calculation:

```text
Content width = 200px
Left padding = 20px
Right padding = 20px
Left border = 5px
Right border = 5px

Total = 200 + 20 + 20 + 5 + 5

Total width = 250px
```

## CSS-O02. visibility:hidden

The second element does not move into the first element's space.

The first element remains in the layout but is invisible.

## CSS-O03. display:none

The first element is removed from layout.

The second element moves into the available space.

---

# ROUND 8 – Debugging Solutions

## DEBUG-01. const reassignment

Original:

```js
const user = {
    name: "Abhijith"
};

user = {
    name: "John"
};
```

Error:

```text
TypeError: Assignment to constant variable.
```

If you want to modify the existing object:

```js
user.name = "John";
```

If you want to replace the entire object:

```js
let user = {
    name: "Abhijith"
};

user = {
    name: "John"
};
```

## DEBUG-02. Missing function argument

Original:

```js
function calculate(a, b) {
    return a + b;
}

console.log(calculate(10));
```

Output:

```text
NaN
```

Reason:

`b` is undefined.

Therefore:

```js
10 + undefined
```

Produces `NaN`.

Correction:

```js
function calculate(a, b = 0) {
    return a + b;
}

console.log(calculate(10));
```

Output:

```text
10
```

## DEBUG-03. React state mutation

Original:

```jsx
count = count + 1;
```

Problem: Directly mutating state is not the correct React state update mechanism.

Correction:

```jsx
setCount((previous) => previous + 1);
```

Complete component:

```jsx
import { useState } from "react";

function App() {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount((c) => c + 1)}>
            {count}
        </button>
    );
}

export default App;
```

## DEBUG-04. Express route parameters

Original:

```js
app.get("/users/:id", (req, res) => {
    const id = req.query.id;
});
```

Problem: The ID is part of the route, not the query string.

Correct:

```js
app.get("/users/:id", (req, res) => {
    const id = req.params.id;

    res.json({
        id
    });
});
```

For `/users/10`, `req.params.id` returns the string `"10"`.

## DEBUG-05. Fetch API

Original:

```js
const user = fetch("https://jsonplaceholder.typicode.com/users/1");

console.log(user);
```

Problem: `fetch()` returns a Promise, not the final JSON object.

Correction:

```js
async function getUser() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const user = await response.json();

        console.log(user);
    } catch (error) {
        console.error("Request failed:", error.message);
    }
}

getUser();
```

Important: `fetch()` generally rejects for network failures, not merely because the server returned an HTTP error such as 404. Check `response.ok`.

---

# ROUND 9 – Full-Stack Task Manager

This section describes a reference implementation architecture.

The objective is to understand the complete flow, not copy the entire project.

## 1. Architecture

```text
React Frontend
      |
      | HTTP Requests
      v
Express Backend
      |
      v
Task Routes
      |
      v
Task Controllers
      |
      v
In-memory Task Array
```

## 2. Backend implementation

Install:

```bash
npm init -y
npm install express cors
```

`server/server.js`:

```js
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];
let nextId = 1;

// GET tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// POST task
app.post("/tasks", (req, res) => {
    const { title } = req.body;

    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "Task title is required"
        });
    }

    const task = {
        id: nextId++,
        title: title.trim(),
        completed: false
    };

    tasks.push(task);

    res.status(201).json(task);
});

// PATCH task
app.patch("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find((task) => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const { completed } = req.body;

    if (typeof completed !== "boolean") {
        return res.status(400).json({
            message: "Completed must be a boolean"
        });
    }

    task.completed = completed;

    res.json(task);
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = tasks.findIndex((task) => task.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks.splice(index, 1);

    res.status(204).send();
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

Run:

```bash
node server.js
```

## 3. Frontend implementation

Create a React project using Vite:

```bash
npm create vite@latest client -- --template react
cd client
npm install
npm run dev
```

`src/App.jsx`:

```jsx
import { useEffect, useState } from "react";

const API = "http://localhost:3000/tasks";

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function loadTasks() {
        try {
            setLoading(true);

            const response = await fetch(API);

            if (!response.ok) {
                throw new Error("Failed to load tasks");
            }

            const data = await response.json();

            setTasks(data);
            setError("");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadTasks();
    }, []);

    async function addTask(event) {
        event.preventDefault();

        if (!title.trim()) return;

        try {
            const response = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ title })
            });

            if (!response.ok) {
                throw new Error("Could not create task");
            }

            const newTask = await response.json();

            setTasks((previous) => [...previous, newTask]);
            setTitle("");
            setError("");
        } catch (err) {
            setError(err.message);
        }
    }

    async function toggleTask(task) {
        try {
            const response = await fetch(`${API}/${task.id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    completed: !task.completed
                })
            });

            if (!response.ok) {
                throw new Error("Could not update task");
            }

            const updatedTask = await response.json();

            setTasks((previous) =>
                previous.map((item) =>
                    item.id === updatedTask.id ? updatedTask : item
                )
            );
        } catch (err) {
            setError(err.message);
        }
    }

    async function deleteTask(id) {
        try {
            const response = await fetch(`${API}/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("Could not delete task");
            }

            setTasks((previous) =>
                previous.filter((task) => task.id !== id)
            );
        } catch (err) {
            setError(err.message);
        }
    }

    if (loading) {
        return <p>Loading tasks...</p>;
    }

    return (
        <main>
            <h1>Task Manager</h1>

            <form onSubmit={addTask}>
                <input
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Enter task"
                />

                <button type="submit">Add Task</button>
            </form>

            {error && <p role="alert">{error}</p>}

            {tasks.map((task) => (
                <div key={task.id}>
                    <span>
                        {task.completed ? "✓ " : ""}
                        {task.title}
                    </span>

                    <button onClick={() => toggleTask(task)}>
                        Toggle
                    </button>

                    <button onClick={() => deleteTask(task.id)}>
                        Delete
                    </button>
                </div>
            ))}
        </main>
    );
}

export default App;
```

This is a learning implementation, not a production-ready application. Production systems need persistent storage, robust input validation, security controls, structured error handling and suitable CORS configuration.

## 4. How does the complete flow work?

Example: Adding a task.

```text
User enters a task
        |
        v
React form submission
        |
        v
addTask() executes
        |
        v
fetch() sends POST request
        |
        v
Express receives request
        |
        v
Route handler validates input
        |
        v
Task added to array
        |
        v
Server returns HTTP 201
        |
        v
React receives JSON response
        |
        v
setTasks() updates state
        |
        v
React re-renders UI
```

### Answers to implementation questions

**Q1. How does frontend communicate with backend?**

Through HTTP requests, commonly using `fetch()` or Axios.

**Q2. What happens when Add Task is clicked?**

The frontend sends a POST request containing the task title. The backend validates it, creates a task and returns the result.

**Q3. Why POST?**

Because the client is requesting the creation of a resource.

**Q4. How does React update the UI?**

The state setter updates component state and React renders the updated interface.

**Q5. What if the server is unavailable?**

The request fails. The frontend should catch the error and display an appropriate message.

**Q6. How do you add a database?**

Replace the in-memory array operations with database queries through a repository or data-access layer.

**Q7. How do you add authentication?**

Introduce registration and login endpoints, password hashing, authentication middleware and user ownership checks on task operations.

---

# ROUND 10 – Final Interview Simulation

These are sample answers. In an actual interview, expand them with examples.

## Q1. Explain how JavaScript executes synchronous and asynchronous code.

JavaScript executes synchronous code through the Call Stack. Asynchronous operations can be handled by the runtime and schedule callbacks for later execution. The Event Loop coordinates when queued callbacks can run. Promise reactions generally run as microtasks.

## Q2. What is a closure?

A closure is when a function retains access to variables from its surrounding lexical environment. It is useful for maintaining private state, such as a counter.

## Q3. What happens when you use let instead of var?

`let` is block-scoped, cannot be redeclared in the same scope, and has a Temporal Dead Zone. `var` is function-scoped and can be redeclared.

## Q4. Explain null, undefined and empty string.

`null` represents intentional absence. `undefined` represents an unassigned or missing value. An empty string is a valid string containing zero characters.

## Q5. What is the Event Loop?

The Event Loop coordinates synchronous execution and queued asynchronous callbacks so JavaScript can handle asynchronous operations without blocking the main execution flow while waiting for them.

## Q6. How does React manage state?

React provides state mechanisms such as `useState` and `useReducer`. State updates schedule rendering so the interface reflects updated data.

## Q7. How does React communicate with Express?

React sends HTTP requests to Express API endpoints. Express processes requests and sends responses, commonly in JSON format.

## Q8. How would you create a REST API?

Identify resources, define HTTP routes and methods, validate inputs, implement business logic, interact with the database, and return suitable HTTP status codes.

## Q9. Explain JWT authentication.

The user logs in with credentials. The server verifies them and issues a signed token. The client sends that token with later requests. The server verifies the token and checks authorization before returning protected information.

## Q10. MongoDB or PostgreSQL?

I would choose based on the data model and query requirements. PostgreSQL is a strong choice for relational data, complex joins and relational constraints. MongoDB is suitable when a document-oriented model fits the application.

## Q11. API returns 500. How do you debug?

1. Inspect server logs.
2. Identify the failing route.
3. Check the stack trace.
4. Verify request input.
5. Check database connectivity.
6. Reproduce the problem.
7. Fix and retest.

## Q12. React component renders repeatedly. How do you investigate?

Inspect state updates, parent renders, effect dependencies and component identity. Check for state updates that trigger themselves repeatedly or unstable dependencies. Use React DevTools Profiler if needed.

## Q13. Form data is not saved. How do you investigate?

Trace the flow:

1. Input value.
2. Form submission.
3. Frontend request.
4. Request body.
5. Backend route.
6. Validation.
7. Database operation.
8. Response.

## Q14. How do you protect an API?

Use authentication, authorization, validation, secure password storage, HTTPS, rate limiting and appropriate security headers. Enforce permissions on the server.

## Q15. Explain a project you have built.

Use this structure:

1. Project name.
2. Problem it solves.
3. Technologies used.
4. Architecture.
5. Your contribution.
6. Biggest technical challenge.
7. How you solved it.
8. What you would improve.

Be honest about your actual contribution and explain decisions you personally made.

---

# ROUND 11 – Common Interview Mistakes

| Incorrect statement | Correct understanding |
|---|---|
| Node.js is a framework | Node.js is a runtime |
| Express is a runtime | Express is a Node.js web framework |
| MongoDB and NoSQL are competitors | MongoDB is a NoSQL database |
| Empty array is falsy | Empty array is truthy |
| `==` and `===` are the same | They have different comparison rules |
| `const` objects cannot change | Their properties can be mutated |
| JWT payload is encrypted | Signed JWT payloads are normally readable |
| React updates when any variable changes | React responds to its update mechanisms, including state updates |
| `fetch()` returns JSON directly | `fetch()` returns a Promise for a Response |
| Node.js is entirely single-threaded | It has a main JavaScript thread and other concurrency mechanisms |
| `useEffect` is for every calculation | Effects are primarily for synchronizing with external systems |
| `display:none` and `visibility:hidden` are identical | Their layout behaviour differs |

---

# ROUND 12 – Learning Verification Checklist

After completing the mock interview, use this checklist.

## JavaScript

- [ ] I can explain all eight fundamental data types.
- [ ] I understand primitive and object references.
- [ ] I can explain truthy and falsy values.
- [ ] I understand type coercion.
- [ ] I can explain `var`, `let` and `const`.
- [ ] I understand hoisting and TDZ.
- [ ] I can explain lexical scope.
- [ ] I can implement closures.
- [ ] I can implement currying.
- [ ] I understand Promises and async/await.
- [ ] I can predict Event Loop execution.

## Coding

- [ ] I can reverse a string.
- [ ] I can find the largest and second-largest values.
- [ ] I can remove duplicates.
- [ ] I can count character frequency.
- [ ] I can implement a closure counter.
- [ ] I can implement chained addition.
- [ ] I can group objects.
- [ ] I can write a calculator.
- [ ] I can handle asynchronous errors.

## React

- [ ] I understand components.
- [ ] I understand props and state.
- [ ] I can use useState.
- [ ] I understand useEffect.
- [ ] I can build a counter.
- [ ] I can build a Todo application.
- [ ] I can fetch and display API data.
- [ ] I understand component re-rendering.

## Backend

- [ ] I understand Node.js.
- [ ] I understand Express.
- [ ] I can create an Express server.
- [ ] I can create REST endpoints.
- [ ] I understand middleware.
- [ ] I can validate request data.
- [ ] I understand HTTP status codes.
- [ ] I can debug API errors.

## Authentication and Databases

- [ ] I understand authentication and authorization.
- [ ] I understand password hashing.
- [ ] I can explain session-based authentication.
- [ ] I can explain JWT.
- [ ] I understand MongoDB.
- [ ] I understand PostgreSQL.
- [ ] I can design a basic relational database.

## HTML and CSS

- [ ] I understand semantic HTML.
- [ ] I understand the image and figure elements.
- [ ] I understand the CSS box model.
- [ ] I understand Flexbox and Grid.
- [ ] I understand positioning.
- [ ] I understand responsive design.

---

# Final Self-Assessment

```text
Interview date:

Total marks:

Strongest topic:

Weakest topic:

Questions answered incorrectly:

Coding tasks completed independently:

Output predictions correct:

Concepts requiring revision:

Practical implementation completed:

What I will practise next:

Next assessment date:
```

## My standard for passing

A good result is not simply a high score.

I should be able to:

1. Explain a concept without memorising a paragraph.
2. Predict code execution without running it.
3. Write working code independently.
4. Find and fix mistakes.
5. Explain why a solution works.
6. Apply the concept in a small project.

**Remember: Understanding code is more valuable than recognising code.**

The goal is to become a developer who can think, write, debug and explain independently.