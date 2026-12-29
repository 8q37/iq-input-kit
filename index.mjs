// Input formatting only. No network access or subscriber lookup.
export function latinDigits(text) {
  if (typeof text !== 'string') return '';
  return text.replace(/[٠-٩۰-۹]/g, c => String(c.charCodeAt(0) & 15));
}

export function iraqiMobile(text) {
  const number = latinDigits(text).replace(/[\s().\-\u200e\u200f\u061c]/gu,'');
  const match = /^(?:0|(?:\+|00)?964)(7[0-9]{9})$/.exec(number);
  if (!match) return null;
  const national = match[1];
  return { international: '+964' + national, local: '0' + national };
}

// Integer amounts only. Reject inconsistent grouping instead of guessing.
export function parseDinars(text) {
  const amount = latinDigits(text).trim();
  if (!/^(?:[0-9]+|[0-9]{1,3}([,٬ ])[0-9]{3}(?:\1[0-9]{3})*)$/.test(amount)) return null;
  const n = Number(amount.replace(/[,٬ ]/g,''));
  return Number.isSafeInteger(n) ? n : null;
}
