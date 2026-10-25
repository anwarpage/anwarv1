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
	return (
		<div className={`${styles.artwork} ${styles[kind]} ${inverted ? styles.inverted : ''}`}>
			<DuckSticker
				mood={DINO_MOOD[kind]}
				speech={homeArtworkSpeech[kind]}
				speechInverted={inverted}
				motion="idle"
			/>
		</div>
	);
}
