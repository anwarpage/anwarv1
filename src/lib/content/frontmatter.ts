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
