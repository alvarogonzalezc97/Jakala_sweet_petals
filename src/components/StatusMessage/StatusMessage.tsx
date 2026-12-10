import { useTranslation } from 'react-i18next';
import './StatusMessage.scss';

type StatusVariant = 'loading' | 'error' | 'empty' | 'no-results';

interface StatusMessageContent {
  title: string;
  description?: string;
}

interface StatusMessageProps {
  variant: StatusVariant;
  query?: string;
}

export function StatusMessage({ variant, query = '' }: StatusMessageProps) {
  const { t } = useTranslation();

  const messages: Record<StatusVariant, StatusMessageContent> = {
    loading: { title: t('states.loading') },
    error: {
      title: t('states.error.title'),
      description: t('states.error.description'),
    },
    empty: {
      title: t('states.empty.title'),
      description: t('states.empty.description'),
    },
    'no-results': {
      title: t('states.noResults.title'),
      description: t('states.noResults.description', { query }),
    },
  };

  const message = messages[variant];

  return (
    <div
      className={`status-message status-message-${variant}`}
      data-cy="status-message"
      role={variant === 'error' ? 'alert' : 'status'}
    >
      <h2 className="status-message-title">{message.title}</h2>
      {message.description !== undefined && (
        <p className="status-message-description">{message.description}</p>
      )}
    </div>
  );
}
