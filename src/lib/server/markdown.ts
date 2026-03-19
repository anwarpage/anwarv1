import hljs from 'highlight.js';
import { Marked } from 'marked';
import { markedHighlight } from 'marked-highlight';
import sanitizeHtml from 'sanitize-html';

const markdown = new Marked(
	{
		gfm: true,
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

const allowedTags = [...sanitizeHtml.defaults.allowedTags, 'img', 'table', 'thead', 'tbody', 'tr', 'th', 'td'];

const allowedAttributes: sanitizeHtml.IOptions['allowedAttributes'] = {
	...sanitizeHtml.defaults.allowedAttributes,
	a: ['href', 'name', 'target', 'rel'],
	img: ['src', 'alt', 'title', 'width', 'height', 'loading'],
	code: ['class'],
	span: ['class']
};

const allowedClasses: sanitizeHtml.IOptions['allowedClasses'] = {
	code: [/^language-/, 'hljs'],
	span: [/^hljs-/]
};

export function renderMarkdownToHtml(content: string) {
	const rawHtml = markdown.parse(content);
	const html = typeof rawHtml === 'string' ? rawHtml : '';

	return sanitizeHtml(html, {
		allowedTags,
		allowedAttributes,
		allowedClasses,
		transformTags: {
			a: sanitizeHtml.simpleTransform('a', {
				target: '_blank',
				rel: 'noopener noreferrer'
			}),
			img: sanitizeHtml.simpleTransform('img', {
				loading: 'lazy'
			})
		}
	});
}
