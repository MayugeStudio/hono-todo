import { Hono } from 'hono'

const app = new Hono()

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
    return c.json({ err: "Failed to query todo" }, 500)
  }
})

export default app

