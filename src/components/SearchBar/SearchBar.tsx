import { useTranslation } from 'react-i18next';
import searchIcon from '../../assets/search-icon.svg';
import './SearchBar.scss';

interface SearchBarProps {
  value: string;
  onSearch: (query: string) => void;
  className?: string;
}

export function SearchBar({ value, onSearch, className }: SearchBarProps) {
  const { t } = useTranslation();

  return (
    <div className={className ? `search-bar ${className}` : 'search-bar'}>
      <img className="search-bar-icon" src={searchIcon} alt="" />
      <input
        className="search-bar-input"
        data-cy="search-bar"
        type="search"
        value={value}
        onChange={(event) => onSearch(event.target.value)}
        placeholder={t('productsList.searchPlaceholder')}
        aria-label={t('productsList.searchLabel')}
      />
    </div>
  );
}
