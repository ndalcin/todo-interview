# To-Do List — Interview Exercise

## Node Version
Requires Node 18+. If you use nvm: `nvm use`

## Setup
```bash
npm run install:all
```

## Run
```bash
npm run dev
```

- API: `http://localhost:3001`
- App: `http://localhost:5173`

> In-memory store only — data resets on server restart.

---

## 📋 Product Requirements

### Overview

Build a simple **To-Do List web application** with a REST API backend and a React frontend. The goal is a working, end-to-end feature — not a polished product. Focus on clean architecture, good decisions, and a fully connected loop.

You are free to use AI tools to accelerate your work. We're interested in how you direct those tools, evaluate their output, and make architectural decisions along the way.

---

### Tech Stack

- **Backend:** Node.js with Express (or another framework of your choice)
- **Frontend:** React
- **Data persistence:** In-memory store is fine — no database required
- **Styling:** Keep it minimal; functionality over aesthetics

> If you strongly prefer a different stack, just flag it and we'll align quickly.

---

### Backend (API)

Your API should expose the following endpoints:

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/todos` | Return all to-do items |
| `POST` | `/api/todos` | Create a new to-do item |
| `PATCH` | `/api/todos/:id` | Update a to-do item (e.g. toggle complete, edit title) |
| `DELETE` | `/api/todos/:id` | Delete a to-do item |

Each to-do item should have at minimum:

```json
{
  "id": "uuid-or-incremented-int",
  "title": "Buy groceries",
  "completed": false,
  "createdAt": "2025-06-12T10:00:00Z"
}
```

**Validation:**
- `title` must be a non-empty string; return a `400` with a descriptive error message if not
- Requests to non-existent IDs should return `404`

---

### Frontend (UI)

Build a single-page UI that:

1. **Displays** the current list of to-do items fetched from the API on load
2. **Adds** a new item via a text input and submit button
3. **Toggles** an item's `completed` state (e.g. a checkbox or strike-through on click)
4. **Deletes** an item with a delete button/action per row
5. **Reflects state changes immediately** after each mutating action

**Edge cases to handle:**
- Show a **loading indicator** while fetching data
- Show an **error state** if the API call fails
- Prevent submitting an **empty to-do** from the UI
- If the list is empty, show a friendly **empty state** message (e.g. "Nothing to do yet!")

---

### Out of Scope

The following are **not** required:

- User authentication or sessions
- Persistent storage
- Due dates, priorities, or categories
- Drag-and-drop reordering
- Unit or integration tests *(though mentioning where you'd add them is a plus)*
- Mobile responsiveness

---

### Suggested Approach

| Time | Focus |
|------|-------|
| 0:00 – 0:10 | Read requirements, ask clarifying questions, plan your approach |
| 0:10 – 0:25 | Stand up the backend API with all four endpoints + basic validation |
| 0:25 – 0:40 | Build the frontend: fetch data, render list, wire up add/toggle/delete |
| 0:40 – 0:45 | End-to-end test: confirm UI mutations correctly update backend state |

---

*Good luck — and remember, we're your collaborators today, not just evaluators. Feel free to think out loud.*