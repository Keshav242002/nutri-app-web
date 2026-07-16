import { cacheService } from '../services/cacheService';
import { AppError } from './AppError';

function isOffline(error) {
  return error instanceof AppError && (error.type === 'NETWORK' || error.type === 'TIMEOUT');
}

function asAppError(error) {
  return error instanceof AppError ? error : new AppError(error?.message, 'UNKNOWN');
}

export async function cachedFetch({ cacheKey, fetchFn, toJson = (data) => data, fromJson = (json) => json }) {
  try {
    const data = await fetchFn();
    cacheService.write(cacheKey, toJson(data));
    return data;
  } catch (error) {
    const appError = asAppError(error);
    if (isOffline(appError)) {
      const cached = cacheService.readMap(cacheKey);
      if (cached) return fromJson(cached);
    }
    throw appError;
  }
}

export async function cachedFetchList({ cacheKey, fetchFn, toJson = (item) => item, fromJson = (json) => json }) {
  try {
    const data = await fetchFn();
    cacheService.write(cacheKey, data.map(toJson));
    return data;
  } catch (error) {
    const appError = asAppError(error);
    if (isOffline(appError)) {
      const cached = cacheService.readList(cacheKey);
      if (cached) return cached.map(fromJson);
    }
    throw appError;
  }
}
