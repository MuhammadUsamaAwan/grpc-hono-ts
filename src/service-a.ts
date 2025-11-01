import { createServer, type ServiceImplementation } from "nice-grpc";
import { UserServiceDefinition, GetUserRequest } from "./generated/user";

const users = new Map([
  ["1", { userId: "1", name: "Alice Johnson", email: "alice@example.com" }],
  ["2", { userId: "2", name: "Bob Smith", email: "bob@example.com" }],
  ["3", { userId: "3", name: "Charlie Brown", email: "charlie@example.com" }],
]);

const userServiceImpl: ServiceImplementation<typeof UserServiceDefinition> = {
  async getUser(request: GetUserRequest) {
    const user = users.get(request.userId);

    if (!user) {
      throw new Error(`User not found: ${request.userId}`);
    }

    return {
      userId: user.userId,
      name: user.name,
      email: user.email,
    };
  },
};

const server = createServer();
server.add(UserServiceDefinition, userServiceImpl);
await server.listen("0.0.0.0:50051");
console.log("🚀 [Service A] gRPC server listening on 0.0.0.0:50051");
