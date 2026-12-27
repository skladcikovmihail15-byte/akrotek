import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function extractRuPhoneDigits(raw) {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits[0] === '8' || digits[0] === '7') return ('7' + digits.slice(1)).slice(0, 11);
  return ('7' + digits).slice(0, 11);
}

function isValidRuPhone(raw) {
  const digits = extractRuPhoneDigits(raw);
  return digits.length === 11 && digits.startsWith('7');
}

// 1. Phone mask/validation assertions
assert.equal(isValidRuPhone('+7 982 014-19-19'), true);
assert.equal(isValidRuPhone('8 (982) 014-19-19'), true);
assert.equal(isValidRuPhone('9820141919'), true);
assert.equal(isValidRuPhone('+7 (982) 014-19'), false);
assert.equal(isValidRuPhone(''), false);

// 2. Content & strict constraints assertions across src/
function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const files = walk(path.resolve('src'));
let allText = '';
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  allText += '\n' + content;
  assert.equal(/lorem ipsum/i.test(content), false, `Lorem Ipsum found in ${file}`);
  assert.equal(/[А-Яа-яЁё»]\s*!(?!=)/.test(content), false, `Exclamation mark in Russian text in ${file}`);
}

assert.equal(allText.includes('6685220044'), true, 'Missing INN');
assert.equal(allText.includes('СРО-С-109-11122009'), true, 'Missing SRO');
assert.equal(allText.includes('https://max.ru/u/f9LHodD0cOLaNpszxVITLijppvYbZIj6ERhgC3_e9JSa12_avkFip3syaNw'), true, 'Missing MAX messenger URL');
assert.equal(allText.includes('Kartochka_OOO_SMK_AKROTEK_2.pdf'), true, 'Missing company card PDF');

console.log('VERIFY_OK: phone validation + content constraints passed across', files.length, 'source files.');
