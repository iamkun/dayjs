export default (option, Dayjs, dayjs) => {
  const toKey = d => d.format('YYYY-MM-DD')

  const isBusinessDay = d => d.day() !== 0 && d.day() !== 6

  const holidaySet = opts =>
    new Set(((opts && opts.holidays) || []).map(h => dayjs(h).format('YYYY-MM-DD')))

  Dayjs.prototype.isWeekend = function () {
    return this.day() === 0 || this.day() === 6
  }

  Dayjs.prototype.businessDaysUntil = function (target, opts) {
    let start = this.startOf('day')
    let end = dayjs(target).startOf('day')
    let sign = 1

    if (end.isBefore(start)) {
      const swap = start
      start = end
      end = swap
      sign = -1
    }

    const holidays = holidaySet(opts)
    let count = 0
    let cursor = start.add(1, 'day')

    while (cursor.isBefore(end) || cursor.isSame(end)) {
      if (isBusinessDay(cursor) && !holidays.has(toKey(cursor))) count += 1
      cursor = cursor.add(1, 'day')
    }

    return count * sign
  }

  Dayjs.prototype.addBusinessDays = function (amount, opts) {
    const step = amount < 0 ? -1 : 1
    const holidays = holidaySet(opts)
    let remaining = Math.abs(amount)
    let cursor = this

    while (remaining > 0) {
      cursor = cursor.add(step, 'day')
      if (isBusinessDay(cursor) && !holidays.has(toKey(cursor))) remaining -= 1
    }

    return cursor
  }
}
