import styled from 'styled-components';
import { Todo } from '../types/todo';
import { TodoItem } from './TodoItem';

interface Props {
  todos: Todo[];
  onToggle: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const List = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Empty = styled.p`
  text-align: center;
  color: #aaa;
  font-size: 16px;
  padding: 24px 0;
`;

export function TodoList({ todos, onToggle, onDelete }: Props) {
  if (todos.length === 0) {
    return <Empty>No todos yet. Add one above!</Empty>;
  }

  return (
    <List>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </List>
  );
}
