import { useState, FormEvent } from 'react';
import styled from 'styled-components';

interface Props {
  onAdd: (title: string) => Promise<void>;
}

const Form = styled.form`
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
`;

const Input = styled.input`
  flex: 1;
  padding: 10px 14px;
  font-size: 16px;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;

  &:focus {
    border-color: #4a90e2;
  }
`;

const Button = styled.button`
  padding: 10px 20px;
  font-size: 16px;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: #357abd;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export function AddTodoForm({ onAdd }: Props) {
  const [value, setValue] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const title = value.trim();
    if (!title) return;
    setSubmitting(true);
    try {
      await onAdd(title);
      setValue('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="What needs to be done?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={submitting}
        aria-label="New todo title"
      />
      <Button type="submit" disabled={submitting || !value.trim()}>
        Add
      </Button>
    </Form>
  );
}
