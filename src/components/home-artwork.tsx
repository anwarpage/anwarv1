import { DuckAvatar } from '@/components/duck-avatar';
import styles from './home-artwork.module.css';

export function HomeArtwork({ kind }: { kind: 'project' | 'writing' }) {
	const writing = kind === 'writing';
	return (
		<div className={`${styles.artwork} ${writing ? styles.writing : styles.project}`}>
			<p className={styles.speech}>
				{writing ? 'I read the docs. Eventually.' : 'Just one more commit.'}
			</p>
			<div className={styles.scene} aria-hidden="true">
				<span className={styles.orbit} />
				<div className={styles.duck}>
					<DuckAvatar />
				</div>
				{writing ? (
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
