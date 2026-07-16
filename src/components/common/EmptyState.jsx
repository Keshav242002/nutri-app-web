import Button from './Button';
import './EmptyState.css';

/**
 * @param {{
 *   message: string,
 *   illustration?: React.ReactNode,
 *   ctaLabel?: string,
 *   onCta?: () => void,
 * }} props
 */
export default function EmptyState({ message, illustration, ctaLabel, onCta }) {
  return (
    <div className="empty-state">
      {illustration && <div className="empty-state__illustration">{illustration}</div>}
      <p className="empty-state__message text-body-large">{message}</p>
      {ctaLabel && onCta && (
        <div className="empty-state__action">
          <Button label={ctaLabel} onClick={onCta} />
        </div>
      )}
    </div>
  );
}
