import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { JWTConfigEditor } from './JWTConfigEditor';

const meta = {
  title: 'Components/JWTConfigEditor',
  component: JWTConfigEditor,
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
