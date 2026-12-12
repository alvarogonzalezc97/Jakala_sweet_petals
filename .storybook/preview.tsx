import { definePreview } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';

import '../src/i18n';
import '../src/index.scss';

const preview = definePreview({
  addons: [],
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
});

export default preview;
