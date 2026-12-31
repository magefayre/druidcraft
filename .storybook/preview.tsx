import './preview.scss'

import { withThemeByClassName } from '@storybook/addon-themes'
import type { Preview } from '@storybook/nextjs'

import { WithTheme } from './decorators'

const preview: Preview = {
  decorators: [
    WithTheme,
    withThemeByClassName({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light'
    })
  ],
  parameters: {
    backgrounds: { disable: true },
    chromatic: {
      disableSnapshot: true,
      modes: { light: { theme: 'light' }, dark: { theme: 'dark' } }
    }
  }
}

export default preview
