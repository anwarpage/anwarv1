import { useId, type SVGProps } from 'react';

type BrandIconProps = SVGProps<SVGSVGElement> & { size?: number };

export function GitHubIcon({ size = 20, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			width={size}
			height={size}
			fill="currentColor"
			aria-hidden="true"
			{...props}
		>
			<path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.02c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.72 1.26 3.38.96.1-.75.4-1.26.74-1.55-2.57-.29-5.27-1.29-5.27-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.98 10.98 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.82 1.19 3.08 0 4.4-2.71 5.38-5.29 5.67.42.36.79 1.06.79 2.14v3.18c0 .31.21.67.79.56A11.5 11.5 0 0 0 12 .7Z" />
		</svg>
	);
}

export function LinkedInIcon({ size = 20, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			width={size}
			height={size}
			fill="currentColor"
			aria-hidden="true"
			{...props}
		>
			<path d="M5.37 3.5A2.19 2.19 0 1 1 1 3.5a2.19 2.19 0 0 1 4.37 0ZM1.38 7h3.98v13.5H1.38V7Zm6.36 0h3.82v1.85h.05c.53-1.01 1.83-2.08 3.77-2.08 4.03 0 4.78 2.66 4.78 6.11v7.62h-3.98v-6.75c0-1.61-.03-3.68-2.24-3.68-2.24 0-2.59 1.75-2.59 3.56v6.87H7.74V7Z" />
		</svg>
	);
}

export function InstagramIcon({
	size = 20,
	branded = false,
	...props
}: BrandIconProps & { branded?: boolean }) {
	const gradientId = useId();
	const ink = branded ? `url(#${gradientId})` : 'currentColor';
	return (
		<svg
			viewBox="0 0 24 24"
			width={size}
			height={size}
			fill="none"
			stroke={ink}
			strokeWidth="2"
			aria-hidden="true"
			{...props}
		>
			{branded && (
				<defs>
					<linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
						<stop stopColor="#f58529" />
						<stop offset=".45" stopColor="#dd2a7b" />
						<stop offset="1" stopColor="#8134af" />
					</linearGradient>
				</defs>
			)}
			<rect x="3" y="3" width="18" height="18" rx="5" />
			<circle cx="12" cy="12" r="4" />
			<circle cx="17.5" cy="6.5" r="1" fill={ink} stroke="none" />
		</svg>
	);
}

export function YouTubeIcon({ size = 20, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			width={size}
			height={size}
			fill="currentColor"
			aria-hidden="true"
			{...props}
		>
			<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
		</svg>
	);
}
