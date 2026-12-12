import { BrowserRouter } from 'react-router-dom';
import { Header } from './components/Header/Header';
import { AppRoutes } from './router/routes';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

export function App() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = t('app.title');
    document.documentElement.lang = i18n.language;
  }, [t, i18n.language]);

  return (
    <BrowserRouter>
      <Header />
      <AppRoutes />
    </BrowserRouter>
  );
}
