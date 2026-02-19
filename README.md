Perfect — here’s a clean, professional **README.md** you can copy-paste directly into your project.

---

# 📝 Advanced Todo List

A modular, multi-project Todo application built using **JavaScript (ES6 Modules)**, **Webpack**, **Babel**, and **localStorage**.

This app allows users to create multiple projects, add/edit/delete todos, and persist data across page refreshes.

---

## 🚀 Features

* 📁 Multiple Projects
* ➕ Add / ✏️ Edit / 🗑 Delete Todos
* 🗑 Delete Projects (with safety: cannot delete the last project)
* 📅 Due date formatting using **date-fns**
* 💾 Data persistence with **localStorage**
* 🎨 Responsive pastel UI design
* ⚙️ Modular JavaScript architecture
* 📦 Webpack bundling

---

## 🏗 Project Architecture

The application follows a modular structure:

```
src/
 ├── css/
 │    └── style.css
 ├── js/
 │    ├── index.js        (Controller / App Brain)
 │    ├── dom.js          (UI Rendering)
 │    ├── storage.js      (Persistence Layer)
 │    ├── project.js      (Project Model)
 │    └── todo.js         (Todo Model)
 └── index.html
```

### 🔹 index.js (Controller)

* Holds the main `state`
* Handles user interactions
* Connects UI to data logic
* Saves to localStorage
* Triggers re-rendering

### 🔹 dom.js (View Layer)

* Dynamically creates project and todo elements
* Handles dialog open/close
* Sends callbacks back to the controller

### 🔹 project.js / todo.js (Models)

* Define application data structure
* Provide methods like:

  * `addTodo()`
  * `deleteTodo()`
  * `getTodo()`
  * `update()`

### 🔹 storage.js (Persistence)

* Saves state to localStorage
* Loads state on startup

---

## 🔄 Application Flow

Every user action follows the same pattern:

```
User Action
   ↓
Update State
   ↓
Persist to localStorage
   ↓
Re-render UI
```

This keeps the application predictable and consistent.

---

## ⚙️ Build Setup

This project uses:

* **Webpack** (module bundling)
* **Babel** (ES6 transpiling)
* **css-loader + style-loader** (CSS imports in JS)
* **HtmlWebpackPlugin** (auto inject bundle.js)

### Install dependencies

```bash
npm install
```

### Development mode

```bash
npm run dev
```

### Production build

```bash
npm run build
```

Output files are generated inside:

```
dist/
```

Open:

```
dist/index.html
```

to run the app.

---

## 🧠 Key Concepts Used

* Object-Oriented Programming (Classes)
* State Management
* Event Handling
* DOM Manipulation
* LocalStorage Persistence
* Responsive CSS Design
* Modular Project Structure

---

## 💡 What I Learned

* How to structure a real-world modular JavaScript application
* How to separate logic, UI, and data
* How to bundle modules using Webpack
* How to persist application state
* How to maintain clean architecture and re-render logic

---

## 📌 Future Improvements (Optional)

* Sorting by due date / priority
* Drag & drop todos
* Light/Dark theme toggle
* Animations
* Advanced filtering

---

## 👩‍💻 Author

Built as part of a Front-End Bootcamp project to practice modular JavaScript architecture and Webpack configuration.

 
 