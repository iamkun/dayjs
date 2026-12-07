import dayjs from '../../src'
import localeData from '../../src/plugin/localeData'
import customParseFormat from '../../src/plugin/customParseFormat'
import preParsePostFormat from '../../src/plugin/preParsePostFormat'
import utc from '../../src/plugin/utc'
import ar from '../../src/locale/ar'
import bn from '../../src/locale/bn'

dayjs.extend(localeData)
dayjs.extend(customParseFormat)
dayjs.extend(preParsePostFormat)
dayjs.extend(utc)

beforeEach(() => {
  dayjs.locale('en')
})

afterEach(() => {
  dayjs.locale('en')
})

const locales = [ar, bn]
locales.forEach((locale) => {
  it(`preparses the explicitly selected ${locale.name} locale`, () => {
    const input = locale.postformat('2026-10-09')
    const parsed = dayjs(input, 'YYYY-MM-DD', locale.name)
    expect(parsed.isValid()).toBe(true)
    expect(parsed.locale()).toBe(locale.name)
    expect(parsed.locale('en').format('YYYY-MM-DD')).toBe('2026-10-09')
    expect(dayjs.locale()).toBe('en')
  })

  it(`preparses the explicitly selected ${locale.name} locale in UTC`, () => {
    const input = locale.postformat('2026-10-09 15:24:36')
    const parsed = dayjs.utc(input, 'YYYY-MM-DD HH:mm:ss', locale.name)
    expect(parsed.isValid()).toBe(true)
    expect(parsed.toISOString()).toBe('2026-10-09T15:24:36.000Z')
  })

  it(`preparses the explicitly selected ${locale.name} locale with format arrays`, () => {
    const input = locale.postformat('2026-10-09')
    const parsed = dayjs(input, ['YYYY/MM/DD', 'YYYY-MM-DD'], locale.name)
    expect(parsed.isValid()).toBe(true)
    expect(parsed.locale('en').format('YYYY-MM-DD')).toBe('2026-10-09')
  })
})

it('uses the global locale when no locale argument is supplied', () => {
  dayjs.locale('ar')
  const input = ar.postformat('2026-10-09')
  expect(dayjs(input, 'YYYY-MM-DD').locale('en').format('YYYY-MM-DD')).toBe('2026-10-09')
})

it('does not preparse with the global locale when English is explicitly selected', () => {
  dayjs.locale('ar')
  const input = ar.postformat('2026-10-09')
  expect(dayjs(input, 'YYYY-MM-DD', 'en').isValid()).toBe(false)
})


locales.forEach((locale) => {
  it(`keeps the global ${locale.name} locale when the format is undefined`, () => {
    dayjs.locale(locale.name)
    const input = locale.postformat('2026-10-09')
    const parsed = dayjs(input, undefined, 'en')
    expect(parsed.isValid()).toBe(true)
    expect(parsed.locale('en').format('YYYY-MM-DD')).toBe('2026-10-09')
    expect(dayjs.utc(input, undefined, 'en').toISOString()).toBe('2026-10-09T00:00:00.000Z')
  })
})
