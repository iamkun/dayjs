import dayjs from '../../src'
import customParseFormat from '../../src/plugin/customParseFormat'
import '../../src/locale/ca'

dayjs.extend(customParseFormat)

it('formats Catalan weekdays and months in lowercase', () => {
  const date = dayjs('2024-08-05').locale('ca')
  expect(date.format('dddd ddd dd')).toBe('dilluns dl. dl')
  expect(date.format('MMMM MMM')).toBe('agost ag.')
})

it('parses lowercase Catalan month names in strict mode', () => {
  expect(dayjs('agost 2024', 'MMMM YYYY', 'ca', true).format('YYYY-MM-DD'))
    .toBe('2024-08-01')
})
