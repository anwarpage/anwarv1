'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ConfirmLink } from '@/components/ui/confirm-link';
import { projectDetailCopyByLocale } from '@/content/projects';
import { profile } from '@/content/site';
import { useLocale } from '@/hooks/use-locale';
import type { ProjectMember } from '@/lib/projects-content';
import styles from '@/styles/project-detail.module.css';

type Contributor = {
	name: string;
	githubUrl: string | null;
	isLead: boolean;
	initials: string;
	palette: { bg: string; text: string; border: string };
};

const PALETTES = [
	{ bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' },
	{ bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
	{ bg: '#f5f3ff', text: '#6d28d9', border: '#ddd6fe' },
	{ bg: '#fff7ed', text: '#c2410c', border: '#fed7aa' },
	{ bg: '#f0fdfa', text: '#0f766e', border: '#99f6e4' },
	{ bg: '#fdf2f8', text: '#be185d', border: '#fbcfe8' }
];

function getPalette(name: string) {
	let hash = 0;
	for (let i = 0; i < name.length; i++) {
		hash = name.charCodeAt(i) + ((hash << 5) - hash);
	}
	return PALETTES[Math.abs(hash) % PALETTES.length];
}

function getInitials(name: string): string {
	// Discard any academic titles or post-nominals after comma for initials calculation
	const baseName = name.split(',')[0].trim();
	const parts = baseName.split(/\s+/).filter(Boolean);
	if (parts.length === 0) return 'U';
	if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

	const withoutShortTitles = parts.filter(
		(p) => !['m.', 'm', 'dr.', 'ir.', 'prof.'].includes(p.toLowerCase())
	);
	if (withoutShortTitles.length >= 2) {
		return (
			withoutShortTitles[0][0] + withoutShortTitles[withoutShortTitles.length - 1][0]
		).toUpperCase();
	}
	if (withoutShortTitles.length === 1) {
		return withoutShortTitles[0].slice(0, 2).toUpperCase();
	}

	return (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase();
}

export function ProjectContributors({ team }: { team: ProjectMember[] }) {
	const [locale] = useLocale();
	const [noticeFor, setNoticeFor] = useState<string | null>(null);

	useEffect(() => {
		if (!noticeFor) return;
		const timer = setTimeout(() => setNoticeFor(null), 2400);
		return () => clearTimeout(timer);
	}, [noticeFor]);

	if (!team || team.length === 0) return null;
	const copy = projectDetailCopyByLocale[locale];

	const contributors: Contributor[] = team.map(({ name, githubUrl }) => {
		const isLead = name.toLowerCase().includes('kaspul') || name.toLowerCase().includes('anwar');

		return {
			name,
			githubUrl,
			isLead,
			initials: getInitials(name),
			palette: getPalette(name)
		};
	});

	return (
		<div className={styles.githubContributors}>
			<div className={styles.githubContributorsHeader}>
				<span className={styles.metaLabel}>{copy.teamHeading}</span>
				<span className={styles.metaCountBadge}>{contributors.length}</span>
			</div>

			<ul className={styles.githubContributorList} aria-label="Project contributors">
				{contributors.map((member, index) => {
					const noticeId = `contributor-notice-${index}`;
					const content = (
						<>
							<span className={styles.githubAvatarWrapper}>
								{member.isLead ? (
									<Image
										src={profile.photo}
										alt=""
										width={30}
										height={30}
										sizes="30px"
										className={styles.githubAvatarImg}
									/>
								) : (
									<span
										className={styles.githubAvatarInitials}
										style={{
											backgroundColor: member.palette.bg,
											color: member.palette.text,
											borderColor: member.palette.border
										}}
										aria-hidden="true"
									>
										{member.initials}
									</span>
								)}
							</span>
							<span className={styles.githubContributorName}>{member.name}</span>
						</>
					);

					return (
						<li key={member.name} className={styles.githubContributorItem}>
							{member.githubUrl ? (
								<ConfirmLink
									href={member.githubUrl}
									label={member.name}
									className={styles.githubContributorRow}
									title={member.githubUrl}
								>
									{content}
								</ConfirmLink>
							) : (
								<button
									type="button"
									className={`${styles.githubContributorRow} ${styles.githubContributorNoLink}`}
									onClick={() => setNoticeFor(member.name)}
									aria-describedby={noticeFor === member.name ? noticeId : undefined}
								>
									{content}
								</button>
							)}
							{noticeFor === member.name && (
								<span id={noticeId} role="status" className={styles.githubNotice}>
									{copy.noGithubLabel}
								</span>
							)}
						</li>
					);
				})}
			</ul>
		</div>
	);
}
