export default class HttpError extends Error {
  public readonly statusCode: number;

  constructor(statusCode: number, description?: string) {
    super(description);
    this.statusCode = statusCode;

    Object.setPrototypeOf(this, HttpError.prototype);
    Error.captureStackTrace(this);
  }
}
