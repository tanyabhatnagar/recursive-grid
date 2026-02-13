# The Recursive Grid

Track A – Web Frontend (Next.js)

The Recursive Grid is an interactive logic-based grid game that I built using Next.js.  
Each cell in the grid reacts to clicks and can affect its neighbors based on special rules, creating chain reactions across the board.

---

## Tech Stack

- Next.js (React)
- Tailwind CSS / CSS Modules
- Deployed on Vercel

---

## About the Project

This project is based on a 3×3 grid where each cell holds a number.  
Clicking a cell increases its value and may trigger changes in neighboring cells depending on specific conditions.

The main goal of this project was to build a clean UI and handle edge cases safely while applying multiple rules without crashing the app.

---

## How It Works

### Grid Behavior

- The grid contains 9 cells (3×3).
- All cells start with the value **0**.
- Clicking a cell increases its value by **1**.

---

### Ripple Rules

After a cell is clicked:

- If its new value is divisible by **3**, the cell to its **right** is decreased by **1**.
- If its new value is divisible by **5**, the cell **below** it is increased by **2**.

If the cell is on the edge of the grid, the rule is skipped safely.

---

### Locked Cells

- When a cell reaches **15 or more**, it becomes locked.
- A locked cell:
  - Turns red
  - Cannot be clicked
  - Cannot be modified by neighboring cells

---

## Visual Rules

- Even values → Light gray background  
- Odd values → Navy blue background with white text  
- Locked values → Red background  
- Rounded corners and box shadow for a card-like effect

---

## Run Locally

```bash
npm install
npm run dev
