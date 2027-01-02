import { MILLISECONDS_A_DAY, MILLISECONDS_A_MINUTE } from '../../constant'

// Shift each instant to wall time before counting midnights, including on DST days.
const calendarDay = (date, offset) =>
  Math.floor((date.valueOf() + (offset * MILLISECONDS_A_MINUTE)) / MILLISECONDS_A_DAY)

export default (o, c, d) => {
  const LT = 'h:mm A'
  const L = 'MM/DD/YYYY'
  const calendarFormat = {
    lastDay: `[Yesterday at] ${LT}`,
    sameDay: `[Today at] ${LT}`,
    nextDay: `[Tomorrow at] ${LT}`,
    nextWeek: `dddd [at] ${LT}`,
    lastWeek: `[Last] dddd [at] ${LT}`,
    sameElse: L
  }
  const proto = c.prototype
  proto.calendar = function (referenceTime, formats) {
    const format = formats || this.$locale().calendar || calendarFormat
    const reference = d(referenceTime || undefined)
    const zone = this.$x.$timezone
    const offset = this.utcOffset()
    let referenceOffset = offset
    if (zone) {
      referenceOffset = reference.tz(zone).utcOffset()
    } else if (!this.$u && this.$utils().u(this.$offset)) {
      referenceOffset = -reference.toDate().getTimezoneOffset()
    }
    const diff = calendarDay(this, offset) - calendarDay(reference, referenceOffset)
    const sameElse = 'sameElse'
    /* eslint-disable no-nested-ternary */
    const retVal = diff < -6 ? sameElse :
      diff < -1 ? 'lastWeek' :
        diff < 0 ? 'lastDay' :
          diff < 1 ? 'sameDay' :
            diff < 2 ? 'nextDay' :
              diff < 7 ? 'nextWeek' : sameElse
    /* eslint-enable no-nested-ternary */
    const currentFormat = format[retVal] || calendarFormat[retVal]
    if (typeof currentFormat === 'function') {
      return currentFormat.call(this, d())
    }
    return this.format(currentFormat)
  }
}

