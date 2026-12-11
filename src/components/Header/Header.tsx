import { useTranslation } from 'react-i18next';
import { setLocalStorage } from '../../storage/localStorage';
import logo from '../../assets/logo.svg';
import './Header.scss';
import { LANGUAGES } from '../../i18n/languages';

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const { t, i18n } = useTranslation();

  const changeLanguage = (language: string) => {
    void i18n.changeLanguage(language);
    setLocalStorage('i18n', language);
  };

  return (
    <header
      className={className ? `header ${className}` : 'header'}
      aria-label={t('header.appLabel')}
    >
      <div className="header-logo-container">
        <img className="header-logo" src={logo} alt={t('app.title')} />
      </div>
      <div
        className="header-languages"
        role="group"
        aria-label={t('header.language')}
      >
        {LANGUAGES.map((language) => (
          <button
            key={language}
            type="button"
            className={`header-language${
              i18n.language === language ? ' header-language-active' : ''
            }`}
            aria-label={t(`header.languages.${language}`)}
            aria-pressed={i18n.language === language}
            onClick={() => changeLanguage(language)}
          >
            {language.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  );
}
