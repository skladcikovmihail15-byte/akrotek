export function extractRuPhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits[0] === '8' || digits[0] === '7') {
    return ('7' + digits.slice(1)).slice(0, 11);
  }
  if (digits[0] === '9') {
    return ('7' + digits).slice(0, 11);
  }
  return ('7' + digits).slice(0, 11);
}

export function formatRuPhone(raw: string): string {
  const digits = extractRuPhoneDigits(raw);
  if (!digits) return '';
  const body = digits.slice(1);
  let out = '+7';
  if (body.length > 0) {
    out += ' (' + body.slice(0, 3);
  }
  if (body.length >= 3) {
    out += ') ' + body.slice(3, 6);
  }
  if (body.length >= 6) {
    out += '-' + body.slice(6, 8);
  }
  if (body.length >= 8) {
    out += '-' + body.slice(8, 10);
  }
  return out;
}

export function isValidRuPhone(raw: string): boolean {
  const digits = extractRuPhoneDigits(raw);
  return digits.length === 11 && digits.startsWith('7');
}
