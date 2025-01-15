import { IHashService } from "./hash.service.interface";
import bcrypt from "bcrypt";

export class BcryptHashService implements IHashService {
  constructor(private readonly saltRounds: number = 10) {}

  async hash(password: string): Promise<string> {
    return bcrypt.hash(password, this.saltRounds);
  }

  async compare(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}
