import { DuckSticker, type DuckMood } from '@/components/ui/duck-sticker';
import { homeArtworkSpeech } from '@/content/home';
import styles from './home-artwork.module.css';

type ArtworkKind = keyof typeof homeArtworkSpeech;

const DUCK_MOOD: Record<ArtworkKind, DuckMood> = {
	project: 'focused',
	writing: 'happy',
	contact: 'love'
};

export function HomeArtwork({ kind }: { kind: ArtworkKind }) {
	const writing = kind === 'writing';
	const contact = kind === 'contact';
	const shell = contact ? styles.contact : writing ? styles.writing : styles.project;
	return (
		<div className={`${styles.artwork} ${shell}`}>
			<p className={styles.speech}>{homeArtworkSpeech[kind]}</p>
			<div className={styles.scene} aria-hidden="true">
				<span className={styles.orbit} />
				<div className={styles.duck}>
					<DuckSticker mood={DUCK_MOOD[kind]} motion="idle" />
				</div>
				{contact ? (
					<div className={styles.envelope}>
						<span className={styles.letter}>
							<i />
						</span>
					</div>
				) : writing ? (
					<div className={styles.book}>
						<span className={styles.pageLeft}>
							<i />
							<i />
							<i />
						</span>
						<span className={styles.pageRight}>
							<i />
							<i />
							<i />
							<b />
						</span>
					</div>
				) : (
					<div className={styles.laptop}>
						<span className={styles.sticker}>&lt;/&gt;</span>
						<span className={styles.indicator} />
					</div>
				)}
				<span className={styles.ground} />
			</div>
		</div>
	);
}
