// eslint-disable-next-line import/prefer-default-export
export const t = format =>
  format.replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g, (_, a, b) => a || b.slice(1))

export const englishFormats = {
  S: 'MM/DD',
  LTS: 'h:mm:ss A',
  LT: 'h:mm A',
  L: 'MM/DD/YYYY',
  LL: 'MMMM D, YYYY',
  LLL: 'MMMM D, YYYY h:mm A',
  LLLL: 'dddd, MMMM D, YYYY h:mm A'
}

export const u = (formatStr, formats, expandShortDate = false) => formatStr.replace(/(\[[^\]]+])|(S+|LTS?|l{1,4}|L{1,4})/g, (_, a, b) => {
  if (a) return a
  if (b[0] === 'S') return expandShortDate && b === 'S' ? formats.S || englishFormats.S : b
  const B = b && b.toUpperCase()
  return formats[b] || englishFormats[b] || t(formats[B])
})
