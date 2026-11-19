import { socialLinks } from '@/content/site';
import { SocialIcon } from '@/components/ui/social-icon';
import { ConfirmLink } from '@/components/ui/confirm-link';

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
				<ConfirmLink
					key={link.label}
					href={link.url}
					label={link.label}
					icon={link.icon}
					className={linkClassName}
					aria-label={link.label}
				>
					<SocialIcon icon={link.icon} size={iconSize} />
				</ConfirmLink>
			))}
		</nav>
	);
}
