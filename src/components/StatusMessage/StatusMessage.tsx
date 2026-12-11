import { Link } from 'react-router-dom';
import './StatusMessage.scss';

type StatusTone = 'default' | 'muted' | 'error';

interface StatusMessageProps {
  title: string;
  description?: string;
  action?: { label: string; to: string };
  tone?: StatusTone;
  className?: string;
}

export function StatusMessage({
  title,
  description,
  action,
  tone = 'default',
  className,
}: StatusMessageProps) {
  return (
    <div
      className={
        className
          ? `status-message status-message-${tone} ${className}`
          : `status-message status-message-${tone}`
      }
      data-cy="status-message"
      role={tone === 'error' ? 'alert' : 'status'}
    >
      <h2 className="status-message-title">{title}</h2>
      {description !== undefined && (
        <p className="status-message-description">{description}</p>
      )}
      {action !== undefined && (
        <Link className="status-message-action" to={action.to}>
          {action.label}
        </Link>
      )}
    </div>
  );
}
