// Run after downloading the pinned BodyVista files into _reference/BodyVista.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const source = path.join(root, '_reference/BodyVista');
const read = name => fs.readFileSync(path.join(source, name));
const tree = JSON.parse(read('tree.json'));
for (const [local, upstream] of Object.entries({
  'catalog.json': 'catalog.json', 'atlas-muscles.json': 'experiments/body-lab/atlas-muscles.json',
  'ASSET_ATTRIBUTION.md': 'experiments/body-lab/ASSET_ATTRIBUTION.md',
  'Z-Anatomy-License.txt': 'experiments/body-lab/licenses/Z-Anatomy-License.txt',
  'THIRD_PARTY_NOTICES.md': 'THIRD_PARTY_NOTICES.md', 'LICENSE': 'LICENSE',
})) {
  const data = read(local);
  assert.equal(crypto.createHash('sha1').update(`blob ${data.length}\0`).update(data).digest('hex'),
    tree.tree.find(x => x.path === upstream).sha, `pinned source: ${local}`);
}
const raw = read('muscular.js');
const blob = crypto.createHash('sha1').update(`blob ${raw.length}\0`).update(raw).digest('hex');
assert.equal(blob, tree.tree.find(x => x.path === 'assets/muscular.js').sha);
const wrapper = raw.toString().trim();
assert(wrapper.startsWith('window.Bio2MeshAssetReady(') && wrapper.endsWith(');'));
const asset = JSON.parse(wrapper.slice('window.Bio2MeshAssetReady('.length, -2));
const buffer = Buffer.from(asset.glb, 'base64');
assert.equal(buffer.readUInt32LE(0), 0x46546c67);
const jsonSize = buffer.readUInt32LE(12);
const gltf = JSON.parse(buffer.subarray(20, 20 + jsonSize));
const binary = buffer.subarray(28 + jsonSize);
const atlas = JSON.parse(read('atlas-muscles.json'));
const audited = new Set(atlas.parts.map(p => p.id));
const catalog = JSON.parse(read('catalog.json'));
const records = new Map(catalog.parts.map(p => [p.id, p]));
function values(index) {
  const a = gltf.accessors[index], v = gltf.bufferViews[a.bufferView];
  assert(!a.sparse && !v.byteStride);
  const count = a.count * (a.type === 'VEC3' ? 3 : 1);
  const start = (v.byteOffset || 0) + (a.byteOffset || 0);
  const view = new DataView(binary.buffer, binary.byteOffset + start);
  const size = a.componentType === 5123 ? 2 : 4;
  return Array.from({length: count}, (_, i) => a.componentType === 5126
    ? view.getFloat32(i * size, true) : size === 2 ? view.getUint16(i * size, true) : view.getUint32(i * size, true));
}
const chunks = [], parts = [], provenance = [];
let offset = 0;
function append(array, Type) {
  while (offset % 4) { chunks.push(Buffer.alloc(1)); offset++; }
  const data = Buffer.from(new Type(array).buffer);
  const location = [offset, array.length];
  chunks.push(data); offset += data.length;
  return location;
}
for (const mesh of gltf.meshes) {
  if (!audited.has(mesh.name)) continue;
  const record = records.get(mesh.name), p = mesh.primitives[0];
  const positions = values(p.attributes.POSITION), normals = values(p.attributes.NORMAL), indices = values(p.indices);
  assert(indices.every(i => i >= 0 && i < positions.length / 3 && i < 65536));
  for (let i = 0; i < positions.length; i += 3) {
    const [x, y, z] = positions.slice(i, i + 3);
    positions.splice(i, 3, x * .68, z * .68 - .06, -y * .68);
    const [nx, ny, nz] = normals.slice(i, i + 3);
    normals.splice(i, 3, nx, nz, -ny);
  }
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  positions.forEach((n, i) => { min[i % 3] = Math.min(min[i % 3], n); max[i % 3] = Math.max(max[i % 3], n); });
  const center = min.map((n, i) => (n + max[i]) / 2);
  const region = /trapezius|levator scapulae|sternocleidomastoid|scalene|splenius/.test(record.english) ? 'shoulder-neck'
    : /pectoralis|latissimus|serratus|rhomboid|intercostal|erector spinae/.test(record.english) ? 'chest-back'
    : /glute|iliacus|psoas|piriformis|obturator|gemell/.test(record.english) ? 'hip' : '';
  parts.push({id: mesh.name, name: record.name, region, center, radius: Math.hypot(...max.map((n, i) => n - min[i])) / 2,
    positions: append(positions, Float32Array), normals: append(normals, Float32Array), indices: append(indices, Uint16Array)});
  provenance.push({id: record.id, name: record.name, english: record.english, source_attribution: record.source_attribution});
}
assert.equal(parts.length, 460);
const output = path.join(root, 'assets/models/bodyvista');
fs.mkdirSync(output, {recursive: true});
const encoded = Buffer.concat(chunks).toString('base64');
fs.writeFileSync(path.join(root, 'assets/js/data/bodyvista.js'), `/* BodyVista ${tree.sha}; 460 audited Z-Anatomy muscle/tendon surfaces; CC BY-SA 4.0. See assets/models/bodyvista. */
(function () {
  const metadata = ${JSON.stringify(parts)};
  let parts;
  __M['data/bodyvista'] = { getParts() {
    if (parts) return parts;
    const bytes = Uint8Array.from(atob('${encoded}'), c => c.charCodeAt(0));
    parts = metadata.map(p => ({...p,
      positions: new Float32Array(bytes.buffer, ...p.positions),
      normals: new Float32Array(bytes.buffer, ...p.normals),
      indices: new Uint16Array(bytes.buffer, ...p.indices)}));
    return parts;
  } };
})();
`);
for (const file of ['LICENSE', 'THIRD_PARTY_NOTICES.md', 'ASSET_ATTRIBUTION.md', 'Z-Anatomy-License.txt', 'atlas-muscles.json']) fs.copyFileSync(path.join(source, file), path.join(output, file));
fs.writeFileSync(path.join(output, 'provenance.json'), JSON.stringify({repository: 'https://github.com/FreedomIntelligence/BodyVista', commit: tree.sha,
  license: 'CC BY-SA 4.0; retain BodyParts3D CC BY-SA 2.1 Japan attribution',
  modifications: 'Selected the 460 audited muscle/tendon IDs; reused main-atlas display geometry; changed coordinates to Y-up and uniformly scaled; repacked as local typed arrays. No motion bindings or force data reused.', parts: provenance}, null, 2));
console.log(`Prepared ${parts.length} surfaces, ${(offset / 1024 / 1024).toFixed(1)} MiB geometry.`);
