import type { DescriptionBlock as Description } from '$lib/content/resume/page';

export function DescriptionBlock({
	description
}: {
	description: string | string[] | Description[];
}) {
	const blocks: Description[] =
		typeof description === 'string'
			? [description]
			: description.every((item) => typeof item === 'string')
				? [{ bullets: description as string[] }]
				: (description as Description[]);
	return (
		<div className="description-block">
			{blocks.map((block, index) =>
				typeof block === 'string' ? (
					<p key={index}>{block}</p>
				) : (
					<ul key={index}>
						{block.bullets.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				)
			)}
		</div>
	);
}
