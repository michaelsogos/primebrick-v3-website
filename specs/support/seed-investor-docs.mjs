/**
 * Investor-docs seeding — hermeticity machinery for the granted-download
 * contract (bugfix-website-verification-chain.md Part I-ter).
 *
 * The R2 objects are confidential — correctly never committed — so a fresh
 * machine (CI, a new developer) emulates an EMPTY bucket and every granted
 * download fails. The end-user contract under test is FORMAT — magic bytes,
 * content disposition, mime, cache posture — never the confidential content.
 * This module seeds format-valid placeholder objects through the real binding
 * (wrangler's platform proxy, same config the dev server reads).
 *
 * Safety invariant: check-before-put, per object. A machine whose emulation
 * already carries the real documents is NEVER overwritten — seeding only
 * fills absence. Verified per key, never assumed.
 *
 * `persistPath` exists for the spec's isolated behavioral proof; the harness
 * calls without it — the default `.wrangler/state` the dev server shares.
 */
import { INVESTOR_CATALOG, BUNDLE_KEY } from '../../src/lib/investors/catalog.ts';

function buildPdf(title) {
  const objects = {};
  objects[1] = '<</Type/Catalog/Pages 2 0 R>>';
  objects[2] = '<</Type/Pages/Kids[3 0 R]/Count 1>>';
  objects[3] = '<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>';
  const stream = `BT /F1 18 Tf 72 720 Td (${title}) Tj ET`;
  objects[4] = `<</Length ${stream.length}>>stream\n${stream}\nendstream`;
  objects[5] = '<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>';
  let out = '%PDF-1.4\n% primebrick dev-seed placeholder — format-valid, never confidential content\n';
  const offsets = [0];
  for (let i = 1; i <= 5; i++) {
    offsets[i] = out.length;
    out += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefPos = out.length;
  out += 'xref\n0 6\n0000000000 65535 f \n';
  for (let i = 1; i <= 5; i++) out += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  out += `trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${xrefPos}\n%%EOF\n`;
  while (out.length < 1400) out += '% dev-seed padding\n';
  return out;
}

function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = crc32.table = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c;
    }
  }
  let c = -1;
  for (const byte of buf) c = table[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}

function buildZip(entryName, text) {
  const name = Buffer.from(entryName, 'utf8');
  const data = Buffer.from(text, 'utf8');
  const crc = crc32(data);
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(0x0800, 6); // utf8 flag
  local.writeUInt16LE(0, 8); // stored
  local.writeUInt16LE(0, 10);
  local.writeUInt16LE(0, 12);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(data.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(name.length, 26);
  local.writeUInt16LE(0, 28);
  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(20, 4);
  central.writeUInt16LE(20, 6);
  central.writeUInt16LE(0x0800, 8);
  central.writeUInt16LE(0, 10);
  central.writeUInt16LE(0, 12);
  central.writeUInt16LE(0, 14);
  central.writeUInt32LE(crc, 16);
  central.writeUInt32LE(data.length, 20);
  central.writeUInt32LE(data.length, 24);
  central.writeUInt16LE(name.length, 28);
  central.writeUInt16LE(0, 30);
  central.writeUInt16LE(0, 32);
  central.writeUInt16LE(0, 34);
  central.writeUInt16LE(0, 36);
  central.writeUInt32LE(0, 38);
  central.writeUInt32LE(0, 42);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(1, 8);
  end.writeUInt16LE(1, 10);
  end.writeUInt32LE(central.length, 12);
  end.writeUInt32LE(local.length + name.length + data.length, 16);
  end.writeUInt16LE(0, 20);
  return Buffer.concat([local, name, data, central, name, end]);
}

export async function seedInvestorDocs(persistPath) {
  const { getPlatformProxy } = await import('wrangler');
  const proxy = await getPlatformProxy(persistPath ? { persist: { path: persistPath } } : {});
  try {
    const bucket = proxy.env.INVESTOR_DOCS;
    if (!bucket) throw new Error('INVESTOR_DOCS binding absent — wrangler.jsonc drifted');
    const seeded = [];
    const present = [];
    for (const doc of INVESTOR_CATALOG) {
      // check-before-put: never overwrite real objects (the developer's machine)
      if (await bucket.head(doc.key)) {
        present.push(doc.key);
        continue;
      }
      await bucket.put(doc.key, buildPdf(doc.title), { httpMetadata: { contentType: 'application/pdf' } });
      seeded.push(doc.key);
    }
    if (await bucket.head(BUNDLE_KEY)) {
      present.push(BUNDLE_KEY);
    } else {
      const filler = `primebrick dev-seed bundle placeholder\n`.repeat(80);
      await bucket.put(BUNDLE_KEY, buildZip('investor-docs.txt', filler), { httpMetadata: { contentType: 'application/zip' } });
      seeded.push(BUNDLE_KEY);
    }
    // read-back proof through the same binding — the spec asserts format on
    // what the bucket actually serves, never on what we intended to write
    const firstKey = seeded.find((k) => k.endsWith('.pdf')) ?? INVESTOR_CATALOG[0].key;
    const pdfObj = await bucket.get(firstKey);
    const pdfBytes = new Uint8Array(await pdfObj.arrayBuffer());
    const zipObj = await bucket.get(BUNDLE_KEY);
    const zipBytes = new Uint8Array(await zipObj.arrayBuffer());
    return {
      seeded,
      present,
      samplePdfHead: String.fromCharCode(...pdfBytes.slice(0, 4)),
      samplePdfSize: pdfBytes.length,
      sampleZipHead: String.fromCharCode(...zipBytes.slice(0, 2)),
    };
  } finally {
    await proxy.dispose();
  }
}
