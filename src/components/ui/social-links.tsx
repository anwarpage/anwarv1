import { socialLinks } from '@/content/site';
import { SocialIcon } from '@/components/ui/social-icon';

type SocialLinksProps = {
	ariaLabel: string;
	className: string;
	linkClassName: string;
	iconSize?: number;
};

export function SocialLinks({ ariaLabel, className, linkClassName, iconSize }: SocialLinksProps) {
	return (
		<nav className={className} aria-label={ariaLabel}>
			{socialLinks.map((link) => (
				<a
					key={link.label}
					href={link.url}
					target={link.external ? '_blank' : undefined}
					rel={link.external ? 'noopener noreferrer' : undefined}
					className={linkClassName}
					aria-label={link.label}
				>
					<SocialIcon icon={link.icon} size={iconSize} />
				</a>
			))}
		</nav>
	);
}
