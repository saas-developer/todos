import styled from 'styled-components';
import { Todo } from '../types/todo';

interface Props {
  todo: Todo;
  onToggle: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: white;
  border-radius: 6px;
  border: 1px solid #eee;
`;

const Title = styled.span<{ $completed: boolean }>`
  flex: 1;
  font-size: 16px;
  text-decoration: ${({ $completed }) => ($completed ? 'line-through' : 'none')};
  color: ${({ $completed }) => ($completed ? '#aaa' : 'inherit')};
`;

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
`;

const DeleteButton = styled.button`
  background: none;
  border: none;
  color: #e74c3c;
  font-size: 18px;
  cursor: pointer;
  padding: 0 4px;
  line-height: 1;

  &:hover {
    color: #c0392b;
  }
`;

export function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <Item>
      <Checkbox
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Mark "${todo.title}" as ${todo.completed ? 'incomplete' : 'complete'}`}
      />
      <Title $completed={todo.completed}>{todo.title}</Title>
      <DeleteButton
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete "${todo.title}"`}
      >
        &times;
      </DeleteButton>
    </Item>
  );
}
