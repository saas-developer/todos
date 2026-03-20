import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AddTodoForm } from '../components/AddTodoForm';

describe('AddTodoForm', () => {
  it('renders input and button', () => {
    render(<AddTodoForm onAdd={jest.fn()} />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument();
  });

  it('button is disabled when input is empty', () => {
    render(<AddTodoForm onAdd={jest.fn()} />);
    expect(screen.getByRole('button', { name: /add/i })).toBeDisabled();
  });

  it('enables button when input has text', async () => {
    render(<AddTodoForm onAdd={jest.fn()} />);
    await userEvent.type(screen.getByRole('textbox'), 'Hello');
    expect(screen.getByRole('button', { name: /add/i })).toBeEnabled();
  });

  it('calls onAdd with trimmed value and clears input', async () => {
    const onAdd = jest.fn().mockResolvedValue(undefined);
    render(<AddTodoForm onAdd={onAdd} />);
    await userEvent.type(screen.getByRole('textbox'), '  My task  ');
    await userEvent.click(screen.getByRole('button', { name: /add/i }));
    expect(onAdd).toHaveBeenCalledWith('My task');
    expect(screen.getByRole('textbox')).toHaveValue('');
  });

  it('does not call onAdd when input is only whitespace', async () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);
    await userEvent.type(screen.getByRole('textbox'), '   ');
    await userEvent.click(screen.getByRole('button', { name: /add/i }));
    expect(onAdd).not.toHaveBeenCalled();
  });
});
