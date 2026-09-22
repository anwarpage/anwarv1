export function DuckAvatar({ beakClassName }: { beakClassName?: string }) {
	return (
		<svg viewBox="0 0 64 48" fill="#397fe5" aria-hidden="true">
			<path d="M18 20c0-9 7-16 16-16 8 0 14 5 16 12l10 4-10 5c-1 10-9 18-20 18H18C10 43 4 37 4 29c0-5 3-9 7-12 1 2 4 3 7 3Z" />
			<circle cx="39" cy="14" r="2.2" fill="#10233e" />
			<path className={beakClassName} d="m50 16 10 4-10 5Z" fill="#ffb65e" />
		</svg>
	);
}
