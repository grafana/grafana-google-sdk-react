import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { fn } from 'storybook/test';
import { createOptions, StatefulEditor, WIF_CONFIGURED } from '../stories/fixtures';
import { GoogleAuthType } from '../types';
import { WIFConfigEditor } from './WIFConfigEditor';

const meta = {
  title: 'Components/WIFConfigEditor',
  component: WIFConfigEditor,
  render: (args, { id }) => <StatefulEditor key={id} component={WIFConfigEditor} {...args} />,
  args: {
    options: createOptions({ authenticationType: GoogleAuthType.WIF }),
    onOptionsChange: fn(),
  },
} satisfies Meta<typeof WIFConfigEditor>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Configured: Story = {
  args: { options: createOptions(WIF_CONFIGURED) },
};
