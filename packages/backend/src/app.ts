import express from 'express';
import cors from 'cors';
import todosRouter from './routes/todos';

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use('/api/todos', todosRouter);
  return app;
}
