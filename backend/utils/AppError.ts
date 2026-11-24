class AppError extends Error {
  statusCode: number;
  status: "fail" | "error";
  isOperational: true;
  vars?: Record<string, string | number>;
  errors?: string[];

  constructor(message: string, statusCode: number) {
    super(message);

    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message: string) {
    return new AppError(message, 400);
  }

  static unauthorized(message = "Non autorisé") {
    return new AppError(message, 401);
  }

  static forbidden(message = "Action non autorisée") {
    return new AppError(message, 403);
  }

  static notFound(message = "Ressource non trouvée") {
    return new AppError(message, 404);
  }

  static conflict(message: string) {
    return new AppError(message, 409);
  }
}

module.exports = AppError;
