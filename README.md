# Week 4, Day 2: State Management

Three React components that practise `useState`, immutable updates and lifting state up.

- **Counter:** custom step, colour based on value, last 5 values, undo
- **Todo list:** add, complete, delete, filter and clear completed. Saved in localStorage (bonus).
- **Signup form:** 3 steps, with all state held in the parent `SignupForm`

## Run locally

```bash
git clone https://github.com/Joykoech/week-4-day-2-assignment-.git
cd week-4-day-2-assignment-
npm install
npm run dev
```

Make sure you run these commands from the folder that contains `package.json` (if you downloaded a zip, `cd` into the inner `week-4-day-2-assignment` folder first).

Other available scripts:

- `npm run build` — build for production
- `npm run preview` — preview the production build
- `npm run lint` — run Oxlint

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
