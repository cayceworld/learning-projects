import { randomUUID } from "node:crypto";

import { IUsersRepository } from "./user.repository.interface";
import { User } from "../../express-app/resources/auth/user.entity";
import { CreateUserDto } from "../../express-app/resources/auth/dto/create-user.dto";
import { UpdateUserDto } from "../../express-app/resources/auth/dto/update-user.dto";

export class UsersMockRepository implements IUsersRepository {
  // Temporary in-memory database
  private users: User[];

  // Use this test users to sign in
  constructor() {
    this.users = [
      {
        id: "111",
        username: "superabobus",
        password:
          "$2a$10$GRUqccC5raNpxoZYU.XVAeeDRXhgdDZlNJvOGtgPj9Edeuec7F/Ta", // 12345678
        usernameColor: "#dd8506"
      },
      {
        id: "222",
        username: "sanya1337",
        password:
          "$2a$10$GRUqccC5raNpxoZYU.XVAeeDRXhgdDZlNJvOGtgPj9Edeuec7F/Ta", // 12345678
        usernameColor: "#bd6699"
      }
    ];
  }

  async saveOne(createUserDto: CreateUserDto): Promise<User> {
    const id = randomUUID({ disableEntropyCache: true });

    const user = new User(
      id,
      createUserDto.username,
      createUserDto.password,
      "#000000"
    );
    this.users.push(user);

    return user;
  }

  async findOne(params: Partial<User>) {
    return (
      this.users.find((user) => {
        for (const [param, value] of Object.entries(params)) {
          if ((user as any)[param] !== value) {
            return false;
          }
        }

        return true;
      }) ?? null
    );
  }

  async findOneById(id: string): Promise<User | null> {
    const user = this.users.find((user) => user.id === id);
    if (!user) return null;

    return user;
  }

  async findOneByUsername(username: string): Promise<User | null> {
    const user = this.users.find((user) => user.username === username);
    if (!user) return null;

    return user;
  }

  async findOneByRefreshToken(username: string): Promise<User | null> {
    const user = this.users.find((user) => user.username === username);
    if (!user) return null;

    return user;
  }

  async updateOneById(
    id: string,
    updateUserDto: UpdateUserDto
  ): Promise<User | null> {
    const userIndex = this.users.findIndex((user) => user.id === id);

    if (userIndex === -1) return null;

    this.users[userIndex] = {
      ...this.users[userIndex],
      ...updateUserDto
    };

    return this.users[userIndex];
  }
}
