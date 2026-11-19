import assert from 'node:assert/strict';
import test from 'node:test';
import {
	coerceFrontmatter,
	isAcademicTitle,
	parseCommaSeparatedList,
	parseFrontmatter,
	parseTeamList,
	sanitizeSafeUrl,
	splitRespectingQuotes,
	stripQuotes
} from './frontmatter.ts';

test('stripQuotes removes matching wrapper quotes only', () => {
	assert.equal(stripQuotes('"Next.js"'), 'Next.js');
	assert.equal(stripQuotes("'SvelteKit'"), 'SvelteKit');
	assert.equal(stripQuotes('"unmatched'), '"unmatched');
});

test('splitRespectingQuotes handles commas within quotes and semicolons', () => {
	assert.deepEqual(splitRespectingQuotes('"Adhi Maulana, SP, MT", M. Kaspul Anwar'), [
		'Adhi Maulana, SP, MT',
		'M. Kaspul Anwar'
	]);

	assert.deepEqual(
		splitRespectingQuotes('Adhi Maulana, SP, MT; M. Kaspul Anwar; Akhmad Hafidz Ardianto'),
		['Adhi Maulana, SP, MT', 'M. Kaspul Anwar', 'Akhmad Hafidz Ardianto']
	);
});

test('isAcademicTitle identifies Indonesian and international degree patterns', () => {
	assert.equal(isAcademicTitle('SP'), true);
	assert.equal(isAcademicTitle('MT'), true);
	assert.equal(isAcademicTitle('S.P.'), true);
	assert.equal(isAcademicTitle('M.T.'), true);
	assert.equal(isAcademicTitle('S.Kom'), true);
	assert.equal(isAcademicTitle('M.Tr.Kom'), true);
	assert.equal(isAcademicTitle('Ph.D'), true);
	assert.equal(isAcademicTitle('SP MT'), true);

	assert.equal(isAcademicTitle('Adhi Maulana'), false);
	assert.equal(isAcademicTitle('M. Kaspul Anwar'), false);
	assert.equal(isAcademicTitle('Dan'), false);
});

test('parseTeamList merges post-nominal academic titles separated by commas including trailing periods', () => {
	const teamRaw = 'Adhi Maulana, SP, MT., M. Kaspul Anwar, Akhmad Hafidz Ardianto';
	assert.deepEqual(parseTeamList(teamRaw), [
		'Adhi Maulana, SP, MT.',
		'M. Kaspul Anwar',
		'Akhmad Hafidz Ardianto'
	]);
});

test('parseTeamList keeps "Name | url" entries and merges titles placed before the url', () => {
	assert.deepEqual(
		parseTeamList('Wifda Muna, M.Tr.Kom. | https://github.com/a, M. Kaspul Anwar | https://github.com/b, Lutfan'),
		['Wifda Muna, M.Tr.Kom. | https://github.com/a', 'M. Kaspul Anwar | https://github.com/b', 'Lutfan']
	);
});

test('parseTeamList supports semicolons and quotes cleanly', () => {
	assert.deepEqual(parseTeamList('Adhi Maulana, SP, MT; M. Kaspul Anwar; Akhmad Hafidz Ardianto'), [
		'Adhi Maulana, SP, MT',
		'M. Kaspul Anwar',
		'Akhmad Hafidz Ardianto'
	]);

	assert.deepEqual(parseTeamList('["Adhi Maulana, SP, MT", "M. Kaspul Anwar"]'), [
		'Adhi Maulana, SP, MT',
		'M. Kaspul Anwar'
	]);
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

test('coerceFrontmatter applies a schema, parsing lists, team lists, and booleans', () => {
	const result = coerceFrontmatter(
		{
			title: 'Hello',
			tags: 'A, B, a',
			featured: 'true',
			techStack: 'Kotlin, Jetpack Compose',
			team: 'Adhi Maulana, SP, MT, M. Kaspul Anwar'
		},
		{
			title: 'string',
			tags: 'list',
			featured: 'boolean',
			techStack: 'list',
			team: 'team'
		}
	);

	assert.deepEqual(result, {
		title: 'Hello',
		tags: ['A', 'B'],
		featured: true,
		techStack: ['Kotlin', 'Jetpack Compose'],
		team: ['Adhi Maulana, SP, MT', 'M. Kaspul Anwar']
	});
});

test('coerceFrontmatter drops unknown keys and treats false markers as false', () => {
	const result = coerceFrontmatter({ featured: 'no', other: 'x' }, { featured: 'boolean' });
	assert.deepEqual(result, { featured: false });
});

test('sanitizeSafeUrl allows http/https and root-relative paths while rejecting unsafe schemes', () => {
	assert.equal(
		sanitizeSafeUrl('https://github.com/mkaspulanwar'),
		'https://github.com/mkaspulanwar'
	);
	assert.equal(sanitizeSafeUrl('/projects/neurascan.avif'), '/projects/neurascan.avif');
	assert.equal(sanitizeSafeUrl('javascript:alert(1)'), null);
	assert.equal(sanitizeSafeUrl('data:text/html,<script>alert(1)</script>'), null);
	assert.equal(sanitizeSafeUrl('//evil.example.com/payload'), null);
	assert.equal(sanitizeSafeUrl(''), null);
});
