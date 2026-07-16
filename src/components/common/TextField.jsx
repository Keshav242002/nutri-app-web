import './TextField.css';

/**
 * @param {{
 *   label?: string,
 *   placeholder?: string,
 *   value: string,
 *   onChange: (value: string) => void,
 *   type?: string,
 *   error?: string,
 *   disabled?: boolean,
 *   readOnly?: boolean,
 *   autoFocus?: boolean,
 *   prefix?: React.ReactNode,
 *   suffix?: React.ReactNode,
 * }} props
 */
export default function TextField({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  error,
  disabled = false,
  readOnly = false,
  autoFocus = false,
  prefix = null,
  suffix = null,
}) {
  return (
    <div className="text-field">
      {label && <label className="text-field__label text-label-medium">{label}</label>}
      <div className={`text-field__wrapper ${error ? 'text-field__wrapper--error' : ''} ${disabled ? 'text-field__wrapper--disabled' : ''}`}>
        {prefix && <span className="text-field__affix">{prefix}</span>}
        <input
          className="text-field__input text-body-large"
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          readOnly={readOnly}
          autoFocus={autoFocus}
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
        />
        {suffix && <span className="text-field__affix">{suffix}</span>}
      </div>
      {error && <p className="text-field__error text-caption">{error}</p>}
    </div>
  );
}
