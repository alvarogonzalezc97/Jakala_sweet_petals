import { fireEvent, render, screen } from '@testing-library/react';
import { useTranslation } from 'react-i18next';
import { describe, expect, it } from 'vitest';
import i18n from '../../i18n';
import { Header } from './Header';

function TitleProbe() {
  const { t } = useTranslation();
  return <p>{t('productsList.searchPlaceholder')}</p>;
}

describe('Header', () => {
  it('shows the logo and the language buttons', () => {
    render(<Header />);

    expect(screen.getByAltText('Dulces Pétalos')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Español' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'English' })).toBeInTheDocument();
  });

  it('switches the interface language when pressing EN', async () => {
    render(
      <>
        <Header />
        <TitleProbe />
      </>,
    );

    expect(screen.getByText('Busca en nuestra tienda')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'English' }));

    expect(await screen.findByText('Search our shop')).toBeInTheDocument();

    await i18n.changeLanguage('es');
  });
});
