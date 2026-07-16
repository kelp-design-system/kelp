import type { StorybookConfig } from '@storybook/react-vite';
import path from 'path';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.@(ts|tsx)'],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@storybook/addon-a11y',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  staticDirs: [
    { from: '../../../packages/core/dist', to: '/' },
  ],
  async viteFinal(config) {
    config.esbuild = { ...config.esbuild, jsx: 'automatic' };
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...config.resolve.alias,
      '@kelp/react': path.resolve(__dirname, '../../../packages/react/src/index.ts'),
      '@kelp/core': path.resolve(__dirname, '../../../packages/core/src/index.ts'),
      '@kelp/icons': path.resolve(__dirname, '../../../packages/icons/src/index.ts'),
    };
    return config;
  },
};

export default config;
