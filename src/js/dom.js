import { format } from "date-fns";

export function renderProjects({ projects, activeProjectId, onSelect, onDelete }) {
  const list = document.getElementById("projectList");
  list.innerHTML = "";

  projects.forEach(p => {
    const li = document.createElement("li");
    li.className = "project-item" + (p.id === activeProjectId ? " active" : "");

    const name = document.createElement("span");
    name.textContent = p.name;

    // delete button
    const del = document.createElement("button");
    del.type = "button";
    del.className = "icon-btn";
    del.textContent = "🗑";
    del.title = "Delete project";

    li.addEventListener("click", () => onSelect(p.id));

    del.addEventListener("click", (e) => {
      e.stopPropagation();
      onDelete(p.id);
    });

    li.append(name, del);
    list.appendChild(li);
  });
}

export function renderTodos({ project, onEdit, onDelete }) {
  const title = document.getElementById("activeProjectTitle");
  const list = document.getElementById("todoList");

  if (!project) {
    title.textContent = "No Project";
    list.innerHTML = "";
    return;
  }

  title.textContent = project.name;
  list.innerHTML = "";

  project.todos.forEach(todo => {
    const li = document.createElement("li");
    li.className = "todo-card";

    const top = document.createElement("div");
    top.className = "todo-top";

    const left = document.createElement("div");

    const t = document.createElement("div");
    t.className = "todo-title";
    t.textContent = todo.title;

    const meta = document.createElement("div");
    meta.className = "todo-meta";
    meta.textContent = `Due: ${niceDate(todo.dueDate)}`;

    left.append(t, meta);

    const badge = document.createElement("span");
    badge.className = `badge ${todo.priority}`;
    badge.textContent = todo.priority.toUpperCase();

    top.append(left, badge);

    const desc = document.createElement("div");
    desc.className = "todo-meta";
    desc.style.marginTop = "8px";
    desc.textContent = todo.description;

    const actions = document.createElement("div");
    actions.className = "todo-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => onEdit(todo.id));

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => onDelete(todo.id));

    actions.append(editBtn, delBtn);

    li.append(top, desc, actions);
    list.appendChild(li);
  });
}

function niceDate(yyyyMmDd) {
  try {
    const [y, m, d] = yyyyMmDd.split("-").map(Number);
    return format(new Date(y, m - 1, d), "MMM dd, yyyy");
  } catch {
    return yyyyMmDd;
  }
}

export function openDialog(id) {
  document.getElementById(id).showModal();
}

export function closeDialog(id) {
  document.getElementById(id).close();
}
