import { render, screen } from '@testing-library/react';
import { TodoList } from '../components/TodoList';
import { Todo } from '../types/todo';

const todos: Todo[] = [
  { id: '1', title: 'First', completed: false, createdAt: new Date().toISOString() },
  { id: '2', title: 'Second', completed: true, createdAt: new Date().toISOString() },
];

describe('TodoList', () => {
  it('shows empty message when no todos', () => {
    render(<TodoList todos={[]} onToggle={jest.fn()} onDelete={jest.fn()} />);
    expect(screen.getByText(/no todos yet/i)).toBeInTheDocument();
  });

  it('renders all todos', () => {
    render(<TodoList todos={todos} onToggle={jest.fn()} onDelete={jest.fn()} />);
    expect(screen.getByText('First')).toBeInTheDocument();
    expect(screen.getByText('Second')).toBeInTheDocument();
  });

  it('renders correct number of items', () => {
    render(<TodoList todos={todos} onToggle={jest.fn()} onDelete={jest.fn()} />);
    expect(screen.getAllByRole('checkbox')).toHaveLength(2);
  });
});
