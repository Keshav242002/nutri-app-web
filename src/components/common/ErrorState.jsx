import Button from './Button';
import './ErrorState.css';

const DEFAULT_MESSAGES = {
  NETWORK: 'No internet connection. Please check your network.',
  TIMEOUT: 'Request timed out. Please try again.',
  UNAUTHORIZED: 'Session expired. Please sign in again.',
  NOT_FOUND: 'The requested resource was not found.',
  RATE_LIMIT: 'Too many requests. Please wait a moment.',
  SERVER: 'Something went wrong on our end. Please try again.',
  UNKNOWN: 'An unexpected error occurred. Please try again.',
};

function userMessage(error) {
  if (typeof error === 'string') return error;
  if (error?.type === 'VALIDATION') return error.message;
  return DEFAULT_MESSAGES[error?.type] || DEFAULT_MESSAGES.UNKNOWN;
}

/**
 * @param {{ error: import('../../utils/AppError').AppError | string, onRetry?: () => void }} props
 */
export default function ErrorState({ error, onRetry }) {
  return (
    <div className="error-state">
      <span className="error-state__icon" aria-hidden="true">!</span>
      <p className="error-state__message text-body-large">{userMessage(error)}</p>
      {onRetry && (
        <div className="error-state__action">
          <Button label="Try again" onClick={onRetry} />
        </div>
      )}
    </div>
  );
}
