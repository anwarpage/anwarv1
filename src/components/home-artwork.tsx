import styles from './home-artwork.module.css';

export function HomeArtwork({ kind }: { kind: 'scan' | 'notebook' }) {
	return (
		<div
			className={styles.artwork}
			role="img"
			aria-label={
				kind === 'scan'
					? 'A sculptural stack of image segmentation layers.'
					: 'An open research notebook with a data plot and connected ideas.'
			}
		>
			<svg
				viewBox={kind === 'scan' ? '110 20 370 345' : '40 35 520 330'}
				fill="none"
				aria-hidden="true"
			>
				{kind === 'scan' ? (
					<g transform="translate(169 46) rotate(-12 130 145)">
						<rect x="35" y="39" width="236" height="262" rx="18" fill="var(--home-ink)" />
						<rect x="17" y="19" width="236" height="262" rx="18" fill="var(--home-blue)" />
						<rect width="236" height="262" rx="18" fill="#fff" stroke="var(--home-line)" />
						<path d="M19 32h37m-37 8h24M19 233h198" stroke="var(--home-line)" />
						{Array.from({ length: 12 }, (_, row) =>
							Array.from({ length: 12 }, (_, col) => {
								const distance = Math.hypot((col - 5.5) / 0.85, row - 5.5);
								const mask = Math.hypot(col - 7, row - 4) < 2;
								return (
									<rect
										key={`${row}-${col}`}
										x={38 + col * 14}
										y={54 + row * 14}
										width="10"
										height="10"
										rx="2"
										fill="var(--accent)"
										opacity={mask ? 1 : distance < 5.6 ? 0.3 : 0.07}
									/>
								);
							})
						)}
						<path d="M118 84v-12h54v54h-12" stroke="var(--accent)" strokeWidth="1.5" />
					</g>
				) : (
					<>
						{/* The perspective pages, plotted data and floating note form one small study desk. */}
						<ellipse cx="304" cy="324" rx="187" ry="12" fill="var(--home-ink)" opacity="0.2" />
						<path d="m88 149 172 42 177-75 24 167-178 53-179-53Z" fill="var(--accent)" />
						<path
							d="m96 137 168 39 169-74 20 173-174 49-169-50Z"
							fill="#d1d5db"
							stroke="#9ca3af"
							strokeLinejoin="round"
						/>
						<path
							d="m101 128 163 38 169-72 14 174-169 49-166-51Z"
							fill="#f3f4f6"
							stroke="#9ca3af"
							strokeLinejoin="round"
						/>
						<path
							d="M101 128q84-15 163 38l14 145q-80-48-166-51Z"
							fill="#fff"
							stroke="#9ca3af"
							strokeLinejoin="round"
						/>
						<path
							d="M264 166q72-75 169-72l14 168q-97-1-169 49Z"
							fill="#f3f4f6"
							stroke="#9ca3af"
							strokeLinejoin="round"
						/>
						<path d="m264 166 14 145" stroke="#8fb4f5" strokeWidth="2" />
						<path
							d="M127 163q52-1 105 29m-102-9q52 0 104 29m-102-8q46 0 87 23m-86-4q52 0 104 29"
							stroke="#c2d4ef"
							strokeWidth="4"
							strokeLinecap="round"
						/>
						<path
							d="M128 149q24 0 44 7"
							stroke="var(--accent)"
							strokeWidth="5"
							strokeLinecap="round"
						/>
						<path d="m297 220-4-47m4 47 119-43" stroke="#b5cbee" strokeWidth="2" />
						<path
							d="m301 204 23-23 21 2 24-34 23 2 20-26"
							stroke="var(--accent)"
							strokeWidth="3"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
						{[
							[301, 204],
							[324, 181],
							[345, 183],
							[369, 149],
							[392, 151],
							[412, 125]
						].map(([x, y]) => (
							<circle
								key={x}
								cx={x}
								cy={y}
								r="4"
								fill="#fff"
								stroke="var(--accent)"
								strokeWidth="2"
							/>
						))}
						<path
							d="m303 247 88-32m-86 46 108-39"
							stroke="#c2d4ef"
							strokeWidth="4"
							strokeLinecap="round"
						/>
						<path d="m302 303 9 27 10-11 12 4-10-29" fill="var(--accent)" />
						<g transform="translate(172 51) rotate(-9 47 43)">
							<rect x="5" y="6" width="94" height="80" rx="12" fill="#bbd2fa" />
							<rect width="94" height="80" rx="12" fill="#fff" stroke="#a9c6f7" />
							<path d="m23 49 24-24 24 24M23 49h48" stroke="#a4c1f0" strokeWidth="2" />
							<circle cx="47" cy="25" r="7" fill="var(--accent)" />
							<circle cx="23" cy="49" r="6" fill="#c1d6fb" />
							<circle cx="71" cy="49" r="6" fill="#c1d6fb" />
							<path d="M34 67h25" stroke="#b6cdf2" strokeWidth="3" strokeLinecap="round" />
						</g>
						<path
							d="M236 130q-8 21 9 30M465 140q25 43 0 77"
							stroke="#8fb3f1"
							strokeDasharray="3 6"
							strokeLinecap="round"
						/>
						<path
							d="M480 92v14m-7-7h14M104 93v10m-5-5h10"
							stroke="var(--accent)"
							strokeWidth="2"
							strokeLinecap="round"
						/>
						<circle cx="482" cy="252" r="4" fill="#8bb2f8" />
					</>
				)}
			</svg>
		</div>
	);
}
