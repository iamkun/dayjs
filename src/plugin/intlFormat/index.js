import { INVALID_DATE_STRING } from '../../constant'

export default (o, c) => {
  c.prototype.intlFormat = function (options, locale) {
    if (!this.isValid()) return (this.$locale().invalidDate || INVALID_DATE_STRING)
    const loc = locale || this.$L
    try {
      return new Intl.DateTimeFormat(loc, options).format(this.toDate())
    } catch (e) {
      return new Intl.DateTimeFormat(undefined, options).format(this.toDate())
    }
  }
}
