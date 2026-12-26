# Self-DSA — DSA Learning & Interview Preparation Platform

A full-stack **MERN + TypeScript + Tailwind CSS** web application designed to help you learn core DSA patterns step by step, compare **brute-force vs optimized** solutions in **C++, Java, and Python**, save your own code and notes, add custom questions, and stay consistent with an **adaptive daily practice planner** and **spaced-repetition revisions**.

## Features
- **16 Core DSA Topics & Patterns:** Arrays, Strings, HashMap, HashSet, Two Pointers, Sliding Window, Linked List, Stack, Queue, Binary Search, Sorting, Recursion, Trees, Graphs, Greedy, and Dynamic Programming.
- **48 Curated Easy & Medium Interview Questions** from LeetCode & GeeksforGeeks (idempotently seeded into MongoDB).
- **Per-Question Study Workspace:** Complete problem statement, constraints, examples, brute-force & optimized explanations, time & space complexities, **C++ / Java / Python** language switcher, editable **personal code pad**, **personal notes**, status selector, and practice timer.
- **Custom Questions:** Add, edit, and delete your own questions with full brute-force & optimized solutions in C++, Java, and Python.
- **Progress Dashboard:** Total, solved, pending, attempted, needs revision, difficulty split, topic-wise mastery across all 16 topics, 7-day bar chart, streaks, and revision alerts.
- **Daily Practice Planner:** Auto-generates **3–5 questions daily** (configurable), balancing new patterns from your weekly schedule, retry items, and overdue revisions. Includes daily target, completed/remaining counts, stopwatch time tracking, daily streaks, customizable 7-day weekly schedule, and revision reminders (3 → 7 → 14 → 30 day intervals).
- **Filters & Search:** Filter by `Easy`, `Medium`, `Solved`, `Attempted`, `Needs Revision`, `Unsolved`, Topic, Source (`LeetCode` / `GeeksforGeeks` / `Custom`), and keyword search.
- **Dark / Light Theme:** Built-in theme toggle persisted in `localStorage`.

---

## Tech Stack
- **Frontend:** React 18, TypeScript, Tailwind CSS, Vite, React Router, Recharts, Lucide Icons
- **Backend:** Node.js, Express.js, TypeScript, Zod validation
- **Database:** MongoDB + Mongoose

---

## Getting Started

### 1. Configure MongoDB
Update `server/.env` (created from `server/.env.example`):

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/self-dsa
CLIENT_ORIGIN=http://localhost:5173
AUTO_SEED=true
```

- **Local MongoDB:** Start your local `mongod` service.
- **MongoDB Atlas:** Replace `MONGODB_URI` with your Atlas connection string (`mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/self-dsa`).

### 2. Install Dependencies
```bash
npm run install:all
```

### 3. Seed the 48 Curated Questions (Optional — `AUTO_SEED=true` runs this automatically on server startup)
```bash
npm run seed
```
To refresh the reference question bank without overwriting your notes, code, or progress:
```bash
npm --prefix server run seed -- --update
```

### 4. Run in Development
Open two terminals:
```bash
# Terminal 1 — Backend API (http://localhost:5000)
npm run dev:server

# Terminal 2 — Frontend App (http://localhost:5173)
npm run dev:client
```

### 5. Production Build
```bash
npm run build
npm run start
```
