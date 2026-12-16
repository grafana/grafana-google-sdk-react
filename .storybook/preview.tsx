import React from 'react';
import { createTheme, ThemeContext } from '@grafana/data';
import { GlobalStyles } from '@grafana/ui';
import type { Decorator, Preview } from '@storybook/react-vite';

const withGrafanaTheme: Decorator = (Story, context) => {
  const theme = createTheme({ colors: { mode: context.globals.theme === 'light' ? 'light' : 'dark' } });
  return (
    <ThemeContext.Provider value={theme}>
      <GlobalStyles />
      <div style={{ padding: theme.spacing(2), background: theme.colors.background.primary, minHeight: '100vh' }}>
        <Story />
      </div>
    </ThemeContext.Provider>
  );
};

const preview: Preview = {
  decorators: [withGrafanaTheme],
  globalTypes: {
    theme: {
      description: 'Grafana theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'dark', title: 'Dark' },
          { value: 'light', title: 'Light' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'dark',
  },
  parameters: {
    layout: 'fullscreen',
    options: {
      storySort: {
        order: [
          'Connection Editor',
          [
            'Authentication types',
            'JWT',
            'GCE Default Service Account',
            'Workload Identity Federation',
            'Forward OAuth Identity',
          ],
          'Components',
          ['AuthConfig', 'JWTConfigEditor', 'JWTForm', 'WIFConfigEditor', 'OAuthPassthroughConfigEditor'],
        ],
      },
    },
  },
};

export default preview;
