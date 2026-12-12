import preview from '../../../.storybook/preview';

import { Breadcrumbs } from './Breadcrumbs';

const meta = preview.meta({
  component: Breadcrumbs,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
});

export const ThreeLevels = meta.story({
  args: {
    items: [
      { label: 'Inicio', to: '/' },
      { label: 'Orquídeas', to: '/products' },
      { label: 'Orquídea' },
    ],
  },
});

export const TwoLevels = meta.story({
  args: {
    items: [{ label: 'Inicio', to: '/' }, { label: 'Orquídea' }],
  },
});
