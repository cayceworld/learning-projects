export class User {
  constructor(
    readonly id: string,
    readonly username: string,
    readonly password: string,
    readonly usernameColor: string
  ) {}
}

export type PublicUser = Omit<User, "password">;
