import './preview.scss'

import { modes } from '@newhighsco/storybook-preset'
import { withThemeByClassName } from '@storybook/addon-themes'
import type { Preview } from '@storybook/nextjs'

import { WithTheme } from './decorators'

const getMode = (theme = 'light') => ({ ...modes['desktopLarge'], theme })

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
      modes: { desktopLarge: getMode(), 'desktopLarge dark': getMode('dark') }
    }
  }
}

export default preview
