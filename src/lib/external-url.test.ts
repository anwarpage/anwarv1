import assert from 'node:assert/strict';
import test from 'node:test';
import { parseExternalUrl } from './external-url.ts';

test('parseExternalUrl treats only absolute http(s) URLs as external', () => {
	for (const href of ['/projects/sumify', '#', 'mailto:me@example.com', 'tel:123', 'not a url', 'javascript:alert(1)']) {
		assert.equal(parseExternalUrl(href), null, href);
	}
	assert.deepEqual(parseExternalUrl('https://www.github.com/anwarpage/'), {
		domain: 'github.com',
		path: 'github.com/anwarpage',
		icon: 'github'
	});
});

test('parseExternalUrl infers brand icons from subdomains and leaves unknown hosts without one', () => {
	assert.equal(parseExternalUrl('https://id.linkedin.com/in/x')?.icon, 'linkedin');
	assert.equal(parseExternalUrl('https://youtu.be/abc')?.icon, 'youtube');
	assert.equal(parseExternalUrl('https://example.com/docs')?.icon, undefined);
});
