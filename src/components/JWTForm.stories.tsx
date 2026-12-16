import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { fn } from 'storybook/test';
import { JWT_CONFIGURED, JWT_KEY_PATH, StatefulEditor } from '../stories/fixtures';
import { JWTForm, type JWTFormProps } from './JWTForm';

/** Clears the configured private key on reset, so a replacement key can be entered. */
function JWTFormWithReset(props: JWTFormProps) {
  const { options, onOptionsChange, onReset } = props;
  return (
    <JWTForm
      {...props}
      onReset={() => {
        onReset();
        const { privateKey: _privateKey, ...secureJsonData } = options.secureJsonData ?? {};
        onOptionsChange({
          ...options,
          secureJsonFields: { ...options.secureJsonFields, privateKey: false },
          secureJsonData,
        });
      }}
    />
  );
}

const meta = {
  title: 'Components/JWTForm',
  component: JWTForm,
  render: (args, { id }) => <StatefulEditor key={id} component={JWTFormWithReset} {...args} />,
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
