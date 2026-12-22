import { HttpCodes } from "../utils/http-codes.enum";

export default class HttpError extends Error {
  public readonly statusCode: number;

  constructor(statusCode: HttpCodes, description?: string) {
    super(description);
    this.statusCode = statusCode;
  }
}
