import { definePreview } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../src/i18n';
import '../src/index.scss';

const preview = definePreview({
  addons: [addonDocs(), addonA11y()],
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
});

export default preview;
