import { ExtendedError } from "socket.io/dist/namespace";

import { ChatSocket } from "../chat/Chat";
import { UsersMockRepository } from "../../database/repositories/user.in-memory-repository";
import { IUsersRepository } from "../../database/repositories/user.repository.interface";
import { IJwtService } from "../../express-app/common/token-service/jwt.service.interface";
import { JwtTokenService } from "../../express-app/common/token-service/jwt.service";
import { TokenExpiredError } from "jsonwebtoken";

export const jwtAuthMiddleware = async (
  socket: ChatSocket,
  next: (err?: ExtendedError | undefined) => void
) => {
  const jwtService: IJwtService = new JwtTokenService();
  const usersRepository: IUsersRepository = new UsersMockRepository();

  if (!socket.handshake.auth.accessToken) {
    console.log("no token");
    return next(new Error("no token"));
  }

  try {
    const payload = await jwtService.verify<{ userId: string }>(
      socket.handshake.auth.accessToken,
      process.env.JWT_ACCESS_TOKEN_SECRET!
    );

    if (!payload) {
      console.log("no payload");
      return next(new Error("no payload"));
    }

    const existingUser = await usersRepository.findOneById(payload.userId);
    if (!existingUser) {
      console.log("no user with id from token payload");
      return next(new Error("no user with id from token payload"));
    }

    const { password, ...user } = existingUser;

    socket.data = { user };
    next();
  } catch (err) {
    if (err instanceof TokenExpiredError) {
      return next(new Error("tokenExpired"));
    }

    next(new Error("Internal error"));
  }
};
