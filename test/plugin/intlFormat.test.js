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
