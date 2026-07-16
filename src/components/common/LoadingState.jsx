import './LoadingState.css';

export default function LoadingState({ message }) {
  return (
    <div className="loading-state">
      <span className="loading-state__spinner" aria-label="Loading" />
      {message && <p className="loading-state__message text-body-medium">{message}</p>}
    </div>
  );
}
