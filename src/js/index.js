import "../css/style.css";

import { createProject, Project } from "./project";
import { createTodo, Todo } from "./todo";
import { saveState, loadState } from "./storage";
import { renderProjects, renderTodos, openDialog, closeDialog } from "./dom";

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

let state = {
  projects: [],
  activeProjectId: null,
};

function getActiveProject() {
  return state.projects.find(p => p.id === state.activeProjectId) || null;
}

/* ---------- localStorage ---------- */
function persist() {
  const plain = {
    activeProjectId: state.activeProjectId,
    projects: state.projects.map(p => ({
      id: p.id,
      name: p.name,
      todos: p.todos.map(t => ({
        id: t.id,
        title: t.title,
        description: t.description,
        dueDate: t.dueDate,
        priority: t.priority,
      })),
    })),
  };
  saveState(plain);
}

function hydrate(saved) {
  state = {
    activeProjectId: saved.activeProjectId,
    projects: saved.projects.map(p => new Project({
      id: p.id,
      name: p.name,
      todos: p.todos.map(t => new Todo(t)),
    })),
  };
}

/* ---------- init default ---------- */
function ensureDefaultProject() {
  if (state.projects.length === 0) {
    const p = createProject({ id: uid(), name: "Default Project", todos: [] });
    state.projects.push(p);
    state.activeProjectId = p.id;

    const sample = createTodo({
      id: uid(),
      title: "First Todo",
      description: "This is a sample todo.",
      dueDate: "2026-02-20",
      priority: "medium",
    });
    p.addTodo(sample);

    persist();
  }

  if (!state.activeProjectId && state.projects.length > 0) {
    state.activeProjectId = state.projects[0].id;
    persist();
  }
}

/* ---------- render ---------- */
function render() {
  renderProjects({
    projects: state.projects,
    activeProjectId: state.activeProjectId,
    onSelect: (projectId) => {
      state.activeProjectId = projectId;
      persist();
      render();
    },
    onDelete: (projectId) => {
      // don’t allow deleting the last project
      if (state.projects.length === 1) return;

      state.projects = state.projects.filter(p => p.id !== projectId);

      if (state.activeProjectId === projectId) {
        state.activeProjectId = state.projects[0].id;
      }

      persist();
      render();
    }
  });

  renderTodos({
    project: getActiveProject(),
    onEdit: (todoId) => openTodoForEdit(todoId),
    onDelete: (todoId) => {
      const p = getActiveProject();
      if (!p) return;
      p.deleteTodo(todoId);
      persist();
      render();
    }
  });
}

/* =========================
   UI: Project Dialog
========================= */
const newProjectBtn = document.getElementById("newProjectBtn");
const projectForm = document.getElementById("projectForm");
const projectName = document.getElementById("projectName");

newProjectBtn.addEventListener("click", () => {
  projectName.value = "";
  openDialog("projectDialog");
});

projectForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = projectName.value.trim();
  if (!name) return;

  const p = createProject({ id: uid(), name, todos: [] });
  state.projects.push(p);
  state.activeProjectId = p.id;

  persist();
  closeDialog("projectDialog");
  render();
});

/* =========================
   UI: Todo Dialog (Create + Edit)
========================= */
const newTodoBtn = document.getElementById("newTodoBtn");
const todoForm = document.getElementById("todoForm");
const todoDialogTitle = document.getElementById("todoDialogTitle");

const todoIdEl = document.getElementById("todoId");
const todoTitle = document.getElementById("todoTitle");
const todoDesc = document.getElementById("todoDesc");
const todoDate = document.getElementById("todoDate");
const todoPriority = document.getElementById("todoPriority");

newTodoBtn.addEventListener("click", () => openTodoForCreate());

function openTodoForCreate() {
  todoDialogTitle.textContent = "New Todo";
  todoIdEl.value = "";
  todoTitle.value = "";
  todoDesc.value = "";
  todoDate.value = "";
  todoPriority.value = "medium";
  openDialog("todoDialog");
}

function openTodoForEdit(todoId) {
  const p = getActiveProject();
  if (!p) return;

  const t = p.getTodo(todoId);
  if (!t) return;

  todoDialogTitle.textContent = "Edit Todo";
  todoIdEl.value = t.id;
  todoTitle.value = t.title;
  todoDesc.value = t.description;
  todoDate.value = t.dueDate;
  todoPriority.value = t.priority;

  openDialog("todoDialog");
}

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const p = getActiveProject();
  if (!p) return;

  const fields = {
    title: todoTitle.value.trim(),
    description: todoDesc.value.trim(),
    dueDate: todoDate.value,
    priority: todoPriority.value,
  };

  if (!fields.title || !fields.description || !fields.dueDate) return;

  const editingId = todoIdEl.value;

  if (editingId) {
    const t = p.getTodo(editingId);
    if (t) t.update(fields);
  } else {
    const todo = createTodo({ id: uid(), ...fields });
    p.addTodo(todo);
  }

  persist();
  closeDialog("todoDialog");
  render();
});

/* ---------- start app ---------- */
(function init() {
  const saved = loadState();
  if (saved) hydrate(saved);
  ensureDefaultProject();
  render();
})();
