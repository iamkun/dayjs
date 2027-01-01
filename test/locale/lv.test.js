import dayjs from '../../src'
import '../../src/locale/lv'
import relativeTime from '../../src/plugin/relativeTime'

dayjs.extend(relativeTime)

const reference = dayjs('2024-01-15 12:00').locale('lv')

it('Declines Latvian durations without a suffix', () => {
  expect(reference.add(5, 'second').from(reference, true)).toBe('dažas sekundes')
  expect(reference.add(1, 'minute').from(reference, true)).toBe('minūte')
  expect(reference.add(2, 'hour').from(reference, true)).toBe('2 stundas')
  expect(reference.add(2, 'month').from(reference, true)).toBe('2 mēneši')
  expect(reference.add(10, 'month').from(reference, true)).toBe('10 mēnešu')
  expect(reference.add(11, 'minute').from(reference, true)).toBe('11 minūšu')
  expect(reference.add(21, 'day').from(reference, true)).toBe('21 diena')
})

it('Uses singular forms for Latvian counts ending in 1 except 11', () => {
  expect(reference.add(21, 'minute').from(reference)).toBe('pēc 21 minūtes')
  expect(reference.subtract(21, 'day').from(reference)).toBe('pirms 21 dienas')
  expect(reference.add(11, 'minute').from(reference)).toBe('pēc 11 minūtēm')
  expect(reference.add(111, 'year').from(reference)).toBe('pēc 111 gadiem')
  expect(reference.add(121, 'year').from(reference)).toBe('pēc 121 gada')
})
