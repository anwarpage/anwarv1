'use client';

import { useSyncExternalStore } from 'react';

const emptyQuery = () => '';

function readQuery() {
	return new URLSearchParams(window.location.search).get('q')?.trim() ?? '';
}

function subscribeToHistory(onChange: () => void) {
	window.addEventListener('popstate', onChange);
	return () => window.removeEventListener('popstate', onChange);
}

export function useUrlSearchQuery() {
	return useSyncExternalStore(subscribeToHistory, readQuery, emptyQuery);
}
