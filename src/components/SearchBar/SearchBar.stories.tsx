import preview from '../../../.storybook/preview';
import { fn } from 'storybook/test';

import { SearchBar } from './SearchBar';

const meta = preview.meta({
  component: SearchBar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
});

export const Empty = meta.story({
  args: {
    value: '',
    onSearch: fn(),
  },
});

export const Filled = meta.story({
  args: {
    value: 'orquídea',
    onSearch: fn(),
  },
});
