import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { fn } from 'storybook/test';
import { JWT_CONFIGURED, JWT_KEY_PATH, StatefulEditor } from '../stories/fixtures';
import { JWTForm } from './JWTForm';

const meta = {
  title: 'Components/JWTForm',
  component: JWTForm,
  render: (args, { id }) => <StatefulEditor key={id} component={JWTForm} {...args} />,
  args: {
    options: JWT_CONFIGURED,
    onOptionsChange: fn(),
    onReset: fn(),
    showUpload: fn(),
    showPaste: fn(),
  },
} satisfies Meta<typeof JWTForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const PrivateKey: Story = {
  name: 'Private key',
};

export const PrivateKeyPath: Story = {
  name: 'Private key path',
  args: { options: JWT_KEY_PATH },
};
