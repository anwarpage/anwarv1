'use client';

import { useEffect, useRef, useState } from 'react';
import type { DescriptionBlock as Description } from '@/lib/content/resume/page';

export function DescriptionBlock({
	description
}: {
	description: string | string[] | Description[];
}) {
	const contentRef = useRef<HTMLDivElement>(null);
	const [expanded, setExpanded] = useState(false);
	const [canToggle, setCanToggle] = useState(false);
	const blocks: Description[] =
		typeof description === 'string'
			? [description]
			: description.every((item) => typeof item === 'string')
				? [{ bullets: description as string[] }]
				: (description as Description[]);

	useEffect(() => {
		const content = contentRef.current;
		if (!content) return;

		const measure = () => {
			const lineHeight = Number.parseFloat(getComputedStyle(content).lineHeight);
			setCanToggle(content.scrollHeight > lineHeight * 2 + 1);
		};
		const observer = new ResizeObserver(measure);
		observer.observe(content);
		return () => observer.disconnect();
	}, [description]);

	return (
		<div className={['description-block', expanded && 'expanded'].filter(Boolean).join(' ')}>
			<div
				ref={contentRef}
				className={['desc-content', !expanded && 'desc-clamped'].filter(Boolean).join(' ')}
			>
				{blocks.map((block, index) =>
					typeof block === 'string' ? (
						<p key={index} className="desc-text">
							{block}
						</p>
					) : (
						<ul key={index} className="desc-list">
							{block.bullets.map((item, itemIndex) => (
								<li key={`${index}-${itemIndex}`}>{item}</li>
							))}
						</ul>
					)
				)}
			</div>
			{canToggle && (
				<button
					className="desc-toggle"
					type="button"
					onClick={() => setExpanded((value) => !value)}
				>
					{expanded ? 'Show less' : 'Show more'}
				</button>
			)}
		</div>
	);
}
