const assert = require('assert');
const ImageRedactor = require('../src/image-redactor.js');

function u16be(n) {
  return [(n >> 8) & 0xff, n & 0xff];
}

function u16le(n) {
  return [n & 0xff, (n >> 8) & 0xff];
}

function u32le(n) {
  return [n & 0xff, (n >> 8) & 0xff, (n >> 16) & 0xff, (n >> 24) & 0xff];
}

function buildTestJpegWithExifAndGps() {
  const ifd = [
    ...u16le(2), // 2 entries
    // Tag 0x010F (Make)
    ...u16le(0x010f), ...u16le(2), ...u32le(6), ...u32le(38),
    // Tag 0x8825 (GPSInfoIFDPointer)
    ...u16le(0x8825), ...u16le(4), ...u32le(1), ...u32le(44),
    ...u32le(0)
  ];
  const tiff = [
    0x49, 0x49, 0x2a, 0x00, ...u32le(8),
    ...ifd,
    0x54, 0x65, 0x73, 0x74, 0x21, 0x00
  ];
  const exif = [0x45, 0x78, 0x69, 0x66, 0x00, 0x00, ...tiff];
  const app1 = [0xff, 0xe1, ...u16be(exif.length + 2), ...exif];
  const bytes = new Uint8Array([0xff, 0xd8, ...app1, 0xff, 0xda, 0x00, 0x02, 0xff, 0xd9]);
  return bytes.buffer;
}

function runTests() {
  // 1. JPEG with EXIF + Device + GPS tags
  const jpgMeta = ImageRedactor.inspectImageMetadata(buildTestJpegWithExifAndGps());
  assert.strictEqual(jpgMeta.hasMetadata, true);
  assert.strictEqual(jpgMeta.hasExif, true);
  assert.strictEqual(jpgMeta.hasGps, true);
  assert(jpgMeta.tagsFound.includes('EXIF'));
  assert(jpgMeta.tagsFound.includes('Device'));
  assert(jpgMeta.tagsFound.includes('GPS'));

  // 2. Clean PNG magic bytes -> no JPEG metadata
  const pngBuf = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]).buffer;
  const pngMeta = ImageRedactor.inspectImageMetadata(pngBuf);
  assert.strictEqual(pngMeta.hasMetadata, false);
  assert.strictEqual(pngMeta.hasExif, false);
  assert.strictEqual(pngMeta.hasGps, false);

  // 3. Truncated / malformed buffer should never throw
  const badBuf = new Uint8Array([0xff, 0xd8, 0xff, 0xe1, 0x05, 0x00]).buffer;
  const badMeta = ImageRedactor.inspectImageMetadata(badBuf);
  assert.strictEqual(badMeta.hasMetadata, false);

  console.log('All exif-inspector tests passed!');
}

runTests();
