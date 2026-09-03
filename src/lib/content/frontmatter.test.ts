import assert from 'node:assert/strict';
import test from 'node:test';
import { parseCommaSeparatedList, parseFrontmatter, stripQuotes } from './frontmatter.ts';

test('stripQuotes removes matching wrapper quotes only', () => {
	assert.equal(stripQuotes('"Next.js"'), 'Next.js');
	assert.equal(stripQuotes("'SvelteKit'"), 'SvelteKit');
	assert.equal(stripQuotes('"unmatched'), '"unmatched');
});

test('parseCommaSeparatedList supports brackets, quotes, and case-insensitive deduplication', () => {
	assert.deepEqual(parseCommaSeparatedList('["Next.js", React, react, TypeScript]'), [
		'Next.js',
		'React',
		'TypeScript'
	]);
});

test('parseFrontmatter handles BOM, comments, colons in values, and body content', () => {
	const result = parseFrontmatter(
		'\uFEFF---\r\n# comment\r\ntitle: "Hello: World"\r\nfeatured: true\r\n---\r\nBody'
	);

	assert.deepEqual(result.attributes, { title: 'Hello: World', featured: 'true' });
	assert.equal(result.content, 'Body');
});
