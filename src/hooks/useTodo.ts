import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TodoItem } from '../types';

interface TodoStore {
  todos: TodoItem[];
  addTodo: (todo: TodoItem) => void;
  removeTodo: (id: string) => void;
  updateTodo: (id: string, updates: Partial<TodoItem>) => void;
  toggleTodo: (id: string) => void;
  getTodosByDate: (date: string) => TodoItem[];
}

export const useTodoStore = create<TodoStore>()(
  persist(
    (set, get) => ({
      todos: [],

      addTodo: (todo: TodoItem) => {
        set((state) => ({
          todos: [...state.todos, todo],
        }));
      },

      removeTodo: (id: string) => {
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      },

      updateTodo: (id: string, updates: Partial<TodoItem>) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, ...updates } : todo
          ),
        }));
      },

      toggleTodo: (id: string) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ),
        }));
      },

      getTodosByDate: (date: string) => {
        return get().todos.filter((todo) => todo.date === date);
      },
    }),
    {
      name: 'todo-storage',
    }
  )
);
