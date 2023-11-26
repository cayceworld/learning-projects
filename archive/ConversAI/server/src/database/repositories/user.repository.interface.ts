import { CreateUserDto } from "../../express-app/resources/auth/dto/create-user.dto";
import { UpdateUserDto } from "../../express-app/resources/auth/dto/update-user.dto";
import { User } from "../../express-app/resources/auth/user.entity";

export interface IUsersRepository {
  saveOne(createUserDto: CreateUserDto): Promise<User>;
  findOne(findParams: Partial<User>): Promise<User | null>;
  findOneById(id: string): Promise<User | null>;
  updateOneById(id: string, updateUserDto: UpdateUserDto): Promise<User | null>;
}
