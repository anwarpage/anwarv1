type QuerySyncState = {
	query: string;
	syncedRouteQuery: string;
};

export function getSearchParamValue(url: URL, key = 'q') {
	return url.searchParams.get(key)?.trim() ?? '';
}

export function syncQueryStateFromRoute(
	routeQuery: string,
	state: QuerySyncState
): QuerySyncState {
	if (routeQuery === state.syncedRouteQuery) {
		return state;
	}

	return {
		query: routeQuery,
		syncedRouteQuery: routeQuery
	};
}
