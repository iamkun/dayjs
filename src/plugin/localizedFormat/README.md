# LocalizedFormat

The `LocalizedFormat` plugin adds the `S` token for a locale's short date
without a year. For example:

```js
import dayjs from 'dayjs'
import localizedFormat from 'dayjs/plugin/localizedFormat'
import 'dayjs/locale/en-gb'
import 'dayjs/locale/fi'

dayjs.extend(localizedFormat)

dayjs('2020-01-13').format('S') // '01/13' (English)
dayjs('2020-01-13').locale('en-gb').format('S') // '13/01'
dayjs('2020-01-31').locale('fi').format('S') // '31.1.'
```

Locales without an `S` format use the English `MM/DD` fallback. A locale can
provide its own format with `formats.S`. This is a formatting token;
`CustomParseFormat` keeps its existing `S`, `SS`, and `SSS` fractional-second
parsing tokens.
