import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@kelp/react';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['filled', 'outline', 'ghost', 'link'],
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {
  args: {
    variant: 'filled',
    color: 'primary',
    children: 'Button',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    color: 'primary',
    children: 'Button',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    color: 'primary',
    children: 'Button',
  },
};

export const Link: Story = {
  args: {
    variant: 'link',
    color: 'primary',
    href: 'https://example.com',
    children: 'Learn more',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'filled',
    color: 'secondary',
    children: 'Button',
  },
};

export const Danger: Story = {
  args: {
    variant: 'filled',
    color: 'danger',
    children: 'Delete',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

export const Loading: Story = {
  args: {
    variant: 'filled',
    color: 'primary',
    loading: true,
    children: 'Saving...',
  },
};

export const Disabled: Story = {
  args: {
    variant: 'filled',
    color: 'primary',
    disabled: true,
    children: 'Disabled',
  },
};

const variants = ['filled', 'outline', 'ghost', 'link'] as const;
const colors = ['primary', 'secondary', 'danger'] as const;

export const AllCombinations: Story = {
  render: () => (
    <table style={{ borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={{ textAlign: 'left', padding: '8px' }} />
          {colors.map((color) => (
            <th key={color} style={{ textAlign: 'left', padding: '8px' }}>
              {color}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {variants.map((variant) => (
          <tr key={variant}>
            <td style={{ padding: '8px', fontWeight: 'bold' }}>{variant}</td>
            {colors.map((color) => (
              <td key={color} style={{ padding: '8px' }}>
                <Button variant={variant} color={color}>
                  Button
                </Button>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
