import moment from 'moment'
import MockDate from 'mockdate'
import 'moment/locale/oc-lnc'
import dayjs from '../../src'
import relativeTime from '../../src/plugin/relativeTime'
import localizedFormat from '../../src/plugin/localizedFormat'
import localeData from '../../src/plugin/localeData'
import updateLocale from '../../src/plugin/updateLocale'
import customParseFormat from '../../src/plugin/customParseFormat'
import ocLocale from '../../src/locale/oc'
import '../../src/locale/oc-lnc'

dayjs.extend(relativeTime)
dayjs.extend(localizedFormat)
dayjs.extend(localeData)
dayjs.extend(updateLocale)
dayjs.extend(customParseFormat)

beforeEach(() => {
  MockDate.set(new Date())
})

afterEach(() => {
  MockDate.reset()
})

it('exports default locale object with name oc', () => {
  expect(ocLocale).toBeDefined()
  expect(ocLocale.name).toBe('oc')
  expect(ocLocale.weekStart).toBe(1)
})

it('Format all 12 months in full and short form', () => {
  const months = [
    'genièr', 'febrièr', 'març', 'abrial', 'mai', 'junh',
    'julhet', 'agost', 'setembre', 'octòbre', 'novembre', 'decembre'
  ]
  const monthsShort = [
    'gen', 'feb', 'març', 'abr', 'mai', 'junh',
    'julh', 'ago', 'set', 'oct', 'nov', 'dec'
  ]

  months.forEach((m, idx) => {
    const d = dayjs(`2023-${String(idx + 1).padStart(2, '0')}-15`).locale('oc')
    expect(d.format('MMMM')).toBe(m)
    expect(d.format('MMM')).toBe(monthsShort[idx])
  })
})

it('Format all 7 weekdays in full, short and min form', () => {
  const weekdays = [
    'dimenge', 'diluns', 'dimars', 'dimècres', 'dijòus', 'divendres', 'dissabte'
  ]
  const weekdaysShort = ['Dg', 'Dl', 'Dm', 'Dc', 'Dj', 'Dv', 'Ds']
  const weekdaysMin = ['dg', 'dl', 'dm', 'dc', 'dj', 'dv', 'ds']

  // 2023-05-14 was Sunday
  weekdays.forEach((w, idx) => {
    const d = dayjs('2023-05-14').add(idx, 'day').locale('oc')
    expect(d.format('dddd')).toBe(w)
    expect(d.format('ddd')).toBe(weekdaysShort[idx])
    expect(d.format('dd')).toBe(weekdaysMin[idx])
  })
})

it('Format Month and Weekday with locale function matches oc-lnc', () => {
  for (let i = 0; i <= 7; i += 1) {
    const dayjsOC = dayjs().locale('oc').add(i, 'day')
    const dayjsLNC = dayjs().locale('oc-lnc').add(i, 'day')
    const testFormat1 = 'MMMM'
    const testFormat2 = 'MMM'
    const testFormat3 = 'dddd'
    const testFormat4 = 'ddd'
    const testFormat5 = 'dd'
    expect(dayjsOC.format(testFormat1)).toEqual(dayjsLNC.format(testFormat1))
    expect(dayjsOC.format(testFormat2)).toEqual(dayjsLNC.format(testFormat2))
    expect(dayjsOC.format(testFormat3)).toEqual(dayjsLNC.format(testFormat3))
    expect(dayjsOC.format(testFormat4)).toEqual(dayjsLNC.format(testFormat4))
    expect(dayjsOC.format(testFormat5)).toEqual(dayjsLNC.format(testFormat5))
  }
})

it('Format with localizedFormat tokens', () => {
  const d = dayjs('2023-05-15 14:30:45').locale('oc')
  expect(d.format('L')).toBe('15/05/2023')
  expect(d.format('LT')).toBe('14:30')
  expect(d.format('LTS')).toBe('14:30:45')
  expect(d.format('LL')).toBe('15 mai de 2023')
  expect(d.format('LLL')).toBe('15 mai de 2023 a 14:30')
  expect(d.format('LLLL')).toBe('diluns 15 mai de 2023 a 14:30')
})

it('supports lowercase localized format tokens l, ll, lll, llll', () => {
  const d = dayjs('2023-05-15 14:30:45').locale('oc')
  expect(d.format('l')).toBe('15/5/2023')
  expect(d.format('ll')).toBe('15 mai de 2023')
  expect(d.format('lll')).toBe('15 mai de 2023 a 14:30')
  expect(d.format('llll')).toBe('Dl 15 mai de 2023 a 14:30')
})

it('RelativeTime: Time from X', () => {
  const T = [
    [44.4, 'second'], // a few seconds
    [89.5, 'second'], // a minute
    [130, 'second'], // two minutes
    [43, 'minute'], // 44 minutes
    [1, 'hour'], // 1 hour
    [21, 'hour'], // 21 hours
    [2, 'day'], // 2 days
    [25, 'day'], // 25 days
    [2, 'month'], // 2 months
    [10, 'month'], // 10 months
    [18, 'month'], // 2 years
    [15, 'year'] // 15 years
  ]

  T.forEach((t) => {
    dayjs.locale('oc')
    moment.locale('oc-lnc')
    expect(dayjs().from(dayjs().add(t[0], t[1])))
      .toBe(moment().from(moment().add(t[0], t[1])))
  })
})

it('RelativeTime: past time with suffix', () => {
  dayjs.locale('oc')
  const base = dayjs('2023-05-15 12:00:00')
  expect(base.from(base.add(2, 'hour'))).toBe('fa 2 oras')
  expect(base.from(base.subtract(2, 'hour'))).toBe("d'aquí 2 oras")
})

it('Ordinal function', () => {
  dayjs.locale('oc')
  expect(dayjs().$locale().ordinal(1)).toBe('1º')
  expect(dayjs().$locale().ordinal(2)).toBe('2º')
})

it('sets global and instance locale to oc', () => {
  dayjs.locale('oc')
  expect(dayjs.locale()).toBe('oc')
  expect(dayjs().locale()).toBe('oc')
})

it('handles case-insensitivity when setting locale', () => {
  expect(dayjs().locale('OC').locale()).toBe('oc')
  expect(dayjs().locale('Oc').locale()).toBe('oc')
  dayjs.locale('OC')
  expect(dayjs.locale()).toBe('oc')
})

it('falls back from dialect subtags like oc-lengadoc to oc', () => {
  dayjs.locale('oc')
  expect(dayjs().locale('oc-lengadoc').locale()).toBe('oc')
  expect(dayjs().locale('oc-FR').locale()).toBe('oc')
})

it('works with localeData plugin', () => {
  dayjs.locale('oc')
  const ld = dayjs().localeData()
  expect(ld.firstDayOfWeek()).toBe(1)
  expect(ld.months()).toHaveLength(12)
  expect(ld.monthsShort()).toHaveLength(12)
  expect(ld.weekdays()).toHaveLength(7)
  expect(ld.weekdaysMin()).toHaveLength(7)
  expect(ld.weekdaysShort()).toHaveLength(7)
  expect(ld.longDateFormat('L')).toBe('DD/MM/YYYY')
  expect(ld.longDateFormat('LLLL')).toBe('dddd D MMMM [de] YYYY [a] H:mm')
})

it('works with customParseFormat plugin in oc locale', () => {
  const parsed = dayjs('15 mai 2023', 'D MMMM YYYY', 'oc')
  expect(parsed.isValid()).toBe(true)
  expect(parsed.year()).toBe(2023)
  expect(parsed.month()).toBe(4) // May is 0-indexed 4
  expect(parsed.date()).toBe(15)
})

it('supports updateLocale plugin on oc locale', () => {
  dayjs.updateLocale('oc', {
    weekStart: 0
  })
  expect(dayjs().locale('oc').$locale().weekStart).toBe(0)

  // Reset back to 1
  dayjs.updateLocale('oc', {
    weekStart: 1
  })
  expect(dayjs().locale('oc').$locale().weekStart).toBe(1)
})

it('preserves backward compatibility with oc-lnc', () => {
  dayjs.locale('oc-lnc')
  expect(dayjs.locale()).toBe('oc-lnc')
  expect(dayjs().locale()).toBe('oc-lnc')
  expect(dayjs('2023-05-15').locale('oc-lnc').format('dddd')).toBe('diluns')
  expect(dayjs('2023-05-15').locale('oc-lnc').format('LL')).toBe('15 mai de 2023')
})

it('switches between global locales correctly', () => {
  dayjs.locale('en')
  expect(dayjs('2023-05-15').format('dddd')).toBe('Monday')
  dayjs.locale('oc')
  expect(dayjs('2023-05-15').format('dddd')).toBe('diluns')
  dayjs.locale('oc-lnc')
  expect(dayjs('2023-05-15').format('dddd')).toBe('diluns')
  dayjs.locale('en')
  expect(dayjs('2023-05-15').format('dddd')).toBe('Monday')
})

it('switches instance locales independently without mutating original', () => {
  const dEn = dayjs('2023-05-15').locale('en')
  const dOc = dEn.locale('oc')
  const dLnc = dEn.locale('oc-lnc')

  expect(dEn.format('dddd')).toBe('Monday')
  expect(dOc.format('dddd')).toBe('diluns')
  expect(dLnc.format('dddd')).toBe('diluns')

  const dOcBackToEn = dOc.locale('en')
  expect(dOcBackToEn.format('dddd')).toBe('Monday')
  expect(dOc.format('dddd')).toBe('diluns')
})

it('startOf and endOf week respect weekStart 1 (Monday to Sunday) in Occitan', () => {
  // 2023-05-17 was Wednesday
  const dOc = dayjs('2023-05-17').locale('oc')
  const startOc = dOc.startOf('week')
  const endOc = dOc.endOf('week')

  // Monday of that week is 2023-05-15
  expect(startOc.format('YYYY-MM-DD')).toBe('2023-05-15')
  expect(startOc.format('dddd')).toBe('diluns')

  // Sunday of that week is 2023-05-21
  expect(endOc.format('YYYY-MM-DD')).toBe('2023-05-21')
  expect(endOc.format('dddd')).toBe('dimenge')

  // In default English (weekStart: 0 / Sunday), startOf week is 2023-05-14
  const dEn = dayjs('2023-05-17').locale('en')
  expect(dEn.startOf('week').format('YYYY-MM-DD')).toBe('2023-05-14')
  expect(dEn.endOf('week').format('YYYY-MM-DD')).toBe('2023-05-20')
})

it('formats invalid date appropriately in oc locale', () => {
  expect(dayjs('invalid').locale('oc').format()).toBe('Invalid Date')
})
