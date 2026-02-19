export class Project {
  constructor({ id, name, todos = [] }) {
    this.id = id;
    this.name = name;
    this.todos = todos;
  }

  addTodo(todo) {
    this.todos.push(todo);
  }

  deleteTodo(todoId) {
    this.todos = this.todos.filter(t => t.id !== todoId);
  }

  getTodo(todoId) {
    return this.todos.find(t => t.id === todoId);
  }
}

export function createProject(data) {
  return new Project(data);
}
