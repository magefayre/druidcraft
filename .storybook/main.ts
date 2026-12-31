import type { StorybookConfig } from '@storybook/nextjs'

const config: StorybookConfig = {
  framework: '@storybook/nextjs',
  stories: ['../src'],
  addons: ['@newhighsco/storybook-preset', '@storybook/addon-themes'],
  staticDirs: ['../public']
}

export default config
