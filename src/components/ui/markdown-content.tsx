'use client';

import { useEffect, useRef } from 'react';

const COPY_BUTTON_HTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg><span>Copy</span>`;
const COPIED_BUTTON_HTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><span>Copied</span>`;

export function MarkdownContent({ html }: { html: string }) {
	const containerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const frames = container.querySelectorAll('.code-window-frame');
		const cleanupFns: Array<() => void> = [];

		frames.forEach((frame) => {
			const actionsContainer = frame.querySelector('.code-window-actions');
			const codeEl = frame.querySelector('pre code');
			if (!actionsContainer || !codeEl) return;

			if (actionsContainer.querySelector('.code-copy-btn')) return;

			const btn = document.createElement('button');
			btn.type = 'button';
			btn.className = 'code-copy-btn';
			btn.setAttribute('aria-label', 'Copy code snippet');
			btn.innerHTML = COPY_BUTTON_HTML;

			let timeoutId: number | undefined;
			const handleClick = async () => {
				const text = codeEl.textContent ?? '';
				try {
					await navigator.clipboard.writeText(text);
					btn.classList.add('is-copied');
					btn.innerHTML = COPIED_BUTTON_HTML;
					window.clearTimeout(timeoutId);
					timeoutId = window.setTimeout(() => {
						btn.classList.remove('is-copied');
						btn.innerHTML = COPY_BUTTON_HTML;
					}, 2000);
				} catch {
					// Ignore clipboard errors
				}
			};

			btn.addEventListener('click', handleClick);
			actionsContainer.appendChild(btn);

			cleanupFns.push(() => {
				window.clearTimeout(timeoutId);
				btn.removeEventListener('click', handleClick);
			});
		});

		return () => {
			cleanupFns.forEach((fn) => fn());
		};
	}, [html]);

	return (
		<div
			ref={containerRef}
			className="markdown-content"
			dangerouslySetInnerHTML={{ __html: html }}
		/>
	);
}

