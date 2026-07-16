const DEFAULT_MESSAGES = {
  NETWORK: 'No internet connection. Please check your network.',
  TIMEOUT: 'Request timed out. Please try again.',
  UNAUTHORIZED: 'Session expired. Please sign in again.',
  VALIDATION: 'Please fix the errors below.',
  NOT_FOUND: 'The requested resource was not found.',
  RATE_LIMIT: 'Too many requests. Please wait a moment.',
  SERVER: 'Something went wrong on our end. Please try again.',
  UNKNOWN: 'An unexpected error occurred. Please try again.',
};

export class AppError extends Error {
  constructor(message, type = 'UNKNOWN', fieldErrors = null) {
    super(message || DEFAULT_MESSAGES[type] || DEFAULT_MESSAGES.UNKNOWN);
    this.name = 'AppError';
    this.type = type;
    this.fieldErrors = fieldErrors;
  }

  static fromAxiosError(error) {
    if (error.response) {
      const body = error.response.data;
      if (body && typeof body === 'object' && body.status === 'error') {
        return parseErrorBody(body, error.response.status);
      }
      return fromStatusCode(error.response.status);
    }

    if (error.code === 'ECONNABORTED') {
      return new AppError(null, 'TIMEOUT');
    }

    return new AppError(null, 'NETWORK');
  }
}

function fromStatusCode(statusCode) {
  switch (statusCode) {
    case 401:
      return new AppError(null, 'UNAUTHORIZED');
    case 404:
      return new AppError(null, 'NOT_FOUND');
    case 429:
      return new AppError(null, 'RATE_LIMIT');
    default:
      return statusCode >= 500 ? new AppError(null, 'SERVER') : new AppError(null, 'UNKNOWN');
  }
}

function parseErrorBody(body, statusCode) {
  const errorObj = body.error || {};
  const message = body.message || 'An error occurred.';
  const code = errorObj.code;

  switch (code) {
    case 'NOT_AUTHENTICATED':
    case 'TOKEN_EXPIRED':
    case 'TOKEN_REVOKED':
    case 'INVALID_TOKEN':
      return new AppError(message, 'UNAUTHORIZED');
    case 'VALIDATION_ERROR':
      return new AppError(message, 'VALIDATION', parseFieldErrors(errorObj.details));
    case 'PROFILE_NOT_FOUND':
    case 'MEAL_PLAN_NOT_FOUND':
      return new AppError(message, 'NOT_FOUND');
    case 'REGENERATE_LIMIT':
    case 'RATE_LIMITED':
      return new AppError(message, 'RATE_LIMIT');
    case 'INTERNAL_ERROR':
    case 'OPENAI_FAILURE':
      return new AppError(message, 'SERVER');
    default:
      return fromStatusCode(statusCode);
  }
}

function parseFieldErrors(details) {
  if (!details || typeof details !== 'object') return {};
  const fields = details.fields || details;
  if (!fields || typeof fields !== 'object') return {};

  const result = {};
  for (const [key, value] of Object.entries(fields)) {
    result[key] = Array.isArray(value) ? value.map(String) : [String(value)];
  }
  return result;
}
