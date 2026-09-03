'use client';

import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ReadingProgress() {
	const [progress, setProgress] = useState(0);
	useEffect(() => {
		const update = () => {
			const root = document.documentElement;
			const height = root.scrollHeight - root.clientHeight;
			setProgress(height > 0 ? Math.max(0, Math.min(100, (root.scrollTop / height) * 100)) : 0);
		};
		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	}, []);
	return (
		<div className="reading-progress">
			<div
				className="reading-progress-ring"
				style={{ '--progress': progress } as React.CSSProperties}
			>
				<div>{Math.round(progress)}%</div>
			</div>
			<button
				type="button"
				onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
				aria-label="Back to top"
			>
				<ArrowUp size={19} />
			</button>
		</div>
	);
}
