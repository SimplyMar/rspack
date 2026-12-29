import fs from 'fs';
import path from 'path';
import { a } from './a';

it('should execute modules merged into the shared cache group chunk', () => {
	expect(a()).toBe('ab');
});

it('should keep a deterministic cache group filename when groups share a name', () => {
	const files = fs.readdirSync(__dirname);
	expect(files).toContain('main.js');
	expect(files).not.toContain('shared.js');
	expect(fs.existsSync(path.join(__dirname, 'vendors/shared.js'))).toBe(true);
});
