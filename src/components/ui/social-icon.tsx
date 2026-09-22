import type { LucideProps } from 'lucide-react';
import type { SocialLink } from '@/content/site';
import { GitHubIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from '@/components/ui/brand-icons';

function MediumIcon({ size = 24 }: LucideProps) {
	return (
		<svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
			<circle cx="6.5" cy="12" r="6" />
			<ellipse cx="17" cy="12" rx="3" ry="5.7" />
			<ellipse cx="22.5" cy="12" rx="1" ry="5.1" />
		</svg>
	);
}

const iconMap = {
	github: GitHubIcon,
	linkedin: LinkedInIcon,
	instagram: InstagramIcon,
	youtube: YouTubeIcon,
	medium: MediumIcon
};

export function SocialIcon({
	icon,
	size = 20,
	strokeWidth = 2.4,
	branded = false
}: {
	icon: SocialLink['icon'];
	size?: number;
	strokeWidth?: number;
	branded?: boolean;
}) {
	if (icon === 'instagram') {
		return <InstagramIcon size={size} strokeWidth={strokeWidth} branded={branded} />;
	}
	const Icon = iconMap[icon];
	return <Icon size={size} strokeWidth={strokeWidth} />;
}
