export type ParsedFrontmatter = {
	attributes: Record<string, string>;
	content: string;
};

export function stripQuotes(value: string) {
	if (
		(value.startsWith('"') && value.endsWith('"')) ||
		(value.startsWith("'") && value.endsWith("'"))
	) {
		return value.slice(1, -1);
	}

	return value;
}

export function parseCommaSeparatedList(value: string) {
	const items = value
		.replace(/^\[(.*)]$/, '$1')
		.split(',')
		.map((item) => stripQuotes(item.trim()))
		.filter(Boolean);

	const seen = new Set<string>();
	return items.filter((item) => {
		const key = item.toLowerCase();
		if (seen.has(key)) return false;
		seen.add(key);
		return true;
	});
}

export function parseFrontmatter(rawMarkdown: string): ParsedFrontmatter {
	const markdown = rawMarkdown.replace(/^\uFEFF/, '');
	const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);

	if (!match) return { attributes: {}, content: markdown };

	const attributes: Record<string, string> = {};
	for (const line of match[1].split(/\r?\n/)) {
		const trimmed = line.trim();
		if (!trimmed || trimmed.startsWith('#')) continue;

		const delimiterIndex = trimmed.indexOf(':');
		if (delimiterIndex < 0) continue;

		const key = trimmed.slice(0, delimiterIndex).trim();
		const value = stripQuotes(trimmed.slice(delimiterIndex + 1).trim());
		if (key && value) attributes[key] = value;
	}

	return { attributes, content: markdown.slice(match[0].length) };
}

export type FrontmatterFieldType = 'string' | 'list' | 'boolean';

export type CoercedFrontmatter = Record<string, string | string[] | boolean | undefined>;

/**
 * Coerces raw frontmatter attributes against a declared schema, producing
 * one canonical key per field. `list` values pass through the comma-list
 * parser (deduped), `boolean` values accept anything that isn't an explicit
 * false marker, and `string` values keep the raw text.
 */
export function coerceFrontmatter(
	attributes: Record<string, string>,
	schema: Record<string, FrontmatterFieldType>
): CoercedFrontmatter {
	const result: CoercedFrontmatter = {};

	for (const [key, type] of Object.entries(schema)) {
		const value = attributes[key];
		if (value === undefined) continue;

		if (type === 'list') {
			result[key] = parseCommaSeparatedList(value);
		} else if (type === 'boolean') {
			result[key] = !['false', '0', 'no'].includes(value.toLowerCase());
		} else {
			result[key] = value;
		}
	}

	return result;
}
