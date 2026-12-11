import { Link } from 'react-router-dom';
import './Breadcrumbs.scss';
import { useTranslation } from 'react-i18next';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  const { t } = useTranslation();

  return (
    <nav
      className={className ? `breadcrumbs ${className}` : 'breadcrumbs'}
      aria-label={t('breadcrumbs.appLabel')}
    >
      <ol className="breadcrumbs-list">
        {items.map((item) => (
          <li key={item.to ?? item.label} className="breadcrumbs-item">
            {item.to ? (
              <Link className="breadcrumbs-link" to={item.to}>
                {item.label}
              </Link>
            ) : (
              <span className="breadcrumbs-current" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
