import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { fn } from 'storybook/test';
import { ConnectionConfig } from '../ConnectionConfig';
import { createOptions, StatefulEditor } from './fixtures';

/**
 * Shared meta for the ConnectionConfig stories, which are split into one file per authentication type.
 * Each file spreads it into its default export and sets a literal `title`, which Storybook's indexer requires.
 */
export const connectionConfigMeta = {
  component: ConnectionConfig,
  render: (args, { id }) => <StatefulEditor key={id} component={ConnectionConfig} {...args} />,
  args: {
    options: createOptions(),
    onOptionsChange: fn(),
    enableWIF: true,
    enableOAuthPassthrough: true,
  },
} satisfies Meta<typeof ConnectionConfig>;

export type ConnectionConfigStory = StoryObj<typeof connectionConfigMeta>;
