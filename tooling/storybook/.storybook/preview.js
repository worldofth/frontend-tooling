import '../resources/components/main.scss'
import { INITIAL_VIEWPORTS } from '@storybook/addon-viewport'

export const parameters = {
    actions: {
        argTypesRegex: '^on[A-Z].*'
    },
    backgrounds: { disable: true },
    viewport: {
        defaultViewport: 'responsive',
        viewports: INITIAL_VIEWPORTS
    }
}
