import assert from 'node:assert/strict';
import test from 'node:test';
import {
	coerceFrontmatter,
	parseCommaSeparatedList,
	parseFrontmatter,
	stripQuotes
} from './frontmatter.ts';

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

test('coerceFrontmatter applies a schema, parsing lists and booleans', () => {
	const result = coerceFrontmatter(
		{
			title: 'Hello',
			tags: 'A, B, a',
			featured: 'true',
			techStack: 'Kotlin, Jetpack Compose'
		},
		{ title: 'string', tags: 'list', featured: 'boolean', techStack: 'list' }
	);

	assert.deepEqual(result, {
		title: 'Hello',
		tags: ['A', 'B'],
		featured: true,
		techStack: ['Kotlin', 'Jetpack Compose']
	});
});

test('coerceFrontmatter drops unknown keys and treats false markers as false', () => {
	const result = coerceFrontmatter({ featured: 'no', other: 'x' }, { featured: 'boolean' });
	assert.deepEqual(result, { featured: false });
});
