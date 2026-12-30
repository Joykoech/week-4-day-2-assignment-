# Week 4, Day 2: State Management

Three React components that practise `useState`, immutable updates and lifting state up.

- **Counter:** custom step, colour based on value, last 5 values, undo
- **Todo list:** add, complete, delete, filter and clear completed. Saved in localStorage (bonus).
- **Signup form:** 3 steps, with all state held in the parent `SignupForm`

## Run locally

```bash
npm install
npm run dev
```

## Structure

```text
src/
├── App.jsx
├── index.css
└── components/
    ├── Counter.jsx
    ├── TodoApp.jsx
    └── signup/
        ├── SignupForm.jsx   (holds all the form state)
        ├── StepOne.jsx
        ├── StepTwo.jsx
        └── StepThree.jsx
```

## AI usage

I used Claude to help with this assignment. Comments in the code explain what each part does.
