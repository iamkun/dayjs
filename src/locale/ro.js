// Romanian [ro]
import dayjs from 'dayjs'

const plural = unit => (number) => {
  const lastTwo = number % 100
  const useDe = number >= 20 && number % 1 === 0 && (lastTwo === 0 || lastTwo >= 20)
  return `${number}${useDe ? ' de ' : ' '}${unit}`
}

const locale = {
  name: 'ro',
  weekdays: 'Duminică_Luni_Marți_Miercuri_Joi_Vineri_Sâmbătă'.split('_'),
  weekdaysShort: 'Dum_Lun_Mar_Mie_Joi_Vin_Sâm'.split('_'),
  weekdaysMin: 'Du_Lu_Ma_Mi_Jo_Vi_Sâ'.split('_'),
  months: 'Ianuarie_Februarie_Martie_Aprilie_Mai_Iunie_Iulie_August_Septembrie_Octombrie_Noiembrie_Decembrie'.split('_'),
  monthsShort: 'Ian._Febr._Mart._Apr._Mai_Iun._Iul._Aug._Sept._Oct._Nov._Dec.'.split('_'),
  weekStart: 1,
  formats: {
    LT: 'H:mm',
    LTS: 'H:mm:ss',
    L: 'DD.MM.YYYY',
    LL: 'D MMMM YYYY',
    LLL: 'D MMMM YYYY H:mm',
    LLLL: 'dddd, D MMMM YYYY H:mm'
  },
  relativeTime: {
    future: 'peste %s',
    past: 'acum %s',
    s: 'câteva secunde',
    m: 'un minut',
    mm: plural('minute'),
    h: 'o oră',
    hh: plural('ore'),
    d: 'o zi',
    dd: plural('zile'),
    M: 'o lună',
    MM: plural('luni'),
    y: 'un an',
    yy: plural('ani')
  },
  ordinal: n => n
}

dayjs.locale(locale, null, true)

export default locale
