import { PluginFunc } from 'dayjs'

declare const plugin: PluginFunc
export = plugin

declare module 'dayjs' {
  interface Dayjs {
    intlFormat(options?: Intl.DateTimeFormatOptions, locale?: string | string[]): string
  }
}
