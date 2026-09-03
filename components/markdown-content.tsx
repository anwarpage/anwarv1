'use client';

import { useEffect, useRef } from 'react';

export function MarkdownContent({ html }: { html: string }) {
	const rootRef = useRef<HTMLDivElement>(null);
	useEffect(() => {
		rootRef.current?.querySelectorAll('table').forEach((table) => {
			const text = table.querySelector('tr > :first-child')?.textContent?.trim().toLowerCase();
			if (text && ['no', 'nomor', 'num', '#'].includes(text))
				table.classList.add('markdown-table-has-index');
		});
	}, [html]);
	return (
		<div ref={rootRef} className="markdown-content" dangerouslySetInnerHTML={{ __html: html }} />
	);
}
