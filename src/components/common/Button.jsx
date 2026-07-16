import './Button.css';

/**
 * @param {{
 *   label: string,
 *   onClick?: () => void,
 *   variant?: 'primary' | 'secondary' | 'text' | 'destructive',
 *   loading?: boolean,
 *   disabled?: boolean,
 *   icon?: React.ReactNode,
 *   type?: 'button' | 'submit',
 * }} props
 */
export default function Button({
  label,
  onClick,
  variant = 'primary',
  loading = false,
  disabled = false,
  icon = null,
  type = 'button',
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      className={`btn btn--${variant} ${isDisabled ? 'btn--disabled' : ''}`}
      onClick={onClick}
      disabled={isDisabled}
    >
      {loading ? (
        <span className="btn__spinner" aria-label="Loading" />
      ) : (
        <span className="btn__content">
          {icon && <span className="btn__icon">{icon}</span>}
          <span className="text-label-large">{label}</span>
        </span>
      )}
    </button>
  );
}
