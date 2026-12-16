import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { fn } from 'storybook/test';
import { GOOGLE_AUTH_TYPE_OPTIONS, OAUTH_PASSTHROUGH_AUTH_TYPE_OPTION, WIF_AUTH_TYPE_OPTION } from '../constants';
import { createOptions, IMPERSONATION, JWT_CONFIGURED, StatefulEditor } from '../stories/fixtures';
import { GoogleAuthType } from '../types';
import { AuthConfig } from './AuthConfig';

const meta = {
  title: 'Components/AuthConfig',
  component: AuthConfig,
  render: (args, { id }) => <StatefulEditor key={id} component={AuthConfig} {...args} />,
  args: {
    authOptions: [...GOOGLE_AUTH_TYPE_OPTIONS, WIF_AUTH_TYPE_OPTION, OAUTH_PASSTHROUGH_AUTH_TYPE_OPTION],
    options: createOptions(),
    onOptionsChange: fn(),
    showServiceAccountImpersonationConfig: true,
  },
} satisfies Meta<typeof AuthConfig>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutImpersonation: Story = {
  name: 'Without service account impersonation section',
  args: { options: JWT_CONFIGURED, showServiceAccountImpersonationConfig: false },
};

export const WithImpersonation: Story = {
  name: 'With service account impersonation enabled',
  args: { options: createOptions({ authenticationType: GoogleAuthType.GCE, ...IMPERSONATION }) },
};

export const CustomAuthOptions: Story = {
  name: 'Custom auth options (JWT only)',
  args: { authOptions: GOOGLE_AUTH_TYPE_OPTIONS.filter((o) => o.value === GoogleAuthType.JWT) },
};
