import './Card.css';

// Reusable Card container for dashboard sections, stats, and forms
export default function Card({
  title,
  subtitle,
  action,
  variant = 'default',
  interactive = false,
  onClick,
  className = '',
  children,
}) {
  const classes = [
    'card',
    variant === 'compact' ? 'card-compact' : '',
    variant === 'flush' ? 'card-flush' : '',
    interactive ? 'card-interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      onClick={onClick}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick?.(e);
              }
            }
          : undefined
      }
    >
      {(title || action) && (
        <div className="card-header">
          <div>
            {title && <h3 className="card-title">{title}</h3>}
            {subtitle && <p className="card-subtitle">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
