// Arabic [ar]
import dayjs from 'dayjs'

const months = 'يناير_فبراير_مارس_أبريل_مايو_يونيو_يوليو_أغسطس_سبتمبر_أكتوبر_نوفمبر_ديسمبر'.split('_')

const symbolMap = {
  1: '١',
  2: '٢',
  3: '٣',
  4: '٤',
  5: '٥',
  6: '٦',
  7: '٧',
  8: '٨',
  9: '٩',
  0: '٠'
}

const numberMap = {
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
  '٠': '0'
}

const fromArabNumeralsRegex = /[١٢٣٤٥٦٧٨٩٠]/g
const fromArabComaRegex = /،/g

const toArabNumeralsRegex = /\d/g
const toArabComaRegex = /,/g

const arabicDigits = '٠١٢٣٤٥٦٧٨٩'

// A count reaches these functions as the text postformat produced, which can be Arabic-Indic.
const countOf = value => Number(String(value).replace(/[٠-٩]/g, digit => arabicDigits.indexOf(digit)))

// CLDR Arabic categories: two (dual), few (3-10), many (11-99), other. One never reaches these
// keys (the plugin uses the unit's singular entry) and zero falls back to the previous threshold,
// so neither needs an entry here.
const plural = (count, withoutSuffix, forms) => {
  const number = countOf(count)
  const mod100 = number % 100
  if (number === 2) return withoutSuffix ? forms.two[0] : forms.two[1]
  if (mod100 >= 3 && mod100 <= 10) return forms.few.replace('%d', count)
  if (mod100 >= 11 && mod100 <= 99) return forms.many.replace('%d', count)
  return forms.other.replace('%d', count)
}

const locale = {
  name: 'ar',
  weekdays: 'الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت'.split('_'),
  weekdaysShort: 'أحد_إثنين_ثلاثاء_أربعاء_خميس_جمعة_سبت'.split('_'),
  weekdaysMin: 'ح_ن_ث_ر_خ_ج_س'.split('_'),
  months,
  monthsShort: months,
  weekStart: 6,
  meridiem: hour => (hour > 12 ? 'م' : 'ص'),
  relativeTime: {
    future: 'بعد %s',
    past: 'منذ %s',
    s: 'ثانية واحدة',
    m: 'دقيقة واحدة',
    mm: (count, withoutSuffix) => plural(count, withoutSuffix, {
      two: ['دقيقتان', 'دقيقتين'],
      few: '%d دقائق',
      many: '%d دقيقة',
      other: '%d دقيقة'
    }),
    h: 'ساعة واحدة',
    hh: (count, withoutSuffix) => plural(count, withoutSuffix, {
      two: ['ساعتان', 'ساعتين'],
      few: '%d ساعات',
      many: '%d ساعة',
      other: '%d ساعة'
    }),
    d: 'يوم واحد',
    dd: (count, withoutSuffix) => plural(count, withoutSuffix, {
      two: ['يومان', 'يومين'],
      few: '%d أيام',
      many: '%d يومًا',
      other: '%d يوم'
    }),
    M: 'شهر واحد',
    MM: (count, withoutSuffix) => plural(count, withoutSuffix, {
      two: ['شهران', 'شهرين'],
      few: '%d أشهر',
      many: '%d شهرًا',
      other: '%d شهر'
    }),
    y: 'عام واحد',
    yy: (count, withoutSuffix) => plural(count, withoutSuffix, {
      two: ['عامان', 'عامين'],
      few: '%d أعوام',
      many: '%d عامًا',
      other: '%d عام'
    })
  },
  preparse(string) {
    return string
      .replace(
        fromArabNumeralsRegex,
        match => numberMap[match]
      )
      .replace(fromArabComaRegex, ',')
  },
  postformat(string) {
    return string
      .replace(toArabNumeralsRegex, match => symbolMap[match])
      .replace(toArabComaRegex, '،')
  },
  ordinal: n => n,
  formats: {
    LT: 'HH:mm',
    LTS: 'HH:mm:ss',
    L: 'D/‏M/‏YYYY',
    LL: 'D MMMM YYYY',
    LLL: 'D MMMM YYYY HH:mm',
    LLLL: 'dddd D MMMM YYYY HH:mm'
  }
}

dayjs.locale(locale, null, true)

export default locale
