import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { folders } from '@/content/files';
import { makeZip, crc32 } from '@/lib/zip';

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}

// Reads a store-method zip back: name -> content, verifying every CRC on the way.
function readZip(bytes: Uint8Array): Record<string, string> {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const out: Record<string, string> = {};
  const endAt = bytes.length - 22;
  expect(dv.getUint32(endAt, true)).toBe(0x06054b50);
  const count = dv.getUint16(endAt + 10, true);
  let pos = dv.getUint32(endAt + 16, true);
  for (let i = 0; i < count; i++) {
    expect(dv.getUint32(pos, true)).toBe(0x02014b50);
    const crc = dv.getUint32(pos + 16, true);
    const size = dv.getUint32(pos + 24, true);
    const nameLen = dv.getUint16(pos + 28, true);
    const local = dv.getUint32(pos + 42, true);
    const name = new TextDecoder().decode(bytes.slice(pos + 46, pos + 46 + nameLen));
    const localNameLen = dv.getUint16(local + 26, true);
    const dataStart = local + 30 + localNameLen;
    const data = bytes.slice(dataStart, dataStart + size);
    expect(crc32(data), `crc of ${name}`).toBe(crc);
    out[name] = new TextDecoder().decode(data);
    pos += 46 + nameLen;
  }
  return out;
}

const folder = (id: string) => folders.find((f) => f.id === id)!;
const file = (id: string, p: string) => folder(id).files.find((f) => f.path === p)!;

describe('Files page', () => {
  it('crc32 matches the standard test vector', () => {
    expect(crc32(new TextEncoder().encode('123456789'))).toBe(0xcbf43926);
  });

  it('has the four folders: Dasenter ON/OFF, then Frontend SDK ON/OFF', () => {
    expect(folders.map((f) => f.id)).toEqual(['dasenter-on', 'dasenter-off', 'frontend-sdk-on', 'frontend-sdk-off']);
  });

  it('a folder downloads as a valid zip with every file byte for byte — including the hidden CSS', () => {
    for (const f of folders) {
      const zip = readZip(makeZip(f.files.map((x) => ({ path: `${f.id}/${x.path}`, content: x.content }))));
      expect(Object.keys(zip).sort()).toEqual(f.files.map((x) => `${f.id}/${x.path}`).sort());
      for (const x of f.files) expect(zip[`${f.id}/${x.path}`]).toBe(x.content);
    }
  });

  it('every folder has a small style.css that is hidden on the page (only in the download), and its page links to it', () => {
    for (const f of folders) {
      const css = f.files.filter((x) => x.path.endsWith('style.css'));
      expect(css, f.id).toHaveLength(1);
      expect(css[0]!.hidden, `${f.id} style.css must be hidden`).toBe(true);
      expect(css[0]!.content.length, `${f.id} css is small`).toBeLessThan(2500);
      expect(f.files.filter((x) => x.hidden).map((x) => x.path), `${f.id} hides only the css`).toEqual([css[0]!.path]);
      const html = f.files.find((x) => x.path.endsWith('index.html'))!.content;
      expect(html, f.id).toContain('<link rel="stylesheet" href="style.css" />');
    }
  });

  it('the Frontend SDK folders: ON adds the proof file; both satisfy what Dasenter checks', () => {
    expect(folder('frontend-sdk-on').files.map((f) => f.path).sort()).toEqual(['.well-known/dasenter-verify.txt', 'app.js', 'index.html', 'style.css']);
    expect(folder('frontend-sdk-off').files.map((f) => f.path).sort()).toEqual(['app.js', 'index.html', 'style.css']);
    for (const id of ['frontend-sdk-on', 'frontend-sdk-off']) {
      const html = file(id, 'index.html').content;
      const js = file(id, 'app.js').content;
      expect(html).toMatch(/Dasenter\.init\(\{[\s\S]*storeId:\s*"[^"]+"[\s\S]*publicKey:\s*"[^"]+"[\s\S]*apiBase:\s*"[^"]+"[\s\S]*\}\)/);
      expect(html.indexOf('<script src="app.js"></script>')).toBeGreaterThan(html.indexOf('Dasenter.init'));
      expect(js).toContain('Dasenter.getProducts()');
      expect(js).toContain('/checkout/');
      expect(html).toContain('PASTE_YOUR_STORE_ID');
      expect(html).toContain('PASTE_YOUR_PUBLIC_KEY');
      for (const f of folder(id).files) {
        expect(f.content, f.path).not.toContain('whsec_');
        expect(f.content, f.path).not.toMatch(/nx_live_/);
      }
    }
  });

  it('the Dasenter folders: a server, .env, package.json and a page — the server is valid JavaScript', () => {
    for (const id of ['dasenter-on', 'dasenter-off']) {
      expect(folder(id).files.map((f) => f.path).sort()).toEqual(['.env', 'package.json', 'public/cart.html', 'public/index.html', 'public/orders.html', 'public/store.js', 'public/style.css', 'server.js']);
      expect(() => new vm.Script(file(id, 'server.js').content), `${id} server.js must be valid JavaScript`).not.toThrow();
      expect(() => JSON.parse(file(id, 'package.json').content)).not.toThrow();
      const html = file(id, 'public/index.html').content;
      expect(html).toMatch(/Dasenter\.init\(\{[\s\S]*storeId:\s*"[^"]+"[\s\S]*publicKey:\s*"[^"]+"[\s\S]*apiBase:\s*"[^"]+"[\s\S]*\}\)/);
      expect(html).toContain('PASTE_YOUR_STORE_ID');
      expect(html).toContain('PASTE_YOUR_JAVASCRIPT_SDK_PUBLIC_KEY');
      const env = file(id, '.env').content;
      for (const key of ['DASENTER_STORE_ID', 'DASENTER_API_KEY', 'DASENTER_WEBHOOK_KEY', 'DASENTER_WEBHOOK_SECRET']) expect(env, `${id} ${key}`).toContain(key);
      // nothing is prefilled with a real value
      expect(env).not.toMatch(/nx_live_[A-Za-z0-9_-]{10,}/);
      expect(env).not.toMatch(/whsec_[A-Za-z0-9_-]{10,}/);
    }
  });

  it('ON answers every real check; OFF is the lighter server', () => {
    const on = file('dasenter-on', 'server.js').content;
    const off = file('dasenter-off', 'server.js').content;
    for (const piece of ['/.well-known/dasenter-verify.txt', '/.well-known/dasenter-store-id.txt', 'order_forwarding.verify', 'verify-order-forwarding-callback', "req.method === 'DELETE'", '/dasenter/orders/status']) {
      expect(on, `ON server has ${piece}`).toContain(piece);
      expect(off, `OFF server must not have ${piece}`).not.toContain(piece);
    }
    // both check the signature (a wrong one must be rejected) and forward orders with the right key
    for (const s of [on, off]) {
      expect(s).toContain('verifySignature(');
      expect(s).toContain("'/dasenter/orders'");
      expect(s).toContain("'dasenter-verify-'");
    }
    expect(file('dasenter-on', '.env').content).toContain('DASENTER_VERIFY_CODE');
    expect(file('dasenter-off', '.env').content).not.toContain('DASENTER_VERIFY_CODE');
  });
});

describe('Dasenter naming on the website', () => {
  const SRC = path.join(__dirname, '..', 'src');
  const files = walk(SRC).filter((f) => /\.(ts|tsx|css|md)$/.test(f));

  it('no "Nexora" wording is left anywhere in the site', () => {
    const offenders = files.filter((f) => /Nexora/.test(fs.readFileSync(f, 'utf8')));
    expect(offenders).toEqual([]);
  });

  it('no NEXORA_ variable names are left, except the one dashboard message quoted word for word', () => {
    for (const f of files) {
      const lines = fs.readFileSync(f, 'utf8').split('\n').filter((l) => /NEXORA_/.test(l));
      for (const line of lines) expect(line, `${f}`).toContain('NEXORA_STORE_ID on your server may be configured incorrectly');
    }
  });
});
