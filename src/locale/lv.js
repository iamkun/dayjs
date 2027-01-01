// Latvian [lv]
import dayjs from 'dayjs'

const units = {
  m: ['minūte', 'minūtes', 'minūšu', 'minūtes', 'minūtēm'],
  h: ['stunda', 'stundas', 'stundu', 'stundas', 'stundām'],
  d: ['diena', 'dienas', 'dienu', 'dienas', 'dienām'],
  M: ['mēnesis', 'mēneši', 'mēnešu', 'mēneša', 'mēnešiem'],
  y: ['gads', 'gadi', 'gadu', 'gada', 'gadiem']
}

function relativeTime(number, withoutSuffix, key) {
  const [one, many, genitive, oneWithSuffix, manyWithSuffix] = units[key[0]]
  const singular = withoutSuffix ? one : oneWithSuffix
  if (key.length === 1) return singular
  const lastTwo = number % 100
  if (number % 10 === 1 && lastTwo !== 11) return `${number} ${singular}`
  if (!withoutSuffix) return `${number} ${manyWithSuffix}`
  const useGenitive = number % 10 === 0 || (lastTwo >= 11 && lastTwo <= 19)
  return `${number} ${useGenitive ? genitive : many}`
}

const locale = {
  name: 'lv',
  weekdays: 'svētdiena_pirmdiena_otrdiena_trešdiena_ceturtdiena_piektdiena_sestdiena'.split('_'),
  months: 'janvāris_februāris_marts_aprīlis_maijs_jūnijs_jūlijs_augusts_septembris_oktobris_novembris_decembris'.split('_'),
  weekStart: 1,
  weekdaysShort: 'Sv_P_O_T_C_Pk_S'.split('_'),
  monthsShort: 'jan_feb_mar_apr_mai_jūn_jūl_aug_sep_okt_nov_dec'.split('_'),
  weekdaysMin: 'Sv_P_O_T_C_Pk_S'.split('_'),
  ordinal: n => n,
  formats: {
    LT: 'HH:mm',
    LTS: 'HH:mm:ss',
    L: 'DD.MM.YYYY.',
    LL: 'YYYY. [gada] D. MMMM',
    LLL: 'YYYY. [gada] D. MMMM, HH:mm',
    LLLL: 'YYYY. [gada] D. MMMM, dddd, HH:mm'
  },
  relativeTime: {
    future: 'pēc %s',
    past: 'pirms %s',
    s: (number, withoutSuffix) => (withoutSuffix ? 'dažas sekundes' : 'dažām sekundēm'),
    m: relativeTime,
    mm: relativeTime,
    h: relativeTime,
    hh: relativeTime,
    d: relativeTime,
    dd: relativeTime,
    M: relativeTime,
    MM: relativeTime,
    y: relativeTime,
    yy: relativeTime
  }
}

dayjs.locale(locale, null, true)

export default locale

