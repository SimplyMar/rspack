import fs from 'fs';
import { a } from './a';

const importedChunk = (source, prefix) => {
	const match = source.match(new RegExp(`${prefix}-[0-9a-f]{10}\\.js`));
	return match && match[0];
};

it('should rebuild imported modern-module chunks without keeping a stale hash', () => {
	const main = fs.readFileSync(`${__dirname}/main.js`, 'utf-8');
	const aFile = importedChunk(main, 'a');
	expect(aFile).toBeDefined();

	const importer = fs.readFileSync(`${__dirname}/${aFile}`, 'utf-8');
	const bFile = importedChunk(importer, 'b');
	expect(bFile).toBeDefined();

	if (WATCH_STEP === '0') {
		expect(a()).toBe('ab');
		STATE.aFile = aFile;
		STATE.bFile = bFile;
		return;
	}

	expect(a()).toBe('ac');
	expect(aFile).not.toBe(STATE.aFile);
	expect(bFile).not.toBe(STATE.bFile);
	expect(importer).not.toContain(STATE.bFile);
});
