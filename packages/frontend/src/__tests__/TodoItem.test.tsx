import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoItem } from '../components/TodoItem';
import { Todo } from '../types/todo';

const todo: Todo = {
  id: '1',
  title: 'Test todo',
  completed: false,
  createdAt: new Date().toISOString(),
};

const completedTodo: Todo = { ...todo, completed: true };

describe('TodoItem', () => {
  it('renders todo title', () => {
    render(<TodoItem todo={todo} onToggle={jest.fn()} onDelete={jest.fn()} />);
    expect(screen.getByText('Test todo')).toBeInTheDocument();
  });

  it('checkbox is unchecked for incomplete todo', () => {
    render(<TodoItem todo={todo} onToggle={jest.fn()} onDelete={jest.fn()} />);
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  it('checkbox is checked for completed todo', () => {
    render(<TodoItem todo={completedTodo} onToggle={jest.fn()} onDelete={jest.fn()} />);
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('calls onToggle when checkbox is clicked', async () => {
    const onToggle = jest.fn().mockResolvedValue(undefined);
    render(<TodoItem todo={todo} onToggle={onToggle} onDelete={jest.fn()} />);
    await userEvent.click(screen.getByRole('checkbox'));
    expect(onToggle).toHaveBeenCalledWith('1');
  });

  it('calls onDelete when delete button is clicked', async () => {
    const onDelete = jest.fn().mockResolvedValue(undefined);
    render(<TodoItem todo={todo} onToggle={jest.fn()} onDelete={onDelete} />);
    await userEvent.click(screen.getByRole('button', { name: /delete/i }));
    expect(onDelete).toHaveBeenCalledWith('1');
  });
});
