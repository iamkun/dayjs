import moment from 'moment'
import MockDate from 'mockdate'
import dayjs from '../../src'
import relativeTime from '../../src/plugin/relativeTime'
import preParsePostFormat from '../../src/plugin/preParsePostFormat'
import localeData from '../../src/plugin/localeData'
import '../../src/locale/ar'

dayjs.extend(localeData)
dayjs.extend(relativeTime)
dayjs.extend(preParsePostFormat)

beforeEach(() => {
  MockDate.set(new Date())
})

afterEach(() => {
  MockDate.reset()
})

it('Format Month with locale function', () => {
  for (let i = 0; i <= 7; i += 1) {
    const dayjsAR = dayjs().locale('ar').add(i, 'day')
    const momentAR = moment().locale('ar').add(i, 'day')
    const testFormat1 = 'DD MMMM YYYY MMM'
    const testFormat2 = 'MMMM'
    const testFormat3 = 'MMM'
    expect(dayjsAR.format(testFormat1)).toEqual(momentAR.format(testFormat1))
    expect(dayjsAR.format(testFormat2)).toEqual(momentAR.format(testFormat2))
    expect(dayjsAR.format(testFormat3)).toEqual(momentAR.format(testFormat3))
  }
})

it('Preparse with locale function', () => {
  for (let i = 0; i <= 7; i += 1) {
    dayjs.locale('ar')
    const momentAR = moment().locale('ar').add(i, 'day')
    expect(dayjs(momentAR.format()).format()).toEqual(momentAR.format())
  }
})

it('RelativeTime: Time from X gets formatted', () => {
  const T = [
    [44.4, 'second', 'منذ ثانية واحدة']
  ]

  T.forEach((t) => {
    dayjs.locale('ar')
    expect(dayjs().from(dayjs().add(t[0], t[1])))
      .toBe(t[2])
  })
})

it('Format meridiem with locale function', () => {
  for (let i = 0; i <= 23; i += 1) {
    const hour = dayjs()
      .startOf('day')
      .add(i, 'hour')
    const meridiem = i > 12 ? 'م' : 'ص'
    expect(hour.locale('ar').format('A')).toBe(`${meridiem}`)
  }
})

it('uses the Arabic plural categories for relative time', () => {
  const base = dayjs('2026-01-01')
  const at = (count, unit) => base.add(count, unit).from(base, true)
  expect(at(3, 'minute')).toBe('٣ دقائق')
  expect(at(2, 'day')).toBe('يومان')
  expect(at(3, 'day')).toBe('٣ أيام')
  expect(at(11, 'day')).toBe('١١ يومًا')
  expect(at(2, 'month')).toBe('شهران')
  expect(at(100, 'year')).toBe('١٠٠ عام')
})

it('uses the dual in the genitive case when a suffix is shown', () => {
  const base = dayjs('2026-01-01')
  expect(base.add(2, 'day').from(base)).toBe('بعد يومين')
})
