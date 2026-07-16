import { useToastStore } from '../../stores/toastStore';
import './Toast.css';

export default function Toast() {
  const toast = useToastStore((state) => state.toast);

  return (
    <div className="toast-overlay">
      {toast && (
        <div className={`toast toast--${toast.type}`}>
          <span className="toast__icon" aria-hidden="true">
            {toast.type === 'success' ? '✓' : '!'}
          </span>
          <span className="toast__message text-label-medium">{toast.message}</span>
        </div>
      )}
    </div>
  );
}
