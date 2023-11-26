import { SignOptions, VerifyOptions } from "jsonwebtoken";

export interface IJwtService {
  sign(
    payload: any,
    secretOrPrivateKey: string,
    options?: SignOptions
  ): Promise<string>;

  verify<Payload>(
    token: string,
    secretOrPublicKey: string,
    options?: VerifyOptions
  ): Promise<Payload>;
}
