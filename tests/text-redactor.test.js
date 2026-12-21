const assert = require('assert');
const { redactText, restoreText, isValidLuhn } = require('../src/text-redactor.js');

function runTests() {
  // 1. Luhn validation
  assert.strictEqual(isValidLuhn('6222020200112230'), true);
  assert.strictEqual(isValidLuhn('6222020200112231'), false);

  // 2. Partial masking preserves safe structure without leaking secrets
  const sample = [
    'email=alex.chen@example.com',
    'phone=+86 138-0013-8000',
    'OPENAI_API_KEY=sk-proj-9f8e7d6c5b4a3210fedcba987654',
    'GITHUB_TOKEN=ghp_1234567890abcdefghijklmnopqr',
    'DB_PASSWORD=superSecretPass99',
    'url=https://admin:myPass123@internal.example.com/db',
    'id=11010119920518431X',
    'card=6222 0202 0011 2230',
    'ip=192.168.10.42'
  ].join('\n');

  const masked = redactText(sample, { style: 'mask' });
  assert.strictEqual(masked.totalCount, 9);
  assert.strictEqual(masked.countsByRule.apiKey, 4);
  assert(!masked.output.includes('alex.chen@example.com'));
  assert(masked.output.includes('al***@example.com'));
  assert(!masked.output.includes('138-0013-8000'));
  assert(masked.output.includes('+86 138****8000'));
  assert(!masked.output.includes('9f8e7d6c5b4a3210'));
  assert(masked.output.includes('OPENAI_API_KEY=sk'));
  assert(!masked.output.includes('ghp_1234567890abcdefghijklmnopqr'));
  assert(!masked.output.includes('superSecretPass99'));
  assert(masked.output.includes('DB_PASSWORD=su'));
  assert(!masked.output.includes('myPass123'));
  assert(masked.output.includes('https://admin:****@internal.example.com/db'));
  assert(!masked.output.includes('11010119920518431X'));
  assert(!masked.output.includes('0011'));
  assert(masked.output.includes('192.168.*.*'));

  // 2b. PEM private key redaction
  const pem = '-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAAKCAQEAtest\n-----END RSA PRIVATE KEY-----';
  const pemMasked = redactText(pem, { style: 'redacted' });
  assert.strictEqual(pemMasked.output, '[PRIVATE_KEY]');

  // 3. Redacted tag mode
  const tagged = redactText('contact: dev@company.io / 10.0.0.1', { style: 'redacted' });
  assert.strictEqual(tagged.output, 'contact: [EMAIL] / [IP]');

  // 4. Custom literal & regex rules without double-redacting
  const custom = redactText('order ORD-99881 belongs to SecretProjectX', {
    customTerms: 'SecretProjectX\n/ORD-\\d+/g',
    style: 'redacted'
  });
  assert.strictEqual(custom.totalCount, 2);
  assert.strictEqual(custom.output, 'order [CUSTOM] belongs to [CUSTOM]');

  // 5. Rule toggling respects disabled rules
  const toggled = redactText('ip=192.168.1.1 email=a@b.cn', {
    enabledRules: { ipv4: false, email: true },
    style: 'redacted'
  });
  assert.strictEqual(toggled.output, 'ip=192.168.1.1 email=[EMAIL]');

  // 6. Reversible placeholder mode + lossless restore (including repeated values & $ signs)
  const rawConfig = [
    'primary=10.0.0.1 backup=10.0.0.2 retry=10.0.0.1',
    'owner=dev@team.io',
    'DB_PASSWORD=p@ss$1$word!'
  ].join('\n');
  const rev = redactText(rawConfig, { style: 'reversible' });
  assert.strictEqual(rev.output, [
    'primary=<IP_1> backup=<IP_2> retry=<IP_1>',
    'owner=<EMAIL_1>',
    'DB_PASSWORD=<SECRET_1>'
  ].join('\n'));
  assert.strictEqual(rev.mapping.length, 4);

  const aiReply = 'Use <IP_1> as primary, <IP_2> as failover, notify <EMAIL_1>, pass=<SECRET_1>';
  const restored = restoreText(aiReply, rev.mapping);
  assert.strictEqual(restored.restoredCount, 4);
  assert.strictEqual(restored.output, 'Use 10.0.0.1 as primary, 10.0.0.2 as failover, notify dev@team.io, pass=p@ss$1$word!');

  console.log('All text-redactor tests passed!');
}

runTests();
