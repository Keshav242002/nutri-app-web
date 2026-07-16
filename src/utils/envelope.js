import { AppError } from './AppError';

export function parseSuccess(responseData, transform = (data) => data) {
  const json = responseData;

  if (json.status === 'success') {
    if (json.data && typeof json.data === 'object') {
      return transform(json.data);
    }
    throw new AppError('Unexpected response format: missing data field.', 'SERVER');
  }

  if (json.status === 'error') {
    throw parseError(json);
  }

  throw new AppError('Unexpected response format: unknown status.', 'SERVER');
}

export function parseSuccessList(responseData, transform = (item) => item) {
  const json = responseData;

  // Paginated DRF format: { results: [...], next, previous, count } — no `status` field.
  if (json.status === undefined && Array.isArray(json.results)) {
    return json.results.map(transform);
  }

  if (json.status === 'success') {
    if (Array.isArray(json.data)) {
      return json.data.map(transform);
    }
    throw new AppError('Unexpected response format: data is not a list.', 'SERVER');
  }

  if (json.status === 'error') {
    throw parseError(json);
  }

  throw new AppError('Unexpected response format: unknown status.', 'SERVER');
}

function parseError(json) {
  const errorObj = json.error || {};
  const message = json.message || 'An error occurred.';
  const code = errorObj.code;

  switch (code) {
    case 'NOT_AUTHENTICATED':
      return new AppError(null, 'UNAUTHORIZED');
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
      return new AppError(message, 'UNKNOWN');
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
