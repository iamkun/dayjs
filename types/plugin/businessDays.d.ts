import { PluginFunc, ConfigType } from 'dayjs'

declare const plugin: PluginFunc
export = plugin

declare module 'dayjs' {
  interface BusinessDaysOptions {
    /** Dates that should not count as business days (weekends are always excluded). */
    holidays?: ConfigType[]
  }

  interface Dayjs {
    /** Returns true when the instance falls on Saturday or Sunday. */
    isWeekend(): boolean
    /** Number of business days after this date up to and including `target`. */
    businessDaysUntil(target: ConfigType, options?: BusinessDaysOptions): number
    /** Returns a new instance moved by `amount` business days. */
    addBusinessDays(amount: number, options?: BusinessDaysOptions): Dayjs
  }
}
