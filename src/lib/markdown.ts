import 'server-only';

import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import cpp from 'highlight.js/lib/languages/cpp';
import css from 'highlight.js/lib/languages/css';
import dart from 'highlight.js/lib/languages/dart';
import dockerfile from 'highlight.js/lib/languages/dockerfile';
import go from 'highlight.js/lib/languages/go';
import java from 'highlight.js/lib/languages/java';
import javascript from 'highlight.js/lib/languages/javascript';
import json from 'highlight.js/lib/languages/json';
import kotlin from 'highlight.js/lib/languages/kotlin';
import markdownLang from 'highlight.js/lib/languages/markdown';
import plaintext from 'highlight.js/lib/languages/plaintext';
import python from 'highlight.js/lib/languages/python';
import rust from 'highlight.js/lib/languages/rust';
import sql from 'highlight.js/lib/languages/sql';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';
import yaml from 'highlight.js/lib/languages/yaml';
import { Marked } from 'marked';
import { markedHighlight } from 'marked-highlight';
import sanitizeHtml from 'sanitize-html';

// Register only the languages used in technical case studies to avoid loading
// all 190+ highlight.js grammars into server memory during builds.
const LANGUAGES = {
	bash,
	sh: bash,
	shell: bash,
	cpp,
	c: cpp,
	css,
	dart,
	dockerfile,
	docker: dockerfile,
	go,
	java,
	javascript,
	js: javascript,
	jsx: javascript,
	json,
	kotlin,
	kt: kotlin,
	markdown: markdownLang,
	md: markdownLang,
	plaintext,
	text: plaintext,
	txt: plaintext,
	python,
	py: python,
	rust,
	rs: rust,
	sql,
	typescript,
	ts: typescript,
	tsx: typescript,
	xml,
	html: xml,
	svelte: xml,
	yaml,
	yml: yaml
} as const;

for (const [name, grammar] of Object.entries(LANGUAGES)) {
	hljs.registerLanguage(name, grammar);
}

const COPY_BUTTON_HTML = `<button type="button" class="code-copy-btn" data-copy-code="true" aria-label="Copy code snippet"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg><span>Copy</span></button>`;

const markdown = new Marked(
	{
		gfm: true,
		breaks: false,
		async: false
	},
	markedHighlight({
		langPrefix: 'hljs language-',
		highlight(code, lang) {
			const normalized = lang?.toLowerCase().trim() ?? '';
			const validLanguage = normalized && hljs.getLanguage(normalized) ? normalized : 'plaintext';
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
	div: ['markdown-table-wrapper'],
	table: ['markdown-table-has-index'],
	code: [/^language-/, 'hljs'],
	span: [/^hljs-/],
	ul: ['contains-task-list'],
	li: ['task-list-item']
};

const indexColumnLabels = new Set(['no', 'nomor', 'num', '#']);

function escapeHtmlText(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}

function autoEmbedYouTube(content: string): string {
	return content.replace(
		/^[ \t]*(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})(?:\S*)?[ \t\r]*$/gm,
		'<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/$1" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
	);
}

function wrapCodeBlocksInWindow(html: string): string {
	return html.replace(
		/<pre><code(?:\s+class="([^"]*)")?>([\s\S]*?)<\/code><\/pre>/gi,
		(_match, classAttr: string | undefined, codeContent: string) => {
			const langMatch = classAttr ? classAttr.match(/language-([a-zA-Z0-9_-]+)/) : null;
			const displayLang = langMatch ? escapeHtmlText(langMatch[1].toUpperCase()) : 'SNIPPET';
			const safeClass = classAttr && /^[\w\s-]+$/.test(classAttr) ? classAttr : 'hljs';
			return `<div class="code-window-frame"><div class="code-window-header"><div class="code-window-meta"><span class="code-window-glyph" aria-hidden="true">&gt;_</span><span class="code-window-lang">${displayLang}</span></div><div class="code-window-actions">${COPY_BUTTON_HTML}</div></div><pre><code class="${safeClass}">${codeContent}</code></pre></div>`;
		}
	);
}

function formatAndWrapTables(html: string): string {
	return html.replace(
		/<div class="markdown-table-wrapper">[\s\S]*?<\/div>|<table>([\s\S]*?)<\/table>/gi,
		(match, tableBody: string | undefined) => {
			if (tableBody === undefined) return match;

			const firstCell = tableBody.match(/<tr[^>]*>\s*<(?:th|td)[^>]*>([\s\S]*?)<\/(?:th|td)>/i);
			const label = firstCell
				? sanitizeHtml(firstCell[1], { allowedTags: [], allowedAttributes: {} })
						.trim()
						.toLowerCase()
				: '';

			const tableTag = indexColumnLabels.has(label)
				? '<table class="markdown-table-has-index">'
				: '<table>';

			return `<div class="markdown-table-wrapper">${tableTag}${tableBody}</table></div>`;
		}
	);
}

function wrapVideoIframes(html: string): string {
	return html.replace(
		/(?:<div class="video-window-frame">[\s\S]*?<\/div>)|(?:<p>\s*(<iframe\b[\s\S]*?<\/iframe>)\s*<\/p>)|(<iframe\b[\s\S]*?<\/iframe>)/gi,
		(match, pWrappedIframe: string | undefined, standaloneIframe: string | undefined) => {
			const iframeHtml = pWrappedIframe || standaloneIframe;
			if (!iframeHtml) return match;

			const titleMatch = iframeHtml.match(/\btitle="([^"]*)"/i);
			const rawTitle = titleMatch
				? sanitizeHtml(titleMatch[1], { allowedTags: [], allowedAttributes: {} }).trim()
				: '';
			const windowLabel = escapeHtmlText(
				rawTitle && rawTitle.toLowerCase() !== 'youtube video player' ? rawTitle : 'demo video'
			);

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
			iframe: (_tagName, attribs) => {
				const rawSrc = attribs.src ?? '';
				const normalizedSrc = rawSrc.replace(
					/^https?:\/\/(?:www\.)?youtube\.com\/embed\//i,
					'https://www.youtube-nocookie.com/embed/'
				);
				return {
					tagName: 'iframe',
					attribs: {
						...attribs,
						src: normalizedSrc,
						loading: 'lazy',
						referrerpolicy: 'strict-origin-when-cross-origin'
					}
				};
			},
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
	const wrappedTablesHtml = formatAndWrapTables(codeFramedHtml);
	return wrapVideoIframes(wrappedTablesHtml);
}
