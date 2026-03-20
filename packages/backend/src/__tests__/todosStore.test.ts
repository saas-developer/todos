import { getTodos, addTodo, toggleTodo, deleteTodo, reset } from '../store/todosStore';

beforeEach(() => {
  reset();
});

describe('getTodos', () => {
  it('returns empty array initially', () => {
    expect(getTodos()).toEqual([]);
  });

  it('returns all added todos', () => {
    addTodo('First');
    addTodo('Second');
    expect(getTodos()).toHaveLength(2);
  });
});

describe('addTodo', () => {
  it('creates a todo with the given title', () => {
    const todo = addTodo('Buy milk');
    expect(todo.title).toBe('Buy milk');
    expect(todo.completed).toBe(false);
    expect(todo.id).toBeTruthy();
    expect(todo.createdAt).toBeTruthy();
  });

  it('stores the todo in the list', () => {
    addTodo('Task');
    expect(getTodos()).toHaveLength(1);
  });
});

describe('toggleTodo', () => {
  it('toggles completed to true', () => {
    const todo = addTodo('Task');
    const updated = toggleTodo(todo.id);
    expect(updated?.completed).toBe(true);
  });

  it('toggles completed back to false', () => {
    const todo = addTodo('Task');
    toggleTodo(todo.id);
    const updated = toggleTodo(todo.id);
    expect(updated?.completed).toBe(false);
  });

  it('returns null for unknown id', () => {
    expect(toggleTodo('nonexistent')).toBeNull();
  });
});

describe('deleteTodo', () => {
  it('removes the todo and returns true', () => {
    const todo = addTodo('Task');
    expect(deleteTodo(todo.id)).toBe(true);
    expect(getTodos()).toHaveLength(0);
  });

  it('returns false for unknown id', () => {
    expect(deleteTodo('nonexistent')).toBe(false);
  });
});

describe('reset', () => {
  it('clears all todos', () => {
    addTodo('A');
    addTodo('B');
    reset();
    expect(getTodos()).toEqual([]);
  });
});
