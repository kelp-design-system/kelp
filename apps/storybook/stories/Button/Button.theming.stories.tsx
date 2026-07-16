import type { Meta, StoryObj } from '@storybook/react';
import { Button, ThemeProvider } from '@kelp/react';

const meta = {
  title: 'Components/Button/Theming',
  render: ({ primaryColor, radius }: { primaryColor: string; radius: string }) => (
    <ThemeProvider theme={{ primaryColor, radius }} style={{ display: 'flex', gap: '12px' }}>
      <Button variant="filled" color="primary">
        Filled
      </Button>
      <Button variant="outline" color="primary">
        Outline
      </Button>
      <Button variant="ghost" color="primary">
        Ghost
      </Button>
    </ThemeProvider>
  ),
  argTypes: {
    primaryColor: { control: 'color' },
    radius: {
      control: 'select',
      options: ['0px', '2px', '8px', '16px', '9999px'],
    },
  },
  args: {
    primaryColor: '#ff6600',
    radius: '2px',
  },
} satisfies Meta<{ primaryColor: string; radius: string }>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CustomTheme: Story = {};
