import { useTranslation } from 'react-i18next';
import './home.scss';

export function HomePage() {
  const { t } = useTranslation();

  return (
    <main className="main">
      <h1 data-cy="app-title">{t('app.title')}</h1>
      <p data-cy="home-welcome">{t('home.welcome')}</p>
    </main>
  );
}
