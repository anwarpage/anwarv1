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
		'div',
		'span',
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
	div: ['class', 'aria-hidden'],
	span: ['class', 'aria-hidden'],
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
	iframe: [
		'src',
		'title',
		'width',
		'height',
		'allow',
		'allowfullscreen',
		'referrerpolicy',
		'loading'
	]
};

const allowedClasses: sanitizeHtml.IOptions['allowedClasses'] = {
	div: [
		'markdown-table-wrapper',
		'code-window-frame',
		'code-window-header',
		'code-window-meta',
		'code-window-actions',
		'video-window-frame',
		'video-window-bar',
		'video-window-dots',
		'video-window-title',
		'video-window-spacer',
		'video-window-viewport'
	],
	table: ['markdown-table-has-index'],
	code: [/^language-/, 'hljs'],
	span: [
		/^hljs-/,
		'code-window-lang',
		'code-window-glyph',
		'video-window-dot',
		'video-window-dot-close',
		'video-window-dot-minimize',
		'video-window-dot-expand',
		'video-window-title-text'
	],
	ul: ['contains-task-list'],
	li: ['task-list-item']
};

const indexColumnLabels = new Set(['no', 'nomor', 'num', '#']);

function autoEmbedYouTube(content: string): string {
	return content.replace(
		/^\s*(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})(?:\S*)?\s*$/gm,
		'<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/$1" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
	);
}

function wrapCodeBlocksInWindow(html: string): string {
	return html.replace(
		/<pre><code(?:\s+class="([^"]*)")?>([\s\S]*?)<\/code><\/pre>/gi,
		(match, classAttr, codeContent) => {
			const langMatch = classAttr ? classAttr.match(/language-([a-zA-Z0-9_-]+)/) : null;
			const displayLang = langMatch ? langMatch[1].toUpperCase() : 'SNIPPET';
			return `<div class="code-window-frame"><div class="code-window-header"><div class="code-window-meta"><span class="code-window-glyph" aria-hidden="true">&gt;_</span><span class="code-window-lang">${displayLang}</span></div><div class="code-window-actions"></div></div><pre><code class="${classAttr || 'hljs'}">${codeContent}</code></pre></div>`;
		}
	);
}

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

function wrapTables(html: string): string {
	return html.replace(
		/(?:<div class="markdown-table-wrapper">[\s\S]*?<\/div>)|(<table\b[\s\S]*?<\/table>)/gi,
		(match, existingWrapper) => {
			if (existingWrapper) return existingWrapper;
			return `<div class="markdown-table-wrapper">${match}</div>`;
		}
	);
}

function wrapVideoIframes(html: string): string {
	return html.replace(
		/(?:<div class="video-window-frame">[\s\S]*?<\/div>)|(?:<p>\s*(<iframe\b[\s\S]*?<\/iframe>)\s*<\/p>)|(<iframe\b[\s\S]*?<\/iframe>)/gi,
		(match, pWrappedIframe, standaloneIframe) => {
			const iframeHtml = pWrappedIframe || standaloneIframe;
			if (!iframeHtml) return match;

			const titleMatch = iframeHtml.match(/\btitle="([^"]*)"/i);
			const rawTitle = titleMatch ? titleMatch[1].trim() : '';
			const windowLabel =
				rawTitle && rawTitle.toLowerCase() !== 'youtube video player' ? rawTitle : 'demo video';

			return `<div class="video-window-frame"><div class="video-window-bar" aria-hidden="true"><div class="video-window-dots"><span class="video-window-dot video-window-dot-close"></span><span class="video-window-dot video-window-dot-minimize"></span><span class="video-window-dot video-window-dot-expand"></span></div><div class="video-window-title"><span class="video-window-title-text">${windowLabel}</span></div><div class="video-window-spacer"></div></div><div class="video-window-viewport">${iframeHtml}</div></div>`;
		}
	);
}

export function renderMarkdownToHtml(content: string) {
	const rawHtml = markdown.parse(autoEmbedYouTube(content));
	const html = typeof rawHtml === 'string' ? rawHtml : '';

	const sanitizedHtml = sanitizeHtml(html, {
		allowedTags,
		allowedAttributes,
		allowedClasses,
		allowedIframeHostnames: [
			'www.youtube.com',
			'youtube.com',
			'www.youtube-nocookie.com',
			'youtube-nocookie.com'
		],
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

	const codeFramedHtml = wrapCodeBlocksInWindow(sanitizedHtml);
	const indexedTablesHtml = classifyIndexedTables(codeFramedHtml);
	const wrappedTablesHtml = wrapTables(indexedTablesHtml);
	return wrapVideoIframes(wrappedTablesHtml);
}
