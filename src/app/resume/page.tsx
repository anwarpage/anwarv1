import type { Metadata } from 'next';
import Image from 'next/image';
import type { LucideIcon } from 'lucide-react';
import { Bot, Brain, Download, Globe, GraduationCap, MapPin, Server, Sparkles } from 'lucide-react';
import {
	awards,
	education,
	expertiseAreas,
	experiences,
	leadership,
	profileData,
	resumePageCopy,
	shortDescription,
	type ResumeAwardItem,
	type ResumeTimelineItem
} from '@/lib/content/resume/page';
import { DescriptionBlock } from '@/components/description-block';

export const metadata: Metadata = { title: 'Resume', description: resumePageCopy.seoDescription };
const expertiseIcons: Record<string, LucideIcon> = {
	brain: Brain,
	bot: Bot,
	sparkles: Sparkles,
	server: Server
};

function TimelineSection({
	title,
	items,
	awardsMode = false
}: {
	title: string;
	items: readonly (ResumeTimelineItem | ResumeAwardItem)[];
	awardsMode?: boolean;
}) {
	if (!items.length) return null;
	return (
		<section className="resume-section">
			<div className="section-heading">
				<h2>{title}</h2>
				<span>{items.length}</span>
			</div>
			<div className="resume-cards">
				{items.map((item, index) => {
					const award = awardsMode ? (item as ResumeAwardItem) : null;
					const timeline = awardsMode ? null : (item as ResumeTimelineItem);
					return (
						<article className="resume-card" key={`${item.title}-${item.period}-${index}`}>
							<span className="resume-period">{item.period}</span>
							<div className="resume-card-head">
								{item.logo && <Image src={item.logo} alt="" width={38} height={38} />}
								<div>
									<h3>{item.title}</h3>
									<p>{award?.issuer ?? timeline?.organization}</p>
								</div>
							</div>
							{timeline && (timeline.gpa || timeline.location || timeline.activityType) && (
								<div className="chip-row">
									{timeline.gpa && <span>{timeline.gpa}</span>}
									{timeline.location && <span>{timeline.location}</span>}
									{timeline.activityType && <span>{timeline.activityType}</span>}
								</div>
							)}
							<DescriptionBlock description={item.description} />
						</article>
					);
				})}
			</div>
		</section>
	);
}

export default function ResumePage() {
	const badges: { icon: LucideIcon; value: string }[] = [
		{ icon: MapPin, value: profileData.basedIn },
		{ icon: GraduationCap, value: profileData.currently },
		{ icon: Globe, value: profileData.languages }
	];
	return (
		<div className="page-shell">
			<header className="page-header">
				<h1>{resumePageCopy.title}</h1>
				<p>{resumePageCopy.description}</p>
			</header>
			<section className="resume-profile">
				<div className="resume-profile-hero">
					<Image
						src={profileData.photo}
						alt={`Portrait of ${profileData.name}`}
						width={120}
						height={120}
						fetchPriority="high"
					/>
					<div>
						<h2>{profileData.name}</h2>
						<p>{profileData.role}</p>
					</div>
				</div>
				<p className="resume-about">{shortDescription}</p>
				<div className="resume-actions">
					<div className="profile-badges">
						{badges.map(({ icon: Icon, value }) => (
							<span key={value}>
								<Icon size={13} />
								{value}
							</span>
						))}
					</div>
					<a
						href="/documents/resume.pdf"
						download={resumePageCopy.downloadResumeFileName}
						className="primary-action"
					>
						<Download size={15} />
						{resumePageCopy.downloadResumeLabel}
					</a>
				</div>
			</section>
			<section className="resume-section">
				<div className="section-heading">
					<h2>{resumePageCopy.expertiseHeading}</h2>
					<span>{expertiseAreas.length}</span>
				</div>
				<div className="expertise-grid">
					{expertiseAreas.map((area) => {
						const Icon = expertiseIcons[area.icon] ?? Brain;
						return (
							<article key={area.title}>
								<div className="expertise-icon">
									<Icon size={20} />
								</div>
								<div>
									<h3>{area.title}</h3>
									<p>{area.description}</p>
								</div>
							</article>
						);
					})}
				</div>
			</section>
			<TimelineSection title={resumePageCopy.educationHeading} items={education} />
			<TimelineSection title={resumePageCopy.experienceHeading} items={experiences} />
			<TimelineSection title={resumePageCopy.leadershipHeading} items={leadership} />
			<TimelineSection title={resumePageCopy.awardsHeading} items={awards} awardsMode />
		</div>
	);
}
