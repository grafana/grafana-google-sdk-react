import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { fn } from 'storybook/test';
import { REDACTED, SettingsPreview } from '../stories/fixtures';
import { JWTConfigEditor, type JWTConfigEditorProps } from './JWTConfigEditor';

type JWTConfig = Parameters<JWTConfigEditorProps['onChange']>[0];

/** Shows the configuration parsed from the uploaded or pasted JWT key file, with the private key redacted. */
function JWTConfigEditorWithPreview(props: JWTConfigEditorProps) {
  const [config, setConfig] = useState<JWTConfig>();
  return (
    <>
      <JWTConfigEditor
        {...props}
        onChange={(next) => {
          setConfig(next);
          props.onChange(next);
        }}
      />
      <SettingsPreview
        title="Parsed configuration"
        settings={config && { ...config, privateKey: config.privateKey ? REDACTED : config.privateKey }}
      />
    </>
  );
}

const meta = {
  title: 'Components/JWTConfigEditor',
  component: JWTConfigEditor,
  render: (args, { id }) => <JWTConfigEditorWithPreview key={id} {...args} />,
  args: {
    onChange: fn(),
    showConfigEditor: fn(),
    showPaste: fn(),
    showUpload: fn(),
    isPasting: false,
    isUploading: true,
  },
} satisfies Meta<typeof JWTConfigEditor>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Upload: Story = {};

export const Paste: Story = {
  args: { isPasting: true, isUploading: false },
};
