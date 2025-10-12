## Customer Support Zone

This project is a React-based **Customer Support Zone** designed to display customer tickets, track progress, and mark them as resolved. It follows a Figma design and includes additional features like status management, responsiveness, and toast notifications using **React-Toastify**.

---

---

---

### **1. What is JSX, and why is it used?**

**JSX (JavaScript XML)** is a syntax extension that lets you write HTML-like code inside JavaScript.
It makes React components easier to write and understand by combining markup and logic in one place.

### **2. What is the difference between State and Props?**

- **State**: Data managed _within_ a component (can change over time).
- **Props**: Data _passed_ from a parent component to a child (read-only).

### **3. What is the useState hook, and how does it work?**

`useState` is a React Hook that allows you to create and manage **state** in a functional component.
It returns an array with two values:

```js
const [count, setCount] = useState(0);
```

- `count` → current state value
- `setCount` → function to update the state

### **4. How can you share state between components in React?**

You can share state by:

1. **Lifting state up** → Move the shared state to the nearest common parent and pass it down as props.
2. **Using Context API** → For deeply nested components.
3. **Using state management libraries** (like Redux, Zustand, or Recoil).

### **5. How is event handling done in React?**

Event handling in React uses **camelCase syntax** and passes a function reference:

```jsx
<button onClick={handleClick}>Click Me</button>
```

Example handler:

```js
function handleClick() {
  console.log("Button clicked!");
}
```

React events are **synthetic events**, ensuring consistent behavior across browsers.
