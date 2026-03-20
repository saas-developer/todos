import { Router, Request, Response } from 'express';
import { getTodos, addTodo, toggleTodo, deleteTodo, reset } from '../store/todosStore';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json(getTodos());
});

router.post('/', (req: Request, res: Response) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string' || !title.trim()) {
    res.status(400).json({ error: 'title is required' });
    return;
  }
  const todo = addTodo(title.trim());
  res.status(201).json(todo);
});

router.patch('/:id/toggle', (req: Request, res: Response) => {
  const todo = toggleTodo(req.params.id);
  if (!todo) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }
  res.json(todo);
});

router.delete('/:id', (req: Request, res: Response) => {
  if (req.params.id === 'all') {
    if (process.env.NODE_ENV !== 'test') {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }
    reset();
    res.status(204).send();
    return;
  }
  const deleted = deleteTodo(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }
  res.status(204).send();
});

export default router;
