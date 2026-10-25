import { DuckSticker, type DuckMood } from '@/components/ui/duck-sticker';
import { homeArtworkSpeech } from '@/content/home';
import styles from './home-artwork.module.css';

type ArtworkKind = keyof typeof homeArtworkSpeech;

const DINO_MOOD: Record<ArtworkKind, DuckMood> = {
	project: 'focused',
	writing: 'happy',
	contact: 'love'
};

export function HomeArtwork({ kind, inverted = false }: { kind: ArtworkKind; inverted?: boolean }) {
	const shell =
		kind === 'contact' ? styles.contact : kind === 'writing' ? styles.writing : styles.project;
	return (
		<div className={`${styles.artwork} ${shell} ${inverted ? styles.inverted : ''}`}>
			<p className={styles.speech}>{homeArtworkSpeech[kind]}</p>
			<div className={styles.scene} aria-hidden="true">
				<div className={styles.dino}>
					<DuckSticker mood={DINO_MOOD[kind]} motion="idle" />
				</div>
			</div>
		</div>
	);
}
