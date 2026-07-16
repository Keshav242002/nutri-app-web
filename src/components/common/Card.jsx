import './Card.css';

/**
 * @param {{
 *   children: React.ReactNode,
 *   onClick?: () => void,
 *   hasShadow?: boolean,
 *   className?: string,
 * }} props
 */
export default function Card({ children, onClick, hasShadow = false, className = '' }) {
  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag
      className={`card ${hasShadow ? 'card--shadow' : ''} ${onClick ? 'card--clickable' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </Tag>
  );
}
