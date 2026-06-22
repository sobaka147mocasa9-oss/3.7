export enum Status {
  Active = 'active',
  Inactive = 'inactive',
  Pending = 'pending'
}

export enum Priority {
  Low = 'low',
  Medium = 'medium',
  High = 'high'
}

export interface Todo {
  todo: string;
  priority: Priority;
}

export interface User {
  name: string;
  status: Status;
  todos: Todo[];
  changeStatus(newStatus: Status): void;
  addTodo(todo: string, priority?: Priority): void;
  displayTodos(): void;
  displayActiveTodos(): void;
}