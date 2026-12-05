import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCvPdf, getCvPdfFilename } from './cvPdf';
import { ROLE_PRESETS } from '../data/presets';

test('getCvPdfFilename formats clean kebab-case PDF filenames', () => {
  assert.equal(getCvPdfFilename('Dr. Eleanor Vance'), 'dr-eleanor-vance-curriculum-vitae.pdf');
  assert.equal(getCvPdfFilename('Prof. Dr. Nadia Al-Mansoor'), 'prof-dr-nadia-al-mansoor-curriculum-vitae.pdf');
});

test('buildCvPdf generates valid binary PDF output for every academic role preset', () => {
  for (const preset of Object.values(ROLE_PRESETS)) {
    const doc = buildCvPdf(preset);
    const buffer = doc.output('arraybuffer');
    assert.ok(buffer.byteLength > 1500, `Expected non-empty PDF for ${preset.role}`);
    const header = new TextDecoder().decode(new Uint8Array(buffer.slice(0, 5)));
    assert.equal(header, '%PDF-');
  }
});
