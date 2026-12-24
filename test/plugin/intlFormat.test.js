import MockDate from 'mockdate'
import dayjs from '../../src'
import '../../src/locale/de'
import intlFormat from '../../src/plugin/intlFormat'

dayjs.extend(intlFormat)

beforeEach(() => {
  MockDate.set(new Date())
})

afterEach(() => {
  MockDate.reset()
})

const date = new Date(2020, 0, 15, 13, 45, 30)

it('Formats with default options and instance locale', () => {
  expect(dayjs(date).intlFormat())
    .toBe(new Intl.DateTimeFormat('en').format(date))
})

it('Passes Intl.DateTimeFormat options', () => {
  const opts = { year: 'numeric', month: 'long', day: 'numeric' }
  expect(dayjs(date).intlFormat(opts))
    .toBe(new Intl.DateTimeFormat('en', opts).format(date))
})

it('Uses instance locale $L', () => {
  const opts = { month: 'long' }
  expect(dayjs(date).locale('de').intlFormat(opts))
    .toBe(new Intl.DateTimeFormat('de', opts).format(date))
})

it('Locale argument overrides instance locale', () => {
  const opts = { weekday: 'long' }
  expect(dayjs(date).locale('de').intlFormat(opts, 'fr'))
    .toBe(new Intl.DateTimeFormat('fr', opts).format(date))
  expect(dayjs(date).intlFormat(opts, ['ja', 'en']))
    .toBe(new Intl.DateTimeFormat(['ja', 'en'], opts).format(date))
})

it('Falls back to runtime default for an unsupported locale tag', () => {
  expect(dayjs(date).intlFormat({ year: 'numeric' }, 'not_a_valid_tag!'))
    .toBe(new Intl.DateTimeFormat(undefined, { year: 'numeric' }).format(date))
})

it('Returns Invalid Date like format()', () => {
  const d = dayjs('bad date')
  expect(d.intlFormat()).toBe(d.format())
  expect(d.intlFormat()).toBe('Invalid Date')
})

describe('Preserves the instance time zone by default', () => {
  const dayjsUtc = require('../../src/plugin/utc')
  const dayjsTimezone = require('../../src/plugin/timezone')
  dayjs.extend(dayjsUtc.default || dayjsUtc)
  dayjs.extend(dayjsTimezone.default || dayjsTimezone)
  const dateOpts = { year: 'numeric', month: '2-digit', day: '2-digit' }

  it('Uses the named zone of a timezone-plugin instance', () => {
    const d = dayjs.utc('2026-01-01T01:30:00Z').tz('America/Los_Angeles')
    expect(d.format('YYYY-MM-DD')).toBe('2025-12-31')
    expect(d.intlFormat(dateOpts, 'en-CA')).toBe('2025-12-31')
  })

  it('Uses UTC for a UTC-mode instance', () => {
    const opts = { ...dateOpts, hour: '2-digit', minute: '2-digit', hour12: false }
    const d = dayjs.utc('2026-01-01T01:30:00Z')
    expect(d.intlFormat(opts, 'en-CA')).toBe(new Intl.DateTimeFormat('en-CA', { ...opts, timeZone: 'UTC' }).format(d.toDate()))
  })

  it('Uses a fixed UTC offset set with utcOffset()', () => {
    const opts = { ...dateOpts, hour: '2-digit', minute: '2-digit', hour12: false }
    const d = dayjs('2026-01-01T01:30:00Z').utcOffset(-480)
    expect(d.format('YYYY-MM-DD HH:mm')).toBe('2025-12-31 17:30')
    expect(d.intlFormat(opts, 'en-CA')).toBe('2025-12-31, 17:30')
  })

  it('Explicit options.timeZone wins over the instance zone', () => {
    const d = dayjs.utc('2026-01-01T01:30:00Z').tz('America/Los_Angeles')
    expect(d.intlFormat({ ...dateOpts, timeZone: 'UTC' }, 'en-CA')).toBe('2026-01-01')
    expect(d.intlFormat({ ...dateOpts, timeZone: 'Asia/Tokyo' }, 'en-CA')).toBe('2026-01-01')
  })

  it('Does not mutate the options object passed by the caller', () => {
    const opts = { ...dateOpts }
    dayjs.utc('2026-01-01T01:30:00Z').intlFormat(opts, 'en-CA')
    expect(opts.timeZone).toBeUndefined()
  })
})
