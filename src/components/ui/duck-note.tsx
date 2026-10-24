import type { ReactNode } from 'react';
import { DuckSticker, type DuckMood } from '@/components/ui/duck-sticker';
import styles from './duck-note.module.css';

export function DuckNote({ children, mood }: { children: ReactNode; mood?: DuckMood }) {
	return (
		<div className={styles.note}>
			<span className={styles.avatar}>
				<DuckSticker mood={mood} motion="idle" />
			</span>
			<p>{children}</p>
		</div>
	);
}
