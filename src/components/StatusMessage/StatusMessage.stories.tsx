import preview from '../../../.storybook/preview';

import { StatusMessage } from './StatusMessage';

const meta = preview.meta({
  component: StatusMessage,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
});

export const Loading = meta.story({
  args: {
    tone: 'muted',
    title: 'Cargando productos…',
  },
});

export const ErrorState = meta.story({
  args: {
    tone: 'error',
    title: 'Error al cargar',
    description:
      'No se pudieron cargar los productos. Inténtalo de nuevo más tarde.',
  },
});

export const NotFound = meta.story({
  args: {
    title: 'Producto no encontrado',
    description: 'El producto que buscas no existe o ya no está disponible.',
    action: { label: 'Volver al inicio', to: '/' },
  },
});
