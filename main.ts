import { Status, Priority, Todo, User } from './types';

const user: User = {
  name: 'Джон',
  status: Status.Pending,
  todos: [],

  changeStatus(newStatus: Status): void {
    this.status = newStatus;
    console.log('Статус изменен: ' + this.status);
  },

  addTodo(todo: string, priority: Priority = Priority.Medium): void {
    const newTodo: Todo = {
      todo: todo,
      priority: priority
    };
    this.todos.push(newTodo);
  },

  displayTodos(): void {
    console.log('\n--- Все задачи (' + this.name + ') ---');
    for (let i = 0; i < this.todos.length; i++) {
      const item = this.todos[i];
      console.log(`- ${item.todo} (Приоритет: ${item.priority})`);
    }
  },

  displayActiveTodos(): void {
    console.log('\n--- Важные задачи ---');
    for (let i = 0; i < this.todos.length; i++) {
      const item = this.todos[i];
      if (item.priority === Priority.High) {
        console.log('[!] ' + item.todo);
      }
    }
  }
};

user.changeStatus(Status.Active);

user.addTodo('принять поставку', Priority.High);
user.addTodo('провести инвентаризацию', Priority.High);
user.addTodo('собрать заказы по спискам', Priority.Medium);
user.addTodo('выбросить мусор', Priority.Low);

user.displayTodos();
user.displayActiveTodos();

user.changeStatus(Status.Inactive);