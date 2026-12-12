import preview from '../../../.storybook/preview';
import { fn } from 'storybook/test';
import { SearchBar } from './SearchBar';
import { useArgs } from 'storybook/internal/preview-api';

const meta = preview.meta({
  component: SearchBar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
});

export const Default = meta.story({
  args: {
    value: '',
    onSearch: fn(),
  },
  render: function Render(args) {
    const [{ value }, updateArgs] = useArgs();

    return (
      <SearchBar
        {...args}
        value={value}
        onSearch={(newValue) => {
          updateArgs({ value: newValue });
          args.onSearch(newValue);
        }}
      />
    );
  },
});
