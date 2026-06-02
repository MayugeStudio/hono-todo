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

app.post('/todos', async (c) => {
  try {
    const { name, deadline } = await c.req.json() as {
      name: string,
      deadline: string,
    };

    console.log(name);
    console.log(deadline);

    if (name.length === 0) {
      return c.text("Invalid name of todo", 400);
    }

    const parsedDeadline = new Date(deadline);
    if (isNaN(parsedDeadline.getTime())) {
      return c.text('Invalid deadline of todo', 400)
    }

    const formattedDeadline = parsedDeadline.toISOString().replace('T', ' ').replace('.000Z', '');

    let { results } = await c.env.hono_todo_db
      .prepare("INSERT INTO todos (name, deadline) VALUES (?, ?)")
      .bind(name, formattedDeadline)
      .run();
    return c.json(results);
  } catch (e) {
    return c.text("Failed to create new todo", 500);
  }
});

app.delete('/todos/:id', async (c) => {
  try {
    const id = c.req.param("id");
    let { meta } = await c.env.hono_todo_db
      .prepare("DELETE FROM todos WHERE id = ?")
      .bind(id)
      .run();
    if (meta.changes === 0) {
      return c.text("Todo not found", 404);
    }
    return c.text("Deleted", 200);
  } catch (e) {
    return c.text("Failed to delete todo")
  }
});

app.put('/todos/:id', async(c) => {
  try {
    const id = c.req.param("id");
    const { name, deadline } = await c.req.json() as {
      name: string,
      deadline: string,
    };

    if (name == null && deadline == null) {
      return c.text("Invalid request", 400);
    }

    const parsedDeadline = new Date(deadline);
    if (isNaN(parsedDeadline.getTime())) {
      return c.text('Invalid deadline of todo', 400)
    }
    const formattedDeadline = parsedDeadline.toISOString().replace('T', ' ').replace('.000Z', '');

    let { meta } = await c.env.hono_todo_db
      .prepare("UPDATE todos SET name = ?, deadline = ? WHERE id = ?")
      .bind(name, formattedDeadline, id)
      .run();
    if (meta.changes === 0) {
      return c.text("Todo not found", 404);
    }
    return c.text("Updated", 200);
  } catch (e) {
  }
});



export default app

