import styled from 'styled-components';
import { useTodos } from './hooks/useTodos';
import { AddTodoForm } from './components/AddTodoForm';
import { TodoList } from './components/TodoList';

const Container = styled.main`
  max-width: 600px;
  margin: 48px auto;
  padding: 0 16px;
`;

const Heading = styled.h1`
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 24px;
  text-align: center;
  color: #4a90e2;
`;

const ErrorMsg = styled.p`
  color: #e74c3c;
  text-align: center;
  padding: 12px;
`;

export function App() {
  const { todos, loading, error, addTodo, toggleTodo, removeTodo } = useTodos();

  return (
    <Container>
      <Heading>TodosV2</Heading>
      <AddTodoForm onAdd={addTodo} />
      {error && <ErrorMsg>{error}</ErrorMsg>}
      {loading ? (
        <p style={{ textAlign: 'center', color: '#aaa' }}>Loading...</p>
      ) : (
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={removeTodo} />
      )}
    </Container>
  );
}
