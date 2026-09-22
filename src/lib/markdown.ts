import 'server-only';

import hljs from 'highlight.js';
import { Marked } from 'marked';
import { markedHighlight } from 'marked-highlight';
import sanitizeHtml from 'sanitize-html';

const markdown = new Marked(
	{
		gfm: true,
		breaks: false,
		async: false
	},
	markedHighlight({
		langPrefix: 'hljs language-',
		highlight(code, lang) {
			const validLanguage = lang && hljs.getLanguage(lang) ? lang : 'plaintext';
			return hljs.highlight(code, { language: validLanguage }).value;
		}
	})
);

const allowedTags = Array.from(
	new Set([
		...sanitizeHtml.defaults.allowedTags,
		'img',
		'table',
		'thead',
		'tbody',
		'tr',
		'th',
		'td',
		'input',
		'details',
		'summary',
		'iframe'
	])
);

const allowedAttributes: sanitizeHtml.IOptions['allowedAttributes'] = {
	...sanitizeHtml.defaults.allowedAttributes,
	a: ['href', 'name', 'target', 'rel'],
	img: ['src', 'alt', 'title', 'width', 'height', 'loading', 'decoding'],
	input: ['type', 'checked', 'disabled'],
	p: ['align'],
	ol: ['start'],
	ul: ['class'],
	li: ['class'],
	th: ['align'],
	td: ['align'],
	code: ['class'],
	span: ['class'],
	iframe: [
		'src',
		'title',
		'width',
		'height',
		'frameborder',
		'allow',
		'allowfullscreen',
		'referrerpolicy',
		'loading'
	]
};

const allowedClasses: sanitizeHtml.IOptions['allowedClasses'] = {
	table: ['markdown-table-has-index'],
	code: [/^language-/, 'hljs'],
	span: [/^hljs-/],
	ul: ['contains-task-list'],
	li: ['task-list-item']
};

const indexColumnLabels = new Set(['no', 'nomor', 'num', '#']);

function classifyIndexedTables(html: string) {
	return html.replace(/<table>([\s\S]*?)<\/table>/gi, (table, body: string) => {
		const firstCell = body.match(/<tr[^>]*>\s*<(?:th|td)[^>]*>([\s\S]*?)<\/(?:th|td)>/i);
		if (!firstCell) return table;

		const label = sanitizeHtml(firstCell[1], { allowedTags: [], allowedAttributes: {} })
			.trim()
			.toLowerCase();

		return indexColumnLabels.has(label)
			? table.replace('<table>', '<table class="markdown-table-has-index">')
			: table;
	});
}

export function renderMarkdownToHtml(content: string) {
	const rawHtml = markdown.parse(content);
	const html = typeof rawHtml === 'string' ? rawHtml : '';

	const sanitizedHtml = sanitizeHtml(html, {
		allowedTags,
		allowedAttributes,
		allowedClasses,
		allowedIframeHostnames: ['www.youtube.com', 'www.youtube-nocookie.com'],
		exclusiveFilter: (frame) => frame.tag === 'iframe' && !frame.attribs.src,
		transformTags: {
			a: sanitizeHtml.simpleTransform('a', {
				target: '_blank',
				rel: 'noopener noreferrer'
			}),
			img: sanitizeHtml.simpleTransform('img', {
				loading: 'lazy',
				decoding: 'async'
			}),
			iframe: sanitizeHtml.simpleTransform('iframe', {
				loading: 'lazy'
			}),
			input: (_tagName, attribs) => ({
				tagName: 'input',
				attribs: {
					type: 'checkbox',
					disabled: 'disabled',
					...(Object.prototype.hasOwnProperty.call(attribs, 'checked')
						? { checked: 'checked' }
						: {})
				}
			})
		}
	});

	return classifyIndexedTables(sanitizedHtml);
}
