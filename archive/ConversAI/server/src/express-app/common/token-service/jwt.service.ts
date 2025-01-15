import { IJwtService } from "./jwt.service.interface";
import jwt, { SignOptions, VerifyOptions } from "jsonwebtoken";

export class JwtTokenService implements IJwtService {
  async sign(
    payload: Record<string, unknown>,
    secretOrPrivateKey: string,
    options: SignOptions = {}
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      jwt.sign(payload, secretOrPrivateKey, options, (error, encoded) => {
        if (error || !encoded) return reject(error);
        resolve(encoded);
      });
    });
  }

  async verify<Payload>(
    token: string,
    secretOrPublicKey: string,
    options: VerifyOptions = {}
  ): Promise<Payload> {
    return new Promise((resolve, reject) => {
      jwt.verify(token, secretOrPublicKey, options, (error, encoded) => {
        if (error || !encoded) return reject(error);
        resolve(encoded as Payload);
      });
    });
  }
}
