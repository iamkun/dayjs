import dayjs from '../../src'
import businessDays from '../../src/plugin/businessDays'

dayjs.extend(businessDays)

describe('isWeekend', () => {
  it('is true on Saturday and Sunday', () => {
    expect(dayjs('2026-12-05').isWeekend()).toBe(true) // Saturday
    expect(dayjs('2026-12-06').isWeekend()).toBe(true) // Sunday
  })

  it('is false on weekdays', () => {
    expect(dayjs('2026-12-04').isWeekend()).toBe(false) // Friday
    expect(dayjs('2026-12-07').isWeekend()).toBe(false) // Monday
  })
})

describe('businessDaysUntil', () => {
  it('counts weekdays after the start date up to and including the end', () => {
    expect(dayjs('2026-12-07').businessDaysUntil('2026-12-11')).toBe(4) // Mon -> Fri
  })

  it('skips the weekend', () => {
    expect(dayjs('2026-12-04').businessDaysUntil('2026-12-07')).toBe(1) // Fri -> Mon
    expect(dayjs('2026-12-04').businessDaysUntil('2026-12-08')).toBe(2) // Fri -> Tue
  })

  it('returns a negative count when going backwards', () => {
    expect(dayjs('2026-12-11').businessDaysUntil('2026-12-07')).toBe(-4)
  })

  it('returns zero for the same day and for a weekend-only span', () => {
    expect(dayjs('2026-12-07').businessDaysUntil('2026-12-07')).toBe(0)
    expect(dayjs('2026-12-05').businessDaysUntil('2026-12-06')).toBe(0)
  })

  it('excludes configured holidays', () => {
    const opts = { holidays: ['2026-12-09'] }
    expect(dayjs('2026-12-07').businessDaysUntil('2026-12-11', opts)).toBe(3)
  })

  it('ignores holiday dates that fall on a weekend', () => {
    const opts = { holidays: ['2026-12-05'] }
    expect(dayjs('2026-12-04').businessDaysUntil('2026-12-07', opts)).toBe(1)
  })
})

describe('addBusinessDays', () => {
  it('skips weekends when adding', () => {
    expect(dayjs('2026-12-04').addBusinessDays(1).format('YYYY-MM-DD')).toBe('2026-12-07')
    expect(dayjs('2026-12-07').addBusinessDays(4).format('YYYY-MM-DD')).toBe('2026-12-11')
  })

  it('skips weekends when subtracting', () => {
    expect(dayjs('2026-12-07').addBusinessDays(-1).format('YYYY-MM-DD')).toBe('2026-12-04')
  })

  it('returns the same day for zero', () => {
    expect(dayjs('2026-12-07').addBusinessDays(0).format('YYYY-MM-DD')).toBe('2026-12-07')
  })

  it('skips holidays', () => {
    const opts = { holidays: ['2026-12-08'] }
    expect(dayjs('2026-12-07').addBusinessDays(1, opts).format('YYYY-MM-DD')).toBe('2026-12-09')
  })
})
