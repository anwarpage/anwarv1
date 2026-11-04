'use client';

import { useEffect, useSyncExternalStore, type ReactNode } from 'react';
import type { Locale } from '@/content/site';

const STORAGE_KEY = 'anwar-locale';
const EVENT_NAME = 'anwar:locale-change';

const serverSnapshot = (): Locale => 'en';

export function readLocale(): Locale {
	try {
		return window.localStorage.getItem(STORAGE_KEY) === 'id' ? 'id' : 'en';
	} catch {
		return 'en';
	}
}

function subscribeLocale(onChange: () => void) {
	window.addEventListener(EVENT_NAME, onChange);
	window.addEventListener('storage', onChange);
	return () => {
		window.removeEventListener(EVENT_NAME, onChange);
		window.removeEventListener('storage', onChange);
	};
}

export function setLocale(next: Locale) {
	try {
		window.localStorage.setItem(STORAGE_KEY, next);
	} catch {
		// Ignore storage write errors in restricted browsing modes.
	}
	document.documentElement.lang = next;
	window.dispatchEvent(new Event(EVENT_NAME));
}

export function useLocale(): [Locale, (next: Locale) => void] {
	const locale = useSyncExternalStore(subscribeLocale, readLocale, serverSnapshot);

	useEffect(() => {
		document.documentElement.lang = locale;
	}, [locale]);

	return [locale, setLocale];
}

export function LocaleText({ en, id }: { en: ReactNode; id: ReactNode }) {
	const [locale] = useLocale();
	return locale === 'id' ? id : en;
}
