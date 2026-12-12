import preview from '../../../.storybook/preview';
import { fn } from 'storybook/test';

import { Button } from './Button';

const meta = preview.meta({
  component: Button,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
});

export const Default = meta.story({
  args: {
    children: 'Añadir al carrito',
    onClick: fn(),
  },
});
