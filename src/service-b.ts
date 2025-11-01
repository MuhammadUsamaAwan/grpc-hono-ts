import { Hono } from 'hono';
import { createChannel, createClient } from 'nice-grpc';
import { UserServiceDefinition } from './generated/user';

const app = new Hono();

const channel = createChannel('localhost:50051');
const userClient = createClient(UserServiceDefinition, channel);

app.get('/:id', async (c) => {
  const userId = c.req.param('id');
  const response = await userClient.getUser({ userId });
  return c.json(response)
})

export default app