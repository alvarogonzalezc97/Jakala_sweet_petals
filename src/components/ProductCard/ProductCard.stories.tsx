import preview from '../../../.storybook/preview';

import { ProductCard } from './ProductCard';

const product = {
  id: '1',
  name: 'Orquídea',
  binomialName: 'Ophrys tenthredinifera',
  price: 3.25,
  imgUrl: 'https://example.com/ophrys.jpeg',
  wateringsPerWeek: 1,
  fertilizerType: 'phosphorus',
  heightInCm: 30,
};

const meta = preview.meta({
  component: ProductCard,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
});

export const Default = meta.story({
  args: { product },
});
