import { useState, useEffect, useCallback } from 'react';
import { Todo } from '../types/todo';
import * as api from '../api/todosApi';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.fetchTodos();
      setTodos(data);
    } catch {
      setError('Failed to load todos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const addTodo = useCallback(async (title: string) => {
    const todo = await api.createTodo(title);
    setTodos((prev) => [...prev, todo]);
  }, []);

  const addTodoV2 = async (title) => {
    const newTodo = await api.createTodo(title);
    setTodos([...todos, newTodo]);
  }

  const toggleTodo = useCallback(async (id: string) => {
    const updated = await api.toggleTodo(id);
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }, []);

  const removeTodo = useCallback(async (id: string) => {
    await api.deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { todos, loading, error, addTodo, toggleTodo, removeTodo };
}
