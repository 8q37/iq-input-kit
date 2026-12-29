# Iraq Input Kit · إدخال البيانات العراقية

ثلاث دوال صغيرة لنماذج الحجز والمتاجر. حوّل الأرقام العربية والفارسية، وحّد صيغة الموبايل العراقي، واقرأ المبالغ الصحيحة بالدينار دون إرسال المدخلات لأي خدمة.

Copy [index.mjs](index.mjs) into a browser module or Node project. No install, database or network calls. Run the tests with `node --test test.mjs` on Node 22+.

```js
import { iraqiMobile, parseDinars, latinDigits } from './index.mjs';

iraqiMobile('٠٧٧٠ ٠٠٠ ٠٠٠٠');
// { international: '+9647700000000', local: '07700000000' }
parseDinars('١٬٢٥٠٬٠٠٠'); // 1250000
parseDinars('1,25');       // null
latinDigits('طلب ۴٢');     // 'طلب 42'
```

## Input rules

- Pass strings to preserve leading zeros. Phone and amount parsers return `null` on invalid input. Zero is a valid amount.
- Accept a local 07 plus nine digits, or replace the leading zero with +964, 00964 or 964. This checks shape only. It cannot verify allocation, ownership or reachability.
- Enter nonnegative whole dinars. Use one consistent thousands separator. Currency labels, decimals and unsafe integers are rejected.
- Report edge cases with fictional examples only. Never paste customer records into issues.

MIT · [License](LICENSE)
