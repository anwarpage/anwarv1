'use client';

import { useEffect, useRef, type MouseEvent } from 'react';

const COPY_BUTTON_HTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg><span>Copy</span>`;
const COPIED_BUTTON_HTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><span>Copied</span>`;

export function MarkdownContent({ html }: { html: string }) {
	const timersRef = useRef<Map<HTMLButtonElement, number>>(new Map());

	useEffect(() => {
		const timers = timersRef.current;
		return () => {
			timers.forEach((timerId) => window.clearTimeout(timerId));
			timers.clear();
		};
	}, [html]);

	const handleClick = async (event: MouseEvent<HTMLDivElement>) => {
		const target = event.target as HTMLElement | null;
		const btn = target?.closest<HTMLButtonElement>('button[data-copy-code]');
		if (!btn) return;

		const frame = btn.closest('.code-window-frame');
		const codeEl = frame?.querySelector('pre code');
		if (!codeEl) return;

		const text = codeEl.textContent ?? '';
		try {
			await navigator.clipboard.writeText(text);
			btn.classList.add('is-copied');
			btn.innerHTML = COPIED_BUTTON_HTML;

			const existingTimer = timersRef.current.get(btn);
			if (existingTimer !== undefined) {
				window.clearTimeout(existingTimer);
			}

			const timeoutId = window.setTimeout(() => {
				btn.classList.remove('is-copied');
				btn.innerHTML = COPY_BUTTON_HTML;
				timersRef.current.delete(btn);
			}, 2000);
			timersRef.current.set(btn, timeoutId);
		} catch {
			// Ignore clipboard permission errors
		}
	};

	return (
		<div
			className="markdown-content"
			onClick={handleClick}
			dangerouslySetInnerHTML={{ __html: html }}
		/>
	);
}
