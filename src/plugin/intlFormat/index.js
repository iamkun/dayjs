import { INVALID_DATE_STRING } from '../../constant'

const pad = n => (n < 10 ? `0${n}` : `${n}`)

// Zone of the instance itself: named zone (timezone plugin), UTC mode, or a fixed UTC offset
const instanceTimeZone = (ins) => {
  if (ins.$x && ins.$x.$timezone) return ins.$x.$timezone
  if (ins.$u) return 'UTC'
  if (typeof ins.$offset === 'number') {
    const offset = ins.$offset
    const abs = Math.abs(offset)
    return `${offset < 0 ? '-' : '+'}${pad(Math.floor(abs / 60))}:${pad(abs % 60)}`
  }
  return undefined
}

export default (o, c) => {
  c.prototype.intlFormat = function (options, locale) {
    if (!this.isValid()) return (this.$locale().invalidDate || INVALID_DATE_STRING)
    const loc = locale || this.$L
    let opts = options
    // Keep the calendar day/time of a zoned, UTC or offset instance unless timeZone is given explicitly
    if (!options || options.timeZone === undefined) {
      const zone = instanceTimeZone(this)
      if (zone) opts = Object.assign({}, options, { timeZone: zone })
    }
    try {
      return new Intl.DateTimeFormat(loc, opts).format(this.toDate())
    } catch (e) {
      try {
        return new Intl.DateTimeFormat(undefined, opts).format(this.toDate())
      } catch (e2) {
        // e.g. an engine that does not accept offset time zones: fall back to the runtime zone
        if (opts !== options) return new Intl.DateTimeFormat(loc, options).format(this.toDate())
        throw e2
      }
    }
  }
}
