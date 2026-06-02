import { Hono } from 'hono'

type Bindings = {
  hono_todo_db: D1Database;
};

const app = new Hono<{ Bindings: Bindings }>();


app.get('/todos', async (c) => {
  try {
    let { results } = await c.env.hono_todo_db
      .prepare("SELECT * FROM todos")
      .run();

    return c.json(results)
  } catch (e) {
    return c.json({ err: "Failed to query todo" }, 500);
  }
})

app.get('/todos/:id', async (c) => {
  const id = c.req.param('id');
  try {
    let { results } = await c.env.hono_todo_db
      .prepare("SELECT * FROM todos WHERE id = ?")
      .bind(id)
      .run();
    return c.json(results);
  } catch (e) {
    return c.text("Failed to query todo by id", 500);
  }
})
export default app

