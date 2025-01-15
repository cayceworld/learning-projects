import { IUsersRepository } from "../../../database/repositories/user.repository.interface";
import HttpError from "../../../errors/HttpError";
import { HttpCodes } from "../../../utils/http-codes.enum";
import { IHashService } from "../../common/hash-service/hash.service.interface";
import { IJwtService } from "../../common/token-service/jwt.service.interface";
import { CreateUserDto } from "./dto/create-user.dto";
import { SignInDto } from "./sign-in.dto";

export class AuthService {
  constructor(
    private readonly usersRepository: IUsersRepository,
    private readonly hashService: IHashService,
    private readonly jsonTokenService: IJwtService
  ) {}

  async signUp(createUserDto: CreateUserDto) {
    const user = await this.usersRepository.findOne({
      username: createUserDto.username
    });

    if (user) {
      throw new HttpError(
        HttpCodes.Conflict,
        "User with given username already exist"
      );
    }

    const newUser = await this.usersRepository.saveOne(createUserDto);

    const accessToken = await this.jsonTokenService.sign(
      { userId: newUser.id },
      process.env.JWT_ACCESS_TOKEN_SECRET!,
      { expiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRES_IN }
    );
    const refreshToken = await this.jsonTokenService.sign(
      { userId: newUser.id },
      process.env.JWT_REFRESH_TOKEN_SECRET!,
      { expiresIn: process.env.JWT_REFRESH_TOKEN_EXPIRES_IN }
    );

    const { password, ...publicUser } = newUser;

    return {
      accessToken,
      refreshToken,
      user: publicUser
    };
  }

  async signIn(signInDto: SignInDto) {
    const user = await this.usersRepository.findOne({
      username: signInDto.username
    });

    const isCorrectCredentials =
      user &&
      (await this.hashService.compare(signInDto.password, user.password));

    if (!isCorrectCredentials) {
      throw new HttpError(
        HttpCodes.Unauthorized,
        "Email or password is not correct"
      );
    }

    const accessToken = await this.jsonTokenService.sign(
      { userId: user.id },
      process.env.JWT_ACCESS_TOKEN_SECRET!,
      { expiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRES_IN }
    );
    const refreshToken = await this.jsonTokenService.sign(
      { userId: user.id },
      process.env.JWT_REFRESH_TOKEN_SECRET!,
      { expiresIn: process.env.JWT_REFRESH_TOKEN_EXPIRES_IN }
    );

    const { password, ...publicUser } = user;

    return {
      accessToken,
      refreshToken,
      user: publicUser
    };
  }

  async refresh(refreshToken: string) {
    let userId = "";
    try {
      // TODO check blacklist
      const payload = await this.jsonTokenService.verify<{ userId: string }>(
        refreshToken,
        process.env.JWT_REFRESH_TOKEN_SECRET!
      );
      userId = payload?.userId;
    } catch (err) {
      throw new HttpError(HttpCodes.Forbidden, "Refresh token is invalid");
    }

    const user = await this.usersRepository.findOneById(userId);
    if (!user) {
      throw new HttpError(HttpCodes.Forbidden, "This user no longer exists");
    }

    const accessToken = await this.jsonTokenService.sign(
      { userId: userId },
      process.env.JWT_ACCESS_TOKEN_SECRET!,
      { expiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRES_IN }
    );

    const { password, ...publicUser } = user;

    return {
      accessToken,
      user: publicUser
    };
  }

  async logout(refreshToken: string) {
    // TODO add refresh token to blacklist
  }
}
