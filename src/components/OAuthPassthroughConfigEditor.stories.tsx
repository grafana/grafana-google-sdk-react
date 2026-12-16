import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { fn } from 'storybook/test';
import { createOptions, StatefulEditor } from '../stories/fixtures';
import { GoogleAuthType } from '../types';
import { OAuthPassthroughConfigEditor } from './OAuthPassthroughConfigEditor';

const meta = {
  title: 'Components/OAuthPassthroughConfigEditor',
  component: OAuthPassthroughConfigEditor,
  render: (args, { id }) => <StatefulEditor key={id} component={OAuthPassthroughConfigEditor} {...args} />,
  args: {
    options: createOptions({ authenticationType: GoogleAuthType.ForwardOAuthIdentity }),
    onOptionsChange: fn(),
  },
} satisfies Meta<typeof OAuthPassthroughConfigEditor>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Configured: Story = {
  args: {
    options: createOptions({ authenticationType: GoogleAuthType.ForwardOAuthIdentity, defaultProject: 'my-project' }),
  },
};
