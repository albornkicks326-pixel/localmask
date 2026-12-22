const assert = require('assert');
const { redactText, restoreText, parseCustomRules, isValidLuhn, isValidIPv6 } = require('../src/text-redactor.js');

function runTests() {
  // 1. Luhn & IPv6 validation
  assert.strictEqual(isValidLuhn('6222020200112230'), true);
  assert.strictEqual(isValidLuhn('6222020200112231'), false);
  assert.strictEqual(isValidIPv6('2001:0db8:85a3:0000:0000:8a2e:0370:7334'), true);
  assert.strictEqual(isValidIPv6('fe80::1'), true);
  assert.strictEqual(isValidIPv6('12:30:45'), false);

  // 2. P0-1: JSON sensitive fields remain valid JSON after redaction
  const jsonInput = JSON.stringify({
    password: 'DEMO_ONLY_NOT_REAL',
    api_key: 'DEMO_ONLY_NOT_REAL',
    access_token: 'DEMO_ONLY_NOT_REAL',
    client_secret: 'DEMO_ONLY_NOT_REAL',
    public_name: 'localmask'
  }, null, 2);

  for (const style of ['mask', 'redacted', 'reversible']) {
    const res = redactText(jsonInput, { style });
    assert.strictEqual(res.totalCount, 4, `JSON failed for style=${style}`);
    assert(!res.output.includes('DEMO_ONLY_NOT_REAL'));
    const parsed = JSON.parse(res.output);
    assert.strictEqual(parsed.public_name, 'localmask');
    assert.notStrictEqual(parsed.password, 'DEMO_ONLY_NOT_REAL');
  }

  // 3. P0-1: YAML, TOML, Env, HTTP Header, Cookie/Set-Cookie, DB Connection Strings
  const multiFormat = [
    'apiKey: "DEMO_SECRET_CAMEL"',
    'refresh_token = \'DEMO_TOML_REFRESH\'',
    'Set-Cookie: session_id=DEMO_SID_VALUE; Path=/; HttpOnly',
    'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMifQ.sig123456',
    'DATABASE_URL=postgres://admin:DEMO_DB_PASS@db.internal:5432/prod'
  ].join('\n');
  const multiRes = redactText(multiFormat, { style: 'reversible' });
  assert.strictEqual(multiRes.totalCount, 5);
  assert(!multiRes.output.includes('DEMO_SECRET_CAMEL'));
  assert(!multiRes.output.includes('DEMO_TOML_REFRESH'));
  assert(!multiRes.output.includes('DEMO_SID_VALUE'));
  assert(multiRes.output.includes('; Path=/; HttpOnly'));
  assert(!multiRes.output.includes('DEMO_DB_PASS'));
  assert.strictEqual(restoreText(multiRes.output, multiRes.mapping).output, multiFormat);

  // 4. P1-4: URL Query parameter boundary preservation
  const urlInput = 'https://example.org/test?access_token=DEMO_ONLY_NOT_REAL&page=2&sort=asc';
  const urlRes = redactText(urlInput, { style: 'reversible' });
  assert.strictEqual(urlRes.output, 'https://example.org/test?access_token=<SECRET_1>&page=2&sort=asc');
  assert.strictEqual(restoreText(urlRes.output, urlRes.mapping).output, urlInput);

  // 5. P1-5: Avoid false positives on software versions, dates, order IDs, filenames; detect IPv6
  const fpInput = [
    'Release v1.2.3.4 and version 2.3.4.5 and app-1.0.2.3.tar.gz',
    'Date 01.02.03.04 order: 10.20.30.40-beta',
    'Real IPv4: 192.0.2.45 and IPv6: 2001:db8::1 (skip time 12:30:45)'
  ].join('\n');
  const fpRes = redactText(fpInput, { style: 'redacted' });
  assert(fpRes.output.includes('v1.2.3.4'));
  assert(fpRes.output.includes('version 2.3.4.5'));
  assert(fpRes.output.includes('app-1.0.2.3.tar.gz'));
  assert(fpRes.output.includes('01.02.03.04'));
  assert(fpRes.output.includes('12:30:45'));
  assert(fpRes.output.includes('Real IPv4: [IP] and IPv6: [IPv6]'));
  assert.strictEqual(fpRes.totalCount, 2);

  // 6. P1-3: Placeholder collision avoidance + exact character-for-character restore
  const collisionInput = [
    'Doc mentions literal <IP_1> and <SECRET_1> as examples.',
    'Connect to 192.0.2.10 and backup 192.0.2.10 with DB_PASSWORD=p@ss$1$word!'
  ].join('\n');
  const colRes = redactText(collisionInput, { style: 'reversible' });
  assert(colRes.output.includes('literal <IP_1> and <SECRET_1>'));
  assert(colRes.output.includes('Connect to <IP_2> and backup <IP_2>'));
  assert(colRes.output.includes('DB_PASSWORD=<SECRET_2>'));
  const restoredCol = restoreText(colRes.output, colRes.mapping);
  assert.strictEqual(restoredCol.output, collisionInput);

  // 7. P1-6: Invalid regex error reporting & ReDoS guard
  const parsedCustom = parseCustomRules('literalKey\n/valid_\\d+/g\n/[unclosed(\n/(a+)+/g');
  assert.strictEqual(parsedCustom.rules.length, 2);
  assert.strictEqual(parsedCustom.errors.length, 2);
  assert.strictEqual(parsedCustom.errors[0].line, 3);
  assert.strictEqual(parsedCustom.errors[1].line, 4);
  assert.strictEqual(parsedCustom.errors[1].code, 'REDOS_RISK');

  // 8. P2-9: Individual span exclusion restores false positive without breaking others
  const baseText = 'a=10.0.0.1 b=10.0.0.2';
  const firstPass = redactText(baseText, { style: 'reversible' });
  assert.strictEqual(firstPass.totalCount, 2);
  const excludedPass = redactText(baseText, {
    style: 'reversible',
    excludedKeys: [firstPass.spans[0].key]
  });
  assert.strictEqual(excludedPass.output, 'a=10.0.0.1 b=<IP_1>');

  console.log('All text-redactor Round 2 tests passed!');
}

runTests();
