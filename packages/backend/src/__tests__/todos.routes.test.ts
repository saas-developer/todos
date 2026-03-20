import request from 'supertest';
import { createApp } from '../app';
import { reset } from '../store/todosStore';

const app = createApp();

beforeEach(() => {
  reset();
  process.env.NODE_ENV = 'test';
});

describe('GET /api/todos', () => {
  it('returns empty array', async () => {
    const res = await request(app).get('/api/todos');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('returns todos after adding', async () => {
    await request(app).post('/api/todos').send({ title: 'Test' });
    const res = await request(app).get('/api/todos');
    expect(res.body).toHaveLength(1);
    expect(res.body[0].title).toBe('Test');
  });
});

describe('POST /api/todos', () => {
  it('creates a new todo', async () => {
    const res = await request(app).post('/api/todos').send({ title: 'New task' });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('New task');
    expect(res.body.completed).toBe(false);
    expect(res.body.id).toBeTruthy();
  });

  it('returns 400 when title is missing', async () => {
    const res = await request(app).post('/api/todos').send({});
    expect(res.status).toBe(400);
  });

  it('returns 400 when title is empty string', async () => {
    const res = await request(app).post('/api/todos').send({ title: '   ' });
    expect(res.status).toBe(400);
  });
});

describe('PATCH /api/todos/:id/toggle', () => {
  it('toggles a todo', async () => {
    const created = await request(app).post('/api/todos').send({ title: 'Task' });
    const id = created.body.id;
    const res = await request(app).patch(`/api/todos/${id}/toggle`);
    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(true);
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).patch('/api/todos/nonexistent/toggle');
    expect(res.status).toBe(404);
  });
});

describe('DELETE /api/todos/:id', () => {
  it('deletes a todo', async () => {
    const created = await request(app).post('/api/todos').send({ title: 'Task' });
    const id = created.body.id;
    const res = await request(app).delete(`/api/todos/${id}`);
    expect(res.status).toBe(204);
    const list = await request(app).get('/api/todos');
    expect(list.body).toHaveLength(0);
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).delete('/api/todos/nonexistent');
    expect(res.status).toBe(404);
  });
});

describe('DELETE /api/todos (reset, test-only)', () => {
  it('clears all todos in test env', async () => {
    await request(app).post('/api/todos').send({ title: 'A' });
    await request(app).post('/api/todos').send({ title: 'B' });
    const res = await request(app).delete('/api/todos/all');
    expect(res.status).toBe(204);
    const list = await request(app).get('/api/todos');
    expect(list.body).toHaveLength(0);
  });

  it('returns 403 in non-test env', async () => {
    process.env.NODE_ENV = 'production';
    const res = await request(app).delete('/api/todos/all');
    expect(res.status).toBe(403);
  });
});
