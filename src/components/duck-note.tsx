import type { ReactNode } from 'react';
import { DuckAvatar } from '@/components/duck-avatar';
import styles from './duck-note.module.css';

export function DuckNote({ children }: { children: ReactNode }) {
	return (
		<div className={styles.note}>
			<span className={styles.avatar} aria-hidden="true">
				<DuckAvatar />
			</span>
			<p>{children}</p>
		</div>
	);
}
