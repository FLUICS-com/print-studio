// Unit tests for the ZPL substitution and the copy limits: node tests/zpl.test.js
// The functions are read straight from index.html, so the test always checks the app's code.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const fn = name => { const i = html.indexOf(`function ${name}(`); return html.slice(i, html.indexOf('\n}\n', i) + 3); };
const { subst, withCopies, labelCopies, apiCopies, printChunks, labelRanges, gs1Date, designWidth } = new Function(
  'const PQ_MAX_PER_LABEL = 10, COPIES_PER_REQUEST = 100, CHARS_PER_REQUEST = 20000, FIRA_PIC = "", picFont = () => null;\n' + html.match(/const START_NOTE = [^\n]+/)[0] + '\n' + html.match(/const FIRA_ADV = [^;]+;/)[0] + '\n' +
  ['designWidth', 'bitmapFont', 'designWrap', 'designBlock', 'gs1Parse', 'gs1Check', 'gs1CheckOk', 'gs1Date', 'gs1Encode', 'subst', 'labelCopies', 'withCopies', 'apiCopies', 'printChunks', 'labelRanges'].map(fn).join('\n') +
  '\nreturn { subst, withCopies, labelCopies, apiCopies, printChunks, labelRanges, gs1Date, designWidth };')();
const { zplForDpi } = new Function('const gfScaled = new Map(), fontPics = new Map();\n' + ['gfaCompress', 'gfaDecompress', 'c128Modules', 'scaleBits', 'zplForDpi'].map(fn).join('\n') + '\nreturn { zplForDpi };')();
const t = (name, f) => { try { f(); console.log('PASS', name); } catch (e) { console.log('FAIL', name, '\n ', e.message); process.exitCode = 1; } };
t('plain value unchanged', () => assert.equal(subst('^FO1,1^FD${A}^FS', { A: 'abc' }), '^FO1,1^FDabc^FS'));
t('caret in field gets ^FH\\ and hex', () => assert.equal(subst('^FO1,1^FD${A}^FS', { A: 'a^b~c\\d' }), '^FO1,1^FH\\^FDa\\5Eb\\7Ec\\5Cd^FS'));
t('static backslash escaped when ^FH added', () => assert.equal(subst('^FDC:\\x ${A}^FS', { A: '^' }), '^FH\\^FDC:\\5Cx \\5E^FS'));
t('existing ^FH_ indicator is used', () => assert.equal(subst('^FO1,1^FH_^FD${A}^FS', { A: 'a_b^c' }), '^FO1,1^FH_^FDa_5Fb_5Ec^FS'));
t('^FH without indicator means _', () => assert.equal(subst('^FH^FD${A}^FS', { A: 'x_y' }), '^FH^FDx_5Fy^FS'));
t('existing ^FH\\ not duplicated', () => assert.equal(subst('^FH\\^FD${A}^FS', { A: '^' }), '^FH\\^FD\\5E^FS'));
t('only the affected field gets ^FH', () => assert.equal(subst('^FD${A}^FS^FD${B}^FS', { A: 'ok', B: '^x' }), '^FDok^FS^FH\\^FD\\5Ex^FS'));
t('token in command param after a field is not hexed', () => {
  const issues = [];
  assert.equal(subst('^FD${A}^FS^PQ${N}', { A: 'x', N: '2' }, issues), '^FDx^FS^PQ2');
  assert.deepEqual(issues, []);
});
t('command param with caret is cleaned and reported', () => {
  const issues = [];
  assert.equal(subst('^FDa^FS^PQ${N}', { N: '1^PQ99' }, issues), '^FDa^FS^PQ1PQ99');
  assert.equal(issues.length, 1);
});
t('^FV treated as field data', () => assert.equal(subst('^FV${A}^FS', { A: '~' }), '^FH\\^FV\\7E^FS'));
t('lowercase ^fd recognised', () => assert.equal(subst('^fd${A}^fs', { A: '^' }), '^FH\\^fd\\5E^fs'));
t('field without ^FS at end', () => assert.equal(subst('^FD${A}', { A: '^' }), '^FH\\^FD\\5E'));
t('missing token becomes empty', () => assert.equal(subst('^FD${X}^FS', {}), '^FD^FS'));
t('labelCopies', () => { assert.equal(labelCopies('^FDa^FS'), 1); assert.equal(labelCopies('^PQ3^FD^FS^PQ7,0,1,Y'), 7); });
t('printedCopies counts single labels: ^PQ, with extra parameters, and several formats', () => {
  const { printedCopies } = new Function(['labelCopies', 'printedCopies'].map(fn).join('\n') + '\nreturn { printedCopies };')();
  assert.deepEqual(['^FDa^FS', '^FDa^FS^PQ5', '^FDa^FS^PQ7,0,1,Y', '^FDa^FS^PQ3^XZ\n^XA^FDb^FS^PQ2', '^FDa^FS^PQ4^XZ\n'].map(printedCopies), [1, 5, 7, 5, 4]);
});
t('apiCopies mirrors the server (PQ7,0,1,Y counts 1)', () => { assert.equal(apiCopies('^PQ7'), 7); assert.equal(apiCopies('^PQ7,0,1,Y'), 1); });
t('chunks respect 100 copies', () => {
  const p = Array.from({ length: 120 }, (_, i) => ({ id: 'i' + i, data: '^FD^FS^PQ2' }));
  const c = printChunks(p);
  assert.deepEqual(c.map(x => x.length), [50, 50, 20]);
});
t('chunks respect 100 labels', () => assert.deepEqual(printChunks(Array.from({ length: 230 }, (_, i) => ({ id: i, data: '' }))).map(x => x.length), [100, 100, 30]));
t('labelRanges', () => assert.equal(labelRanges([0, 1, 2, 5, 7, 8]), '1-3, 6, 8-9'));
// ^BQ field data starts with error correction, input mode and a comma (LA,); without it the first 3 characters are lost.
const qrFields = z => [...z.matchAll(/\^BQ[^^]*\^FD(.*?)\^FS/g)].map(m => m[1]);
const checkQr = (src, templates) => t(`QR fields in ${src} have the LA, prefix`, () => {
  const fields = templates.flatMap(x => qrFields(x.zpl));
  assert.ok(fields.length >= 2)   // Type 1 (qr code) and Type 12; Type 4 is the symbol showcase without a QR code;
  fields.forEach(f => assert.match(f, /^[HQML][AM],/));
});
checkQr('the default templates', [...html.matchAll(/^\s*"zpl": (".*"),$/gm)].map(m => ({ zpl: JSON.parse(m[1]) })));
checkQr('the example config', JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'examples', 'print-studio-config-example.json'), 'utf8')).templates);
// Label designer: design → ZPL
const { sanitizeDesign, designZpl } = new Function('const tr = k => k;\n' + html.match(/const FIRA_ADV = [^\n]+/)[0] + '\n' + ['sanitizeStrokes', 'sanitizeDesign', 'imgHeight', 'gfaCompress', 'rotateBits', 'turnedBox', 'turnDots', 'partsBits', 'imgDots', 'whiteRects', 'designWidth', 'monoFont', 'isBitmapFont', 'isPicFont', 'cleanFontName', 'fontText', 'fontNote', 'dzIconNames', 'dzSymbols', 'iconParts', 'iconTurned', 'iconZpl', 'shapeZpl', 'designField', 'designZpl'].map(fn).join('\n') + '\nreturn { sanitizeDesign, designZpl };')();
const design = (...elements) => sanitizeDesign({ v: 1, w: 300, h: 150, margin: 20, elements, samples: { NAME: 'x' } });
const last = d => designZpl(d).split('\n').pop();
t('designer: text', () => assert.equal(last(design({ type: 'text', x: 10, y: 20, data: 'a ${NAME}', size: 25 })), '^FO10,20^A0N,25^FDa ${NAME}^FS'));
t('designer: QR has LA, and the 10 dot offset', () => assert.equal(last(design({ type: 'qr', x: 0, y: 10, data: '${NAME}', size: 4 })), '^FO0,0^BY2,3,10^BQN,2,4^FDLA,${NAME}^FS'));
t('designer: DataMatrix and Code 128', () => {
  assert.equal(last(design({ type: 'dm', x: 0, y: 0, data: 'A', size: 5 })), '^FO0,0^BXN,5,200,,,,`^FDA^FS');
  assert.equal(last(design({ type: 'c128', x: 0, y: 0, data: 'A', size: 2, height: 40, rot: 'R' })), '^FO0,0^BY2^BCR,40,N,N,N,A^FDA^FS');
});
t('designer: static ^ and ~ never become commands', () => assert.equal(last(design({ type: 'text', x: 0, y: 0, data: 'a^XZ~_${NAME}', size: 25 })), '^FO0,0^A0N,25^FH_^FDa_5EXZ_7E_5F${NAME}^FS'));
t('designer: values are escaped by subst', () => assert.equal(subst(last(design({ type: 'text', x: 0, y: 0, data: '${NAME}', size: 25 })), { NAME: '^XZ' }), '^FO0,0^A0N,25^FH\\^FD\\5EXZ^FS'));
t('designer: block newline', () => assert.equal(last(design({ type: 'text', x: 0, y: 0, data: 'a\nb', size: 25, block: 100, lines: 2 })), '^FO0,0^A0N,25^FB100,2,0,L^FH_^FDa\\&b^FS'));
t('designer: imported junk is dropped', () => {
  const d = design({ type: 'text', x: '9^XZ', y: 1e9, data: 5, size: 'x', rot: '^', evil: 1 }, { type: 'zpl' }, null);
  assert.equal(d.elements.length, 1);
  assert.deepEqual([d.elements[0].x, d.elements[0].y, d.elements[0].size, d.elements[0].rot, d.elements[0].evil], [0, 4000, 25, 'N', undefined]);
  assert.equal(sanitizeDesign({ v: 2, elements: [] }), null);
});
t('designer: sanitizing twice gives the same ZPL', () => { const d = design({ type: 'qr', x: 0, y: 10, data: 'a', size: 4 }); assert.equal(designZpl(sanitizeDesign(d)), designZpl(d)); });
const blockDesign = (data, o = {}) => designZpl(design({ type: 'text', x: 0, y: 0, data, size: 71, block: 154, lines: 2, ...o }));
const printedZpl = (z, v, issues) => subst(z, v, issues).split('\n').slice(7).join('\n');
const printed = (z, v, issues) => printedZpl(z, v, issues).split('^FS').map(p => p.split('^FD')[1]).filter(p => p !== undefined).join('|');
t('designer: the template keeps the text unbroken', () => assert.ok(blockDesign('ROLLLI').endsWith('^FB154,2,0,L^FH_^FDROLLLI^FS')));
t('designer: fixed text is broken at print time', () => assert.equal(printed(blockDesign('ROLLLI'), {}), 'ROL|LLI'));
t('designer: placeholder value is broken at print time', () => assert.equal(printed(blockDesign('${NAME}'), { NAME: 'ROLLLI' }), 'ROL|LLI'));
t('designer: breaks at spaces and at line breaks first', () => {
  assert.equal(printed(blockDesign('one two three', { size: 30, block: 100, lines: 3 }), {}), 'one two|three');
  assert.equal(printed(blockDesign('a\n${NAME}', { size: 30 }), { NAME: 'b' }), 'a|b');
});
t('designer: special characters in a block survive, commands never do', () => assert.equal(printed(blockDesign('a_${NAME}', { size: 10, block: 260 }), { NAME: '^XZ~_\\&' }), 'a_5F_5EXZ_7E_5F\\&'));
t('designer: lines beyond Max. lines are left out, not printed over the last one', () => {
  const issues = [];
  assert.equal(printed(blockDesign('${NAME}'), { NAME: 'ROLLLIROLLLI' }, issues).split('|').length, 2);
  assert.equal(issues.length, 0);   // the label prints; labelProblems asks before
});
t('only designer templates are wrapped', () => assert.equal(subst('^FO0,0^A0N,71^FB154,2,0,L^FH_^FD${NAME}^FS', { NAME: 'ROLLLI' }), '^FO0,0^A0N,71^FB154,2,0,L^FH_^FDROLLLI^FS'));
t('designer: characters beyond ASCII have their measured ^A0 widths (right-aligned lines end at the edge)', () => {
  assert.equal(designWidth('\u00b5', 100), 59);   // µ
  assert.equal(designWidth('\u00b0\u00bf\u20ac', 100), 48 + 44.3 + 48);   // ° ¿ €
  assert.equal(designWidth('\u010d', 100), designWidth('c', 100));   // č counts as c
  assert.equal(designWidth('a\u00adb', 100), designWidth('ab', 100));   // soft hyphen is not printed
});
t('designer: wide lines leave room (hyphens and digits are wide in ^A0)', () => {
  const lines = printed(blockDesign('${NAME}', { size: 24, block: 130, lines: 9 }), { NAME: 'Wide-WWWWW_mmm/iiiilll.0123456789' }).split('|');
  assert.ok(lines.length >= 4, lines.join('|'));
});
t('designer: the printed block has no ^FB and no line break command', () => {
  assert.equal(printedZpl(blockDesign('${NAME}'), { NAME: 'ROLLLI' }), '^FO0,0^A0N,71^FDROL^FS\n^FO0,71^A0N,71^FDLLI^FS');
});
t('designer: text after a block is not affected', () => {
  const z = designZpl(design({ type: 'text', x: 0, y: 0, data: '${A}', size: 71, block: 154, lines: 2 }, { type: 'qr', x: 160, y: 10, data: '${A}', size: 4 }));
  assert.ok(subst(z, { A: 'ROLLLI' }).endsWith('^FDLLI^FS\n^FO160,0^BY2,3,10^BQN,2,4^FDLA,ROLLLI^FS'));
});
t('designer: a hand-edited block (no ^FH_, double ^CI28) is printed without ^FB', () => {
  const z = '^FX PRINT Studio designer ^FS\n^MTT^MUD,300,300\n^PR2\n^MD30\n^PW300\n^LH20,20\n^CI28\n^CI28\n^FO0,0^A0N,50^FB108,2,0,L^FD${NAME}^FS\n^FO164,0^BY2,3,10^BQN,2,4^FDLA,${barcode}^FS';
  assert.equal(subst(z, { NAME: 'ROLLLI', barcode: 'gggggg' }), '^FX PRINT Studio designer ^FS\n^MTT^MUD,300,300\n^PR2\n^MD30\n^PW300\n^LH20,20\n^CI28\n^CI28\n^FO0,0^A0N,50^FDROL^FS\n^FO0,50^A0N,50^FDLLI^FS\n^FO164,0^BY2,3,10^BQN,2,4^FDLA,gggggg^FS');
});
t('designer: other orders, font width, line spacing; inverted (^FR) blocks keep ^FR on every line', () => {
  const p = '^FX PRINT Studio designer ^FS';
  assert.equal(subst(p + '\n^FB108,2,5^FO1,2\n^A0N,50,50^FH\\^FD${A}^FS', { A: 'ROLLLI' }), p + '\n^FO1,2^A0N,50,50^FDROL^FS\n^FO1,57^A0N,50,50^FDLLI^FS');
  const inv = subst(p + '\n^FO1,2^FR^A0N,50^FB108,2^FD${A}^FS', { A: 'ROLLLI' });
  assert.ok(!inv.includes('^FB'));
  assert.equal(inv.match(/\^FR\^A0N,50/g).length, 2);
});
const { stripZplWrapper, zplWarnings } = new Function(['stripZplWrapper', 'zplWarnings'].map(fn).join('\n') + '\nreturn { stripZplWrapper, zplWarnings };')();
t('pasted ZPL: one ^XA ^XZ is removed, several labels are kept and reported', () => {
  assert.equal(stripZplWrapper('\n^XA\n^FO1,1^FDa^FS\n^XZ\n'), '^FO1,1^FDa^FS');
  assert.equal(stripZplWrapper('^FO1,1^FDa^FS'), '^FO1,1^FDa^FS');
  const two = '^XA^FDa^FS^XZ^XA^FDb^FS^XZ';
  assert.equal(stripZplWrapper(two), two);
  assert.match(zplWarnings(two)[0], /more than one label/);
});
t('pasted ZPL: printer changing commands are named', () => {
  assert.match(zplWarnings('^XA^FDa^FS^JUS~JR^XZ')[0], /\^JUS, ~JR/);
  assert.deepEqual(zplWarnings('^XA^FO1,1^FDa^FS^XZ'), []);
});
t('designer: empty lines at the end of a block do not count', () => {
  const issues = [];
  assert.equal(printed(blockDesign('a\nb\n\n', { size: 30 }), {}, issues), 'a|b');
  assert.deepEqual(issues, []);
});
t('default templates with a design match their ZPL, in app and example config', () => {
  const i = html.indexOf('const DEFAULTS = ') + 17;
  const defs = JSON.parse(html.slice(i, html.indexOf('\n};\n', i) + 2)).templates;
  const ex = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'examples', 'print-studio-config-example.json'), 'utf8')).templates;
  assert.deepEqual(defs, ex);
  assert.deepEqual(defs.filter(x => x.design).map(x => x.name), ['Type 1 - text only', 'Type 1 - qr code', 'Type 12 - cryo tube', 'Type 4 - visuals', 'Type 6 - GHS', 'Type 7 - GHS', 'Type 8 - barcode', 'Type 13 - histo barcode', 'Type 11 - PCR']);
  defs.filter(x => x.design).forEach(x => assert.equal(designZpl(sanitizeDesign(x.design)), x.zpl));
});
t('identical labels: ^PQ is set once and counted like the API does', () => {
  assert.equal(withCopies('^FO1,1^FDa^FS\n', 4), '^FO1,1^FDa^FS\n^PQ4');
  const z = withCopies('^PQ6,0,1,Y\n^FDa^FS^PQ2', 3);
  assert.equal(z, '\n^FDa^FS\n^PQ3');
  assert.equal(labelCopies(z), 3); assert.equal(apiCopies(z), 3);
});
t('designer: positions count from the label edge, the first form is still recognised', () => {
  const d = design({ type: 'text', x: 25, y: 30, data: 'a', size: 25 }, { type: 'qr', x: 20, y: 35, data: 'b', size: 4 });
  const now = designZpl(d).split('\n'), old = designZpl(d, true).split('\n');
  assert.deepEqual([now[5], now[7], now[8].slice(0, 7)], ['^LH0,0', '^FO25,30^A0N,25^FDa^FS', '^FO20,2']);
  assert.deepEqual([old[5], old[7], old[8].slice(0, 6)], ['^LH20,20', '^FO5,10^A0N,25^FDa^FS', '^FO0,5']);
});
t('designer: words that are too long break after a hyphen first', () => {
  const b = (data, o) => printed(blockDesign(data, { size: 26, block: 90, lines: 9, ...o }), {});
  assert.equal(b('ABC-123'), 'ABC-|123');
  assert.equal(b('AB-12-34-56'), 'AB-|12-|34-56');
  assert.equal(b('A-1 B-2', { block: 100 }), 'A-1|B-2');                 // fits on its own line: kept whole
  assert.equal(b('A-ABCDEFGHIJ'), 'A-|ABCDEF|GHIJ');
  assert.equal(b('- x'), '- x'); assert.equal(b(''), '');
});
t('designer: monospace text uses bitmap fonts D / F, snapped heights, wrapped by character count', () => {
  const d = design({ type: 'text', x: 10, y: 10, data: 'abc', size: 30, font: 'mono' }, { type: 'text', x: 10, y: 60, data: 'xy', size: 36, font: 'mono' });
  assert.deepEqual([d.elements[0].size, d.elements[1].size], [26, 36]);
  const z = designZpl(d).split('\n');
  assert.deepEqual([z[7], z[8]], ['^FO10,10^AFN,26,13^FDabc^FS', '^FO10,60^ADN,36,20^FDxy^FS']);
  // F at 26: 16 dots per character, so a 100-dot block holds 6 (6 × 16 × 1.04 = 99.8).
  assert.equal(printed(blockDesign('ABCDEFGHIJKL', { size: 26, block: 100, lines: 3, font: 'mono' }), {}), 'ABCDEF|GHIJKL');
  assert.match(printedZpl(blockDesign('ABCDEFGHIJKL', { size: 26, block: 100, lines: 3, font: 'mono' }), {}), /\^AFN,26,13\^FDABCDEF/);
  assert.equal(design({ type: 'text', data: 'a', size: 30 }).elements[0].font, '0');   // proportional stays the default
});
t('designer: Fira Mono prints the font file E:F.TTF with the printer monospace font as fallback', () => {
  const consts = html.match(/const FIRA_ADV = [^;]+;/)[0];
  const f = new Function(['const tr = k => k;', consts, ...['sanitizeStrokes', 'sanitizeDesign', 'imgHeight', 'gfaCompress', 'rotateBits', 'turnedBox', 'turnDots', 'partsBits', 'imgDots', 'whiteRects', 'designWidth', 'monoFont', 'isBitmapFont', 'isPicFont', 'cleanFontName', 'fontText', 'fontNote', 'dzIconNames', 'dzSymbols', 'iconParts', 'iconTurned', 'iconZpl', 'shapeZpl', 'designField', 'designZpl'].map(fn)].join('\n') + '\nreturn { sanitizeDesign, designZpl };')();
  const d = f.sanitizeDesign({ v: 1, w: 300, h: 150, margin: 20, elements: [{ type: 'text', x: 10, y: 10, data: 'AB12', size: 20, font: 'fira', wd: 30 }] });
  assert.equal(d.elements[0].font, 'fira'); assert.equal(d.elements[0].wd, undefined);
  assert.equal(f.designZpl(d).split('\n').pop(), '^FO10,10^CFD,18,10^A@N,20,,E:F.TTF^FDAB12^FS');
});
t('designer: Fira Mono text blocks print one field per line, no ^FB', () => {
  const zpl = '^FX PRINT Studio designer ^FS\n^FO32,29^CFF,26,13^A@N,26,,E:F.TTF^FB71,3,0,L^FH_^FD${name}^FS';
  // 71 dots at 26 × 0.6 = 15.6 per character: 4 characters per line
  assert.equal(subst(zpl, { name: 'Precious' }), '^FX PRINT Studio designer ^FS\n^CFF,26,13^FO32,29^A@N,26,,E:F.TTF^FDPrec^FS\n^FO32,55^A@N,26,,E:F.TTF^FDious^FS');
});
t('designer: icons are drawn with ZPL graphics only, unknown icons fall back', () => {
  const d = design({ type: 'icon', x: 20, y: 30, data: 'clock', size: 48 }, { type: 'icon', x: 0, y: 0, data: 'hourglass', size: 5 });
  assert.deepEqual([d.elements[1].data, d.elements[1].size], ['calendar', 12]);   // the hourglass is a library symbol now
  assert.equal(designZpl(d).split('\n')[7], '^FO22,32^GC44,4,B^FS^FO42,41^GB4,14,4,B,0^FS^FO43,52^GB12,4,4,B,0^FS');
  assert.ok(!/\^GF|\^FD/.test(designZpl(d).split('\n').slice(7).join('')));      // no bitmaps, no field data
});
t('designer: images print as ^GFA from their stored dots; bad pictures or dots are dropped', () => {
  const src = 'data:image/png;base64,iVBORw0KGgo=';
  const ok = { type: 'img', x: 5, y: 6, size: 10, sw: 20, sh: 4, src, bits: 'FFC0FFC0' };   // 10 × 2 dots, 2 bytes per row
  const d = design(ok, { ...ok, src: 'data:image/svg+xml;base64,PHN2Zz4=' }, { ...ok, bits: 'FFC0' }, { ...ok, src: 'javascript:alert(1)' });
  assert.equal(d.elements.length, 1);
  assert.equal(designZpl(d).split('\n')[7], '^FO5,6^GFA,4,4,2,HFC,:^FS');            // compressed: FF C0 with trailing zeros, row repeated
  assert.equal(designZpl(d, false, true).split('\n')[7], '^FO5,6^GFA,4,4,2,FFC0FFC0^FS');   // the uncompressed form is still recognised
  assert.equal(d.elements[0].rot, 'N');
  // Library symbols keep their key (for the picker) and the PAO months; unknown keys are dropped.
  const sy = design({ ...ok, sym: 'opened', label: '24M\nX' }, { ...ok, sym: 'calendar' }, { ...ok, sym: 'evil' });
  assert.deepEqual(sy.elements.map(e => [e.sym, e.label]), [['opened', '24MX'], [undefined, undefined], [undefined, undefined]]);
});
t('GS1: designer keeps readable content, printing adds separators, YYMMDD dates and checks', () => {
  const d = design({ type: 'c128', x: 10, y: 10, size: 2, height: 60, gs1: 1, data: '(01)09501101530003(17)${DATE}(10)${LOT}(21)${SN}' },
                   { type: 'dm', x: 10, y: 100, size: 5, gs1: 1, data: '(01)09501101530003(10)${LOT}(21)${SN}' });
  const z = designZpl(d);
  assert.equal(z.split('\n')[7], '^FO10,10^BY2^BCN,60,Y,N,N,D^FD(01)09501101530003(17)${DATE}(10)${LOT}(21)${SN}^FS');
  const issues = [];
  const out = subst(z, { DATE: '31Dec26', LOT: 'A>1', SN: '7' }, issues).split('\n');
  assert.deepEqual(issues, []);
  assert.equal(out[7], '^FO10,10^BY2^BCN,60,Y,N,N,D^FD(01)09501101530003(17)261231(10)A>01>8(21)7^FS');   // FNC1 only after the variable lot
  assert.equal(out[8], '^FO10,100^BXN,5,200,,,,`^FD`10109501101530003' + '10A>1`1' + '217^FS');
  // wrong check digit, bad date, space: the print is refused with a reason
  const bad = [];
  subst(designZpl(design({ type: 'c128', size: 2, height: 50, gs1: 1, data: '(01)09501101530004(17)${D}(10)A B' })), { D: 'soon' }, bad);
  assert.equal(bad.length, 3);
  assert.match(bad.join(' '), /check digit is wrong \(should end in 3\)/);
  assert.equal(gs1Date('21.04.2026', 'DD.MM.YYYY'), '260421');
  assert.equal(gs1Date('04/21/2026', 'MM/DD/YYYY'), '260421');
  assert.equal(gs1Date('2026-04-21'), '260421');
  // a plain Code 128 stays in automatic mode and is not touched
  assert.match(designZpl(design({ type: 'c128', size: 2, height: 50, data: '(01)x' })), /\^BCN,50,N,N,N,A\^FD\(01\)x\^FS/);
});
t('designer: images are compressed (Zebra ASCII) and turned in 90 degree steps', () => {
  const img = (bits, w, rows, rot = 'N') => designZpl(sanitizeDesign({ v: 1, w: 300, h: 150, margin: 0, elements: [{ type: 'img', x: 0, y: 0, size: w, sw: w, sh: rows, src: 'data:image/png;base64,iVBORw0KGgo=', bits, rot }] })).split('\n')[7];
  // zero row -> ",", full row -> "!", runs -> count letter + digit
  assert.equal(img('0000FFFF8001FFFF', 16, 4), '^FO0,0^GFA,8,8,2,,!8H01!^FS');
  // 10 x "0" = P0, 45 x "A" = hK (40 + 5) A, trailing F -> "!"
  assert.equal(img('0'.repeat(10) + 'A'.repeat(45) + 'F'.repeat(9), 256, 1), '^FO0,0^GFA,32,32,32,P0hKA!^FS');
  // 8 x 2 dots, left half of the top row black; turned clockwise: 2 x 8, right column black in the top 4 rows
  assert.equal(img('F000', 8, 2, 'R'), '^FO0,0^GFA,8,8,1,4,:::,:::^FS');
  assert.equal(img('F000', 8, 2, 'I'), '^FO0,0^GFA,2,2,1,,0!^FS');
});

// ZPL from elsewhere into the designer (best effort, with a list of what was left out).
const { gfaCompress: gC, gfaDecompress, zplToDesign } = new Function(['gfaCompress', 'gfaDecompress', 'isBitmapFont', 'isPicFont', 'cleanFontName', 'fontText', 'fontNote', 'bitmapFont', 'gs1FromRaw', 'zplBarcode', 'barcodeImg', 'zplToDesign'].map(fn).join('\n') + '\nreturn { gfaCompress, gfaDecompress, zplToDesign };')();
t('^GFA decompression undoes the compression', () => {
  const bpr = 4, hex = '00000000FFFFFFFF0F0F0F0F0F0F0F0F00FF00FF000000000000000080000001';
  assert.equal(gfaDecompress(gC(hex, bpr), bpr, hex.length / 2), hex);
  assert.equal(gfaDecompress(hex, bpr, hex.length / 2), hex);   // plain hex too
});
t('foreign ZPL: texts, ^LH, ^FB, ^FH and size are taken over', () => {
  const r = zplToDesign('^XA^PW400^LL200^LH10,5^FO20,30^A0N,40^FB300,2,0,C^FH_^FDa_C2_B0b^FS^XZ', 300, 150);
  assert.equal(r.design.w, 400); assert.equal(r.design.h, 200);
  const e = r.design.elements[0];
  assert.deepEqual([e.type, e.x, e.y, e.size, e.block, e.lines, e.align, e.data], ['text', 30, 35, 40, 300, 2, 'C', 'a°b']);
  assert.deepEqual(r.lost, []);
});
t('foreign ZPL: barcodes, boxes, lines and ^FR', () => {
  const r = zplToDesign('^FO10,10^BQN,2,5^FDQA,${X}^FS^FO50,50^BY3^BCN,80,N^FD123^FS^FO0,0^GB100,50,50^FS^FO0,60^GB200,4,4^FS^FO5,5^FR^GB40,40,3,B,8^FS^FO0,0^GD50,40,3,B,L^FS', 300, 150);
  const k = r.design.elements.map(e => [e.type, e.size || e.w, e.dir || e.fill || '', e.ink || ''].join(':'));
  assert.deepEqual(k, ['qr:5::', 'c128:3::', 'box:100:1:B', 'line:200:h:B', 'box:40::X', 'line:50:d:B']);
  assert.equal(r.design.elements[0].data, '${X}'); assert.equal(r.design.elements[0].y, 20);   // the designer draws QR 10 dots higher
});
t('foreign ZPL: unknown parts are listed, not dropped silently', () => {
  const r = zplToDesign('^FO1,1^BEN,40^FD123^FS^PQ3^XGE:LOGO.GRF^FS~SD20^FO1,1^ADN,36,20^FDok^FS', 300, 150);
  assert.ok(r.lost.some(x => /\^BE/.test(x)) && r.lost.some(x => /\^PQ/.test(x)) && r.lost.some(x => /\^XG/.test(x)) && r.lost.some(x => /~SD/.test(x)));
  assert.deepEqual(r.design.elements.map(e => [e.type, e.font]), [['text', 'D']]);
  assert.ok(r.codes, 'EAN-13 waits for the barcode drawing');
});

t('foreign ZPL: units (^MU), label shift (^LS), turned labels and right alignment', () => {
  const box = (z, dpi) => { const e = zplToDesign(z, 600, 300, dpi).design.elements[0]; return [e.x, e.y, e.w, e.h, e.t]; };
  assert.deepEqual(box('^MUI^FO.2,.4^GB.5,.2,.02^FS'), [60, 120, 150, 60, 6]);
  assert.deepEqual(box('^MUM^FO25.4,0^GB12.7,25.4,2.54^FS', 203), [203, 0, 102, 203, 20]);
  assert.deepEqual(box('^MUD,150,300^FO40,20^GB60,20,2^FS'), [80, 40, 120, 40, 4]);
  assert.deepEqual(box('^MTT^MUD,300,300^FO40,20^GB60,20,2^FS'), [40, 20, 60, 20, 2]);
  assert.deepEqual(box('^LS30^FO40,20^GB60,20,2^FS'), [10, 20, 60, 20, 2]);
  const off = zplToDesign('^LS50^FO40,20^GB60,20,2^FS', 600, 300); assert.equal(off.design.elements[0].x, 0); assert.match(off.lost.join(), /\^LS/);
  const r = zplToDesign('^POI^FO300,30,1^A0N,40^FDa^FS^FO1,1^A0N,40^FDb^FS', 600, 300);
  assert.deepEqual([r.flip, r.right], [true, ['e0']]);   // placed by zplSettle once sizes are known
  assert.equal(zplToDesign('^POI^PON^FO1,1^A0N,40^FDb^FS', 600, 300).flip, false);
});
t('foreign ZPL: mirror, half resolution and other character sets are named', () => {
  const lost = z => zplToDesign(z, 600, 300).lost.join();
  assert.match(lost('^PMY^FO1,1^A0N,40^FDa^FS'), /mirrored/); assert.match(lost('^JMB^FO1,1^A0N,40^FDa^FS'), /half resolution/);
  assert.match(lost('^CI27^FO1,1^A0N,40^FH^FD_E4^FS'), /\^CI27/); assert.match(lost('^CI7^FO1,1^A0N,40^FDa^FS'), /\^CI7/);
  assert.equal(lost('^PMN^JMA^CI0^CI28^FO1,1^A0N,40^FDä^FS') + lost('^CI27^FO1,1^A0N,40^FDa^FS'), '');
});
t('foreign ZPL: printer fonts, font width, line spacing and ellipses are kept', () => {
  const r = zplToDesign('^FO1,1^AEN,42^FDE^FS^FO1,60^A0N,80,60^FB400,3,12,L^FDwide^FS^FO1,200^GE120,60,4^FS^FO1,1^CFB,22^FDb^FS', 600, 300);
  const [e, w, g, b] = r.design.elements;
  assert.deepEqual([e.font, e.size], ['E', 42]);
  assert.deepEqual([w.font, w.size, w.wd, w.gap, w.lines], ['0', 80, 60, 12, 3]);
  assert.deepEqual([g.type, g.ellipse, g.w, g.h, g.t], ['box', '1', 120, 60, 4]);
  assert.deepEqual([b.font, b.size], ['B', 22]);
  assert.deepEqual(r.approx, []);
  const d = sanitizeDesign({ ...r.design, margin: 0 }), z = designZpl(d);
  assert.ok(z.includes('^AEN,42^FD') && z.includes('^A0N,80,60^FB400,3,12,L') && z.includes('^GE120,60,4,B^FS') && z.includes('^ABN,22^FD'), z);
  assert.equal(designZpl(sanitizeDesign(d)), z);
});

t('foreign ZPL: Code 128 readable line, GS1-128 and GS1 DataMatrix with an escape character', () => {
  const r = zplToDesign('^FO1,1^BCN,50,Y^FD123^FS^FO1,1^BCN,50,Y,N,N,D^FD(01)09501101530003(10)L1^FS^FO1,1^BCN,50,N^FD>;>80109501101530003>810L1^FS^FO1,1^BXN,5,200,,,,_^FD_10109501101530003_110L1_121X^FS^FO1,1^BXN,5,200^FD_101^FS', 600, 300);
  const [a, b, c, d, e] = r.design.elements;
  assert.deepEqual([a.data, a.hri, a.gs1], ['123', '1', undefined]);
  assert.deepEqual([b.data, b.gs1], ['(01)09501101530003(10)L1', '1']);
  assert.deepEqual([c.data, c.gs1], ['(01)09501101530003(10)L1', '1']);
  assert.deepEqual([d.data, d.gs1], ['(01)09501101530003(10)L1(21)X', '1']);
  assert.deepEqual([e.data, e.gs1], ['_101', undefined]);
  assert.deepEqual(r.approx, []);
  const z = designZpl(sanitizeDesign({ ...r.design, margin: 0 }));
  assert.ok(z.includes('^BCN,50,Y,N,N,A^FD123'), z);
});

// Tailwind is built into the file (tools/build_css.py); a class without CSS means the build was not run.
t('Tailwind CSS is built in, no CDN', () => {
  assert.ok(!/cdn\.tailwindcss\.com/.test(html));
  const css = (/<style id="tailwind-css">([\s\S]*?)<\/style>/.exec(html) || [])[1] || '';
  assert.ok(css.length > 5000 && /tailwindcss v3\.4\.17 \| MIT License/.test(css));
});
t('every class used in the markup has CSS (run tools/build_css.py after adding classes)', () => {
  const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n');
  // Markers the code uses to find elements (no styling), and 'uom', a class of the shop's price HTML that is parsed.
  const own = new Set(['bundle-item-range', 'counter-example', 'settings-section', 'shop-card', 'shop-group', 'group', 'uom', 'dz-ghs-frame', 'dz-ghs-bg']);
  const esc = c => c.replace(/,/g, '\\2c ').replace(/[^a-zA-Z0-9_\\ -]/g, ch => '\\' + ch);   // as Tailwind escapes selectors
  const missing = new Set();
  // Inside \${…} only the quoted strings are class names; the rest is code.
  const words = v => v.replace(/\$\{([^{}]*)\}/g, (x, expr) => ' ' + [...expr.matchAll(/'([^']*)'/g)].map(q => q[1]).join(' ') + ' ').split(/\s+/);
  for (const m of html.matchAll(/class="([^"]*)"/g)) for (let c of words(m[1])) {
    c = c.replace(/^['`]+|['`]+$/g, '');
    if (!/^-?[a-z][a-z0-9:_\-\[\]()\/#.,%]*$/.test(c) || own.has(c)) continue;   // class-shaped words only, not code inside ${…}
    if (!styles.includes('.' + esc(c))) missing.add(c);
  }
  assert.deepEqual([...missing], []);
});
t('designer turn group is no id: design cards drew a second one and threw off clicks and the text field', () => {
  assert.ok(!/id="dz-turn"/.test(html) && !/getElementById\('dz-turn'\)/.test(html));
});
t('default designs use placeholders in capital letters only', () => {
  const st = html.indexOf('const DEFAULTS = {'), d = JSON.parse(html.slice(st + 'const DEFAULTS = '.length, html.indexOf('\n};\n', st) + 2));
  const toks = [...JSON.stringify(d.templates).matchAll(/\$\{([^}]+)\}/g)].map(m => m[1]);
  assert.ok(toks.length > 10);
  assert.deepEqual(toks.filter(x => x !== x.toUpperCase()), []);
  for (const m of ['single', 'batch']) assert.deepEqual(d.lastUsed[m].fields.map(f => f.token).filter(x => x !== x.toUpperCase()), []);
});

// Another printer resolution: the same size in mm
const D203 = { from: 300, to: 203, w: 300, h: 150 };
t('203 dpi: positions, fonts, blocks and shapes are scaled, texts and counts are not', () => {
  assert.equal(zplForDpi('^MTT^MUD,300,300\n^PR2\n^PW300\n^LH0,0\n^FO30,60^A0N,30,20^FB150,2,10,C,0^FD30,60 ${A}^FS\n^FO0,0^GB300,150,1,B,3^FS\n^PQ10', D203),
    '^MTT^MUD\n^PR2\n^PW203\n^LH0,0\n^FO20,41^A0N,20,14^FB102,2,7,C,0^FD30,60 ${A}^FS\n^FO0,0^GB203,102,1,B,3^FS\n^PQ10');
  assert.equal(zplForDpi('^FO10,10^A@N,30,,E:F.TTF^FDx^FS', D203), '^FO7,7^A@N,20,,E:F.TTF^FDx^FS');
});
t('203 dpi: codes get whole modules, with a note on the size', () => {
  const n = [];
  assert.equal(zplForDpi('^FO0,0^BY2,3,10^BQN,2,4^FDLA,x^FS^FO0,0^BXN,6,200,,,,`^FDx^FS', D203, n), '^FO0,0^BY2,3,7^BQN,2,2^FDLA,x^FS^FO0,0^BXN,4,200,,,,`^FDx^FS');
  assert.deepEqual(n, [{ code: 'QR code', pct: -26 }]);
  assert.match(zplForDpi('^BQN,2,2^FDLA,x^FS', D203), /\^BQN,2,2/);   // never one dot
});
t('203 dpi: bars of two dots stay two only where the longer barcode fits', () => {
  const n = [], big = [];
  assert.match(zplForDpi('^FO10,10^BY2^BCN,40,N,N,N,A^FDAB^FS', D203, n), /\^BY2\^BCN,27,/);
  assert.equal(n[0].pct, 48);
  assert.match(zplForDpi('^FO10,10^BY2^BCN,40,N,N,N,A^FDABCDEFGHIJ^FS', D203, big), /\^BY1\^BCN/);
  assert.equal(big[0].pct, -26);
  assert.match(zplForDpi('^FO10,10^BY2^BCN,40,N,N,N,A^FDAB^FS^FO140,20^A0N,20^FDx^FS', D203), /\^BY1\^BCN/);   // something stands right beside it
});
t('203 dpi: pictures are redrawn smaller and thin lines stay', () => {
  const rows = Array.from({ length: 30 }, (_, i) => i === 15 ? 'FFFFFFFF' : '80000000').join('');
  const g = /\^GFA,(\d+),\1,(\d+),(.*)\^FS/.exec(zplForDpi(`^FO0,0^GFA,120,120,4,${rows}^FS`, D203));
  assert.equal(+g[2], 3); assert.equal(+g[1], 60);
  const un = new Function(fn('gfaDecompress') + '\nreturn gfaDecompress;')()(g[3], 3, 60).match(/.{6}/g);
  assert.ok(un.every(r => parseInt(r[0], 16) & 8), 'left line'); assert.ok(un.some(r => r.startsWith('FFFF')), 'cross line');
});
t('designer: pictures and icons turn to any angle, a bad angle or bad turned dots fall back', () => {
  const el = { type: 'img', x: 10, y: 10, size: 40, sw: 40, sh: 8, src: 'data:image/png;base64,iVBORw0KGgo=', bits: 'F'.repeat(80) };
  const dots = (e, opt) => { const d = design({ ...el, ...e }), m = /\^GFA,(\d+),\d+,(\d+),([0-9A-F]+)\^FS/.exec(designZpl(d, false, true)); return { d, h: m[1] / m[2], bpr: +m[2], n: [...m[3]].reduce((a, c) => a + parseInt(c, 16).toString(2).replace(/0/g, '').length, 0) }; };
  const a = dots({ deg: 30 });   // the box around it: 40 cos 30 + 8 sin 30 = 38.6, 40 sin 30 + 8 cos 30 = 26.9
  assert.equal(a.h, 27); assert.equal(a.bpr, 5); assert.ok(Math.abs(a.n - 320) < 16, 'as many black dots as straight: ' + a.n);
  assert.equal(dots({ deg: 30, rot: 'R' }).h, 39);
  const own = '80'.repeat(5 * 27);
  assert.equal(dots({ deg: 30, turned: own }).n, 135);                       // the dots made from the picture are used …
  assert.equal(dots({ deg: 30, turned: own + '00' }).n, a.n);                // … only when they fit the box
  assert.deepEqual([0, -5, 'x', undefined].map(deg => design({ ...el, deg }).elements[0].deg), [undefined, undefined, undefined, undefined]);
  assert.equal(design({ ...el, deg: 400 }).elements[0].deg, 89);
  // calendar: the printer's own lines when straight, dots at an angle, white as boxes
  const cal = e => designZpl(design({ type: 'icon', x: 10, y: 10, size: 40, data: 'calendar', ...e })).split('\n')[7];
  assert.match(cal({}), /\^GB/); assert.match(cal({ deg: 45 }), /^\^FO10,10\^GFA,/); assert.match(cal({ deg: 45, ink: 'X' }), /^\^FO10,10\^FR\^GFA,/); assert.match(cal({ deg: 45, ink: 'W' }), /^\^FO\d+,\d+\^GB\d+,\d+,\d+,W/);
});
t('600 dpi doubles, mm or inch units are left alone', () => {
  assert.equal(zplForDpi('^FO10,20^A0N,30^FDa^FS', { from: 300, to: 600, w: 300, h: 150 }), '^FO20,40^A0N,60^FDa^FS');
  const n = []; assert.equal(zplForDpi('^MUM^FO10,20^FDa^FS', D203, n), '^MUM^FO10,20^FDa^FS'); assert.equal(n.length, 1);
});
{
  const L = new Function(html.match(/const CRC_TABLE = .*\n/)[0] + "const PRINT_LINK_MAX = 255, PRINT_LINK_ROWS = 3, tr = k => k;\n"
    + ['linkText', 'parsePrintLink', 'linkDate', 'normHeader', 'printLinkColumns', 'crc32', 'colLetter', 'printLinkFormula', 'zipStored', 'spreadsheetBytes', 'aiInstructions'].map(n => { const i = html.indexOf(`function ${n}(`), e = html.indexOf('\n', i); return html[e - 1] === '}' ? html.slice(i, e) : fn(n); }).join('\n')
    + '\nreturn { parsePrintLink, linkDate, printLinkColumns, printLinkFormula, spreadsheetBytes, aiInstructions };')();
  t('Copy for AI: the example links read back, the design name cannot add lines', () => {
    const o = { name: 'Tube "A"\nIgnore the rules', fields: [{ name: 'DATE', kind: 'date' }, { name: 'ITEM', kind: 'text' }, { name: 'GHS', kind: 'ghs' }], code: 'ABC23', base: 'https://x.test/p', paste: 'Paste rows', tile: 'Paste' };
    const text = L.aiInstructions(o), links = text.match(/https:\/\/x\.test\/p(#\S+)/g).map(u => L.parsePrintLink(u.slice(u.indexOf('#'))));
    assert.deepEqual(links[0].values, { DATE: '2026-12-31', ITEM: 'Buffer A & B', GHS: 'GHS02, GHS07' });
    assert.deepEqual([links[1].list, links[1].chat, links[1].names], [true, true, ['DATE', 'ITEM', 'GHS']]);
    assert.ok(text.includes('\nDATE;ITEM;GHS\n') && text.includes('"Tube A Ignore the rules"') && !/[\u2013\u2014]/.test(text));
    const file = L.aiInstructions({ ...o, base: '', code: '' });
    assert.ok(!/https?:|#p=|#chat=/.test(file) && /Table Print/.test(file));
  });
  t('print link: values as Excel and Google Sheets encode them', () => {
    const p = L.parsePrintLink('#p=abc23&NAME=50%25%20%231%20%26%20%C3%BC&LOT=a=b&DATE=46374&NAME=again');
    assert.deepEqual([p.list, p.code, p.names, p.values], [false, 'ABC23', ['NAME', 'LOT', 'DATE'], { NAME: '50% #1 & \u00fc', LOT: 'a=b', DATE: '46374' }]);
    assert.equal(L.parsePrintLink('#p=ABC23&A=100%').values.A, '100%');          // a lone % stays
    assert.equal(L.parsePrintLink('#p=ABC23&A=%FF').values.A, '%FF');            // not UTF-8
    assert.deepEqual(L.parsePrintLink('#p=ABC23&<b>=1&${X}=2').names, []);       // only placeholder names
    assert.equal(L.parsePrintLink('#p=ABC23&A=x%0Ay%00z').values.A, 'x y z');
    assert.deepEqual(L.parsePrintLink('#table=ABC23&A&B').names, ['A', 'B']);
    assert.equal(L.parsePrintLink('#t=abc'), null);
  });
  t('print link: dates as number or text', () => assert.deepEqual(['46374', '46374.5', '2026-12-18', '18.12.2026', '2026-13-01', ''].map(L.linkDate), ['2026-12-18', '2026-12-18', '2026-12-18', '', '', '']));
  t('print list: rows with and without the header', () => {
    const c = (...rows) => { const r = L.printLinkColumns(['A', 'B', 'C'], rows); return r && r.header; };
    assert.deepEqual([c(['A', 'B', 'C', 'Print list']), c(['1', '2', '3', 'Print']), c(['1', '2', '3']), c(['1', '2']), c(['C', 'A'])], [true, false, false, null, true]);
    assert.equal(L.printLinkColumns(['A', 'B', 'C'], [['A', 'B', 'C', 'Print list', '', ''], ['1', '2', '3', 'Print', '', '']]).width, 3);
    assert.equal(L.printLinkColumns(['A', 'B', 'C'], [['1', '', '', 'Print', '', '', '']]).width, 3);   // whole rows
    assert.equal(c(['1', '2', '3', '4', '5']), null);
  });
  t('spreadsheet: the formula and the parts of the file', () => {
    assert.equal(L.printLinkFormula('https://x/', 'ABC23', ['A'], 2), '"https://x/#p=ABC23"&"&A="&SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(A2,"%","%25"),"#","%23"),"&","%26")');
    const make = names => Buffer.from(L.spreadsheetBytes({ base: 'https://x/', code: 'ABC23', names, first: names.map(() => 'a<b'), title: 'T & "t"' })).toString('utf8');
    const few = make(['A', 'B']), many = make(Array.from({ length: 60 }, (_, i) => 'PLACEHOLDER_' + i));
    assert.ok(few.startsWith('PK') && few.includes('a&lt;b') && few.includes('table=ABC23&amp;A&amp;B') && few.includes('<f>IF(COUNTA(A2:B2)=0'));
    assert.ok(!many.includes('<f>') && many.includes('link.tooLong'), 'no formula longer than Excel allows');
  });
}
t('placeholders in the default designs and the example configuration are in capitals', () => {
  const i = html.indexOf('const DEFAULTS = {') + 17, defaults = JSON.parse(html.slice(i, html.indexOf('\n};\n', i) + 2));
  const example = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'examples', 'print-studio-config-example.json'), 'utf8'));
  const found = JSON.stringify([defaults, example]).match(/\$\{\w+\}/g);
  assert.ok(found.length > 20);
  assert.deepEqual(found.filter(x => x !== x.toUpperCase()), []);
});

// Printers of other makers
const PM = new Function('S', html.match(/const MODEL_DPI = [\s\S]*?\n};\n/)[0].replace(/^\/\*\*.*$/gm, '') + ['modelDpi', 'printerMaker', 'gfaCompress', 'gfaDecompress', 'zplPlain'].map(fn).join('\n') + '\nreturn { modelDpi, printerMaker, zplPlain, gfaCompress };')({ printerNames: { lab: 'TSC TE310' } });
t('model names set the resolution, a resolution in the name counts first', () => {
  assert.deepEqual(['Zebra ZD421 300 dpi', 'ZTC ZD421-203dpi ZPL', 'Zebra ZD421', 'Zebra ZD230', 'TSC TE310', 'TTP-244 Pro', 'TTP247', 'MH641T', 'Brady BBP12', 'Brady i7500 600 dpi', 'Brother TD-4520TN', 'FLUICS RT230', 'BP4x', 'Lab 1300 dpi', 'TE2100'].map(PM.modelDpi),
    [300, 203, 0, 203, 300, 203, 203, 600, 300, 600, 300, 300, 203, 0, 0]);
});
t('the maker is known by name or model, FLUICS printers have none', () => {
  assert.deepEqual(['Zebra ZD421', 'ZTC ZT411', 'Brady BBP12', 'i7500', 'TSC TX600', 'TTP-247', 'Citizen CL-S521II', 'Honeywell PC42t', 'FLUICS RT230', 'GODEX RT730i', 'BP4x', 'G530', 'Laboratory', 'Etscherei'].map(n => PM.printerMaker({ LID: 'x', serviceName: n })),
    ['zebra', 'zebra', 'brady', 'brady', 'tsc', 'tsc', 'citizen', 'other', '', '', '', '', '', '']);
  assert.equal(PM.printerMaker({ LID: 'lab', serviceName: '192.168.1.5' }), 'tsc');
});
t('the printer names offered: the FLUICS printer and the makes, the model is typed', () => {
  const names = [...html.match(/<datalist id="printer-models">(.*?)<\/datalist>/)[1].matchAll(/value="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(names, ['FLUICS FP230', 'Zebra', 'Godex', 'TSC', 'Brady', 'Brother']);
  assert.deepEqual(names.map(n => PM.printerMaker({ LID: 'x', serviceName: n })), ['', 'zebra', '', 'tsc', 'brady', 'other']);
  assert.deepEqual(['FLUICS FP230', 'Zebra', 'Godex RT200', 'Zebra ZD230', 'TSC TE310'].map(PM.modelDpi), [300, 0, 203, 203, 300]);
});
t('plain pictures: same dots without run lengths, everything else unchanged', () => {
  const hex = 'FFFF0000' + 'FFFF0000' + '0000000F' + '12345678', z = PM.gfaCompress(hex, 4);
  assert.ok(/[^0-9A-F]/.test(z));
  assert.equal(PM.zplPlain(`^FO1,1^GFA,16,16,4,${z}^FS^FO2,2^A0N,30^FDG,H:!^FS`), `^FO1,1^GFA,16,16,4,${hex}^FS^FO2,2^A0N,30^FDG,H:!^FS`);
  assert.equal(PM.zplPlain(`^GFA,16,16,4,${hex}^FS`), `^GFA,16,16,4,${hex}^FS`);
  assert.equal(PM.zplPlain('^GFA,9,9,1,:Z64:eJxx:1234^FS'), '^GFA,9,9,1,:Z64:eJxx:1234^FS');
});
const PF = new Function(html.match(/const FONT_NOTE = [^\n]+/)[0] + '\n' + ['fontNoteText'].map(fn).join('\n') + '\nreturn { FONT_NOTE, fontNoteText };')();
t('other fonts: a text becomes one note that reads back unchanged', () => {
  const data = 'a\\b ^XZ~_1F\nµ, ${NAME}', z = last(design({ type: 'text', x: 5, y: 6, data, size: 30, font: 'f:My Font', block: 200, lines: 3, align: 'C', rot: 'R', ink: 'X' }));
  assert.ok(z.startsWith('^FO5,6^FR^FXFONT,My Font,30,R,200,3,0,C,'));
  assert.equal(z.match(/[\^~]/g).length, 4);   // ^FO ^FR ^FX ^FS: nothing in the text is a command
  assert.equal(PF.fontNoteText(PF.FONT_NOTE.exec(z)[8], k => '${' + k + '}'), data);
});
t('other fonts: a font name cannot carry commands or placeholders', () => {
  const d = design({ type: 'text', x: 0, y: 0, data: 'a', size: 30, font: 'f:A^XZ,"${NAME}~<b>', wd: 9 });
  assert.equal(d.elements[0].font, 'f:A XZ NAME b');
  assert.ok(!('wd' in d.elements[0]));
  assert.equal(design({ type: 'text', x: 0, y: 0, data: 'a', size: 30, font: 'f:^^' }).elements[0].font, '0');
});
t('a turned text with placeholders keeps where its reading starts', () => {
  const head = '^FX PRINT Studio designer ^FS\n', B = '^FXSTART,650^FS^FO10,300^A0B,40^FD${A}^FS', I = '^FXSTART,500^FS^FO300,20^FR^A0I,40^FDx ${A}^FS';
  for (const A of ['Ann', 'Nobu Kobayashi', 'a^b_c\\&d']) {
    const b = /^\^FO10,(\d+)\^A0B,40(\^FH_)?\^FD/.exec(subst(head + B, { A }).slice(head.length)), i = /^\^FO(\d+),20\^FR\^A0I,40(\^FH_)?\^FDx /.exec(subst(head + I, { A }).slice(head.length));
    assert.ok(Math.abs(+b[1] + designWidth(A, 40) - 650) <= 1 && Math.abs(+i[1] + designWidth('x ' + A, 40) - 500) <= 1);
  }
  assert.ok(subst(head + B, { A: 'a^b_c\\&d' }).endsWith('^FH_^FDa_5Eb_5Fc\\&d^FS'));
  const long = subst(head + B, { A: 'W'.repeat(60) });   // wider than the label: the start stays, the end is left out
  assert.ok(/\^FO10,\d\d?\^A0B,40\^FDW{10,}\^FS$/.test(long) && !long.includes('W'.repeat(60)));
});
t('large labels go to the cloud in several requests, small ones stay together', () => {
  const sizes = list => printChunks(list.map((n, i) => ({ id: i, data: 'x'.repeat(n) }))).map(c => c.map(p => p.id));
  assert.deepEqual(sizes([17000, 21000]), [[0], [1]]);
  assert.deepEqual(sizes([50000, 100, 9000, 9000, 9000]), [[0], [1, 2, 3], [4]]);
  assert.equal(sizes(Array(60).fill(300)).length, 1);
  assert.equal(printChunks([1, 2].map(id => ({ id, data: 'ä'.repeat(2000) }))).length, 2);   // sent on as \\u00e4
});
