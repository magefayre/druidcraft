import './preview.scss'

import { modes } from '@newhighsco/storybook-preset'
import { withThemeByClassName } from '@storybook/addon-themes'
import type { Preview } from '@storybook/nextjs'

import { WithTheme } from './decorators'

const { desktopLarge } = modes()
const modeWithTheme = (theme = 'light') => ({ ...desktopLarge, theme })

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
      modes: {
        desktopLarge: modeWithTheme(),
        'desktopLarge dark': modeWithTheme('dark')
      }
    }
  }
}

export default preview
