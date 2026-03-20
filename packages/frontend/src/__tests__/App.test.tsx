import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../App';
import * as api from '../api/todosApi';
import { Todo } from '../types/todo';

jest.mock('../api/todosApi');
const mockApi = api as jest.Mocked<typeof api>;

const makeTodo = (id: string, title: string, completed = false): Todo => ({
  id,
  title,
  completed,
  createdAt: new Date().toISOString(),
});

beforeEach(() => {
  jest.resetAllMocks();
  mockApi.fetchTodos.mockResolvedValue([]);
});

describe('App', () => {
  it('shows heading', async () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /todos/i })).toBeInTheDocument();
    await waitFor(() => expect(mockApi.fetchTodos).toHaveBeenCalled());
  });

  it('shows empty state after loading', async () => {
    render(<App />);
    await waitFor(() => screen.getByText(/no todos yet/i));
  });

  it('renders loaded todos', async () => {
    mockApi.fetchTodos.mockResolvedValue([makeTodo('1', 'Buy milk')]);
    render(<App />);
    await waitFor(() => screen.getByText('Buy milk'));
  });

  it('adds a todo', async () => {
    const newTodo = makeTodo('2', 'New task');
    mockApi.createTodo.mockResolvedValue(newTodo);
    render(<App />);
    await waitFor(() => screen.getByText(/no todos yet/i));

    await userEvent.type(screen.getByRole('textbox'), 'New task');
    await userEvent.click(screen.getByRole('button', { name: /add/i }));

    await waitFor(() => screen.getByText('New task'));
    expect(mockApi.createTodo).toHaveBeenCalledWith('New task');
  });

  it('toggles a todo', async () => {
    const todo = makeTodo('1', 'Task');
    const toggled = { ...todo, completed: true };
    mockApi.fetchTodos.mockResolvedValue([todo]);
    mockApi.toggleTodo.mockResolvedValue(toggled);
    render(<App />);

    await waitFor(() => screen.getByText('Task'));
    await userEvent.click(screen.getByRole('checkbox'));

    expect(mockApi.toggleTodo).toHaveBeenCalledWith('1');
  });

  it('deletes a todo', async () => {
    const todo = makeTodo('1', 'Task');
    mockApi.fetchTodos.mockResolvedValue([todo]);
    mockApi.deleteTodo.mockResolvedValue(undefined);
    render(<App />);

    await waitFor(() => screen.getByText('Task'));
    await userEvent.click(screen.getByRole('button', { name: /delete/i }));

    expect(mockApi.deleteTodo).toHaveBeenCalledWith('1');
    await waitFor(() => screen.getByText(/no todos yet/i));
  });
});
