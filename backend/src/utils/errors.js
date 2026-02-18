/**
 * Custom application error used for predictable API failures.
 */
export class AppError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}
